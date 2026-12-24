# Xitoss Website — Specification

> **Purpose of this file:** the single source of truth for *what* the Xitoss website contains and *how its data is organised*. Any developer or AI assistant (e.g. Claude) building the site must follow this file. Visual rules live in `DESIGN.md`; Git workflow and build rules live in `DEVELOPMENT_GUIDE.md`.

---

## 1. Project summary

| Item | Value |
|---|---|
| Company | Xitoss |
| Legal form | Sole Proprietorship (Bangladesh), owned by Ismail Hossain, **Proprietor** |
| Head office | Sonaimuri, Noakhali, Bangladesh |
| Domain | https://www.xitoss.com |
| Motto | **Built on Research. Driven by Data.** |
| Services | Software Development · Data Science · Research & Development |
| Products | **Ready for your business** (one-time payment, lifetime licence, easy customisation): CashelPro · Xitoss Distributor · HotelFront · ShopFront · Publisher. **Platforms we run:** Softcard (live at softcard.online) · KebunTrade |
| Language | **English only** |
| Site type | Multi-page, static, data-driven website |

### Goals
1. Present Xitoss as a credible, research-led software company to clients, partners and investors.
2. Give every service and product its own page (better for search engines and for explaining each offer).
3. Provide the public pages required by third-party platforms such as **Google Pay & Wallet Console** (business website, customer support URL, privacy policy, terms, refund/cancellation policy, FAQ).
4. Make content maintainable **without touching page code**: all business data lives in small JSON files that the owner edits.

### Out of scope for v1
- Xitoss Malaysia Sdn Bhd. The company, and any Xitoss office or branch in Malaysia, is **not mentioned anywhere** until it is registered. When it is, it is added as a new entry in `branches.json` (no code change). *Products and clients may name the markets they serve* (e.g. KebunTrade is a platform for Malaysia), and the Malaysian WhatsApp number may be shown (owner decision, 2026-12-21).
- Blog / research articles. The Research section exists in code but stays hidden until at least one research item is `live: true`.
- Other languages, user accounts, CMS.

---

## 2. Technology (recommended)

| Concern | Choice | Why |
|---|---|---|
| Framework | **Astro** (latest stable) with TypeScript | Outputs plain static HTML (fast, cheap to host, good SEO); first-class support for JSON data collections. |
| Data | JSON files in `src/data/`, loaded through Astro content collections | One file per object type, validated at build time. |
| Validation | **Zod schemas** in `src/content.config.ts` | A typo or missing field in a JSON file **fails the build** instead of breaking the live site. |
| Styling | Tailwind CSS with design tokens from `DESIGN.md` | Consistent spacing/colour; tokens defined once. |
| Icons | Lucide (SVG) | Clean stroke icons, referenced by name in JSON. |
| Contact form | Third-party form endpoint (e.g. Web3Forms/Formspree) configured in `site.json` | No server needed. If the endpoint is empty, the form sends through the visitor's email app (mailto) instead. |
| Hosting | **Cloudflare Workers (static assets), free plan**, connected to GitHub. Merging into `master` deploys production automatically; nothing is built for `development` (checked locally). | Free, CDN included, private repo OK. Full steps in `DEVELOPMENT_GUIDE.md` §12. |

---

## 3. Sitemap

| # | Page | URL | Data source(s) | Visible when | In main nav |
|---|---|---|---|---|---|
| 1 | Home | `/` | company, services, products, process, clients, research | always | Logo link |
| 2 | About | `/about` | company, branches, licenses | always | ✅ |
| 3 | Services (overview) | `/services` | services | ≥1 live service | ✅ |
| 4 | Service detail | `/services/[id]` | services, products | per live service | — |
| 5 | Products (overview) | `/products` | products | ≥1 live product | ✅ |
| 6 | Product detail | `/products/[id]` | products, faqs | per live product | — |
| 7 | Clients & Work | `/clients` | clients | **≥1 live client** | ✅ (auto-hidden) |
| 8 | Research | `/research` | research | **≥1 live research** | ✅ (auto-hidden) |
| 9 | Contact | `/contact` | contacts, branches, social, site | always | ✅ (as button) |
| 10 | Support | `/support` | contacts, faqs | always | Footer |
| 11 | FAQ | `/faq` | faqs | ≥1 live FAQ | Footer |
| 12 | Privacy Policy | `/privacy-policy` | `src/content/legal/privacy-policy.md` | always | Footer |
| 13 | Terms of Service | `/terms` | `src/content/legal/terms.md` | always | Footer |
| 14 | Refund & Cancellation Policy | `/refund-policy` | `src/content/legal/refund-policy.md` | always | Footer |
| 15 | 404 | `/404` | — | always | — |
| — | `sitemap-index.xml`, `robots.txt` | auto-generated (`@astrojs/sitemap`, `src/pages/robots.txt.ts`) | live pages only; robots allows crawling only on the production build | — | — |

