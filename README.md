# azvya-network

The links every azvya.dev product shares: the product list, the footer groups (products, contact, legal) and two headless Svelte 5 components that render them, `NetworkNav` and `NetworkFooter`. Each product keeps its own design system: the components ship markup only (stable `azn-*` classes and `data-*` attributes), no colours, fonts or CSS.

| Product | Path | Repo |
| --- | --- | --- |
| studio | `https://azvya.dev/studio` | `azvyae/dotdev` |
| saitobench | `https://azvya.dev/saitobench/` | `azvyae/saitobench` |
| leancoding | `https://azvya.dev/leancoding/` (listed as "soon", no link) | — |

## Install

Installed from GitHub, pinned to a tag. Nothing is published to npm.

```sh
bun add github:azvyae/azvya-network#v0.1.0
```

The package ships TypeScript and `.svelte` source; Vite and SvelteKit compile it like your own code (it exports the `svelte` condition, so it is bundled for SSR without config).

## Use

```svelte
<script lang="ts">
import { NetworkFooter, NetworkNav } from "azvya-network";
</script>

<NetworkNav current="saitobench" lang="en" />
…
<NetworkFooter current="saitobench" lang="en" />
```

Props shared by both:

| Prop | Default | |
| --- | --- | --- |
| `current` | none | Product id rendering the page; its link gets `aria-current="true"` and its item `data-current`. |
| `lang` | `"en"` | `"en"` or `"id"`. |
| `origin` | `"https://azvya.dev"` | Where azvya.dev's own pages (home, legal) live. Leave it alone in every product. The azvya.dev app itself (dotdev) passes `""` so those links stay relative and route client-side. |
| `class`, `classes` | none | Extra classes for the root and for each part (`home`, `group`, `title`, `list`, `item`, `link`, `note`), handy with Tailwind. |
| `link` | label text | Snippet for each link's content, given the resolved link (`label`, `href`, `current`, `note`, …). |

`NetworkNav` also takes `home` (snippet for the home link's content, e.g. a logo) and `showHome`. `NetworkFooter` also takes `title` (snippet for each group title). Your logo, copyright and credits stay outside the footer component.

Rules the components apply, so every product behaves the same:

- Product links are always the full `https://azvya.dev/<path>` URL with `data-sveltekit-reload`: each product is its own app, so moving between them is a full page load, even from azvya.dev.
- A product with `status: "soon"` renders as text with a `azn-*__note` ("soon" / "segera"), never as a link.
- Footer groups come in one order: products, contact, legal.

Markup, for styling:

```html
<nav class="azn-nav" data-azn="nav" aria-label="azvya.dev products">
  <a class="azn-nav__home" href="https://azvya.dev/">azvya.dev</a>
  <ul class="azn-nav__list">
    <li class="azn-nav__item" data-product="saitobench" data-status="live" data-current>
      <a class="azn-nav__link" aria-current="true" href="https://azvya.dev/saitobench/">saitobench</a>
    </li>
    <li class="azn-nav__item" data-product="leancoding" data-status="soon">
      <span class="azn-nav__link">leancoding <span class="azn-nav__note">soon</span></span>
    </li>
  </ul>
</nav>

<nav class="azn-footer" data-azn="footer" aria-label="azvya.dev links">
  <div class="azn-footer__group" data-group="legal">
    <p class="azn-footer__title">Legal</p>
    <ul class="azn-footer__list">
      <li class="azn-footer__item" data-link="privacy"><a class="azn-footer__link" href="…">Privacy Policy</a></li>
    </ul>
  </div>
</nav>
```

The data is exported too (`products`, `footerGroups`, `legalLinks`, `productLinks()`, `footerLinks()`, `hrefOf()`), for sitemaps, menus or a site that renders its own markup. `azvya-network/data` imports it without Svelte.

## Adopting it

- **saitobench** (`src/lib/site.ts`): replace the `azvya.dev` and `Legal` columns of `FOOTER_COLUMNS` with `<NetworkFooter current="saitobench" {lang} />` after its own columns, and add `<NetworkNav current="saitobench" {lang} />` in the masthead. Style `.azn-*` in its design system CSS (two inks, `--sb-red-press` for `[aria-current]`).
- **studio** (dotdev, the azvya.dev app): already uses it with `current="studio" lang="id" origin=""`, styled with dotdev tokens through `classes` and the `link` snippet.
- **leancoding**: when it ships, flip its `status` to `"live"` and give it a real description here, tag a release, then install the tag there with `current="leancoding"`.

## Changing links and bumping the tag

1. Edit `src/data.ts` (add a product to `productIds` and `products`, or a link to `footerGroups`). Every text needs `en` and `id`.
2. `bun test` (data shape: unique ids, every link a path, https or mailto URL, EN and ID present) and `bun run lint`.
3. Bump `version` in `package.json`, commit, then tag and push: `git tag v0.2.0 && git push --follow-tags`.
4. In each app: `bun add github:azvyae/azvya-network#v0.2.0`, check the pages, ship.

Copy rules: azvya.dev is a brand (never "kita", no person's name); Indonesian uses "kamu".

## Develop

```sh
bun install
bun test
bun run lint      # biome
bun run check     # svelte-check
```
