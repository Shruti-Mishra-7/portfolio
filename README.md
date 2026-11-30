# Shruti Mishra — Portfolio

I made this portfolio to introduce myself, share the projects I am working on, and document the tools and technologies I am learning as a computer science student focused on AI and machine learning.

The site is built with semantic HTML, CSS, and vanilla JavaScript. It does not need a framework, build step, paid service, or external icon package.

## Run it locally

From the project folder, start a simple local server:

```bash
python -m http.server 5500
```

Then visit <http://localhost:5500> in your browser.

## Add my portrait and resume

The profile card expects my portrait at `assets/shruti.webp`. The image is contained within the original profile-card layout and scales down on smaller screens. If the image file is missing, the SM monogram is used instead.

The resume links expect a PDF at `assets/resume.pdf`. Add the PDF at that path to make the resume download work.

## Publish with GitHub Pages

1. Open this repository’s **Settings → Pages**.
2. Under **Build and deployment**, choose **Deploy from a branch**.
3. Select the `main` branch and `/ (root)` folder, then save.
4. Open the published Pages URL displayed in the Pages settings when deployment finishes.

## Updating the portfolio

- Edit the project cards and certification entries in `index.html`.
- The skills section has a labeled icon for every listed tool. The small diagrams are decorative and do not show proficiency scores.
- Resume content is linked from the navigation and the hero; replace `assets/resume.pdf` when I update my resume.
- Main site styles are in `style.css`; responsive portfolio refinements are in `enhancements.css`.
- Theme selection, the mobile menu, scroll reveals, and the lightweight hero particle background are handled in `script.js`.

## Accessibility and motion

The page uses semantic sections, a skip link, visible keyboard focus, responsive layouts, and reduced-motion handling for decorative animations.
