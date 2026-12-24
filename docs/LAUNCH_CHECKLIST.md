# Launch checklist

Everything that must happen before the release PR (`development → master`) and on launch day.
Run `npm run check:release` at any time: it lists every item in parts 1 and 2 that is still open.
The production build on Cloudflare **fails** while any of them are left, so nothing unfinished can go live.

## QA results (branch `chore/qa-launch`, 2026-12-24)

Local preview, Lighthouse 13.9 mobile (simulated slow 4G, 4× CPU). Local scores move ±10 between runs.

| Page | Performance | Accessibility | Best practices | SEO |
|---|---|---|---|---|
| Home | 93 | 100 | 100 | 69* |
| Product (Softcard) | 96 | 100 | 100 | 69* |
| Contact | 85–93 | 100 | 100 | 69* |
| FAQ | 84–95 | 100 | 100 | 69* |

\* SEO is 69 only because every non-production build is `noindex` on purpose. On the production build the robots tag is gone and `robots.txt` allows crawling. **Re-test the live site with [PageSpeed Insights](https://pagespeed.web.dev/) after launch.**

- Links: all internal links and `#anchors` on all 21 pages resolve; external links (softcard.online, kebuntrade.com, your Softcard profile) return 200.
- Layout: no sideways scrolling at 360, 390 and 768 px; one H1 per page.
- No mention of Xitoss Malaysia Sdn Bhd or a Malaysia office anywhere on the built site.

## 1. Sample data: done (2026-12-25)

On branch `content/release-data` the owner reviewed and confirmed every visible sample entry (products, FAQs, tech selection, technologies, the support mailbox). The hidden sample clients, research, licences and social links were deleted; add real ones later with `"live": true` and the sections reappear. `npm run check:release` passes.

## 2. Legal pages: done (2026-12-24)

All 27 `[TO CONFIRM]` points in `src/content/legal/` were answered by the owner on branch `content/legal-pages`. Before launch, still have a lawyer read the warranty and liability section of the Terms. Name the email provider in the Privacy Policy ("Who we share it with") once it is chosen.

## 3. Before opening the release PR

- [x] `npm run check:release` says "Release check passed".
- [ ] `npm run check` and `npm run build` pass.
- [ ] Contact form: either leave it on "send by email", or set `contactFormEndpoint` (and `contactFormAccessKey`) in `site.json` and send a real test message.
- [ ] Cloudflare setup done (DEVELOPMENT_GUIDE §12.4): repo connected, production branch `master`, non-production builds **off**, `NODE_VERSION` = `26`.
- [ ] Old site frozen (DEVELOPMENT_GUIDE §12.5): branch `legacy-site` created from `master`, and GitHub Pages switched to serve `legacy-site`.
- [ ] You have read and approved every page.

## 4. Release day

1. Open the PR `development → master` and merge it. Cloudflare builds and deploys.
2. Check the site on `xitoss-website.<account>.workers.dev`: pages load, page source has **no** `noindex`, `/robots.txt` says `Allow: /`.
3. Move DNS to Cloudflare, following DEVELOPMENT_GUIDE §12.5 **exactly** (export the Hostinger records first, or email to info@xitoss.com breaks).
4. Add `www.xitoss.com` and `xitoss.com` as custom domains, with the bare-domain redirect to www.
5. Run the "After switching" checklist in §12.5 (padlock, redirect, email in and out).
6. Turn off GitHub Pages and delete `legacy-site`.
7. Submit `https://www.xitoss.com/sitemap-index.xml` in Google Search Console.
8. Tag the release `v1.0.0` on GitHub.