**Pages required for Google Pay & Wallet Console / payment profiles:** Home (business website), `/support` (customer support URL), `/faq`, `/privacy-policy`, `/terms`, `/refund-policy`. These must always be reachable from the footer.

### Visibility rule (applies everywhere)
- Every item in every collection has a `live` boolean.
- **Only `live: true` items are rendered**, listed, linked or included in the sitemap.
- A collection-driven page (Clients, Research, FAQ, and also Services/Products) and its nav link are **generated only if at least one item is live**. Otherwise the page is not built at all (no empty page, no 404 link).
- Each optional collection ships with **one sample object with `live: false`** so the owner can copy its shape.
- Helpers in `src/lib/data.ts`: `getLive(collection)` (live items sorted by `order`) and `hasLive(collection)` (boolean). All pages and the nav use these; never filter by hand.

---

## 4. Page content

### 4.1 Home `/`
Compact and information-rich (owner decision, 2026-12-22). Every section after the hero is hidden when its collection has no live items.
1. **Hero:** eyebrow "Software · Data Science · R&D", the motto as the H1 (second sentence in the soft accent), `company.shortDescription`, buttons "Explore our products" → `/products` and "Start a project" → `/contact`, a chip for each live service, and a live **system-design diagram** (a CI/CD pipeline looping on top; apps → API gateway → services → data → analytics → insights, with data packets moving along the connections). Pointing at a component lights up what it connects to and the caption explains its role; the panel tilts slightly with the mouse. Still with reduced motion. Below it, the **stats row** from `stats.json` (only real, checkable numbers).
2. **What we do:** a card for each live service (icon, name, summary, first 4 `offerings`) linking to its detail page.
3. **Featured products:** live products where `featured: true`, split by group (`product-groups.json`: group title and its highlights), as tiles with only the picture and name, linking to that product on `/products`. A group with three or fewer products uses larger cards instead (picture, name, status badge, tagline, first three features, external link and "Learn more"), so the row is never half empty. One "Explore all products" button. The picture is the product's `heroImage` when the file exists, otherwise a drawn mockup (every current product has one), otherwise a placeholder.
4. **Why choose us:** tiles from `reasons.json` (icon, title, description), next to a short intro and an About link.
5. **How we work:** steps from `process.json`.
6. **Our tech selection:** "the right tool for each job". Tabs from `tech-choices.json`, one per kind of system (need, typical projects); the panel shows the suggested stack (logos from `technologies.json`, first one marked "Main choice") and why. On phones or without JS all panels are shown stacked. Below: the infrastructure tools shared by every project.
7. **Industries we serve:** tiles from `industries.json`.
8. **Clients strip:** logos of live clients.
9. **Latest research:** up to 3 live research items.
10. **FAQ preview:** up to 4 live FAQs that are not product-specific, with links to `/faq` and `/contact`.
11. **Call to action band:** "Let's build something that lasts", plus email and WhatsApp from `contacts.json` (primary entries).

**Floating action buttons** show on every page: back to top, share this page, WhatsApp (the primary WhatsApp contact) and the Softcard profile (the `softcard` entry in `footer-contacts.json`).

