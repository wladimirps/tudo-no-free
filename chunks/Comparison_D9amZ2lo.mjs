globalThis.process ??= {};
globalThis.process.env ??= {};
import { S as addAttribute, b as maybeRenderHead, d as renderComponent, p as Fragment, y as renderTemplate } from "./jsx-runtime_CgUKJyEc.mjs";
import { t as createComponent } from "./astro-component_ChN2wwIh.mjs";
import { t as createAstro } from "./compiler_qXSUE430.mjs";
import { i as $$Button, o as $$Icon } from "./PageLayout_BeSfRDkq.mjs";
import { n as $$Headline, t as $$WidgetWrapper } from "./WidgetWrapper_DsXW5vO3.mjs";
// src/components/widgets/Comparison.astro
createAstro("https://apps.tudonofree.com");
var $$Comparison = createComponent(async ($$result, $$props, $$slots) => {
	const Astro = $$result.createAstro($$props, $$slots);
	Astro.self = $$Comparison;
	const { title = await Astro.slots.render("title"), subtitle = await Astro.slots.render("subtitle"), tagline = await Astro.slots.render("tagline"), columns = [], rows = [], mode = "features", firstColumnLabel = "", id, isDark = false, classes = {}, bg = await Astro.slots.render("bg") } = Astro.props;
	const groups = [];
	for (const row of rows) {
		const last = groups[groups.length - 1];
		if (last && last.group === row.group) last.rows.push(row);
		else groups.push({
			group: row.group,
			rows: [row]
		});
	}
	const hasGroups = groups.some((g) => g.group);
	const hasActions = columns.some((c) => c.callToAction);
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
	})}${maybeRenderHead($$result)}<div class="overflow-x-auto rounded-lg border border-gray-200 dark:border-slate-700"><table class="w-full min-w-[40rem] border-collapse text-left text-sm md:text-base"><thead><tr class="border-b border-gray-200 dark:border-slate-700"><th scope="col" class="sticky left-0 z-10 bg-page w-1/3 px-4 py-4 align-bottom font-semibold text-muted">${firstColumnLabel}</th>${columns.map(({ title: colTitle, subtitle: colSubtitle, highlight }) => renderTemplate`<th scope="col"${addAttribute(["px-4 py-4 text-center align-bottom", highlight ? "bg-primary/5 dark:bg-primary/10 text-primary" : ""], "class:list")}><span class="block text-lg font-bold font-heading text-heading">${colTitle}</span>${colSubtitle && renderTemplate`<span class="block text-sm font-normal text-muted">${colSubtitle}</span>`}${mode === "versus" && highlight && renderTemplate`<span class="mt-1 inline-block rounded-full bg-primary px-2 py-0.5 text-xs font-semibold uppercase tracking-wide text-white">Recommended</span>`}</th>`)}</tr></thead><tbody>${groups.map(({ group, rows: groupRows }) => renderTemplate`${renderComponent($$result, "Fragment", Fragment, {}, { "default": ($$result) => renderTemplate`${hasGroups && group && renderTemplate`<tr class="bg-gray-50 dark:bg-slate-800/60"><th scope="colgroup"${addAttribute(columns.length + 1, "colspan")} class="sticky left-0 px-4 py-2 text-xs font-semibold uppercase tracking-wider text-muted">${group}</th></tr>`}${groupRows.map(({ label, description, values }) => renderTemplate`<tr class="border-b border-gray-200 last:border-0 dark:border-slate-700"><th scope="row" class="sticky left-0 z-10 bg-page px-4 py-3 font-medium text-default">${label}${description && renderTemplate`<span class="block text-xs font-normal text-muted">${description}</span>`}</th>${columns.map(({ highlight }, index) => {
		const value = values[index];
		return renderTemplate`<td${addAttribute(["px-4 py-3 text-center", highlight ? "bg-primary/5 dark:bg-primary/10" : ""], "class:list")}>${value === true ? renderTemplate`${renderComponent($$result, "Icon", $$Icon, {
			"name": "tabler:circle-check-filled",
			"class": "mx-auto h-6 w-6 text-primary",
			"aria-label": "Included"
		})}` : value === false || value === void 0 || value === "" ? renderTemplate`${renderComponent($$result, "Icon", $$Icon, {
			"name": "tabler:minus",
			"class": "mx-auto h-5 w-5 text-gray-300 dark:text-slate-600",
			"aria-label": "Not included"
		})}` : renderTemplate`<span class="text-default">${value}</span>`}</td>`;
	})}</tr>`)}` })}`)}</tbody>${hasActions && renderTemplate`<tfoot><tr><td class="sticky left-0 bg-page px-4 py-4"></td>${columns.map(({ callToAction, highlight }) => renderTemplate`<td${addAttribute(["px-4 py-4 text-center", highlight ? "bg-primary/5 dark:bg-primary/10" : ""], "class:list")}>${callToAction && renderTemplate`${renderComponent($$result, "Button", $$Button, {
		"variant": highlight ? "primary" : "secondary",
		...callToAction,
		"class": "w-full max-w-[12rem]"
	})}`}</td>`)}</tr></tfoot>`}</table></div>` })}`;
}, "/Users/mac/Documents/Projects/lifestyle/mkt/tudonofree/site/src/components/widgets/Comparison.astro", void 0);
export { $$Comparison as t };
