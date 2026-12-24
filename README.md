# Merry Christmas! — Christmas Magic

A festive, single-page Christmas greeting made with plain HTML, CSS, inline SVG, and vanilla JavaScript. Santa appears as a full-screen background illustration, festive lights glow overhead, and a dense snowfall animation runs continuously while the page is open.

## Run locally

Open `index.html` in any modern browser. No server, build step, external font, framework, or dependency is required.

## Publish with GitHub Pages

1. Create a GitHub repository for the website.
2. Add `index.html` and `README.md` to the repository root.
3. Push the files to your default branch (usually `main`).
4. Open **Settings → Pages** in the repository.
5. Under **Build and deployment**, choose **Deploy from a branch**.
6. Select your default branch and the `/(root)` folder, then save.

GitHub Pages will provide the public website URL in the Pages settings.

## Customise the greeting

Open `index.html` and edit the text inside `<section class="hero">`. The page uses a single inline SVG scene, so there are no separate image files to upload.

## Notes

- Santa's scene is an inline SVG wallpaper layer behind the greeting.
- Snowfall is drawn locally on a canvas and continues automatically while the page is open.
- The page is responsive and works on desktop and mobile browsers.
- No external assets or libraries are loaded.
