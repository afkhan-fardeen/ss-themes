# Seissense Theme: Design System

Store: https://gcc.seissense.com (seissense-gcc.myshopify.com). Base theme: Impulse, customised.
Languages: English (LTR) and Arabic (RTL, Tajawal). Tagline: *Every Move Matters*.

This file records how the custom theme looks and why, so new sections match the existing ones. When unsure, remove rather than add: calm, neutral, understated, nothing shouts.

---

## 1. Colour

Define as CSS custom properties. Sections declare them locally, for example `--ss-sand`.

| Token | Name | Hex | Use |
|---|---|---|---|
| `--ss-sand` | Sand | `#F2F0EB` | Page and section background (default) |
| `--ss-granite` | Granite | `#2B2B2B` | Text, headings |
| `--ss-willow` | Willow | `#87846D` | Large labels and badges only (about 3.3:1 on Sand) |
| `--ss-driftwood` | Driftwood | `#C4BDB4` | Hairline borders, dividers, image placeholders |
| `--ss-glacier` | Glacier | `#E1E8EC` | Spec and data callouts, with Charcoal text |
| `--ss-charcoal` | Charcoal | `#11110F` | Buttons, active states, dark blocks, focus rings |

Rules
- Default scheme: Granite on Sand. White (`#fff`) is allowed as an alternate section background.
- Secondary colours fill 30% or less of any composition. Colour comes from photography, not background fills.
- Approved pairings: Granite on Sand, Sand on Granite, Sand on Charcoal, Charcoal on Glacier.
- Avoid: Granite on Charcoal, Driftwood on Willow, Willow on Driftwood, Sand on Glacier, Driftwood on Glacier, Glacier on Sand.
- Small text must reach 4.5:1. Use Granite, not Willow, for small copy. Sand on Driftwood is decorative only.
- Muted text uses Granite at 70% (`rgba(43,43,43,.7)`), not Willow.
- Hairlines: `1px solid rgba(196,189,180,.6)` (Driftwood).
- No gradients, no heavy shadows. The only shadow in use is the soft one on the frosted carousel arrows.

## 2. Typography

Font: **Acumin Pro** via `var(--ss-font, 'Acumin Pro')`, then `'Acumin-RPro', 'Helvetica Neue', Arial, sans-serif`.
Arabic: **Tajawal**, switched through `--ss-font` under `html[dir="rtl"]`.

| Role | Size | Weight | Tracking | Notes |
|---|---|---|---|---|
| Section / page heading | `clamp(24px, 3vw, 38px)` (mobile `clamp(22px, 6.5vw, 30px)`) | **300 Light** | `-0.02em` (xs); `-0.04em` (xxs) for large drawer / FAQ titles | line-height 1.1 to 1.2, no uppercase |
| Drawer / FAQ title | 24px | 300 | -0.04em | |
| Body / list item | 14px | 400 | -0.02em | line-height 1.3 to 1.55 |
| Notes, answers | 13px | 400 | -0.02em | |
| Tabs | 13px (14px mobile) | 400 | 0 | `text-transform: capitalize` |
| Small label / link | 10px | 400 | 0 | uppercase, links underlined with a 0.5px Charcoal border |

Theme variables: `--letter-spacing-xs: -0.02em`, `--letter-spacing-xxs: -0.04em`.
Almost everything is Regular (400). Light (300) is for large headlines only. Bold is avoided (for example the selected size is not bold).

**Arabic:** `letter-spacing: 0 !important` on every custom section (`html[dir="rtl"] .x * { letter-spacing: 0 !important }`). Tracking breaks Arabic joins.

## 3. Shape, spacing, layout

- **Sharp corners everywhere.** `border-radius: 0`. Exception: swatch dots are circles.
- Page gutter: `clamp(24px, 5vw, 60px)` on sections; 20px on small drawers; 16px on mobile blocks.
- Full-bleed bands use `width:100vw; margin-inline-start: calc(-50vw + 50%)` and null the wrapper padding with `.shopify-section:has(.x){padding:0!important}`.
- Product and colour carousels are edge to edge with no gaps, so images touch.
- Breakpoints used: `749px` (mobile), `990/991px` (tablet to desktop), `1480px` max content width where capped.
- Logical CSS properties (`inset-inline-start`, `margin-inline-start`, `padding-inline-end`, `text-align: start`) so RTL needs no overrides.
- Controls: 40px minimum height for tabs and buttons; the colour dot swatch is 18px with a 4px invisible tap area.

