globalThis.process ??= {};
globalThis.process.env ??= {};
import { r as __exportAll } from "./rolldown-runtime_Dh9938uW.mjs";
import { b as maybeRenderHead, d as renderComponent, p as Fragment, y as renderTemplate } from "./jsx-runtime_CgUKJyEc.mjs";
import { t as createComponent } from "./astro-component_ChN2wwIh.mjs";
import { t as createAstro } from "./compiler_qXSUE430.mjs";
import { a as getEmDashEntry } from "./query-DdNytDXQ_C9hZDZUH.mjs";
import { t as $$PortableText } from "./components_DUHD7ENk.mjs";
import { t as $$PageLayout } from "./PageLayout_BeSfRDkq.mjs";
// src/pages/[slug].astro
var _slug__exports = /* @__PURE__ */ __exportAll({
	default: () => $$Slug,
	file: () => $$file,
	prerender: () => false,
	url: () => $$url
});
createAstro("https://apps.tudonofree.com");
var $$Slug = createComponent(async ($$result, $$props, $$slots) => {
	const Astro = $$result.createAstro($$props, $$slots);
	Astro.self = $$Slug;
	const { slug } = Astro.params;
	if (!slug) return new Response(null, { status: 404 });
	const { entry: page, error } = await getEmDashEntry("pages", slug);
	if (!page && !error) return Astro.rewrite("/404");
	const metadata = page ? { title: page.data.title ?? slug } : { title: "Página não encontrada" };
	return renderTemplate`${renderComponent($$result, "Layout", $$PageLayout, { "metadata": metadata }, { "default": ($$result) => renderTemplate`${maybeRenderHead($$result)}<section class="px-4 py-16 sm:px-6 mx-auto lg:px-8 lg:py-20 max-w-3xl">${error && renderTemplate`<div class="p-4 mb-8 rounded-lg bg-red-50 dark:bg-red-900/20 text-red-700 dark:text-red-400"><p>Erro ao carregar página: ${error.message}</p></div>`}${page && renderTemplate`${renderComponent($$result, "Fragment", Fragment, {}, { "default": ($$result) => renderTemplate`<h1 class="text-4xl md:text-5xl font-bold leading-tighter tracking-tighter mb-8">${page.data.title ?? slug}</h1><div class="prose dark:prose-invert max-w-none">${renderComponent($$result, "PortableText", $$PortableText, { "value": page.data.content })}</div>` })}`}</section>` })}`;
}, "/Users/mac/Documents/Projects/lifestyle/mkt/tudonofree/site/src/pages/[slug].astro", void 0);
var $$file = "/Users/mac/Documents/Projects/lifestyle/mkt/tudonofree/site/src/pages/[slug].astro";
var $$url = "/[slug]";
// \0virtual:astro:page:src/pages/[slug]@_@astro
var page = () => _slug__exports;
export { page };
