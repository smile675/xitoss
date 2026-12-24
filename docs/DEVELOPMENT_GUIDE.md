# Xitoss Website — Development Guide

> **Purpose:** how the Xitoss website is built, branched, reviewed and released. Every developer and every AI assistant (e.g. Claude) working on this repository must follow it. Read `WEBSITE_SPEC.md` and `DESIGN.md` before writing code.

---

## 1. Golden rules (non-negotiable)

1. **Never commit to `master`. Never push to `master`. Never merge into `master` locally.**
   `master` changes **only** through a GitHub Pull Request from `development`, merged by the owner.
2. **Never force-push** (`git push --force` / `-f`) to `master` or `development`.
3. **Every piece of work happens on its own branch**, created from the latest `development`.
4. Feature branches are merged into `development` only. They never go straight to `master`.
5. `npm run build` must pass before any merge.
6. Don't change `WEBSITE_SPEC.md`, `DESIGN.md` or this guide without the owner's approval. If something in them is wrong or missing, raise it, then update the doc in a `docs/...` branch.
7. Don't invent content (facts, numbers, clients, legal terms). Use `[TO CONFIRM: …]` placeholders.

### Extra rules for AI assistants
- Before **every** commit, run `git branch --show-current`. If it prints `master` or `development`, **stop**: create or switch to the correct work branch.
- Only open the `development → master` Pull Request when the owner explicitly asks. Never merge it.
- Keep each branch focused on its stated scope; don't "also fix" unrelated things. Note them for a separate branch.
- At the end of each task, report: the branch name, what changed, how it was tested, and anything left `[TO CONFIRM]`.

---

## 2. Branch model

```
master          ← production (live site). Protected. Updated only by PR from development.
 └─ development ← integration branch. All work is merged here first.
     ├─ feature/<scope>   new pages, components, functionality
     ├─ content/<scope>   JSON data, images, legal text updates
     ├─ fix/<scope>       bug fixes
     ├─ docs/<scope>      changes to the docs/ files
     └─ chore/<scope>     tooling, dependencies, config
```

**Naming:** lowercase kebab-case, short and specific. Examples: `feature/page-home`, `content/research-first-paper`, `fix/mobile-nav-focus`.

**Hotfixes for the live site** follow the same path, just faster: `fix/<scope>` from `development` → merge into `development` → PR `development → master`. There is no direct path to `master`.

---

## 3. One-time repository setup (owner)

1. The repo is the existing `smile675/xitoss`. Its production branch is **`master`** (kept from the old site; there is no `main` branch).
2. `development` was created from `master` and pushed on 2026-12-21:
   ```bash
   git checkout -b development
   git push -u origin development
   ```
3. Set **`development` as the default branch** on GitHub (Settings → General), so new PRs target it by default.
4. **Protect `master`** (Settings → Branches / Rulesets):
   - Require a pull request before merging
   - Allow merges only from `development` (ruleset or review discipline)
   - Require status checks to pass: **Check and build** (the workflow in §8)
   - Block force pushes and deletion
   - Do not allow bypassing the above settings
5. **Protect `development`** (lighter): block force pushes and deletion. No status check: nothing runs on `development` (owner decision, 2026-12-21, to keep CI cost at zero); it is checked locally.
6. Hosting: **Cloudflare Workers (static assets), free plan**, connected to this repo. Only `master` is built and deployed, to www.xitoss.com; `development` has no preview deployment and is checked locally. Full steps are in **§12 Deployment**.

---

## 4. Everyday workflow

```bash
# 1. Start from the latest development
git checkout development
git pull origin development

# 2. Create the work branch
git checkout -b feature/page-about

# 3. Work, commit in small steps
git add .
git commit -m "feat(about): add proprietor section"

# 4. Before merging, update from development and re-check
git fetch origin
git rebase origin/development        # or: git merge origin/development
npm run build

# 5. Push the branch
git push -u origin feature/page-about

# 6. Open a PR on GitHub: feature/page-about → development
#    (recommended even when working alone, since it gives a review page; no CI runs here,
#    so run `npm run check` and `npm run build` locally before pushing)
#    Merge it with "Squash and merge"; then delete the branch.
```

