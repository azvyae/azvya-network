<script lang="ts">
import { wordmark } from "./wordmark-paths.ts";

/**
 * The Azvya.dev wordmark (outlined SVG, never live type). Ink follows `currentColor`, so it reads on paper and
 * reversed on sky-deep or ink; the balloon always stays brand red. Size it with the height of its box.
 */
let {
    class: className = "",
    label = "Azvya.dev",
}: { class?: string; label?: string } = $props();

const body = wordmark.elements
    .map((s) => `<${s.tag} class="azw-${s.role}" ${s.attrs}/>`)
    .join("");
</script>

<svg
    aria-label={label}
    class={["azw", className]}
    role="img"
    viewBox={wordmark.viewBox}
    xmlns="http://www.w3.org/2000/svg"
>
    {@html body}
</svg>

<style>
.azw {
    display: block;
    width: auto;
    height: 1em;
    overflow: visible;
}
.azw :global(.azw-ink) {
    fill: currentColor;
}
.azw :global(.azw-balloon) {
    fill: #cf3427;
}
.azw :global(.azw-shine) {
    fill: #f3c9c2;
}
.azw :global(.azw-string) {
    fill: none;
    stroke: currentColor;
}
</style>
