<svelte:options runes />

<!-- The inside of an open dropdown, shared by the desktop panel and the mobile accordion. -->
<script lang="ts">
import MenuLinkItem from "./MenuLinkItem.svelte";
import type { Menu } from "./resolve.ts";

let { menu }: { menu: Menu } = $props();
</script>

{#if menu.featured}
    <a
        class="azn-header__featured"
        data-sveltekit-reload={menu.featured.reload ? "" : undefined}
        href={menu.featured.href}
    >
        <span class="azn-header__featured-title">{menu.featured.title}</span>
        <span class="azn-header__featured-body">{menu.featured.body}</span>
    </a>
{/if}
{#each menu.columns ?? [] as column (column.id)}
    <div class="azn-header__column" data-column={column.id}>
        <p class="azn-header__column-title">{column.title}</p>
        <ul class="azn-header__links">
            {#each column.links as item, i (`${i}-${item.href}`)}
                <li><MenuLinkItem base="azn-header" {item} /></li>
            {/each}
        </ul>
    </div>
{/each}