**Release to production:**
1. Make sure `development` passes `npm run check` and `npm run build` locally, and has been checked in the browser with `npm run preview` (§7).
2. On GitHub, open a **Pull Request: `development → master`**, titled `Release vX.Y.Z`, with the list of merged branches in the description.
3. The owner reviews and merges it ("Create a merge commit", so the history shows each release).
4. Tag the release on `master`: `vX.Y.Z` (GitHub → Releases → Draft new release).

**Versioning:** `v1.0.0` = first public launch. Content-only releases bump the patch (`v1.0.1`); new pages or features bump the minor (`v1.1.0`).

---

## 5. Commit messages (Conventional Commits)

```
<type>(<scope>): <short summary in present tense>
```
Types: `feat`, `fix`, `content`, `style`, `refactor`, `docs`, `chore`, `perf`, `a11y`.
Examples:
- `feat(products): add product detail page template`
- `content(research): publish first research paper`
- `fix(nav): hide research link when no live items`

---

## 6. Build plan: branch by branch

Do the branches **in this order**. Each one is merged into `development` before the next begins (unless marked parallel).

| # | Branch | Scope | Done when |
|---|---|---|---|
| 0 | `docs/project-docs` | Add `docs/WEBSITE_SPEC.md`, `docs/DESIGN.md`, `docs/DEVELOPMENT_GUIDE.md`, and a root `CLAUDE.md` pointing to them | Docs in repo |
| 1 | `chore/project-setup` | Astro + TypeScript + Tailwind, folder structure (spec §6), lint/format (ESLint, Prettier), npm scripts (`dev`, `build`, `preview`, `check`), `.editorconfig`, `.gitignore`, README | `npm run build` passes on an empty site |
| 2 | `chore/ci-build-check` | GitHub Actions workflow running `npm ci && npm run check && npm run build` on PRs into `master` only | Check shows on the release PR |
| 3 | `feature/data-layer` | All JSON files from spec §5 with initial and sample objects; Zod schemas in `content.config.ts`; `lib/data.ts` (`getLive`, `hasLive`, `getById`, reference validation) | A broken JSON field fails the build with a clear message |
| 4 | `feature/design-tokens` | `global.css` tokens and the Tailwind theme from DESIGN.md; fonts; base typography; focus styles | Token page or demo renders correctly |
| 5 | `feature/layout-shell` | BaseLayout, SEO component (meta, OG, canonical, JSON-LD), Header with data-driven nav (live rules), mobile menu, Footer, skip link, 404 page | Nav hides Clients/Research with no live items |
| 6 | `feature/ui-components` | Button, Badge, Card variants, Section, PageHeader, CTA band, FAQ accordion, Testimonial, Placeholder image | Components used in at least one page |
| 7 | `feature/page-home` | Home per spec §4.1 | Matches the spec; mobile OK |
| 8 | `feature/page-about` | About per §4.2 (incl. proprietor, branches, licences) | — |
| 9 | `feature/pages-services` | `/services` and `/services/[id]` | Pages built only for live items |
| 10 | `feature/pages-products` | `/products` and `/products/[id]` incl. screenshots and product FAQs | — |
| 11 | `feature/page-contact` | Contact page and form (endpoint from `site.json`, hidden if empty), success/error states | Test submission received |
| 12 | `feature/pages-support-faq` | `/support` and `/faq` | — |
| 13 | `feature/pages-legal` | Prose layout and `/privacy-policy`, `/terms`, `/refund-policy` from Markdown | Owner-approved text, or clear `[TO CONFIRM]` markers |
| 14 | `feature/page-clients` | `/clients`, built only if live and consented clients exist; Home strip | Toggling `live` shows/hides it |
| 15 | `feature/page-research` | `/research`, built only if live research exists; Home section | Toggling `live` shows/hides it |
| 2b | `chore/deploy-cloudflare` | `wrangler.jsonc`, `site` in `astro.config.mjs`, the `noindex` switch for non-production builds (§12.3), `wrangler dev` checked locally | Built `dist/` serves correctly under `npx wrangler dev`; Cloudflare connected for `master` only |
| 16 | `feature/seo-sitemap` | `@astrojs/sitemap` (live pages only), `robots.txt`, favicons, OG default image | Sitemap lists only live pages |
| 17 | `chore/qa-launch` | Lighthouse, accessibility and link checks; fixes | Checklist §7 all green |
| — | **Release** | PR `development → master`, tag `v1.0.0` | Live on www.xitoss.com |

