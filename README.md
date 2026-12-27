# Reepinor Lifescience — website redevelopment

A responsive, static corporate website for Reepinor Lifescience, with the original wordmark, a filterable catalogue of ten product presentations across five product families, glassmorphism styling, and a five-scene animated patient-care, dialysis, education, research and ethics hero slideshow with pause/play and reduced-motion support.

## Development
No build tooling or package installation is required. All site files are in the repository root.

Run locally:

```sh
python3 -m http.server 8000
```

Open http://localhost:8000 in a browser. Check JavaScript syntax with:

```sh
node --check app.js
node --check hero-motion.js
```

## Source structure
- `index.html` — website content and semantic page layout.
- `styles.css` — responsive baseline design.
- `polish.css` — glassmorphism and visual refinements.
- `hero-motion.css` — hero slideshow styling, visual motion and gallery controls.
- `catalogue.css` — non-destructive carton masks, themed product photo stages, filter controls and responsive catalogue design.
- `app.js` — navigation, catalogue filters, product details and variant-specific enquiry form.
- `hero-motion.js` — timed hero transitions, pause/resume, manual scene selection and reduced-motion support.
- `assets/` — company wordmark, favicon and illustrative generated clinical, dialysis, research and ethics photography, and nine supplied product carton photographs in `assets/products/`.

## Deployment
The project can be hosted on a standard static web server. If GitHub Pages is used, configure the selected branch and repository root as the publishing source, subject to account/visibility options. Do not change the current company domain or publish a new production version without owner approval.

## Production review
- Verify product descriptions and approved pharmaceutical literature; new product descriptions reproduce visible carton formulation and pack details only.
- Supply an approved packaging photograph for the original Prefiber listing.
- Replace illustrative hero and research imagery with approved corporate or healthcare photography if desired.
- Connect the enquiry form to an approved backend or email service if direct website submission is required. The current form opens the visitor's email application; it does not send or store messages.
- Review mobile, desktop and reduced-motion behavior before production release.

The website source itself contains no credentials or API tokens. Add any future sensitive runtime credentials through protected deployment environment variables, not commits.
