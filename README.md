# raphaeldilag.xyz

Personal portfolio for **Juan Raphael (Apa) Dilag**, a Business Analyst / Project Manager with a technical background in full-stack and IoT builds. Live at **[raphaeldilag.xyz](https://raphaeldilag.xyz)**.

Built deliberately as a **lean, dependency-free static site**: plain HTML, CSS, and vanilla JavaScript. No framework, no bundler, no build step, no package manager. Deploy by serving the files.

## Stack

- `index.html`: all homepage content, rendered statically so it works without JavaScript and can be crawled.
- `home.css`: homepage styles (Schibsted Grotesk headings, Source Serif 4 body text).
- `home.js`: the Game of Life hero (pauses for reduced motion) and the case study pages, whose text lives in a `PROJECTS` array keyed by id.
- `coursework.html`, `coursework.css`, `coursework.js`: the coursework page. It loads `home.css` first, so both pages share the same fonts, colours and header.
- `documents/`: résumé and certificate PDFs served with the site.

## Run locally

No build step. Either open `index.html` directly, or serve the folder:

```bash
python3 -m http.server
# then visit http://localhost:8000
```

## Deploy

Serve the static files behind any host or CDN (the site is deployed on Vercel with Vercel Web Analytics). Make sure `index.html`, `home.css`, `home.js`, the coursework files and the `documents/` folder are all included.

## Contact

- Email — [juanraphaeldilag@gmail.com](mailto:juanraphaeldilag@gmail.com)
- GitHub — [github.com/apajuan](https://github.com/apajuan)
