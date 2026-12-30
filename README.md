# Rajesh Raman – Portfolio 🚀

My personal portfolio website built with **React**, **Vite**, **TailwindCSS**, and modern UI/UX enhancements.  
It showcases my career path, skills, projects, resume, and more — with beautiful animations, glassmorphism effects, and responsive design.

## 🌐 Live Demo

[**View Portfolio**](https://rajeshbosak.github.io/portfolio/)

## 📌 Features

- 🌓 **Dark/Light mode** toggle
- 🎨 **Glassmorphism & background particle effects**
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
- **Animations:** Custom CSS & JS effects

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

## 🐳 Run with Docker

```bash
docker build -f dockerfile -t portfolio .
docker run --rm -p 8080:80 portfolio
```

Then open <http://localhost:8080/portfolio/>.
