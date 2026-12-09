globalThis.process ??= {};
globalThis.process.env ??= {};
import { S as addAttribute, b as maybeRenderHead, d as renderComponent, j as unescapeHTML, p as Fragment, y as renderTemplate } from "./jsx-runtime_CgUKJyEc.mjs";
import { t as createComponent } from "./astro-component_ChN2wwIh.mjs";
import { t as createAstro } from "./compiler_qXSUE430.mjs";
import { o as $$Icon } from "./PageLayout_BeSfRDkq.mjs";
import { t as $$Image } from "./Image_B40BMfdA.mjs";
import { t as $$WidgetWrapper } from "./WidgetWrapper_DsXW5vO3.mjs";
// src/components/widgets/SocialProof.astro
createAstro("https://apps.tudonofree.com");
var $$SocialProof = createComponent(async ($$result, $$props, $$slots) => {
	const Astro = $$result.createAstro($$props, $$slots);
	Astro.self = $$SocialProof;
	const { items = [], layout = "strip", id, isDark = false, classes = {}, bg = await Astro.slots.render("bg") } = Astro.props;
	const badges = layout === "badges";
	return renderTemplate`${renderComponent($$result, "WidgetWrapper", $$WidgetWrapper, {
		"id": id,
		"isDark": isDark,
		"containerClass": `max-w-6xl mx-auto !py-6 md:!py-8 ${classes?.container ?? ""}`,
		"bg": bg
	}, { "default": ($$result) => renderTemplate`${maybeRenderHead($$result)}<ul${addAttribute(["list-none", badges ? "flex flex-wrap justify-center gap-3" : ["grid gap-x-4 gap-y-5 md:flex md:flex-wrap md:items-stretch md:justify-center md:gap-y-4 md:divide-x md:divide-gray-200 dark:md:divide-slate-700", items.length % 2 ? "mx-auto w-fit grid-cols-1 justify-items-start md:w-auto" : "grid-cols-2"]], "class:list")}>${items.map(({ label, value, icon, image, href, rating, color }) => {
		const Item = href ? "a" : "div";
		return renderTemplate`<li${addAttribute(badges ? "" : "flex justify-center md:px-8 lg:px-12", "class:list")}>${renderComponent($$result, "Item", Item, {
			"href": href,
			"target": href ? "_blank" : void 0,
			"rel": href ? "noopener noreferrer" : void 0,
			"class:list": [
				"flex items-center",
				badges ? "gap-2 rounded-full border border-gray-200 bg-white px-4 py-2 text-sm shadow-sm dark:border-slate-700 dark:bg-slate-900" : "gap-3",
				href ? "group" : ""
			]
		}, { "default": ($$result) => renderTemplate`${image ? typeof image === "string" ? renderTemplate`${renderComponent($$result, "Fragment", Fragment, {}, { "default": async ($$result) => renderTemplate`${unescapeHTML(image)}` })}` : renderTemplate`${renderComponent($$result, "Image", $$Image, {
			"class": "h-8 w-8 object-contain",
			"width": 32,
			"height": 32,
			"layout": "fixed",
			"format": "webp",
			...image
		})}` : icon && renderTemplate`${renderComponent($$result, "Icon", $$Icon, {
			"name": icon,
			"class:list": [
				"shrink-0",
				color || "text-primary",
				badges ? "h-5 w-5" : "h-8 w-8"
			]
		})}`}<span${addAttribute(badges ? "flex items-baseline gap-1.5" : "text-left", "class:list")}><span${addAttribute(["font-bold leading-tight text-heading group-hover:text-primary", badges ? "text-sm" : "block text-lg"], "class:list")}>${value}</span>${rating && renderTemplate`<span class="flex gap-0.5 text-amber-400"${addAttribute(`${rating} out of 5 stars`, "aria-label")}>${Array.from({ length: 5 }).map((_, i) => renderTemplate`${renderComponent($$result, "Icon", $$Icon, {
			"name": i < Math.round(rating) ? "tabler:star-filled" : "tabler:star",
			"class": "h-3.5 w-3.5"
		})}`)}</span>`}${label && renderTemplate`<span${addAttribute(["text-sm text-muted", badges ? "" : "block"], "class:list")}>${label}</span>`}</span>` })}</li>`;
	})}</ul>` })}`;
}, "/Users/mac/Documents/Projects/lifestyle/mkt/tudonofree/site/src/components/widgets/SocialProof.astro", void 0);
export { $$SocialProof as t };
