# azvya-network

The links every azvya.dev product can share, and a header and footer to print them with: the product list, the footer groups (products, contact, and the legal documents of the product on screen: every product has its own, and azvya.dev, Azvya Erstevan's personal site, has its own privacy policy) and two headless Svelte 5 components, `NetworkHeader` and `NetworkFooter` (a centred floating navbar with dropdown menus and a mobile panel, a multi-column footer with a base row). Since v0.10.0 every product is its own website on its own address with its own design system. The print-poster look (Paper theme, Archivo Black, Archivo and Space Mono, the red balloon) shipped as `brand.css`, `brand/network.css` and the components under `brand/` is Dot Dev Studio's; other products bring their own skin.

| Product | Address | Repo |
| --- | --- | --- |
| Dot Dev Studio | `https://studio.azvya.dev/` (Indonesian), `https://studio.azvya.dev/en` | `azvyae/studio` |
| Saitobench | `https://saitobench.azvya.dev/` (Indonesian), `https://saitobench.azvya.dev/en` | `azvyae/saitobench` |
| Tutoricode | `https://tutoricode.azvya.dev/` (listed as "soon", no link) | — |

## Install

Installed from GitHub, pinned to a tag. Nothing is published to npm.

```sh
bun add github:azvyae/azvya-network#v0.11.0
```

The package ships TypeScript and `.svelte` source; Vite and SvelteKit compile it like your own code (it exports the `svelte` condition, so it is bundled for SSR without config).

## Design system

Dot Dev Studio's look, for the products that choose it. In the app's Tailwind 4 entry:

```css
@import "tailwindcss";
@source "../node_modules/azvya-network/src";
@import "./lib/styles/fonts.css"; /* the app's own @font-face rules and files */
@import "azvya-network/brand.css";
@import "azvya-network/layout.css";
@import "azvya-network/brand/network.css";
```

`@source` lets Tailwind see the utility classes the components use. Fonts stay with each app (self-hosted, preloaded, under the app's own path): Archivo Black 400, Archivo 400/700/800 and Space Mono 400/700, with the families `brand.css` names. Components, imported one by one:

| Component | |
| --- | --- |
| `azvya-network/brand/wordmark.svelte` | The Azvya.dev wordmark, outlined, the balloon as the dot. |
| `brand/button.svelte` | `.az-btn`: primary, `sky`, `ghost`; `size="sm"`. |
| `brand/balloon.svelte`, `brand/balloon-string.svelte` | Balloon dots, red always the biggest, max three per frame. |
| `brand/starburst.svelte`, `brand/tag.svelte` | Seal (max 2 short words) and mono label. |
| `brand/ticker.svelte`, `brand/tracklist.svelte` | Tape band and CD-sleeve tracklist (`data-ticker`, `data-track-row` for the app's motion). |
| `brand/poster-meta.svelte`, `brand/disc.svelte`, `brand/crop-marks.svelte`, `brand/barcode.svelte` | Poster credits, the CD (`caption`), crop marks, decorative barcode. |

Motion stays in each app (GSAP, stepped at 12fps, skipped under reduced motion); the components only carry the `data-*` hooks.

## Use

```svelte
<script lang="ts">
import "azvya-network/layout.css";
import { type Menu, NetworkFooter, NetworkHeader } from "azvya-network";

const menus: Menu[] = [
    {
        id: "method",
        label: "Method",
        featured: { href: "/", title: "The method", body: "How every number is made." },
        columns: [{ id: "how", title: "How it works", links: [{ href: "/#setup", label: "The test box" }] }],
    },
    { id: "pricing", label: "Pricing", href: "/pricing" },
];
</script>

<NetworkHeader current="saitobench" lang="en" {menus}>
    {#snippet logo()}<a href="/">…</a>{/snippet}
    {#snippet end()}<a class="cta" href="/compare/">Compare</a>{/snippet}
    {#snippet mobileEnd()}…language switch…{/snippet}
</NetworkHeader>
<main>…</main>
<NetworkFooter current="saitobench" lang="en" columns={[…]}>
    {#snippet brand()}…logo and one line…{/snippet}
    {#snippet base()}…language switch or credits…{/snippet}
</NetworkFooter>
```

Menus and columns take resolved strings: each app builds hrefs and labels in its own language first. A `Menu` with `columns` is a dropdown (an optional `featured` card on the left, then the columns); with only `href` it is a plain link. Links (`MenuLink`) carry `href` (`null` renders text), `label`, optional `description`, `note`, `current` and `reload`.

Props shared by both components:

| Prop | Default | |
| --- | --- | --- |
| `current` | none | Product id rendering the page; its product link gets `aria-current="page"`. |
| `lang` | `"en"` | `"en"` or `"id"`, for the shared labels. |
| `origin` | `"https://azvya.dev"` | Where azvya.dev's own pages (the brand home at / and /en, its privacy policy) live. Leave it alone in every product. The azvya.dev app itself (dotdev) passes `""` so those links stay relative and route client-side. |

Rules the components apply, so every product behaves the same:

- The header ends its menus (unless it gets `products={false}`, as on Dot Dev Studio, whose other products sit in the footer only) with the shared **Products** dropdown (**Produk** in Indonesian): the Azvya.dev home as its card, then every product with its description. Azvya.dev makes several first-party products, so the menu names them as products, never by the domain.
- Names are written as people read them, capitalised: `BRAND` (**Azvya.dev**) and the product names (**Dot Dev Studio**, **Saitobench**, **Tutoricode**), never lowercase.
- The footer renders the brand column, the product's columns, then **Products**, **Contact** and **Legal**, then a base row starting with `© <year> Azvya.dev`.
- Dropdowns open on hover for a mouse and on click for touch and keyboard; Escape, a click outside, following a link or going back closes them. Under 62rem the menus fold into the toggle and an accordion panel.
- Product links are always the full URL on the product's own address (a product marked `localized` links to its home in the reader's language: `https://saitobench.azvya.dev/` in Indonesian, `https://saitobench.azvya.dev/en` in English) with `data-sveltekit-reload`: each product is its own website, so moving between them is a full page load. A product's legal links are paths on its own address and stay relative.
- A product with `status: "soon"` renders as text with a `*__note` ("soon" / "segera"), never as a link.
- The header is `position: fixed`: give the page's first section room for it (about 5.25rem).

Classes to style: `azn-header`, `__bar`, `__logo`, `__menus`, `__list`, `__item`, `__trigger` (button or link, `[aria-expanded]`), `__chevron`, `__panel`, `__featured`, `__featured-title`, `__featured-body`, `__column`, `__column-title`, `__links`, `__link`, `__label`, `__description`, `__note`, `__end`, `__toggle`, `__mobile`, `__section`, `__summary`, `__section-body`; `azn-footer`, `__inner`, `__brand`, `__column` (`data-group`), `__title`, `__links`, `__link`, `__label`, `__note`, `__base`, `__copyright`. Layout custom properties: `--azn-header-top`, `--azn-header-gap`, `--azn-panel-featured`, `--azn-panel-max`.

`azvya-network/hydrate` has `deferHydration(html)`: in `transformPageChunk` (when `done`) it starts the app one frame after the first paint; pair it with `preload: ({ type }) => type === "css" || type === "font"`. It throws if SvelteKit's boot script changes shape, so a build fails instead of shipping pages that never start.

Every azvya.dev address is Indonesian without a prefix and English under `/en`: `localePath(path, lang)` builds one, `langOfPath(pathname)` reads one, and `/id/…` is an old address azvya.dev redirects for good to the bare one. `azvya-network/locale` also holds the shared language cookie (`AZVYA_LOCALE`, host-wide on azvya.dev): `rememberLocale(lang)` when a visitor picks a language, `localeOf(request)` (cookie, then Accept-Language) where a product picks a language for an address without one. Products using Paraglide set `cookieName: LOCALE_COOKIE`.

The data is exported too (`products` with each one's `legal`, `brandLegal`, `footerGroups`, `legalOf()`, `productLinks()`, `footerLinks()`, `networkMenu()`, `hrefOf()`, `hrefIn()`), for sitemaps or a site that renders its own markup. `azvya-network/data` imports it without Svelte.
