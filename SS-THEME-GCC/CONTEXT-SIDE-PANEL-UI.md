# Context: Side Panel (Drawer) UI, Typography and Guidelines

Use this file when building or editing any slide-in side panel in the Seissense theme: cart drawer, search drawer, size guide drawer, menu drawer, market selector. It extends `DESIGN.md`. If the two disagree, `DESIGN.md` wins for colour and tone; this file wins for panel sizes.

Source of truth in the code: `snippets/cart-drawer.liquid` (reference), `snippets/ss-search-drawer.liquid`, `snippets/size-chart-drawer.liquid`, `snippets/drawer-menu.liquid`.

---

## 1. Principles

- Calm and quiet. Hairlines, not heavy borders. No gradients. No decorative shadows.
- Sharp corners (`border-radius: 0`).
- The cart drawer is the reference. New panels copy its type scale and spacing.
- Content first: the panel should feel like an extension of the page, not a popup.

## 2. Panel shell

| Property | Value |
|---|---|
| Side | Right in English, left in Arabic (use logical properties, `inset-inline-end`) |
| Width (desktop) | about 30% of the viewport, `min-width: 360px`, `max-width: 480px` |
| Width (mobile) | 100% |
| Background | Sand `#F2F0EB` (white `#fff` allowed for data tables) |
| Text | Granite `#2B2B2B` |
| Header padding | `16px 20px 8px` |
| Body padding | `8px 20px 32px` |
| Dividers | `1px solid rgba(196,189,180,.6)` (Driftwood) |
| Overlay | Charcoal at low opacity, click to close |
| Close button | 40 to 44px tap target, thin line icon, aligned to the end edge |

## 3. Typography scale

Font: `var(--ss-font, 'Acumin Pro')`, then `'Acumin-RPro', 'Helvetica Neue', Arial, sans-serif`. Arabic: Tajawal.

| Role | Size | Weight | Tracking | Notes |
|---|---|---|---|---|
| Panel title | 22 to 26px (cart 24px, search 26px, size guide 20px) | **300 Light** | `var(--letter-spacing-xxs)` = -0.04em | No uppercase, line-height about 1.1 |
| Large result / group heading | 22px | 300 | -0.04em | |
| Search input | 16px | 400 | -0.02em | 16px minimum stops iOS zoom on focus |
| Section sub-heading | 15px | 400 | -0.02em | |
| Body, list items, buttons | 14px | 400 | -0.02em | line-height 1.3 to 1.55 |
| Notes, helper text, answers | 13px | 400 | -0.02em | line-height 1.6 for paragraphs |
| Table header | 12px | 400 | -0.02em | |
| Table figures | 14px | 300 | -0.02em | |
| Small label / link | 10px | 400 | 0 | uppercase, underlined link uses a 0.5px Charcoal border |

Rules
- Light (300) is for titles and large headings only. Everything else is Regular (400). Avoid bold.
- Use the CSS variables, not literal values: `--letter-spacing-xs` (-0.02em) and `--letter-spacing-xxs` (-0.04em).
- Muted text: `rgba(43,43,43,.7)`. Do not use Willow for small text.
- Arabic: `letter-spacing: 0 !important` on everything inside the panel.

## 4. Controls inside panels

- Minimum tap height 40px (44px for the primary close and search buttons).
- Primary button: Charcoal `#11110F` fill, Sand text, 14px, sharp corners, full width at the bottom of the panel.
- Secondary action: underlined text link, 13px.
- Quantity steppers and inputs: no borders except a hairline; font 14px.
- Inputs: the theme styles inputs globally, so panel inputs need `!important` overrides for border, padding, radius and font-size.
- Focus ring: `outline: 1px solid var(--ss-charcoal); outline-offset: 3px`.
- Product thumbnails in lists: about 68px wide, natural ratio, never cropped.

## 5. Motion

- Slide-in 0.3s ease. Content fades in; no bounce.
- Wrap in `@media (prefers-reduced-motion: reduce)` and remove transitions.
- Lock page scroll behind an open panel; the panel body scrolls on its own.

## 6. RTL (Arabic)

- Panel enters from the left. Use `inset-inline-*`, `margin-inline-*`, `padding-inline-*`, `text-align: start`.
- Flip directional icons (arrows, chevrons).
- Set tracking to 0 and use Tajawal.
- Place the close button at the start edge opposite the panel's entry side, mirroring the English layout.

## 7. Copy

- Short, warm, no exclamation marks. Examples: "Your bag", "Search", "Size guide", "Add to bag".
- All strings through `snippets/ss-t.liquid` with keys under `ss.*` in `locales/en.default.json` and `locales/ar.json`.

## 8. Checklist for a new panel

1. Title 24px Light, tracking -0.04em.
2. Body 14px, notes 13px, tracking -0.02em.
3. 20px side padding, hairline dividers only.
4. Sharp corners, Sand background, Granite text.
5. 40px minimum tap targets; 16px inputs.
6. RTL checked in `/ar`; reduced motion respected.
7. Tested at 375px and 1440px wide.
