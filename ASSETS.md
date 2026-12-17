# Graphics to make (ChatGPT image prompts)

Save every file as a **PNG with a transparent background** at the exact path shown (inside `public/`). The site checks which files exist when it builds. Anything missing keeps its current built-in placeholder, so you can add art a few files at a time and redeploy.

**For each image:** paste the **style block** first, then the prompt. Generate several and keep the best. Before saving, crop tight around the subject with little empty space. After adding files, run `npx vercel --prod` (or ask me).

---

## Style block (paste before every prompt)

> Toy-like low-poly 3D illustration, soft-shaded and slightly glossy, chunky rounded shapes, bold flat colour blocks, gentle studio lighting from the top-left, a soft contact shadow directly under the object, no outlines, no text, no logos, no watermark. Clean, playful, premium, in the style of an educational app's 3D icons. Isolated on a fully transparent background, centred, with the whole object in frame.

Palette to keep everything consistent: coral `#FF7A59`, violet `#7C5CFF`, blue `#3D6BFF`, amber `#FFB020`, pink `#FF5CA8`, teal `#14B8A6`, green `#22C55E`, near-black `#14151A`, and white.

---

## 1. Your avatar: turnaround (6 angles)
Used for: the loader (the frames spin like a flipbook turntable), the opener, and the About panel.

**First generate the front view.** Then, for each other angle, attach that image and say "the same character, same proportions and colours, now seen from …" so all six match.

> A small chunky toy character representing a young South Asian product designer: big round head, short dark hair, warm brown skin, simple dot eyes and a small smile, coral `#FF7A59` hoodie, blue `#3D6BFF` backpack, dark trousers, chunky white sneakers. Proportions like a vinyl toy, about 2.5 heads tall. Standing in a relaxed neutral pose, arms by its sides.

| File | Angle |
|---|---|
| `public/art/avatar/0.png` | front |
| `public/art/avatar/1.png` | front three-quarter, turned to its left (our right) |
| `public/art/avatar/2.png` | side profile facing right |
| `public/art/avatar/3.png` | back |
| `public/art/avatar/4.png` | side profile facing left |
| `public/art/avatar/5.png` | front three-quarter, turned to its right (our left) |
| `public/art/avatar/wave.png` | front, one hand raised in a friendly wave (for the opener) |

Size: 1024×1024. All 6 turnaround frames need the character the same size and in the same spot within the frame.

---

## 2. Place illustrations: panel heroes (6)
These show large at the top of each place's panel. Make them square, 1024×1024.

| File | Prompt |
|---|---|
| `public/art/places/home.png` | A wooden drafting table with a blueprint sheet, a ruler and a pencil, and a teal-and-white hot-air balloon tethered to the table, floating above it. |
| `public/art/places/about.png` | A small passport-office kiosk with a coral-and-white striped awning. On the counter: an open passport, a big rubber stamp and a few postcards. |
| `public/art/places/projects.png` | A tiny studio building made of two tall phone screens and a desktop browser window, with violet UI cards, buttons and sliders floating out of the screens like a design system exploding outwards. |
| `public/art/places/experience.png` | A little blue toy steam train with two carriages on a short curved track, with a small station sign post (no text) and a puff of white steam. |
| `public/art/places/testimonials.png` | A cosy amber café front with an awning, two small round tables, a steaming cup of chai, and three white speech bubbles floating above. |
| `public/art/places/contact.png` | A pink post box with a round top and a letter slot, an envelope halfway in, and two white paper planes flying out in an arc. |

---

## 3. Passport stamps (6)
These appear in the loader, on each panel when you collect it, in the "Stamp collected" message and on the map. 512×512, **flat 2D for this set only**: replace the style block with this one.

> Flat vector passport stamp, single ink colour, slightly rough rubber-stamp texture with a few faded patches, circular or rounded-rectangle frame with a double border and a small icon in the middle, no words, no numbers, transparent background, slightly rotated.

| File | Ink colour | Icon in the middle |
|---|---|---|
| `public/art/stamps/home.png` | teal `#14B8A6` | hot-air balloon |
| `public/art/stamps/about.png` | coral `#FF7A59` | paper airplane over a globe |
| `public/art/stamps/projects.png` | violet `#7C5CFF` | phone screen with a cursor |
| `public/art/stamps/experience.png` | blue `#3D6BFF` | train front |
| `public/art/stamps/testimonials.png` | amber `#FFB020` | coffee cup with a speech bubble |
| `public/art/stamps/contact.png` | pink `#FF5CA8` | envelope |

---

## 4. "Aha!" spark icons (5)
These appear on the Aha card when someone finds a hidden spark, and next to each item in the About panel. 512×512, 3D style block.

| File | Prompt |
|---|---|
| `public/art/personality/0.png` | A small suitcase covered in travel stickers, with a tiny Sri Lankan elephant figurine and a Vietnamese conical hat resting on top. |
| `public/art/personality/1.png` | A steaming clay pot of Hyderabadi biryani next to a glass of Vietnamese iced coffee. |
| `public/art/personality/2.png` | A pair of chunky running shoes and a race bib (no numbers) with a finish-line ribbon. |
| `public/art/personality/3.png` | A retro boombox with colourful music notes and a tiny disco ball. |
| `public/art/personality/4.png` | Five overlapping speech bubbles in different colours, each holding a different script-like squiggle (not real letters). |

