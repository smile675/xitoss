# Xitoss Website — Design Decisions

> **Purpose:** the visual and UX rules for the Xitoss website. Developers and AI assistants must follow these tokens and patterns; anything not covered here should match the closest existing pattern. Content and data rules are in `WEBSITE_SPEC.md`.
>
> **Status:** proposed v1. Items marked **[OWNER DECISION]** are open for the owner to confirm or change.

---

## 1. Brand personality

**Research-led, precise, trustworthy, modern.** Xitoss should feel like a small, serious engineering and research team, not a flashy agency.

| We are | We are not |
|---|---|
| Clear, calm, evidence-based | Hype-driven ("revolutionary", "#1") |
| Confident about what we have built | Claiming clients, numbers or awards we don't have |
| Technical but readable | Jargon-heavy |

**Design principle:** *let the data and the products speak.* Use plenty of whitespace, strong typography, real product screenshots and simple data-style graphics (lines, bars, grids).

---

## 2. Logo

- **Official mark (decided 2026-12-21):** the circuit-line "X" in `docs/ref_images/`, supplied as 1000×1000 PNGs with transparent backgrounds: `03-blue-logo.png` (full colour), `02-dark-logo.png` (greyscale), `01-white-logo.png` (all white). No SVG version exists.
- **Lockup:** the mark **is the X**, followed directly by `itoss` set as live text in Space Grotesk Bold (lowercase), so it reads "Xitoss" (owner decision, 2026-12-23: never "X xitoss"). In a `Logo` component. There is no separate wordmark image.
- **Animated mark:** `LogoPulse` redraws the mark as SVG; light pulses run along the circuit lines inside the X (they stand for data moving through). Used in the CTA band; still with reduced motion.
- Files in `public/images/brand/` (resized copies; keep the originals in `docs/ref_images/`):
  - `logo-mark.png`: full-colour mark, used **on light** backgrounds
  - `logo-mark-white.png`: white mark, used **on dark** (ink) backgrounds
  - `logo-mark-dark.png`: greyscale mark, for print or single-colour use
  - Favicons (`/favicon.ico`, `favicon-32.png`, `icon-192.png`, `icon-512.png`, `apple-touch-icon.png`) are the white mark on an ink (`#0B1220`) rounded tile, so the thin data lines stay visible in light and dark browser tabs. The OG image (`og-default.png`, 1200×630) is the white lockup, the motto, the three services and a small bar graphic on the dark hero background.
- The mark's gradient is part of the logo and is allowed there; the "no gradients" rule in §3 applies to the UI.
- If an SVG is made later, it replaces the PNGs with the same base names; no other change is needed.
- Clear space around the logo: at least the height of the mark × 0.5. Minimum height 24 px.
- Don't stretch, recolour, add effects or place the logo on busy images.

---

## 3. Colour

| Token | Hex | Use |
|---|---|---|
| `--color-ink` | `#0B1220` | Dark sections (header/hero, "How we work", footer), primary text on light |
| `--color-ink-2` | `#121B2E` | Cards on dark backgrounds |
| `--color-line-dark` | `#24304A` | Borders and dividers on dark |
| `--color-accent` | `#1E85A6` | Logo blue. Icons ≥ 24 px, focus ring, step borders, data-graphic lines, highlights. **Not for small text or button fills** (4.2:1 on white) |
| `--color-accent-strong` | `#156A87` | Primary button fill (white text, 6.1:1); links and accent text **on light backgrounds** (5.7:1 on `--color-bg`) |
| `--color-accent-deep` | `#00465B` | Primary button hover; CTA band background (white text, 10.4:1) |
| `--color-accent-soft` | `#60B3D4` | Accent text and links on dark backgrounds (eyebrows, motto line 2; 7.9:1 on ink) |
| `--color-accent-pale` | `#91CBE4` | Decorative only on dark (data-graphic fills, dividers) |
| `--color-highlight` | `#F59E0B` | Rare secondary highlight (one data bar, step 4). Max one use per section |
| `--color-bg` | `#F6F7F9` | Page background (light) |
| `--color-surface` | `#FFFFFF` | Cards on light |
| `--color-line` | `#E2E6EE` | Borders on light |
| `--color-text` | `#0B1220` | Body headings on light |
| `--color-text-muted` | `#4A5568` | Body copy on light |
| `--color-text-on-dark` | `#E6EAF2` | Body text on dark |
| `--color-text-muted-dark` | `#B4BED0` | Secondary text on dark |

**Status badges** (product `status`):
| Status | Background | Text |
|---|---|---|
| live | `#D1FAE5` | `#065F46` |
| beta | `#DBEAFE` | `#1E3A8A` |
| coming-soon | `#FEF3C7` | `#92400E` |

