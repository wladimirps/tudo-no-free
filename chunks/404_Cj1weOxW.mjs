globalThis.process ??= {};
globalThis.process.env ??= {};
import { r as __exportAll } from "./rolldown-runtime_Dh9938uW.mjs";
import { S as addAttribute, b as maybeRenderHead, d as renderComponent, y as renderTemplate } from "./jsx-runtime_CgUKJyEc.mjs";
import { t as createComponent } from "./astro-component_ChN2wwIh.mjs";
import "./compiler_qXSUE430.mjs";
import { a as getHomePermalink, t as $$Layout } from "./Layout_B76KWGd-.mjs";
// src/pages/404.astro
var _404_exports = /* @__PURE__ */ __exportAll({
	default: () => $$404,
	file: () => $$file,
	url: () => $$url
});
var $$404 = createComponent(($$result, $$props, $$slots) => {
	return renderTemplate`${renderComponent($$result, "Layout", $$Layout, { "metadata": { title: `Error 404` } }, { "default": ($$result) => renderTemplate`${maybeRenderHead($$result)}<section class="flex items-center h-full p-16"><div class="container flex flex-col items-center justify-center px-5 mx-auto my-8"><div class="max-w-md text-center"><h2 class="mb-8 font-bold text-9xl"><span class="sr-only">Error</span><span class="text-primary">404</span></h2><p class="text-3xl font-semibold md:text-3xl">Sorry, we couldn't find this page.</p><p class="mt-4 mb-8 text-lg text-muted dark:text-slate-400">But don't worry, you can find plenty of other things on our homepage.</p><a rel="noopener noreferrer"${addAttribute(getHomePermalink(), "href")} class="btn ml-4">Back to homepage</a></div></div></section>` })}`;
}, "/Users/mac/Documents/Projects/lifestyle/mkt/tudonofree/site/src/pages/404.astro", void 0);
var $$file = "/Users/mac/Documents/Projects/lifestyle/mkt/tudonofree/site/src/pages/404.astro";
var $$url = "/404";
// \0virtual:astro:page:src/pages/404@_@astro
var page = () => _404_exports;
export { page };