Branches 12–15 may run in parallel after 6 is merged.
Content work (e.g. `content/company-story`, `content/product-screenshots`) can happen any time in its own branches.

---

## 7. Definition of done (every branch)

- [ ] Scope matches the branch name; no unrelated changes
- [ ] `npm run check` and `npm run build` pass with no warnings ignored
- [ ] Follows `DESIGN.md` tokens (no hard-coded off-palette colours or random spacing)
- [ ] Data comes from `src/data/*.json` through `lib/data.ts`; no business content hard-coded in components
- [ ] `live: false` items never appear (pages, nav, sitemap, JSON-LD)
- [ ] Works at 360 px, 768 px and 1280 px widths
- [ ] Keyboard navigation and visible focus work; images have alt text
- [ ] No console errors; no broken links
- [ ] Any unknown facts left as `[TO CONFIRM: …]` and listed in the PR description

**Before a release (development → master):**
- [ ] Lighthouse mobile ≥ 90 for all four categories on Home and one product page
- [ ] All footer links work; `/support`, `/privacy-policy`, `/terms` and `/refund-policy` are live
- [ ] Contact form sends a real test message
- [ ] No mention of Xitoss Malaysia (company, office or branch) while that branch is `live: false` (products may name Malaysia as a market)
- [ ] Owner has approved the copy and legal pages

---

## 8. CI (GitHub Actions)

`.github/workflows/build.yml`, run **only** on `pull_request` into `master` (the release PR) and by hand (`workflow_dispatch`). Nothing runs on `development` or feature branches, to keep GitHub Actions cost at zero (owner decision, 2026-12-21). This workflow only checks; it never deploys (Cloudflare deploys, §12).
1. Checkout
2. Setup Node (LTS) with npm cache
3. `npm ci`
4. `npm run check` (Astro/TypeScript and the data schemas)
5. `npm run build`

Make this the **required status check** for `master` in the branch protection rules (§3). Before every merge into `development`, run `npm run check` and `npm run build` locally instead.

---

## 9. Pull request template

Create `.github/pull_request_template.md`:
```markdown
## What
<!-- one-line summary -->

## Branch scope
<!-- e.g. feature/page-about: About page per WEBSITE_SPEC §4.2 -->

## Checklist
- [ ] Build & check pass
- [ ] Mobile / tablet / desktop checked
- [ ] Keyboard & focus checked
- [ ] Only live items rendered

## TO CONFIRM items
<!-- list any placeholders needing owner input -->
```

---

## 10. Environment and secrets

- Keep secrets out of Git. The form endpoint key, if it is secret, goes in an environment variable (`PUBLIC_FORM_ENDPOINT`) set in the host dashboard; `site.json` then holds an empty value or the public key only.
- Commit `.env.example` with variable names only, and add `.env` to `.gitignore`.

---

## 11. Root `CLAUDE.md` (add in branch 0)

