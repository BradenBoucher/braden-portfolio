# bradenboucher.com

Static site: one `index.html`, no build step. Hosted on Vercel; DNS on Namecheap BasicDNS.

- `index.html` – the whole page (name, two lines, four contact orbs)
- `images/` – wallpaper, orb icons, `og.png` social preview
- `fonts/` – self-hosted Hind (SIL OFL)
- `docs/` – CV and paper PDFs, kept so old links still work (not linked from the page)
- `vercel.json` – redirects old subpage URLs (/cleo, /experience, …) to the homepage

Preview locally: `python3 -m http.server` in this folder, then open http://localhost:8000.
