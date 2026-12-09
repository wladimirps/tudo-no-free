globalThis.process ??= {};
globalThis.process.env ??= {};
import { b as maybeRenderHead, d as renderComponent, g as renderSlot, y as renderTemplate } from "./jsx-runtime_CgUKJyEc.mjs";
import { t as createComponent } from "./astro-component_ChN2wwIh.mjs";
import { t as createAstro } from "./compiler_qXSUE430.mjs";
import { t as $$PageLayout } from "./PageLayout_BeSfRDkq.mjs";
// src/layouts/MarkdownLayout.astro
createAstro("https://apps.tudonofree.com");
var $$MarkdownLayout = createComponent(($$result, $$props, $$slots) => {
	const Astro = $$result.createAstro($$props, $$slots);
	Astro.self = $$MarkdownLayout;
	const { frontmatter } = Astro.props;
	const metadata = { title: frontmatter?.title };
	return renderTemplate`${renderComponent($$result, "Layout", $$PageLayout, { "metadata": metadata }, { "default": ($$result) => renderTemplate`${maybeRenderHead($$result)}<section class="px-4 py-16 sm:px-6 mx-auto lg:px-8 lg:py-20 max-w-4xl"><h1 class="font-bold font-heading text-4xl md:text-5xl leading-tighter tracking-tighter">${frontmatter.title}</h1><div class="mx-auto prose prose-lg max-w-4xl dark:prose-invert dark:prose-headings:text-slate-300 prose-headings:font-heading prose-headings:leading-tighter prose-headings:tracking-tighter prose-headings:font-bold prose-a:text-primary dark:prose-a:text-blue-400 prose-img:rounded-md prose-img:shadow-lg mt-8">${renderSlot($$result, $$slots["default"])}</div></section>` })}`;
}, "/Users/mac/Documents/Projects/lifestyle/mkt/tudonofree/site/src/layouts/MarkdownLayout.astro", void 0);
export { $$MarkdownLayout as t };
