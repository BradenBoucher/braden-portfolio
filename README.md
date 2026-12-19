# bradenboucher.com

Static site: one `index.html`, no build step. Hosted on Vercel; DNS on Namecheap BasicDNS.

- `index.html` – the whole page: markup, styles, and the interferometer-mesh hero script
- `fonts/` – self-hosted Archivo and Source Serif 4 (variable, SIL OFL)
- `images/` – photos, paper thumbnails, `og.png` social preview
- `docs/` – CV and paper PDFs (`Boucher_CV.pdf` is what the site links to)
- `vercel.json` – redirects old subpage URLs (/cleo, /experience, …) to sections

Preview locally: `python3 -m http.server` in this folder, then open http://localhost:8000.

Update the CV by replacing `docs/Boucher_CV.pdf` (keep the name).
