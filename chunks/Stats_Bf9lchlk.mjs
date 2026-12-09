globalThis.process ??= {};
globalThis.process.env ??= {};
import { S as addAttribute, b as maybeRenderHead, d as renderComponent, y as renderTemplate } from "./jsx-runtime_CgUKJyEc.mjs";
import { t as createComponent } from "./astro-component_ChN2wwIh.mjs";
import { t as createAstro } from "./compiler_qXSUE430.mjs";
import { f as renderScript } from "./Layout_B76KWGd-.mjs";
import { n as $$Headline, t as $$WidgetWrapper } from "./WidgetWrapper_DsXW5vO3.mjs";
import { o as $$Icon } from "./PageLayout_BeSfRDkq.mjs";
// src/components/widgets/Stats.astro
createAstro("https://apps.tudonofree.com");
var $$Stats = createComponent(async ($$result, $$props, $$slots) => {
	const Astro = $$result.createAstro($$props, $$slots);
	Astro.self = $$Stats;
	const { title = await Astro.slots.render("title"), subtitle = await Astro.slots.render("subtitle"), tagline, stats = [], countUp = false, id, isDark = false, classes = {}, bg = await Astro.slots.render("bg") } = Astro.props;
	return renderTemplate`${renderComponent($$result, "WidgetWrapper", $$WidgetWrapper, {
		"id": id,
		"isDark": isDark,
		"containerClass": `max-w-6xl mx-auto ${classes?.container ?? ""}`,
		"bg": bg
	}, { "default": ($$result) => renderTemplate`${renderComponent($$result, "aw-stats", "aw-stats", { "data-count-up": countUp ? "" : void 0 }, { "default": ($$result) => renderTemplate`${renderComponent($$result, "Headline", $$Headline, {
		"title": title,
		"subtitle": subtitle,
		"tagline": tagline,
		"classes": classes?.headline
	})}${maybeRenderHead($$result)}<div class="flex flex-wrap justify-center -m-4 text-center">${stats && stats.map(({ amount, title, icon }) => renderTemplate`<div class="p-4 md:w-1/4 sm:w-1/2 w-full min-w-0 sm:min-w-[220px] text-center md:border-r md:border-gray-200 md:last:border-none dark:md:border-slate-500 intersect-once motion-safe:md:opacity-0 motion-safe:md:intersect:animate-fade intersect-quarter">${icon && renderTemplate`<div class="flex items-center justify-center mx-auto mb-4 text-primary">${renderComponent($$result, "Icon", $$Icon, {
		"name": icon,
		"class": "w-10 h-10"
	})}</div>`}${amount && renderTemplate`<div class="font-heading text-primary text-[2.6rem] font-bold dark:text-white lg:text-5xl xl:text-6xl tabular-nums"${addAttribute(countUp ? String(amount) : void 0, "data-aw-amount")}>${amount}</div>`}${title && renderTemplate`<div class="text-sm font-medium uppercase tracking-widest text-gray-800 dark:text-slate-400 lg:text-base">${title}</div>`}</div>`)}</div>` })}` })}${renderScript($$result, "/Users/mac/Documents/Projects/lifestyle/mkt/tudonofree/site/src/components/widgets/Stats.astro?astro&type=script&index=0&lang.ts")}`;
}, "/Users/mac/Documents/Projects/lifestyle/mkt/tudonofree/site/src/components/widgets/Stats.astro", void 0);
export { $$Stats as t };
