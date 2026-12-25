# Yojit Enterprises — Business Profile Website

Production-ready marketing website for **Yojit Enterprises**, Dairy & Agro Consultant,
Nashik — *Quality Equipment, Trusted Solutions*.

Built with Next.js (App Router), TypeScript and Tailwind CSS. Fully static: no
database, no authentication, no backend API, no server-side form handling.

---

## ⚠️ Read this before going live

Five items in the content need the client's confirmation. Each is isolated
behind a flag or a single data file so it can be changed or removed in one edit.
**Do not deploy to a public production domain until these are settled.**

| # | Item | Where | Action needed |
|---|------|-------|---------------|
| 1 | **Customer logos** (30 third-party trademarks) | `showCustomerLogos` + `customerLogosVisibleUntil` | ⏳ **On a timer** — currently visible until **10 Aug 2026, 23:59 IST**, then hidden automatically. Obtain **written permission** and set the deadline to `null`, or let it expire |
| 2 | **ISO 9001:2015 + Make in India marks** | `featureFlags.showCertifications` | Verify the certificate is **current, not expired**, and evidenced |
| 3 | **International installations** (Australia, Canada, South Africa) | `featureFlags.showInternationalClaims` | Confirm the company can evidence these |
| 4 | **Postal address spelling** | `contact.address` in `src/config/site.ts` | The brochure prints *"Shudharshan Lawns"* and *"Maharashra"* — corrected here to *"Sudharshan Lawns"* and *"Maharashtra"*. **Verify with the client.** |
| 5 | **Business hours** | `businessHours` in `src/config/site.ts` | Currently a **placeholder** labelled "to be confirmed". Replace with real hours, or hide the card |

All five flags live at the top of [`src/config/site.ts`](src/config/site.ts).

### The customer-logo timer

The logo grid is published under a deadline rather than on trust that someone
remembers to remove it. `showCustomerLogosNow()` combines the master switch with
`customerLogosVisibleUntil`; when the deadline passes, the section removes itself.

Two implementation details make that work, and both are load-bearing:

* **`src/app/page.tsx` exports `revalidate = 3600`.** Every other route is fully
  static, prerendered once at build time — and a date comparison inside a
  build-time render is frozen at the moment of that build. Left static, the
  deadline would silently never fire. Do not remove that export until the logo
  question is settled.
* **The date is validated with a regex, then parsed.** `new Date()` is lenient:
  `"10-08-2026"` does not return `NaN`, it parses as 8 October. A `NaN` check
  alone would let a typo *extend* the deadline by months. Anything that is not a
  full ISO 8601 timestamp with an explicit offset — including a blank string —
  hides the logos. Only an explicit `null` means "permission confirmed".

---

## Quick start

```bash
npm install
cp .env.example .env.local   # sets the base path for local dev
npm run dev                  # http://localhost:3000/yojit-enterprises
```

> With `NEXT_PUBLIC_BASE_PATH=/yojit-enterprises` set, the site is served from
> that sub-path locally too — `http://localhost:3000/` will 404. Leave the
> variable empty in `.env.local` to develop at the root instead.

```bash
npm run build    # production build
npm run start    # serve the production build
npm run lint     # ESLint
```

Requires Node.js 20 or later.

The production build completes with **no TypeScript errors, no ESLint errors, no
hydration warnings and no console errors**. All 18 routes are prerendered as
static HTML.

---

## Project structure