```markdown
# Xitoss website — instructions for Claude
Read before any work:
1. docs/WEBSITE_SPEC.md — pages, content, data model (source of truth)
2. docs/DESIGN.md — visual rules and tokens
3. docs/DEVELOPMENT_GUIDE.md — Git workflow and build plan

Hard rules:
- Never commit, push or merge to `master`. Never force-push.
- Always work on a branch from `development` named per the guide (feature/, content/, fix/, docs/, chore/).
- Run `git branch --show-current` before committing.
- Business content lives only in src/data/*.json; never hard-code it.
- Never invent facts; use [TO CONFIRM: …].
- `npm run build` must pass before merging into development.
- Deployment is automatic (Cloudflare builds `master`). Never run `wrangler deploy` by hand, and never change DNS.
```

---

## 12. Deployment (Cloudflare Workers, free plan)

### 12.1 How it works

| Event | What Cloudflare does | Result |
|---|---|---|
| A PR is merged into **`master`** | Builds (`npx astro build`), then deploys (`npx wrangler deploy`) | **www.xitoss.com updates** (production) |
| A push or merge into **`development`** or any other branch | Nothing (non-production builds are turned off) | Checked locally with `npm run preview` / `npx wrangler dev` |

Nobody deploys by hand. **Merging the `development → master` PR is the release.**

The site is fully static, so **no `@astrojs/cloudflare` adapter is needed**. Cloudflare serves the `dist/` folder as static assets.

### 12.2 Files in the repo (branch `chore/deploy-cloudflare`)

**`wrangler.jsonc`** (repo root): Worker name `xitoss-website`, assets from `./dist`.
- `html_handling: "drop-trailing-slash"`: `/about` is served from `about.html`; `/about/` and `/about.html` redirect to `/about`, matching the canonical URLs.
- `not_found_handling: "404-page"`: unknown paths get `dist/404.html` with status 404.
- `compatibility_date`: the day of the first deploy.

**`public/_headers`**: a one-year immutable cache for Astro's hashed files in `/_astro/`, plus `nosniff`, `Referrer-Policy`, `X-Frame-Options: DENY` and a `Permissions-Policy` on every page.

**`public/_redirects`**: `/index.html` → `/` (the old site was a single `index.html`).

**`astro.config.mjs`**: `site: 'https://www.xitoss.com'`. **Do not set `base`.** No `@astrojs/cloudflare` adapter.

**`package.json`**: `wrangler` is a dev dependency, used only for the local check below. The `build` script stays `astro build`.

**Local check** (the same serving rules as Cloudflare):
```sh
npm run build
npx wrangler dev        # http://localhost:8787
```
Checked 2026-12-24: pages, `/about/` and `/about.html` redirects, `/index.html` → `/`, the 404 page with status 404, `robots.txt`, the sitemap, favicons and the headers above.

### 12.3 Keep non-production builds out of Google

