<svelte:options runes />

<!--
    The footer every azvya.dev product uses: the product's brand column, its own link columns, then the shared
    Products, Contact and Legal columns, and a base row with the copyright and the product's own base content
    (language switch, credits).

    Markup only. Import azvya-network/layout.css for the structure, then style the azn-footer* classes in the
    product's own design system.
-->
<script lang="ts">
import type { Snippet } from "svelte";
import { BRAND, type Lang, type ProductId, ui } from "./data.ts";
import MenuLinkItem from "./MenuLinkItem.svelte";
import { footerLinks, type MenuColumn } from "./resolve.ts";

let {
    base,
    brand,
    columns = [],
    current,
    lang = "en",
    origin,
}: {
    /** Content after the copyright in the base row. */
    base?: Snippet;
    /** The first column: logo and a line about the product. */
    brand?: Snippet;
    /** The product's own columns, before the shared ones. */
    columns?: MenuColumn[];
    /** The product rendering the footer; its link gets aria-current. */
    current?: ProductId;
    lang?: Lang;
    /** See ResolveOptions.origin. */
    origin?: string;
} = $props();

const all = $derived([...columns, ...footerLinks({ current, lang, origin })]);
const year = new Date().getFullYear();
</script>

<footer class="azn-footer" data-azn="footer">
    <div class="azn-footer__inner" style="--azn-footer-columns: {all.length}">
        {#if brand}
            <div class="azn-footer__brand">{@render brand()}</div>
        {/if}
        {#each all as column (column.id)}
            <nav
                aria-label={column.title}
                class="azn-footer__column"
                data-group={column.id}
            >
                <p class="azn-footer__title">{column.title}</p>
                <ul class="azn-footer__links">
                    {#each column.links as item, i (`${i}-${item.href}`)}
                        <li>
                            <MenuLinkItem
                                base="azn-footer"
                                item={{ ...item, description: undefined }}
                            />
                        </li>
                    {/each}
                </ul>
            </nav>
        {/each}
    </div>
    <div class="azn-footer__base">
        <p class="azn-footer__copyright">© {year} {BRAND}</p>
        {@render base?.()}
    </div>
</footer>
