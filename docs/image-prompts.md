# Sundown — Image Prompt Sheet (Gemini / ChatGPT)

Use the **same style prefix on every image** so the whole menu looks like one photo shoot.
Generate each image **square (1:1)**, save as the filename shown, put files in `assets/menu/`, then tell Claude. (Claude converts to WebP/resizes if needed.)

## Style prefix (paste before every dish prompt)

> Professional editorial food and cocktail photography for a premium dark-themed bar in Bangkok. Moody low-key lighting, near-black slate or dark wood surface, soft warm rim light from the side, subtle warm bokeh in the background, shallow depth of field, rich contrast, 45-degree angle, centered composition with space around the subject, photorealistic, sharp focus, no text, no logos, no hands, no people, no watermark. Subject:

## Items

| File | Subject (append after the prefix) |
|---|---|
| `sundown-spritz.webp` | A large wine glass of orange spritz cocktail with ice, a blood-orange wheel garnish, bubbles visible, condensation on the glass |
| `smoked-old-fashioned.webp` | A rocks glass with a large clear ice cube, amber bourbon old fashioned, orange peel twist, wisps of smoke rising |
| `lemongrass-gimlet.webp` | A chilled coupe glass of pale green gimlet, a lemongrass stalk and a kaffir lime leaf garnish |
| `mango-negroni.webp` | A rocks glass of deep orange-red negroni with a large ice cube, a thin mango slice and a dusting of toasted coconut |
| `truffle-fries.webp` | Crispy golden fries piled in a black bowl, shaved parmesan, a small ramekin of garlic aioli |
| `pork-belly.webp` | Golden crispy pork belly cubes on a dark plate, a small dish of spicy dipping sauce, sliced red chili |
| `wagyu-sliders.webp` | Three mini wagyu burgers on a dark wooden board, melted cheddar, glossy brioche buns, caramelized onion jam |
| `salmon-tartare.webp` | Diced fresh salmon tartare molded on a plate with avocado, black sesame, crispy wonton chips |
| `satay.webp` | Grilled chicken satay skewers on a dark plate, peanut sauce in a small bowl, cucumber relish |
| `burrata.webp` | A whole burrata on sliced heirloom tomatoes, basil oil drizzle, balsamic pearls, toasted sourdough on the side |

## Tips
- If a result looks off (extra fingers of garnish, text on glass), regenerate rather than editing.
- Keep the **same tool** for drinks and food if possible; ask the tool to "match the style of the previous image" for follow-ups in the same chat.
- Replace the sample dishes/prices in `data/menu.json` first, then regenerate prompts for the final list (ask Claude).
