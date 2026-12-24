# Xitoss Website — Data Reference

> **Purpose:** the shape of every data file in `src/data/`, field by field, so the owner can edit content without reading code. The schemas that enforce these rules are in `src/content.config.ts`; a wrong field **fails `npm run build`** with the file, entry and field named.

---

## How to read this

| Notation | Meaning |
|---|---|
| `string` | Text in double quotes: `"Softcard"` |
| `number` | A number without quotes: `3`, `2026` |
| `boolean` | `true` or `false` (no quotes) |
| `string \| null` | Text, or `null` when there is nothing |
| `string[]` | A list of texts: `["a", "b"]` (can be empty: `[]`) |
| `"a" \| "b"` | Exactly one of these values |
| **id** | lowercase-kebab-case (`my-new-item`), unique in its file, **never changed once live** (used in URLs and references) |
| **image path** | a file in `public/images/<type>/`, written from the site root: `"/images/products/softcard-logo.png"`; lowercase kebab-case name; `.png .jpg .jpeg .webp .svg .avif` |
| **Lucide icon** | an icon name from https://lucide.dev/icons, e.g. `"qr-code"`, `"chart-line"` |
| **date** | `"YYYY-MM-DD"`, e.g. `"2026-12-22"` |
| **URL** | a full link starting with `https://` (or `http://`) |
| **href** | a page path (`"/contact"`), a full URL, `mailto:…` or `tel:…` |
| ✱ | required field; all others may be `null`, empty or left out only where the type says so |

### Fields every list item has

Every file that is a **list** (`[ … ]`) has these on each item:

| Field | Type | Notes |
|---|---|---|
| `id` ✱ | id | Unique, never change once live |
| `order` ✱ | number | Sort order, smallest first |
| `live` ✱ | boolean | `false` hides the item everywhere (pages, menus, sitemap). A page or menu link built from a list appears only if at least one item is live |
| `sample` | boolean | `true` = invented sample data for development. **The production build fails while any item has it.** Replace the data, then delete the field (or set `false`) |

`site.json` and `company.json` are **single objects** (`{ … }`), not lists; they have `sample` but no `id`, `order` or `live`.

### Before publishing

Run `npm run check:release`. It lists every `"sample": true` entry and every `[TO CONFIRM` placeholder. It must print "Release check passed" before the release PR into `master`.

---

## `site.json` (single object): site settings

| Field | Type | Notes |
|---|---|---|
| `siteUrl` ✱ | URL | `https://www.xitoss.com` |
| `defaultTitle` ✱ | string | Browser title of the Home page |
| `titleTemplate` ✱ | string | Must contain `%s`, replaced by the page title: `"%s \| Xitoss"` |
| `defaultDescription` ✱ | string | Search/share description when a page has none |
| `defaultOgImage` ✱ | image path | Share image, 1200×630 |
| `contactFormEndpoint` ✱ | `""` \| URL | Form service URL, e.g. `https://api.web3forms.com/submit` or `https://formspree.io/f/<id>`. The `PUBLIC_FORM_ENDPOINT` environment variable overrides it. `""` makes the form send through the visitor's email app, to the primary `email` contact |
| `contactFormAccessKey` ✱ | string | Public access key sent as `access_key` (Web3Forms needs it; `""` for Formspree) |
| `analyticsId` ✱ | string | `""` for none |
| `sample` | boolean | See above |

## `company.json` (single object): identity and About page

| Field | Type | Notes |
|---|---|---|
| `name` ✱ | string | `"Xitoss"` |
| `legalName` ✱ | string | As registered |
| `entityType` ✱ | string | `"Sole Proprietorship"` |
| `motto` ✱ | string | Two sentences; the second is shown in light blue on Home |
| `shortDescription` ✱ | string | One sentence under the Home headline |
| `story` ✱ | string[] | 1+ paragraphs for About |
| `mission` ✱ | string | |
| `vision` ✱ | string | |
| `values` ✱ | `{ title, description }[]` | Both strings |
| `foundedYear` ✱ | number \| null | e.g. `2021` |
| `logo` ✱ | object | `mark` (on light), `markOnDark` (white), `markMono` (grey): all image paths |
| `proprietor` ✱ | object | `name` ✱ string, `title` ✱ string, `photo` image path \| null, `bio` ✱ string (60–100 words), `profile` `{ label, url, icon }` \| null (the button under the bio, e.g. a Softcard profile; `icon` is an image path or null for a generic card icon) |
| `sample` | boolean | |

