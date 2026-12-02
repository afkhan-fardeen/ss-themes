# SEO theme changes (18 Nov 2026)

Paste these files into the matching live theme (test on an unpublished copy first and view the page source).

## SS-THEME-UK (seissense.com)
| File | Change |
|---|---|
| `snippets/hreflang-cross-store.liquid` | NEW. Cross-store hreflang for the homepage and the pages that exist on both stores. |
| `layout/theme.liquid` | Renders the new snippet after the canonical tag. Adds a visually hidden homepage H1. |
| `sections/ZW-hero-banner.liquid` | On the homepage the banner heading becomes an H2 (looks the same; elsewhere still H1). |
| `snippets/meta-tags.liquid` | `og:image` is https only; SVG images are skipped. |
| `sections/header.liquid` | Organization schema: no empty `sameAs` entries, adds `@id`, uses the site root as `url`, lists gcc.seissense.com in `sameAs`. |
| `snippets/preload-assets.liquid` | Removed the two preloads for an old hero image that is no longer on the page. |
| `sections/ss-hero-slider.liquid` | Preloads the real first slide image, `fetchpriority="high"` on it, alt text fallback. |

## SS-THEME-GCC (gcc.seissense.com)
| File | Change |
|---|---|
| `snippets/hreflang-cross-store.liquid` | NEW. Same as the UK file (only the `this_store` line differs). |
| `snippets/seo-organization.liquid` | NEW. Organization on every page, WebSite + SearchAction on the homepage. |
| `layout/theme.liquid` | Renders both new snippets. |
| `snippets/social-meta-tags.liquid` | `og:image` is https only; SVG images are skipped. |
| `snippets/header-logo-block.liquid` | Descriptive hidden homepage H1 (English and Arabic). Please have a native speaker check the Arabic. |

## Not done in the theme (needs other action)
- GCC's duplicate Product schema comes from the Judge.me app: turn off its own Product markup in Judge.me settings.
- UK product ratings in schema also come from Judge.me.
- GCC social sharing image: set a JPG/PNG in Theme settings (the current one is an SVG logo).
- GCC `social_facebook_link` setting has `&locale=he_IL#` on the end; the new snippet strips it, but clean the setting too.
- Page titles, meta descriptions, alt text and content rewrites are done in the Shopify admin.
- GCC robots.txt already blocks sort and double-filter URLs, so nothing to change there.

## After pasting
1. View source on the homepage, one product, one collection and one shared page of each store and confirm the `hreflang` links, the single `<h1>` and the JSON-LD.
2. Keep the shared-handle lists in the two `hreflang-cross-store.liquid` files identical.
3. GCC's own `en`, `ar` and `x-default` hreflang tags come from Shopify inside `content_for_header`. Update (19 Nov 2026): `SS-THEME-GCC/layout/theme.liquid` now removes those three tags and `snippets/hreflang-cross-store.liquid` (GCC copy) prints them instead, with `x-default` = the main store on pages that exist on both stores. Re-paste BOTH GCC files. Shopify's theme checker flags this as an error ("Do not rely on the content of content_for_header"). It works on a normal store theme, but if Shopify changes the tag format the removal just stops matching and the old duplicates return.
4. To undo: in `layout/theme.liquid` replace the block that builds `cfh_clean` with the original `{{ content_for_header }}`.