### 4.2 About `/about`
1. Intro: `company.story` (2–3 paragraphs).
2. Mission, vision, values (`company.mission`, `company.vision`, `company.values[]`).
3. **Meet the Proprietor:** photo, name, title, bio, and a profile link such as a Softcard profile (`company.proprietor.profile`).
4. **Where we operate:** cards for live branches (today, only the Bangladesh head office).
5. **Company information:** legal name, entity type, proprietor, and the list of live licences (name, number, issuing authority, validity). A document image appears only if the licence has `showDocument: true`.

### 4.3 Services `/services` and `/services/[id]`
- **Overview** (laid out like /products, owner 2026-12-24): a short header, a sticky jump bar with each service, then one complete block per service: number, icon, name, summary, description, how it is priced and run, "Discuss your project" (preselects the service on the contact form), then what we offer, how a project runs (`approach[]`), what you get and the products built with it. Each service is named once; no card grid repeats it.
- **Detail:** name, summary, long description, "What we offer" (`offerings[]`), "What you get" (`deliverables[]`), engagement model text, the service's own steps (`approach[]`), the technology we would choose (the matching `tech-choices.json` entries from `techChoiceIds`; hidden when empty), related products (resolved from `relatedProductIds`), short links to the other services, and a contact band with the service's `ctaText`.
- **No repeated blocks (owner, 2026-12-24):** the shared process steps (`process.json`) appear only on Home; shared licence terms are written once in the product group's `pricingNote`; every page has its own contact-band line.

### 4.4 Products `/products` and `/products/[id]`
- **Overview:** products grouped by `product-groups.json` (numbered group header with title, description and highlights). A sticky pill bar jumps to each product and highlights the one in view. Each product is a two-column block: on the left, kept in view while scrolling (sticky on desktop), the logo, name, badge, tagline, problem, audience, pricing and buttons (CTA + "Product details"); on the right, scrolling past, a large demo UI (screenshot or drawn mockup), the feature cards and the screenshots. Blocks fade in as they scroll into view (not with reduced motion or without JS). On mobile everything stacks.
- **Detail:**
  1. Hero: breadcrumb (Products / group), logo, name, tagline, status badge, group highlights, primary CTA (`cta.label` / `cta.href`), demo UI
  2. The problem it solves (`problem`)
  3. Who it's for (`audience[]`)
  4. Key features (`features[]`: icon, title, description)
  5. Screenshots gallery (`screenshots[]`)
  6. Pricing model (`pricingModel`, text only; "Pricing on request" is allowed)
  7. Product FAQs (`faqs.json` items where `productId` matches)
  8. Other products in the same group
  9. CTA band

### 4.5 Clients & Work `/clients` *(auto-hidden)*
For each live client: logo, name, industry, country, website, then its projects (title, summary, year, services used, image, link) and the testimonial (quote, author, role, photo). A client is shown only if `live: true` **and** `consentToPublish: true`.

### 4.6 Research `/research` *(auto-hidden)*
A card for each live research item: image, topic, abstract (trimmed on cards), date, and a "Read publication" link that opens the external `link` in a new tab. There is no detail page in v1, because publications live at their published URL.

### 4.7 Contact `/contact`
- Contact options from `contacts.json` (email, WhatsApp, phone), grouped by branch.
- Enquiry form: name, email, company (optional), "What do you need?" (select: the live service names, plus a product enquiry option and "Other"), message, and a consent checkbox. It posts JSON to `site.contactFormEndpoint` (or the `PUBLIC_FORM_ENDPOINT` environment variable), with `site.contactFormAccessKey` as `access_key` when set. If no endpoint is set, the form still shows: "Send by email" writes the message into an email to the primary `email` contact and opens the visitor's email app (owner decision, 2026-12-24). `/contact?topic=<service or product id>` preselects "What do you need?".
- Below the form: "What happens next" (reply, short call, written proposal) and a link to Support.
- Head office address from branches, and social links.

### 4.8 Support `/support`
"How to get help": the support channels from `contacts.json` (each with what it is best for), what to include in a request, help per product from `products.json` `support` (products with the same help text share one card; a link to the product site such as softcard.online where set), and the top 5 FAQs (`support`, then `general`). This URL is the **Customer support URL** for Google and other platforms.

### 4.9 FAQ `/faq`
Live FAQs grouped by `category` (General, Products, Billing & Payments, Support), with product questions under the product's name. Accessible accordions, a category nav, a search box (works without JS too: the box only appears with JS), and `FAQPage` JSON-LD.

