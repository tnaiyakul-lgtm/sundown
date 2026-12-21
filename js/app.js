(async function () {
  const menuEl = document.getElementById('menu');
  const tabsEl = document.getElementById('tabs');
  const esc = s => String(s ?? '').replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  const fmt = n => Number(n).toLocaleString('en-US');

  let data;
  try {
    data = await (await fetch('data/menu.json', { cache: 'no-cache' })).json();
  } catch (e) {
    menuEl.innerHTML = '<p class="loading">Menu unavailable. Please ask our team.</p>';
    return;
  }

  // ---------- rendering ----------
  const photos = []; // every tappable photo, in page order, for the lightbox
  const photoAttr = i => {
    if (!i.image) return null;
    photos.push({ src: `assets/menu/${i.image}`, name: i.name, th: i.th, price: priceText(i), desc: i.desc });
    return photos.length - 1;
  };

  function priceText(i) {
    if (i.prices) return i.prices.map(p => `${p.label} ${fmt(p.price)}`).join(' · ');
    return fmt(i.price);
  }
  const tagsHtml = i => (i.tags || []).length
    ? `<div class="tags">${i.tags.map(t => `<span class="tag ${esc(t)}">${esc(t)}</span>`).join('')}</div>` : '';
  const priceHtml = i => i.prices
    ? `<div class="prices">${i.prices.map(p => `<span class="pr"><small>${esc(p.label)}</small><b>${fmt(p.price)}</b></span>`).join('')}</div>`
    : `<span class="item-price">${fmt(i.price)}</span>`;
  const imgHtml = (i, cls) => {
    const idx = photoAttr(i);
    return idx === null ? '' :
      `<button class="photo ${cls}" data-photo="${idx}" aria-label="View photo of ${esc(i.name)}">
         <img loading="lazy" src="assets/menu/${esc(i.image)}" alt="${esc(i.name)}" onerror="this.closest('.photo').remove()">
       </button>`;
  };

  const promoCard = i => `
    <article class="promo-card">
      ${imgHtml(i, 'promo-photo')}
      <div class="promo-body">
        ${i.valid ? `<p class="valid">${esc(i.valid)}</p>` : ''}
        <div class="item-head"><h3 class="item-name">${esc(i.name)}</h3><span class="item-price big">${fmt(i.price)}</span></div>
        <p class="item-th">${esc(i.th)}</p>
        <p class="item-desc">${esc(i.desc)}</p>
        ${tagsHtml(i)}
      </div>
    </article>`;

  const listItem = i => `
    <article class="item">
      ${imgHtml(i, 'item-img')}
      <div class="item-body">
        <div class="item-head"><h3 class="item-name">${esc(i.name)}</h3>${i.prices ? '' : priceHtml(i)}</div>
        <p class="item-th">${esc(i.th)}</p>
        ${i.desc ? `<p class="item-desc">${esc(i.desc)}</p>` : ''}
        ${i.prices ? priceHtml(i) : ''}
        ${tagsHtml(i)}
      </div>
    </article>`;

  tabsEl.innerHTML = data.categories
    .map(c => `<button class="tab" data-id="${esc(c.id)}">${esc(c.name)}</button>`).join('');

  menuEl.innerHTML = data.categories.map(c => `
    <section class="section ${c.layout === 'promo' ? 'promos' : ''}" id="${esc(c.id)}">
      <h2>${esc(c.name)}</h2>
      <p class="th">${esc(c.th)}</p>
      ${c.items.map(c.layout === 'promo' ? promoCard : listItem).join('')}
    </section>`).join('');

  // ---------- tabs ----------
  tabsEl.addEventListener('click', e => {
    const b = e.target.closest('.tab');
    if (b) document.getElementById(b.dataset.id).scrollIntoView();
  });
  const tabs = [...tabsEl.querySelectorAll('.tab')];
  const io = new IntersectionObserver(entries => {
    entries.forEach(en => {
      if (en.isIntersecting) {
        tabs.forEach(t => t.classList.toggle('active', t.dataset.id === en.target.id));
        const a = tabsEl.querySelector('.active');
        if (a) tabsEl.scrollTo({ left: a.offsetLeft - 16, behavior: 'smooth' });
      }
    });
  }, { rootMargin: '-30% 0px -65% 0px' });
  menuEl.querySelectorAll('.section').forEach(s => io.observe(s));

  // ---------- reveal on scroll ----------
  if (!matchMedia('(prefers-reduced-motion: reduce)').matches) {
    const rv = new IntersectionObserver(es => es.forEach(e => {
      if (e.isIntersecting) { e.target.classList.add('in'); rv.unobserve(e.target); }
    }), { rootMargin: '0px 0px -8% 0px' });
    menuEl.querySelectorAll('.item, .promo-card, .section h2').forEach(el => { el.classList.add('reveal'); rv.observe(el); });
  }

  // ---------- lightbox ----------
  const lb = document.createElement('div');
  lb.className = 'lb';
  lb.hidden = true;
  lb.innerHTML = `
    <button class="lb-x" aria-label="Close">&times;</button>
    <button class="lb-nav prev" aria-label="Previous">&#8249;</button>
    <figure class="lb-fig"><img alt=""><figcaption></figcaption></figure>
    <button class="lb-nav next" aria-label="Next">&#8250;</button>`;
  document.body.appendChild(lb);
  const lbImg = lb.querySelector('img'), lbCap = lb.querySelector('figcaption');
  let cur = 0;

  function show(n) {
    cur = (n + photos.length) % photos.length;
    const p = photos[cur];
    lbImg.src = p.src; lbImg.alt = p.name;
    lbCap.innerHTML = `<strong>${esc(p.name)}</strong><span>${esc(p.th)}</span><em>${esc(p.price)}</em>`;
  }
  function open(n) { show(n); lb.hidden = false; document.body.classList.add('noscroll'); }
  function close() { lb.hidden = true; document.body.classList.remove('noscroll'); }

  menuEl.addEventListener('click', e => {
    const b = e.target.closest('[data-photo]');
    if (b) open(+b.dataset.photo);
  });
  lb.addEventListener('click', e => {
    if (e.target.closest('.lb-nav.prev')) show(cur - 1);
    else if (e.target.closest('.lb-nav.next')) show(cur + 1);
    else if (!e.target.closest('img') || e.target.closest('.lb-x')) close();
  });
  document.addEventListener('keydown', e => {
    if (lb.hidden) return;
    if (e.key === 'Escape') close();
    if (e.key === 'ArrowLeft') show(cur - 1);
    if (e.key === 'ArrowRight') show(cur + 1);
  });
  let sx = null;
  lb.addEventListener('touchstart', e => { sx = e.touches[0].clientX; }, { passive: true });
  lb.addEventListener('touchend', e => {
    if (sx === null) return;
    const dx = e.changedTouches[0].clientX - sx;
    if (Math.abs(dx) > 50) show(cur + (dx < 0 ? 1 : -1));
    sx = null;
  });
})();
