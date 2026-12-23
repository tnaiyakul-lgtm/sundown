# Sundown — Image Prompt Sheet (Gemini / ChatGPT)

Workflow: generate **square (1:1)** images with the prefix below, download, run
`python tools/import_image.py <downloaded file> <name>` (makes a 900×900 WebP in `assets/menu/`), then in
`data/menu.json` rename the item's `image_pending` field to `image`.

Free-tier note: Gemini and ChatGPT both cap daily image generations (~20–25 each). When one is full, use the other.

## Prefix (drinks / products)
> Ultra-realistic commercial product photograph, dark moody premium bar in Bangkok, soft warm rim light, shallow depth of field, cold condensation droplets, looks like a real photo, no people, no watermark. Subject:

## Prompts used 2026-12-23 (all 12 done; reuse to regenerate)
| File | Subject |
|---|---|
| `spirit-sangsom.webp` | one bottle of Sang Som Thai spirit with its real label next to a tumbler of amber spirit with ice and a lime wedge |
| `spirit-jw-black.webp` | one bottle of Johnnie Walker Black Label with its real label next to a tumbler of whisky with a large ice cube |
| `spirit-jack.webp` | one bottle of Jack Daniel's Old No. 7 with its real label next to a rocks glass of whiskey on ice |
| `spirit-absolut.webp` | one bottle of Absolut vodka with its real label next to a chilled glass of vodka soda with a lime wheel |
| `spirit-bombay.webp` | one bottle of Bombay Sapphire gin (blue bottle) next to a gin and tonic with a lime wheel |
| `spirit-hennessy.webp` | one bottle of Hennessy VS cognac with its real label next to a snifter of cognac |
| `classic-margarita.webp` | a classic margarita in a coupe or rocks glass with a salt rim and a lime wheel |
| `classic-mojito.webp` | a mojito in a tall glass with crushed ice, fresh mint sprig and lime wedges |
| `classic-gin-tonic.webp` | a gin and tonic in a large balloon glass with ice, a lime wheel and juniper berries |
| `classic-highball.webp` | a Japanese whisky highball in a tall glass with clear ice, soda bubbles and a lemon peel |
| `zero-virgin.webp` | a bright orange-pink non-alcoholic fruit mocktail in a tall glass with ice, passion fruit and blood orange slice |
| `zero-thai-tea.webp` | a tall glass of creamy Thai iced tea with ice, orange-brown colour with milk swirl |

## Already done
Promotions (6): `promo-singha`, `promo-chang`, `promo-heineken`, `promo-regency`, `promo-whisky`, `promo-happyhour`
Beer (6): `beer-singha`, `beer-chang`, `beer-heineken`, `beer-leo`, `beer-tiger`, `beer-asahi`
Spirits (7), classics (4), zero-proof (2): `spirit-regency` plus the 12 in the table above
Cocktails (4) and bites (6): `sundown-spritz`, `smoked-old-fashioned`, `lemongrass-gimlet`, `mango-negroni`, `truffle-fries`, `pork-belly`, `wagyu-sliders`, `salmon-tartare`, `satay`, `burrata`

## Brand-label caution
AI-generated bottles look photographic and usually show the right brand, but label details can be slightly off.
Before launch, replace brand photos with the bar's own product photos if exact labels matter.
