# Faiyad Hossain — Portfolio

A recruiter-focused, single-page portfolio built with HTML, CSS, and JavaScript. Designed for deployment as a GitHub Pages user site.

## Local preview

Open `index.html` in a browser, or serve the folder locally:

```bash
python3 -m http.server 8000
```

Then visit `http://localhost:8000`.

## GitHub Pages deployment

This site is configured for a **user site** at `https://melcholign.github.io`.

1. Create or rename the repository to `melcholign.github.io` under your GitHub account.
2. Push all files with `index.html` at the repository root.
3. Go to **Settings → Pages**.
4. Set **Source** to **Deploy from branch**.
5. Select branch `main` and folder `/ (root)`.
6. Save and wait a few minutes for the site to publish.

## Resume PDF

Place your resume at:

```
assets/resume.pdf
```

The "Download Resume" buttons in the hero and footer link to this file. The site will work without it, but the download button will 404 until you add the PDF.

## Structure

```
├── index.html
├── css/styles.css
├── js/main.js
├── assets/
│   ├── favicon.svg
│   └── resume.pdf   ← add your PDF here
└── README.md
```

## Customization

- Update content in `index.html`.
- Adjust colors and spacing in `css/styles.css` (`:root` variables).
- Behavior (nav, scroll, email copy) lives in `js/main.js`.
