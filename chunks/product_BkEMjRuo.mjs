globalThis.process ??= {};
globalThis.process.env ??= {};
import { r as __exportAll } from "./rolldown-runtime_Dh9938uW.mjs";
import { S as addAttribute, b as maybeRenderHead, d as renderComponent, j as unescapeHTML, p as Fragment, y as renderTemplate } from "./jsx-runtime_CgUKJyEc.mjs";
import { t as createComponent } from "./astro-component_ChN2wwIh.mjs";
import { t as createAstro } from "./compiler_qXSUE430.mjs";
import { n as $$LandingLayout, t as $$Note } from "./Note_Cp7RTsEk.mjs";
import { t as $$Hero } from "./Hero_DitrgAYu.mjs";
import { t as $$Content } from "./Content_CinIWxX3.mjs";
import { t as $$Steps2 } from "./Steps2_Dkijrb5Y.mjs";
import { t as $$Features2 } from "./Features2_b0V2QiuF.mjs";
import { t as $$Testimonials } from "./Testimonials_BDTGxbIQ.mjs";
import { t as $$FAQs } from "./FAQs_C2uHD1ay.mjs";
import { t as $$CallToAction } from "./CallToAction_CR1cW242.mjs";
import { o as $$Icon } from "./PageLayout_BeSfRDkq.mjs";
import { t as $$Image } from "./Image_B40BMfdA.mjs";
import { n as $$Headline, t as $$WidgetWrapper } from "./WidgetWrapper_DsXW5vO3.mjs";
import { f as renderScript, o as getPermalink } from "./Layout_B76KWGd-.mjs";
// src/components/widgets/FeatureTabs.astro
createAstro("https://apps.tudonofree.com");
var $$FeatureTabs = createComponent(async ($$result, $$props, $$slots) => {
	const Astro = $$result.createAstro($$props, $$slots);
	Astro.self = $$FeatureTabs;
	const { title = await Astro.slots.render("title"), subtitle = await Astro.slots.render("subtitle"), tagline = await Astro.slots.render("tagline"), items = [], orientation = "vertical", isReversed = false, id, isDark = false, classes = {}, bg = await Astro.slots.render("bg") } = Astro.props;
	const uid = id ?? `tabs-${Math.random().toString(36).slice(2, 8)}`;
	const vertical = orientation === "vertical";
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
	})}${renderComponent($$result, "aw-tabs", "aw-tabs", { "class:list": ["block", vertical ? "lg:grid lg:grid-cols-12 lg:gap-12 lg:items-center" : ""] }, { "default": ($$result) => renderTemplate`${maybeRenderHead($$result)}<div role="tablist"${addAttribute(vertical ? "vertical" : "horizontal", "aria-orientation")}${addAttribute([vertical ? ["flex flex-col gap-2 lg:col-span-5", isReversed ? "lg:order-2" : ""] : "mb-8 flex flex-wrap justify-center gap-2"], "class:list")}>${items.map(({ title: tabTitle, description, icon }, index) => renderTemplate`<button type="button" role="tab"${addAttribute(`${uid}-tab-${index}`, "id")}${addAttribute(`${uid}-panel-${index}`, "aria-controls")}${addAttribute(index === 0 ? "true" : "false", "aria-selected")}${addAttribute(index === 0 ? 0 : -1, "tabindex")}${addAttribute(["group text-left rounded-lg border transition outline-offset-2", vertical ? "flex gap-4 p-4 border-transparent aria-selected:border-gray-200 aria-selected:bg-white aria-selected:shadow-md dark:aria-selected:border-slate-700 dark:aria-selected:bg-slate-900 hover:bg-gray-50 dark:hover:bg-slate-800/60" : "flex items-center gap-2 px-4 py-2 border-gray-200 dark:border-slate-700 aria-selected:bg-primary aria-selected:border-primary aria-selected:text-white hover:border-primary/50"], "class:list")}>${icon && renderTemplate`${renderComponent($$result, "Icon", $$Icon, {
		"name": icon,
		"class:list": ["shrink-0", vertical ? "mt-0.5 h-7 w-7 text-primary" : "h-5 w-5 text-primary group-aria-selected:text-white"]
	})}`}<span><span${addAttribute(["block font-bold", vertical ? "text-lg text-heading" : "text-sm"], "class:list")}>${tabTitle}</span>${vertical && description && renderTemplate`<span class="mt-1 block text-muted">${unescapeHTML(description)}</span>`}</span></button>`)}</div><div${addAttribute([vertical ? ["lg:col-span-7", isReversed ? "lg:order-1" : ""] : ""], "class:list")}>${items.map(({ title: tabTitle, description, image }, index) => renderTemplate`<div role="tabpanel"${addAttribute(`${uid}-panel-${index}`, "id")}${addAttribute(`${uid}-tab-${index}`, "aria-labelledby")} tabindex="0"${addAttribute(index !== 0, "hidden")} class="outline-offset-4">${image && renderTemplate`<div class="relative overflow-hidden rounded-lg shadow-lg bg-gray-100 dark:bg-slate-800">${typeof image === "string" ? renderTemplate`${renderComponent($$result, "Fragment", Fragment, {}, { "default": async ($$result) => renderTemplate`${unescapeHTML(image)}` })}` : renderTemplate`${renderComponent($$result, "Image", $$Image, {
		"class": "w-full",
		"widths": [
			400,
			768,
			1024
		],
		"sizes": "(max-width: 1023px) 100vw, 720px",
		"width": 720,
		"height": 480,
		"layout": "constrained",
		"format": "webp",
		"loading": index === 0 ? "eager" : "lazy",
		"alt": tabTitle ?? "",
		...image
	})}`}</div>`}${!vertical && description && renderTemplate`<p class="mx-auto mt-6 max-w-3xl text-center text-muted">${unescapeHTML(description)}</p>`}</div>`)}</div>` })}` })}${renderScript($$result, "/Users/mac/Documents/Projects/lifestyle/mkt/tudonofree/site/src/components/widgets/FeatureTabs.astro?astro&type=script&index=0&lang.ts")}`;
}, "/Users/mac/Documents/Projects/lifestyle/mkt/tudonofree/site/src/components/widgets/FeatureTabs.astro", void 0);
// src/components/widgets/Gallery.astro
createAstro("https://apps.tudonofree.com");
var $$Gallery = createComponent(async ($$result, $$props, $$slots) => {
	const Astro = $$result.createAstro($$props, $$slots);
	Astro.self = $$Gallery;
	const { title = await Astro.slots.render("title"), subtitle = await Astro.slots.render("subtitle"), tagline = await Astro.slots.render("tagline"), images = [], columns = 3, lightbox = true, id, isDark = false, classes = {}, bg = await Astro.slots.render("bg") } = Astro.props;
	const columnsClass = columns === 4 ? "sm:grid-cols-2 lg:grid-cols-4" : columns === 2 ? "sm:grid-cols-2" : "sm:grid-cols-2 lg:grid-cols-3";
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
	})}${renderComponent($$result, "aw-gallery", "aw-gallery", {}, { "default": ($$result) => renderTemplate`${maybeRenderHead($$result)}<ul${addAttribute(["grid grid-cols-1 gap-4 md:gap-6 list-none", columnsClass], "class:list")}>${images.map(({ src, alt, caption, href }, index) => renderTemplate`<li class="intersect-once intersect-quarter motion-safe:md:opacity-0 motion-safe:md:intersect:animate-fade"><figure><button type="button" class="group block w-full overflow-hidden rounded-lg bg-gray-100 dark:bg-slate-800 focus:outline-none focus-visible:ring-2 focus-visible:ring-primary"${addAttribute(lightbox ? index : void 0, "data-aw-gallery-open")}${addAttribute(!lightbox, "disabled")}${addAttribute(lightbox ? `Open image: ${alt || caption || index + 1}` : void 0, "aria-label")}>${renderComponent($$result, "Image", $$Image, {
		"class": "aspect-[4/3] w-full object-cover transition group-hover:scale-[1.03]",
		"widths": [400, 640],
		"sizes": "(max-width: 639px) 100vw, (max-width: 1023px) 50vw, 400px",
		"width": 400,
		"height": 300,
		"layout": "cover",
		"format": "webp",
		"src": src,
		"alt": alt || ""
	})}</button>${caption && renderTemplate`<figcaption class="mt-2 text-sm text-muted">${href ? renderTemplate`<a${addAttribute(href, "href")} class="inline-flex items-center gap-1 hover:text-primary hover:underline">${caption}${renderComponent($$result, "Icon", $$Icon, {
		"name": "tabler:arrow-up-right",
		"class": "h-3.5 w-3.5"
	})}</a>` : caption}</figcaption>`}</figure></li>`)}</ul>${lightbox && renderTemplate`<dialog class="m-auto max-h-[92vh] max-w-[92vw] rounded-lg bg-transparent p-0 backdrop:bg-black/80 backdrop:backdrop-blur-sm open:flex open:flex-col" aria-label="Image viewer"><form method="dialog" class="absolute right-2 top-2 z-10"><button type="submit" class="inline-flex h-10 w-10 items-center justify-center rounded-full bg-black/60 text-white hover:bg-black/80" aria-label="Close">${renderComponent($$result, "Icon", $$Icon, {
		"name": "tabler:x",
		"class": "h-5 w-5"
	})}</button></form><button type="button" class="absolute left-2 top-1/2 z-10 inline-flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full bg-black/60 text-white hover:bg-black/80" data-aw-gallery-prev aria-label="Previous image">${renderComponent($$result, "Icon", $$Icon, {
		"name": "tabler:chevron-left",
		"class": "h-5 w-5"
	})}</button><button type="button" class="absolute right-2 top-1/2 z-10 inline-flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full bg-black/60 text-white hover:bg-black/80" data-aw-gallery-next aria-label="Next image">${renderComponent($$result, "Icon", $$Icon, {
		"name": "tabler:chevron-right",
		"class": "h-5 w-5"
	})}</button><img data-aw-gallery-img class="max-h-[85vh] w-auto rounded-lg object-contain" alt=""><p data-aw-gallery-caption class="mt-2 text-center text-sm text-white/90"></p></dialog>`}` })}` })}${renderScript($$result, "/Users/mac/Documents/Projects/lifestyle/mkt/tudonofree/site/src/components/widgets/Gallery.astro?astro&type=script&index=0&lang.ts")}`;
}, "/Users/mac/Documents/Projects/lifestyle/mkt/tudonofree/site/src/components/widgets/Gallery.astro", void 0);
// src/pages/landing/product.astro
var product_exports = /* @__PURE__ */ __exportAll({
	default: () => $$Product,
	file: () => $$file,
	url: () => $$url
});
var $$Product = createComponent(($$result, $$props, $$slots) => {
	const repo = "https://github.com/arthelokyo/astrowind";
	const metadata = {
		title: "Product Details Landing Page Example & Guide",
		description: "A complete product details landing page built with AstroWind: overview, key features, specifications, getting started, price and availability, proof and FAQ, with notes on why each block belongs. Free Astro template.",
		openGraph: { type: "website" }
	};
	const faqs = [
		{
			title: "What is a product details landing page?",
			description: "A page dedicated to one product or service, structured in layers: a one-line summary, the main benefits, the full specifications, and everything a buyer needs to decide (price, availability, proof, common questions). It replaces the back-and-forth of a sales conversation."
		},
		{
			title: "How is it different from a sales page or a click-through page?",
			description: "A sales page argues; a click-through page bridges; a product page informs. Its visitor already wants this kind of thing and is comparing. Completeness and clarity convert here, not persuasion."
		},
		{
			title: "How much detail is too much?",
			description: "None, if it is organised by depth. Keep the top of the page skimmable (overview and key features) and let the specifications carry the detail further down. Nobody leaves because a spec table is long; they leave because the first screen is vague."
		},
		{
			title: "Where do price and availability go?",
			description: "Near the top for known products, after the features for new ones. Either way, state them plainly on the page itself; a “contact us for pricing” is a form in disguise and costs conversions."
		},
		{
			title: "What kind of images does a product page need?",
			description: "At least one of the product in use, not only the product on white. Screenshots for software, context shots for physical goods, and a short demo video if the product moves."
		},
		{
			title: "How do I adapt this page with AstroWind?",
			description: "Every block is a widget from src/components/widgets (Hero, Content, Features, Steps2, Stats, Testimonials, FAQs, CallToAction). Replace the copy and images, keep the three depths, and point the buttons at your store or checkout."
		}
	];
	return renderTemplate`${renderComponent($$result, "Layout", $$LandingLayout, { "metadata": metadata }, { "default": ($$result) => renderTemplate`${renderComponent($$result, "Hero", $$Hero, {
		"tagline": "Product Details Demo",
		"title": "Product Landing Page: Showcase with Precision and Passion!",
		"subtitle": "Step-by-step guide to designing a Landing Page that highlights every facet of your product or service.",
		"actions": [{
			variant: "primary",
			text: "Call to Action",
			href: "#get",
			icon: "tabler:square-rounded-arrow-right"
		}, {
			text: "Learn more",
			href: "#overview"
		}],
		"image": {
			src: "https://images.unsplash.com/photo-1473188588951-666fce8e7c68?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2174&q=80",
			alt: "A spotlight on a product. Product Details Landing Page Demo"
		}
	})}${renderComponent($$result, "Note", $$Note, {
		"title": "Why it works:",
		"description": "A product page starts with the product in one sentence and one image. The product on this page is real: the AstroWind template. Everything below is what a buyer would want to know about it."
	})}${renderComponent($$result, "Content", $$Content, {
		"id": "overview",
		"tagline": "Overview",
		"title": "What it is, who it is for, what you need",
		"items": [
			{
				title: "What it is",
				description: "A free, open-source website template for Astro and Tailwind CSS: pages, widgets, a blog, SEO and image optimisation, ready to customise."
			},
			{
				title: "Who it is for",
				description: "Developers and small teams who want a fast, well-structured site without designing every section from scratch: startups, SaaS, portfolios, marketing sites, blogs."
			},
			{
				title: "What you need",
				description: "Node.js 22.22 or newer, a code editor and about ten minutes. No account, no licence key."
			}
		],
		"image": {
			src: "https://images.unsplash.com/photo-1531973486364-5fa64260d75b?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1674&q=80",
			alt: "A developer working on a website at a laptop"
		}
	}, { "content": ($$result) => renderTemplate`${renderComponent($$result, "Fragment", Fragment, { "slot": "content" }, { "default": ($$result) => renderTemplate`${maybeRenderHead($$result)}<h3 class="text-2xl font-bold tracking-tight dark:text-white sm:text-3xl mb-2">Three questions, answered first</h3>
      A visitor comparing products wants the summary before the detail. Answer what, who and what-do-I-need in the first screen
      after the hero; the specifications can wait.
    ` })}` })}${renderComponent($$result, "FeatureTabs", $$FeatureTabs, {
		"id": "features",
		"tagline": "Key features",
		"title": "What it does, in the buyer’s terms",
		"subtitle": "Pick a feature to see it. Each tab is described by the outcome it produces; the full list lives in the specifications below.",
		"items": [
			{
				title: "22 ready-made widgets",
				description: "Hero, features, steps, pricing, testimonials, FAQ, stats, contact and more. Every page on this site, including this one, is built from them.",
				icon: "tabler:components",
				image: {
					src: "https://images.unsplash.com/photo-1519389950473-47ba0277781c?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2070&q=80",
					alt: "A team composing pages from ready-made sections"
				}
			},
			{
				title: "Blog with MDX, categories, tags and RSS",
				description: "Write in Markdown, embed components when you need them, and get feeds and taxonomy pages generated at build time.",
				icon: "tabler:article",
				image: {
					src: "https://images.unsplash.com/photo-1600132806370-bf17e65e942f?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2194&q=80",
					alt: "Blueprint drawings, a stand-in for the blog structure"
				}
			},
			{
				title: "Dark mode, RTL, SEO and optimised images",
				description: "Light and dark themes from CSS variables, right-to-left layouts, metadata and Open Graph images, sitemap and responsive images with no extra setup.",
				icon: "tabler:moon",
				image: {
					src: "https://images.unsplash.com/photo-1531973486364-5fa64260d75b?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1674&q=80",
					alt: "A developer working on a website at a laptop"
				}
			},
			{
				title: "Ready for AI coding assistants",
				description: "AGENTS.md and step-by-step skills so Claude Code, Codex or Cursor can extend the site reliably, plus shadcn/ui-compatible design tokens.",
				icon: "tabler:robot",
				image: {
					src: "https://images.unsplash.com/photo-1552664688-cf412ec27db2?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1674&q=80",
					alt: "A team planning work on a whiteboard"
				}
			}
		]
	})}${renderComponent($$result, "Content", $$Content, {
		"id": "specifications",
		"isReversed": true,
		"tagline": "Specifications",
		"title": "Exactly what you get",
		"items": [
			{
				title: "Framework",
				description: "Astro 7.x with the static output; adapters can be added for on-demand pages."
			},
			{
				title: "Styling",
				description: "Tailwind CSS 4 with CSS-first configuration and shadcn/ui-compatible design tokens."
			},
			{
				title: "Language and tooling",
				description: "TypeScript, ESLint and Prettier configured; npm run check runs all three."
			},
			{
				title: "Content",
				description: "Markdown and MDX blog posts with a typed schema; six demo posts included."
			},
			{
				title: "Pages",
				description: "4 home page demos, 6 landing page demos, about, services, pricing, contact, 404, terms and privacy."
			},
			{
				title: "Requirements",
				description: "Node.js 22.22 or newer. Deploys to any static host; Dockerfile with nginx included."
			}
		],
		"image": {
			src: "https://images.unsplash.com/photo-1600132806370-bf17e65e942f?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2194&q=80",
			alt: "Blueprint drawings on a desk"
		},
		"callToAction": {
			text: "Browse the source on GitHub",
			href: repo,
			target: "_blank",
			icon: "tabler:brand-github"
		}
	}, {
		"content": ($$result) => renderTemplate`${renderComponent($$result, "Fragment", Fragment, { "slot": "content" }, { "default": ($$result) => renderTemplate`<h3 class="text-2xl font-bold tracking-tight dark:text-white sm:text-3xl mb-2">Specs are where trust is won</h3>
      The buyer who reads this far is deciding. Give them the exact versions, sizes, requirements and contents, in a list
      they can scan and compare.
    ` })}`,
		"bg": ($$result) => renderTemplate`${renderComponent($$result, "Fragment", Fragment, { "slot": "bg" }, { "default": ($$result) => renderTemplate`<div class="absolute inset-0 bg-blue-50 dark:bg-transparent"></div>` })}`
	})}${renderComponent($$result, "Gallery", $$Gallery, {
		"id": "gallery",
		"tagline": "Gallery",
		"title": "Show it from every angle",
		"subtitle": "Buyers zoom in. Six to eight real images, each with a caption that says what they are looking at, answer more questions than a paragraph. Click any image to open it.",
		"images": [
			{
				src: "https://images.unsplash.com/photo-1600132806370-bf17e65e942f?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=800&q=80",
				alt: "Blueprint drawings on a desk",
				caption: "Specifications, laid out"
			},
			{
				src: "https://images.unsplash.com/photo-1519389950473-47ba0277781c?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=800&q=80",
				alt: "Laptops on a table during a meeting",
				caption: "The team working with the template"
			},
			{
				src: "https://images.unsplash.com/photo-1516321497487-e288fb19713f?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=800&q=80",
				alt: "A tidy desk with a laptop and notebook",
				caption: "Everyday setup"
			},
			{
				src: "https://images.unsplash.com/photo-1552664688-cf412ec27db2?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=800&q=80",
				alt: "A team planning on a whiteboard",
				caption: "Planning a release"
			},
			{
				src: "https://images.unsplash.com/photo-1559136555-9303baea8ebd?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=800&q=80",
				alt: "Sticky notes on a glass wall",
				caption: "Roadmap session"
			},
			{
				src: "https://images.unsplash.com/photo-1512361436605-a484bdb34b5f?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=800&q=80",
				alt: "A designer working at a desk",
				caption: "Design in progress"
			}
		]
	})}${renderComponent($$result, "Steps2", $$Steps2, {
		"id": "getting-started",
		"tagline": "Getting started",
		"title": "From download to a running site in three steps",
		"subtitle": "A product page should show the first minutes of ownership. Fewer surprises after the purchase, fewer returns.",
		"callToAction": {
			text: "Get the template",
			href: "#get",
			variant: "primary"
		},
		"items": [
			{
				title: "Create the project",
				description: "Run npm create astro@latest -- --template arthelokyo/astrowind, then npm install and npm run dev.",
				icon: "tabler:number-1"
			},
			{
				title: "Make it yours",
				description: "Set name, URL and metadata in src/config.yaml; colours and fonts in CustomStyles.astro; replace the logo.",
				icon: "tabler:number-2"
			},
			{
				title: "Build and deploy",
				description: "npm run build produces a static dist/ folder for Vercel, Netlify, Cloudflare, GitHub Pages or your own server.",
				icon: "tabler:number-3"
			}
		]
	})}${renderComponent($$result, "Features2", $$Features2, {
		"id": "rules",
		"tagline": "Rules of thumb",
		"title": "Constraints that keep a product page honest",
		"subtitle": "Limits, not results. The numbers about the product itself are in the specifications above.",
		"columns": 4,
		"items": [
			{
				title: "One product per page",
				description: "A page that sells two things sells neither. Variants are fine; alternatives are not.",
				icon: "tabler:box"
			},
			{
				title: "Three depths",
				description: "Overview, features, specifications. Each answers the questions of a more decided buyer.",
				icon: "tabler:stack-2"
			},
			{
				title: "The product in use",
				description: "At least one real image of it being used, not only rendered. Buyers trust context.",
				icon: "tabler:photo"
			},
			{
				title: "The price, on the page",
				description: "A product page without a price sends the buyer to search for it elsewhere. State it.",
				icon: "tabler:tag"
			}
		]
	})}${renderComponent($$result, "Note", $$Note, {
		"variant": "success",
		"icon": "tabler:tag",
		"title": "Price and availability:",
		"description": "Free. MIT licence, for personal and commercial projects. Available now from the repository; no sign-up. State yours as plainly as this."
	})}${renderComponent($$result, "Testimonials", $$Testimonials, {
		"id": "proof",
		"tagline": "Proof",
		"title": "What owners say goes here",
		"subtitle": "Placeholders on purpose. On a product page, quotes should mention concrete use: what was built, how long it took, what surprised them.",
		"testimonials": [
			{
				testimonial: "A quote naming what the customer built with the product and how long it took them.",
				name: "Customer name",
				job: "Role, company (sample testimonial)",
				image: {
					src: "https://images.unsplash.com/photo-1618835962148-cf177563c6c0?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=930&q=80",
					alt: "Portrait placeholder for a customer testimonial"
				}
			},
			{
				testimonial: "A quote about a specification that mattered: a requirement met, a limit that was not a problem.",
				name: "Customer name",
				job: "Role, company (sample testimonial)",
				image: {
					src: "https://images.unsplash.com/photo-1453738773917-9c3eff1db985?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1320&q=80",
					alt: "Portrait placeholder for a customer testimonial"
				}
			},
			{
				testimonial: "A short one comparing it with the alternative the customer considered.",
				name: "Customer name",
				job: "Role, company (sample testimonial)",
				image: {
					src: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1320&q=80",
					alt: "Portrait placeholder for a customer testimonial"
				}
			}
		]
	})}${renderComponent($$result, "FAQs", $$FAQs, {
		"id": "faq",
		"tagline": "FAQ",
		"title": "Questions buyers ask about a product page",
		"subtitle": "Answered here so nobody has to write in. The same answers feed a FAQ rich result in search.",
		"items": faqs,
		"schema": true
	})}${renderComponent($$result, "CallToAction", $$CallToAction, {
		"id": "get",
		"title": "Get the product this page describes",
		"subtitle": "This page is part of the free AstroWind template: Astro + Tailwind CSS, every block a reusable widget. Download it, replace the product, keep the three depths.",
		"actions": [{
			variant: "primary",
			text: "Get the template",
			href: repo,
			target: "_blank",
			icon: "tabler:download"
		}, {
			text: "Read the guide",
			href: getPermalink("landing", "post")
		}]
	})}` })}`;
}, "/Users/mac/Documents/Projects/lifestyle/mkt/tudonofree/site/src/pages/landing/product.astro", void 0);
var $$file = "/Users/mac/Documents/Projects/lifestyle/mkt/tudonofree/site/src/pages/landing/product.astro";
var $$url = "/landing/product";
// \0virtual:astro:page:src/pages/landing/product@_@astro
var page = () => product_exports;
export { page };