## `services.json` (list)

| Field | Type | Notes |
|---|---|---|
| `name` ✱ | string | |
| `icon` ✱ | Lucide icon | |
| `summary` ✱ | string | One line on cards |
| `description` ✱ | string | Detail page intro |
| `offerings` ✱ | string[] | "What we offer"; the first 4 show on Home |
| `deliverables` ✱ | string[] | "What you get" |
| `engagementModel` ✱ | string | How the work is priced and run |
| `image` ✱ | image path \| null | |
| `relatedProductIds` ✱ | id[] | Ids from `products.json` (build fails on an unknown id) |
| `techChoiceIds` ✱ | id[] | Ids from `tech-choices.json`: the "Which technology, and why" tabs on the service page; `[]` hides them |
| `approach` ✱ | `{ title, description }[]` | 3–4 steps: how a project of this kind runs, shown on the service page (each service has its own) |
| `ctaText` ✱ | string | The line in the contact band at the bottom of the service page |

## `products.json` (list)

| Field | Type | Notes |
|---|---|---|
| `name` ✱ | string | |
| `tagline` ✱ | string | One line |
| `groupId` ✱ | id | From `product-groups.json` (build fails on an unknown id) |
| `status` ✱ | `"live"` \| `"beta"` \| `"coming-soon"` | The badge. Not the same as `live` (visibility) |
| `featured` ✱ | boolean | Shown on Home |
| `logo` ✱ | image path \| null | Square, ≥ 256 px |
| `heroImage` ✱ | image path \| null | Main screenshot, 1600×1000. When `null` or the file is missing, a drawn mockup is shown (every current product has one; a new product id needs one added in `ProductVisual.astro`, else a placeholder shows) |
| `problem` ✱ | string | "The problem it solves" |
| `audience` ✱ | string[] | "Who it's for" |
| `features` ✱ | `{ icon, title, description }[]` | `icon` Lucide icon ✱, `title` ✱, `description` ✱; shown on `/products` and the product page |
| `screenshots` ✱ | `{ src, alt }[]` | `src` image path ✱, `alt` ✱ text describing the picture |
| `pricingModel` ✱ | string \| null | This product's own pricing text. `null` uses its group's `pricingNote`, so shared terms are written once |
| `cta` ✱ | object | `label` ✱ string, `href` ✱ href, `external` ✱ boolean (opens in a new tab) |
| `support` ✱ | object | `note` ✱ string (how this product's customers get help), `link` `{ label, href }` \| null (e.g. the product's own site). Shown on /support |

## `product-groups.json` (list): product groups

Groups products on Home and `/products`, in `order`. A group with no live product is not shown.

| Field | Type | Notes |
|---|---|---|
| `title` ✱ | string | `"Ready for your business"` |
| `description` ✱ | string | One or two sentences under the group title on `/products` |
| `highlights` ✱ | `{ icon, label }[]` | Short selling points: `icon` Lucide icon ✱, `label` ✱ string (`"Lifetime licence"`) |
| `pricingNote` ✱ | string \| null | How every product in the group is paid for, shown once under the group on /products and on each product page whose `pricingModel` is `null` |
| `ctaText` ✱ | string | The line in the contact band on each product page of the group |

## `process.json` (list): "How we work"

| Field | Type | Notes |
|---|---|---|
| `step` ✱ | number | Whole number shown as 01, 02… |
| `title` ✱ | string | |
| `description` ✱ | string | |

## `stats.json` (list): Home stats row

| Field | Type | Notes |
|---|---|---|
| `value` | string | Shown as written: `"50+"`. **Only real, checkable numbers** |
| `countFrom` | number | Instead of `value`: a start year; shown as years since then plus "+" (`2021` → `5+` in 2026, `6+` in 2027) |
| `label` ✱ | string | `"Projects delivered"` |

Each stat needs **either** `value` **or** `countFrom`, not both. Up to 4 look best.

