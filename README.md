# Rajesh Raman – Portfolio 🚀

My personal portfolio website built with **React**, **Vite**, **TailwindCSS**, and a hand-written WebGL particle stage.  
It showcases my career path, skills, projects, resume, and more — with scroll-driven motion, a different colour for every project, and responsive design.

## 🌐 Live Demo

[**View Portfolio**](https://rajeshbosak.github.io/portfolio/)

## 📌 Features

- 🌓 **Dark/Light mode** toggle
- 🎨 **A WebGL particle portrait** that reshapes into each project, role and skill as you scroll (`src/stage`)
- 📱 **Fully responsive design**
- 📄 Dedicated pages for:
  - Career Path
  - Technical Skills
  - Projects
  - Resume
  - About Me
- ⚡ **Built with Vite** for lightning-fast performance

## 🛠 Tech Stack

- **Frontend:** React, TailwindCSS
- **Build Tool:** Vite
- **Deployment:** GitHub Pages
- **Icons:** Lucide Icons
- **Animations:** WebGL and CSS, both respecting reduced-motion settings

## 🚀 Deployment

The live site is served by **GitHub Pages** from the `gh-pages` branch.

**Automatic:** every push to `master` builds the site and publishes it, using
[`.github/workflows/deploy.yml`](.github/workflows/deploy.yml). To release, merge `develop` into `master`.
You can also start a deploy by hand from the **Actions** tab with **Run workflow**.

**Manual, from your machine:**

```bash
npm ci
npm run deploy-gh
```

This builds the site and pushes it to `gh-pages`, so there is no separate build step.

## 🔎 Search and link previews

`npm run build` writes a separate HTML file for every page, plus `404.html` and `sitemap.xml`.
Page titles, descriptions and the structured data live in [`src/seo.js`](src/seo.js).

- **Adding a page:** add the route to `src/App.jsx` and an entry to `src/seo.js`.
- Components also render in Node during the build, so use `window`, `document` and
  `localStorage` only inside effects and event handlers.
- The link preview image is `public/og-image.jpg` (1200 × 630).

### Vercel

The site also builds on [Vercel](https://portfolio-olive-theta-28.vercel.app/), where it is served from the root
instead of `/portfolio/`. [`vercel.json`](vercel.json) sets this up. Search engines are pointed to the GitHub Pages
address on both copies. To change that, edit `SITE_URL` in `src/seo.js`.

## 🐳 Run with Docker

```bash
docker build -f dockerfile -t portfolio .
docker run --rm -p 8080:80 portfolio
```

Then open <http://localhost:8080/portfolio/>.
