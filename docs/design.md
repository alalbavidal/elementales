# Architecture & Design

## File Structure Plan

docs/
└── logs/
    └── T-XX.md             # Implementation log per task (auto-generated)

app/
├── studio/
│ └── [[...tool]]/
│   └── page.tsx          # Embedded Sanity Studio at /studio
├── (site)/
│ ├── layout.tsx # Site layout — wraps all (site) routes with Navbar + Footer
│ ├── page.tsx # Home — F-01
│ ├── store/
│ │ ├── page.tsx # Catalog — F-02
│ │ └── loading.tsx # Skeleton loading state for /store
│ └── store/[slug]/
│ └── page.tsx # Product — F-03
├── components/
│ ├── HeroVideo.tsx # Boundary: video/text hero only
│ ├── Navbar.tsx # Boundary: site header — logo + nav links
│ ├── Footer.tsx # Boundary: contact info + social links
│ ├── ProductGrid.tsx # Boundary: grid only, no fetching
│ ├── ProductCard.tsx # Boundary: single card, no business logic
│ ├── ProductGallery.tsx # Boundary: photo/video gallery
│ └── ContactButton.tsx # Boundary: builds WhatsApp link, nothing else
├── lib/
│ ├── sanity.client.ts # Boundary: Sanity client only
│ ├── sanity.queries.ts # Boundary: GROQ queries only
│ └── sanity.image.ts # Boundary: @sanity/image-url builder only
└── sanity/
└── schemas/
└── product.ts # Boundary: product schema

## Key decisions

- App Router with SSG for /store and /store/[slug] (revalidate: 60s)
- Images: next/image + Sanity CDN
- Product video: YouTube embed or <video> tag if local file
- Contact: href="https://wa.me/..." with pre-encoded message

## Data model (Sanity)

Document type: `product`

| Field       | Type    | Notes                              |
| ----------- | ------- | ---------------------------------- |
| name        | string  | Product name                       |
| slug        | slug    | URL identifier, source: name       |
| price       | number  | Price in EUR                       |
| available   | boolean | Stock availability                 |
| description | text    | Product description                |
| images      | image[] | Gallery photos (first = hero)      |
| video       | url     | Optional — YouTube URL or file ref |

## Visual Design

Two palettes are defined. **Version A is active for v1.** Version B is documented for a future dark-mode variant — same layout, same components, only CSS tokens change.

### Version A — "Taller" (active)

Warm, light background. Craftsmanship-forward. Pieces stand out against a neutral surface.

| Token | Value | Usage |
|---|---|---|
| `--color-bg` | `#f5f0eb` | Page background |
| `--color-surface` | `#ffffff` | Cards, panels |
| `--color-text` | `#1a1714` | Body text |
| `--color-accent` | `#8b3a1e` | CTA buttons, badges, links |
| `--color-muted` | `#9e9087` | Secondary text, captions |

Typography: **Playfair Display** (headings) + **Inter** (body/UI)

### Version B — "Bestiario" (future)

Dark, immersive background. Collector mood.

| Token | Value | Usage |
|---|---|---|
| `--color-bg` | `#0f0e0d` | Page background |
| `--color-surface` | `#1c1a18` | Cards, panels |
| `--color-text` | `#e8e0d5` | Body text |
| `--color-accent` | `#c8922a` | CTA buttons, badges, links |
| `--color-muted` | `#6b6560` | Secondary text, captions |

Typography: **Cormorant Garamond** (headings) + **Inter** (body/UI)

### Component states (both versions)

- **ProductCard hover**: subtle shadow lift (`box-shadow` + `translateY(-2px)`)
- **Out of stock badge**: accent color background, reduced image opacity (`opacity-60`)
- **ContactButton**: accent fill → darken 10% on hover, no disabled state
- **HeroVideo**: dark overlay (`bg-black/50`) ensures text contrast on any video frame

## Out of scope (v1)

- Payment gateway
- Shopping cart
- Auth / user accounts
- Order or inquiry tracking → consider PostgreSQL + Prisma + Supabase in v2
