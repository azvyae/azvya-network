<script lang="ts">
/** "Title - / Date - / Studio -" credit row from retro posters: 3–5 label/value pairs. */
let {
    class: className = "",
    items,
    motion = false,
}: {
    class?: string;
    items: { label: string; value: string }[];
    /** Values are typed in by the hero sequence. */
    motion?: boolean;
} = $props();
</script>

<dl class={["az-meta", className]}>
    {#each items as item (item.label)}
        <div>
            <dt>{item.label} -</dt>
            <dd
                data-motion={motion ? "wait" : undefined}
                data-type={motion ? "" : undefined}
            >
                {item.value}
            </dd>
        </div>
    {/each}
</dl>
