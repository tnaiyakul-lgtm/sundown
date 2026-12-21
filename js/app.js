(async function () {
  const menuEl = document.getElementById('menu');
  const tabsEl = document.getElementById('tabs');
  const esc = s => String(s ?? '').replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));

  let data;
  try {
    data = await (await fetch('data/menu.json', { cache: 'no-cache' })).json();
  } catch (e) {
    menuEl.innerHTML = '<p class="loading">Menu unavailable. Please ask our team.</p>';
    return;
  }

  const fmt = n => Number(n).toLocaleString('en-US');

  tabsEl.innerHTML = data.categories
    .map(c => `<button class="tab" data-id="${esc(c.id)}">${esc(c.name)}</button>`).join('');

  menuEl.innerHTML = data.categories.map(c => `
    <section class="section" id="${esc(c.id)}">
      <h2>${esc(c.name)}</h2>
      <p class="th">${esc(c.th)}</p>
      ${c.items.map(i => `
        <article class="item">
          ${i.image ? `<img class="item-img" loading="lazy" src="assets/menu/${esc(i.image)}" alt="${esc(i.name)}" onerror="this.remove()">` : ''}
          <div class="item-body">
            <div class="item-head"><h3 class="item-name">${esc(i.name)}</h3><span class="item-price">${fmt(i.price)}</span></div>
            <p class="item-th">${esc(i.th)}</p>
            ${i.desc ? `<p class="item-desc">${esc(i.desc)}</p>` : ''}
            ${(i.tags || []).length ? `<div class="tags">${i.tags.map(t => `<span class="tag ${esc(t)}">${esc(t)}</span>`).join('')}</div>` : ''}
          </div>
        </article>`).join('')}
    </section>`).join('');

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
})();
