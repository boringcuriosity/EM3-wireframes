# Prompt: design a GoodFlip deck

Paste everything below into Claude Code, opened in the EM3 repo, then fill in section 7.

---

You are designing a new presentation deck for GoodFlip, inside the EM3 wireframes repo. It must look and feel as polished as our two existing decks. Study them first, then wait for my brief at the end of this prompt before you build anything.

## 1. The repo

- GitHub: `boringcuriosity/EM3-wireframes` (branch `main`). Everything is static HTML in `app/public/`.
- Run locally: `cd app && npm run dev`, then open http://127.0.0.1:5180/
- Deploy: pushing `main` makes Vercel build `app/` (live at em3-wireframes.vercel.app). **Do not commit or push until I say so.**
- Put the new deck in its own folder: `app/public/v7/<deck-name>/index.html`, one file, with images in a sibling `img/` folder.

## 2. Read these two decks first. They are the reference.

1. **Home IA deck:** `app/public/home-lab/deck.html` (http://127.0.0.1:5180/home-lab/deck.html)
2. **Nutrition Sufficiency deck:** `app/public/v7/nutrition-sufficiency-deck/index.html` (http://127.0.0.1:5180/v7/nutrition-sufficiency-deck/index.html)

Open both in the browser and click through every slide before writing anything. Copy their system exactly; do not invent a new one:

- **Stage:** a fixed 1920×1080 `.stage` scaled to fit the window; one `<section class="slide">` per slide; arrow keys and prev/next buttons; a "1 / 20" counter; `#N` in the URL jumps to a slide.
- **Type:** Manrope (500 to 800) for everything, with Playfair Display italic for one emphasised phrase per headline (`<em>` in green). Small uppercase green "eyebrow" labels above headlines.
- **Colour:** pure white backgrounds and the CSS tokens on `:root` in those files (ink `#101828`, grays, brand green `#299D6B` family, indigo `#444CE7` family, gold `#E7C144` family). Only those tokens.
- **Slide types:** cover (logo, big title, one visual), chapter dividers (big number and an indigo scene), content slides (headline, then one clear visual), and a closing slide.
- **Motion:** elements fade and rise in with `.reveal` and a `--d` delay. Use transform and opacity only, never width or height. Smooth ease, no bounce.
- **Layout:** generous whitespace, one idea per slide, a visual over a paragraph, cards with 28 to 36px radius and hairline borders.

## 3. Reuse the real product components. Never redraw them.

### Eat (Nutrition Sufficiency)

- Day screen: `app/public/v7/r3/eat.html`
- **Cloud Drop score:** embed it as an iframe, as the Nutrition deck cover does (change `score=` to the number you need):
  `../r3/heroes/cloud/index.html?build=35&embed=1&k=.88&er=.102&ey=-.095&y=.03&v=Cloud%20Drop&intro=murmuration&score=86`
- **"What shaped your score?" macro card** (calories line, then Protein, Carbs, Fats glass tiles): styles in `eat.html` (`.macros.tiles`) and a copy in the Nutrition deck (`.nsv`). Glyphs come from `app/public/v7/icons/glyph-masks.css` (`glyph-protein`, `glyph-carbs`, `glyph-fats`).
- **Meal scenes** (soft indigo illustrations): `app/public/v7/icons/meals/bg/*.webp` (pre, bf, msnack, lunch, snack, dinner, bed)

### Move (Momentum)

- Screens and score: `app/public/move/` (`index.html`, `momentum.js`, `momentum-score.html`) and the Move deck `app/public/move/deck.html`
- Scenes: `app/public/v7/icons/move/bg/*.webp` (morning, afternoon, evening, night and more)

### Mind (Rhythm)

- Screen: `app/public/v7/mind/index.html` (`rhythm.js`); older build and deck in `app/public/mind/` (`deck.html`)
- Scenes: `app/public/v7/icons/mind/bg/*.webp`

### Home

- Home lab screen: `app/public/home-lab/screen.html` (hero portal, Eat, Move, Mind tiles, Today list)
- Pictograms already in use: `app/public/home-lab/a/pic-*.png`
- Coach photos: `app/public/home-new/a/coach-1.jpg` and others (Eat Coach Vrushali Atavale, Move Coach Bhavan Bhavsar)

Design system: https://goodflip-design.vercel.app (foundations: colors, type, pictograms).

## 4. Pictograms

- **Reuse first:** the set at https://goodflip-design.vercel.app/foundations/pictograms (Care programs, Lab tests, Shop, Nutrition, Movement, Sleep, Stress, Lock) and `app/public/home-lab/a/pic-*.png`.
- **If a new one is needed:** copy the "Pictogram generation prompt" from that page into Gemini (gemini.google.com), fill in only the subject block, and leave the visual-language block untouched. Also attach a screenshot of 3 or 4 existing pictograms as a style reference.
- **The look is fixed:** one object, three-quarter view, extruded; a green gradient face (`#3E8F62` to `#CFEBD8`), a white side wall with navy polka dots, a flat navy top cap (`#1C2B45`), and one rounded navy outline.
- **Keep subjects simple:** one object (for example a plain ring with a slash for "avoid"). No scenes.
- **Finish it properly:** download it, remove the white background (inside enclosed holes too), crop it square with even margins, save it as a transparent PNG in the deck's `img/` folder, and size it to match its neighbours.
- One pictogram per card. Never recolour or rotate them.

## 5. Copy rules

- Plain, warm, simple words. No jargon, no AI words, and **never an em dash** (use a comma, full stop or colon).
- Decks for stakeholders explain what happens between the coach and the user, in the third person ("the plan the coach built for the user"), never "you" or "your".
- Short headlines with one green italic phrase. One short line under a visual beats a bullet list.
- Explain rules in words, without numbers or formulas, unless I ask for them.
- Every claim must match the live product. Read the real logic before writing (for Eat: MyTatvaCore v8 diet helper and the coach portal's DietV2). If the product does not do something, do not say it does; tell me instead.
- Sound confident, but never claim "clinically proven", studies or statistics we do not have.

## 6. How to work

- Before you build, outline the slides and show me the list.
- After every change, open the deck in Chrome, look at each slide you touched (and at phone width), and fix overlaps, cut-off text and empty-looking cards before reporting back.
- Change only what I ask. When a choice is open, give me 2 to 4 named options with one recommended.
- End each reply with the localhost link to the slide (`…/index.html#N`).

## 7. Now, the deck I want to design

Here is the context for my deck:

- **Topic:**
- **Who it is for** (stakeholders, coaches, marketing, users):
- **What they should understand or decide by the end:**
- **The story or sections I have in mind:**
- **Live code, docs or screens it must stay true to:**
- **Anything to avoid:**
