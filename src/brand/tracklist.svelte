<script lang="ts">
/**
 * Numbered list styled like the back of a CD sleeve: lowercase titles (≤5 words), mono side notes.
 * With `motion`, the row under the reading line lights up as "now playing" (the app's motion toggles `is-playing`).
 */
let {
    class: className = "",
    items,
    motion = false,
}: {
    class?: string;
    items: { title: string; note: string }[];
    motion?: boolean;
} = $props();
</script>

<ol class={["az-tracks", className]}>
    {#each items as item (item.title)}
        <li data-track-row={motion ? "" : undefined}>
            <b>{item.title}</b><span>{item.note}</span>
        </li>
    {/each}
</ol>
