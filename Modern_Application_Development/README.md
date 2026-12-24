# MAD-1 Learning Hub

A lightweight, expandable static learning resource for MAD-1.

## Current scope
- Homepage with planned subject categories.
- CSS learning path with starter notes for selectors, combinators, pseudo-classes and attribute selectors.
- Search, theme toggle, mobile navigation and copy-code buttons.

Other subjects are visible as "Coming soon" and can be added incrementally.

## Run locally
Open `index.html` in a browser, or use the VS Code Live Server extension.

## Deploy with GitHub Pages
1. Create a public GitHub repository (for example `MAD1-Learning-Hub`).
2. Upload all files while preserving the folder structure.
3. Open **Settings → Pages**.
4. Under **Build and deployment**, choose **Deploy from a branch**.
5. Select `main` and `/(root)`, then Save.

The site will be published at:
`https://YOUR_USERNAME.github.io/MAD1-Learning-Hub/`

## Add another subject later
Create a folder under `topics/`, add an `index.html`, and link the shared stylesheet using the appropriate relative path:
- From the root: `assets/css/style.css`
- From `topics/<subject>/`: `../../assets/css/style.css`

Keep shared interactions in `assets/js/app.js`.
