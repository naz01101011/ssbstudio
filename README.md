# SSB Studio - content management

Sanity Studio for Știri de Sibiu (Sanity project `w58sh5v7`, dataset `production`),
hosted on Netlify: https://ssbstudio.netlify.app. The site (ssbfrontend) reads the
same dataset.

Sanity Studio 6, React 19, Node 24 (`.nvmrc`).

| Command | |
|---|---|
| `yarn dev` | the studio on http://localhost:3333 (sign in with your Sanity account) |
| `yarn build` | production build into `dist/` (Netlify runs this; see `netlify.toml`) |
| `yarn sanity schema validate` | check the schemas |

| File | |
|---|---|
| `sanity.config.js` | tools, plugins (dashboard, media library, table), single-document "Setări" |
| `structure.js` | the left-hand menu of "Conținut" |
| `schemas/` | document and object types (`schemas/index.js` lists them) |

Articles without a publication date are pages (cookies, privacy, "Despre noi",
"Politica editorială"): the site never lists them as news.

A Netlify deploy preview can only sign in once its address is an allowed CORS origin
(with credentials) at sanity.io/manage → API.
