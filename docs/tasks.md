# Tasks

## T-01 Setup ✅

_Boundary:_ scaffolding, config, no UI
_Depends:_ —

- [x] next create + tailwind + typescript
- [x] eslint + prettier configured (script `lint`)
- [x] Sanity project init + schema product.ts
- [x] Environment variables (.env.local), including `NEXT_PUBLIC_WHATSAPP_NUMBER`

## T-02 Sanity schema + test data ✅

_Boundary:_ Sanity Studio only, no Next
_Depends:_ T-01

- [x] Product schema with all F-04 fields (including `slug`, source: `name`)
- [x] 3 test products

## T-03 Home ✅

_Boundary:_ app/(site)/page.tsx + HeroVideo.tsx
_Depends:_ T-01

- [x] Hero layout with YouTube embed or local `<video>`
- [x] Elementales text and CTA visible above the fold on desktop
- [x] CTA to /store

## T-04 Store — catalogue ✅

_Boundary:_ store/page.tsx + ProductGrid + ProductCard
_Depends:_ T-02

- [x] Fetch products from Sanity
- [x] Responsive grid, card with image, name, price, and availability
- [x] "Out of stock" status visually differentiated

## T-05 Product page ✅

_Boundary:_ store/[slug]/page.tsx + ProductGallery + ContactButton
_Depends:_ T-02

- [x] Main gallery + thumbnails (one thumbnail can be a video)
- [x] Side info panel
- [x] Fixed legal disclaimer text
- [x] WhatsApp button with number from env and URL-encoded message per product

## T-06 SEO + deploy

_Boundary:_ metadata, vercel.json, domain
_Depends:_ T-03, T-04, T-05

- [ ] generateMetadata per route, reading `name`/`description` from Sanity for `/store/[slug]`
- [ ] `next/image` used for all images across all views
- [ ] Deploy to Vercel
- [ ] Environment variables in production
- [ ] Lighthouse / Core Web Vitals green on Vercel preview before promoting
