// The visitor's language, shared by every azvya.dev product. All products live on one host (azvya.dev), so one
// host-wide cookie carries the choice: picking English on saitobench also means English on the next product.
// Products that use Paraglide set `cookieName: LOCALE_COOKIE` so its runtime reads and writes the same cookie.

import { DEFAULT_LANG, type Lang, langs } from "./data.ts";

export const LOCALE_COOKIE = "AZVYA_LOCALE";

/** About 400 days, the longest lifetime browsers keep. */
export const LOCALE_COOKIE_MAX_AGE = 34_560_000;

export function isLang(value: unknown): value is Lang {
    return langs.includes(value as Lang);
}

/** The language of a page address: /en and /en/… are English, every other address is Indonesian (no prefix). */
export function langOfPath(pathname: string): Lang {
    const first = pathname.split("/")[1];
    return isLang(first) && first !== DEFAULT_LANG ? first : DEFAULT_LANG;
}

/** The Set-Cookie / document.cookie value that stores a language for every product. */
export function localeCookie(lang: Lang): string {
    return `${LOCALE_COOKIE}=${lang}; Path=/; Max-Age=${LOCALE_COOKIE_MAX_AGE}; SameSite=Lax`;
}

/** Remembers the visitor's language choice in the browser. Call it when they pick a language. */
export function rememberLocale(lang: Lang): void {
    if (typeof document !== "undefined") document.cookie = localeCookie(lang);
}

/** The language stored in a Cookie header, if any. */
export function localeFromCookie(
    header: string | null | undefined,
): Lang | undefined {
    for (const part of (header ?? "").split(";")) {
        const [name, value] = part.trim().split("=");
        if (name === LOCALE_COOKIE && isLang(value)) return value;
    }
    return undefined;
}

/** The best language for a request: the shared cookie, then Accept-Language, then the fallback. */
export function localeOf(request: Request, fallback: Lang = "en"): Lang {
    const fromCookie = localeFromCookie(request.headers.get("cookie"));
    if (fromCookie) return fromCookie;
    const accepted = (request.headers.get("accept-language") ?? "")
        .split(",")
        .map((part) => {
            const [tag, q] = part.trim().split(";q=");
            return {
                lang: tag.slice(0, 2).toLowerCase(),
                q: q ? Number(q) : 1,
            };
        })
        .filter((x) => isLang(x.lang) && x.q > 0)
        .sort((a, b) => b.q - a.q);
    return (accepted[0]?.lang as Lang | undefined) ?? fallback;
}
