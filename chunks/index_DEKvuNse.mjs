globalThis.process ??= {};
globalThis.process.env ??= {};
import { r as __exportAll } from "./rolldown-runtime_Dh9938uW.mjs";
import { C as defineScriptVars, S as addAttribute, b as maybeRenderHead, d as renderComponent, p as Fragment, y as renderTemplate } from "./jsx-runtime_CgUKJyEc.mjs";
import { t as createComponent } from "./astro-component_ChN2wwIh.mjs";
import { t as createAstro } from "./compiler_qXSUE430.mjs";
import { f as renderScript } from "./Layout_B76KWGd-.mjs";
import { i as getEmDashCollection } from "./query-DdNytDXQ_C9hZDZUH.mjs";
import { t as $$PageLayout } from "./PageLayout_BeSfRDkq.mjs";
import { t as $$Hero } from "./Hero_DitrgAYu.mjs";
import { t as $$Features } from "./Features_wzlUUf8K.mjs";
import { t as $$Steps } from "./Steps_Phxyz8mj.mjs";
import { t as $$Content } from "./Content_CinIWxX3.mjs";
import { t as $$Stats } from "./Stats_Bf9lchlk.mjs";
import { t as $$FAQs } from "./FAQs_C2uHD1ay.mjs";
import { t as $$CallToAction } from "./CallToAction_CR1cW242.mjs";
// src/pages/index.astro
var pages_exports = /* @__PURE__ */ __exportAll({
	default: () => $$Index,
	file: () => $$file,
	prerender: () => false,
	url: () => ""
});
createAstro("https://apps.tudonofree.com");
var $$Index = createComponent(async ($$result, $$props, $$slots) => {
	const Astro = $$result.createAstro($$props, $$slots);
	Astro.self = $$Index;
	const empty = { entries: [] };
	const [heroResult, passosResult, servicosResult, autoridadeResult, faqsResult, postsResult, ctaResult] = await Promise.all([
		getEmDashCollection("hero", { limit: 1 }).catch(() => empty),
		getEmDashCollection("passos", { limit: 1 }).catch(() => empty),
		getEmDashCollection("servicos").catch(() => empty),
		getEmDashCollection("autoridade", { limit: 1 }).catch(() => empty),
		getEmDashCollection("faqs").catch(() => empty),
		getEmDashCollection("posts", { limit: 9 }).catch(() => empty),
		getEmDashCollection("cta", { limit: 1 }).catch(() => empty)
	]);
	const h = heroResult.entries[0]?.data ?? {};
	const p = passosResult.entries[0]?.data ?? {};
	const servicos = servicosResult.entries;
	const a = autoridadeResult.entries[0]?.data ?? {};
	const faqs = faqsResult.entries;
	const latestPosts = postsResult.entries;
	const categorias = [];
	latestPosts.forEach((post) => { (post.data.terms?.category || []).forEach((t) => { if (!categorias.some((c) => c.slug === t.slug)) categorias.push(t); }); });
	const cta = ctaResult.entries[0]?.data ?? {};
	const isLanding = false;
	let abVariant = "a";
	if (isLanding) {
		const saved = Astro.cookies.get("ab_hero")?.value;
		abVariant = saved === "a" || saved === "b" ? saved : Math.random() < .5 ? "a" : "b";
		Astro.cookies.set("ab_hero", abVariant, {
			maxAge: 2592e3,
			path: "/",
			sameSite: "lax"
		});
	}
	const heroB = {
		tagline: "APLICATIVOS OPEN SOURCE DO GITHUB",
		titulo: "Os melhores aplicativos open source do GitHub, tudo de graça.",
		subtitulo: "Baixe, instale e use de graça, sem pegadinha."
	};
	const metadata = {
		title: h.titulo ?? "Tudo no Free — Os melhores aplicativos open source do GitHub, tudo de graça",
		ignoreTitleTemplate: true
	};
	return renderTemplate`${renderComponent($$result, "Layout", $$PageLayout, { "metadata": metadata }, {
		"default": ($$result) => renderTemplate`<script>(function(){${defineScriptVars({ abVariant })}window.__AB_VARIANT = abVariant;})();<\/script>${renderComponent($$result, "Hero", $$Hero, {
			"id": "instalar",
			"tagline": abVariant === "b" ? heroB.tagline : h.tagline ?? "100% gratuito · Sem mensalidade · Para sempre",
			"actions": [{
				variant: "primary",
				text: h.cta_texto ?? "Explorar aplicativos",
				href: "/blog",
				icon: "tabler:rocket"
			}, {
				text: "Como funciona",
				href: "#como-funciona"
			}]
		}, {
			"title": ($$result) => renderTemplate`${renderComponent($$result, "Fragment", Fragment, { "slot": "title" }, { "default": ($$result) => renderTemplate`${abVariant === "b" ? heroB.titulo : h.titulo ? h.titulo : renderTemplate`${renderComponent($$result, "Fragment", Fragment, {}, { "default": ($$result) => renderTemplate`Seu site profissional${maybeRenderHead($$result)}<br><span class="text-accent dark:text-white">no ar em minutos</span>,<br>de graça` })}`}` })}`,
			"subtitle": ($$result) => renderTemplate`${renderComponent($$result, "Fragment", Fragment, { "slot": "subtitle" }, { "default": ($$result) => renderTemplate`${abVariant === "b" ? heroB.subtitulo : h.subtitulo ? h.subtitulo : renderTemplate`${renderComponent($$result, "Fragment", Fragment, {}, { "default": ($$result) => renderTemplate`Preencha seus dados, conecte sua conta Cloudflare e pronto.<br>Site publicado com <strong>painel admin para gerenciar seus posts</strong>.<br>Você é dono da infraestrutura — zero mensalidade, para sempre.` })}`}` })}`
		})}${latestPosts.length > 0 && renderTemplate`<section class="px-4 py-16 sm:px-6 mx-auto lg:px-8 lg:py-20 max-w-7xl"><div class="flex items-end justify-between mb-10"><h2 class="text-3xl font-bold tracking-tight sm:text-4xl font-heading">Comparativos recentes</h2><a href="/blog" class="text-primary dark:text-blue-400 hover:underline text-sm font-medium">Ver todos →</a></div><div class="home-layout"><div class="home-posts-grid">${latestPosts.map((post) => {
			const img = typeof post.data.featured_image === "object" ? post.data.featured_image?.url : post.data.featured_image;
			return renderTemplate`<a${addAttribute(`/blog/${post.slug}`, "href")} data-post-card class="group flex flex-col rounded-xl overflow-hidden border border-slate-200 dark:border-slate-700 hover:border-primary dark:hover:border-primary transition-colors">${img && renderTemplate`<div class="h-48 overflow-hidden bg-slate-100 dark:bg-slate-800"><img${addAttribute(img, "src")}${addAttribute(post.data.title ?? "", "alt")} class="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300" loading="lazy"></div>`}<div class="p-5 flex flex-col flex-1">${post.data.terms?.category?.[0]?.label && renderTemplate`<span class="cat-badge" style="align-self:flex-start;margin-bottom:.5rem">${post.data.terms.category[0].label}</span>`}<h3 class="text-base font-bold leading-snug mb-2 dark:text-white group-hover:text-primary transition-colors line-clamp-2">${post.data.title}</h3>${post.data.excerpt && renderTemplate`<p class="text-muted dark:text-slate-400 text-sm flex-1 line-clamp-3">${post.data.excerpt}</p>`}${(post.data.free_app_name || post.data.paid_app_name) && renderTemplate`<p class="vs-note" style="margin-top:.5rem"><span class="free-name">${post.data.free_app_name ?? ""}</span>${post.data.free_app_name && post.data.paid_app_name ? " no lugar de " : ""}<span class="paid-name">${post.data.paid_app_name ?? ""}</span></p>`}<span class="mt-4 text-primary text-sm font-medium">Ler mais →</span></div></a>`;
		})}</div><aside><div class="sidebar-box"><div class="sidebar-title">Buscar no site</div><input id="busca-apps" type="search" placeholder="Buscar aplicativo..." class="search-input"></div><div class="sidebar-box"><div class="sidebar-title">Categorias</div><div style="display:flex;flex-wrap:wrap;gap:.5rem">${categorias.map((t) => renderTemplate`<a${addAttribute(`/blog?categoria=${t.slug}`, "href")} class="cat-badge">${t.label}</a>`)}</div></div></aside></div></section>`}<script>document.getElementById("busca-apps").addEventListener("input",function(e){var q=e.target.value.toLowerCase();document.querySelectorAll("[data-post-card]").forEach(function(c){c.style.display=c.textContent.toLowerCase().indexOf(q)>-1?"":"none";});});<\/script>}${renderComponent($$result, "Steps", $$Steps, {
			"id": "como-funciona",
			"title": p.titulo ?? "Simples assim",
			"items": [
				{
					title: `<span class="font-medium">${p.passo_1_titulo ?? "Navegue pelas categorias"}</span>`,
					description: p.passo_1_descricao ?? "Encontre aplicativos open source do GitHub para o que você precisa.",
					icon: "tabler:forms"
				},
				{
					title: `<span class="font-medium">${p.passo_2_titulo ?? "Veja o projeto no GitHub"}</span>`,
					description: p.passo_2_descricao ?? "Cada aplicativo tem o link para o repositório original, com o código aberto e a documentação do projeto.",
					icon: "tabler:plug-connected"
				},
				{
					title: `<span class="font-medium">${p.passo_3_titulo ?? "Baixe e instale de graça"}</span>`,
					description: p.passo_3_descricao ?? "Instale o aplicativo no seu computador ou celular e use à vontade, sem pagar nada.",
					icon: "tabler:rocket"
				}
			]
		})}${renderComponent($$result, "Stats", $$Stats, {
			"stats": [
				{
					amount: a.stat_1_numero ?? "25+",
					title: a.stat_1_label ?? "anos fazendo sites"
				},
				{
					amount: a.stat_2_numero ?? "200+",
					title: a.stat_2_label ?? "sites sem pagar hospedagem"
				},
				{
					amount: a.stat_3_numero ?? "15",
					title: a.stat_3_label ?? "anos especialista em SEO"
				}
			],
			"countUp": true
		})}${renderComponent($$result, "Features", $$Features, {
			"id": "funcionalidades",
			"tagline": "Funcionalidades",
			"title": "Tudo que você precisa, sem nada que você não precisa",
			"subtitle": "Simples de instalar, fácil de gerenciar, grátis para sempre.",
			"items": servicos.length > 0 ? servicos.map((s) => ({
				title: s.data.titulo ?? "",
				description: s.data.descricao,
				icon: "tabler:star"
			})) : [
				{
					title: "Hospedagem gratuita para sempre",
					description: "O site fica na sua conta do Cloudflare Pages. Zero mensalidade, zero dependência de terceiros.",
					icon: "tabler:world"
				},
				{
					title: "Painel admin para posts",
					description: "Adicione novidades, promoções e posts diretamente pelo painel. Sem precisar de programador.",
					icon: "tabler:layout-dashboard"
				},
				{
					title: "Você é dono da infraestrutura",
					description: "Não é uma plataforma que pode sair do ar ou mudar de preço. É sua conta, seu domínio, seu site.",
					icon: "tabler:lock"
				},
				{
					title: "HTTPS incluso",
					description: "O Cloudflare já inclui certificado SSL automático e suporte a domínio próprio sem custo extra.",
					icon: "tabler:shield-check"
				},
				{
					title: "Site que carrega rápido",
					description: "CDN global do Cloudflare entrega o site em milissegundos para qualquer lugar do Brasil.",
					icon: "tabler:bolt"
				},
				{
					title: "Funciona para qualquer negócio",
					description: "Barbearia, restaurante, clínica, academia, loja, escritório — o template se adapta ao seu segmento.",
					icon: "tabler:building-store"
				}
			]
		})}${renderComponent($$result, "FAQs", $$FAQs, {
			"id": "faq",
			"title": "Perguntas frequentes",
			"tagline": "FAQ",
			"schema": true,
			"items": faqs.length > 0 ? faqs.map((f) => ({
				title: f.data.pergunta ?? "",
				description: f.data.resposta ?? ""
			})) : [
				{
					title: "É realmente gratuito?",
					description: "Sim. O site fica hospedado na sua própria conta do Cloudflare, que tem um plano gratuito permanente. Nós não cobramos nada."
				},
				{
					title: "Preciso saber programar?",
					description: "Não. O processo inteiro é feito pelo nosso site. Você só preenche um formulário e copia um token — nada técnico."
				},
				{
					title: "O que é o Cloudflare?",
					description: "É uma das maiores empresas de infraestrutura da internet. Usado por milhões de sites, incluindo grandes marcas. Tem um plano gratuito que suporta sites de pequenos negócios sem custo."
				},
				{
					title: "Posso usar domínio próprio?",
					description: "Sim. Depois do deploy, você pode conectar seu domínio (ex: minhabarbearia.com.br) diretamente pelo painel do Cloudflare."
				},
				{
					title: "Como funciona o painel admin?",
					description: "Após o deploy, seu site tem uma área em /admin protegida por senha. De lá você gerencia posts, novidades e promoções sem precisar mexer em código."
				},
				{
					title: "E se eu quiser mudar o visual do site?",
					description: "O site vive na sua conta. Você pode customizar diretamente no Cloudflare, contratar um desenvolvedor, ou entrar em contato com a gente."
				}
			]
		})}${renderComponent($$result, "CallToAction", $$CallToAction, {
			"id": "cta",
			"actions": [{
				variant: "primary",
				text: cta.botao_texto ?? "Explorar aplicativos",
				href: "/blog",
				icon: "tabler:rocket"
			}]
		}, {
			"title": ($$result) => renderTemplate`${renderComponent($$result, "Fragment", Fragment, { "slot": "title" }, { "default": ($$result) => renderTemplate`${cta.titulo ?? "Pronto para descobrir seu próximo aplicativo favorito?"}` })}`,
			"subtitle": ($$result) => renderTemplate`${renderComponent($$result, "Fragment", Fragment, { "slot": "subtitle" }, { "default": ($$result) => renderTemplate`${cta.subtitulo ?? "Os melhores aplicativos open source do GitHub, tudo de graça."}` })}`
		})}`,
		"head": ($$result) => renderTemplate`${isLanding && renderTemplate`<script defer src="https://analytics.tudonofree.com.br/script.js" data-website-id="0ebf6a9c-7d94-4a0a-b080-49a250c11ab7"><\/script>`}`
	})}`;
}, "/Users/mac/Documents/Projects/lifestyle/mkt/tudonofree/site/src/pages/index.astro", void 0);
var $$file = "/Users/mac/Documents/Projects/lifestyle/mkt/tudonofree/site/src/pages/index.astro";
// \0virtual:astro:page:src/pages/index@_@astro
var page = () => pages_exports;
export { page };
