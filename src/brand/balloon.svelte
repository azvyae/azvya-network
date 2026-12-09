<script lang="ts">
/** Balloon dot. Max three per frame; red is always the biggest. Decorative. */
let {
    class: className = "",
    color = "red",
    size = 40,
    ...rest
}: {
    class?: string;
    color?: "red" | "gold" | "green" | "mauve";
    size?: number;
    [key: `data-${string}`]: string | undefined;
} = $props();
</script>

<span
    aria-hidden="true"
    class={["az-balloon", color !== "red" && `az-balloon--${color}`, className]}
    style:--b="{size}px"
    {...rest}
></span>