**Rules**
- The accent colours come from the logo (decided 2026-12-21, replacing the earlier teal). Primary button: `--color-accent-strong` background with **white text**; neither white nor ink text reaches 4.5:1 on the logo blue `#1E85A6` itself.
- No gradients, glows or glassmorphism. Flat colour only.
- Text contrast ≥ 4.5:1 (≥ 3:1 for text ≥ 24 px). Check every new colour pairing.
- Dark mode: **not in v1** (the dark sections give enough contrast and variety).

---

## 4. Typography

| Role | Font | Weight | Desktop size / line-height | Mobile |
|---|---|---|---|---|
| Display (hero H1) | Space Grotesk | 700 | 64 / 1.05 | 40 / 1.1 |
| H2 (section title) | Space Grotesk | 700 | 44 / 1.1 | 32 / 1.15 |
| H3 (card title) | Space Grotesk | 600 | 24 / 1.25 | 22 / 1.3 |
| Eyebrow | Inter | 600, uppercase, letter-spacing 2px | 14 | 13 |
| Body large | Inter | 400 | 19 / 1.6 | 17 / 1.6 |
| Body | Inter | 400 | 16 / 1.65 | 16 / 1.6 |
| Small / meta | Inter | 500 | 14 / 1.5 | 14 |

- Load both fonts from Google Fonts with `display=swap`, or self-host them for better performance and privacy (preferred for production).
- One H1 per page. Heading levels never skip.
- Line length for prose: max 70 characters (`max-width: 68ch`).
- Legal pages use the **prose style**: Inter 16/1.75, H2 24, H3 19, comfortable list spacing.

---

## 5. Layout and spacing

- **Container:** max-width 1200 px, side padding 24 px (16 px under 480 px).
- **Spacing scale (px):** 4, 8, 12, 16, 20, 24, 32, 40, 48, 56, 64, 80, 96, 104.
- **Section padding:** 80 px top and bottom on desktop, 56 px on mobile (compact; owner decision 2026-12-22, was 96–104 / 64).
- **Grid:** cards use `repeat(auto-fit, minmax(280px, 1fr))` with a 20 px gap, so the layout adapts without breakpoint-specific code.
- **Breakpoints:** `sm 640`, `md 768`, `lg 1024`, `xl 1280`. Design mobile-first.
- **Radius:** buttons 8 px; cards 14 px; large feature cards 16 px; CTA band 20 px; badges full pill.
- **Borders over shadows:** cards use 1 px `--color-line`. Shadows are avoided (optionally a faint one on hover).

---

## 6. Section rhythm

Pages alternate **dark**, **white** and **tint** sections to create rhythm (final Home pass, 2026-12-23):

- **Dark** (`bg-dark-deco`): ink with a faint 18 px dot grid and soft accent glows, as in the hero. Used for the hero, "How we work", inner page headers and the footer.
- **White** (`bg-surface`) and **tint** (`bg-tint`: `#f1f7fa` with soft accent-pale glows in two corners). Tint marks the showcase sections; never two tints in a row.
- Home: dark hero → white services → tint products → white why → dark "How we work" → white tech selection → tint industries → white FAQ → deep-blue CTA band (animated mark) → dark footer.
- Section eyebrows start with a short 24 px accent line (`eyebrow-line`). Icons sit on tinted tiles. Cards lift 3 px with an accent border on hover (`card-lift`; no lift with reduced motion).
- Inner pages: a **compact dark page header** (eyebrow, H1, one-line intro, about 280 px tall), then light content sections and the CTA band before the footer.

---

## 7. Components

