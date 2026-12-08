// Starting the app after the first paint. Every azvya.dev product renders its pages on the server and they read
// fine without JavaScript; the app only adds menus, forms and motion. So it shouldn't compete with the first
// paint: SvelteKit's boot script is wrapped to run one frame after the page is painted. Pair it with
// `preload: ({ type }) => type === "css" || type === "font"` in `resolve`, so no script is fetched before then.
//
//     transformPageChunk: ({ done, html }) => (done ? deferHydration(html) : html)

const BOOT =
    /(<script(?: nonce="[^"]*")?>\s*\{[\s\S]*?const element = document\.currentScript\.parentElement;)([\s\S]*?)(\}\s*<\/script>)/;

/**
 * The page with SvelteKit's boot script deferred until after the first paint. A page without one (`csr = false`)
 * is returned as is; a boot script this doesn't recognise throws, so a SvelteKit upgrade fails tests and builds
 * instead of shipping pages that never start.
 */
export function deferHydration(html: string): string {
    if (!html.includes("</body>") || !html.includes("__sveltekit_"))
        return html;
    if (!BOOT.test(html))
        throw new Error(
            "deferHydration: SvelteKit's boot script changed shape; update azvya-network/hydrate",
        );
    return html.replace(
        BOOT,
        (_, head: string, body: string, tail: string) =>
            `${head}\nrequestAnimationFrame(() => setTimeout(() => {${body}}));\n${tail}`,
    );
}