```
public/
  favicon.ico  icon.png  apple-icon.png       generated from the company logo
  images/
    logo/            company logo (WebP + PNG)
    hero/            homepage hero photograph
    products/        product photographs
    products/fittings/   15 SS304 / SS316 fitting photographs
    customers/       30 customer / industry logos
    certifications/  ISO 9001:2015 + Make in India marks
    og/              Open Graph card (1200×630)

src/
  app/
    layout.tsx                  fonts, metadata, header/footer, site-wide JSON-LD
    page.tsx                    homepage
    about/page.tsx
    products/page.tsx           catalogue overview
    products/[slug]/page.tsx    ONE template renders all 8 category pages
    projects/page.tsx
    contact/page.tsx
    not-found.tsx               custom 404
    sitemap.ts  robots.ts  manifest.ts
    globals.css                 design tokens (colours, type, motion)

  config/site.ts                ⭐ SINGLE SOURCE OF TRUTH — see below

  data/
    products.ts     full product catalogue (specs, features, applications, SEO)
    company.ts      capabilities, timeline, process, industries, About copy
    customers.ts    customer logo list (+ permission notes)
    projects.ts     project gallery (+ how to add verified details)

  lib/
    seo.ts            pageMetadata() + JSON-LD builders
    contact-links.ts  wa.me / tel: / mailto: builders, message formatting
    utils.ts

  components/
    layout/     Header, DesktopNav, MobileMenu, Footer, Logo,
                MobileContactBar, WhatsAppButton, SocialIcons
    ui/         Container, Section, SectionHeading, Button, PageHero,
                Breadcrumbs, Reveal
    home/       HeroSection, CompanyIntro, CapabilityStats,
                ProductCategoryGrid, WhyChooseUs, FeaturedSolutions,
                IndustriesServed
    sections/   ProcessSteps, CustomerLogoGrid, QuoteCTA
    product/    ProductCard, SpecificationTable, FeatureList, RelatedProducts
    gallery/    ImageGallery, ProjectGallery, Lightbox
    about/      Timeline
    contact/    ContactForm, ContactInfoCards
    seo/        StructuredData

_source/        brochure PDF + the scripts that generated every image asset
```

### Routes

| Route | Page |
|---|---|
| `/` | Home |
| `/about` | About |
| `/products` | Product catalogue |
| `/products/milk-processing` | Milk Processing Equipment |
| `/products/paneer-cheese` | Paneer & Cheese Processing Equipment |
| `/products/storage-handling` | Storage & Handling Systems |
| `/products/cip-systems` | CIP (Clean-in-Place) Systems |
| `/products/packaging-machinery` | Packaging Machinery |
| `/products/fabrication-pipelines` | Fabrication & Pipeline Work |
| `/products/dairy-fittings` | SS304 / SS316 Dairy Fittings |
| `/products/automation-electrical` | Automation & Electrical Systems |
| `/projects` | Projects & installations gallery |
| `/contact` | Contact + enquiry form |
| `/robots.txt`, `/sitemap.xml`, `/manifest.webmanifest` | generated at build time |

> `automation-electrical` was added beyond the original seven category routes:
> the homepage grid specifies eight categories, each with a "View Details" link,
> and the brochure has an "Automation & Electrical Systems" section. Deleting its
> entry from `productCategories` removes the route, the nav item, the card and
> the sitemap entry in one edit.

---

## Editing contact details

**Everything is in one file: [`src/config/site.ts`](src/config/site.ts).**
No contact detail is duplicated anywhere else in the codebase.

```ts
export const contact = {
  personName: "Mr. Rakesh Khatarkar",
  phoneDisplay: "+91 96375 24230",   // shown on screen
  phoneE164: "+919637524230",        // tel: links + structured data
  whatsappNumber: "919637524230",    // wa.me links
  email: "rakesh.yojitenterprises@gmail.com",
  address: { /* ... */ },
  googleMapsUrl: "...",
};
```

Changing a value here updates the header, footer, contact page, mobile action
bar, every WhatsApp deep link, and the Organization / LocalBusiness structured
data at once.

**When changing the phone number, update all three fields** (`phoneDisplay`,
`phoneE164`, `whatsappNumber`) — they are the same number in three formats.

### Google Maps link

The current URL is a **keyword search for the printed address**, not a verified
place listing. Replace it with the company's own Google Business Profile share
link once that exists.

### Social media links

`socialLinks` is intentionally **empty** — no real profile URLs were supplied. No
fake links are published anywhere. To add them: fill in the URLs and set
`featureFlags.showSocialLinks` to `true`.

---

## How the contact form works (no backend)

`src/components/contact/ContactForm.tsx` is entirely client-side:

1. Validates every field in the browser.
2. Builds a clean, human-readable message.
3. Opens WhatsApp via `https://wa.me/919637524230?text=…` with the message
   pre-filled, so the visitor reviews it before sending.
