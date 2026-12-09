globalThis.process ??= {};
globalThis.process.env ??= {};
import { r as __exportAll } from "./rolldown-runtime_Dh9938uW.mjs";
import { S as addAttribute, b as maybeRenderHead, d as renderComponent, y as renderTemplate } from "./jsx-runtime_CgUKJyEc.mjs";
import { t as createComponent } from "./astro-component_ChN2wwIh.mjs";
import "./compiler_qXSUE430.mjs";
import { i as getEmDashCollection } from "./query-DdNytDXQ_C9hZDZUH.mjs";
import { t as $$PageLayout } from "./PageLayout_BeSfRDkq.mjs";
// src/pages/blog/index.astro
var blog_exports = /* @__PURE__ */ __exportAll({
	default: () => $$Index,
	file: () => $$file,
	url: () => $$url
});
var $$Index = createComponent(async ($$result, $$props, $$slots) => {
	const Astro = $$result.createAstro($$props, $$slots);
	const metadata = {
		title: "Comparativos — Tudo no Free",
		description: "Os melhores aplicativos open source do GitHub, reunidos em um só lugar."
	};
	const result = await getEmDashCollection("posts", {
		status: "published",
		orderBy: { published_at: "desc" },
		limit: 20
	});
	const posts = result.entries;
	const categoria = Astro.url.searchParams.get("categoria");
	const categoriaLabel = categoria ? posts.flatMap((post) => post.data.terms?.category || []).find((t) => t.slug === categoria)?.label : null;
	const postsFiltrados = categoria ? posts.filter((post) => (post.data.terms?.category || []).some((t) => t.slug === categoria)) : posts;
	const fetchError = result.error?.message ?? null;
	return renderTemplate`${renderComponent($$result, "Layout", $$PageLayout, { "metadata": metadata }, { "default": ($$result) => renderTemplate`${maybeRenderHead($$result)}<section class="px-4 py-16 sm:px-6 mx-auto lg:px-8 lg:py-20 max-w-4xl"><div class="mb-10 text-center"><h1 class="text-4xl md:text-5xl font-bold leading-tighter tracking-tighter mb-4">Comparativos</h1>${categoria && renderTemplate`<p class="text-lg mt-2">Mostrando posts da categoria <strong>${categoriaLabel ?? categoria}</strong> · <a href="/blog" class="text-primary dark:text-blue-400 hover:underline">ver todos</a></p>`}<p class="text-xl text-muted dark:text-slate-400">Os melhores aplicativos open source do GitHub, reunidos em um só lugar.</p></div>${fetchError && renderTemplate`<div class="p-4 mb-8 rounded-lg bg-red-50 dark:bg-red-900/20 text-red-700 dark:text-red-400"><p>Não foi possível carregar os posts: ${fetchError}</p></div>`}${postsFiltrados.length === 0 && !fetchError && renderTemplate`<div class="text-center text-muted dark:text-slate-400 py-12"><p class="text-lg">Nenhum post publicado ainda. Volte em breve!</p></div>`}<div class="grid gap-8 md:grid-cols-2">${postsFiltrados.map((post) => {
		const postSlug = post.data.slug ?? post.id;
		const img = typeof post.data.featured_image === "object" ? post.data.featured_image?.url : post.data.featured_image;
		return renderTemplate`<article class="flex flex-col bg-white dark:bg-slate-800 rounded-xl shadow-md overflow-hidden hover:shadow-lg transition-shadow">${img && renderTemplate`<img${addAttribute(img, "src")}${addAttribute(post.data.title ?? "", "alt")} class="w-full h-48 object-cover" loading="lazy">`}<div class="flex flex-col flex-1 p-6">${post.data.terms?.category?.[0]?.label && renderTemplate`<span class="cat-badge" style="align-self:flex-start;margin-bottom:.5rem">${post.data.terms.category[0].label}</span>`}<h2 class="text-xl font-bold mb-2"><a${addAttribute(`/blog/${postSlug}`, "href")} class="hover:text-primary dark:hover:text-blue-400 transition-colors">${post.data.title ?? postSlug}</a></h2>${post.data.excerpt && renderTemplate`<p class="text-muted dark:text-slate-400 text-sm flex-1 mb-4">${post.data.excerpt}</p>`}${(post.data.free_app_name || post.data.paid_app_name) && renderTemplate`<p class="vs-note" style="margin-top:.25rem;margin-bottom:1rem"><span class="free-name">${post.data.free_app_name ?? ""}</span>${post.data.free_app_name && post.data.paid_app_name ? " no lugar de " : ""}<span class="paid-name">${post.data.paid_app_name ?? ""}</span></p>`}<a${addAttribute(`/blog/${postSlug}`, "href")} class="text-primary dark:text-blue-400 text-sm font-medium hover:underline mt-auto">Ler mais →</a></div></article>`;
	})}</div></section>` })}`;
}, "/Users/mac/Documents/Projects/lifestyle/mkt/tudonofree/site/src/pages/blog/index.astro", void 0);
var $$file = "/Users/mac/Documents/Projects/lifestyle/mkt/tudonofree/site/src/pages/blog/index.astro";
var $$url = "/blog";
// \0virtual:astro:page:src/pages/blog/index@_@astro
var page = () => blog_exports;
export { page };
