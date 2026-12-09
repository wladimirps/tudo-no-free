globalThis.process ??= {};
globalThis.process.env ??= {};
import { r as __exportAll } from "./rolldown-runtime_Dh9938uW.mjs";
import { S as addAttribute, b as maybeRenderHead, d as renderComponent, p as Fragment, y as renderTemplate } from "./jsx-runtime_CgUKJyEc.mjs";
import { t as createComponent } from "./astro-component_ChN2wwIh.mjs";
import { t as createAstro } from "./compiler_qXSUE430.mjs";
import { a as getEmDashEntry } from "./query-DdNytDXQ_C9hZDZUH.mjs";
import { t as $$PortableText } from "./components_DUHD7ENk.mjs";
import { t as $$PageLayout } from "./PageLayout_BeSfRDkq.mjs";
// src/pages/blog/[slug].astro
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
	if (!slug) return Astro.redirect("/blog");
	const { entry: post, error } = await getEmDashEntry("posts", slug);
	if (!post && !error) return Astro.redirect("/blog");
	const imageUrl = typeof post?.data.featured_image === "object" ? post?.data.featured_image?.url : post?.data.featured_image;
	const metadata = post ? {
		title: post.data.title ?? slug,
		description: post.data.excerpt
	} : { title: "Post não encontrado" };
	return renderTemplate`${renderComponent($$result, "Layout", $$PageLayout, { "metadata": metadata }, { "default": ($$result) => renderTemplate`${maybeRenderHead($$result)}<section class="px-4 py-16 sm:px-6 mx-auto lg:px-8 lg:py-20 max-w-3xl">${error && renderTemplate`<div class="p-4 mb-8 rounded-lg bg-red-50 dark:bg-red-900/20 text-red-700 dark:text-red-400"><p>Erro ao carregar post: ${error.message}</p><a href="/blog" class="underline mt-2 inline-block">← Voltar ao blog</a></div>`}${post && renderTemplate`${renderComponent($$result, "Fragment", Fragment, {}, { "default": ($$result) => renderTemplate`<a href="/blog" class="text-primary dark:text-blue-400 text-sm hover:underline mb-6 inline-block">← Blog</a>${post.data.terms?.category?.[0]?.label && renderTemplate`<div style="margin-bottom:.75rem"><span class="cat-badge">${post.data.terms.category[0].label}</span></div>`}${imageUrl && renderTemplate`<img${addAttribute(imageUrl, "src")}${addAttribute(post.data.title ?? "", "alt")} class="w-full rounded-xl mb-8 object-cover max-h-96" loading="eager">`}<h1 class="text-4xl md:text-5xl font-bold leading-tighter tracking-tighter mb-4">${post.data.title ?? slug}</h1>${post.data.excerpt && renderTemplate`<p class="text-xl text-muted dark:text-slate-400 mb-8 border-l-4 border-primary pl-4">${post.data.excerpt}</p>`}${post.data.paid_app_name && post.data.free_app_name && renderTemplate`<div class="vs-card mb-8"><div class="vs-panel vs-panel-pago"><span class="badge-pago">Versão paga</span><div class="vs-name">${post.data.paid_app_name}</div>${post.data.paid_app_price && renderTemplate`<div class="vs-price">${post.data.paid_app_price}</div>`}${post.data.paid_app_url && renderTemplate`<div class="vs-actions"><a${addAttribute(post.data.paid_app_url, "href")} class="btn-vs btn-pago" target="_blank" rel="noopener">Ver o app pago</a></div>`}</div><div class="vs-badge">VS</div><div class="vs-panel vs-panel-gratis"><span class="badge-gratis">Uso grátis</span><div class="vs-name">${post.data.free_app_name}</div>${post.data.free_app_license && renderTemplate`<div class="vs-note">Licença: ${post.data.free_app_license}</div>`}<div class="vs-actions">${post.data.free_app_github && renderTemplate`<a${addAttribute(post.data.free_app_github, "href")} class="btn-vs btn-gratis" target="_blank" rel="noopener">Ver no GitHub</a>`}${post.data.free_app_download && renderTemplate`<a${addAttribute(post.data.free_app_download, "href")} class="btn-vs btn-ghost" target="_blank" rel="noopener">Baixar grátis</a>`}</div></div></div>`}<div class="prose dark:prose-invert max-w-none">${renderComponent($$result, "PortableText", $$PortableText, { "value": post.data.content })}</div>` })}`}</section>` })}`;
}, "/Users/mac/Documents/Projects/lifestyle/mkt/tudonofree/site/src/pages/blog/[slug].astro", void 0);
var $$file = "/Users/mac/Documents/Projects/lifestyle/mkt/tudonofree/site/src/pages/blog/[slug].astro";
var $$url = "/blog/[slug]";
// \0virtual:astro:page:src/pages/blog/[slug]@_@astro
var page = () => _slug__exports;
export { page };
