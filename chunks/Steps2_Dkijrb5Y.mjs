globalThis.process ??= {};
globalThis.process.env ??= {};
import { S as addAttribute, b as maybeRenderHead, d as renderComponent, j as unescapeHTML, p as Fragment, y as renderTemplate } from "./jsx-runtime_CgUKJyEc.mjs";
import { t as createComponent } from "./astro-component_ChN2wwIh.mjs";
import { t as createAstro } from "./compiler_qXSUE430.mjs";
import { i as $$Button, o as $$Icon } from "./PageLayout_BeSfRDkq.mjs";
import { n as $$Headline, t as $$WidgetWrapper } from "./WidgetWrapper_DsXW5vO3.mjs";
// src/components/widgets/Steps2.astro
createAstro("https://apps.tudonofree.com");
var $$Steps2 = createComponent(async ($$result, $$props, $$slots) => {
	const Astro = $$result.createAstro($$props, $$slots);
	Astro.self = $$Steps2;
	const { title = await Astro.slots.render("title"), subtitle = await Astro.slots.render("subtitle"), tagline, callToAction = await Astro.slots.render("callToAction"), items = [], isReversed = false, id, isDark = false, classes = {}, bg = await Astro.slots.render("bg") } = Astro.props;
	return renderTemplate`${renderComponent($$result, "WidgetWrapper", $$WidgetWrapper, {
		"id": id,
		"isDark": isDark,
		"containerClass": `max-w-6xl mx-auto ${classes?.container ?? ""}`,
		"bg": bg
	}, { "default": ($$result) => renderTemplate`${maybeRenderHead($$result)}<div${addAttribute(`flex flex-col gap-8 md:gap-12 md:flex-row ${isReversed ? "md:flex-row-reverse" : ""}`, "class")}><div${addAttribute(`w-full lg:w-1/2 gap-8 md:gap-12 ${isReversed ? "lg:ml-16 md:ml-8 ml-0" : "lg:mr-16 md:mr-8 mr-0"}`, "class")}>${renderComponent($$result, "Headline", $$Headline, {
		"title": title,
		"subtitle": subtitle,
		"tagline": tagline,
		"classes": {
			container: "text-center md:text-left rtl:md:text-right mb-4 md:mb-8",
			title: "mb-4 text-3xl lg:text-4xl font-bold font-heading",
			subtitle: "mb-8 text-xl text-muted dark:text-slate-400",
			...classes?.headline ?? {}
		}
	})}<div class="w-full text-center md:text-left rtl:md:text-right">${typeof callToAction === "string" ? renderTemplate`${renderComponent($$result, "Fragment", Fragment, {}, { "default": async ($$result) => renderTemplate`${unescapeHTML(callToAction)}` })}` : callToAction && callToAction.text && callToAction.href && renderTemplate`${renderComponent($$result, "Button", $$Button, {
		"variant": "primary",
		...callToAction,
		"class": "mb-12 w-auto"
	})}`}</div></div><div class="w-full lg:w-1/2 px-0"><ul class="space-y-10">${items && items.length ? items.map(({ title: title2, description, icon }, index) => renderTemplate`<li class="flex md:-mx-4"><div class="pr-4 sm:pl-4 rtl:pr-0 rtl:pl-4 rtl:sm:pl-0 rtl:sm:pr-4"><span class="flex w-16 h-16 mx-auto items-center justify-center text-2xl font-bold rounded-full bg-blue-100 text-primary">${icon ? renderTemplate`${renderComponent($$result, "Icon", $$Icon, {
		"name": icon,
		"class": "w-6 h-6 icon-bold"
	})}` : index + 1}</span></div><div class="pl-4 rtl:pl-0 rtl:pr-4"><h3 class="mb-4 text-xl font-semibold font-heading">${unescapeHTML(title2)}</h3><p class="text-muted dark:text-gray-400">${unescapeHTML(description)}</p></div></li>`) : ""}</ul></div></div>` })}`;
}, "/Users/mac/Documents/Projects/lifestyle/mkt/tudonofree/site/src/components/widgets/Steps2.astro", void 0);
export { $$Steps2 as t };
