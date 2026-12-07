<svelte:options runes />

<script lang="ts">
import type { MenuLink } from "./resolve.ts";

let { base, item }: { base: string; item: MenuLink } = $props();
</script>

{#if item.href}
    <a
        aria-current={item.current ? "page" : undefined}
        class="{base}__link"
        data-sveltekit-reload={item.reload ? "" : undefined}
        href={item.href}
    >
        <span class="{base}__label">{item.label}</span>
        {#if item.description}
            <span class="{base}__description">{item.description}</span>
        {/if}
    </a>
{:else}
    <span class="{base}__link" aria-disabled="true">
        <span class="{base}__label"
            >{item.label}
            {#if item.note}
                <span class="{base}__note">{item.note}</span>
            {/if}</span
        >
        {#if item.description}
            <span class="{base}__description">{item.description}</span>
        {/if}
    </span>
{/if}
