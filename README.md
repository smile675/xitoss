# Xitoss website

Source of [www.xitoss.com](https://www.xitoss.com): a static, data-driven site built with Astro, TypeScript and Tailwind CSS.

Before working on it, read:

1. [docs/WEBSITE_SPEC.md](docs/WEBSITE_SPEC.md): pages, content and data model
2. [docs/DESIGN.md](docs/DESIGN.md): visual rules and tokens
3. [docs/DEVELOPMENT_GUIDE.md](docs/DEVELOPMENT_GUIDE.md): Git workflow, build plan and deployment

## Requirements

- Node.js 22.23.4 or newer (the repo pins 26 in `.node-version`)
- npm

## Commands

| Command           | What it does                                                |
| ----------------- | ----------------------------------------------------------- |
| `npm install`     | Install dependencies                                        |
| `npm run dev`     | Start the local dev server at http://localhost:4321         |
| `npm run build`   | Build the static site into `dist/`                          |
| `npm run preview` | Serve the built `dist/` locally                             |
| `npm run check`   | Type and schema checks (`astro check`), ESLint and Prettier |
| `npm run lint`    | ESLint only                                                 |
| `npm run format`  | Format all files with Prettier                              |

## Where things live

| Path                    | Contents                                           |
| ----------------------- | -------------------------------------------------- |
| `src/data/`             | Business content: one JSON file per object type    |
| `src/content/legal/`    | Privacy policy, terms and refund policy (Markdown) |
| `src/pages/`            | Routes                                             |
| `src/layouts/`          | Page layouts                                       |
| `src/components/`       | Reusable components                                |
| `src/lib/`              | Data helpers (`getLive`, `hasLive`, …)             |
| `src/styles/`           | Global CSS and design tokens                       |
| `public/images/<type>/` | Images, named after the object's `id`              |

## Branches

`master` is production and changes only through a pull request from `development`. All work happens on `feature/`, `content/`, `fix/`, `docs/` or `chore/` branches made from `development`. See the development guide.
