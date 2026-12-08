import {
    BRAND,
    footerGroups,
    type Lang,
    ORIGIN,
    type ProductId,
    products,
    ui,
} from "./data.ts";

/** One link in a menu or footer column, ready to render: href resolved, label in the page's language. */
export interface MenuLink {
    /** null renders the label as text, e.g. a product that hasn't shipped. */
    href: string | null;
    label: string;
    /** Optional second line under the label (menus only). */
    description?: string;
    /** Short status note after the label, e.g. "soon". */
    note?: string;
    /** Marks the link with aria-current="page". */
    current?: boolean;
    /**
     * True when another app serves the target (another product, or azvya.dev seen from a product). SvelteKit
     * must load it with a full page request, so the components add data-sveltekit-reload.
     */
    reload?: boolean;
}

export interface MenuColumn {
    /** Stable key; also the footer column's data-group. */
    id: string;
    title: string;
    links: MenuLink[];
}

/**
 * One entry in the header's centre. With `columns` it is a dropdown (a featured card on the left, then the
 * columns); with only `href` it is a plain link.
 */
export interface Menu {
    id: string;
    label: string;
    href?: string;
    reload?: boolean;
    featured?: { href: string; title: string; body: string; reload?: boolean };
    columns?: MenuColumn[];
}

/** A network link as the components render it, with its id and status for data attributes. */
export interface ResolvedLink extends MenuLink {
    id: string;
    status: "live" | "soon";
}

export interface ResolvedGroup extends MenuColumn {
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
 * azvya.dev a product is a full page load, never a client-side route. A localized product links to its
 * page in the reader's language when it is the current one; from anywhere else it links to its bare
 * address, where azvya.dev picks the language the visitor last chose on any product (`localeOf`).
 */
export function productLinks({
    current,
    lang,
}: ResolveOptions): ResolvedLink[] {
    return products.map((product) => ({
        current: product.id === current,
        description: product.description[lang],
        href:
            product.status === "live"
                ? hrefOf(
                      product.localized && product.id === current
                          ? `/${lang}${product.path}`
                          : product.path,
                  )
                : null,
        id: product.id,
        label: product.name,
        note: product.status === "soon" ? ui.soon[lang] : undefined,
        reload: true,
        status: product.status,
    }));
}

/** The azvya.dev home. */
export function homeLink({ origin = ORIGIN }: ResolveOptions): ResolvedLink {
    return {
        href: hrefOf("/", origin),
        id: "home",
        label: BRAND,
        reload: origin !== "",
        status: "live",
    };
}

/** The "Products" dropdown every header ends its menus with: the Azvya.dev home and every product. */
export function networkMenu(options: ResolveOptions): Menu {
    const home = homeLink(options);
    return {
        columns: [
            {
                id: "products",
                links: productLinks(options),
                title: ui.products[options.lang],
            },
        ],
        featured: {
            body: ui.networkBody[options.lang],
            href: home.href ?? "/",
            reload: home.reload,
            title: BRAND,
        },
        id: "azvya-network",
        label: ui.products[options.lang],
    };
}

/** Every network footer group, products first, then contact and legal. */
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