4. Offers a `mailto:` fallback via the "Send via Email" button.

All dynamic values pass through `encodeURIComponent`. **Nothing a visitor types
is stored, posted to this site, or sent to any analytics service** — the values
only reach the messaging app the visitor chooses to open. There is no analytics
or tracking script anywhere in the project.

---

## Chat assistant and greeting-card maker

Both run entirely in the browser: no AI, no backend, no API key.

* **Chat** — [`src/components/layout/ChatBot.tsx`](src/components/layout/ChatBot.tsx).
  Keyword-matched answers; edit the `TOPICS` array to change wording or add
  topics. Anything it can't answer becomes a prefilled WhatsApp message to
  the proprietor. Launcher is bottom-left (the WhatsApp button owns the
  right). `/#chat` opens it on load, `/#card` opens the card maker.
* **Greeting cards** — [`public/card.html`](public/card.html), also embedded
  in the chat panel (`?embed=1`). The engine in `public/card-kit/card.js` and
  `qr.js` is copied from the shared photo-card-kit (Dhanwantari version);
  Yojit's colours, logo, fonts and wording are in
  [`public/card-kit/presets.js`](public/card-kit/presets.js). The uploaded
  photo never leaves the device.

---

## Deploying

> **Live (Phase 2) since 25 Dec 2026:** <https://www.yojitenterprises.co.in>.
> Domain registered at Hostinger; DNS there points `A @ → 216.198.79.1` and
> `CNAME www → <project>.vercel-dns-017.com`. The bare domain 308-redirects to
> `www`. Vercel env: `NEXT_PUBLIC_SITE_URL=https://www.yojitenterprises.co.in`,
> `NEXT_PUBLIC_BASE_PATH` deleted. Still to do: step 5 below (redirect the old
> portfolio sub-path) and step 6 (Search Console).

Two variables decide where the site lives, so the same codebase serves a
sub-path of an existing domain now and its own root domain later.

| Variable | Phase 1 (sub-path) | Phase 2 (own domain) |
|---|---|---|
| `NEXT_PUBLIC_SITE_URL` | `https://manojrashinkar.com` | `https://www.yojitenterprises.co.in` |
| `NEXT_PUBLIC_BASE_PATH` | `/yojit-enterprises` | *(empty / deleted)* |

`NEXT_PUBLIC_BASE_PATH` feeds Next.js's `basePath`, which prefixes every route,
`next/link` href, `next/image` src and `/_next/*` asset URL. Nothing in the
codebase hard-codes the path.

---

### Phase 1 — serve at `https://manojrashinkar.com/yojit-enterprises`

`manojrashinkar.com` is a Next.js app on Vercel, so this uses Next.js
**Multi-Zones**: a separate Vercel project for this site, and a rewrite in the
portfolio project that proxies the sub-path to it. Both deploy independently.

#### 1. Push this repository to GitHub

Create an **empty** repo at <https://github.com/new> — name it
`yojit-enterprises`, no README, no `.gitignore`, no licence. Then:

```bash
cd d:/projects/yojit-enterprises
git remote add origin https://github.com/manojrashinkar-sys/yojit-enterprises.git
git push -u origin main
```

#### 2. Create the Vercel project for this site

1. <https://vercel.com/new> → **Import** the `yojit-enterprises` repo.
2. Framework preset is auto-detected as **Next.js**. Leave the build settings
   at their defaults.
3. Under **Environment Variables**, add both:

   | Name | Value |
   |---|---|
   | `NEXT_PUBLIC_SITE_URL` | `https://manojrashinkar.com` |
   | `NEXT_PUBLIC_BASE_PATH` | `/yojit-enterprises` |

4. **Deploy**, then note the deployment URL, e.g.
   `https://yojit-enterprises.vercel.app`.

Because `basePath` is set, this project serves its own pages at
**`https://yojit-enterprises.vercel.app/yojit-enterprises`** — the bare root of
that URL returns 404. That is expected and correct.

#### 3. Add the rewrite to the portfolio project

In the **`manojrashinkar.com` repository**, add a `rewrites()` block to
`next.config.ts` (or `next.config.js`). Keep any existing config; just add this
key alongside it:

