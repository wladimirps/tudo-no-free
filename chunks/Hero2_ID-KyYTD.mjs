globalThis.process ??= {};
globalThis.process.env ??= {};
import { b as maybeRenderHead, d as renderComponent, g as renderSlot, j as unescapeHTML, p as Fragment, r as spreadAttributes, y as renderTemplate } from "./jsx-runtime_CgUKJyEc.mjs";
import { t as createComponent } from "./astro-component_ChN2wwIh.mjs";
import { t as createAstro } from "./compiler_qXSUE430.mjs";
import { t as $$Image } from "./Image_B40BMfdA.mjs";
import { i as $$Button } from "./PageLayout_BeSfRDkq.mjs";
// src/components/widgets/Hero2.astro
createAstro("https://apps.tudonofree.com");
var $$Hero2 = createComponent(async ($$result, $$props, $$slots) => {
	const Astro = $$result.createAstro($$props, $$slots);
	Astro.self = $$Hero2;
	const { title = await Astro.slots.render("title"), subtitle = await Astro.slots.render("subtitle"), tagline, badge, content = await Astro.slots.render("content"), actions = await Astro.slots.render("actions"), image = await Astro.slots.render("image"), id, bg = await Astro.slots.render("bg") } = Astro.props;
	const { aspect: imageAspect, ...imageProps } = typeof image === "object" && image ? image : {
		src: "",
		alt: ""
	};
	const imageWhole = imageAspect === "auto";
	return renderTemplate`${maybeRenderHead($$result)}<section class="relative md:-mt-[76px] not-prose"${spreadAttributes(id ? { id } : {})}><div class="absolute inset-0 pointer-events-none" aria-hidden="true">${renderSlot($$result, $$slots["bg"], renderTemplate`${bg ? renderTemplate`${renderComponent($$result, "Fragment", Fragment, {}, { "default": async ($$result) => renderTemplate`${unescapeHTML(bg)}` })}` : null}`)}</div><div class="relative max-w-7xl mx-auto px-4 sm:px-6"><div class="pt-0 md:pt-[76px] pointer-events-none"></div><div class="py-12 md:py-20 lg:py-16 lg:flex lg:items-center lg:min-h-[calc(100vh-5rem)] lg:gap-8"><div class="basis-1/2 text-center lg:text-left pb-10 md:pb-16 mx-auto">${badge && renderTemplate`<span class="inline-block mb-4 rounded-full border border-primary/30 bg-primary/10 px-3 py-1 text-xs font-semibold uppercase tracking-wide text-primary dark:bg-primary/25 dark:text-blue-200 intersect-once intersect-quarter motion-safe:md:opacity-0 motion-safe:md:intersect:animate-fade">${badge}</span>`}${tagline && renderTemplate`<p class="text-base text-secondary dark:text-blue-200 font-bold tracking-wide uppercase intersect-once motion-safe:md:intersect:animate-fade motion-safe:md:opacity-0 intersect-quarter">${unescapeHTML(tagline)}</p>`}${title && renderTemplate`<h1 class="text-5xl md:text-6xl font-bold leading-tighter tracking-tighter mb-4 font-heading text-heading intersect-once motion-safe:md:intersect:animate-fade motion-safe:md:opacity-0 intersect-quarter">${unescapeHTML(title)}</h1>`}<div class="max-w-3xl mx-auto lg:max-w-none">${subtitle && renderTemplate`<p class="text-xl text-muted mb-6 dark:text-slate-300 intersect-once motion-safe:md:intersect:animate-fade motion-safe:md:opacity-0 intersect-quarter">${unescapeHTML(subtitle)}</p>`}${actions && renderTemplate`<div class="max-w-xs sm:max-w-md m-auto flex flex-nowrap flex-col sm:flex-row sm:justify-center gap-4 lg:justify-start lg:m-0 lg:max-w-7xl intersect-once motion-safe:md:intersect:animate-fade motion-safe:md:opacity-0 intersect-quarter">${Array.isArray(actions) ? actions.map((action) => renderTemplate`<div class="flex w-full sm:w-auto">${renderComponent($$result, "Button", $$Button, {
		...action || {},
		"class": "w-full sm:mb-0"
	})}</div>`) : renderTemplate`${renderComponent($$result, "Fragment", Fragment, {}, { "default": async ($$result) => renderTemplate`${unescapeHTML(actions)}` })}`}</div>`}</div>${content && renderTemplate`${renderComponent($$result, "Fragment", Fragment, {}, { "default": async ($$result) => renderTemplate`${unescapeHTML(content)}` })}`}</div><div class="basis-1/2">${image && renderTemplate`<div class="relative m-auto max-w-5xl intersect-once intersect-no-queue motion-safe:md:intersect:animate-fade motion-safe:md:opacity-0 intersect-quarter">${typeof image === "string" ? renderTemplate`${renderComponent($$result, "Fragment", Fragment, {}, { "default": async ($$result) => renderTemplate`${unescapeHTML(image)}` })}` : renderTemplate`${renderComponent($$result, "Image", $$Image, {
		"class:list": ["mx-auto", imageWhole ? "w-auto max-h-[32rem] object-contain md:max-h-[44rem]" : "rounded-md w-full"],
		"widths": [
			400,
			768,
			1024,
			2040
		],
		"sizes": "(max-width: 767px) 400px, (max-width: 1023px) 768px, (max-width: 2039px) 1024px, 2040px",
		"loading": "eager",
		"fetchpriority": "high",
		...imageWhole ? {
			inferSize: true,
			layout: "none"
		} : {
			width: 600,
			height: 600
		},
		"format": "webp",
		...imageProps
	})}`}</div>`}</div></div></div></section>`;
}, "/Users/mac/Documents/Projects/lifestyle/mkt/tudonofree/site/src/components/widgets/Hero2.astro", void 0);
export { $$Hero2 as t };
