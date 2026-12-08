// The azvya.dev network: every product, the footer link groups and the legal documents. This file is the only
// place a product, footer link or legal page is added; each app picks the change up by bumping the tag it installs.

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
}

export const products: readonly Product[] = [
    {
        description: {
            en: "Websites, marketing and data integration for your business, on a monthly retainer.",
            id: "Website, marketing, dan integrasi data buat bisnis kamu, dengan retainer bulanan.",
        },
        id: "studio",
        name: "Dot Dev Studio",
        path: "/studio",
        status: "live",
    },
    {
        description: {
            en: "An open source benchmark of web frameworks under the same load on the same small box.",
            id: "Benchmark open source framework web dengan beban dan mesin yang sama.",
        },
        id: "saitobench",
        localized: true,
        name: "Saitobench",
        path: "/saitobench/",
        status: "live",
    },
    {
        // @todo Replace with the real one-line description before leancoding goes live.
        description: { en: "Coming soon.", id: "Segera hadir." },
        id: "leancoding",
        name: "Lean Coding",
        path: "/leancoding/",
        status: "soon",
    },
];

export interface Link {
    id: string;
    /** A path under azvya.dev ("/…"), or a full https: or mailto: URL. */
    href: string;
    label: Text;
}

export interface LinkGroup {
    id: string;
    title: Text;
    links: readonly Link[];
}

export const EMAIL = "hi@azvya.dev";

export const legalLinks: readonly Link[] = [
    {
        href: "/kebijakan-privasi",
        id: "privacy",
        label: { en: "Privacy Policy", id: "Kebijakan Privasi" },
    },
    {
        href: "/syarat-ketentuan",
        id: "terms",
        label: { en: "Terms of Service", id: "Syarat & Ketentuan" },
    },
    {
        href: "/perjanjian-pemrosesan-data",
        id: "dpa",
        label: {
            en: "Data Processing Agreement",
            id: "Perjanjian Pemrosesan Data",
        },
    },
];

/** Footer groups after the product group, in order. */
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
    {
        id: "legal",
        links: legalLinks,
        title: { en: "Legal", id: "Legal" },
    },
];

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
