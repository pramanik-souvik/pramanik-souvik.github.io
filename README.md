# pramanik-souvik.github.io

Source for my personal research website at **[pramanik-souvik.github.io](https://pramanik-souvik.github.io/)**: research questions, publications with method diagrams, projects, and CV.

It is a static site with no build step, served by GitHub Pages from the `main` branch. Pages share one stylesheet and one script; content lives in plain JavaScript data files.

## Pages

| Page | What it shows |
|---|---|
| `index.html` | Introduction, papers-over-time chart, interactive pipelines for four selected papers, recent news |
| `research.html` | Four research questions, each with a featured method diagram and its papers |
| `publications.html` | Every paper with search, filters, BibTeX and a "How it works" diagram, plus a papers-by-month chart |
| `projects.html` | Research code and engineering projects as image cards |
| `cv.html` | Experience, education, skills, and the CV and résumé PDFs |

## Files

| File | Purpose |
|---|---|
| `site.js` | Site content (news, selected papers, projects, experience, skills) and all page rendering |
| `pubs.js` | Publication list (generated from Google Scholar and Semantic Scholar) |
| `diagrams.js` | One method diagram per paper, written from each paper's abstract |
| `style.css` | All styles, light and dark themes |
| `assets/projects/` | Figures and screenshots taken from the project repositories |
| `avatar.png`, `avatar.webp` | Profile illustration (WebP served first, PNG fallback) |
| `assets/social/` | 1200×630 link-preview cards, one per page |
| `404.html` | Not-found page (GitHub Pages serves it automatically) |
| `sitemap.xml`, `robots.txt` | For search engines; update `lastmod` in the sitemap after big changes |
| `favicon.svg`, `apple-touch-icon.png` | Browser and home-screen icons |
| `souvik_cv.pdf`, `souvik_resume.pdf` | CV and résumé |

To add a paper, add it to `pubs.js` and, optionally, a diagram to `diagrams.js` with a `key` that matches part of its title. To add a project, add an entry to `projects` in `site.js` with either an `img` from `assets/projects/` or a drawn `cover`.

When you change `style.css` or any `.js` file, bump the `?v=` number in the `<link>` and `<script>` tags of every page so browsers fetch the new version.

## Running locally

```bash
python3 -m http.server 8000
# then open http://localhost:8000
```

## Contact

Souvik Pramanik, Research Assistant at the Systems on Embodied AI Lab, North South University, Dhaka. Email: pramanik-souvik@protonmail.com

The code is free to reuse as a template. The personal content (text, images, CV) is not.
