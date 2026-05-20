# Requirements

## F-01 Home / Hero

- Shows video (YouTube embed or local file) at full-screen or hero width
- Elementales text visible without scrolling on desktop
- Visible CTA to /store

## F-02 Store — catalogue

- Product grid: image, name, price, availability
- "Out of stock" status visually differentiated

## F-03 Product page

- Gallery: main photo + thumbnails (one can be a video)
- Side panel with name, price, description
- Fixed legal disclaimer text sourced from Sanity
- "Enquire" button → WhatsApp link with pre-built message
- No cart button, contact only

## F-04 CMS (Sanity)

- Schema: Product { name, slug, price, availability,
  images[], video?, description }
- The craftsman can publish/archive products without code

## F-05 SEO & Performance

- Images optimised with next/image
- Meta title/description per product from Sanity
- Core Web Vitals green on Vercel
