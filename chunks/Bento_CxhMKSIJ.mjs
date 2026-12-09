globalThis.process ??= {};
globalThis.process.env ??= {};
import { S as addAttribute, b as maybeRenderHead, d as renderComponent, j as unescapeHTML, p as Fragment, y as renderTemplate } from "./jsx-runtime_CgUKJyEc.mjs";
import { t as createComponent } from "./astro-component_ChN2wwIh.mjs";
import { t as createAstro } from "./compiler_qXSUE430.mjs";
import { i as $$Button, o as $$Icon } from "./PageLayout_BeSfRDkq.mjs";
import { t as $$Image } from "./Image_B40BMfdA.mjs";
import { n as $$Headline, t as $$WidgetWrapper } from "./WidgetWrapper_DsXW5vO3.mjs";
// src/components/widgets/Bento.astro
createAstro("https://apps.tudonofree.com");
var $$Bento = createComponent(async ($$result, $$props, $$slots) => {
	const Astro = $$result.createAstro($$props, $$slots);
	Astro.self = $$Bento;
	const { title = await Astro.slots.render("title"), subtitle = await Astro.slots.render("subtitle"), tagline = await Astro.slots.render("tagline"), items = [], columns = 3, id, isDark = false, classes = {}, bg = await Astro.slots.render("bg") } = Astro.props;
	const gridClass = columns === 4 ? "md:grid-cols-2 lg:grid-cols-4" : "md:grid-cols-2 lg:grid-cols-3";
	const spanClass = (span, rowSpan) => [span === 2 ? "md:col-span-2" : span === 3 ? "md:col-span-2 lg:col-span-3" : "", rowSpan === 2 ? "md:row-span-2" : ""].filter(Boolean).join(" ");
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
	})}${items.length > 0 && renderTemplate`${maybeRenderHead($$result)}<div${addAttribute(["grid grid-cols-1 gap-5 md:gap-6 [grid-auto-flow:dense] md:auto-rows-fr", gridClass], "class:list")}>${items.map(({ title: itemTitle, description, icon, image, span, rowSpan, callToAction, href }) => {
		return renderTemplate`${renderComponent($$result, "Card", href ? "a" : "div", {
			"href": href,
			"class:list": [
				"group flex flex-col overflow-hidden rounded-3xl bg-white ring-1 ring-gray-200 dark:bg-slate-900 dark:ring-slate-700 intersect-once intersect-quarter motion-safe:md:opacity-0 motion-safe:md:intersect:animate-fade",
				href ? "transition hover:shadow-lg hover:ring-primary/40" : "",
				spanClass(span, rowSpan)
			]
		}, { "default": ($$result) => renderTemplate`<div class="relative min-h-44 flex-1 overflow-hidden bg-gradient-to-br from-primary/10 via-secondary/5 to-accent/10 dark:from-primary/25 dark:via-transparent dark:to-accent/15">${image ? typeof image === "string" ? renderTemplate`${renderComponent($$result, "Fragment", Fragment, {}, { "default": async ($$result) => renderTemplate`${unescapeHTML(image)}` })}` : renderTemplate`${renderComponent($$result, "Image", $$Image, {
			"class": "absolute inset-0 h-full w-full object-cover object-top transition duration-500 group-hover:scale-[1.03]",
			"widths": [400, 768],
			"sizes": "(max-width: 767px) 100vw, 640px",
			"width": 640,
			"height": 360,
			"layout": "cover",
			"format": "webp",
			"alt": itemTitle ?? "",
			...image
		})}` : icon && renderTemplate`<span class="absolute inset-0 flex items-center justify-center bg-[radial-gradient(circle,rgb(0_0_0/0.07)_1px,transparent_1px)] [background-size:18px_18px] dark:bg-[radial-gradient(circle,rgb(255_255_255/0.08)_1px,transparent_1px)]"><span class="inline-flex h-16 w-16 items-center justify-center rounded-2xl bg-white text-primary shadow-md ring-1 ring-black/5 dark:bg-slate-800 dark:ring-white/10">${renderComponent($$result, "Icon", $$Icon, {
			"name": icon,
			"class": "h-8 w-8"
		})}</span></span>`}</div><div class="p-6">${itemTitle && renderTemplate`<h3 class="text-lg font-bold leading-snug text-heading">${itemTitle}</h3>`}${description && renderTemplate`<p class="mt-2 text-sm leading-relaxed text-muted text-pretty">${unescapeHTML(description)}</p>`}${callToAction && !href && renderTemplate`<div class="mt-3">${renderComponent($$result, "Button", $$Button, {
			"variant": "link",
			...callToAction
		})}</div>`}${href && !callToAction && renderTemplate`<span class="mt-3 inline-flex items-center gap-1 text-sm font-medium text-primary">Learn more${renderComponent($$result, "Icon", $$Icon, {
			"name": "tabler:arrow-right",
			"class": "h-4 w-4 transition group-hover:translate-x-0.5 rtl:rotate-180"
		})}</span>`}</div>` })}`;
	})}</div>`}` })}`;
}, "/Users/mac/Documents/Projects/lifestyle/mkt/tudonofree/site/src/components/widgets/Bento.astro", void 0);
export { $$Bento as t };
