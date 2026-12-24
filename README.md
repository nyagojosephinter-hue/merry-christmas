# Nyago Donjoze — merry Chritmass.

A cinematic, single-page animated Christmas greeting built with plain HTML, CSS, inline SVG, Canvas 2D, and vanilla JavaScript — zero frameworks, zero build step, and ready for GitHub Pages.

> **"Nyago Donjoze wishes u a fuckin' merry Chritmass."**

## Features

- **Oversized 3D glowing cursive greeting** positioned centre-left with a festive Santa hat perched on `Nyago`, multi-color gradient lettering, layered shadows/glow, and a sweeping golden flourish with holly leaves and berries.
- **Layered winter-night scenery** built as separate vector layers:
  - Starry winter night sky with twinkling stars and drifting aurora glow.
  - Distant misty snow-covered pine forest and snowy hills.
  - Warm illuminated wooden cabin on the left with rising chimney smoke, glowing windows, roof-eave string lights, and icicles.
  - Small distant warm-lit cottage nestled in the pines.
  - Rustic snow-covered wooden fence, flickering vintage lantern, lush Christmas wreath with red satin bow, and wrapped Christmas presents.
  - Smiling snowman with fluttering scarf and a radiant glowing Christmas tree near the lower centre.
  - Overhanging snow-covered branches with twinkling C9 Christmas bulbs across the top.
- **Isolated existing background layer** (`div.wallpaper`) preserved untouched from the original project with **no CSS filters, hue rotations, or color-cycling overlays** applied to it.
- **Constant heavy 4-layer snowfall** rendered locally on `<canvas id="snowfall">` using pre-rendered offscreen sprites (tiny distant particles, medium realistic flakes & crystals, large foreground flakes, and close blurred bokeh snow) with varying speeds and wind drift. Runs automatically with no toggle button.
- **Automatic 1-second colour-cycling** via smooth `@property` CSS custom-property transitions across seven palettes: Emerald Green, Christmas Red, Golden Yellow, Icy Blue, Turquoise, Violet, and Magenta (updating the sky, ambient snow tint, greeting lettering, top bulbs, and tree lights).
- **Hidden looping background music** playing a locally stored violin instrumental arrangement of *Jingle Bells* (public domain composition, 1857) at `assets/jingle-bells-violin.mp3` with no visible player controls or hints. It attempts immediate autoplay on load and silently starts on the first user interaction if the browser blocks audible autoplay.
- **Fully responsive** across large desktops, laptops, tablets, Android phones, and iPhones (including landscape orientation).

## Project structure

```text
.
├── index.html                    # Semantic multi-layer markup & inline SVG scenery
├── styles.css                    # @property color-cycling theme, 3D typography & responsive layout
├── app.js                        # Starfield, 1s palette cycler, 4-layer snowfall & hidden autoplay audio
├── assets/
│   └── jingle-bells-violin.mp3   # Seamless 97.5s looping violin instrumental (public domain)
└── README.md
```

## Run locally

Open `index.html` in any modern browser, or serve the folder locally:

```bash
python3 -m http.server 8080
```

Then visit `http://localhost:8080`.

## Publish with GitHub Pages

1. Commit and push `index.html`, `styles.css`, `app.js`, `assets/jingle-bells-violin.mp3`, and `README.md` to your repository's default branch (`main`).
2. Open **Settings → Pages** in the GitHub repository.
3. Under **Build and deployment**, select **Deploy from a branch**.
4. Choose `main` and the `/(root)` folder, then click **Save**.

GitHub Pages will serve the site directly with all local assets intact.

## Customise

- **Greeting text:** Edit the `<span>` elements (and matching `data-text` attributes) inside `<h1 class="hero-headline">` in `index.html`.
- **Colour palettes:** Edit the `PALETTES` and `BULB_COLORS` arrays in `app.js`.
- **Audio:** Replace `assets/jingle-bells-violin.mp3` with any legally licensed MP3 recording keeping the same filename.
