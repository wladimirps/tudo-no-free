globalThis.process ??= {};
globalThis.process.env ??= {};
import { r as __exportAll } from "./rolldown-runtime_Dh9938uW.mjs";
import { S as addAttribute, b as maybeRenderHead, d as renderComponent, j as unescapeHTML, p as Fragment, y as renderTemplate } from "./jsx-runtime_CgUKJyEc.mjs";
import { t as createComponent } from "./astro-component_ChN2wwIh.mjs";
import { t as createAstro } from "./compiler_qXSUE430.mjs";
import { n as headerData, o as $$Icon, r as $$Header, t as $$PageLayout } from "./PageLayout_BeSfRDkq.mjs";
import { t as $$Hero2 } from "./Hero2_ID-KyYTD.mjs";
import { t as $$Bento } from "./Bento_CxhMKSIJ.mjs";
import { t as $$Image } from "./Image_B40BMfdA.mjs";
import { n as $$Headline, t as $$WidgetWrapper } from "./WidgetWrapper_DsXW5vO3.mjs";
import { c as getColumnsClass } from "./Layout_B76KWGd-.mjs";
import { t as $$Steps2 } from "./Steps2_Dkijrb5Y.mjs";
import { t as $$Content } from "./Content_CinIWxX3.mjs";
import { t as $$Pricing } from "./Pricing_BxE4h8Pa.mjs";
import { t as $$FAQs } from "./FAQs_C2uHD1ay.mjs";
import { t as $$BlogLatestPosts } from "./BlogLatestPosts_UCeR3gDz.mjs";
// src/components/widgets/Integrations.astro
createAstro("https://apps.tudonofree.com");
var $$Integrations = createComponent(async ($$result, $$props, $$slots) => {
	const Astro = $$result.createAstro($$props, $$slots);
	Astro.self = $$Integrations;
	const { title = await Astro.slots.render("title"), subtitle = await Astro.slots.render("subtitle"), tagline = await Astro.slots.render("tagline"), items = [], columns = 4, id, isDark = false, classes = {}, bg = await Astro.slots.render("bg") } = Astro.props;
	const columnsClass = columns === 5 ? "sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5" : getColumnsClass(columns, "sm:grid-cols-2");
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
	})}${maybeRenderHead($$result)}<ul${addAttribute(["grid grid-cols-2 gap-4 md:gap-5 list-none", columnsClass], "class:list")}>${items.map(({ name, description, icon, image, href }) => {
		return renderTemplate`<li class="intersect-once intersect-quarter motion-safe:md:opacity-0 motion-safe:md:intersect:animate-fade">${renderComponent($$result, "Card", href ? "a" : "div", {
			"href": href,
			"target": href ? "_blank" : void 0,
			"rel": href ? "noopener noreferrer" : void 0,
			"class:list": ["flex h-full items-center gap-4 rounded-xl border border-gray-200 bg-white p-4 dark:border-slate-700 dark:bg-slate-900", href ? "transition hover:border-primary/40 hover:shadow-md" : ""]
		}, { "default": ($$result) => renderTemplate`<span class="inline-flex h-12 w-12 shrink-0 items-center justify-center rounded-lg bg-gray-100 dark:bg-slate-800">${image ? typeof image === "string" ? renderTemplate`${renderComponent($$result, "Fragment", Fragment, {}, { "default": async ($$result) => renderTemplate`${unescapeHTML(image)}` })}` : renderTemplate`${renderComponent($$result, "Image", $$Image, {
			"class": "h-7 w-7 object-contain",
			"width": 28,
			"height": 28,
			"layout": "fixed",
			"format": "webp",
			...image
		})}` : icon && renderTemplate`${renderComponent($$result, "Icon", $$Icon, {
			"name": icon,
			"class": "h-7 w-7 text-heading"
		})}`}</span><span class="min-w-0"><span class="block font-semibold text-heading">${name}</span>${description && renderTemplate`<span class="block truncate text-sm text-muted">${description}</span>`}</span>` })}</li>`;
	})}</ul>` })}`;
}, "/Users/mac/Documents/Projects/lifestyle/mkt/tudonofree/site/src/components/widgets/Integrations.astro", void 0);
// src/pages/homes/saas.astro
var saas_exports = /* @__PURE__ */ __exportAll({
	default: () => $$Saas,
	file: () => $$file,
	url: () => $$url
});
var $$Saas = createComponent(($$result, $$props, $$slots) => {
	return renderTemplate`${renderComponent($$result, "Layout", $$PageLayout, { "metadata": {
		title: "SaaS Landing Page",
		description: "SaaS homepage demo built with AstroWind: product hero, features, pricing plans, FAQs and onboarding steps for a software product."
	} }, {
		"default": ($$result) => renderTemplate`${renderComponent($$result, "Hero2", $$Hero2, {
			"tagline": "SaaS Web Demo",
			"actions": [{
				variant: "primary",
				target: "_blank",
				text: "Get Started",
				href: "https://github.com/arthelokyo/astrowind"
			}, {
				text: "Learn more",
				href: "#features"
			}],
			"image": {
				src: "https://images.unsplash.com/photo-1580481072645-022f9a6dbf27?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2070&q=80",
				alt: "AstroWind Hero Image"
			}
		}, {
			"title": ($$result) => renderTemplate`${renderComponent($$result, "Fragment", Fragment, { "slot": "title" }, { "default": ($$result) => renderTemplate`
      Simplify web design with Astrowind: ${maybeRenderHead($$result)}<br> your ultimate <span class="text-accent dark:text-white">SaaS</span> companion<br>` })}`,
			"subtitle": ($$result) => renderTemplate`${renderComponent($$result, "Fragment", Fragment, { "slot": "subtitle" }, { "default": ($$result) => renderTemplate`<span class="hidden sm:inline">Elevate your website creation process with <span class="font-semibold">AstroWind</span>'s SaaS solutions.</span>
      Seamlessly blend the power of Astro v7 and Tailwind CSS v4 to craft websites that resonate with your brand and audience.
    ` })}`
		})}${renderComponent($$result, "Bento", $$Bento, {
			"id": "features",
			"title": "Why choose AstroWind?",
			"subtitle": "Each of the following features enhances AstroWind's value proposition.",
			"items": [
				{
					title: "Astro v7 and Tailwind CSS v4",
					description: "A powerful combination that enhances both the development process and the end-user experience: dynamic, visually stunning websites with optimized performance.",
					icon: "tabler:layers-union",
					span: 2,
					image: {
						src: "https://images.unsplash.com/photo-1519389950473-47ba0277781c?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1200&q=80",
						alt: "Laptops on a desk during a working session"
					}
				},
				{
					title: "Versatile design",
					description: "Startups, small businesses, agencies, portfolios: customize it to match the branding of your venture.",
					icon: "tabler:artboard"
				},
				{
					title: "Effortless customization",
					description: "Showcase portfolio pieces, case studies and project highlights with widgets that only need props.",
					icon: "tabler:writing"
				},
				{
					title: "Landing pages and blog",
					description: "Six landing page demos designed to prompt action, plus a Markdown/MDX blog to share insights.",
					icon: "tabler:podium"
				},
				{
					title: "Fast and production-ready",
					description: "Static output, optimized images and best-practice code: better SEO and fewer bounces.",
					icon: "tabler:rocket"
				},
				{
					title: "Dark mode and RTL",
					description: "Both come built in: a theme toggle in the header and right-to-left layouts with one setting.",
					icon: "tabler:moon-stars"
				},
				{
					title: "SEO-optimized structure",
					description: "Semantic HTML, metadata, Open Graph, sitemap and RSS out of the box.",
					icon: "tabler:eyeglass",
					span: 2,
					image: {
						src: "https://images.unsplash.com/photo-1516321497487-e288fb19713f?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1200&q=80",
						alt: "A tidy desk with a laptop and notebook"
					}
				}
			]
		})}${renderComponent($$result, "Integrations", $$Integrations, {
			"id": "integrations",
			"tagline": "Works with your stack",
			"title": "Built on tools you already use",
			"subtitle": "No lock-in: standard Astro, standard Tailwind, deploy anywhere static files are served.",
			"items": [
				{
					name: "Astro",
					description: "Framework, v7",
					icon: "tabler:brand-astro",
					href: "https://astro.build"
				},
				{
					name: "Tailwind CSS",
					description: "Styling, v4",
					icon: "tabler:brand-tailwind",
					href: "https://tailwindcss.com"
				},
				{
					name: "TypeScript",
					description: "Typed props and content",
					icon: "tabler:brand-typescript"
				},
				{
					name: "Markdown & MDX",
					description: "Blog content",
					icon: "tabler:markdown"
				},
				{
					name: "Vercel",
					description: "One-click deploy",
					icon: "tabler:brand-vercel",
					href: "https://vercel.com"
				},
				{
					name: "Cloudflare",
					description: "Pages and Workers",
					icon: "tabler:brand-cloudflare",
					href: "https://pages.cloudflare.com"
				},
				{
					name: "Docker",
					description: "Dockerfile included",
					icon: "tabler:brand-docker"
				},
				{
					name: "GitHub",
					description: "Source and discussions",
					icon: "tabler:brand-github",
					href: "https://github.com/arthelokyo/astrowind"
				}
			]
		})}${renderComponent($$result, "Content", $$Content, {
			"title": "Use cases",
			"subtitle": "Discover how AstroWind's versatile template serves as the ideal solution for various use cases, providing tailored solutions to drive success.",
			"isReversed": true,
			"items": [{
				title: "Description:",
				description: "Are you a startup with big dreams? AstroWind propels your success. Our template forges a seamless online presence, attracting investors and customers from day one. Astro v7 and Tailwind CSS v4 ensure striking, responsive sites, leaving lasting impressions. Countless startups leverage AstroWind to kickstart their journey and resonate with audiences."
			}, {
				title: "Benefits:",
				description: `Allow startups to quickly create professional websites without investing extensive time and resources. <br /> Make a memorable first impression with visually appealing design elements that highlight your startup's unique value proposition. <br /> Ensures your website looks stunning and works well on all devices. <br /> Engage potential investors and customers with engaging content, clear messaging, and intuitive navigation.`
			}],
			"image": {
				src: "https://images.unsplash.com/photo-1620558138198-cfb9b4f3c294?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1671&q=80",
				alt: "Startup Image"
			}
		}, {
			"content": ($$result) => renderTemplate`${renderComponent($$result, "Fragment", Fragment, { "slot": "content" }, { "default": ($$result) => renderTemplate`<h3 class="text-2xl font-bold tracking-tight dark:text-white sm:text-3xl mb-2">Startup success stories: <br><span class="text-2xl">Launching with AstroWind</span></h3>` })}`,
			"bg": ($$result) => renderTemplate`${renderComponent($$result, "Fragment", Fragment, { "slot": "bg" }, { "default": ($$result) => renderTemplate`<div class="absolute inset-0 bg-blue-50 dark:bg-transparent"></div>` })}`
		})}${renderComponent($$result, "Content", $$Content, {
			"isAfterContent": true,
			"items": [{
				title: "Description:",
				description: `For SaaS businesses, user experience is key. AstroWind enhances showcasing SaaS solutions intuitively. The template's Astro v7 and Tailwind CSS v4 integration guarantees user-friendly experience, mirroring your software's efficiency. Customize pages to communicate SaaS value and solutions for your audience.`
			}, {
				title: "Benefits:",
				description: `Ensuring a cohesive and user-centric design for your SaaS website. <br /> Effectively communicate complex SaaS features through visual aids, animations, and interactive elements. <br /> Prioritize user needs and pain points through well-structured layouts and clear navigation. <br /> Encourage visitors to take action with strategically placed CTAs. <br /> Ensures your SaaS website works seamlessly across all devices.`
			}],
			"image": {
				src: "https://images.unsplash.com/photo-1531973486364-5fa64260d75b?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1658&q=80",
				alt: "SaaS Businesses Image"
			}
		}, {
			"content": ($$result) => renderTemplate`${renderComponent($$result, "Fragment", Fragment, { "slot": "content" }, { "default": ($$result) => renderTemplate`<h3 class="text-2xl font-bold tracking-tight dark:text-white sm:text-3xl mb-2">SaaS showcase: <br><span class="text-2xl">Streamlining user experience</span></h3>` })}`,
			"bg": ($$result) => renderTemplate`${renderComponent($$result, "Fragment", Fragment, { "slot": "bg" }, { "default": ($$result) => renderTemplate`<div class="absolute inset-0 bg-blue-50 dark:bg-transparent"></div>` })}`
		})}${renderComponent($$result, "Content", $$Content, {
			"isReversed": true,
			"isAfterContent": true,
			"items": [{
				title: "Description:",
				description: `Your portfolio is your masterpiece, and AstroWind is your canvas. Whether you're a designer, photographer, artist, or any other creative professional, AstroWind empowers you to showcase your work with elegance and sophistication. Tailored to highlight your creative projects, AstroWind's templates offer a visually immersive experience that lets your portfolio shine.`
			}, {
				title: "Benefits:",
				description: `Serve as a captivating backdrop to showcase your creative work, capturing attention and leaving a lasting impression. <br /> Tailor your portfolio to reflect your unique style and artistic vision. <br /> Prioritizes visuals, allowing you to present your work in high-resolution detail that draws viewers into your creations. <br /> Enables seamless navigation for effortless portfolio exploration.`
			}],
			"image": {
				src: "https://images.unsplash.com/photo-1635070041078-e363dbe005cb?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2070&q=80",
				alt: "Portfolio Image"
			}
		}, {
			"content": ($$result) => renderTemplate`${renderComponent($$result, "Fragment", Fragment, { "slot": "content" }, { "default": ($$result) => renderTemplate`<h3 class="text-2xl font-bold tracking-tight dark:text-white sm:text-3xl mb-2">Creative portfolios: <br><span class="text-2xl">Highlighting your work</span></h3>` })}`,
			"bg": ($$result) => renderTemplate`${renderComponent($$result, "Fragment", Fragment, { "slot": "bg" }, { "default": ($$result) => renderTemplate`<div class="absolute inset-0 bg-blue-50 dark:bg-transparent"></div>` })}`
		})}${renderComponent($$result, "Content", $$Content, {
			"items": [{
				title: "Description:",
				description: `For small businesses, a well-crafted website can be a game-changer. AstroWind empowers small businesses to not only establish a credible online presence but also convert visitors into loyal customers. The template's thoughtful design and optimization features ensure that your website doesn't just attract attention but also guides visitors through a seamless journey, ultimately leading to conversions.`
			}, {
				title: "Benefits:",
				description: `Present your small business with a professional and polished website that instills confidence and trust among visitors. <br /> Strategically placed CTAs, user-friendly forms, and optimized layouts work together to drive user engagement and conversions. <br /> Ensure a smooth browsing experience, reducing bounce rates and encouraging interaction.`
			}],
			"image": {
				src: "https://images.unsplash.com/photo-1514621166532-aa7eb1a3a2f4?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=774&q=80",
				alt: "Small Business Image"
			}
		}, {
			"content": ($$result) => renderTemplate`${renderComponent($$result, "Fragment", Fragment, { "slot": "content" }, { "default": ($$result) => renderTemplate`<h3 class="text-2xl font-bold tracking-tight dark:text-white sm:text-3xl mb-2">Small business growth: <br><span class="text-2xl">Converting visitors into customers</span></h3>` })}`,
			"bg": ($$result) => renderTemplate`${renderComponent($$result, "Fragment", Fragment, { "slot": "bg" }, { "default": ($$result) => renderTemplate`<div class="absolute inset-0 bg-blue-50 dark:bg-transparent"></div>` })}`
		})}${renderComponent($$result, "Pricing", $$Pricing, {
			"title": "Flexible pricing plans",
			"prices": [
				{
					title: "free",
					subtitle: "Access to core features and a wide range of templates",
					price: "0",
					period: "/ month",
					callToAction: {
						target: "_blank",
						text: "Get Started for Free",
						href: "#"
					}
				},
				{
					title: "pro",
					subtitle: "Premium templates and advanced customization",
					price: 15,
					period: "/ Month",
					callToAction: {
						target: "_blank",
						text: "Upgrade to Pro",
						href: "#"
					},
					hasRibbon: true,
					ribbonTitle: "popular"
				},
				{
					title: "Enterprise",
					subtitle: "Tailored solutions for large-scale projects",
					price: 45,
					period: "/ Month",
					callToAction: {
						target: "_blank",
						text: "Unlock Enterprise Features",
						href: "#"
					}
				}
			]
		})}${renderComponent($$result, "FAQs", $$FAQs, {
			"title": "Frequently Asked Questions",
			"items": [
				{
					title: "Is AstroWind compatible with the latest versions of Astro and Tailwind CSS?",
					description: "Yes, AstroWind is designed to be compatible with the latest versions of both Astro and Tailwind CSS v4. This ensures that you can harness the full capabilities of these technologies while benefiting from the features offered by AstroWind.",
					icon: "tabler:chevrons-right"
				},
				{
					title: "Can I use AstroWind for both personal and commercial projects?",
					description: `Certainly! AstroWind is versatile and can be used for a wide range of projects, including both personal and commercial endeavors. Whether you're building a professional portfolio, launching a startup, or creating a marketing website, AstroWind has you covered.`,
					icon: "tabler:chevrons-right"
				},
				{
					title: "What level of coding knowledge is required to use AstroWind?",
					description: "While some familiarity with HTML, CSS, and web development concepts is helpful, the user-friendly interface and customization options allow those with limited coding experience to create impressive websites. For more advanced users, AstroWind offers extensive customization capabilities.",
					icon: "tabler:chevrons-right"
				},
				{
					title: "Is customer support available for AstroWind users seeking guidance?",
					description: `Absolutely, our dedicated customer support team is here to assist you with any questions or challenges you may encounter. Feel free to reach out to us through our support channels, and we'll be happy to provide the help you need.`,
					icon: "tabler:chevrons-right"
				}
			]
		}, { "bg": ($$result) => renderTemplate`${renderComponent($$result, "Fragment", Fragment, { "slot": "bg" }, { "default": ($$result) => renderTemplate`<div class="absolute inset-0 bg-blue-50 dark:bg-transparent"></div>` })}` })}${renderComponent($$result, "Steps2", $$Steps2, {
			"title": "Reach out to us",
			"subtitle": "Have questions? Feel free to contact us using the form below. We're here to help!",
			"callToAction": {
				text: "Contact us",
				href: "/"
			},
			"items": [
				{
					title: "Email us",
					description: "contact@support.com",
					icon: "tabler:mail"
				},
				{
					title: "Call us",
					description: "+1 (234) 567-890",
					icon: "tabler:headset"
				},
				{
					title: "Follow us",
					description: "@example",
					icon: "tabler:brand-twitter"
				}
			]
		})}${renderComponent($$result, "BlogLatestPosts", $$BlogLatestPosts, {
			"id": "blog",
			"title": "Stay informed with AstroWind's blog",
			"information": `Explore our collection of articles, guides, and tutorials on web development, design trends, and using AstroWind effectively for your projects.`
		}, { "bg": ($$result) => renderTemplate`${renderComponent($$result, "Fragment", Fragment, { "slot": "bg" }, { "default": ($$result) => renderTemplate`<div class="absolute inset-0 bg-blue-50 dark:bg-transparent"></div>` })}` })}`,
		"header": ($$result) => renderTemplate`${renderComponent($$result, "Fragment", Fragment, { "slot": "header" }, { "default": ($$result) => renderTemplate`${renderComponent($$result, "Header", $$Header, {
			...headerData,
			"actions": [{
				variant: "secondary",
				text: "Login",
				href: "#"
			}, {
				variant: "primary",
				text: "Sign Up",
				href: "#"
			}],
			"isSticky": true
		})}` })}`
	})}`;
}, "/Users/mac/Documents/Projects/lifestyle/mkt/tudonofree/site/src/pages/homes/saas.astro", void 0);
var $$file = "/Users/mac/Documents/Projects/lifestyle/mkt/tudonofree/site/src/pages/homes/saas.astro";
var $$url = "/homes/saas";
// \0virtual:astro:page:src/pages/homes/saas@_@astro
var page = () => saas_exports;
export { page };
