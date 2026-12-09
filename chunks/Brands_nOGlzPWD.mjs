globalThis.process ??= {};
globalThis.process.env ??= {};
import { S as addAttribute, b as maybeRenderHead, d as renderComponent, y as renderTemplate } from "./jsx-runtime_CgUKJyEc.mjs";
import { t as createComponent } from "./astro-component_ChN2wwIh.mjs";
import { t as createAstro } from "./compiler_qXSUE430.mjs";
import { o as $$Icon } from "./PageLayout_BeSfRDkq.mjs";
import { t as $$Image } from "./Image_B40BMfdA.mjs";
import { n as $$Headline, t as $$WidgetWrapper } from "./WidgetWrapper_DsXW5vO3.mjs";
// src/components/widgets/Brands.astro
createAstro("https://apps.tudonofree.com");
var $$Brands = createComponent(async ($$result, $$props, $$slots) => {
	const Astro = $$result.createAstro($$props, $$slots);
	Astro.self = $$Brands;
	const { title = await Astro.slots.render("title"), subtitle = await Astro.slots.render("subtitle"), tagline = await Astro.slots.render("tagline"), icons = [], images = [], variant = "grid", grayscale = false, boxed = true, id, isDark = false, classes = {}, bg = await Astro.slots.render("bg") } = Astro.props;
	const logoClass = ["max-h-12 transition", grayscale ? "grayscale opacity-70 hover:grayscale-0 hover:opacity-100 dark:brightness-0 dark:invert dark:hover:brightness-100 dark:hover:invert-0" : ""].join(" ");
	const boxClass = boxed ? "py-1 px-3 rounded-md bg-white/90 dark:bg-gray-200" : "py-1 px-3";
	const isMarquee = variant === "marquee";
	const duration = `${Math.max(20, (icons.length + images.length) * 4)}s`;
	return renderTemplate`${renderComponent($$result, "WidgetWrapper", $$WidgetWrapper, {
		"id": id,
		"isDark": isDark,
		"containerClass": `max-w-6xl mx-auto ${classes?.container ?? ""}`,
		"bg": bg,
		"data-astro-cid-vlsez2m4": true
	}, { "default": ($$result) => renderTemplate`${renderComponent($$result, "Headline", $$Headline, {
		"title": title,
		"subtitle": subtitle,
		"tagline": tagline,
		"classes": classes?.headline,
		"data-astro-cid-vlsez2m4": true
	})}${maybeRenderHead($$result)}<div${addAttribute([isMarquee ? "aw-marquee overflow-hidden [mask-image:linear-gradient(to_right,transparent,black_10%,black_90%,transparent)]" : "flex flex-wrap justify-center gap-x-6 sm:gap-x-12 lg:gap-x-24"], "class:list")}${addAttribute(isMarquee ? `--aw-marquee-duration: ${duration}` : void 0, "style")} data-astro-cid-vlsez2m4>${[0, ...isMarquee ? [1] : []].map((copy) => renderTemplate`<div${addAttribute([isMarquee ? "aw-marquee-track flex shrink-0 items-center gap-x-12 lg:gap-x-20 pr-12 lg:pr-20" : "contents"], "class:list")}${addAttribute(copy === 1 ? "true" : void 0, "aria-hidden")} data-astro-cid-vlsez2m4>${icons && icons.map((icon) => renderTemplate`${renderComponent($$result, "Icon", $$Icon, {
		"name": icon,
		"class:list": ["py-3 lg:py-5 w-12 h-auto mx-auto sm:mx-0 text-gray-500", logoClass],
		"data-astro-cid-vlsez2m4": true
	})}`)}${images && images.map((image) => image.src && (image.href ? renderTemplate`<a${addAttribute(image.href, "href")}${addAttribute(["flex justify-center my-2 lg:my-4", boxClass], "class:list")} target="_blank" rel="noopener noreferrer"${addAttribute(copy === 1 ? -1 : void 0, "tabindex")} data-astro-cid-vlsez2m4>${renderComponent($$result, "Image", $$Image, {
		"src": image.src,
		"alt": image.alt || "",
		"class": logoClass,
		"width": 120,
		"height": 48,
		"format": "webp",
		"data-astro-cid-vlsez2m4": true
	})}</a>` : renderTemplate`<div${addAttribute(["flex justify-center my-2 lg:my-4", boxClass], "class:list")} data-astro-cid-vlsez2m4>${renderComponent($$result, "Image", $$Image, {
		"src": image.src,
		"alt": image.alt || "",
		"class": logoClass,
		"width": 120,
		"height": 48,
		"format": "webp",
		"data-astro-cid-vlsez2m4": true
	})}</div>`))}</div>`)}</div>` })}`;
}, "/Users/mac/Documents/Projects/lifestyle/mkt/tudonofree/site/src/components/widgets/Brands.astro", void 0);
export { $$Brands as t };