```ts
const nextConfig = {
  // ...whatever is already here

  async rewrites() {
    const YOJIT = "https://yojit-enterprises.vercel.app";
    return {
      beforeFiles: [
        { source: "/yojit-enterprises", destination: `${YOJIT}/yojit-enterprises` },
        { source: "/yojit-enterprises/:path*", destination: `${YOJIT}/yojit-enterprises/:path*` },
      ],
    };
  },
};
```

Two details matter here, and both were learned the hard way:

**`beforeFiles`, not a plain array.** A plain array is treated as `afterFiles`,
which Next.js evaluates *after* its own filesystem and `/_next/*` asset handling.
The parent app then claims `/yojit-enterprises/_next/static/...` and returns 404
before the rewrite is consulted — pages proxy correctly, but every stylesheet and
script fails, and the site renders as **unstyled HTML**. `beforeFiles` runs ahead
of all filesystem checks. It is safe because both patterns are scoped to the
sub-path prefix and cannot shadow anything in the parent site.

**Both entries are needed.** The first matches the bare sub-path; the second
matches everything beneath it (pages, `/_next/*` assets, images, `sitemap.xml`).

Commit and push the portfolio repo. Vercel redeploys it, and the site is live at
**`https://manojrashinkar.com/yojit-enterprises`**.

> A rewrite is a transparent proxy — the visitor's URL bar keeps showing
> `manojrashinkar.com`. Make sure the portfolio app has no page or route of its
> own at `/yojit-enterprises`; that path currently returns 404, so it is free.

#### 4. Make the sitemap discoverable

`robots.txt` is only honoured at a domain's root, so during phase 1 the
portfolio site's `robots.txt` is the one crawlers read. Add this line to it:

```
Sitemap: https://manojrashinkar.com/yojit-enterprises/sitemap.xml
```

If the portfolio uses `app/robots.ts`, add the URL to its `sitemap` field
instead. Then submit the same URL in Google Search Console.

> The site's own `/yojit-enterprises/robots.txt` is still generated and becomes
> authoritative automatically in phase 2.

---

### Phase 2 — moving to its own domain

1. Buy the domain.
2. Vercel → the **yojit-enterprises** project → **Settings → Domains → Add**.
   Enter the domain; accept Vercel's suggestion to add the `www` variant with a
   redirect, and pick which one is primary.
3. At the registrar, add the records Vercel shows:
   * apex → `A` record to Vercel's IP, **or** point the nameservers at Vercel
   * `www` → `CNAME` to `cname.vercel-dns.com`
   HTTPS certificates are issued automatically once DNS resolves.
4. Update the environment variables and **redeploy**:

   ```
   NEXT_PUBLIC_SITE_URL=https://www.yojitenterprises.co.in
   NEXT_PUBLIC_BASE_PATH=          ← empty, or delete the variable
   ```

   Every route, canonical URL, sitemap entry and asset path drops the sub-path.
5. In the portfolio repo, **replace the rewrite with a permanent redirect**, so
   any link or search result pointing at the old sub-path follows through to the
   new domain instead of breaking:

   ```ts
   async redirects() {
     return [
       {
         source: "/yojit-enterprises/:path*",
         destination: "https://www.yojitenterprises.co.in/:path*",
         permanent: true,
       },
     ];
   }
   ```
6. Resubmit the sitemap at its new address in Google Search Console, and remove
   the `Sitemap:` line added to the portfolio's `robots.txt`.

Keeping the redirect in place indefinitely costs nothing and preserves whatever
search visibility the sub-path accumulated.

---

### Alternative: no second Vercel project

If you would rather not add a rewrite to the portfolio app, this site can be
exported as plain static files and dropped into the portfolio's `public/` folder:

```ts
// next.config.ts — add these two settings
output: "export",
images: { unoptimized: true },
```

Then `npm run build` writes to `out/`; copy its contents into the portfolio repo
at `public/yojit-enterprises/`.

