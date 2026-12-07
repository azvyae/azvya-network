import {
    footerGroups,
    type Lang,
    ORIGIN,
    type ProductId,
    products,
    ui,
} from "./data.ts";

/** A link ready to render: href already resolved, label in the page's language. */
export interface ResolvedLink {
    id: string;
    /** null for a product that hasn't shipped: render it as text, not a link. */
    href: string | null;
    label: string;
    description?: string;
    /** Short status note, e.g. "soon" for a product that hasn't shipped. */
    note?: string;
    current: boolean;
    status: "live" | "soon";
    /**
     * True when the target is served by another app (another product, or the azvya.dev site seen from a
     * product). SvelteKit must load it with a full page request, so the components add data-sveltekit-reload.
     */
    reload: boolean;
}

export interface ResolvedGroup {
    id: string;
    title: string;
    links: ResolvedLink[];
}

export interface ResolveOptions {
    lang: Lang;
    /** The product rendering the links. */
    current?: ProductId;
    /**
     * Where azvya.dev pages (home, legal) live, seen from this app. The default, https://azvya.dev, is right for
     * every product. The azvya.dev app itself passes "" so its own pages stay relative and route client-side.
     */
    origin?: string;
}

/** A network path or URL as an href: paths get the origin, full URLs stay as they are. */
export function hrefOf(href: string, origin: string = ORIGIN): string {
    return href.startsWith("/") ? `${origin}${href}` : href;
}

/**
 * Products always link to the full https://azvya.dev URL: each one is its own app, so even from inside
 * azvya.dev a product is a full page load, never a client-side route.
 */
export function productLinks({
    current,
    lang,
}: ResolveOptions): ResolvedLink[] {
    return products.map((product) => ({
        current: product.id === current,
        description: product.description[lang],
        href: product.status === "live" ? hrefOf(product.path) : null,
        id: product.id,
        label: product.name,
        note: product.status === "soon" ? ui.soon[lang] : undefined,
        reload: true,
        status: product.status,
    }));
}

/** The azvya.dev home, the nav's first link. */
export function homeLink({ origin = ORIGIN }: ResolveOptions): ResolvedLink {
    return {
        current: false,
        href: hrefOf("/", origin),
        id: "home",
        label: "azvya.dev",
        reload: origin !== "",
        status: "live",
    };
}

/** Every footer group, products first. */
export function footerLinks(options: ResolveOptions): ResolvedGroup[] {
    const { lang, origin = ORIGIN } = options;
    return [
        {
            id: "products",
            links: productLinks(options),
            title: ui.products[lang],
        },
        ...footerGroups.map((group) => ({
            id: group.id,
            links: group.links.map((link) => ({
                current: false,
                href: hrefOf(link.href, origin),
                id: link.id,
                label: link.label[lang],
                reload: link.href.startsWith("/") && origin !== "",
                status: "live" as const,
            })),
            title: group.title[lang],
        })),
    ];
}
