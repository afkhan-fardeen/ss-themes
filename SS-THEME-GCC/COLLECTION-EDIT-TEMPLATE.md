# "Collection edit" Template: Concept, UI and UX

A collection landing page for small, curated collections (4 to 6 products). It replaces the usual filter-and-grid collection page. Use it to rebuild the same page in another Shopify theme.

Built in this theme as:
- `templates/collection.edit.json` (the template: spotlight section, then FAQ section)
- `sections/ss-collection-spotlight.liquid` (the main section, CSS and JS inline)
- `sections/ss-collection-faq.liquid` (accordion FAQ at the bottom, from `collection.metafields.custom.collection_faqs`)

---

## 1. Concept

A normal collection page asks the shopper to browse. A short collection (a capsule, an "edit", a drop) does not need browsing, filters or sorting. It needs to be shown like a story.

So the page is a vertical sequence of feature rows, one per product, each big enough to sell on its own:

1. A calm intro: small label, a large Light headline, a short description.
2. One row per product: big photography on one side, the decision tools on the other (name, price, blurb, colours, Add to bag).
3. A quiet closing note with one link.
4. FAQ accordion.

Goals: fewer clicks to buy (colour pick and Add to bag happen on the page), strong photography, and a premium editorial feel. No sidebar, no filters, no sort, no pagination, no product grid.

Not for large collections. Beyond about 8 products the page gets very long. Keep the normal grid template for those.

---

## 2. Page structure (top to bottom)

