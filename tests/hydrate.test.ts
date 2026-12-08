import { expect, test } from "bun:test";
import { deferHydration } from "../src/hydrate.ts";

const page = `<html><body><div>page</div>
			<script>
				{
					__sveltekit_x = { base: "" };

					const element = document.currentScript.parentElement;

					import("./start.js").then(async (kit) => {
						kit.start(element);
					});
				}
			</script>
		</div>
    </body>
</html>`;

test("the app starts one frame after the first paint, with the boot code unchanged", () => {
    const out = deferHydration(page);
    expect(out).toContain(
        'requestAnimationFrame(() => setTimeout(() => {\n\n\t\t\t\t\timport("./start.js")',
    );
    expect(out.indexOf("const element")).toBeLessThan(
        out.indexOf("requestAnimationFrame"),
    );
    // Still valid JavaScript.
    const script = out.slice(
        out.indexOf("<script>") + 8,
        out.indexOf("</script>"),
    );
    expect(() => new Function(script)).not.toThrow();
});

test("a page whose boot script changed shape fails the build instead of shipping without the app", () => {
    expect(() =>
        deferHydration(
            "<html><body><script>__sveltekit_x = {}; boot()</script></body></html>",
        ),
    ).toThrow(/boot script changed shape/);
    // A page rendered without the app (csr = false) has nothing to defer.
    const noCsr = "<html><body><p>static</p></body></html>";
    expect(deferHydration(noCsr)).toBe(noCsr);
    expect(deferHydration("<p>partial chunk</p>")).toBe("<p>partial chunk</p>");
});

test("a boot script carrying a CSP nonce is deferred too", () => {
    const out = deferHydration(
        page.replace("<script>", '<script nonce="abc">'),
    );
    expect(out).toContain('<script nonce="abc">');
    expect(out).toContain("requestAnimationFrame(() => setTimeout(() => {");
});