Cloudflare Workers Builds provides the branch name to the build as an environment variable (`WORKERS_CI_BRANCH`; check the name in Cloudflare's "Builds → environment variables" docs when setting this up). Use it in `BaseLayout.astro`:

```astro
---
const branch = import.meta.env.WORKERS_CI_BRANCH ?? process.env.WORKERS_CI_BRANCH;
const isProduction = branch === 'master';
---
{!isProduction && <meta name="robots" content="noindex, nofollow" />}
```
Local builds (no variable) are also `noindex`, which is safe. Before the first release, check that the production HTML has **no** robots `noindex` tag.

### 12.4 One-time Cloudflare setup (owner)

1. Create a free Cloudflare account.
2. **Dashboard → Compute → Workers & Pages → Create application → Import a repository.** Authorise the Cloudflare GitHub app for the `xitoss-website` repo only.
3. Build settings:
   - Project/Worker name: `xitoss-website` (must match `name` in `wrangler.jsonc`)
   - Build command: `npx astro build`
   - Deploy command: `npx wrangler deploy`
   - **Production branch: `master`**
   - **Non-production branch builds: disabled** (no builds for `development` or other branches; owner decision, 2026-12-21)
   - Root directory: `/`
4. Environment variables (Settings → Variables), if used: `PUBLIC_FORM_ENDPOINT`, `NODE_VERSION` (`26`, matching `.node-version`). Never commit secrets.
5. Merge `chore/deploy-cloudflare` into `development` after checking it locally with `npx wrangler dev`.
6. The first production deploy happens with the first `development → master` release PR. The site is then live on `xitoss-website.<account>.workers.dev`; check it there before switching DNS.

### 12.5 Custom domain and DNS (do this once, carefully)

xitoss.com's DNS and email (info@xitoss.com) are at **Hostinger** today; the owner plans to manage the domain from Cloudflare. Moving DNS to Cloudflare **will break email** if the mail records are not copied first.

**GitHub Pages cut-over (this repo only)**
Until launch, the old site is served by **GitHub Pages from `master`** (the root `CNAME` file holds `xitoss.com`). The new site's source is not servable by Pages, so the first release into `master` would break the live site if Pages still serves it. Order:
- **Before the first release PR, freeze the old site:** create a branch `legacy-site` from the current `master` (GitHub → branch dropdown → type `legacy-site` → "Create branch from master"), then in Settings → Pages set the source branch to `legacy-site`. The old site keeps running unchanged, and merging the release into `master` no longer affects it. (Without this, Pages would serve the repo's README as xitoss.com after the release merge.)
- The `CNAME` file was removed from `development` in `chore/project-setup`; `legacy-site` keeps it.
- Cloudflare is connected for `master` (branch `chore/deploy-cloudflare`, §12.4).
- At launch: merge the release PR, check the site on the `workers.dev` URL, point DNS at Cloudflare (steps below), then turn off GitHub Pages (Settings → Pages → Unpublish) and delete `legacy-site`.

**Before switching**
1. In Hostinger → DNS Zone, **screenshot or export every record**, especially:
   - `MX` (mail servers)
   - `TXT` for SPF (`v=spf1 …`), DKIM (`…_domainkey`) and DMARC (`_dmarc`)
   - any `CNAME` records for mail/autodiscover, plus verification TXT records (Google, Meta, etc.)
2. In Cloudflare → **Add a domain → xitoss.com (Free plan)**. Cloudflare scans the existing records. **Compare against your export and add anything missing.**
3. Mail-related records must be **DNS only (grey cloud)**, not proxied.

**Switch**
4. At the domain registrar (where xitoss.com was bought), replace the nameservers with the two Cloudflare nameservers shown. This usually takes effect within a few hours; it can take up to 24–48 h.
5. Wait for Cloudflare to show the domain as **Active**.

**Connect the website**
6. Workers & Pages → `xitoss-website` → **Settings → Domains & Routes → Add → Custom domain**: add `www.xitoss.com`.
7. Redirect the bare domain to www: add `xitoss.com` as a custom domain too, then create a **Redirect Rule** (Rules → Redirect Rules): `xitoss.com/*` → `https://www.xitoss.com/${1}`, 301, preserve query string.
8. SSL/TLS → set mode to **Full**, and turn on **Always Use HTTPS**.

**After switching: checklist**
- [ ] https://www.xitoss.com loads the new site with a valid padlock
- [ ] https://xitoss.com redirects to www
- [ ] Send a test email **to** info@xitoss.com from an outside address and confirm it arrives
- [ ] Send **from** info@xitoss.com to Gmail and confirm it doesn't land in spam (SPF/DKIM pass)
- [ ] Softcard (softcard.online) is unaffected (it is a separate domain)
- [ ] Production page source has **no** `noindex` tag

### 12.6 Rollback

If a release breaks the site:
1. **Immediate:** Cloudflare dashboard → `xitoss-website` → **Deployments** → choose the previous good deployment → **Rollback**. The site is restored in seconds; Git is unchanged.
2. **Proper fix:** create `fix/<scope>` from `development`, fix the problem, merge into `development`, then open a release PR into `master`. Never push to `master` directly, even in an emergency.

### 12.7 Costs

The site is static and fits the **Cloudflare free plan**. The domain renewal (registrar) and Hostinger email are the only ongoing costs. Check Cloudflare's current free-plan limits before launch if traffic expectations change.