### 4.10 Legal pages
Markdown files in `src/content/legal/`, each with frontmatter `title`, `description`, `lastUpdated` and `order`. The file name is the URL (`terms.md` → `/terms`). They are rendered by `src/pages/[legal].astro` with the shared prose layout: dark header with the last-updated date, an "On this page" list built from the H2 headings, and links to the other policies. `[TO CONFIRM: …]` placeholders are highlighted, a draft notice counts them, and the **production build fails** while any are left. **The owner must review all legal text, ideally with a lawyer. A developer or AI must not invent legal commitments.** Placeholders are written as `[TO CONFIRM: …]`.

### 4.11 Global elements
- **Header:** logo, then the nav (About, Services, Products, Clients\*, Research\*, then a Contact button). \*Shown only if live items exist. On mobile it becomes a hamburger menu.
- **Footer:** logo and motto; columns for Company (About, Clients\*, Research\*, Contact), Products (each live product), and Support & Legal (Support, FAQ, Privacy, Terms, Refund); social icons; "© {current year} Xitoss. All rights reserved."
- **SEO per page:** `<title>`, meta description, canonical URL, Open Graph and Twitter tags (default image `/images/brand/og-default.png`), and `Organization` JSON-LD on Home built from `company.json`, `branches.json`, `contacts.json` and `social.json`. Product pages add `SoftwareApplication` JSON-LD.

---

## 5. Data model

### 5.1 Rules
- Field-by-field reference for the owner: **`docs/DATA_REFERENCE.md`**.
- Development uses sample data marked `"sample": true`; the production build fails while any remains, and `npm run check:release` lists them (owner decision, 2026-12-22).
- **One JSON file per object type** in `src/data/`. Never merge everything into one file.
- **Collections** are JSON **arrays** of objects. **Singletons** (`company.json`, `site.json`) are a single JSON **object**.
- Every collection item has:
  - `id`: lowercase-kebab-case, unique, **never changed once live** (it is used in URLs and references)
  - `live`: boolean
  - `order`: number (ascending sort)
- Image fields hold a **site-root path**, e.g. `"/images/products/softcard-hero.png"`, pointing to a file in `public/images/<type>/`.
- Optional fields may be omitted or set to `null`. Required fields are enforced by the Zod schema.
- References between files use ids (`relatedProductIds`, `branchId`, `productId`, `serviceIds`). The build fails if a reference points to a missing id.

### 5.2 Files and schemas

#### `site.json` (singleton): site settings
```json
{
  "siteUrl": "https://www.xitoss.com",
  "defaultTitle": "Xitoss — Software, Data Science & R&D",
  "titleTemplate": "%s | Xitoss",
  "defaultDescription": "Xitoss builds research-led software and data solutions for growing businesses.",
  "defaultOgImage": "/images/brand/og-default.png",
  "contactFormEndpoint": "",
  "contactFormAccessKey": "",
  "analyticsId": ""
}
```

#### `company.json` (singleton): identity and About content
```json
{
  "name": "Xitoss",
  "legalName": "Xitoss",
  "entityType": "Sole Proprietorship",
  "motto": "Built on Research. Driven by Data.",
  "shortDescription": "Xitoss designs and builds modern, scalable software products for growing businesses — backed by real research and the data that matters.",
  "story": ["Paragraph 1…", "Paragraph 2…"],
  "mission": "…",
  "vision": "…",
  "values": [{ "title": "Research first", "description": "…" }],
  "foundedYear": null,
  "logo": {
    "mark": "/images/brand/logo-mark.png",
    "markOnDark": "/images/brand/logo-mark-white.png",
    "markMono": "/images/brand/logo-mark-dark.png"
  },
  "proprietor": {
    "name": "Ismail Hossain",
    "title": "Proprietor",
    "photo": "/images/brand/proprietor.jpg",
    "bio": "…",
    "profile": {
      "label": "Profile on Softcard",
      "url": "https://softcard.online/p/ismail-hossain",
      "icon": "/images/products/softcard-icon.png"
    }
  }
}
```

