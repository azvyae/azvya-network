<script lang="ts">
import type { Snippet } from "svelte";
import type {
    HTMLAnchorAttributes,
    HTMLButtonAttributes,
} from "svelte/elements";

/**
 * The design system's Button: `.az-btn` (primary, red-ink, one per view), `sky` (secondary) and `ghost`
 * (tertiary), with the stepped print-shadow hover from brand.css. A link when `href` is set.
 */
let {
    children,
    class: className = "",
    href,
    size = "default",
    type = "button",
    variant = "default",
    ...rest
}: {
    children?: Snippet;
    class?: string;
    href?: string;
    size?: "default" | "sm";
    type?: "button" | "submit" | "reset";
    variant?: "default" | "sky" | "ghost";
} & Omit<
    HTMLAnchorAttributes & HTMLButtonAttributes,
    "class" | "type"
> = $props();

const classes = $derived([
    "az-btn",
    variant !== "default" && `az-btn--${variant}`,
    size === "sm" && "az-btn--sm",
    className,
]);
</script>

{#if href}
    <a class={classes} {href} {...rest}>{@render children?.()}</a>
{:else}
    <button class={classes} {type} {...rest}>{@render children?.()}</button>
{/if}
