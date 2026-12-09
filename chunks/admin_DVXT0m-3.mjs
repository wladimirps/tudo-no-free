globalThis.process ??= {};
globalThis.process.env ??= {};
import { r as __exportAll } from "./rolldown-runtime_Dh9938uW.mjs";
import { t as createComponent } from "./astro-component_ChN2wwIh.mjs";
import { t as createAstro } from "./compiler_qXSUE430.mjs";
// src/pages/admin.astro
var admin_exports = /* @__PURE__ */ __exportAll({
	default: () => $$Admin,
	file: () => $$file,
	prerender: () => false,
	url: () => $$url
});
createAstro("https://apps.tudonofree.com");
var $$Admin = createComponent(($$result, $$props, $$slots) => {
	const Astro = $$result.createAstro($$props, $$slots);
	Astro.self = $$Admin;
	return Astro.redirect("/_emdash/admin", 302);
}, "/Users/mac/Documents/Projects/lifestyle/mkt/tudonofree/site/src/pages/admin.astro", void 0);
var $$file = "/Users/mac/Documents/Projects/lifestyle/mkt/tudonofree/site/src/pages/admin.astro";
var $$url = "/admin";
// \0virtual:astro:page:src/pages/admin@_@astro
var page = () => admin_exports;
export { page };
