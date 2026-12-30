# Authorised Distributor Catalogue — Sync / Update Guide

Catalogue: **Microtek** grid-tied inverters, **Novasys** + **Avaada** panels,
GI structure. Catalogue, product detail and enquiry all stay on
autosyssunergy.com — the user is **never redirected to a brand website**.
Brand/official links appear only as a small source credit under the image.
Main CTA is always the Autosys enquiry (WhatsApp **8818880540**, prefilled
with the product, or the enquiry form prefilled via `/contact?product=...`).
Every product is **price on request**; rate & stock are confirmed on enquiry.

## How it works (simple tareeka)

1. **Sanity is the source of truth** (project `qepvii24`, dataset
   `production`, document type `Product`). Published, active Sanity products
   automatically replace the built-in list on `/products` and
   `/products/<slug>` — no code change, no redeploy needed for content edits.
2. **Static fallback**: if Sanity has no published products (or is
   unreachable), the verified catalogue in `src/data/products/`
   (`solarPanels.ts`, `inverters.ts`, `giStructure.ts`, shared rules in
   `shared.ts`) is shown, so the page never renders empty.
   Logic: `src/lib/sanityCatalog.ts` (`getProductsWithFallback`).

## Update / add a product in Sanity Studio (`/studio`)

1. Open Studio → **Product** → create/edit. Fill: Name (brand + model +
   capacity), Slug (Generate once, never change later), **Brand**
   (`Microtek` / `Novasys` / `Avaada` / `GI Structure` — exact spelling, the
   brand filter chips are built from this), Category, Description,
   Specs (label/value rows — only manufacturer-published specs).
2. **Image**: upload the official brand product photo (from the brand's
   authorised-distributor media kit/material). It displays on our site.
   Fill **Image Source Credit**, e.g. `Image: Microtek (official)` — shown
   small under the image. No photo yet? Leave empty; a labelled demo image
   shows instead. Never use random/scraped images.
3. **Official Source / Datasheet Link**: paste the brand's official
   datasheet/listing URL. It renders only as a small
   "Source: <Brand> official datasheet/listing" credit — not a CTA.
4. **Price Mode**: keep `Price on request` (default). Only switch to
   `Show price` if a published rate is explicitly confirmed.
5. **Order**: smaller number = earlier in the catalogue. **Active** OFF
   hides a product without deleting it.
6. **Publish**. Check `/products` (brand chips + category tabs) and the
   product detail page; test the WhatsApp button — it must open
   8818880540 with the product name prefilled.

## Sync checklist when a brand updates its range

- Verify the new model/spec on the brand's official listing/datasheet first;
  never copy specs from dealer/marketplace sites.
- Add/edit the Sanity product (above), upload the official image + credit,
  update the source link, publish.
- If the change must also survive a Sanity outage, mirror it in
  `src/data/products/` (same model/spec/source rules) and commit.
- Remove discontinued models by switching **Active** OFF in Sanity (and
  deleting from the static files in the same commit, if mirrored).

## Rules that must not break

- No price, stock, rating, review or certification claims beyond the
  official source. Warranty only as the manufacturer states it.
- No outbound brand CTA anywhere; enquiry always to Autosys.
- Demo images stay labelled until the official photo is uploaded.