## `reasons.json` (list): "Why choose us"

| Field | Type | Notes |
|---|---|---|
| `icon` ✱ | Lucide icon | |
| `title` ✱ | string | |
| `description` ✱ | string | One or two short sentences |

## `industries.json` (list): "Industries we serve"

| Field | Type | Notes |
|---|---|---|
| `icon` ✱ | Lucide icon | |
| `name` ✱ | string | |
| `description` ✱ | string | One sentence |

## `technologies.json` (list): technologies we use

| Field | Type | Notes |
|---|---|---|
| `icon` ✱ | string | Simple Icons slug from https://simpleicons.org (lowercase, no dashes: `"postgresql"`, `"tailwindcss"`) |
| `name` ✱ | string | |
| `category` ✱ | `"language"` \| `"backend"` \| `"frontend"` \| `"mobile"` \| `"data"` \| `"infrastructure"` \| `"payments"` | `"infrastructure"` tools are shown in the "same foundation under every project" strip |

Logos come from here; they are shown where `tech-choices.json` names them, and in the foundation strip.

## `tech-choices.json` (list): "Our tech selection"

One entry per kind of system a client may need. On wide screens each is a tab; on phones they stack.

| Field | Type | Notes |
|---|---|---|
| `icon` ✱ | Lucide icon | |
| `need` ✱ | string | The kind of system, in the client's words: `"Business systems where every record must be right"` |
| `examples` ✱ | string[] | Typical projects: `["ERP and accounting", "Bookings and billing"]` |
| `technologyIds` ✱ | id[] | From `technologies.json` (build fails on an unknown id). The first is shown as the **main choice** |
| `reasons` ✱ | string[] | Why this stack fits, one sentence each |

## `branches.json` (list): offices

| Field | Type | Notes |
|---|---|---|
| `name` ✱ | string | |
| `type` ✱ | string | `"Head Office"`, `"Subsidiary"`… |
| `country` ✱ | string | |
| `countryCode` ✱ | string | Two capital letters: `"BD"` |
| `legalEntity` ✱ | string | |
| `address` ✱ | object | `line1`, `line2` (optional), `city`, `district`, `postalCode`, `country`: all strings (may be `""`) |
| `mapUrl` ✱ | URL \| null | Google Maps link |
| `image` ✱ | image path \| null | |

`my-kuala-lumpur` (Xitoss Malaysia Sdn Bhd) stays `live: false` until the company is registered: no mention of it may appear on the site before then (WEBSITE_SPEC §1).

## `contacts.json` (list)

| Field | Type | Notes |
|---|---|---|
| `type` ✱ | `"email"` \| `"phone"` \| `"whatsapp"` \| `"support-email"` | |
| `label` ✱ | string | |
| `value` ✱ | string | As displayed: `"+60 11-1622 0501"` |
| `href` ✱ | href | `mailto:…`, `tel:…` or `https://wa.me/…` |
| `branchId` ✱ | id | From `branches.json` |
| `primary` ✱ | boolean | The primary `email` and `whatsapp` are used in the contact band and the floating WhatsApp button |

## `social.json` (list)

| Field | Type | Notes |
|---|---|---|
| `platform` ✱ | `"linkedin"` \| `"facebook"` \| `"x"` \| `"instagram"` \| `"youtube"` \| `"github"` | Decides the icon |
| `url` ✱ | URL | |

## `footer-contacts.json` (list): the Contacts column in the footer

Separate from `contacts.json` (which feeds the contact page, CTA band and WhatsApp button), so the footer can show a different set. Its `softcard` entry is also the floating Softcard button.

| Field | Type | Notes |
|---|---|---|
| `type` ✱ | `"email"` \| `"phone"` \| `"whatsapp"` \| `"softcard"` | Decides the icon and the link |
| `value` ✱ | string | Email address; phone or WhatsApp number in international form (`+601116220501`, shown as written); or a **Softcard profile id** (`ismail-hossain` → link `https://softcard.online/p/ismail-hossain`, shown as `@ismail-hossain`) |

## `licenses.json` (list): About → Company information

