// The azvya.dev network: every product, the footer link groups and each one's legal documents. This file is the
// only place a product, footer link or legal page is added; each app picks the change up by bumping the tag it
// installs. Every product is its own website on its own address (studio.azvya.dev, saitobench.azvya.dev, …) with
// its own design and legal documents; azvya.dev itself is Azvya Erstevan's personal site and has its own privacy
// policy. On every site Indonesian pages carry no language prefix and English ones live under /en (localePath).

export const langs = ["en", "id"] as const;
export type Lang = (typeof langs)[number];
export type Text = Record<Lang, string>;

/** The language a page without a prefix is in: Indonesian pages carry no /id, English ones live under /en. */
export const DEFAULT_LANG: Lang = "id";

/** A path in a language: "/studio" stays "/studio" in Indonesian and becomes "/en/studio" in English. */
export function localePath(path: `/${string}`, lang: Lang): string {
    if (lang === DEFAULT_LANG) return path;
    return path === "/" ? `/${lang}` : `/${lang}${path}`;
}

/** The personal site that lists every product. Each product has its own origin (Product.origin). */
export const ORIGIN = "https://azvya.dev";

/** The company name as people read it: capitalised, never "azvya.dev" in running text or menus. */
export const BRAND = "Azvya.dev";

export const productIds = ["studio", "saitobench", "tutoricode"] as const;
export type ProductId = (typeof productIds)[number];

export interface Product {
    id: ProductId;
    name: string;
    /** The product's own address, without a trailing slash. Its home page is "/" there. */
    origin: `https://${string}`;
    /** Pages exist in both languages: the link goes to / in Indonesian and /en in English. */
    localized?: boolean;
    /** "soon" is listed without a link until the product ships. */
    status: "live" | "soon";
    description: Text;
    /** The product's own legal documents, as paths on its origin, shown in the footer's Legal group on its pages. */
    legal: readonly Link[];
}

export const products: readonly Product[] = [
    {
        description: {
            en: "Your website, marketing, go-to-market and MVP handled every month, for founders with no hours left for them.",
            id: "Website, marketing, go-to-market, sampai MVP dikerjain tiap bulan, buat founder yang ga punya jam buat ngurusinnya.",
        },
        id: "studio",
        legal: [
            {
                href: {
                    en: "/en/privacy-policy",
                    id: "/kebijakan-privasi",
                },
                id: "privacy",
                label: { en: "Privacy Policy", id: "Kebijakan Privasi" },
            },
            {
                href: {
                    en: "/en/terms-of-service",
                    id: "/syarat-ketentuan",
                },
                id: "terms",
                label: { en: "Terms of Service", id: "Syarat & Ketentuan" },
            },
            {
                href: {
                    en: "/en/data-processing-agreement",
                    id: "/perjanjian-pemrosesan-data",
                },
                id: "dpa",
                label: {
                    en: "Data Processing Agreement",
                    id: "Perjanjian Pemrosesan Data",
                },
            },
        ],
        localized: true,
        name: "Dot Dev Studio",
        origin: "https://studio.azvya.dev",
        status: "live",
    },
    {
        description: {
            en: "Pick the technology for your app from open benchmark numbers, before your AI agent writes the first line.",
            id: "Pilih teknologi buat app kamu dari angka benchmark yang terbuka, sebelum agent AI kamu nulis baris pertama.",
        },
        id: "saitobench",
        legal: [
            {
                href: {
                    en: "/en/privacy/",
                    id: "/privacy/",
                },
                id: "privacy",
                label: { en: "Privacy Policy", id: "Kebijakan Privasi" },
            },
        ],
        localized: true,
        name: "Saitobench",
        origin: "https://saitobench.azvya.dev",
        status: "live",
    },
    {
        description: {
            en: "The basics and fundamentals of code, learned fast, so you understand what your AI agent writes.",
            id: "Dasar dan fundamental coding, dipelajari cepat, biar kamu ngerti apa yang ditulis agent AI kamu.",
        },
        id: "tutoricode",
        legal: [],
        name: "Tutoricode",
        origin: "https://tutoricode.azvya.dev",
        status: "soon",
    },
];

export interface Link {
    id: string;
    /** A path on the site that owns the link ("/…"), or a full https: or mailto: URL; one per language when they differ. */
    href: string | Text;
    label: Text;
}

export interface LinkGroup {
    id: string;
    title: Text;
    links: readonly Link[];
}

export const EMAIL = "hi@azvya.dev";

/** azvya.dev's own legal documents, for the personal site at / and /en. */
export const brandLegal: readonly Link[] = [
    {
        href: { en: "/en/privacy-policy", id: "/kebijakan-privasi" },
        id: "privacy",
        label: { en: "Privacy Policy", id: "Kebijakan Privasi" },
    },
];

/** Footer groups between the product group and the legal group, in order. */
export const footerGroups: readonly LinkGroup[] = [
    {
        id: "contact",
        links: [
            {
                href: `mailto:${EMAIL}`,
                id: "email",
                label: { en: EMAIL, id: EMAIL },
            },
        ],
        title: { en: "Contact", id: "Kontak" },
    },
];

export const legalTitle: Text = { en: "Legal", id: "Legal" };

/** Labels the components print around the links. */
export const ui = {
    close: { en: "Close menu", id: "Tutup menu" },
    footer: { en: "Footer", id: "Footer" },
    main: { en: "Main", id: "Utama" },
    menu: { en: "Open menu", id: "Buka menu" },
    networkBody: {
        en: "Everything Azvya Erstevan is building, each on its own address.",
        id: "Semua yang lagi dikerjain Azvya Erstevan, masing-masing di alamatnya sendiri.",
    },
    products: { en: "Products", id: "Produk" },
    soon: { en: "soon", id: "segera" },
} satisfies Record<string, Text>;
