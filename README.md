# arjunsalyan.com — redesign

Arjun Salyan’s personal site: consultancy for teams and mentorship for engineers.
Built with [Astro](https://astro.build) and TypeScript as a fully static site, deployed
to Cloudflare Workers Static Assets.

This branch (`new-website`) holds the redesign. `master` still holds the original
Jekyll site that serves arjunsalyan.com.

## Develop

```sh
npm install
npm run dev       # http://localhost:4321
npm run build     # type-check, then build to dist/
npm run preview   # serve dist/
```

## Layout

| Path | What it is |
| --- | --- |
| `src/pages/index.astro` | Homepage: hero, animated infrastructure stack, skills, services |
| `src/pages/contact.astro` | Contact flows (`/contact/?service=consultancy` or `mentorship`) |
| `src/pages/about.astro`, `404.astro` | About and not-found pages |
| `src/pages/blog/[...page].astro` | Field notes index, paginated as `/blog/`, `/blog/page2/` … |
| `src/pages/[slug].astro` | Articles, at their original `/slug/` URLs |
| `src/pages/category/[category].astro` | Category listings at the original `/category/Name/` URLs |
| `src/pages/feed.xml.ts` | Atom feed at `/feed.xml` |
| `src/data/site.ts` | Copy for skills, services and the contact flows |
| `src/content/posts/` | Articles, named `YYYY-MM-DD-slug.md` (date and URL come from the file name) |
| `src/styles/site.css` | All styles |
| `public/` | Images, fonts, favicon (served as is) |

To add a field note, drop `YYYY-MM-DD-slug.md` into `src/content/posts/` with
`title`, `excerpt` and `categories` in the front matter.

## Deploy

The site deploys to the Worker `arjun-salyan-new-website`
(https://arjun-salyan-new-website.iarjunsalyan.workers.dev). It has no custom
domain or routes, so arjunsalyan.com is unaffected.

```sh
npm run build
npx wrangler deploy   # or: npm run deploy
```

`wrangler.jsonc` serves `dist/` with trailing-slash URLs and uses the generated
`404.html` for missing pages. Run `npx wrangler login` first if Wrangler asks you
to authenticate.
