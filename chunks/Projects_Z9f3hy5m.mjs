globalThis.process ??= {};
globalThis.process.env ??= {};
import { S as addAttribute, b as maybeRenderHead, d as renderComponent, j as unescapeHTML, p as Fragment, y as renderTemplate } from "./jsx-runtime_CgUKJyEc.mjs";
import { t as createComponent } from "./astro-component_ChN2wwIh.mjs";
import { t as createAstro } from "./compiler_qXSUE430.mjs";
import { i as $$Button, o as $$Icon } from "./PageLayout_BeSfRDkq.mjs";
import { t as $$Image } from "./Image_B40BMfdA.mjs";
import { n as $$Headline, t as $$WidgetWrapper } from "./WidgetWrapper_DsXW5vO3.mjs";
import { c as getColumnsClass } from "./Layout_B76KWGd-.mjs";
// src/components/widgets/Projects.astro
createAstro("https://apps.tudonofree.com");
var $$Projects = createComponent(async ($$result, $$props, $$slots) => {
	const Astro = $$result.createAstro($$props, $$slots);
	Astro.self = $$Projects;
	const { title = await Astro.slots.render("title"), subtitle = await Astro.slots.render("subtitle"), tagline = await Astro.slots.render("tagline"), items = [], columns = 3, callToAction, id, isDark = false, classes = {}, bg = await Astro.slots.render("bg") } = Astro.props;
	const columnsClass = getColumnsClass(columns, "");
	return renderTemplate`${renderComponent($$result, "WidgetWrapper", $$WidgetWrapper, {
		"id": id,
		"isDark": isDark,
		"containerClass": `max-w-6xl mx-auto ${classes?.container ?? ""}`,
		"bg": bg
	}, { "default": ($$result) => renderTemplate`${renderComponent($$result, "Headline", $$Headline, {
		"title": title,
		"subtitle": subtitle,
		"tagline": tagline,
		"classes": classes?.headline
	})}${maybeRenderHead($$result)}<ul${addAttribute(["grid gap-6 md:gap-8 list-none", columnsClass], "class:list")}>${items.map(({ title: itemTitle, description, image, tags, href, result, linkText }) => {
		return renderTemplate`<li class="intersect-once intersect-quarter motion-safe:md:opacity-0 motion-safe:md:intersect:animate-fade">${renderComponent($$result, "Card", href ? "a" : "div", {
			"href": href,
			"class:list": ["group flex h-full flex-col overflow-hidden rounded-2xl border border-gray-200 bg-white dark:border-slate-700 dark:bg-slate-900 shadow-sm", href ? "transition hover:-translate-y-0.5 hover:shadow-lg hover:border-primary/40" : ""]
		}, { "default": ($$result) => renderTemplate`${image && (typeof image === "string" ? renderTemplate`${renderComponent($$result, "Fragment", Fragment, {}, { "default": async ($$result) => renderTemplate`${unescapeHTML(image)}` })}` : renderTemplate`<div class="overflow-hidden">${renderComponent($$result, "Image", $$Image, {
			"class": "aspect-[16/10] w-full object-cover transition group-hover:scale-[1.03]",
			"widths": [400, 640],
			"sizes": "(max-width: 639px) 100vw, (max-width: 1023px) 50vw, 400px",
			"width": 400,
			"height": 250,
			"layout": "cover",
			"format": "webp",
			"alt": itemTitle ?? "",
			...image
		})}</div>`)}<div class="flex flex-1 flex-col p-6">${tags && tags.length > 0 && renderTemplate`<ul class="mb-3 flex flex-wrap gap-1.5 list-none">${tags.map((tag) => renderTemplate`<li class="rounded-full bg-gray-100 px-2.5 py-0.5 text-xs font-medium text-muted dark:bg-slate-800">${tag}</li>`)}</ul>`}${itemTitle && renderTemplate`<h3 class="text-xl font-bold text-heading">${itemTitle}</h3>`}${description && renderTemplate`<p class="mt-2 text-muted text-pretty">${unescapeHTML(description)}</p>`}${result && renderTemplate`<p class="mt-4 inline-flex items-center gap-1.5 text-sm font-semibold text-primary">${renderComponent($$result, "Icon", $$Icon, {
			"name": "tabler:trending-up",
			"class": "h-4 w-4"
		})}${result}</p>`}${href && renderTemplate`<span class="mt-auto inline-flex items-center gap-1 pt-4 text-sm font-medium text-primary">${linkText ?? "View project"}${renderComponent($$result, "Icon", $$Icon, {
			"name": "tabler:arrow-right",
			"class": "h-4 w-4 transition group-hover:translate-x-0.5 rtl:rotate-180"
		})}</span>`}</div>` })}</li>`;
	})}</ul>${callToAction && renderTemplate`<div class="mt-8 flex justify-center md:mt-12">${renderComponent($$result, "Button", $$Button, { ...callToAction })}</div>`}` })}`;
}, "/Users/mac/Documents/Projects/lifestyle/mkt/tudonofree/site/src/components/widgets/Projects.astro", void 0);
export { $$Projects as t };