These follow the order of `personality` in `content.ts`. If you reorder that list, rename these files to match.

---

## 5. Small icons (3D style, 512×512)

| File | Prompt | Used in |
|---|---|---|
| `public/art/icons/spark.png` | A faceted yellow gem shaped like a lightning bolt, glowing softly. | Aha card, map legend |
| `public/art/icons/medal.png` | A round gold medal with a star in the middle and a violet ribbon. | World Explorer badge |
| `public/art/icons/compass.png` | A chunky toy compass with a coral needle. | Map button |

---

## 6. Share image (1)
`public/og.png`, **1200×630, not transparent**. This is the preview image when the link is shared on LinkedIn, WhatsApp and other apps.

> Toy-like low-poly 3D isometric mini city on a small island floating in a light blue sea: pastel houses, streets with white lane dashes, little shops with striped awnings, palm trees, a toy train, a hot-air balloon, a post box. Clean white sky fading to soft lavender at the bottom. Leave the left 40% of the image calm and empty for a headline. No text.

---

## 7. Explorer skins: visitor avatars (8 presets)
Shown as **preset cards in the avatar builder**, so a visitor can pick a ready-made look with one tap, then fine-tune it. Each preset maps to the builder's options (skin, hair, outfit colour, extra), so the 3D walker matches its card.

Use the 3D style block above, then add:

> Full-body chunky toy character, about 2.5 heads tall, standing in a friendly three-quarter pose, waving slightly. Big round head, simple dot eyes and a small smile, smooth matte skin, soft cloth hoodie with visible fabric folds, chunky sneakers with stitching detail. More realistic materials than a flat toy (subtle skin subsurface glow, fabric texture, rubber soles), still stylised and cute. 1024×1024, transparent background, whole body in frame, the same size and position in every image.

Then describe each one:

| File | Character |
|---|---|
| `public/art/skins/0.png` | light skin, short black hair, coral `#FF7A59` hoodie, blue backpack |
| `public/art/skins/1.png` | medium skin, long dark-brown hair, violet `#7C5CFF` hoodie, film camera on a strap |
| `public/art/skins/2.png` | medium-brown skin, black hair in a top bun, blue `#3D6BFF` hoodie, pink headphones |
| `public/art/skins/3.png` | deep-brown skin, short curly black hair, amber `#FFB020` hoodie, matching cap |
| `public/art/skins/4.png` | light-medium skin, shaved head, green `#22C55E` hoodie, no accessory |
| `public/art/skins/5.png` | medium skin, copper-brown long hair, pink `#FF5CA8` hoodie, blue backpack |
| `public/art/skins/6.png` | brown skin, grey short hair (a cheerful grandparent), blue hoodie, camera |
| `public/art/skins/7.png` | deep-brown skin, black bun, coral hoodie, headphones |

---

## 8. Ground and building textures (make the island feel real)
These are **seamless, tileable** square textures wrapped onto the 3D streets, grass, water and walls. Use this block **instead of** the 3D style block:

> Seamless tileable texture, top-down orthographic view, even soft lighting with no shadows or highlights in one direction, no perspective, no objects, no text. Stylised realism: real material detail but slightly simplified and clean, pleasant saturated colours. 1024×1024, edges must wrap perfectly when tiled.

| File | Texture |
|---|---|
| `public/art/textures/grass.png` | short, lush park grass with tiny clover and a few small daisies, fresh green `#9BD65A` |
| `public/art/textures/road.png` | smooth light-grey asphalt with fine aggregate and faint wear, no markings |
| `public/art/textures/pavement.png` | warm sandstone paving slabs in a neat grid with thin grout lines |
| `public/art/textures/water.png` | clear turquoise shallow sea seen from above, soft ripples and caustic light patterns |
| `public/art/textures/sand.png` | fine golden beach sand with subtle ripples |
| `public/art/textures/wall.png` | smooth painted plaster wall, off-white, very subtle hand-trowelled texture |
| `public/art/textures/roof.png` | terracotta roof tiles in neat rows |

---

## 9. Sky backdrop (1)
`public/art/sky.png`, **2048×1024, not transparent.**

> Soft daytime sky for a playful 3D game: light blue at the top fading to warm white at the horizon, a few fluffy stylised cumulus clouds, a gentle sun glow in the upper right. No land, no birds, no text.

---

## A note on fully realistic 3D
ChatGPT makes flat images, so it can't produce the 3D models themselves. The art above makes the island look more real through textures, the sky and skin cards. If you also want realistic **3D** people, trees and buildings, the next step is free low-poly 3D model packs (CC0 licence, for example Kenney or Quaternius). That would add downloads, so it needs your go-ahead first.

## Checklist
- [ ] Avatar turnaround 0–5 + wave
- [ ] 6 place illustrations
- [ ] 6 passport stamps
- [ ] 5 Aha icons
- [ ] 3 small icons
- [ ] og.png
- [ ] 8 explorer skins
- [ ] 7 textures
- [ ] sky.png