The trade-off is real: you lose Vercel's on-the-fly image optimisation (all
imagery here is already pre-optimised WebP, so the impact is small), the
portfolio repo grows by ~2 MB, and every content change needs the portfolio
redeployed. The rewrite approach above is cleaner — prefer it unless you cannot
edit the portfolio's config.

---

## Images

### Regenerating from the brochure

Every image asset was extracted from `_source/Yojit Enterprises.pdf` by two
committed, re-runnable scripts:

```bash
pip install pymupdf pillow
python _source/build_assets.py   # all website imagery -> public/images/
python _source/build_icons.py    # favicon.ico, icon.png, apple-icon.png
```

Each asset in `build_assets.py` is mapped to its source PDF page and image
reference, so any photograph's provenance is traceable.

### Replacing an image with a client-supplied original

1. Save the new file as **WebP** into the matching folder under
   `public/images/`, keeping the existing filename.
2. Update the `width` and `height` in the relevant `src/data/*.ts` entry to the
   new file's real pixel dimensions — these prevent layout shift, so they must
   be correct.
3. Update the `alt` text if the subject changed.

Every image is referenced through `next/image` with explicit dimensions and a
`sizes` hint. AVIF and WebP are served automatically; only the hero photograph
and the logo are preloaded, everything below the fold is lazy-loaded.

### Images to request from the client

The brochure had no usable photograph for these. Nothing is faked and no stock
imagery is used — the pages simply reuse the closest genuine photograph, or omit
the visual.

| Needed | Currently used | Priority |
|---|---|---|
| Factory exterior / 8,000 sq. ft. facility | *(no image — About page uses a pipe-spool photo)* | High |
| Milk chiller, homogeniser, cream separator | Pasteurisation plant photo | Medium |
| Ice cream plant equipment | *(text only)* | Medium |
| Butter & cheese packaging machines | Generic packaging machine photo | Medium |
| Curd / ghee / powder packaging lines | Generic packaging machine photo | Medium |
| Road milk tanker | Silo photo | Low |
| Balance tanks, process vessels | Silo photo | Low |
| Team / workshop-in-progress photos | *(none)* | Low |

### ⚠️ Photographs showing another company's branding

Two brochure photographs carry a **"SHREE GLOBAL"** nameplate on the control
panel — they appear to be third-party or supplier images rather than Yojit
Enterprises' own work:

* `products/milk-pasteurization-skid.webp` (brochure p.4)
* `products/cip-system.webp` (brochure p.7) — currently the **only** CIP photograph

Replace both with the company's own installation photographs before launch, or
confirm the company has the right to use them.

### ⚠️ Low-resolution assets

The 15 dairy-fitting photographs are roughly 130–210px in the brochure. They
are sharp at thumbnail size but soft when opened in the lightbox on a
high-DPI screen. They are **not upscaled** — request higher-resolution originals
for a crisper gallery.

Two customer logos (`mauli-milk`, `id-fresh`) were placed in the brochure as
screenshots of transparent artwork, complete with a grey/white "transparency
checkerboard". `build_assets.py` flattens that artefact to white, but proper
vector or high-resolution originals would be better.

---

## SEO

* Unique title, meta description, canonical URL, Open Graph and Twitter card on
  every route, all built through `pageMetadata()` in `src/lib/seo.ts`.
* Structured data: **Organization**, **LocalBusiness** (site-wide),
  **WebSite** (home), **Service** (each product page), **BreadcrumbList**
  (every interior page).
* **No Review or AggregateRating schema** is emitted anywhere — the company has
  no genuine review data, and inventing it would be both a policy breach and
  dishonest.
* `LocalBusiness` deliberately **omits `openingHours`**, because the hours on the
  contact page are an unconfirmed placeholder. Publishing them would put
  unverified information into search results. Add them once confirmed.
* `sitemap.xml` and `robots.txt` are generated at build time from the same
  `productCategories` array that drives the navigation, so they cannot drift.

Target terms are set per page: *dairy equipment manufacturer in Nashik*, *milk
pasteurisation plant manufacturer*, *paneer processing plant manufacturer*, *CIP
system manufacturer*, *milk storage silo manufacturer*, *SS dairy pipeline
fabrication*, *dairy packaging machinery*, *turnkey dairy plant solutions*,
*SS304 dairy fittings supplier*.

