import { describe, expect, test } from "bun:test";
import {
    BRAND,
    footerGroups,
    langs,
    legalLinks,
    ORIGIN,
    productIds,
    products,
    ui,
} from "../src/data.ts";
import {
    footerLinks,
    homeLink,
    hrefOf,
    networkMenu,
    productLinks,
} from "../src/resolve.ts";

const allLinks = footerGroups.flatMap((group) => group.links);

function filled(text: Record<string, string>) {
    return langs.every((lang) => (text[lang] ?? "").trim().length > 0);
}

describe("data shape", () => {
    test("product ids are unique and match productIds", () => {
        const ids = products.map((p) => p.id);
        expect(new Set(ids).size).toBe(ids.length);
        expect([...ids].sort()).toEqual([...productIds].sort());
    });

    test("product paths are unique paths under azvya.dev", () => {
        const paths = products.map((p) => p.path);
        expect(new Set(paths).size).toBe(paths.length);
        for (const path of paths) {
            expect(path).toMatch(/^\/[a-z0-9-]+\/?$/);
            expect(new URL(path, ORIGIN).origin).toBe(ORIGIN);
        }
    });

    test("every product has a capitalised name and an EN and ID description", () => {
        expect(products.map((p) => p.name)).toEqual([
            "Dot Dev Studio",
            "Saitobench",
            "Lean Coding",
        ]);
        for (const product of products) {
            expect(product.name).toMatch(/^[A-Z]/);
            expect(filled(product.description)).toBe(true);
        }
    });

    test("footer group and link ids are unique", () => {
        const groups = ["products", ...footerGroups.map((g) => g.id)];
        expect(new Set(groups).size).toBe(groups.length);
        const ids = allLinks.map((l) => l.id);
        expect(new Set(ids).size).toBe(ids.length);
    });

    test("every link is a path, an https URL or a mailto", () => {
        for (const link of allLinks)
            expect(link.href).toMatch(/^(\/[^/]|\/$|https:\/\/|mailto:)/);
    });

    test("every title, label and ui string is present in EN and ID", () => {
        for (const group of footerGroups)
            expect(filled(group.title)).toBe(true);
        for (const link of allLinks) expect(filled(link.label)).toBe(true);
        for (const text of Object.values(ui)) expect(filled(text)).toBe(true);
    });

    test("the legal group lists the three legal documents", () => {
        expect(legalLinks.map((l) => l.id)).toEqual([
            "privacy",
            "terms",
            "dpa",
        ]);
        expect(footerGroups.find((g) => g.id === "legal")?.links).toEqual(
            legalLinks,
        );
    });
});

describe("resolving links", () => {
    test("paths resolve against https://azvya.dev, full URLs stay", () => {
        expect(hrefOf("/kebijakan-privasi")).toBe(
            "https://azvya.dev/kebijakan-privasi",
        );
        expect(hrefOf("/kebijakan-privasi", "")).toBe("/kebijakan-privasi");
        expect(hrefOf("mailto:hi@azvya.dev")).toBe("mailto:hi@azvya.dev");
    });

    test("products always link to the full URL and reload, from any origin", () => {
        for (const origin of [undefined, ""]) {
            for (const link of productLinks({ lang: "en", origin })) {
                const product = products.find((p) => p.id === link.id);
                if (product?.status === "live") {
                    expect(link.href).toBe(`${ORIGIN}${product.path}`);
                    expect(link.reload).toBe(true);
                } else expect(link.href).toBeNull();
            }
        }
    });

    test("only the current product is marked current", () => {
        const links = productLinks({ current: "saitobench", lang: "id" });
        expect(links.filter((l) => l.current).map((l) => l.id)).toEqual([
            "saitobench",
        ]);
    });

    test("a product that hasn't shipped has no href and a note", () => {
        for (const link of productLinks({ lang: "id" }).filter(
            (l) => l.status === "soon",
        )) {
            expect(link.href).toBeNull();
            expect(link.note).toBe(ui.soon.id);
        }
    });

    test("the azvya.dev app keeps its own pages relative and client-routed", () => {
        expect(homeLink({ lang: "id", origin: "" })).toMatchObject({
            href: "/",
            reload: false,
        });
        const legal = footerLinks({ lang: "id", origin: "" }).find(
            (g) => g.id === "legal",
        );
        expect(legal?.links.map((l) => [l.href, l.reload])).toEqual([
            ["/kebijakan-privasi", false],
            ["/syarat-ketentuan", false],
            ["/perjanjian-pemrosesan-data", false],
        ]);
    });

    test("other products reach azvya.dev pages with a full page load", () => {
        expect(homeLink({ lang: "en" })).toMatchObject({
            href: "https://azvya.dev/",
            reload: true,
        });
        const groups = footerLinks({ current: "saitobench", lang: "en" });
        expect(groups.map((g) => g.id)).toEqual([
            "products",
            "contact",
            "legal",
        ]);
        const legal = groups.find((g) => g.id === "legal");
        expect(legal?.links[0]).toMatchObject({
            href: "https://azvya.dev/kebijakan-privasi",
            label: "Privacy Policy",
            reload: true,
        });
        const email = groups.find((g) => g.id === "contact")?.links[0];
        expect(email).toMatchObject({
            href: "mailto:hi@azvya.dev",
            reload: false,
        });
    });
});

describe("network menu", () => {
    test("is a Products dropdown with the Azvya.dev home as its card and every product as links", () => {
        const menu = networkMenu({ current: "studio", lang: "id", origin: "" });
        expect(menu.label).toBe("Produk");
        expect(networkMenu({ current: "studio", lang: "en" }).label).toBe(
            "Products",
        );
        expect(menu.featured?.title).toBe(BRAND);
        expect(menu.featured).toMatchObject({ href: "/", reload: false });
        expect(menu.columns?.[0]?.links.map((l) => l.label)).toEqual(
            products.map((p) => p.name),
        );
        const studio = menu.columns?.[0]?.links.find(
            (l) => l.label === "Dot Dev Studio",
        );
        expect(studio?.current).toBe(true);
    });

    test("from a product, the home card is the full azvya.dev URL with a reload", () => {
        const menu = networkMenu({ current: "saitobench", lang: "en" });
        expect(menu.featured).toMatchObject({
            href: `${ORIGIN}/`,
            reload: true,
        });
    });
});

describe("localized products", () => {
    test("inside saitobench its link keeps the reader's language", () => {
        for (const lang of langs) {
            const link = productLinks({ current: "saitobench", lang }).find(
                (l) => l.id === "saitobench",
            );
            expect(link?.href).toBe(`${ORIGIN}/${lang}/saitobench/`);
        }
    });

    test("from another product it links to the bare address, which follows the shared language cookie", () => {
        const link = productLinks({ current: "studio", lang: "id" }).find(
            (l) => l.id === "saitobench",
        );
        expect(link?.href).toBe(`${ORIGIN}/saitobench/`);
    });
});
