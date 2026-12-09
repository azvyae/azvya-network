<script lang="ts">
import type { Snippet } from "svelte";

/** Mono uppercase label, 1–3 words. `fill` marks the single most important fact on a card. */
let {
    children,
    class: className = "",
    dot = false,
    fill = false,
    href,
}: {
    children: Snippet;
    class?: string;
    dot?: boolean;
    fill?: boolean;
    href?: string;
} = $props();
</script>

<svelte:element
    class={["az-tag", fill && "az-tag--fill", className]}
    {href}
    this={href ? "a" : "span"}
>
    {#if dot}
        <i aria-hidden="true" class="dot"></i>
    {/if}
    {@render children()}
</svelte:element>
