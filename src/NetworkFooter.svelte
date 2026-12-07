<svelte:options runes />

<!--
    The azvya.dev footer links: products, contact and legal, in that order. Semantic markup only, no colours
    or fonts; style the azn-footer* classes, pass `classes`, or override pieces with snippets. The site's own
    lines (logo, copyright, credits) sit outside it.
-->
<script lang="ts">
import type { Snippet } from "svelte";
import type { NetworkClasses } from "./classes.ts";
import { cx } from "./classes.ts";
import { type Lang, type ProductId, ui } from "./data.ts";
import NetworkLink from "./NetworkLink.svelte";
import {
    footerLinks,
    type ResolvedGroup,
    type ResolvedLink,
} from "./resolve.ts";

let {
    class: className = "",
    classes = {},
    current,
    lang = "en",
    link,
    origin,
    title,
}: {
    class?: string;
    classes?: NetworkClasses;
    /** The product rendering the footer; its link gets aria-current. */
    current?: ProductId;
    lang?: Lang;
    /** Content of each link. */
    link?: Snippet<[ResolvedLink]>;
    /** See ResolveOptions.origin. */
    origin?: string;
    /** Content of each group title. */
    title?: Snippet<[ResolvedGroup]>;
} = $props();

const groups = $derived(footerLinks({ current, lang, origin }));
</script>

<nav
    aria-label={ui.footer[lang]}
    class={cx(
        "azn-footer",
        [className, classes.root].filter(Boolean).join(" "),
    )}
    data-azn="footer"
>
    {#each groups as group (group.id)}
        <div
            class={cx("azn-footer__group", classes.group)}
            data-group={group.id}
        >
            <p class={cx("azn-footer__title", classes.title)}>
                {#if title}
                    {@render title(group)}
                {:else}
                    {group.title}
                {/if}
            </p>
            <ul class={cx("azn-footer__list", classes.list)}>
                {#each group.links as item (item.id)}
                    <li
                        class={cx("azn-footer__item", classes.item)}
                        data-current={item.current ? "" : undefined}
                        data-link={item.id}
                        data-status={item.status}
                    >
                        <NetworkLink
                            base="azn-footer"
                            {classes}
                            {item}
                            {link}
                        />
                    </li>
                {/each}
            </ul>
        </div>
    {/each}
</nav>