---

## Accessibility

Verified in a real browser across all routes:

* Semantic landmarks; exactly **one `<h1>` per page**, no skipped heading levels.
* Skip-to-content link; visible focus ring on every interactive element.
* Keyboard-accessible dropdown, mobile menu and lightbox. The mobile menu and
  lightbox trap focus, close on `Escape`, restore focus to their trigger, use
  `inert` when closed, and lock background scrolling.
* Lightbox supports arrow-key navigation and is labelled with its position and
  caption.
* Form fields have real `<label>`s; invalid fields carry `aria-invalid` plus
  `aria-describedby` pointing at their own error message; the error summary is a
  live region; focus moves to the first invalid field on a failed submit.
* Every image has meaningful `alt` text; decorative elements are
  `aria-hidden`.
* All body text is **12px or larger**; interactive targets are at least 40–44px.
* Full `prefers-reduced-motion` support — animations are disabled, not just
  shortened, and content never renders invisible for those users.

---

## Design

Palette sampled directly from the supplied logo:

| Token | Value | Use |
|---|---|---|
| `navy-900` | `#012245` | headings, dark sections |
| `navy-700` / `royal-700` | `#013871` | primary buttons, links, active states |
| `steel-*` | `#f6f8fa` → `#23282f` | metallic silver/grey neutrals, borders |
| `accent-500` | `#17a9cc` | small cyan accents only |
| `brand-yellow` | `#f2c230` | brochure yellow — one use, the "to be confirmed" badge |

Headings **Manrope**, body **Inter**, both self-hosted by `next/font` (no
runtime request to Google, no render-blocking stylesheet).

Motion is one subtle rise-and-fade on section entry, plus a three-times-only
pulse on the desktop WhatsApp button. Capability figures are **not** count-up
animated — they are facts from the brochure, not effects. No autoplay media
anywhere.

Verified with no horizontal scrolling at 320, 360, 375, 390, 430, 768, 1024,
1280, 1440 and 1920px. Specification tables render as stacked cards below `sm`
and as two-column tables above it.

---

## Content policy applied

* Every figure, capacity, material grade and feature comes from the supplied
  brochure. **No invented statistics, certifications, testimonials, awards,
  project counts, addresses or specifications.**
* Project gallery labels are **neutral** — no client names, locations,
  capacities or dates, because the brochure attributes none. To add verified
  details later, fill in the optional `client` / `location` / `capacity` /
  `year` / `scope` fields on an entry in `src/data/projects.ts`; each renders
  only when present.
* No superlatives ("best", "number one", "worldwide leader"), no guaranteed
  savings, output or regulatory compliance. The brochure's *"Ensures compliance
  with FSSAI & international hygiene standards"* is not repeated as a
  guarantee — the CIP page describes what the system is engineered to support.
* The turnkey workflow is labelled explicitly as the company's own working
  process, not a certification or audited quality standard.
* Spelling normalised throughout: *pasteurisation*, *SS304 / SS316*,
  *after-sales support*, *Clean-in-Place*, *stainless steel*, and a space before
  capacity units (`500 LPH`, `100 KL`, `10 KLPD`). Meaning preserved.
* The brochure's *"Strong presence in Indian dairy industry"* is rendered as
  *"Strong dairy-industry experience"* — a statement about the company's own
  experience rather than an unmeasurable market-position claim.
* No placeholder lorem ipsum, no broken links, no missing images.

---

## Notes for future maintenance

**Adding a product category**

1. Add an entry to `productCategories` in `src/config/site.ts`.
2. Add the matching `ProductCategory` object to `src/data/products.ts`.

The route, navigation dropdown, footer link, homepage card, sitemap entry and
detail page all follow automatically — the detail page is one shared template.

**Removing a customer logo** — delete its entry from `src/data/customers.ts`.
The grid reflows; nothing else needs touching.

**Changing the footer disclaimer** — `footerDisclaimer` in `src/config/site.ts`.

**The `_source/` folder** holds the brochure and the extraction scripts. It is
not part of the deployed bundle. Keep it: it is the audit trail for where every
figure and photograph on the site came from.
