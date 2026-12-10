# Dagan Web Services

Source for [daganwebservices.com](https://daganwebservices.com), the site for my web design and development business in Denton, TX.

## Stack

- Plain HTML, CSS and JavaScript. No framework, no page builder.
- [Vite](https://vite.dev) for the dev server and the production build.
- Hosted on Vercel.

## Run it locally

```bash
npm install
npm run dev      # http://localhost:3000
npm run build    # production build in dist/
```

## Layout

- `index.html`, `work.html`, `blog.html`, `blog/*.html`: the pages
- `src/site.css`, `src/site.js`: one shared stylesheet and one script for every page
- `src/fonts/`: self-hosted fonts (SIL Open Font License, see `src/fonts/LICENSE.txt`)
- `public/`: images, icons, `robots.txt`, `sitemap.xml`
- `api/ping.js` and `vercel.json`: a daily read-only request that keeps a client project's database from being paused for inactivity, plus caching rules
