globalThis.process ??= {};
globalThis.process.env ??= {};
import { r as __exportAll } from "./rolldown-runtime_Dh9938uW.mjs";
import { b as maybeRenderHead, d as renderComponent, p as Fragment, y as renderTemplate } from "./jsx-runtime_CgUKJyEc.mjs";
import { t as createComponent } from "./astro-component_ChN2wwIh.mjs";
import "./compiler_qXSUE430.mjs";
import { t as $$PageLayout } from "./PageLayout_BeSfRDkq.mjs";
import { t as $$Hero } from "./Hero_DitrgAYu.mjs";
import { t as $$Features } from "./Features_wzlUUf8K.mjs";
import { t as $$Testimonials } from "./Testimonials_BDTGxbIQ.mjs";
import { t as $$Steps } from "./Steps_Phxyz8mj.mjs";
import { t as $$CallToAction } from "./CallToAction_CR1cW242.mjs";
import { t as $$Stats } from "./Stats_Bf9lchlk.mjs";
// src/pages/local-business.astro
var local_business_exports = /* @__PURE__ */ __exportAll({
	default: () => $$LocalBusiness,
	file: () => $$file,
	url: () => $$url
});
var $$LocalBusiness = createComponent(($$result, $$props, $$slots) => {
	return renderTemplate`${renderComponent($$result, "Layout", $$PageLayout, { "metadata": {
		title: "__PH_SITE_NAME__ — __PH_CITY__",
		ignoreTitleTemplate: true
	} }, { "default": ($$result) => renderTemplate`${renderComponent($$result, "Hero", $$Hero, {
		"tagline": "__PH_CITY__",
		"actions": [{
			variant: "primary",
			text: "__PH_CTA_TEXT__",
			href: "__PH_CTA_URL__",
			icon: "tabler:brand-whatsapp"
		}],
		"image": {
			src: "~/assets/images/hero-image.png",
			alt: "__PH_SITE_NAME__"
		}
	}, {
		"title": ($$result) => renderTemplate`${renderComponent($$result, "Fragment", Fragment, { "slot": "title" }, { "default": ($$result) => renderTemplate`
      __PH_SITE_NAME__
    ` })}`,
		"subtitle": ($$result) => renderTemplate`${renderComponent($$result, "Fragment", Fragment, { "slot": "subtitle" }, { "default": ($$result) => renderTemplate`
      __PH_TAGLINE__
      ${maybeRenderHead($$result)}<span class="block mt-2">__PH_DESCRIPTION__</span>` })}`
	})}${renderComponent($$result, "Features", $$Features, {
		"id": "services",
		"tagline": "Nossos Serviços",
		"title": "O que oferecemos para você",
		"subtitle": "Atendimento especializado com qualidade e dedicação para cada cliente.",
		"items": [
			{
				title: "__PH_SVC1_TITLE__",
				description: "__PH_SVC1_DESC__",
				icon: "tabler:star"
			},
			{
				title: "__PH_SVC2_TITLE__",
				description: "__PH_SVC2_DESC__",
				icon: "tabler:heart"
			},
			{
				title: "__PH_SVC3_TITLE__",
				description: "__PH_SVC3_DESC__",
				icon: "tabler:award"
			},
			{
				title: "__PH_SVC4_TITLE__",
				description: "__PH_SVC4_DESC__",
				icon: "tabler:thumb-up"
			}
		]
	})}${renderComponent($$result, "Stats", $$Stats, { "stats": [
		{
			title: "Clientes Atendidos",
			amount: "500+"
		},
		{
			title: "Anos de Experiência",
			amount: "10+"
		},
		{
			title: "Avaliação",
			amount: "5★"
		},
		{
			title: "Satisfação",
			amount: "100%"
		}
	] })}${renderComponent($$result, "Steps", $$Steps, {
		"title": "Como nos contratar",
		"items": [
			{
				title: "Passo 1: <span class=\"font-medium\">Entre em contato</span>",
				description: "Fale conosco pelo WhatsApp ou ligue. Estamos sempre prontos para atender você.",
				icon: "tabler:brand-whatsapp"
			},
			{
				title: "Passo 2: <span class=\"font-medium\">Agende seu horário</span>",
				description: "Escolha o melhor dia e horário para você. __PH_HOURS__",
				icon: "tabler:calendar"
			},
			{
				title: "Passo 3: <span class=\"font-medium\">Aproveite!</span>",
				description: "Venha nos visitar e experimente nossos serviços com toda qualidade e atenção que você merece.",
				icon: "tabler:check"
			}
		],
		"image": {
			src: "https://images.unsplash.com/photo-1616198814651-e71f960c3180?ixlib=rb-4.0.3&auto=format&fit=crop&w=987&q=80",
			alt: "Atendimento"
		}
	})}${renderComponent($$result, "Testimonials", $$Testimonials, {
		"title": "O que nossos clientes dizem",
		"subtitle": "A satisfação dos nossos clientes é o nosso maior orgulho.",
		"testimonials": [
			{
				testimonial: "__PH_REVIEW1_TEXT__",
				name: "Cliente Satisfeito",
				job: "__PH_CITY__",
				rating: 5
			},
			{
				testimonial: "__PH_REVIEW2_TEXT__",
				name: "Cliente Fiel",
				job: "__PH_CITY__",
				rating: 5
			},
			{
				testimonial: "__PH_REVIEW3_TEXT__",
				name: "Cliente Feliz",
				job: "__PH_CITY__",
				rating: 5
			}
		]
	})}${renderComponent($$result, "CallToAction", $$CallToAction, { "actions": [{
		variant: "primary",
		text: "__PH_CTA_TEXT__",
		href: "__PH_CTA_URL__",
		icon: "tabler:brand-whatsapp"
	}] }, {
		"title": ($$result) => renderTemplate`${renderComponent($$result, "Fragment", Fragment, { "slot": "title" }, { "default": ($$result) => renderTemplate`
      Pronto para começar?
    ` })}`,
		"subtitle": ($$result) => renderTemplate`${renderComponent($$result, "Fragment", Fragment, { "slot": "subtitle" }, { "default": ($$result) => renderTemplate`
      Entre em contato com o __PH_SITE_NAME__ agora mesmo e agende seu atendimento!
    ` })}`
	})}` })}`;
}, "/Users/mac/Documents/Projects/lifestyle/mkt/tudonofree/site/src/pages/local-business.astro", void 0);
var $$file = "/Users/mac/Documents/Projects/lifestyle/mkt/tudonofree/site/src/pages/local-business.astro";
var $$url = "/local-business";
// \0virtual:astro:page:src/pages/local-business@_@astro
var page = () => local_business_exports;
export { page };
