globalThis.process ??= {};
globalThis.process.env ??= {};
import { S as addAttribute, b as maybeRenderHead, d as renderComponent, j as unescapeHTML, p as Fragment, y as renderTemplate } from "./jsx-runtime_CgUKJyEc.mjs";
import { t as createComponent } from "./astro-component_ChN2wwIh.mjs";
import { t as createAstro } from "./compiler_qXSUE430.mjs";
import { i as $$Button, o as $$Icon } from "./PageLayout_BeSfRDkq.mjs";
import { n as $$Headline, t as $$WidgetWrapper } from "./WidgetWrapper_DsXW5vO3.mjs";
import { t as $$Image } from "./Image_B40BMfdA.mjs";
import { c as getColumnsClass } from "./Layout_B76KWGd-.mjs";
// src/components/widgets/Content.astro
createAstro("https://apps.tudonofree.com");
var $$Content = createComponent(async ($$result, $$props, $$slots) => {
	const Astro = $$result.createAstro($$props, $$slots);
	Astro.self = $$Content;
	const { title = await Astro.slots.render("title"), subtitle = await Astro.slots.render("subtitle"), tagline, content = await Astro.slots.render("content"), callToAction, items = [], columns, image = await Astro.slots.render("image"), isReversed = false, isAfterContent = false, id, isDark = false, classes = {}, bg = await Astro.slots.render("bg") } = Astro.props;
	const columnsClass = getColumnsClass(columns);
	const { aspect = "1/1", ...imageProps } = typeof image === "object" && image ? image : {
		src: "",
		alt: ""
	};
	const aspectClass = {
		"4/3": "aspect-[4/3] object-cover",
		"1/1": "aspect-square object-cover",
		"3/4": "aspect-[3/4] object-cover object-top",
		auto: ""
	}[aspect];
	const aspectSize = {
		"4/3": {
			width: 640,
			height: 480
		},
		"1/1": {
			width: 640,
			height: 640
		},
		"3/4": {
			width: 480,
			height: 640
		},
		auto: {
			width: 640,
			height: void 0
		}
	}[aspect];
	return renderTemplate`${renderComponent($$result, "WidgetWrapper", $$WidgetWrapper, {
		"id": id,
		"isDark": isDark,
		"containerClass": `max-w-7xl mx-auto ${isAfterContent ? "pt-0 md:pt-0 lg:pt-0" : ""} ${classes?.container ?? ""}`,
		"bg": bg
	}, { "default": ($$result) => renderTemplate`${renderComponent($$result, "Headline", $$Headline, {
		"title": title,
		"subtitle": subtitle,
		"tagline": tagline,
		"classes": {
			container: "max-w-xl sm:mx-auto lg:max-w-2xl",
			title: "text-4xl md:text-5xl font-bold tracking-tighter mb-4 font-heading",
			subtitle: "max-w-3xl mx-auto sm:text-center text-xl text-muted dark:text-slate-400",
			...classes?.headline ?? {}
		}
	})}${maybeRenderHead($$result)}<div class="mx-auto max-w-7xl px-0 py-4 md:px-2"><div${addAttribute(`md:flex ${isReversed ? "md:flex-row-reverse" : ""} md:gap-16`, "class")}><div${addAttribute(`md:basis-1/2 self-center ${classes?.content ?? ""}`, "class")}>${content && renderTemplate`<div class="mb-12 text-lg dark:text-slate-400">${unescapeHTML(content)}</div>`}${callToAction && renderTemplate`<div class="mt-[-40px] mb-8 text-primary dark:text-blue-300">${renderComponent($$result, "Button", $$Button, {
		"variant": "link",
		...callToAction
	})}</div>`}${items.length > 0 && renderTemplate`<div${addAttribute(["grid mx-auto gap-y-4 md:gap-y-8 gap-8", columnsClass], "class:list")}>${items.map(({ title: itemTitle, description, icon, callToAction }) => renderTemplate`<div class="intersect-once motion-safe:md:opacity-0 motion-safe:md:intersect:animate-fade"><div class="flex flex-row max-w-none"><div class="flex justify-center">${renderComponent($$result, "Icon", $$Icon, {
		"name": icon || "tabler:check",
		"class": "flex h-7 w-7 items-center justify-center rounded-full bg-green-600 dark:bg-green-700 text-gray-50 p-1 mr-2 rtl:mr-0 rtl:ml-2"
	})}</div><div class="mt-0.5">${itemTitle && renderTemplate`<h3 class="text-lg font-medium leading-6 dark:text-white ml-2 rtl:ml-0 rtl:mr-2">${itemTitle}</h3>`}${description && renderTemplate`<p${addAttribute([{ "mt-3": itemTitle }, "text-muted dark:text-slate-400 ml-2 rtl:ml-0 rtl:mr-2"], "class:list")}>${unescapeHTML(description)}</p>`}${callToAction && renderTemplate`<div${addAttribute([{ "mt-3": itemTitle || description }, "text-lg font-medium leading-6 dark:text-white ml-2 rtl:ml-0 rtl:mr-2"], "class:list")}>${renderComponent($$result, "Button", $$Button, {
		"variant": "link",
		...callToAction
	})}</div>`}</div></div></div>`)}</div>`}</div><div class="mt-10 md:mt-0 md:basis-1/2">${image && renderTemplate`<div${addAttribute(["relative m-auto max-w-4xl", classes?.imageWrapper ?? ""], "class:list")}>${typeof image === "string" ? renderTemplate`${renderComponent($$result, "Fragment", Fragment, {}, { "default": async ($$result) => renderTemplate`${unescapeHTML(image)}` })}` : renderTemplate`${renderComponent($$result, "Image", $$Image, {
		"class:list": ["mx-auto w-full rounded-lg bg-gray-500 shadow-lg", aspectClass],
		"width": aspectSize.width,
		"height": aspectSize.height,
		"widths": [
			400,
			640,
			960
		],
		"sizes": "(max-width: 767px) 100vw, 640px",
		"layout": "constrained",
		"format": "webp",
		...imageProps
	})}`}</div>`}</div></div></div>` })}`;
}, "/Users/mac/Documents/Projects/lifestyle/mkt/tudonofree/site/src/components/widgets/Content.astro", void 0);
export { $$Content as t };