#### `services.json`
```json
[
  {
    "id": "software-development",
    "name": "Software Development",
    "icon": "code",
    "summary": "Web applications, business systems and SaaS products.",
    "description": "…",
    "offerings": ["Custom web applications", "SaaS products", "…"],
    "deliverables": ["Source-controlled code", "Deployment", "1 year maintenance (licensed products)"],
    "engagementModel": "…",
    "image": "/images/services/software-development.jpg",
    "relatedProductIds": ["xitoss-distributor"],
    "techChoiceIds": ["business-systems", "web-experiences"],
    "order": 1,
    "live": true
  }
]
```
Initial items: `software-development`, `data-science`, `research-and-development`.

#### `products.json`
```json
[
  {
    "id": "softcard",
    "name": "Softcard",
    "tagline": "Professional online profiles with QR codes.",
    "status": "live",
    "featured": true,
    "logo": "/images/products/softcard-logo.svg",
    "heroImage": "/images/products/softcard-hero.png",
    "problem": "…",
    "audience": ["Professionals", "Small business owners"],
    "features": [{ "icon": "qr-code", "title": "Instant QR sharing", "description": "…" }],
    "screenshots": [{ "src": "/images/products/softcard-01.png", "alt": "Softcard profile page" }],
    "pricingModel": "…",
    "cta": { "label": "Visit softcard.online", "href": "https://softcard.online", "external": true },
    "order": 1,
    "live": true
  }
]
```
`status` is one of `"live" | "beta" | "coming-soon"`. It is a **badge**, separate from the `live` visibility flag.
Initial items: `softcard` (status live), `kebuntrade`, `xitoss-distributor`.

#### `process.json`: "How we work"
```json
[{ "id": "research", "step": 1, "title": "Research", "description": "…", "order": 1, "live": true }]
```

#### `branches.json` (company branches)
```json
[
  {
    "id": "bd-head-office",
    "name": "Xitoss — Head Office",
    "type": "Head Office",
    "country": "Bangladesh",
    "countryCode": "BD",
    "legalEntity": "Xitoss (Sole Proprietorship)",
    "address": { "line1": "[TO CONFIRM]", "city": "Sonaimuri", "district": "Noakhali", "postalCode": "[TO CONFIRM]", "country": "Bangladesh" },
    "mapUrl": null,
    "image": "/images/branches/bd-head-office.jpg",
    "order": 1,
    "live": true
  },
  {
    "id": "my-kuala-lumpur",
    "name": "Xitoss Malaysia Sdn Bhd",
    "type": "Subsidiary",
    "country": "Malaysia",
    "countryCode": "MY",
    "legalEntity": "Xitoss Malaysia Sdn Bhd",
    "address": { "line1": "", "city": "", "district": "", "postalCode": "", "country": "Malaysia" },
    "mapUrl": null,
    "image": null,
    "order": 2,
    "live": false
  }
]
```

#### `contacts.json`
```json
[
  { "id": "email-general", "type": "email", "label": "General enquiries", "value": "info@xitoss.com", "href": "mailto:info@xitoss.com", "branchId": "bd-head-office", "primary": true, "order": 1, "live": true },
  { "id": "whatsapp-main", "type": "whatsapp", "label": "WhatsApp", "value": "+60 11-1622 0501", "href": "https://wa.me/601116220501", "branchId": "bd-head-office", "primary": true, "order": 2, "live": true }
]
```
`type` is one of `email | phone | whatsapp | support-email`. Supporting a separate address such as `support@xitoss.com` takes only a new entry.

#### `social.json`
```json
[{ "id": "linkedin", "platform": "linkedin", "url": "https://www.linkedin.com/company/…", "order": 1, "live": false }]
```

#### `licenses.json`
```json
[
  {
    "id": "bd-trade-license",
    "name": "Trade Licence",
    "number": "[TO CONFIRM]",
    "issuedBy": "[TO CONFIRM — issuing authority]",
    "branchId": "bd-head-office",
    "issueDate": null,
    "expiryDate": null,
    "document": "/images/licenses/bd-trade-license.jpg",
    "showDocument": false,
    "order": 1,
    "live": false
  }
]
```
Only publish licence numbers the owner has approved for public display.

