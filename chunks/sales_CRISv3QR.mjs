globalThis.process ??= {};
globalThis.process.env ??= {};
import { r as __exportAll } from "./rolldown-runtime_Dh9938uW.mjs";
import { S as addAttribute, b as maybeRenderHead, d as renderComponent, j as unescapeHTML, p as Fragment, y as renderTemplate } from "./jsx-runtime_CgUKJyEc.mjs";
import { t as createComponent } from "./astro-component_ChN2wwIh.mjs";
import { t as createAstro } from "./compiler_qXSUE430.mjs";
import { n as $$LandingLayout, t as $$Note } from "./Note_Cp7RTsEk.mjs";
import { t as $$Hero2 } from "./Hero2_ID-KyYTD.mjs";
import { t as $$Content } from "./Content_CinIWxX3.mjs";
import { t as $$Features } from "./Features_wzlUUf8K.mjs";
import { t as $$Steps2 } from "./Steps2_Dkijrb5Y.mjs";
import { t as $$Stats } from "./Stats_Bf9lchlk.mjs";
import { t as $$Pricing } from "./Pricing_BxE4h8Pa.mjs";
import { t as $$FAQs } from "./FAQs_C2uHD1ay.mjs";
import { t as $$CallToAction } from "./CallToAction_CR1cW242.mjs";
import { o as $$Icon } from "./PageLayout_BeSfRDkq.mjs";
import { t as $$Image } from "./Image_B40BMfdA.mjs";
import { t as $$WidgetWrapper } from "./WidgetWrapper_DsXW5vO3.mjs";
import { o as getPermalink } from "./Layout_B76KWGd-.mjs";
// src/components/widgets/Quote.astro
createAstro("https://apps.tudonofree.com");
var $$Quote = createComponent(async ($$result, $$props, $$slots) => {
	const Astro = $$result.createAstro($$props, $$slots);
	Astro.self = $$Quote;
	const { quote = await Astro.slots.render("quote"), name, job, image, logo, rating, id, isDark = false, classes = {}, bg = await Astro.slots.render("bg") } = Astro.props;
	return renderTemplate`${renderComponent($$result, "WidgetWrapper", $$WidgetWrapper, {
		"id": id,
		"isDark": isDark,
		"containerClass": `max-w-4xl mx-auto ${classes?.container ?? ""}`,
		"bg": bg
	}, { "default": ($$result) => renderTemplate`${maybeRenderHead($$result)}<figure class="text-center intersect-once intersect-quarter motion-safe:md:opacity-0 motion-safe:md:intersect:animate-fade">${logo && (typeof logo === "string" ? renderTemplate`${renderComponent($$result, "Icon", $$Icon, {
		"name": logo,
		"class": "mx-auto mb-8 h-8 w-auto text-muted"
	})}` : renderTemplate`${renderComponent($$result, "Image", $$Image, {
		"class": "mx-auto mb-8 h-8 w-auto",
		"height": 32,
		"layout": "fixed",
		"format": "webp",
		...logo
	})}`)}${rating && renderTemplate`<div class="mb-6 flex justify-center gap-1" role="img"${addAttribute(`${rating} out of 5 stars`, "aria-label")}>${[
		1,
		2,
		3,
		4,
		5
	].map((star) => renderTemplate`${renderComponent($$result, "Icon", $$Icon, {
		"name": "tabler:star-filled",
		"class:list": ["h-5 w-5", star <= Math.round(rating) ? "text-amber-400" : "text-gray-300 dark:text-slate-600"]
	})}`)}</div>`}<blockquote><p class="font-heading text-2xl font-medium leading-snug tracking-tight text-heading text-balance md:text-3xl before:content-['“'] after:content-['”']">${unescapeHTML(quote)}</p></blockquote>${(name || job || image) && renderTemplate`<figcaption class="mt-8 flex items-center justify-center gap-4">${image && (typeof image === "string" ? renderTemplate`${renderComponent($$result, "Fragment", Fragment, {}, { "default": async ($$result) => renderTemplate`${unescapeHTML(image)}` })}` : renderTemplate`${renderComponent($$result, "Image", $$Image, {
		"class": "h-14 w-14 rounded-full border border-slate-200 dark:border-slate-600",
		"width": 56,
		"height": 56,
		"layout": "fixed",
		"format": "webp",
		...image
	})}`)}<div class="text-left rtl:text-right">${name && renderTemplate`<p class="text-base font-semibold text-heading">${name}</p>`}${job && renderTemplate`<p class="text-sm text-muted">${job}</p>`}</div></figcaption>`}</figure>` })}`;
}, "/Users/mac/Documents/Projects/lifestyle/mkt/tudonofree/site/src/components/widgets/Quote.astro", void 0);
// src/pages/landing/sales.astro
var sales_exports = /* @__PURE__ */ __exportAll({
	default: () => $$Sales,
	file: () => $$file,
	url: () => $$url
});
var $$Sales = createComponent(($$result, $$props, $$slots) => {
	const metadata = {
		title: "Long-Form Sales Landing Page Example & Guide",
		description: "A complete long-form sales landing page built with AstroWind: problem, solution, benefits, proof, offer, guarantee and FAQ, with notes on why each block sells. Free Astro template.",
		openGraph: { type: "website" }
	};
	const faqs = [
		{
			title: "When should a landing page be long instead of short?",
			description: "When the decision is expensive, unfamiliar or emotional: a course, a service, a considered purchase. Short pages work for offers people already understand. Length is not the goal; answering every question before it is asked is."
		},
		{
			title: "Does anyone read a page this long?",
			description: "Buyers do, and skimmers scan the headlines. That is why every section here has a title that carries the argument on its own. Read only the H2s and you still get the pitch."
		},
		{
			title: "How many calls to action should a sales page have?",
			description: "One offer, repeated. This page asks for the same action after the hero, after the proof and at the end. Different offers on one page split attention and lower conversion."
		},
		{
			title: "Where do price and guarantee go?",
			description: "After the value is clear and the proof has landed. Price before benefits feels expensive; a guarantee right after the price removes the last excuse to wait."
		},
		{
			title: "How do I adapt this page to my product with AstroWind?",
			description: "Every block is a widget in src/components/widgets (Hero, Content, Features, Steps2, Stats, Testimonials, Pricing, FAQs, CallToAction). Keep the order, replace the copy and images, wire the buttons to your checkout or form."
		},
		{
			title: "Are the numbers and testimonials on this page real?",
			description: "The numbers are constraints, not results, and the testimonials are labelled placeholders. Use only real customer quotes and measured results on your own page; invented proof is the fastest way to lose the sale."
		}
	];
	return renderTemplate`${renderComponent($$result, "Layout", $$LandingLayout, { "metadata": metadata }, { "default": ($$result) => renderTemplate`${renderComponent($$result, "Hero2", $$Hero2, {
		"tagline": "Long-form Sales Demo",
		"title": "Long-form Sales: Sell with a Story: The Long-form Way!",
		"subtitle": "Dive deep into crafting a Landing Page that narrates, persuades, and converts.",
		"actions": [{
			variant: "primary",
			text: "Call to Action",
			href: "#offer",
			icon: "tabler:square-rounded-arrow-right"
		}, {
			text: "Learn more",
			href: "#problem"
		}],
		"image": {
			src: "https://images.unsplash.com/photo-1621452773781-0f992fd1f5cb?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1626&q=80",
			alt: "Children telling a story. Long-form Sales Landing Page demo"
		}
	})}${renderComponent($$result, "Note", $$Note, {
		"title": "Why it works:",
		"description": "A sales headline promises a transformation, not a feature. The subtitle tells the reader what the page will do for them if they keep scrolling."
	})}${renderComponent($$result, "Content", $$Content, {
		"id": "problem",
		"tagline": "The problem",
		"title": "Traffic that reads the headline and leaves",
		"items": [
			{
				title: "Short pages assume the visitor already wants it",
				description: "They do not. For anything unfamiliar or expensive, a two-paragraph page leaves every doubt intact."
			},
			{
				title: "Features lists do not change minds",
				description: "A list tells what the product has. It never says what the visitor’s week looks like after buying."
			},
			{
				title: "The sales call carries the whole weight",
				description: "When the page does not persuade, a human has to, one conversation at a time. That does not scale."
			}
		],
		"image": {
			src: "https://images.unsplash.com/photo-1521517407911-565264e7d82d?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1674&q=80",
			alt: "A person alone at a desk, thinking, in front of a laptop"
		}
	}, { "content": ($$result) => renderTemplate`${renderComponent($$result, "Fragment", Fragment, { "slot": "content" }, { "default": ($$result) => renderTemplate`${maybeRenderHead($$result)}<h3 class="text-2xl font-bold tracking-tight dark:text-white sm:text-3xl mb-2">Name the pain before the cure</h3>
      A reader who recognises their own situation in the first screen keeps reading. Describe the problem precisely and without
      exaggeration; the credibility you earn here pays for every claim below.
    ` })}` })}${renderComponent($$result, "Content", $$Content, {
		"id": "solution",
		"isReversed": true,
		"tagline": "The solution",
		"title": "One page that makes the whole argument, in order",
		"items": [
			{
				title: "Problem, then mechanism, then proof",
				description: "The order matters more than the length. Each block answers the question the previous one raised."
			},
			{
				title: "Headlines that read as a summary",
				description: "Skimmers get the pitch from the H2s alone; readers get the detail underneath."
			},
			{
				title: "One offer, repeated at the right moments",
				description: "After the promise, after the proof and at the end. Same action, same wording."
			}
		],
		"image": {
			src: "https://images.unsplash.com/photo-1552664688-cf412ec27db2?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1674&q=80",
			alt: "A team drawing a plan on a whiteboard"
		}
	}, { "content": ($$result) => renderTemplate`${renderComponent($$result, "Fragment", Fragment, { "slot": "content" }, { "default": ($$result) => renderTemplate`<h3 class="text-2xl font-bold tracking-tight dark:text-white sm:text-3xl mb-2">Sell the mechanism</h3>
      Explain why the solution works, not only that it works. A reader who understands the mechanism trusts the result and
      stops looking for the catch.
    ` })}` })}${renderComponent($$result, "Features", $$Features, {
		"id": "benefits",
		"tagline": "Benefits",
		"title": "What the buyer gets, stated as outcomes",
		"subtitle": "Each benefit below is written the way a customer would describe it to a colleague, not the way a spec sheet would.",
		"columns": 3,
		"items": [
			{
				title: "Fewer sales calls that start from zero",
				description: "Prospects arrive having read the argument. The call confirms; it does not convince.",
				icon: "tabler:phone-off"
			},
			{
				title: "Objections handled at 3 a.m.",
				description: "Price, time, fit and risk are answered on the page, in the order they come up.",
				icon: "tabler:moon-stars"
			},
			{
				title: "A structure you can measure",
				description: "Scroll depth per section tells you where the argument loses people. Fix that block, not the whole page.",
				icon: "tabler:chart-arrows-vertical"
			},
			{
				title: "Copy that survives redesigns",
				description: "The order and the headlines carry the sale; visuals can change without rewriting the pitch.",
				icon: "tabler:layout-grid"
			},
			{
				title: "Reusable for every offer",
				description: "The same nine blocks fit a course, a service or a product. Only the copy changes.",
				icon: "tabler:copy"
			},
			{
				title: "Built with widgets you already have",
				description: "On AstroWind this page is nine components from src/components/widgets. No custom code.",
				icon: "tabler:components"
			}
		]
	})}${renderComponent($$result, "Steps2", $$Steps2, {
		"id": "process",
		"tagline": "How it works",
		"title": "Nine blocks, one direction",
		"subtitle": "The reading order of this page. Each step is a section you are scrolling past right now.",
		"callToAction": {
			text: "Jump to the offer",
			href: "#offer",
			variant: "primary"
		},
		"items": [
			{
				title: "Promise, problem, solution",
				description: "The hero makes the promise; the next two blocks name the pain and introduce the mechanism.",
				icon: "tabler:number-1"
			},
			{
				title: "Benefits, process, proof",
				description: "Outcomes in the buyer’s words, the steps that produce them, and evidence that they happened before.",
				icon: "tabler:number-2"
			},
			{
				title: "Offer, guarantee, objections, close",
				description: "Price only once value is clear; a guarantee right after; the FAQ for what is left; the same ask one last time.",
				icon: "tabler:number-3"
			}
		]
	})}${renderComponent($$result, "Stats", $$Stats, {
		"id": "rules",
		"tagline": "Rules of thumb",
		"title": "Constraints that keep a sales page honest",
		"subtitle": "Limits, not results. Real results belong in your testimonials and case studies.",
		"stats": [
			{
				title: "offer per page",
				amount: "1"
			},
			{
				title: "times the same call to action",
				amount: "3"
			},
			{
				title: "headlines that read as a summary",
				amount: "9"
			},
			{
				title: "invented testimonials",
				amount: "0"
			}
		]
	})}${renderComponent($$result, "Quote", $$Quote, {
		"id": "proof",
		"quote": "One sentence that names the problem the customer had before and the measurable result after. This is a sample: replace it with a real customer’s words, with permission.",
		"name": "Customer name",
		"job": "Role, company (sample testimonial)",
		"rating": 5,
		"image": {
			src: "https://images.unsplash.com/photo-1618835962148-cf177563c6c0?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=930&q=80",
			alt: "Portrait placeholder for a customer testimonial"
		}
	})}${renderComponent($$result, "Pricing", $$Pricing, {
		"id": "offer",
		"tagline": "The offer",
		"title": "Price arrives only now, after the value is clear",
		"subtitle": "Sample plans to show the block: three options, one visibly recommended, the same button on each. Replace with your real offer.",
		"prices": [
			{
				title: "Starter",
				subtitle: "Sample plan",
				price: 29,
				period: "per month",
				items: [
					{ description: "The core outcome, stated plainly" },
					{ description: "What is included, no jargon" },
					{ description: "A limit that makes the next plan make sense" }
				],
				callToAction: {
					text: "Choose Starter",
					href: getPermalink("/contact")
				}
			},
			{
				title: "Professional",
				subtitle: "Sample plan, highlighted",
				price: 79,
				period: "per month",
				items: [
					{ description: "Everything in Starter" },
					{ description: "The benefit most buyers actually want" },
					{ description: "The reason this is the recommended choice" },
					{ description: "A guarantee or support line" }
				],
				callToAction: {
					text: "Choose Professional",
					href: getPermalink("/contact")
				},
				hasRibbon: true,
				ribbonTitle: "recommended"
			},
			{
				title: "Team",
				subtitle: "Sample plan",
				price: 199,
				period: "per month",
				items: [
					{ description: "Everything in Professional" },
					{ description: "Seats, roles or volume" },
					{ description: "An anchor that makes Professional feel reasonable" }
				],
				callToAction: {
					text: "Talk to us",
					href: getPermalink("/contact")
				}
			}
		]
	})}${renderComponent($$result, "Note", $$Note, {
		"title": "Guarantee:",
		"description": "Right after the price, remove the last risk: a refund window, a free trial or a clear cancellation policy. Say it in one sentence and mean it."
	})}${renderComponent($$result, "FAQs", $$FAQs, {
		"id": "faq",
		"tagline": "FAQ",
		"title": "The questions that stop people from buying",
		"subtitle": "Answered here so the page, not a salesperson, handles them. The same answers feed a FAQ rich result in search.",
		"items": faqs,
		"schema": true
	})}${renderComponent($$result, "CallToAction", $$CallToAction, {
		"id": "get-template",
		"title": "Build your long-form sales page",
		"subtitle": "This page is part of the free AstroWind template: Astro + Tailwind CSS, every block a reusable widget. Copy it, keep the order, replace the copy.",
		"actions": [{
			variant: "primary",
			text: "Get the template",
			href: "https://github.com/arthelokyo/astrowind",
			target: "_blank",
			icon: "tabler:download"
		}, {
			text: "Read the guide",
			href: getPermalink("landing", "post")
		}]
	})}` })}`;
}, "/Users/mac/Documents/Projects/lifestyle/mkt/tudonofree/site/src/pages/landing/sales.astro", void 0);
var $$file = "/Users/mac/Documents/Projects/lifestyle/mkt/tudonofree/site/src/pages/landing/sales.astro";
var $$url = "/landing/sales";
// \0virtual:astro:page:src/pages/landing/sales@_@astro
var page = () => sales_exports;
export { page };