| Field | Type | Notes |
|---|---|---|
| `name` ✱ | string | `"Trade Licence"` |
| `number` ✱ | string | Publish only numbers approved for public display |
| `issuedBy` ✱ | string | |
| `branchId` ✱ | id | From `branches.json` |
| `issueDate` ✱ | date \| null | |
| `expiryDate` ✱ | date \| null | |
| `document` ✱ | image path \| null | Scan of the document |
| `showDocument` ✱ | boolean | Show the scan on the site |

## `clients.json` (list): Clients & Work

A client shows only when **both** `live` and `consentToPublish` are `true`.

| Field | Type | Notes |
|---|---|---|
| `name` ✱ | string | |
| `logo` ✱ | image path \| null | Transparent PNG/SVG, shown greyscale up to 40 px tall |
| `website` ✱ | URL \| null | |
| `industry` ✱ | string | |
| `country` ✱ | string | |
| `consentToPublish` ✱ | boolean | The client agreed to be shown |
| `projects` ✱ | object[] | See below |
| `testimonial` ✱ | object \| null | See below |

Each **project**: `title` ✱ string, `summary` ✱ string, `year` ✱ number, `serviceIds` ✱ id[] (from `services.json`), `productId` ✱ id \| null (from `products.json`), `image` ✱ image path \| null, `link` ✱ URL \| null.

**testimonial**: `quote` ✱ string, `author` ✱ string, `role` ✱ string, `photo` ✱ image path \| null (48 px round; initials when null).

## `research.json` (list)

| Field | Type | Notes |
|---|---|---|
| `topic` ✱ | string | Title |
| `abstract` ✱ | string | Cards show the first 3 lines |
| `link` ✱ | URL | Where the publication lives (opens in a new tab) |
| `image` ✱ | image path | 16:9, e.g. 1600×900 |
| `publishedDate` ✱ | date \| null | |
| `authors` ✱ | string[] | |
| `tags` ✱ | string[] | |

## `faqs.json` (list)

| Field | Type | Notes |
|---|---|---|
| `question` ✱ | string | |
| `answer` ✱ | string | |
| `category` ✱ | `"general"` \| `"products"` \| `"billing"` \| `"support"` | Groups on the FAQ page |
| `productId` ✱ | id \| null | Set for product questions (shown on that product's page and under the product's name on /faq); `null` for general ones (Home shows the first 4, Support the first 5 of `support` then `general`) |

---

## Legal pages: `src/content/legal/*.md`

Not JSON: one Markdown file per policy, and the file name is the URL (`privacy-policy.md` → `/privacy-policy`). Use `##` for sections (they make the "On this page" list) and `###` for sub-sections.

| Frontmatter | Type | Notes |
|---|---|---|
| `title` ✱ | string | Page title and H1 |
| `description` ✱ | string | Meta description for search results |
| `lastUpdated` ✱ | date `YYYY-MM-DD` | Shown under the title; change it whenever the text changes |
| `order` ✱ | integer | Order in the "Other policies" list |

Write open decisions as `[TO CONFIRM: …]`. They are highlighted on the page, and the production build fails until none are left.

## Images

| Folder | Used by | Size |
|---|---|---|
| `public/images/brand/` | logo marks, proprietor photo, favicon, share image | marks 128 px PNG; photo ~600 px square |
| `public/images/products/` | product logos, hero images, screenshots | logo 256 px; hero and screenshots 1600×1000 (16:10), WebP or PNG, ≤ 300 KB |
| `public/images/clients/` | logos, project images, testimonial photos | logo ≤ 40 px tall when shown; project 1200×675 |
| `public/images/research/` | research covers | 1600×900 |
| `public/images/branches/` | office photos | 1200×675 |
| `public/images/licenses/` | document scans | ~1200 px wide |

Name files after the item's `id`: `softcard-logo.png`, `softcard-01.png`, `greenfield-agro-logo.png`. A missing image never breaks the page: a grey box with a label is shown instead.

The sample images in these folders were generated for development; replace them along with their `"sample": true` entries. The sample product pictures (`<id>-hero.webp`, `<id>-01.webp` … `<id>-03.webp`) are realistic UI screens with invented data, made by `tools/ui-mockups/` (see its README): save a real 1600×1000 screenshot over the same file name to replace one.
