globalThis.process ??= {};
globalThis.process.env ??= {};
import { S as addAttribute, b as maybeRenderHead, d as renderComponent, y as renderTemplate } from "./jsx-runtime_CgUKJyEc.mjs";
import { t as createComponent } from "./astro-component_ChN2wwIh.mjs";
import { t as createAstro } from "./compiler_qXSUE430.mjs";
import { i as $$Button } from "./PageLayout_BeSfRDkq.mjs";
import { n as $$Headline, t as $$WidgetWrapper } from "./WidgetWrapper_DsXW5vO3.mjs";
// src/components/ui/Form.astro
createAstro("https://apps.tudonofree.com");
var $$Form = createComponent(($$result, $$props, $$slots) => {
	const Astro = $$result.createAstro($$props, $$slots);
	Astro.self = $$Form;
	const { inputs, textarea, disclaimer, button = "Contact us", description = "" } = Astro.props;
	return renderTemplate`${maybeRenderHead($$result)}<form>${inputs && inputs.map(({ type = "text", name, label = "", autocomplete = "on", placeholder = "" }) => name && renderTemplate`<div class="mb-6">${label && renderTemplate`<label${addAttribute(name, "for")} class="block text-sm font-medium">${label}</label>`}<input${addAttribute(type, "type")}${addAttribute(name, "name")}${addAttribute(name, "id")}${addAttribute(autocomplete, "autocomplete")}${addAttribute(placeholder, "placeholder")} class="py-3 px-4 block w-full text-md rounded-lg border border-gray-200 dark:border-gray-700 bg-white dark:bg-slate-900"></div>`)}${textarea && renderTemplate`<div><label for="textarea" class="block text-sm font-medium">${textarea.label}</label><textarea id="textarea"${addAttribute(textarea.name ? textarea.name : "message", "name")}${addAttribute(textarea.rows ? textarea.rows : 4, "rows")}${addAttribute(textarea.placeholder, "placeholder")} class="py-3 px-4 block w-full text-md rounded-lg border border-gray-200 dark:border-gray-700 bg-white dark:bg-slate-900"></textarea></div>`}${disclaimer && renderTemplate`<div class="mt-3 flex items-start"><div class="flex mt-0.5"><input id="disclaimer" name="disclaimer" type="checkbox" class="cursor-pointer mt-1 py-3 px-4 block w-full text-md rounded-lg border border-gray-200 dark:border-gray-700 bg-white dark:bg-slate-900"></div><div class="ml-3"><label for="disclaimer" class="cursor-pointer select-none text-sm text-gray-600 dark:text-gray-400">${disclaimer.label}</label></div></div>`}${button && renderTemplate`<div class="mt-10 grid">${renderComponent($$result, "Button", $$Button, {
		"variant": "primary",
		"type": "submit"
	}, { "default": ($$result) => renderTemplate`${button}` })}</div>`}${description && renderTemplate`<div class="mt-3 text-center"><p class="text-sm text-gray-600 dark:text-gray-400">${description}</p></div>`}</form>`;
}, "/Users/mac/Documents/Projects/lifestyle/mkt/tudonofree/site/src/components/ui/Form.astro", void 0);
// src/components/widgets/Contact.astro
createAstro("https://apps.tudonofree.com");
var $$Contact = createComponent(async ($$result, $$props, $$slots) => {
	const Astro = $$result.createAstro($$props, $$slots);
	Astro.self = $$Contact;
	const { title = await Astro.slots.render("title"), subtitle = await Astro.slots.render("subtitle"), tagline = await Astro.slots.render("tagline"), inputs, textarea, disclaimer, button, description, id, isDark = false, classes = {}, bg = await Astro.slots.render("bg") } = Astro.props;
	return renderTemplate`${renderComponent($$result, "WidgetWrapper", $$WidgetWrapper, {
		"id": id,
		"isDark": isDark,
		"containerClass": `max-w-7xl mx-auto ${classes?.container ?? ""}`,
		"bg": bg
	}, { "default": ($$result) => renderTemplate`${renderComponent($$result, "Headline", $$Headline, {
		"title": title,
		"subtitle": subtitle,
		"tagline": tagline,
		"classes": classes?.headline
	})}${inputs && renderTemplate`${maybeRenderHead($$result)}<div class="flex flex-col max-w-xl mx-auto rounded-lg backdrop-blur border border-gray-200 dark:border-gray-700 bg-white dark:bg-slate-900 shadow p-4 sm:p-6 lg:p-8 w-full">${renderComponent($$result, "FormContainer", $$Form, {
		"inputs": inputs,
		"textarea": textarea,
		"disclaimer": disclaimer,
		"button": button,
		"description": description
	})}</div>`}` })}`;
}, "/Users/mac/Documents/Projects/lifestyle/mkt/tudonofree/site/src/components/widgets/Contact.astro", void 0);
export { $$Contact as t };
