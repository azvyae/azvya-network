// The azvya.dev network: every product, the footer link groups and each one's legal documents. This file is the
// only place a product, footer link or legal page is added; each app picks the change up by bumping the tag it
// installs. Every product is its own service with its own legal documents; Azvya.dev itself (the brand pages
// at /en and /id) has its own privacy policy.

export const langs = ["en", "id"] as const;
export type Lang = (typeof langs)[number];
export type Text = Record<Lang, string>;

/** Every product lives under this origin, each on its own path. */
export const ORIGIN = "https://azvya.dev";

/** The company name as people read it: capitalised, never "azvya.dev" in running text or menus. */
export const BRAND = "Azvya.dev";

export const productIds = ["studio", "saitobench", "leancoding"] as const;
export type ProductId = (typeof productIds)[number];

export interface Product {
    id: ProductId;
    name: string;
    /** Path under azvya.dev, starting with "/". */
    path: `/${string}`;
    /** Pages sit under a locale prefix: the link goes to /<lang><path> in the page's language. */
    localized?: boolean;
    /** "soon" is listed without a link until the product ships. */
    status: "live" | "soon";
    description: Text;
    /** The product's own legal documents, shown in the footer's Legal group on its pages. */
    legal: readonly Link[];
}

export const products: readonly Product[] = [
    {
        description: {
            en: "Websites, marketing and data integration for your business, on a monthly retainer.",
            id: "Website, marketing, dan integrasi data buat bisnis kamu, dengan retainer bulanan.",
        },
        id: "studio",
        legal: [
            {
                href: "/studio/kebijakan-privasi",
                id: "privacy",
                label: { en: "Privacy Policy", id: "Kebijakan Privasi" },
            },
            {
                href: "/studio/syarat-ketentuan",
                id: "terms",
                label: { en: "Terms of Service", id: "Syarat & Ketentuan" },
            },
            {
                href: "/studio/perjanjian-pemrosesan-data",
                id: "dpa",
                label: {
                    en: "Data Processing Agreement",
                    id: "Perjanjian Pemrosesan Data",
                },
            },
        ],
        localized: true,
        name: "Dot Dev Studio",
        path: "/studio",
        status: "live",
    },
    {
        description: {
            en: "Pick the tech stack for your vibe-coded app from web frameworks measured under the same load on the same small box.",
            id: "Pilih tech stack buat app vibe coding kamu dari framework web yang diuji dengan beban dan mesin yang sama.",
        },
        id: "saitobench",
        legal: [
            {
                href: {
                    en: "/en/saitobench/privacy/",
                    id: "/id/saitobench/privacy/",
                },
                id: "privacy",
                label: { en: "Privacy Policy", id: "Kebijakan Privasi" },
            },
        ],
        localized: true,
        name: "Saitobench",
        path: "/saitobench/",
        status: "live",
    },
    {
        // @todo Replace with the real one-line description before leancoding goes live.
        description: { en: "Coming soon.", id: "Segera hadir." },
        id: "leancoding",
        legal: [],
        name: "Lean Coding",
        path: "/leancoding/",
        status: "soon",
    },
];

export interface Link {
    id: string;
    /** A path under azvya.dev ("/…"), or a full https: or mailto: URL; one per language when they differ. */
    href: string | Text;
    label: Text;
}

export interface LinkGroup {
    id: string;
    title: Text;
    links: readonly Link[];
}

export const EMAIL = "hi@azvya.dev";

/** Azvya.dev's own legal documents, for the brand pages at /en and /id. */
export const brandLegal: readonly Link[] = [
    {
        href: { en: "/en/privacy-policy", id: "/id/kebijakan-privasi" },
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
        en: "Azvya.dev builds and runs its own products, each on its own path.",
        id: "Produk buatan Azvya.dev sendiri, dibangun dan dijalankan langsung, masing-masing di path sendiri.",
    },
    products: { en: "Products", id: "Produk" },
    soon: { en: "soon", id: "segera" },
} satisfies Record<string, Text>;
