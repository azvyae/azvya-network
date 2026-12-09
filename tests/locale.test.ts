import { describe, expect, test } from "bun:test";
import {
    LOCALE_COOKIE,
    langOfPath,
    localeCookie,
    localeFromCookie,
    localeOf,
} from "../src/locale.ts";

const req = (headers: Record<string, string>) =>
    new Request("https://azvya.dev/saitobench/", { headers });

describe("shared locale cookie", () => {
    test("is host-wide and long-lived", () => {
        expect(localeCookie("id")).toBe(
            `${LOCALE_COOKIE}=id; Path=/; Max-Age=34560000; SameSite=Lax`,
        );
    });

    test("reads only a known language from the cookie header", () => {
        expect(localeFromCookie(`a=1; ${LOCALE_COOKIE}=id; b=2`)).toBe("id");
        expect(localeFromCookie(`${LOCALE_COOKIE}=fr`)).toBeUndefined();
        expect(localeFromCookie(null)).toBeUndefined();
    });

    test("prefers the cookie, then Accept-Language, then the fallback", () => {
        expect(
            localeOf(
                req({
                    "accept-language": "id-ID,id;q=0.9",
                    cookie: `${LOCALE_COOKIE}=en`,
                }),
            ),
        ).toBe("en");
        expect(localeOf(req({ "accept-language": "fr;q=1, id;q=0.5" }))).toBe(
            "id",
        );
        expect(localeOf(req({}), "id")).toBe("id");
        expect(localeOf(req({ "accept-language": "de" }))).toBe("en");
    });
});

describe("langOfPath", () => {
    test("/en is English, every other address Indonesian", () => {
        expect(langOfPath("/en")).toBe("en");
        expect(langOfPath("/en/studio/kalkulator")).toBe("en");
        expect(langOfPath("/")).toBe("id");
        expect(langOfPath("/studio")).toBe("id");
        expect(langOfPath("/entah")).toBe("id");
    });
});
