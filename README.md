# Truong Cong Quoc Thai · AI Engineer

Source of my personal portfolio: projects, experience and background, in Vietnamese and English.
I work on LLM agents and Retrieval-Augmented Generation (RAG) systems.

[GitHub](https://github.com/quocthaj) · [LinkedIn](https://www.linkedin.com/in/truongcongquocthai-it/) · [Email](mailto:truongthai.it@gmail.com)

![Portfolio preview](./public/og-image.png)

## Stack

- Astro 7, static output
- TypeScript in strict mode
- Tailwind CSS v4 with the typography plugin
- Astro Content Collections, validated with Zod
- Vietnamese/English toggle, light and dark mode

## Run locally

Requires Node.js 22 or later and pnpm.

```bash
git clone https://github.com/quocthaj/portfolio.git
cd portfolio
pnpm install
pnpm dev
```

Then open `http://localhost:4321`.

| Command        | Action                             |
| -------------- | ---------------------------------- |
| `pnpm dev`     | Start the dev server               |
| `pnpm build`   | Type-check, then build to `dist/`  |
| `pnpm preview` | Serve the production build locally |
| `pnpm check`   | Type-check only                    |
| `pnpm format`  | Format the code with Prettier      |

## Structure

```text
public/                    favicons, web manifest, og-image.png
src/
├── components/            header, footer, list rows, language and theme toggles
├── content/
│   ├── project/*.md       project metadata (date, tags, repository)
│   └── blog/*.md          post metadata
├── data/translations.json all page copy, in Vietnamese and English
├── layouts/               shared page shell
├── pages/                 routes, including robots.txt
├── styles/global.css      color tokens and Tailwind setup
├── content.config.ts      content schemas
└── site.config.ts         domain, name, email, social links, navigation
```

## Editing

- **Domain:** change `SITE.url` in `src/site.config.ts`. Canonical URLs, Open Graph URLs, the
  sitemap and `robots.txt` all follow it.
- **Page copy:** edit `src/data/translations.json`. Project and post pages render their text from
  this file, not from the Markdown body.
- **New project or post:** add a Markdown file under `src/content/`, then add an entry with the same
  name to both the `vi` and `en` sections of `translations.json`. The build fails without it.

## Credits and license

Based on [astro-starter-portfolio](https://github.com/BracoZS/astro-starter-portfolio) by BracoZS.
Released under the [MIT License](./LICENSE).
