<script lang="ts">
/** Mono tape band, like the bars on the brand's video frames. GSAP moves it in 12fps steps. */
let { items }: { items: string[] } = $props();
const run = $derived(items.join("  ·  "));
</script>

<div
    aria-hidden="true"
    class="overflow-hidden border-y-2 border-ink bg-ink py-space-3 text-paper"
>
    <div
        class="meta flex w-max whitespace-nowrap text-[15px] md:text-[17px]"
        data-ticker
    >
        {#each [0, 1, 2, 3] as copy (copy)}
            <span class="pr-space-6">{run} ·</span>
        {/each}
    </div>
</div>
