globalThis.process ??= {};
globalThis.process.env ??= {};
import { S as addAttribute, b as maybeRenderHead, d as renderComponent, j as unescapeHTML, y as renderTemplate } from "./jsx-runtime_CgUKJyEc.mjs";
import { t as createComponent } from "./astro-component_ChN2wwIh.mjs";
import { t as createAstro } from "./compiler_qXSUE430.mjs";
import { i as $$Button, o as $$Icon } from "./PageLayout_BeSfRDkq.mjs";
import { n as $$Headline, t as $$WidgetWrapper } from "./WidgetWrapper_DsXW5vO3.mjs";
import { c as getColumnsClass } from "./Layout_B76KWGd-.mjs";
// src/components/widgets/FAQs.astro
createAstro("https://apps.tudonofree.com");
var $$FAQs = createComponent(async ($$result, $$props, $$slots) => {
	const Astro = $$result.createAstro($$props, $$slots);
	Astro.self = $$FAQs;
	const { title = await Astro.slots.render("title"), subtitle = await Astro.slots.render("subtitle"), tagline = await Astro.slots.render("tagline"), items = [], columns = 2, collapsible = true, defaultOpen = 0, schema = false, id, isDark = false, classes = {}, bg = await Astro.slots.render("bg") } = Astro.props;
	const columnsClass = getColumnsClass(columns, "max-w-4xl");
	const groupName = `faq-${id ?? Math.random().toString(36).slice(2, 8)}`;
	const stripHtml = (html = "") => html.replace(/<[^>]+>/g, " ").replace(/\s+/g, " ").trim();
	const faqSchema = schema ? {
		"@context": "https://schema.org",
		"@type": "FAQPage",
		mainEntity: items.filter(({ title, description }) => title && description).map(({ title, description }) => ({
			"@type": "Question",
			name: stripHtml(title),
			acceptedAnswer: {
				"@type": "Answer",
				text: stripHtml(description)
			}
		}))
	} : null;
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
	})}${items.length > 0 && collapsible && renderTemplate`${maybeRenderHead($$result)}<div${addAttribute(["mx-auto max-w-3xl divide-y divide-gray-200 dark:divide-slate-700", classes?.list ?? ""], "class:list")}>${items.map(({ title: itemTitle, description, icon, callToAction }, index) => renderTemplate`<details class="group intersect-once motion-safe:md:opacity-0 motion-safe:md:intersect:animate-fade"${addAttribute(groupName, "name")}${addAttribute(index === defaultOpen, "open")}><summary class="flex cursor-pointer list-none items-center justify-between gap-4 py-5 outline-offset-4 [&amp;::-webkit-details-marker]:hidden">${itemTitle && renderTemplate`<h3 class="text-lg font-semibold text-heading md:text-xl">${itemTitle}</h3>`}${renderComponent($$result, "Icon", $$Icon, {
		"name": icon || "tabler:chevron-down",
		"class": "h-6 w-6 shrink-0 text-primary transition-transform duration-200 group-open:rotate-180"
	})}</summary><div class="pb-5 pr-10 rtl:pr-0 rtl:pl-10">${description && renderTemplate`<p class="text-muted">${unescapeHTML(description)}</p>`}${callToAction && renderTemplate`<div class="mt-3">${renderComponent($$result, "Button", $$Button, {
		"variant": "link",
		...callToAction
	})}</div>`}</div></details>`)}</div>`}${items.length > 0 && !collapsible && renderTemplate`<div${addAttribute(["grid mx-auto gap-y-6 md:gap-y-8 gap-8", columnsClass], "class:list")}>${items.map(({ title: itemTitle, description, icon, callToAction }) => renderTemplate`<div class="intersect-once motion-safe:md:opacity-0 motion-safe:md:intersect:animate-fade"><div class="flex flex-row max-w-none"><div class="flex justify-center">${renderComponent($$result, "Icon", $$Icon, {
		"name": icon || "tabler:chevron-right",
		"class": "flex-shrink-0 mt-1 w-6 h-6 text-primary mr-2 rtl:mr-0 rtl:ml-2"
	})}</div><div class="mt-0.5">${itemTitle && renderTemplate`<h3 class="text-xl font-bold">${itemTitle}</h3>`}${description && renderTemplate`<p${addAttribute([{ "mt-3": itemTitle }, "text-muted"], "class:list")}>${unescapeHTML(description)}</p>`}${callToAction && renderTemplate`<div${addAttribute([{ "mt-3": itemTitle || description }], "class:list")}>${renderComponent($$result, "Button", $$Button, {
		"variant": "link",
		...callToAction
	})}</div>`}</div></div></div>`)}</div>`}${faqSchema && renderTemplate`<script type="application/ld+json">${unescapeHTML(JSON.stringify(faqSchema))}<\/script>`}` })}`;
}, "/Users/mac/Documents/Projects/lifestyle/mkt/tudonofree/site/src/components/widgets/FAQs.astro", void 0);
export { $$FAQs as t };
