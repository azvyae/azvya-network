import { describe, expect, test } from "bun:test";
import {
    BRAND,
    brandLegal,
    footerGroups,
    langs,
    localePath,
    ORIGIN,
    productIds,
    products,
    ui,
} from "../src/data.ts";
import {
    footerLinks,
    homeLink,
    hrefIn,
    hrefOf,
    legalOf,
    networkMenu,
    productLinks,
} from "../src/resolve.ts";

const allLinks = [
    ...footerGroups.flatMap((group) => group.links),
    ...brandLegal,
    ...products.flatMap((p) => p.legal),
];
const hrefs = (href: string | Record<string, string>) =>
    typeof href === "string" ? [href] : langs.map((lang) => href[lang]);

function filled(text: Record<string, string>) {
    return langs.every((lang) => (text[lang] ?? "").trim().length > 0);
}

describe("data shape", () => {
    test("product ids are unique and match productIds", () => {
        const ids = products.map((p) => p.id);
        expect(new Set(ids).size).toBe(ids.length);
        expect([...ids].sort()).toEqual([...productIds].sort());
    });

    test("every product has its own address under azvya.dev, none on azvya.dev itself", () => {
        const origins = products.map((p) => p.origin);
        expect(new Set(origins).size).toBe(origins.length);
        for (const product of products) {
            expect(product.origin).toBe(`https://${product.id}.azvya.dev`);
            expect(product.origin).not.toBe(ORIGIN);
        }
    });

    test("every product has a capitalised name and an EN and ID description", () => {
        expect(products.map((p) => p.name)).toEqual([
            "Dot Dev Studio",
            "Saitobench",
            "Tutoricode",
        ]);
        for (const product of products) {
            expect(product.name).toMatch(/^[A-Z]/);
            expect(filled(product.description)).toBe(true);
        }
    });

    test("footer group ids are unique, and link ids are unique within a group", () => {
        const groups = ["products", ...footerGroups.map((g) => g.id), "legal"];
        expect(new Set(groups).size).toBe(groups.length);
        for (const links of [
            ...footerGroups.map((g) => g.links),
            brandLegal,
            ...products.map((p) => p.legal),
        ]) {
            const ids = links.map((l) => l.id);
            expect(new Set(ids).size).toBe(ids.length);
        }
    });

    test("every link is a path, an https URL or a mailto, in every language", () => {
        for (const link of allLinks)
            for (const href of hrefs(link.href))
                expect(href).toMatch(/^(\/[^/]|\/$|https:\/\/|mailto:)/);
    });

    test("every title, label and ui string is present in EN and ID", () => {
        for (const group of footerGroups)
            expect(filled(group.title)).toBe(true);
        for (const link of allLinks) expect(filled(link.label)).toBe(true);
        for (const text of Object.values(ui)) expect(filled(text)).toBe(true);
    });

    test("each product keeps its legal documents as paths on its own address, azvya.dev under / and /en", () => {
        for (const product of products)
            for (const link of product.legal)
                for (const href of hrefs(link.href)) {
                    expect(href).toMatch(/^\/[a-z]/);
                    expect(href).not.toContain(product.id);
                }
        expect(
            products.find((p) => p.id === "studio")?.legal.map((l) => l.id),
        ).toEqual(["privacy", "terms", "dpa"]);
        expect(brandLegal.map((l) => hrefIn(l.href, "id"))).toEqual([
            "/kebijakan-privasi",
        ]);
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
            for (const link of productLinks({ lang: "id", origin })) {
                const product = products.find((p) => p.id === link.id);
                if (product?.status === "live") {
                    expect(link.href).toBe(`${product.origin}/`);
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

    test("the azvya.dev app keeps its own pages relative and client-routed, with the brand's legal documents", () => {
        expect(homeLink({ lang: "id", origin: "" })).toMatchObject({
            href: "/",
            reload: false,
        });
        const legal = footerLinks({ lang: "en", origin: "" }).find(
            (g) => g.id === "legal",
        );
        expect(legal?.links.map((l) => [l.href, l.reload])).toEqual([
            ["/en/privacy-policy", false],
        ]);
        expect(legalOf()).toBe(brandLegal);
    });

    test("each product's footer shows its own legal documents, or none", () => {
        const studio = footerLinks({ current: "studio", lang: "id" }).find(
            (g) => g.id === "legal",
        );
        expect(studio?.links.map((l) => l.href)).toEqual([
            "/kebijakan-privasi",
            "/syarat-ketentuan",
            "/perjanjian-pemrosesan-data",
        ]);
        expect(studio?.links.every((l) => l.reload === false)).toBe(true);
        expect(
            footerLinks({ current: "studio", lang: "en" })
                .find((g) => g.id === "legal")
                ?.links.map((l) => l.href),
        ).toEqual([
            "/en/privacy-policy",
            "/en/terms-of-service",
            "/en/data-processing-agreement",
        ]);
        expect(
            footerLinks({ current: "tutoricode", lang: "en" }).map((g) => g.id),
        ).toEqual(["products", "contact"]);
    });

    test("other products reach azvya.dev pages with a full page load", () => {
        expect(homeLink({ lang: "en" })).toMatchObject({
            href: "https://azvya.dev/en",
            reload: true,
        });
        const groups = footerLinks({ current: "saitobench", lang: "en" });
        expect(groups.map((g) => g.id)).toEqual([
            "products",
            "contact",
            "legal",
        ]);
        const legal = groups.find((g) => g.id === "legal");
        expect(legal?.links).toEqual([
            expect.objectContaining({
                href: "/en/privacy/",
                label: "Privacy Policy",
                reload: false,
            }),
        ]);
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
            href: `${ORIGIN}/en`,
            reload: true,
        });
    });
});

describe("localized products", () => {
    test("link to their page in the reader's language: bare in Indonesian, /en first in English", () => {
        for (const current of [undefined, "studio", "saitobench"] as const) {
            const link = (lang: "en" | "id") =>
                productLinks({ current, lang }).find(
                    (l) => l.id === "saitobench",
                )?.href;
            expect(link("id")).toBe("https://saitobench.azvya.dev/");
            expect(link("en")).toBe("https://saitobench.azvya.dev/en");
        }
    });

    test("localePath leaves Indonesian bare and puts English under /en", () => {
        expect(localePath("/", "id")).toBe("/");
        expect(localePath("/", "en")).toBe("/en");
        expect(localePath("/kalkulator", "id")).toBe("/kalkulator");
        expect(localePath("/kalkulator", "en")).toBe("/en/kalkulator");
    });
});
