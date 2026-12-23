# Waterfall — Seasons in Motion

A browser-based pixel-art seasonal waterfall scene. No Python, Pygame, or build step is needed for visitors.

## Run locally
Open `index.html` in a modern browser. For best results, use a small local web server:
```powershell
python -m http.server 8000
```
Then visit http://localhost:8000.

## Publish with GitHub Pages
1. Create a public repository on GitHub named `waterfall`.
2. Upload `index.html`, `style.css`, and `script.js` to the repository root.
3. Open **Settings → Pages**.
4. Under **Build and deployment**, choose **Deploy from a branch**.
5. Select branch **main**, folder **/(root)**, then Save.
6. Wait for GitHub Pages to publish. Your link will look like:
   `https://YOUR-USERNAME.github.io/waterfall/`

Visitors only need a web browser and an internet connection. They do not need to install anything.

## Controls
- Pause / resume
- Toggle generated ambient sound (starts only after a click)
- Adjust animation speed