#### `clients.json`
```json
[
  {
    "id": "sample-client",
    "name": "Sample Client Ltd",
    "logo": "/images/clients/sample-client-logo.png",
    "website": null,
    "industry": "Distribution",
    "country": "Bangladesh",
    "consentToPublish": false,
    "projects": [
      { "title": "Distributor system rollout", "summary": "…", "year": 2026, "serviceIds": ["software-development"], "productId": "xitoss-distributor", "image": "/images/clients/sample-client-project.jpg", "link": null }
    ],
    "testimonial": { "quote": "…", "author": "…", "role": "…", "photo": "/images/clients/sample-client-person.jpg" },
    "order": 1,
    "live": false
  }
]
```

#### `research.json`
```json
[
  {
    "id": "sample-research",
    "topic": "Sample research title",
    "abstract": "Short abstract of the research…",
    "link": "https://…",
    "image": "/images/research/sample-research.jpg",
    "publishedDate": null,
    "authors": ["Ismail Hossain"],
    "tags": [],
    "order": 1,
    "live": false
  }
]
```
Required: `id, topic, abstract, link, image, live`. Publishing research means adding an object, uploading its image and setting `live: true`. The Research nav item, page, Home section and sitemap entry then appear automatically.

#### `faqs.json`
```json
[
  { "id": "how-is-pricing-done", "question": "How is your pricing structured?", "answer": "…", "category": "billing", "productId": null, "order": 1, "live": true }
]
```
`category` is one of `general | products | billing | support`. `productId` is set for product-specific FAQs.

#### Legal content: `src/content/legal/*.md`
`privacy-policy.md`, `terms.md`, `refund-policy.md`, each with frontmatter:
```yaml
---
title: Privacy Policy
description: How Xitoss collects, uses and protects personal information.
lastUpdated: 2026-12-24
order: 1
---
```

---

#### `stats.json`: the Home stats row
```json
[{ "id": "projects", "value": "25+", "label": "Projects delivered", "order": 1, "live": true }]
```
`value` is shown as written. **Only real, checkable numbers**; entries ship with `live: false` until the owner supplies them.

#### `reasons.json`: "Why choose us"
```json
[{ "id": "research-first", "icon": "microscope", "title": "Research first", "description": "…", "order": 1, "live": true }]
```

#### `industries.json`: "Industries we serve"
```json
[{ "id": "agriculture", "icon": "sprout", "name": "Agriculture & food supply", "description": "…", "order": 1, "live": true }]
```

#### `technologies.json`: technology stack
```json
[{ "id": "postgresql", "icon": "postgresql", "name": "PostgreSQL", "category": "data", "order": 9, "live": true }]
```