### 2.1 Intro band
- Full-bleed band (edge to edge, ignore the theme's content width) on Sand background.
- Two columns on desktop, bottom-aligned: left = small label above a huge headline (the collection title); right = the collection description, max about 460px wide.
- Small label: uppercase 10px. Defaults to the piece count ("5 pieces"); can be overridden with custom text.
- Headline: `clamp(34px, 5vw, 72px)`, weight 300 (Light), line-height 1.02, tracking -0.04em, no uppercase.
- Description: 14px, line-height 1.6.
- Mobile: single column, label, headline, description stacked.

### 2.2 Product rows (one per product)
Each row is a two-column grid with a 1px hairline on top (`rgba(196,189,180,.6)`), no gaps between rows.

Desktop (990px and up):
- Column ratio 1.25 : 1 (media : info).
- **Media column:** two photos side by side, ratio 3 : 2. The main photo (the selected colour's image) is larger; the second photo (next image) is smaller and aligned to the bottom, which gives a staggered editorial look. If the product only has one image, it fills the whole media column.
- **Info column:** vertically centred, left aligned, generous padding `clamp(28px, 5vw, 80px)`.
- **Alternate sides:** odd rows have photos left, even rows photos right (a setting, on by default). This creates a zig-zag rhythm down the page.

Tablet (below 990px): the row stacks, photos above, info below.

Mobile (below 750px):
- The two photos become a horizontal swipe strip with scroll snap. One big photo at 86% width, with the next one peeking in at the edge to show it can be swiped. A single photo takes the full width.
- Info below with padding 24px 16px 36px; Add to bag becomes full width.

Photo rules:
- **Never crop.** Each image frame uses the image's own aspect ratio (set inline from the image) and `object-fit: contain`. Mixed ratios just work.
- Background behind images is the Driftwood placeholder colour while loading.
- First product loads eagerly, the rest lazy.
- A "Sale" badge (Charcoal block, Sand text, 10px uppercase) sits top-left on the main photo when the product is discounted.

### 2.3 Info column content (in order)
1. **Index number:** "01", "02" ... 12px, 50% opacity, decorative.
2. **Product name:** `clamp(24px, 2.6vw, 38px)`, weight 300, tracking -0.04em, links to the product page.
3. **Price:** 16px. "From" prefix (12px, 70% opacity) if variants have different prices. Compare-at price struck through at 55% opacity.
4. **Short description (optional setting):** 14px, line-height 1.6, 80% opacity, max 420px. Uses the product's `custom.short_description` metafield (rich text converted to plain text), falling back to the product description truncated at 150 characters.
5. **Colour swatches** (only if the product has more than one colour):
   - 24px circles with a faint 1px border. Selected state has a ring.
   - Swatch fill order: image file named after the colour handle (`emerald-green.png`), then the native swatch image, then the native swatch colour, then the CSS colour from the last word of the name.
   - The colour name shows next to the dots (13px, 75% opacity).
6. **Actions:**
   - **Add to bag:** Charcoal fill, Sand text, 52px high, sharp corners, 14px. Opens the theme's quick-add sheet for size selection, preselected to the chosen colour. If sold out, shows a disabled outlined "Sold out".
   - **View details:** small uppercase 10px link with a 0.5px underline.

### 2.4 Closing note
Optional. Border-top hairline, then a 14px paragraph (max 520px) and an uppercase underlined link. Used for a line such as "Looking for more? Shop the full range" and a link to the main collection.

### 2.5 FAQ
An accordion using the collection's FAQ metafield: hairline rules, 14px question with a plus/minus icon, 13px answer, 0.3s open animation.

---

## 3. Interaction (UX)

- **Colour swatch tap:** swaps the main photo to that colour's image (a quick opacity crossfade, about 0.25s), updates the colour name, updates the product links (name, photo, View details) to the variant URL with that colour, and sets the Add to bag colour. The photo frame's aspect ratio updates to the new image, so nothing is cropped.
- **Add to bag:** does not leave the page. It opens the quick-add sheet for the product, where the shopper picks size and confirms. This keeps shoppers on the story page.
- **Swipe (mobile):** the photo pair is a snap scroller.
- **Links:** every product name and photo goes to the product page, keeping the collection context (`product.url | within: collection`).
- No JavaScript is needed to read the page; swatches and quick-add are enhancements.

---

## 4. Typography and colour

Font: Acumin Pro (Arabic: Tajawal). Everything Regular (400) except headlines at Light (300).

| Element | Size | Weight | Tracking |
|---|---|---|---|
| Intro headline | clamp(34px, 5vw, 72px) | 300 | -0.04em |
| Product name | clamp(24px, 2.6vw, 38px) | 300 | -0.04em |
| Price | 16px | 400 | -0.02em |
| Body / blurb / description | 14px | 400 | -0.02em |
| Colour name, notes | 13px | 400 | -0.02em |
| Index number, "From" | 12px | 400 | 0 |
| Labels, links, badge | 10px, uppercase | 400 | 0 |

Colours: Sand `#F2F0EB` background (white optional), Granite `#2B2B2B` text, Charcoal `#11110F` buttons and badge, Driftwood `#C4BDB4` hairlines and image placeholder. Sharp corners everywhere except the round swatch dots. No shadows, no gradients.

Page padding: `clamp(24px, 5vw, 60px)`.

---

## 5. Settings (theme editor)

- Small label (empty = piece count)
- Products to show (2 to 8, default 6)
- Alternate the photo side on desktop (default on)
- Show a short description (default on)
- Background: Sand or White
- Closing text, link text, link URL

Heading and description come from the collection itself (title and description), so nothing to type twice.

---

## 6. Data needed

| Data | Where | Notes |
|---|---|---|
| Collection title and description | Collection | Intro headline and text |
| Product images | Product | First two images; variant featured images used for colours |
| Colour option | Product option named Color, Colour or اللون | Swatches only appear when there is more than one value |
| Swatch images | Files named by colour handle (`black.png`) | Optional; falls back to the swatch or CSS colour |
| `custom.short_description` | Product metafield, rich text | Optional blurb |
| `custom.collection_faqs` | Collection metafield | FAQ accordion |

---

## 7. Arabic / RTL

- Use logical CSS (`inset-inline-start`, `margin-inline-start`) so the grid and badge mirror.
- Set `letter-spacing: 0` for Arabic and use Tajawal.
- The alternate-side order still works because it uses grid order, not left/right.
- Flip any directional arrows.

---

## 8. Rebuilding it in another theme

1. Create a collection template (JSON) containing one custom section for the product rows and one for the FAQ.
2. In the section, loop `collection.products` up to the limit, and render each row as a `<article>` grid as described above.
3. Use the new theme's existing quick-add or product-form logic for Add to bag (open its quick-add modal or add the selected variant directly).
4. Replace the theme's own colour-swatch logic with the variant image mapping: one swatch per colour value, linked to the first variant of that colour, with `data-image` set to the variant's featured image.
5. Keep photos uncropped: set the aspect ratio from `image.aspect_ratio` and use `object-fit: contain`.
6. Add a full-bleed wrapper if the theme constrains section width, and remove the section's default padding.
7. Check with 4, 5 and 6 products, with and without sale prices, with one-image products, and with long titles.
8. Test mobile swipe, Arabic, and sold-out products.

---

## 9. Why it converts (design reasoning)

- Big uncropped photography gives the shopper confidence before reading anything.
- Colour choice and Add to bag sit next to the photo, so there is no extra trip to the product page.
- Quick-add keeps shoppers in the flow, so they can add several pieces from one page.
- One product per screen section reduces choice overload and makes a capsule feel like a curated edit.
- The alternating layout adds rhythm and keeps scrolling interesting without extra effects.
