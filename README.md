# Shruti Mishra — Personal Portfolio

A responsive portfolio built with semantic HTML, CSS, and vanilla JavaScript. The refinement layer in `enhancements.css` adds a portrait-led hero, richer skill cards, responsive layouts, and a dedicated resume section.

## Local preview

From the repository root, run `python -m http.server 5500` and open `http://localhost:5500`.

## Add the profile image and resume

Place the supplied portrait at `assets/shruti.webp` (WebP is recommended; the page uses a 4:5 crop and `object-fit: cover`). Place the resume PDF at `assets/resume.pdf`. The photo and resume are referenced by the page but need to be added to the repository as binary assets.

## GitHub Pages

1. Open repository **Settings → Pages**.
2. Select **Deploy from a branch**.
3. Choose `main` and `/ (root)`, then save.
4. Open the Pages URL shown in Settings after deployment completes.

## Updating the site

- Edit projects and certifications in `index.html`.
- Edit styling in `style.css` or the refinement layer `enhancements.css`.
- The skills cards use descriptive tags and animated decorative bars, not proficiency percentages.
- Current-learning content has been removed; the resume section now has a dedicated navigation link and download button.