#### `tech-choices.json`: our tech selection
```json
[
  {
    "id": "business-systems",
    "icon": "database",
    "need": "Business systems where every record must be right",
    "examples": ["ERP and accounting", "Inventory and distribution"],
    "technologyIds": ["django", "springboot", "postgresql"],
    "reasons": ["Database transactions keep stock, money and bookings consistent."],
    "order": 1,
    "live": true
  }
]
```
`icon` is a [Simple Icons](https://simpleicons.org) slug (the build fails on an unknown slug). `category` is one of `language | backend | frontend | data | infrastructure | payments`. List only tools actually used in production.

`icon` in `services.json`, `products.json` features, `reasons.json` and `industries.json` is a [Lucide](https://lucide.dev/icons) name; the build fails on an unknown name.

## 6. Folder structure

```
xitoss-website/
├─ CLAUDE.md                     # short pointer: "read docs/* before working"
├─ docs/
│  ├─ WEBSITE_SPEC.md            # this file
│  ├─ DESIGN.md
│  └─ DEVELOPMENT_GUIDE.md
├─ public/
│  ├─ favicon.ico                # copy of brand favicon (browsers look at root)
│  ├─ site.webmanifest           # app name and icons (robots.txt comes from src/pages/robots.txt.ts)
│  └─ images/
│     ├─ brand/                  # logo-mark.png, logo-mark-white.png, logo-mark-dark.png (DESIGN §2),
│     │                          # favicon-32.png, icon-192.png, icon-512.png, apple-touch-icon.png, og-default.png, proprietor.jpg
│     ├─ services/
│     ├─ products/
│     ├─ clients/
│     ├─ research/
│     ├─ branches/
│     └─ licenses/
├─ src/
│  ├─ data/                      # ONE JSON file per object type (section 5)
│  │  ├─ site.json  company.json  services.json  products.json  product-groups.json  process.json
│  │  ├─ branches.json  contacts.json  social.json  licenses.json
│  │  ├─ clients.json  research.json  faqs.json
│  │  └─ stats.json  reasons.json  industries.json  technologies.json  tech-choices.json
│  ├─ content/legal/             # privacy-policy.md, terms.md, refund-policy.md
│  ├─ content.config.ts          # Zod schemas + collection definitions
│  ├─ lib/data.ts                # getLive(), hasLive(), getById(), reference checks
│  ├─ components/                # Header, Footer, Card, Button, Badge, CTA, FAQAccordion, SEO …
│  ├─ layouts/                   # BaseLayout, PageLayout, ProseLayout
│  ├─ pages/                     # routes from section 3
│  └─ styles/                    # global.css with design tokens
├─ astro.config.mjs
├─ package.json
└─ README.md
```

### Image naming
- Lowercase kebab-case, prefixed with the owning object's `id`: `softcard-hero.png`, `softcard-01.png`, `sample-client-logo.png`.
- Formats: SVG for logos and icons where one exists (the Xitoss mark is PNG only, see DESIGN §2); WebP/JPG for photos; PNG for screenshots.
- Size targets: hero/screenshot ≤ 1600 px wide and ≤ 300 KB; logos as SVG, or PNG ≤ 512 px and ≤ 60 KB; OG image 1200×630.
- Every rendered image needs alt text: from the object (`alt`) or generated from the name ("Softcard logo").

---

## 7. How the owner updates content (no coding)

| Task | Steps |
|---|---|
| Publish a research paper | Add the image to `public/images/research/`, add an object to `research.json`, set `live: true` |
| Add a client and testimonial | Add the logo/photos to `public/images/clients/`, add an object to `clients.json`, set `consentToPublish: true` and `live: true` |
| Open the Malaysia branch | Fill in `my-kuala-lumpur` in `branches.json`, add its contacts/licences, set `live: true` |
| Add a new product | Add images to `public/images/products/` and an object to `products.json` |
| Hide something temporarily | Set `live: false` |

All edits follow the branch workflow in `DEVELOPMENT_GUIDE.md` (a `content/...` branch, then `development`, then a PR into `master`).

---

## 8. Content still needed from the owner
- [x] Xitoss logo: supplied as PNG (blue, dark, white) in `docs/ref_images/`; no SVG (2026-12-21)
- [x] Favicon: generate from the logo mark (approved 2026-12-21)
- [ ] Proprietor photo and a 60–100 word bio
- [ ] Full head-office address and postal code
- [ ] Product screenshots (Softcard, KebunTrade, Xitoss Distributor) and product logos if they exist
- [ ] Company story, mission, vision, values (can be drafted for approval)
- [ ] Licence details and which ones may be shown publicly
- [ ] Pricing wording for each product ("on request" is acceptable)
- [ ] Refund and cancellation terms (business decision)
- [ ] Social media URLs
- [ ] Form endpoint account (Web3Forms/Formspree) for the contact form

## 9. Acceptance criteria (v1)
- Every page in section 3 builds. Clients and Research are **absent** while they have no live items.
- Setting `live: true` on the sample research object (and rebuilding) makes the Research nav, page, Home section and sitemap entry appear, with no code change.
- An invalid JSON field fails `npm run build` with a clear message.
- Lighthouse ≥ 90 for Performance, Accessibility, Best Practices and SEO on Home and one product page (mobile).
- All footer legal and support links work. `/support`, `/privacy-policy`, `/terms` and `/refund-policy` are reachable without JavaScript.
- No mention of Xitoss Malaysia (company, office or branch) while `my-kuala-lumpur` is `live: false`. Product text naming Malaysia as a market is allowed.