| Component | Spec |
|---|---|
| **Header** | Dark ink background. Logo left; links right (15 px, muted-dark, white on hover/active); "Contact us" accent button. Mobile (< 768 px): hamburger opens a full-width panel; focus is trapped while open; Esc closes it. Not sticky in v1. |
| **Button: primary** | `--color-accent-strong` background, white text, 600 weight, padding 15×26, radius 8, min height 44 px. Hover `--color-accent-deep`. |
| **Button: secondary** | Transparent with a 1 px border (`--color-line-dark` on dark, `--color-line` on light), text colour by context. |
| **Text link** | `--color-accent-strong`, underline on hover; arrow "→" for "Learn more" style links. |
| **Service card** | White surface, border, radius 14, padding 32; Lucide icon 40 px in accent-strong on a 64 px tinted tile; a 4 px accent gradient bar appears on top on hover; H3; muted body. The whole card is clickable (link wraps the card). |
| **Product card / row** | Two columns (text and screenshot) that stack on mobile; name with status badge; tagline; CTA link. |
| **Badge** | 13 px, 600, padding 5×10, pill; colours from §3. |
| **Step (process)** | Top border 2 px accent (the last step uses highlight), step number in Space Grotesk, H3, text. |
| **Client logo strip** | Logos greyscale at 60% opacity, full colour on hover; max height 40 px. |
| **Testimonial** | Quote in body-large, author photo 48 px round, name and role. |
| **Research card** | 16:9 image, topic (H3), abstract clamped to 3 lines, date, "Read publication ↗" (opens in a new tab, `rel="noopener"`). |
| **FAQ accordion** | Native `<details>/<summary>`, so it is accessible and works without JS. Chevron rotates when open. |
| **CTA band** | `--color-accent-deep` background, white text, H2 plus a line, with the primary contact buttons (email: white button with ink text; WhatsApp: secondary button with a white border and white text). |
| **Contact form** | Visible `<label>` for every field; 48 px inputs; inline error messages; success and failure states; consent checkbox required. |
| **Footer** | Dark ink; logo and motto; 3 link columns; social icons (24 px, `aria-label`); a divider, then the copyright line. |
| **Page header (inner)** | Dark ink; eyebrow; H1; intro max 640 px wide. |
| **Product tile (Home)** | White card, radius 16, padding 16; picture area 220 px tall (screenshot, else drawn mockup on `--color-frame`); name + badge; tagline; 3 feature ticks; whole card is the link. |
| **Drawn mockups** | Flat SVG illustrations of Softcard (phone), KebunTrade (browser) and Xitoss Distributor (dashboard) in brand colours, no gradients, no invented numbers. Stand-ins until real screenshots exist. |
| **Stats row** | Up to 4 cells divided by 1 px lines; value in Space Grotesk 32 px bold, label small below. On dark in the hero. |
| **Reason tile / industry tile** | Reasons: grid of cells divided by 1 px lines, 24 px icon, 18 px title, 15 px text. Industries: bordered card, 44 px icon square on `--color-frame`, title and short text. |
| **Technology logo** | Simple Icons logo, 28 px, monochrome (`--color-text-muted-dark`, white on hover), name below, in a dark bordered tile. No brand colours. |
| **Floating action buttons** | A vertical stack bottom-right (16 px, 24 px from md): Back to top (appears after one screen of scrolling), Share (system share sheet, or copies the link), WhatsApp, Softcard profile. Square 44 px (48 px from md), radius `--radius-btn`, `--color-accent-strong`, 8 px gap, screen-reader labels; z-index below the mobile menu. |

---

## 8. Imagery and graphics

- **Real product screenshots** are the main imagery. Show them in a light frame (radius 12, `#EEF2F6` background, 1 px border).
- **Data-style illustrations** (simple SVG lines, bars and grids in brand colours) support the "Driven by Data" story. Keep them abstract and minimal.
- **Photos:** only real ones (the proprietor, an office, real client projects). **No generic stock photos** of handshakes or people pointing at screens.
- **Icons:** Lucide, 1.8 stroke, sized 20/24/40. Never emoji.
- Missing image: show a neutral placeholder box with a label. Never a broken image.

---

## 9. Motion

- Subtle only: hover colour transitions of 150 ms; optionally a fade-up for section entry (200–300 ms, 8 px).
- Respect `prefers-reduced-motion`: disable all non-essential animation.
- No carousels, auto-playing sliders or parallax.

---

## 10. Accessibility (WCAG 2.2 AA)

- Semantic HTML: `<header> <nav> <main> <section> <footer>`, real `<a>` and `<button>`.
- A "Skip to content" link at the top of every page.
- Visible focus ring: 2 px `--color-accent` outline with 2 px offset, on every interactive element (white outline inside the CTA band, where the accent is too close to the background).
- Touch targets ≥ 44×44 px.
- Alt text on all meaningful images; decorative SVGs get `aria-hidden="true"`.
- Colour is never the only signal (badges include text).
- External links that open new tabs get a visual ↗ and screen-reader text ("opens in new tab").

---

## 11. Voice and copy style

- English (international). Short sentences and active voice.
- Use "we" for Xitoss and "you" for the reader.
- Headlines are statements of value, not slogans: "Ready-to-use platforms", "From research to a running product".
- **Never invent facts**: no made-up client counts, years of experience, awards or response-time promises. Unknown facts appear as `[TO CONFIRM: …]` until the owner supplies them.
- Use title case only for proper nouns; headings use sentence case ("Our products", not "Our Products").

---

## 12. Performance budget

- Page weight (Home) ≤ 1 MB on first load; JS ≤ 50 KB (static site, minimal islands).
- Images lazy-loaded below the fold, with width/height set to avoid layout shift.
- Fonts: at most 2 families and 5 weights; `font-display: swap`; preload the H1 font.

---

## 13. Open design decisions

- [x] Official logo exists: yes, PNG only (§2, decided 2026-12-21)
- [x] Colour palette: ink + logo blue + amber highlight (§3, decided 2026-12-21)
- [ ] Confirm fonts (Space Grotesk + Inter)
- [ ] Self-host fonts vs Google Fonts CDN
- [ ] Sticky header on scroll: yes/no (default no)
