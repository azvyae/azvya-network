<script lang="ts">
import type { Snippet } from "svelte";

/** Starburst seal: max 2 short words, one per composition, overlapping an edge top-right. */
let {
    children,
    class: className = "",
    tone = "ink",
    ...rest
}: {
    children: Snippet;
    class?: string;
    tone?: "ink" | "red" | "gold";
    [key: `data-${string}`]: string | undefined;
} = $props();
</script>

<div
    class={["az-star", tone !== "ink" && `az-star--${tone}`, className]}
    {...rest}
>
    <span>{@render children()}</span>
</div>
