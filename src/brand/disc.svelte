<script lang="ts">
/** The CD itself: grooves, a red label with the house caption around it. Decorative; spun by GSAP. */
let {
    caption = "AZVYA.DEV · SIDE A · DIGITALIZE BUSINESS · INTEGRATE ·",
    class: className = "",
    ...rest
}: {
    /** The house caption printed around the label. */
    caption?: string;
    class?: string;
    [key: `data-${string}`]: string | undefined;
} = $props();
const id = $props.id();
</script>

<svg
    aria-hidden="true"
    class={["block", className]}
    viewBox="0 0 200 200"
    {...rest}
>
    <defs>
        <path
            d="M100 100 m -55 0 a 55 55 0 1 1 110 0 a 55 55 0 1 1 -110 0"
            id="disc-caption-{id}"
        />
    </defs>
    <circle
        cx="100"
        cy="100"
        fill="var(--paper-deep)"
        r="98"
        stroke="var(--ink)"
        stroke-width="2"
    />
    {#each [90, 82, 74, 66] as r (r)}
        <circle
            cx="100"
            cy="100"
            fill="none"
            {r}
            stroke="var(--ink)"
            stroke-opacity=".18"
            stroke-width="1"
        />
    {/each}
    <path
        d="M100 100 L 100 2 A 98 98 0 0 1 169 31 Z"
        fill="#fff"
        fill-opacity=".35"
    />
    <text
        fill="var(--ink)"
        font-family="var(--font-mono)"
        font-size="8.5"
        font-weight="700"
        letter-spacing="1.6"
    >
        <textPath href="#disc-caption-{id}">
            {caption}
        </textPath>
    </text>
    <circle cx="100" cy="100" fill="var(--red)" r="40" />
    <ellipse
        cx="84"
        cy="80"
        fill="#fff"
        fill-opacity=".45"
        rx="9"
        ry="5"
        transform="rotate(-40 84 80)"
    />
    <circle
        cx="100"
        cy="100"
        fill="var(--paper)"
        r="9"
        stroke="var(--ink)"
        stroke-width="2"
    />
</svg>
