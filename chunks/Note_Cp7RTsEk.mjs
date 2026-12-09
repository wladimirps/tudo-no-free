globalThis.process ??= {};
globalThis.process.env ??= {};
import { S as addAttribute, b as maybeRenderHead, d as renderComponent, g as renderSlot, j as unescapeHTML, p as Fragment, y as renderTemplate } from "./jsx-runtime_CgUKJyEc.mjs";
import { t as createComponent } from "./astro-component_ChN2wwIh.mjs";
import { t as createAstro } from "./compiler_qXSUE430.mjs";
import { n as headerData, o as $$Icon, r as $$Header, t as $$PageLayout } from "./PageLayout_BeSfRDkq.mjs";
// src/layouts/LandingLayout.astro
createAstro("https://apps.tudonofree.com");
var $$LandingLayout = createComponent(($$result, $$props, $$slots) => {
	const Astro = $$result.createAstro($$props, $$slots);
	Astro.self = $$LandingLayout;
	const { metadata } = Astro.props;
	const landingMenu = headerData?.links?.find((link) => link.text === "Landing");
	return renderTemplate`${renderComponent($$result, "PageLayout", $$PageLayout, { "metadata": metadata }, {
		"default": ($$result) => renderTemplate`${renderSlot($$result, $$slots["default"])}`,
		"announcement": ($$result) => renderTemplate`${renderComponent($$result, "Fragment", Fragment, { "slot": "announcement" }, { "default": ($$result) => renderTemplate`${renderSlot($$result, $$slots["announcement"])}` })}`,
		"header": ($$result) => renderTemplate`${renderComponent($$result, "Fragment", Fragment, { "slot": "header" }, { "default": ($$result) => renderTemplate`${renderSlot($$result, $$slots["header"], renderTemplate`${renderComponent($$result, "Header", $$Header, {
			"links": landingMenu ? [landingMenu] : void 0,
			"actions": [{
				text: "Download",
				href: "https://github.com/arthelokyo/astrowind"
			}],
			"showToggleTheme": true,
			"position": "right"
		})}`)}` })}`
	})}`;
}, "/Users/mac/Documents/Projects/lifestyle/mkt/tudonofree/site/src/layouts/LandingLayout.astro", void 0);
// src/components/widgets/Note.astro
createAstro("https://apps.tudonofree.com");
var $$Note = createComponent(async ($$result, $$props, $$slots) => {
	const Astro = $$result.createAstro($$props, $$slots);
	Astro.self = $$Note;
	const variants = {
		info: {
			icon: "tabler:info-square",
			classes: "bg-blue-50 dark:bg-slate-800"
		},
		success: {
			icon: "tabler:circle-check",
			classes: "bg-emerald-50 dark:bg-emerald-950/40"
		},
		warning: {
			icon: "tabler:alert-triangle",
			classes: "bg-amber-50 dark:bg-amber-950/40"
		}
	};
	const { variant = "info" } = Astro.props;
	const { icon = variants[variant].icon, title = await Astro.slots.render("title"), description = await Astro.slots.render("description") } = Astro.props;
	return renderTemplate`${maybeRenderHead($$result)}<section${addAttribute(["not-prose", variants[variant].classes], "class:list")}><div class="max-w-6xl mx-auto px-4 sm:px-6 py-4 text-md text-center font-medium">${renderComponent($$result, "Icon", $$Icon, {
		"name": icon,
		"class": "w-5 h-5 inline-block align-text-bottom mr-1.5 rtl:mr-0 rtl:ml-1.5"
	})}${title && renderTemplate`<span class="font-bold mr-1 rtl:mr-0 rtl:ml-1">${unescapeHTML(title)}</span>`}${renderComponent($$result, "Fragment", Fragment, {}, { "default": async ($$result) => renderTemplate`${unescapeHTML(description)}` })}</div></section>`;
}, "/Users/mac/Documents/Projects/lifestyle/mkt/tudonofree/site/src/components/widgets/Note.astro", void 0);
export { $$LandingLayout as n, $$Note as t };
