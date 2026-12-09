globalThis.process ??= {};
globalThis.process.env ??= {};
import { r as __exportAll } from "./rolldown-runtime_Dh9938uW.mjs";
import { S as addAttribute, b as maybeRenderHead, d as renderComponent, j as unescapeHTML, p as Fragment, y as renderTemplate } from "./jsx-runtime_CgUKJyEc.mjs";
import { t as createComponent } from "./astro-component_ChN2wwIh.mjs";
import { t as createAstro } from "./compiler_qXSUE430.mjs";
import { f as renderScript } from "./Layout_B76KWGd-.mjs";
import { o as $$Icon, t as $$PageLayout } from "./PageLayout_BeSfRDkq.mjs";
import { t as $$Hero } from "./Hero_DitrgAYu.mjs";
import { t as $$CallToAction } from "./CallToAction_CR1cW242.mjs";
import { t as $$Features2 } from "./Features2_b0V2QiuF.mjs";
import { t as $$Features } from "./Features_wzlUUf8K.mjs";
import { t as $$Stats } from "./Stats_Bf9lchlk.mjs";
import { t as $$Features3 } from "./Features3_Cp8K7HIj.mjs";
import { t as $$FAQs } from "./FAQs_C2uHD1ay.mjs";
import { t as $$Brands } from "./Brands_nOGlzPWD.mjs";
import { t as $$Image } from "./Image_B40BMfdA.mjs";
import { n as $$Headline, t as $$WidgetWrapper } from "./WidgetWrapper_DsXW5vO3.mjs";
// src/components/widgets/Video.astro
createAstro("https://apps.tudonofree.com");
var $$Video = createComponent(async ($$result, $$props, $$slots) => {
	const Astro = $$result.createAstro($$props, $$slots);
	Astro.self = $$Video;
	const { title = await Astro.slots.render("title"), subtitle = await Astro.slots.render("subtitle"), tagline = await Astro.slots.render("tagline"), src, youtube, vimeo, poster, caption, videoTitle = "Video", id, isDark = false, classes = {}, bg = await Astro.slots.render("bg") } = Astro.props;
	const embed = youtube ? `https://www.youtube-nocookie.com/embed/${youtube}?autoplay=1&rel=0` : vimeo ? `https://player.vimeo.com/video/${vimeo}?autoplay=1&dnt=1` : void 0;
	const watchUrl = youtube ? `https://www.youtube.com/watch?v=${youtube}` : vimeo ? `https://vimeo.com/${vimeo}` : src;
	return renderTemplate`${renderComponent($$result, "WidgetWrapper", $$WidgetWrapper, {
		"id": id,
		"isDark": isDark,
		"containerClass": `max-w-5xl mx-auto ${classes?.container ?? ""}`,
		"bg": bg
	}, { "default": ($$result) => renderTemplate`${renderComponent($$result, "Headline", $$Headline, {
		"title": title,
		"subtitle": subtitle,
		"tagline": tagline,
		"classes": classes?.headline
	})}${renderComponent($$result, "aw-video", "aw-video", {
		"data-embed": embed,
		"data-src": src,
		"data-title": videoTitle,
		"class": "block"
	}, { "default": ($$result) => renderTemplate`${maybeRenderHead($$result)}<figure><a${addAttribute(watchUrl, "href")} target="_blank" rel="noopener noreferrer" class="group relative block aspect-video w-full overflow-hidden rounded-2xl bg-black shadow-lg focus:outline-none focus-visible:ring-2 focus-visible:ring-primary"${addAttribute(`Play video: ${videoTitle}`, "aria-label")} data-aw-video-trigger>${poster && (typeof poster === "string" ? renderTemplate`${renderComponent($$result, "Fragment", Fragment, {}, { "default": async ($$result) => renderTemplate`${unescapeHTML(poster)}` })}` : renderTemplate`${renderComponent($$result, "Image", $$Image, {
		"class": "absolute inset-0 h-full w-full object-cover transition duration-500 group-hover:scale-[1.02]",
		"widths": [640, 1024],
		"sizes": "(max-width: 1023px) 100vw, 1024px",
		"width": 1024,
		"height": 576,
		"layout": "cover",
		"format": "webp",
		"alt": "",
		...poster
	})}`)}<span class="absolute inset-0 flex items-center justify-center"><span class="inline-flex h-16 w-16 items-center justify-center rounded-full bg-white/90 text-primary shadow-lg transition group-hover:scale-105 md:h-20 md:w-20">${renderComponent($$result, "Icon", $$Icon, {
		"name": "tabler:player-play-filled",
		"class": "h-7 w-7 translate-x-0.5 md:h-8 md:w-8"
	})}</span></span></a>${caption && renderTemplate`<figcaption class="mt-3 text-center text-sm text-muted">${caption}</figcaption>`}</figure>` })}` })}${renderScript($$result, "/Users/mac/Documents/Projects/lifestyle/mkt/tudonofree/site/src/components/widgets/Video.astro?astro&type=script&index=0&lang.ts")}`;
}, "/Users/mac/Documents/Projects/lifestyle/mkt/tudonofree/site/src/components/widgets/Video.astro", void 0);
// node_modules/@astro-community/astro-embed-youtube/matcher.ts
var urlPattern = /(?=(\s*))\1(?:<a [^>]*?>)??(?=(\s*))\2(?:https?:\/\/)??(?:w{3}\.)??(?:youtube\.com|youtu\.be)\/(?:watch\?v=|embed\/|shorts\/)??([A-Za-z0-9-_]{11})(?:[^\s<>]*)(?=(\s*))\4(?:<\/a>)??(?=(\s*))\5/;
/**
* Extract a YouTube ID from a URL if it matches the pattern.
* @param url URL to test
* @returns A YouTube video ID or undefined if none matched
*/
function matcher(url) {
	return url.match(urlPattern)?.[3];
}
// node_modules/@astro-community/astro-embed-youtube/YouTube.astro
createAstro("https://apps.tudonofree.com");
var $$YouTube = createComponent(($$result, $$props, $$slots) => {
	const Astro = $$result.createAstro($$props, $$slots);
	Astro.self = $$YouTube;
	const { id, poster, posterQuality = "default", title, style, ...attrs } = Astro.props;
	const idRegExp = /^[A-Za-z0-9-_]+$/;
	function extractID(idOrUrl) {
		if (idRegExp.test(idOrUrl)) return idOrUrl;
		return matcher(idOrUrl);
	}
	const videoid = extractID(id);
	const posterFile = {
		max: "maxresdefault",
		high: "sddefault",
		default: "hqdefault",
		low: "default"
	}[posterQuality] || "hqdefault";
	const posterURL = poster || `https://i.ytimg.com/vi/${videoid}/${posterFile}.jpg`;
	const href = `https://youtube.com/watch?v=${videoid}`;
	const styles = [];
	if (style) styles.push(style);
	if (posterURL) styles.push(`background-image: url('${posterURL}')`);
	return renderTemplate`${renderComponent($$result, "lite-youtube", "lite-youtube", {
		"videoid": videoid,
		"title": title,
		"data-title": title,
		...attrs,
		"style": styles.join(";")
	}, { "default": ($$result) => renderTemplate`${maybeRenderHead($$result)}<a${addAttribute(href, "href")} class="lyt-playbtn"><span class="lyt-visually-hidden">${attrs.playlabel || "Play"}</span></a>` })}${renderScript($$result, "/Users/mac/Documents/Projects/lifestyle/mkt/tudonofree/site/node_modules/@astro-community/astro-embed-youtube/YouTube.astro?astro&type=script&index=0&lang.ts")}`;
}, "/Users/mac/Documents/Projects/lifestyle/mkt/tudonofree/site/node_modules/@astro-community/astro-embed-youtube/YouTube.astro", void 0);
// src/pages/homes/startup.astro
var startup_exports = /* @__PURE__ */ __exportAll({
	default: () => $$Startup,
	file: () => $$file,
	url: () => $$url
});
var $$Startup = createComponent(($$result, $$props, $$slots) => {
	return renderTemplate`${renderComponent($$result, "Layout", $$PageLayout, { "metadata": {
		title: "Startup Landing Page",
		description: "Startup homepage demo built with AstroWind: video hero, features, stats, partner logos and FAQs to present a new company."
	} }, { "default": ($$result) => renderTemplate`${renderComponent($$result, "Hero", $$Hero, {
		"tagline": "Startup Web Demo",
		"actions": [{
			variant: "primary",
			target: "_blank",
			text: "Get templates",
			href: "https://github.com/arthelokyo/astrowind",
			icon: "tabler:download"
		}, {
			text: "Learn more",
			href: "#features"
		}]
	}, {
		"title": ($$result) => renderTemplate`${renderComponent($$result, "Fragment", Fragment, { "slot": "title" }, { "default": ($$result) => renderTemplate`
      Improve ${maybeRenderHead($$result)}<span class="hidden sm:inline">the online presence of</span> your <span class="text-accent dark:text-white">Startup</span> with Astrowind templates
    ` })}`,
		"subtitle": ($$result) => renderTemplate`${renderComponent($$result, "Fragment", Fragment, { "slot": "subtitle" }, { "default": ($$result) => renderTemplate`
      Step into the spotlight with <span class="font-semibold">Astrowind</span> templates, your pathway to fortifying your
      startup's digital footprint, fostering credibility, and expanding your reach.
    ` })}`,
		"image": ($$result) => renderTemplate`${renderComponent($$result, "Fragment", Fragment, { "slot": "image" }, { "default": ($$result) => renderTemplate`${renderComponent($$result, "YouTube", $$YouTube, {
			"id": "gxBkghlglTg",
			"title": "Astro just Launched.... Could it be the ultimate web framework?"
		})}<style>
        lite-youtube {
          margin: 0 auto;
          max-width: 100%;
        }
      </style>` })}`
	})}${renderComponent($$result, "Features2", $$Features2, {
		"title": "About us",
		"subtitle": "We believe in the magic of turning dreams into stunning realities. Founded by passionate developers with a shared vision, we set out to simplify the website creation process. Our templates bring together the innovation of Astro v7 and the versatility of Tailwind CSS v4, enabling you to express your unique brand identity like never before."
	}, { "bg": ($$result) => renderTemplate`${renderComponent($$result, "Fragment", Fragment, { "slot": "bg" }, { "default": ($$result) => renderTemplate`<div class="absolute inset-0 bg-blue-50 dark:bg-transparent"></div>` })}` })}${renderComponent($$result, "Stats", $$Stats, {
		"title": "Discover the impressive impact of Astrowind",
		"subtitle": "The numbers below reflect the trust our users have placed in us and the remarkable outcomes we've helped them achieve.",
		"stats": [
			{
				title: "Downloads",
				amount: "182K"
			},
			{
				title: "Websites Launched",
				amount: "87"
			},
			{
				title: "User Ratings",
				amount: "4.8"
			},
			{
				title: "Satisfied Clients",
				amount: "116K"
			}
		]
	})}${renderComponent($$result, "Brands", $$Brands, {
		"variant": "marquee",
		"grayscale": true,
		"boxed": false,
		"title": "Partnerships & Collaborations",
		"subtitle": "At Astrowind, we believe in the power of collaboration to drive innovation and create exceptional experiences.",
		"icons": [],
		"images": [
			{
				src: "https://cdn.pixabay.com/photo/2015/05/26/09/37/paypal-784404_1280.png",
				alt: "Paypal"
			},
			{
				src: "https://cdn.pixabay.com/photo/2021/12/06/13/48/visa-6850402_1280.png",
				alt: "Visa"
			},
			{
				src: "https://cdn.pixabay.com/photo/2013/10/01/10/29/ebay-189064_1280.png",
				alt: "Ebay"
			},
			{
				src: "https://cdn.pixabay.com/photo/2015/04/13/17/45/icon-720944_1280.png",
				alt: "Youtube"
			},
			{
				src: "https://cdn.pixabay.com/photo/2013/02/12/09/07/microsoft-80658_1280.png",
				alt: "Microsoft"
			},
			{
				src: "https://cdn.pixabay.com/photo/2015/04/23/17/41/node-js-736399_1280.png",
				alt: "Node JS"
			},
			{
				src: "https://cdn.pixabay.com/photo/2015/10/31/12/54/google-1015751_1280.png",
				alt: "Google"
			},
			{
				src: "https://cdn.pixabay.com/photo/2021/12/06/13/45/meta-6850393_1280.png",
				alt: "Meta"
			},
			{
				src: "https://cdn.pixabay.com/photo/2013/01/29/22/53/yahoo-76684_1280.png",
				alt: "Yahoo"
			}
		]
	})}${renderComponent($$result, "Video", $$Video, {
		"id": "video",
		"tagline": "In action",
		"title": "See the template in two minutes",
		"subtitle": "Only the poster loads with the page; the player is embedded when you press play.",
		"youtube": "dsTXcSeAZq8",
		"videoTitle": "AstroWind template overview",
		"poster": {
			src: "https://images.unsplash.com/photo-1519389950473-47ba0277781c?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1740&q=80",
			alt: "People working on laptops around a table"
		},
		"caption": "A sample video; replace the YouTube id with your own."
	})}${renderComponent($$result, "Features2", $$Features2, {
		"title": "What services do we provide?",
		"subtitle": "We offer a wide range of website templates that suit various industries and purposes such as business, portfolio, e-commerce, blog, etc.",
		"items": [
			{
				title: "Installation Instructions",
				description: "Offer clear instructions on how to download the purchased templates and install them on various website platforms or content management systems.",
				icon: "flat-color-icons:document"
			},
			{
				title: "Demo and Previews",
				description: "Provide interactive demos and previews that allow customers to see how their chosen template will look and function before making a purchase.",
				icon: "flat-color-icons:template"
			},
			{
				title: "Technical Support",
				description: "Providing customer support for any technical issues related to the templates or their implementation.",
				icon: "flat-color-icons:voice-presentation"
			}
		]
	}, { "bg": ($$result) => renderTemplate`${renderComponent($$result, "Fragment", Fragment, { "slot": "bg" }, { "default": ($$result) => renderTemplate`<div class="absolute inset-0 bg-blue-50 dark:bg-transparent"></div>` })}` })}${renderComponent($$result, "Features", $$Features, {
		"id": "features",
		"title": "Main features of our templates",
		"subtitle": "Possess several key characteristics to effectively cater to the needs of startups and entrepreneurs.",
		"columns": 3,
		"items": [
			{
				title: "Modern and Professional Design",
				description: "Have a contemporary design that reflects current design trends and gives a professional impression.",
				icon: "tabler:artboard"
			},
			{
				title: "Responsive and Mobile-Friendly",
				description: "Adapt seamlessly to different screen sizes and devices to ensure a consistent experience.",
				icon: "tabler:picture-in-picture"
			},
			{
				title: "Customizability",
				description: "Easily customizable, allowing users to adapt the design, colors, typography, and content to match their brand identity.",
				icon: "tabler:adjustments-horizontal"
			},
			{
				title: "Fast Loading Times",
				description: "Optimized for speed to ensure a smooth user experience and favorable search engine rankings.",
				icon: "tabler:rocket"
			},
			{
				title: "Search Engine Optimization (SEO)",
				description: "Incorporate SEO best practices in template structure and code to improve visibility in search engine results.",
				icon: "tabler:arrows-right-left"
			},
			{
				title: "Compatibility",
				description: "The templates work seamlessly across various content management systems and website builders.",
				icon: "tabler:plug-connected"
			}
		]
	})}${renderComponent($$result, "FAQs", $$FAQs, {
		"title": "Frequently Asked Questions",
		"items": [
			{
				title: "What are landing page templates?",
				description: "Landing page templates are pre-designed web page layouts that are specifically created to serve as a foundation for building effective landing pages. These templates are designed to capture the attention of visitors and guide them towards a specific action or goal, such as signing up for a newsletter, making a purchase, or downloading a resource."
			},
			{
				title: "Why should I use a template?",
				description: "Some of the advantages are that they provide a ready-to-use structure,  saving you significant time. Are designed with user-friendliness in mind and provide a cost-effective alternative, saving you money while still delivering a quality result."
			},
			{
				title: "Can I preview templates before buying?",
				description: "Yes, the templates allow you to preview them before making a purchase. There is a \"Demo\" button associated with each template."
			},
			{
				title: "Do I need technical skills to use a template?",
				description: "Advanced technical skills are not required to use a template, but having a basic understanding of web navigation and familiarity with using online tools can still be beneficial. If you have more specific customization needs, you might need to consult guides or reach out to customer support for assistance."
			},
			{
				title: "Can I use the template on multiple websites?",
				description: "No, the template comes with a single-use license, meaning you can use the template on one website or project only. Using the template on additional websites would require purchasing additional licenses."
			},
			{
				title: "What if I need help with customization?",
				description: "The templates provides a comprehensive step-by-step guide that walk you through the customization process. If you still have doubts, you can reach out to our customer support team. They can answer your questions, provide guidance on customization, and address any issues you're facing."
			}
		]
	}, { "bg": ($$result) => renderTemplate`${renderComponent($$result, "Fragment", Fragment, { "slot": "bg" }, { "default": ($$result) => renderTemplate`<div class="absolute inset-0 bg-blue-50 dark:bg-transparent"></div>` })}` })}${renderComponent($$result, "Features3", $$Features3, {
		"title": "Let us know how we can help",
		"subtitle": "We’re here to help and answer any question you might have.",
		"columns": 4,
		"items": [
			{
				title: "Phone",
				icon: "tabler:phone",
				callToAction: {
					target: "_blank",
					text: "Call us",
					href: "/",
					variant: "link"
				}
			},
			{
				title: "Email",
				icon: "tabler:mail",
				callToAction: {
					target: "_blank",
					text: "Write to us",
					href: "/",
					variant: "link"
				}
			},
			{
				title: "Chat with sales",
				icon: "tabler:message-circle",
				callToAction: {
					target: "_blank",
					text: "Start chatting",
					href: "/",
					variant: "link"
				}
			},
			{
				title: "Chat with support",
				icon: "tabler:message-circle",
				callToAction: {
					target: "_blank",
					text: "Start chatting",
					href: "/",
					variant: "link"
				}
			}
		]
	})}${renderComponent($$result, "CallToAction", $$CallToAction, {
		"layout": "banner",
		"actions": [{
			variant: "primary",
			target: "_blank",
			text: "Get templates",
			href: "https://github.com/arthelokyo/astrowind",
			icon: "tabler:download"
		}]
	}, {
		"title": ($$result) => renderTemplate`${renderComponent($$result, "Fragment", Fragment, { "slot": "title" }, { "default": ($$result) => renderTemplate`Be a part of our vision` })}`,
		"subtitle": ($$result) => renderTemplate`${renderComponent($$result, "Fragment", Fragment, { "slot": "subtitle" }, { "default": ($$result) => renderTemplate`
      Discover a dynamic work environment, unparalleled growth opportunities, and the chance to make a meaningful
      impact.
    ` })}`
	})}` })}`;
}, "/Users/mac/Documents/Projects/lifestyle/mkt/tudonofree/site/src/pages/homes/startup.astro", void 0);
var $$file = "/Users/mac/Documents/Projects/lifestyle/mkt/tudonofree/site/src/pages/homes/startup.astro";
var $$url = "/homes/startup";
// \0virtual:astro:page:src/pages/homes/startup@_@astro
var page = () => startup_exports;
export { page };
