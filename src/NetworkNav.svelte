<svelte:options runes />

<!--
    The azvya.dev product bar: the azvya.dev home, then every product. Semantic markup only, no colours or
    fonts; style the azn-nav* classes, pass `classes`, or replace link content with the `link` snippet.
-->
<script lang="ts">
import type { Snippet } from "svelte";
import type { NetworkClasses } from "./classes.ts";
import { cx } from "./classes.ts";
import { type Lang, type ProductId, ui } from "./data.ts";
import NetworkLink from "./NetworkLink.svelte";
import { homeLink, productLinks, type ResolvedLink } from "./resolve.ts";

let {
    class: className = "",
    classes = {},
    current,
    home,
    lang = "en",
    link,
    origin,
    showHome = true,
}: {
    class?: string;
    classes?: NetworkClasses;
    /** The product rendering the bar; its link gets aria-current. */
    current?: ProductId;
    /** Content of the home link (e.g. a logo). Defaults to "azvya.dev". */
    home?: Snippet<[ResolvedLink]>;
    lang?: Lang;
    /** Content of each product link. */
    link?: Snippet<[ResolvedLink]>;
    /** See ResolveOptions.origin. */
    origin?: string;
    showHome?: boolean;
} = $props();

const homeItem = $derived(homeLink({ lang, origin }));
const items = $derived(productLinks({ current, lang, origin }));
</script>

<nav
    aria-label={ui.nav[lang]}
    class={cx("azn-nav", [className, classes.root].filter(Boolean).join(" "))}
    data-azn="nav"
>
    {#if showHome}
        <a
            class={cx("azn-nav__home", classes.home)}
            data-sveltekit-reload={homeItem.reload ? "" : undefined}
            href={homeItem.href}
            >{#if home}
                {@render home(homeItem)}
            {:else}
                {homeItem.label}
            {/if}</a
        >
    {/if}
    <ul class={cx("azn-nav__list", classes.list)}>
        {#each items as item (item.id)}
            <li
                class={cx("azn-nav__item", classes.item)}
                data-current={item.current ? "" : undefined}
                data-product={item.id}
                data-status={item.status}
            >
                <NetworkLink base="azn-nav" {classes} {item} {link} />
            </li>
        {/each}
    </ul>
</nav>
