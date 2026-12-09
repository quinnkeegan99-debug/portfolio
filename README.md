# Keegan Quinn — portfolio

A plain static site with no build step: `index.html`, `style.css`, `app.js` and an `assets/` folder.

## Run it on your computer
Open `index.html` in a browser, or for the closest match to the live site run
`python3 -m http.server` in this folder and visit http://localhost:8000.


## Put it on GitHub Pages
1. On github.com, create a new public repository (for example `portfolio`).
2. Choose **Add file → Upload files**, and drag in everything in this folder (`index.html`, `style.css`, `app.js`, `README.md` and the `assets` folder). Commit.
3. Go to **Settings → Pages**. Under **Build and deployment**, set Source to **Deploy from a branch**, Branch to `main`, Folder to `/ (root)`, and Save.
4. After a minute or two the site is live at `https://<your-username>.github.io/<repo-name>/`.

To replace your current portfolio instead, upload these files into that repository (replacing its old files), and switch its Pages source from GitHub Actions to **Deploy from a branch** as in step 3, since this site needs no build.

## Editing
- Projects, photo captions, terminal text and easter eggs are all near the top of `app.js`.
- The resume page shown in the window is the `<template id="resumeTpl">` block in `index.html`; the downloadable PDF is `assets/Keegan_Quinn_Resume.pdf`.
- New album photos: add the image to `assets/` and a line to the `PHOTOS` list in `app.js`.
