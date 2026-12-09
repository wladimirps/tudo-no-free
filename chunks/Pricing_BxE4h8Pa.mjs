globalThis.process ??= {};
globalThis.process.env ??= {};
import { S as addAttribute, b as maybeRenderHead, d as renderComponent, j as unescapeHTML, p as Fragment, y as renderTemplate } from "./jsx-runtime_CgUKJyEc.mjs";
import { t as createComponent } from "./astro-component_ChN2wwIh.mjs";
import { t as createAstro } from "./compiler_qXSUE430.mjs";
import { f as renderScript } from "./Layout_B76KWGd-.mjs";
import { i as $$Button, o as $$Icon } from "./PageLayout_BeSfRDkq.mjs";
import { n as $$Headline, t as $$WidgetWrapper } from "./WidgetWrapper_DsXW5vO3.mjs";
// src/components/widgets/Pricing.astro
createAstro("https://apps.tudonofree.com");
var $$Pricing = createComponent(async ($$result, $$props, $$slots) => {
	const Astro = $$result.createAstro($$props, $$slots);
	Astro.self = $$Pricing;
	const { title = await Astro.slots.render("title"), subtitle = await Astro.slots.render("subtitle"), tagline = await Astro.slots.render("tagline"), prices = [], currency = "$", billingLabels = {
		monthly: "Monthly",
		yearly: "Yearly"
	}, id, isDark = false, classes = {}, bg = await Astro.slots.render("bg") } = Astro.props;
	const isDual = (price) => typeof price === "object" && price !== null && "monthly" in price;
	const hasToggle = prices.some(({ price }) => isDual(price));
	const periodFor = (period, billing) => typeof period === "object" && period !== null ? period[billing] : period;
	return renderTemplate`${renderComponent($$result, "WidgetWrapper", $$WidgetWrapper, {
		"id": id,
		"isDark": isDark,
		"containerClass": `max-w-7xl mx-auto ${classes?.container ?? ""}`,
		"bg": bg,
		"data-astro-cid-dasjktz7": true
	}, { "default": ($$result) => renderTemplate`${renderComponent($$result, "Headline", $$Headline, {
		"title": title,
		"subtitle": subtitle,
		"tagline": tagline,
		"classes": classes?.headline,
		"data-astro-cid-dasjktz7": true
	})}${renderComponent($$result, "aw-pricing", "aw-pricing", {
		"data-billing": "monthly",
		"data-astro-cid-dasjktz7": true
	}, { "default": ($$result) => renderTemplate`${hasToggle && renderTemplate`${maybeRenderHead($$result)}<div class="mb-8 flex justify-center" data-astro-cid-dasjktz7><div class="inline-flex rounded-full border border-gray-200 dark:border-gray-700 bg-white dark:bg-slate-900 p-1 text-sm font-medium" role="group" aria-label="Billing period" data-astro-cid-dasjktz7><button type="button" class="aw-billing-btn rounded-full px-4 py-1.5 transition data-[active]:bg-primary data-[active]:text-white" data-billing="monthly" data-active aria-pressed="true" data-astro-cid-dasjktz7>${billingLabels.monthly}</button><button type="button" class="aw-billing-btn rounded-full px-4 py-1.5 transition data-[active]:bg-primary data-[active]:text-white" data-billing="yearly" aria-pressed="false" data-astro-cid-dasjktz7>${billingLabels.yearly}</button></div></div>`}<div class="flex items-stretch justify-center" data-astro-cid-dasjktz7><div class="grid grid-cols-3 gap-4 dark:text-white sm:grid-cols-2 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-3" data-astro-cid-dasjktz7>${prices && prices.map(({ title, subtitle, price, period, note, items, callToAction, hasRibbon = false, ribbonTitle, highlight }) => renderTemplate`<div class="col-span-3 mx-auto flex w-full sm:col-span-1 md:col-span-1 lg:col-span-1 xl:col-span-1 intersect-once motion-safe:md:intersect:animate-fade motion-safe:md:opacity-0 intersect-quarter" data-astro-cid-dasjktz7>${price !== void 0 && period && renderTemplate`<div${addAttribute(["rounded-lg backdrop-blur border bg-white dark:bg-slate-900 shadow px-6 py-8 flex w-full max-w-sm flex-col justify-between text-center", highlight ? "border-primary ring-1 ring-primary" : "border-gray-200 dark:border-gray-700"], "class:list")} data-astro-cid-dasjktz7>${hasRibbon && ribbonTitle && renderTemplate`<div class="absolute right-[-5px] 2xl:right-[-8px] rtl:right-auto rtl:left-[-8px] rtl:2xl:left-[-10px] top-[-5px] 2xl:top-[-10px] z-[1] h-[100px] w-[100px] overflow-hidden text-right" data-astro-cid-dasjktz7><span class="absolute top-[19px] right-[-21px] rtl:right-auto rtl:left-[-21px] block w-full rotate-45 rtl:-rotate-45 bg-green-700 text-center text-[10px] font-bold uppercase leading-5 text-white shadow-[0_3px_10px_-5px_rgba(0,0,0,0.3)] before:absolute before:left-0 before:top-full before:z-[-1] before:border-[3px] before:border-r-transparent before:border-b-transparent before:border-l-green-800 before:border-t-green-800 before:content-[''] after:absolute after:right-0 after:top-full after:z-[-1] after:border-[3px] after:border-l-transparent after:border-b-transparent after:border-r-green-800 after:border-t-green-800 after:content-['']" data-astro-cid-dasjktz7>${ribbonTitle}</span></div>`}<div class="px-2 py-0" data-astro-cid-dasjktz7>${title && renderTemplate`<h3 class="text-center text-xl font-semibold uppercase leading-6 tracking-wider mb-2" data-astro-cid-dasjktz7>${title}</h3>`}${subtitle && renderTemplate`<p class="font-light sm:text-lg text-gray-600 dark:text-slate-400" data-astro-cid-dasjktz7>${subtitle}</p>`}<div class="my-8" data-astro-cid-dasjktz7>${(isDual(price) ? ["monthly", "yearly"] : ["monthly"]).map((billing) => renderTemplate`<div${addAttribute(["aw-price", `aw-price-${billing}`], "class:list")}${addAttribute(billing, "data-billing")} data-astro-cid-dasjktz7><div class="flex items-center justify-center text-center mb-1" data-astro-cid-dasjktz7><span class="text-5xl" data-astro-cid-dasjktz7>${currency}</span><span class="text-6xl font-extrabold" data-astro-cid-dasjktz7>${isDual(price) ? price[billing] : price}</span></div><span class="text-base leading-6 lowercase text-gray-600 dark:text-slate-400" data-astro-cid-dasjktz7>${periodFor(period, billing)}</span></div>`)}${note && renderTemplate`<p class="mt-2 text-sm text-muted" data-astro-cid-dasjktz7>${note}</p>`}</div>${items && renderTemplate`<ul class="my-8 md:my-10 space-y-2 text-left" data-astro-cid-dasjktz7>${items.map(({ description, icon }) => description && renderTemplate`<li class="mb-1.5 flex items-start space-x-3 leading-7" data-astro-cid-dasjktz7><div class="rounded-full bg-primary mt-1" data-astro-cid-dasjktz7>${renderComponent($$result, "Icon", $$Icon, {
		"name": icon ? icon : "tabler:check",
		"class": "w-5 h-5 font-bold p-1 text-white",
		"data-astro-cid-dasjktz7": true
	})}</div><span data-astro-cid-dasjktz7>${description}</span></li>`)}</ul>`}</div>${callToAction && renderTemplate`<div${addAttribute(`flex justify-center`, "class")} data-astro-cid-dasjktz7>${typeof callToAction === "string" ? renderTemplate`${renderComponent($$result, "Fragment", Fragment, {}, { "default": async ($$result) => renderTemplate`${unescapeHTML(callToAction)}` })}` : callToAction && callToAction.href && renderTemplate`${renderComponent($$result, "Button", $$Button, {
		...hasRibbon || highlight ? { variant: "primary" } : {},
		...callToAction,
		"data-astro-cid-dasjktz7": true
	})}`}</div>`}</div>`}</div>`)}</div></div>` })}` })}${renderScript($$result, "/Users/mac/Documents/Projects/lifestyle/mkt/tudonofree/site/src/components/widgets/Pricing.astro?astro&type=script&index=0&lang.ts")}`;
}, "/Users/mac/Documents/Projects/lifestyle/mkt/tudonofree/site/src/components/widgets/Pricing.astro", void 0);
export { $$Pricing as t };
