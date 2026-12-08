# azvya-network

The header and footer every azvya.dev product shares, and the links behind them: the product list, the footer groups (products, contact, and the legal documents of the product on screen: every product has its own, and the Azvya.dev brand pages have their own privacy policy) and two Svelte 5 components, `NetworkHeader` and `NetworkFooter`. Every product gets the same layout (a centred floating navbar with dropdown menus and a mobile panel, a multi-column footer with a base row) and keeps its own design system: the package ships markup, behaviour and structural CSS (`layout.css`), never colours, fonts or borders.

| Product | Path | Repo |
| --- | --- | --- |
| Dot Dev Studio | `https://azvya.dev/studio` | `azvyae/dotdev` |
| Saitobench | `https://azvya.dev/en/saitobench/`, `https://azvya.dev/id/saitobench/` | `azvyae/saitobench` |
| Lean Coding | `https://azvya.dev/leancoding/` (listed as "soon", no link) | — |

## Install

Installed from GitHub, pinned to a tag. Nothing is published to npm.

```sh
bun add github:azvyae/azvya-network#v0.6.1
```

The package ships TypeScript and `.svelte` source; Vite and SvelteKit compile it like your own code (it exports the `svelte` condition, so it is bundled for SSR without config).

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
| `origin` | `"https://azvya.dev"` | Where azvya.dev's own pages (the brand home at /en and /id, its privacy policy) live. Leave it alone in every product. The azvya.dev app itself (dotdev) passes `""` so those links stay relative and route client-side. |

Rules the components apply, so every product behaves the same:

- The header ends its menus with the shared **Products** dropdown (**Produk** in Indonesian): the Azvya.dev home as its card, then every product with its description. Azvya.dev makes several first-party products, so the menu names them as products, never by the domain.
- Names are written as people read them, capitalised: `BRAND` (**Azvya.dev**) and the product names (**Dot Dev Studio**, **Saitobench**, **Lean Coding**), never lowercase.
- The footer renders the brand column, the product's columns, then **Products**, **Contact** and **Legal**, then a base row starting with `© <year> Azvya.dev`.
- Dropdowns open on hover for a mouse and on click for touch and keyboard; Escape, a click outside, following a link or going back closes them. Under 62rem the menus fold into the toggle and an accordion panel.
- Product links are always the full `https://azvya.dev/<path>` URL (a product marked `localized` gets the page's locale first on its own pages, `/en/saitobench/`, and its bare address everywhere else, where azvya.dev redirects by the shared language cookie) with `data-sveltekit-reload`: each product is its own app, so moving between them is a full page load.
- A product with `status: "soon"` renders as text with a `*__note` ("soon" / "segera"), never as a link.
- The header is `position: fixed`: give the page's first section room for it (about 5.25rem).

Classes to style: `azn-header`, `__bar`, `__logo`, `__menus`, `__list`, `__item`, `__trigger` (button or link, `[aria-expanded]`), `__chevron`, `__panel`, `__featured`, `__featured-title`, `__featured-body`, `__column`, `__column-title`, `__links`, `__link`, `__label`, `__description`, `__note`, `__end`, `__toggle`, `__mobile`, `__section`, `__summary`, `__section-body`; `azn-footer`, `__inner`, `__brand`, `__column` (`data-group`), `__title`, `__links`, `__link`, `__label`, `__note`, `__base`, `__copyright`. Layout custom properties: `--azn-header-top`, `--azn-header-gap`, `--azn-panel-featured`, `--azn-panel-max`.

`azvya-network/hydrate` has `deferHydration(html)`: in `transformPageChunk` (when `done`) it starts the app one frame after the first paint; pair it with `preload: ({ type }) => type === "css" || type === "font"`. It throws if SvelteKit's boot script changes shape, so a build fails instead of shipping pages that never start.

`azvya-network/locale` holds the shared language cookie (`AZVYA_LOCALE`, host-wide on azvya.dev): `rememberLocale(lang)` when a visitor picks a language, `localeOf(request)` (cookie, then Accept-Language) where a product picks a language for an address without one. Products using Paraglide set `cookieName: LOCALE_COOKIE`.

The data is exported too (`products` with each one's `legal`, `brandLegal`, `footerGroups`, `legalOf()`, `productLinks()`, `footerLinks()`, `networkMenu()`, `hrefOf()`, `hrefIn()`), for sitemaps or a site that renders its own markup. `azvya-network/data` imports it without Svelte.