## 4. Components

**Section header (tabbed collection pattern, reused by Shop by colour)**
Optional 10px uppercase label, then a Light heading row with an optional right-aligned underlined link, then a 14px subheading, then text tabs.
Tabs: inactive at opacity .4; active at opacity 1 with a 1px Charcoal underline. No boxes.

**Carousel**
- Card width = `100vw / visible`. Defaults: 5 desktop, 3 tablet, 1.5 mobile (the next card peeks in).
- The visible count is set as `--x-visible-desktop` inline; media queries set `--x-visible`. Never set the responsive variable inline, because inline beats media queries.
- Scrollbar hidden; arrows are 32px frosted squares (`rgba(255,255,255,.52)` + blur 12px) that show on hover, only on desktop, only when there is more to scroll. They flip in RTL.

**Product card** (`snippets/product-grid-item.liquid`)
- Image at its natural ratio (theme setting `product_grid_image_size: natural`).
- Colour swatch circles sit above the title: up to 5, then `+N`. They use image-file swatches (`images[handle.png]`), then the native swatch image, then the native colour, then the name. Tapping a dot switches the photo and the link to that variant.
- The secondary hover image hides once a colour is picked. The colour count text is hidden.

**Buttons:** Charcoal fill, Sand text, sharp corners.

**Accordions** (PDP, collection FAQ, policy pages)
Hairline Driftwood rules, 14px question, plus/minus icon, 0.3s grid-row open animation (`0fr` to `1fr`), 13px answer. The PDP accordion loads description, features, composition and shipping dynamically.

**Drawers and popups** (cart, search, market selector)
Cart drawer typography is the reference for everything else: 24px Light title, 14px items, 13px notes, -0.02em. No thick borders. Hairlines only.

**Delivery estimate, instalments, size guide**
- Delivery: 3 to 7 business days for GCC countries, with a separate setting for Bahrain (1 to 2 days). Friday and Saturday are not business days.
- Instalments: Tabby (UAE only) and Tamara (UAE and Saudi), each in its own boxed row with the logo before the text. The two logos render at the same size.
- Size guide button sits at the right end of the option row (left in Arabic).

**Shop by colour** (`sections/ss-shop-by-colour.liquid`)
Unlimited colour blocks (image, name, link, audience). The Women/Men tabs only appear when at least one colour is audience-specific. Links are built as:
`/collections/{colour}?filter.v.option.color={Name}&filter.p.product_type={Women|Men}`
Colour filter first, then gender. The gender value follows the selected tab and is kept when the shopper switches tabs.

## 5. Imagery

- Seasonal and energetic colour comes from photography.
- Colour swatches are image files named by handle (for example `emerald-green.png`). Seven were still missing at last count, and those fall back to a CSS colour.
- Tile and product images are shown whole (natural ratio), never cropped, unless a section sets a fixed ratio.

## 6. Voice (for UI copy)

Knowledgeable and warm, never hype. No slang, no exclamation marks, no greenwashing, no guilt. Short labels: "Shop by colour", "View all colours", "Add to bag".
All strings go through `snippets/ss-t.liquid` (translation with fallback), with keys under `ss.*` in `locales/en.default.json` and `locales/ar.json`. Arabic copy written by us needs a native review before launch.

## 7. Accessibility

- Visible focus: `outline: 1px solid var(--ss-charcoal); outline-offset: 3px`.
- Tabs use `role=tablist/tab` with arrow-key navigation (RTL aware); carousels are `role=region` with `tabindex=0`.
- Respect `prefers-reduced-motion`: drop transitions, animations, smooth scroll.
- Contrast: see the Willow note in section 1.

## 8. Rules for new sections

1. Put CSS in `{% stylesheet %}` and JS in `{% javascript %}`, scoped to a class prefix (`ssc`, `ss-tfc`, `ssf`).
2. Fall back on theme variables: `var(--ss-font)`, `--letter-spacing-xs`.
3. Add RTL: logical properties, `letter-spacing: 0`, and flip any directional icons.
4. Schema block names are 25 characters at most. Prefer `range` and `select` settings over free text for spacing.
5. Make every string translatable, with an English fallback.
6. Test in both `/` and `/ar`, on mobile and desktop, before shipping.

## 9. On hold

Colour groups (Core / Limited / Seasonal labelled swatches on cards and the PDP). It needs the group lists and a method: theme-setting name lists or the variant metafield `custom.color_group`.
