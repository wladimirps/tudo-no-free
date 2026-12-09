globalThis.process ??= {};
globalThis.process.env ??= {};
import { S as addAttribute, b as maybeRenderHead, d as renderComponent, j as unescapeHTML, p as Fragment, y as renderTemplate } from "./jsx-runtime_CgUKJyEc.mjs";
import { t as createComponent } from "./astro-component_ChN2wwIh.mjs";
import { t as createAstro } from "./compiler_qXSUE430.mjs";
import { i as $$Button, o as $$Icon } from "./PageLayout_BeSfRDkq.mjs";
import { n as $$Headline, t as $$WidgetWrapper } from "./WidgetWrapper_DsXW5vO3.mjs";
import { t as $$Image } from "./Image_B40BMfdA.mjs";
import { c as getColumnsClass } from "./Layout_B76KWGd-.mjs";
// src/components/widgets/Testimonials.astro
createAstro("https://apps.tudonofree.com");
var $$Testimonials = createComponent(async ($$result, $$props, $$slots) => {
	const Astro = $$result.createAstro($$props, $$slots);
	Astro.self = $$Testimonials;
	const { title = await Astro.slots.render("title"), subtitle = await Astro.slots.render("subtitle"), tagline = await Astro.slots.render("tagline"), testimonials = [], callToAction, layout = "grid", columns = 3, id, isDark = false, classes = {}, bg = await Astro.slots.render("bg") } = Astro.props;
	const gridClass = layout === "masonry" ? void 0 : getColumnsClass(columns, "");
	const masonryClass = columns === 4 ? "columns-1 sm:columns-2 lg:columns-4" : columns === 2 ? "columns-1 sm:columns-2" : "columns-1 sm:columns-2 lg:columns-3";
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
	})}${maybeRenderHead($$result)}<div${addAttribute(layout === "masonry" ? [masonryClass, "gap-6"] : ["grid gap-6", gridClass], "class:list")}>${testimonials && testimonials.map(({ title, testimonial, name, job, image, rating, logo }) => renderTemplate`<div${addAttribute(["flex h-auto intersect-once motion-safe:md:intersect:animate-fade motion-safe:md:opacity-0 intersect-quarter", { "mb-6 break-inside-avoid": layout === "masonry" }], "class:list")}><div class="flex w-full flex-col p-4 md:p-6 rounded-md shadow-xl dark:shadow-none dark:border dark:border-slate-600">${(rating || logo) && renderTemplate`<div class="flex items-center justify-between gap-4 pb-4">${rating ? renderTemplate`<div class="flex gap-0.5" role="img"${addAttribute(`${rating} out of 5 stars`, "aria-label")}>${[
		1,
		2,
		3,
		4,
		5
	].map((star) => renderTemplate`${renderComponent($$result, "Icon", $$Icon, {
		"name": "tabler:star-filled",
		"class:list": ["w-4 h-4", star <= Math.round(rating) ? "text-amber-400" : "text-gray-300 dark:text-slate-600"]
	})}`)}</div>` : renderTemplate`<span></span>`}${logo && (typeof logo === "string" ? renderTemplate`${renderComponent($$result, "Icon", $$Icon, {
		"name": logo,
		"class": "h-6 w-auto text-muted"
	})}` : renderTemplate`${renderComponent($$result, "Image", $$Image, {
		"class": "h-6 w-auto",
		"height": 24,
		"layout": "fixed",
		"format": "webp",
		...logo
	})}`)}</div>`}${title && renderTemplate`<h3 class="text-lg font-medium leading-6 pb-4">${title}</h3>`}${testimonial && renderTemplate`<blockquote class="flex-auto"><p class="text-muted before:content-['“'] after:content-['”']">${testimonial}</p></blockquote>`}<hr class="border-slate-200 dark:border-slate-600 my-4"><div class="flex items-center">${image && renderTemplate`<div class="h-10 w-10 rounded-full border border-slate-200 dark:border-slate-600">${typeof image === "string" ? renderTemplate`${renderComponent($$result, "Fragment", Fragment, {}, { "default": async ($$result) => renderTemplate`${unescapeHTML(image)}` })}` : renderTemplate`${renderComponent($$result, "Image", $$Image, {
		"class": "h-10 w-10 rounded-full border border-slate-200 dark:border-slate-600 min-w-full min-h-full",
		"width": 40,
		"height": 40,
		"layout": "fixed",
		"format": "webp",
		...image
	})}`}</div>`}<div class="grow ml-3 rtl:ml-0 rtl:mr-3">${name && renderTemplate`<p class="text-base font-semibold">${name}</p>`}${job && renderTemplate`<p class="text-xs text-muted">${job}</p>`}</div></div></div></div>`)}</div>${callToAction && renderTemplate`<div class="flex justify-center mx-auto w-fit mt-8 md:mt-12 font-medium">${renderComponent($$result, "Button", $$Button, { ...callToAction })}</div>`}` })}`;
}, "/Users/mac/Documents/Projects/lifestyle/mkt/tudonofree/site/src/components/widgets/Testimonials.astro", void 0);
export { $$Testimonials as t };
