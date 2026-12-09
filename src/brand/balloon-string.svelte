<script lang="ts">
/**
 * Balloon on a hairline string, drawn like the design system's Cover (disc, knot, shine, wavy `rule`
 * string). Optional number on the balloon for numbered lists. Max three per frame, red biggest.
 */
let {
    class: className = "",
    color = "red",
    label,
    size = 72,
    string = 1.6,
    ...rest
}: {
    class?: string;
    color?: "red" | "gold" | "green" | "mauve";
    /** Short text on the balloon (a number). */
    label?: string;
    size?: number;
    /** String length as a multiple of the balloon's size. */
    string?: number;
    [key: `data-${string}`]: string | undefined;
} = $props();

const FILL = {
    gold: "var(--balloon-gold)",
    green: "var(--balloon-green)",
    mauve: "var(--balloon-mauve)",
    red: "var(--red)",
};
const height = $derived(100 + 100 * string);
</script>

<span
    aria-hidden="true"
    class={["relative inline-block shrink-0", className]}
    style:width="{size}px"
    style:height="{(size * height) / 100}px"
    {...rest}
>
    <svg
        aria-hidden="true"
        class="absolute inset-0 overflow-visible"
        height="100%"
        viewBox="0 0 100 {height}"
        width="100%"
    >
        <path
            d="M50 96 c 12 {10 * string}, -10 {20 * string}, 2 {32 *
                string} s -9 {20 * string}, 3 {30 * string} s -6 {16 *
                string}, 1 {height - 96 - 62 * string}"
            fill="none"
            stroke="var(--rule)"
            stroke-linecap="round"
            stroke-width="2.4"
            vector-effect="non-scaling-stroke"
        />
        <path d="M44 99 L50 89 L56 99 Z" fill={FILL[color]} />
        <circle cx="50" cy="46" fill={FILL[color]} r="46" />
        <ellipse
            cx="31"
            cy="25"
            fill="#fff"
            fill-opacity=".55"
            rx="9"
            ry="5"
            transform="rotate(-40 31 25)"
        />
    </svg>
    {#if label}
        <span
            class={[
                "absolute top-0 left-0 grid aspect-square w-full place-items-center pb-[6%] font-display leading-none",
                color === "gold" ? "text-[#1c1915]" : "text-[#ece4d2]",
            ]}
            style:font-size="{size * 0.42}px"
        >
            {label}
        </span>
    {/if}
</span>
