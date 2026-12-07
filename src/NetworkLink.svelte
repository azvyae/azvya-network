<svelte:options runes />

<script lang="ts">
import type { Snippet } from "svelte";
import { cx, type NetworkClasses } from "./classes.ts";
import type { ResolvedLink } from "./resolve.ts";

let {
    base,
    classes = {},
    item,
    link,
}: {
    base: string;
    classes?: NetworkClasses;
    item: ResolvedLink;
    link?: Snippet<[ResolvedLink]>;
} = $props();
</script>

{#if item.href}
    <a
        aria-current={item.current ? "true" : undefined}
        class={cx(`${base}__link`, classes.link)}
        data-sveltekit-reload={item.reload ? "" : undefined}
        href={item.href}
        title={item.description}
    >
        {#if link}
            {@render link(item)}
        {:else}
            {item.label}
        {/if}
    </a>
{:else}
    <span class={cx(`${base}__link`, classes.link)} title={item.description}>
        {#if link}
            {@render link(item)}
        {:else}
            {item.label}
            {#if item.note}
                <span class={cx(`${base}__note`, classes.note)}
                    >{item.note}</span
                >
            {/if}
        {/if}
    </span>
{/if}
