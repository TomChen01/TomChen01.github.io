# Hongyi (Tom) Chen · Personal website

[Visit the site](https://tomchen01.github.io/) · [Research & experience](https://tomchen01.github.io/about/) · [Course notes](https://tomchen01.github.io/notes/)

I use this site to share my research, projects, and notes from AI and machine learning courses.

## Local development

The site uses Astro and Tailwind CSS. From the repository root, run

```sh
npm install
npm run dev
```

To preview the static site, run `npm run build` followed by `npm run preview`. The development and build scripts both run `scripts/assets.mjs` before starting Astro.

Pages live in [src/pages](src/pages) and share the layout defined in [BaseLayout.astro](src/layouts/BaseLayout.astro).
