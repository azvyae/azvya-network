<svelte:options runes />

<!--
    The navbar every azvya.dev product uses: a centred floating bar with the product's logo, its menus (dropdowns
    with a featured card and link columns, or plain links), the shared "azvya.dev" dropdown, then the product's own
    end slot (CTA, language switch). Under 62rem the menus fold into a toggle and an accordion panel.

    Markup and behaviour only. Import azvya-network/layout.css for the structure, then style the azn-header*
    classes in the product's own design system.
-->
<script lang="ts">
import type { Snippet } from "svelte";
import { type Lang, type ProductId, ui } from "./data.ts";
import MenuBody from "./MenuBody.svelte";
import { type Menu, networkMenu } from "./resolve.ts";

let {
    current,
    end,
    lang = "en",
    logo,
    menus,
    mobileEnd,
    origin,
    products = true,
}: {
    /** The product rendering the header; its link in the azvya.dev menu gets aria-current. */
    current?: ProductId;
    /** Right side of the bar, e.g. the main call to action. Stays visible on small screens. */
    end?: Snippet;
    lang?: Lang;
    /** The product's logo link. */
    logo: Snippet;
    /** The product's own menus; the shared Products menu is appended after them unless `products` is false. */
    menus: Menu[];
    /** Extra content at the bottom of the mobile panel, e.g. the language switch. */
    mobileEnd?: Snippet;
    /** See ResolveOptions.origin. */
    origin?: string;
    /** Whether the shared Products menu ends the list. A product that keeps its header to itself turns it off; the footer still lists them. */
    products?: boolean;
} = $props();

const all = $derived(
    products ? [...menus, networkMenu({ current, lang, origin })] : menus,
);

let open = $state<string | null>(null);
let mobileOpen = $state(false);
let root: HTMLElement | undefined = $state();

function closeAll() {
    open = null;
    mobileOpen = false;
}

/** A click outside closes the dropdown; following any link inside closes everything, whichever router navigates. */
function onWindowClick(e: MouseEvent) {
    const target = e.target as Element;
    if (!root?.contains(target)) open = null;
    else if (target.closest("a")) closeAll();
}

function onKey(e: KeyboardEvent) {
    if (e.key === "Escape") closeAll();
}

// Mouse users get hover menus; touch and keyboard use the buttons. A hover opens the menu just before the click
// lands, so a click right after a hover keeps it open.
let hoveredAt = 0;

function hoverOpen(e: PointerEvent, id: string) {
    if (e.pointerType !== "mouse" || open === id) return;
    open = id;
    hoveredAt = performance.now();
}

function hoverClose(e: PointerEvent) {
    if (e.pointerType === "mouse") open = null;
}

function toggle(id: string) {
    const justHovered = performance.now() - hoveredAt < 500;
    open = open === id && !justHovered ? null : id;
}
</script>

<svelte:window
    onclick={onWindowClick}
    onkeydown={onKey}
    onpopstate={closeAll}
/>

<header bind:this={root} class="azn-header" data-azn="header">
    <div class="azn-header__bar">
        <div class="azn-header__logo">{@render logo()}</div>

        <nav
            aria-label={ui.main[lang]}
            class="azn-header__menus"
            onpointerleave={hoverClose}
        >
            <ul class="azn-header__list">
                {#each all as menu (menu.id)}
                    <li
                        class="azn-header__item"
                        data-menu={menu.id}
                        onpointerenter={(e) =>
                            menu.columns ? hoverOpen(e, menu.id) : undefined}
                    >
                        {#if menu.columns}
                            <button
                                aria-controls="azn-menu-{menu.id}"
                                aria-expanded={open === menu.id}
                                class="azn-header__trigger"
                                onclick={() => toggle(menu.id)}
                                type="button"
                            >
                                {menu.label}
                                <svg
                                    aria-hidden="true"
                                    class="azn-header__chevron"
                                    viewBox="0 0 12 12"
                                >
                                    <path d="M2 4.5l4 4 4-4" />
                                </svg>
                            </button>
                            <div
                                class="azn-header__panel"
                                hidden={open !== menu.id}
                                id="azn-menu-{menu.id}"
                            >
                                <MenuBody {menu} />
                            </div>
                        {:else}
                            <a
                                class="azn-header__trigger"
                                data-sveltekit-reload={menu.reload
                                    ? ""
                                    : undefined}
                                href={menu.href}
                                >{menu.label}</a
                            >
                        {/if}
                    </li>
                {/each}
            </ul>
        </nav>

        <div class="azn-header__end">
            {@render end?.()}
            <button
                aria-controls="azn-header-mobile"
                aria-expanded={mobileOpen}
                aria-label={mobileOpen ? ui.close[lang] : ui.menu[lang]}
                class="azn-header__toggle"
                onclick={() => (mobileOpen = !mobileOpen)}
                type="button"
            >
                <svg aria-hidden="true" viewBox="0 0 24 24">
                    <path
                        d={mobileOpen
                            ? "M6 6l12 12M18 6L6 18"
                            : "M4 7h16M4 12h16M4 17h16"}
                    />
                </svg>
            </button>
        </div>
    </div>

    <div class="azn-header__mobile" hidden={!mobileOpen} id="azn-header-mobile">
        {#each all as menu (menu.id)}
            {#if menu.columns}
                <details class="azn-header__section" data-menu={menu.id}>
                    <summary class="azn-header__summary">{menu.label}</summary>
                    <div class="azn-header__section-body">
                        <MenuBody {menu} />
                    </div>
                </details>
            {:else}
                <a
                    class="azn-header__summary"
                    data-sveltekit-reload={menu.reload ? "" : undefined}
                    href={menu.href}
                    >{menu.label}</a
                >
            {/if}
        {/each}
        {@render mobileEnd?.()}
    </div>
</header>
