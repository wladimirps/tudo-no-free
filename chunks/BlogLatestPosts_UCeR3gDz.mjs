globalThis.process ??= {};
globalThis.process.env ??= {};
import { S as addAttribute, b as maybeRenderHead, d as renderComponent, j as unescapeHTML, p as Fragment, y as renderTemplate } from "./jsx-runtime_CgUKJyEc.mjs";
import { t as createComponent } from "./astro-component_ChN2wwIh.mjs";
import { t as createAstro } from "./compiler_qXSUE430.mjs";
import { i as getBlogPermalink, l as APP_BLOG, n as findImage, o as getPermalink } from "./Layout_B76KWGd-.mjs";
import { t as $$Image } from "./Image_B40BMfdA.mjs";
import { t as $$WidgetWrapper } from "./WidgetWrapper_DsXW5vO3.mjs";
import { i as $$Button } from "./PageLayout_BeSfRDkq.mjs";
// src/components/blog/GridItem.astro
createAstro("https://apps.tudonofree.com");
var $$GridItem = createComponent(async ($$result, $$props, $$slots) => {
	const Astro = $$result.createAstro($$props, $$slots);
	Astro.self = $$GridItem;
	const { post } = Astro.props;
	const image = await findImage(post.image);
	const link = APP_BLOG?.post?.isEnabled ? getPermalink(post.permalink, "post") : "";
	return renderTemplate`${maybeRenderHead($$result)}<article class="mb-6 transition intersect-once intersect-quarter motion-safe:md:opacity-0 motion-safe:md:intersect:animate-fade"><div class="relative md:h-64 bg-gray-400 dark:bg-slate-700 rounded shadow-lg mb-6">${image && (link ? renderTemplate`<a${addAttribute(link, "href")}>${renderComponent($$result, "Image", $$Image, {
		"src": image,
		"class": "w-full md:h-full object-cover rounded shadow-lg bg-gray-400 dark:bg-slate-700",
		"widths": [400, 900],
		"width": 900,
		"height": 506,
		"sizes": "(max-width: 900px) 400px, 900px",
		"alt": post.title,
		"format": "webp",
		"loading": "lazy",
		"decoding": "async"
	})}</a>` : renderTemplate`${renderComponent($$result, "Image", $$Image, {
		"src": image,
		"class": "w-full md:h-full object-cover rounded shadow-lg bg-gray-400 dark:bg-slate-700",
		"widths": [400, 900],
		"width": 900,
		"height": 506,
		"sizes": "(max-width: 900px) 400px, 900px",
		"alt": post.title,
		"format": "webp",
		"loading": "lazy",
		"decoding": "async"
	})}`)}</div><h3 class="text-xl sm:text-2xl font-bold leading-tight mb-2 font-heading dark:text-slate-300">${link ? renderTemplate`<a class="inline-block hover:text-primary dark:hover:text-blue-700 transition ease-in duration-200"${addAttribute(link, "href")}>${post.title}</a>` : post.title}</h3><p class="text-muted dark:text-slate-400 text-lg">${post.excerpt}</p></article>`;
}, "/Users/mac/Documents/Projects/lifestyle/mkt/tudonofree/site/src/components/blog/GridItem.astro", void 0);
// src/components/blog/Grid.astro
createAstro("https://apps.tudonofree.com");
var $$Grid = createComponent(($$result, $$props, $$slots) => {
	const Astro = $$result.createAstro($$props, $$slots);
	Astro.self = $$Grid;
	const { posts } = Astro.props;
	return renderTemplate`${maybeRenderHead($$result)}<div class="grid gap-6 row-gap-5 md:grid-cols-2 lg:grid-cols-4 -mb-6">${posts.map((post) => renderTemplate`${renderComponent($$result, "Item", $$GridItem, { "post": post })}`)}</div>`;
}, "/Users/mac/Documents/Projects/lifestyle/mkt/tudonofree/site/src/components/blog/Grid.astro", void 0);
// src/utils/blog.ts
var load = async function() {
	return [];
};
var _posts;
APP_BLOG.isEnabled;
APP_BLOG.isRelatedPostsEnabled;
APP_BLOG.list.isEnabled;
APP_BLOG.post.isEnabled;
APP_BLOG.category.isEnabled;
APP_BLOG.tag.isEnabled;
APP_BLOG.list.robots;
APP_BLOG.post.robots;
APP_BLOG.category.robots;
APP_BLOG.tag.robots;
APP_BLOG?.postsPerPage;
/** */
var fetchPosts = async () => {
	if (!_posts) _posts = await load();
	return _posts;
};
/** */
var findLatestPosts = async ({ count }) => {
	const _count = count || 4;
	const posts = await fetchPosts();
	return posts ? posts.slice(0, _count) : [];
};
// src/components/widgets/BlogLatestPosts.astro
createAstro("https://apps.tudonofree.com");
var $$BlogLatestPosts = createComponent(async ($$result, $$props, $$slots) => {
	const Astro = $$result.createAstro($$props, $$slots);
	Astro.self = $$BlogLatestPosts;
	const { title = await Astro.slots.render("title"), linkText = "View all posts", linkUrl = getBlogPermalink(), information = await Astro.slots.render("information"), count = 4, id, isDark = false, classes = {}, bg = await Astro.slots.render("bg") } = Astro.props;
	const posts = APP_BLOG.isEnabled ? await findLatestPosts({ count }) : [];
	return renderTemplate`${APP_BLOG.isEnabled ? renderTemplate`${renderComponent($$result, "WidgetWrapper", $$WidgetWrapper, {
		"id": id,
		"isDark": isDark,
		"containerClass": classes?.container,
		"bg": bg
	}, { "default": ($$result) => renderTemplate`${maybeRenderHead($$result)}<div class="flex flex-col lg:justify-between lg:flex-row mb-8">${title && renderTemplate`<div class="md:max-w-sm"><h2 class="text-3xl font-bold tracking-tight sm:text-4xl sm:leading-none group font-heading mb-2">${unescapeHTML(title)}</h2>${APP_BLOG.list.isEnabled && linkText && linkUrl && renderTemplate`${renderComponent($$result, "Button", $$Button, {
		"variant": "link",
		"href": linkUrl
	}, { "default": ($$result) => renderTemplate`${" "}${linkText} »
              ` })}`}</div>`}${information && renderTemplate`<p class="text-muted dark:text-slate-400 lg:text-sm lg:max-w-md">${unescapeHTML(information)}</p>`}</div>${renderComponent($$result, "Grid", $$Grid, { "posts": posts })}` })}` : renderTemplate`${renderComponent($$result, "Fragment", Fragment, {})}`}`;
}, "/Users/mac/Documents/Projects/lifestyle/mkt/tudonofree/site/src/components/widgets/BlogLatestPosts.astro", void 0);
export { $$BlogLatestPosts as t };
