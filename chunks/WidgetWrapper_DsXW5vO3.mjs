globalThis.process ??= {};
globalThis.process.env ??= {};
import { S as addAttribute, b as maybeRenderHead, d as renderComponent, g as renderSlot, j as unescapeHTML, p as Fragment, y as renderTemplate } from "./jsx-runtime_CgUKJyEc.mjs";
import { t as createComponent } from "./astro-component_ChN2wwIh.mjs";
import { t as createAstro } from "./compiler_qXSUE430.mjs";
import { a as twMerge } from "./PageLayout_BeSfRDkq.mjs";
// src/components/ui/Headline.astro
createAstro("https://apps.tudonofree.com");
var $$Headline = createComponent(async ($$result, $$props, $$slots) => {
	const Astro = $$result.createAstro($$props, $$slots);
	Astro.self = $$Headline;
	const { title = await Astro.slots.render("title"), subtitle = await Astro.slots.render("subtitle"), tagline, classes = {} } = Astro.props;
	const { container: containerClass = "max-w-3xl", title: titleClass = "text-3xl md:text-4xl ", subtitle: subtitleClass = "text-xl" } = classes;
	return renderTemplate`${(title || subtitle || tagline) && renderTemplate`${maybeRenderHead($$result)}<div${addAttribute(twMerge("mb-8 md:mx-auto md:mb-12 text-center", containerClass), "class")}>${tagline && renderTemplate`<p class="text-base text-secondary dark:text-blue-200 font-bold tracking-wide uppercase">${unescapeHTML(tagline)}</p>`}${title && renderTemplate`<h2${addAttribute(twMerge("font-bold leading-tighter tracking-tighter font-heading text-heading text-3xl text-balance", titleClass), "class")}>${unescapeHTML(title)}</h2>`}${subtitle && renderTemplate`<p${addAttribute(twMerge("mt-4 text-muted text-pretty", subtitleClass), "class")}>${unescapeHTML(subtitle)}</p>`}</div>`}`;
}, "/Users/mac/Documents/Projects/lifestyle/mkt/tudonofree/site/src/components/ui/Headline.astro", void 0);
// src/components/ui/WidgetWrapper.astro
createAstro("https://apps.tudonofree.com");
var $$WidgetWrapper = createComponent(($$result, $$props, $$slots) => {
	const Astro = $$result.createAstro($$props, $$slots);
	Astro.self = $$WidgetWrapper;
	const { id, isDark = false, containerClass = "", bg, as = "section" } = Astro.props;
	return renderTemplate`${renderComponent($$result, "WrapperTag", as, {
		"class": "relative not-prose scroll-mt-[72px]",
		...id ? { id } : {}
	}, { "default": ($$result) => renderTemplate`${maybeRenderHead($$result)}<div class="absolute inset-0 pointer-events-none -z-[1]" aria-hidden="true">${renderSlot($$result, $$slots["bg"], renderTemplate`${bg ? renderTemplate`${renderComponent($$result, "Fragment", Fragment, {}, { "default": ($$result) => renderTemplate`${unescapeHTML(bg)}` })}` : renderTemplate`<div${addAttribute(["absolute inset-0", { "bg-dark dark:bg-transparent": isDark }], "class:list")}></div>`}`)}</div><div${addAttribute([twMerge("relative mx-auto max-w-7xl px-4 md:px-6 py-12 md:py-16 lg:py-20 text-default intersect-once intersect-quarter intersect-no-queue motion-safe:md:opacity-0 motion-safe:md:intersect:animate-fade", containerClass), { dark: isDark }], "class:list")}>${renderSlot($$result, $$slots["default"])}</div>` })}`;
}, "/Users/mac/Documents/Projects/lifestyle/mkt/tudonofree/site/src/components/ui/WidgetWrapper.astro", void 0);
export { $$Headline as n, $$WidgetWrapper as t };
