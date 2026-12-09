globalThis.process ??= {};
globalThis.process.env ??= {};
import { r as __exportAll } from "./rolldown-runtime_Dh9938uW.mjs";
import { b as maybeRenderHead, d as renderComponent, p as Fragment, y as renderTemplate } from "./jsx-runtime_CgUKJyEc.mjs";
import { t as createComponent } from "./astro-component_ChN2wwIh.mjs";
import "./compiler_qXSUE430.mjs";
import { t as $$Features2 } from "./Features2_b0V2QiuF.mjs";
import { t as $$Hero } from "./Hero_DitrgAYu.mjs";
import { t as $$Steps2 } from "./Steps2_Dkijrb5Y.mjs";
import { t as $$PageLayout } from "./PageLayout_BeSfRDkq.mjs";
// src/pages/about.astro
var about_exports = /* @__PURE__ */ __exportAll({
	default: () => $$About,
	file: () => $$file,
	url: () => $$url
});
var $$About = createComponent(($$result, $$props, $$slots) => {
	return renderTemplate`${renderComponent($$result, "Layout", $$PageLayout, { "metadata": { title: "Sobre o Tudo no Free" } }, { "default": ($$result) => renderTemplate`${renderComponent($$result, "Hero", $$Hero, { "tagline": "Sobre nós" }, {
		"title": ($$result) => renderTemplate`${renderComponent($$result, "Fragment", Fragment, { "slot": "title" }, { "default": ($$result) => renderTemplate`
      Os melhores aplicativos gratuitos${maybeRenderHead($$result)}<br><span class="text-accent dark:text-white"> reunidos em um só lugar</span>` })}`,
		"subtitle": ($$result) => renderTemplate`${renderComponent($$result, "Fragment", Fragment, { "slot": "subtitle" }, { "default": ($$result) => renderTemplate`
      O Tudo no Free nasceu de uma necessidade simples: encontrar aplicativos gratuitos e de código aberto sem perder horas procurando.
      mas as plataformas existentes cobram mensalidade, prendem o cliente e dificultam a saída.
      A gente resolveu isso de vez.
    ` })}`
	})}${renderComponent($$result, "Features2", $$Features2, {
		"title": "Por que criamos isso",
		"subtitle": "A história por trás do projeto",
		"items": [
			{
				title: "O problema",
				description: "Plataformas de site cobram R$50–R$200/mês, hospedam na infraestrutura delas e te deixam refém. Se você sair, perde tudo.",
				icon: "tabler:alert-triangle"
			},
			{
				title: "A solução",
				description: "Site na sua própria conta do Cloudflare. Você é dono. Zero mensalidade. Se quiser trocar de prestador amanhã, o site continua no ar.",
				icon: "tabler:bulb"
			},
			{
				title: "Para quem é",
				description: "Donos de pequenos negócios que precisam de presença online, sem querer aprender programação nem pagar mensalidade para sempre.",
				icon: "tabler:users"
			}
		]
	})}${renderComponent($$result, "Steps2", $$Steps2, {
		"title": "Quem faz o Tudo no Free",
		"subtitle": "Um projeto independente para quem ama software livre",
		"items": [
			{
				title: "Curadoria manual",
				description: "Cada aplicativo é escolhido a dedo, testado e comparado com a alternativa paga antes de entrar no site.",
				icon: "tabler:trophy"
			},
			{
				title: "Código aberto de verdade",
				description: "Só entram aplicativos com o código disponível no GitHub, para você auditar, estudar e até contribuir.",
				icon: "tabler:link"
			},
			{
				title: "Sempre gratuito",
				description: "Nada de mensalidade, período de teste ou pegadinha: os aplicativos listados aqui são gratuitos de verdade.",
				icon: "tabler:chart-line"
			}
		]
	})}` })}`;
}, "/Users/mac/Documents/Projects/lifestyle/mkt/tudonofree/site/src/pages/about.astro", void 0);
var $$file = "/Users/mac/Documents/Projects/lifestyle/mkt/tudonofree/site/src/pages/about.astro";
var $$url = "/about";
// \0virtual:astro:page:src/pages/about@_@astro
var page = () => about_exports;
export { page };
