globalThis.process ??= {};
globalThis.process.env ??= {};
import { S as addAttribute, b as maybeRenderHead, d as renderComponent, j as unescapeHTML, y as renderTemplate } from "./jsx-runtime_CgUKJyEc.mjs";
import { t as createComponent } from "./astro-component_ChN2wwIh.mjs";
import { t as createAstro } from "./compiler_qXSUE430.mjs";
import { i as $$Button, o as $$Icon } from "./PageLayout_BeSfRDkq.mjs";
import { n as $$Headline, t as $$WidgetWrapper } from "./WidgetWrapper_DsXW5vO3.mjs";
import { c as getColumnsClass } from "./Layout_B76KWGd-.mjs";
// src/components/widgets/Features2.astro
createAstro("https://apps.tudonofree.com");
var $$Features2 = createComponent(async ($$result, $$props, $$slots) => {
	const Astro = $$result.createAstro($$props, $$slots);
	Astro.self = $$Features2;
	const { title = await Astro.slots.render("title"), subtitle = await Astro.slots.render("subtitle"), tagline = await Astro.slots.render("tagline"), items = [], columns = 3, defaultIcon, id, isDark = false, classes = {}, bg = await Astro.slots.render("bg") } = Astro.props;
	const columnsClass = getColumnsClass(columns);
	const cardClass = "relative flex flex-col rounded-lg shadow-[0_4px_30px_rgba(0,0,0,0.1)] dark:shadow-[0_4px_30px_rgba(0,0,0,0.1)] backdrop-blur border border-[#ffffff29] bg-white dark:bg-slate-900 p-6 intersect-once intersect-quarter intersect-no-queue motion-safe:md:opacity-0 motion-safe:md:intersect:animate-fade";
	return renderTemplate`${renderComponent($$result, "WidgetWrapper", $$WidgetWrapper, {
		"id": id,
		"isDark": isDark,
		"containerClass": `max-w-7xl mx-auto ${classes?.container ?? ""}`,
		"bg": bg
	}, { "default": ($$result) => renderTemplate`${renderComponent($$result, "Headline", $$Headline, {
		"title": title,
		"subtitle": subtitle,
		"tagline": tagline,
		"classes": classes?.headline
	})}${items.length > 0 && renderTemplate`${maybeRenderHead($$result)}<div${addAttribute(["grid gap-4 md:gap-6 gap-x-12", columnsClass], "class:list")}>${items.map(({ title: itemTitle, description, icon, callToAction, href }) => {
		return renderTemplate`${renderComponent($$result, "Card", href ? "a" : "div", {
			"href": href,
			"class:list": [cardClass, href && "transition hover:-translate-y-0.5 hover:shadow-[0_8px_30px_rgba(0,0,0,0.15)] hover:border-primary/40"]
		}, { "default": ($$result) => renderTemplate`${(icon || defaultIcon) && renderTemplate`${renderComponent($$result, "Icon", $$Icon, {
			"name": icon || defaultIcon,
			"class": "mb-6 w-12 h-12 text-primary"
		})}`}<h3 class="text-xl font-bold">${itemTitle}</h3>${description && renderTemplate`<p class="text-muted mt-2">${unescapeHTML(description)}</p>`}${callToAction && !href && renderTemplate`<div class="mt-2">${renderComponent($$result, "Button", $$Button, { ...callToAction })}</div>`}` })}`;
	})}</div>`}` })}`;
}, "/Users/mac/Documents/Projects/lifestyle/mkt/tudonofree/site/src/components/widgets/Features2.astro", void 0);
export { $$Features2 as t };
