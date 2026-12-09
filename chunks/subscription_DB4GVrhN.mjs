globalThis.process ??= {};
globalThis.process.env ??= {};
import { r as __exportAll } from "./rolldown-runtime_Dh9938uW.mjs";
import { S as addAttribute, b as maybeRenderHead, d as renderComponent, j as unescapeHTML, p as Fragment, y as renderTemplate } from "./jsx-runtime_CgUKJyEc.mjs";
import { t as createComponent } from "./astro-component_ChN2wwIh.mjs";
import { t as createAstro } from "./compiler_qXSUE430.mjs";
import { n as $$LandingLayout, t as $$Note } from "./Note_Cp7RTsEk.mjs";
import { t as $$Hero2 } from "./Hero2_ID-KyYTD.mjs";
import { t as $$SocialProof } from "./SocialProof_BNWw2urf.mjs";
import { t as $$Content } from "./Content_CinIWxX3.mjs";
import { t as $$Pricing } from "./Pricing_BxE4h8Pa.mjs";
import { t as $$Bento } from "./Bento_CxhMKSIJ.mjs";
import { t as $$Steps2 } from "./Steps2_Dkijrb5Y.mjs";
import { t as $$Testimonials } from "./Testimonials_BDTGxbIQ.mjs";
import { t as $$FAQs } from "./FAQs_C2uHD1ay.mjs";
import { t as $$CallToAction } from "./CallToAction_CR1cW242.mjs";
import { o as $$Icon } from "./PageLayout_BeSfRDkq.mjs";
import { n as $$Headline, t as $$WidgetWrapper } from "./WidgetWrapper_DsXW5vO3.mjs";
import { o as getPermalink } from "./Layout_B76KWGd-.mjs";
// src/components/widgets/Newsletter.astro
createAstro("https://apps.tudonofree.com");
var $$Newsletter = createComponent(async ($$result, $$props, $$slots) => {
	const Astro = $$result.createAstro($$props, $$slots);
	Astro.self = $$Newsletter;
	const { title = await Astro.slots.render("title"), subtitle = await Astro.slots.render("subtitle"), tagline = await Astro.slots.render("tagline"), placeholder = "you@example.com", button = "Subscribe", disclaimer, action, method = "post", name = "newsletter", layout = "band", id, isDark = false, classes = {}, bg = await Astro.slots.render("bg") } = Astro.props;
	const inputId = `${name}-email`;
	return renderTemplate`${renderComponent($$result, "WidgetWrapper", $$WidgetWrapper, {
		"id": id,
		"isDark": isDark,
		"containerClass": `max-w-6xl mx-auto ${classes?.container ?? ""}`,
		"bg": bg
	}, { "default": ($$result) => renderTemplate`${maybeRenderHead($$result)}<div${addAttribute(["rounded-2xl border border-gray-200 dark:border-slate-700 bg-white dark:bg-slate-900 shadow-sm", layout === "band" ? "flex flex-col gap-8 p-8 md:p-10 lg:flex-row lg:items-center lg:justify-between" : "mx-auto max-w-2xl p-8 text-center"], "class:list")}><div${addAttribute([layout === "band" ? "lg:max-w-xl" : ""], "class:list")}>${renderComponent($$result, "Headline", $$Headline, {
		"title": title,
		"subtitle": subtitle,
		"tagline": tagline,
		"classes": {
			container: layout === "band" ? "mb-0 md:mb-0 text-center lg:text-left rtl:lg:text-right md:mx-0" : "mb-6 md:mb-6",
			title: "text-2xl md:text-3xl",
			subtitle: "text-base md:text-lg mt-2",
			...classes?.headline ?? {}
		}
	})}</div><form${addAttribute(["w-full", layout === "band" ? "lg:max-w-md" : "mx-auto max-w-md"], "class:list")}${addAttribute(action, "action")}${addAttribute(action ? method : void 0, "method")}${addAttribute(name, "name")}><label${addAttribute(inputId, "for")} class="sr-only">Email</label><div class="flex flex-col gap-3 sm:flex-row"><input${addAttribute(inputId, "id")} type="email" name="email" required autocomplete="email"${addAttribute(placeholder, "placeholder")} class="block w-full flex-1 rounded-full border border-gray-300 dark:border-slate-600 bg-white dark:bg-slate-800 px-5 py-3 text-base text-default placeholder:text-muted focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/30"><button type="submit" class="btn-primary whitespace-nowrap px-6 py-3">${button}${renderComponent($$result, "Icon", $$Icon, {
		"name": "tabler:arrow-right",
		"class": "ml-1.5 h-5 w-5 rtl:ml-0 rtl:mr-1.5 rtl:rotate-180"
	})}</button></div>${disclaimer && renderTemplate`<p class="mt-3 text-xs text-muted">${unescapeHTML(disclaimer)}</p>`}</form></div>` })}`;
}, "/Users/mac/Documents/Projects/lifestyle/mkt/tudonofree/site/src/components/widgets/Newsletter.astro", void 0);
// src/pages/landing/subscription.astro
var subscription_exports = /* @__PURE__ */ __exportAll({
	default: () => $$Subscription,
	file: () => $$file,
	url: () => $$url
});
var $$Subscription = createComponent(($$result, $$props, $$slots) => {
	const metadata = {
		title: "Subscription Landing Page Example & Guide",
		description: "A complete subscription landing page built with AstroWind: recurring value, monthly and yearly plans, cancel-anytime promise, retention features, how it works, proof and FAQ, with notes on why each block converts. Free Astro template.",
		openGraph: { type: "website" }
	};
	const faqs = [
		{
			title: "What makes a subscription landing page different from a pricing page?",
			description: "A pricing page compares plans for people who already decided to buy. A subscription landing page has to sell the recurring relationship first: what arrives every month, why it stays valuable, and how easy it is to leave."
		},
		{
			title: "Monthly or yearly first?",
			description: "Show both, highlight yearly, and state the saving in plain units (“2 months free”), not percentages. Let the monthly price anchor the value before the yearly discount lands."
		},
		{
			title: "How prominent should the cancellation policy be?",
			description: "As prominent as the price. “Cancel anytime, in one click, from your account” next to the plans removes the main fear of subscribing and costs nothing if you mean it."
		},
		{
			title: "Should I offer a free trial or a money-back window?",
			description: "One of the two. A trial suits products people need to use to understand; a refund window suits content or services. Either way, say it once, near the price, and honour it without friction."
		},
		{
			title: "What keeps subscribers from churning?",
			description: "What the retention section below lists: a fast first win, a predictable delivery rhythm, visible new value, a pause option and transparent billing. The landing page should promise only the ones you deliver."
		},
		{
			title: "How do I adapt this page with AstroWind?",
			description: "Every block is a widget from src/components/widgets (Hero2, Content, Pricing, Features, Steps2, Testimonials, FAQs, CallToAction). Replace the plans in the Pricing widget, point the buttons at your checkout, keep value before price."
		}
	];
	return renderTemplate`${renderComponent($$result, "Layout", $$LandingLayout, { "metadata": metadata }, { "default": ($$result) => renderTemplate`${renderComponent($$result, "Hero2", $$Hero2, {
		"tagline": "Subscription Landing Demo",
		"title": "Subscription Landing Page: Turn Casual Browsers into Loyal Subscribers!",
		"subtitle": "Unlock the formula for a Subscription Landing Page that keeps your audience coming back for more.",
		"actions": [{
			variant: "primary",
			text: "Call to Action",
			href: "#plans",
			icon: "tabler:square-rounded-arrow-right"
		}, {
			text: "Learn more",
			href: "#value"
		}],
		"image": {
			src: "https://images.unsplash.com/photo-1593510987046-1f8fcfc512a0?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2070&q=80",
			alt: "Ironic image associated with canceling a subscription. Subscription Landing Page Demo"
		}
	})}${renderComponent($$result, "SocialProof", $$SocialProof, {
		"id": "trust",
		"items": [
			{
				value: "4.9/5",
				label: "average rating (sample)",
				icon: "tabler:star-filled",
				rating: 5
			},
			{
				value: "12,000+",
				label: "active subscribers (sample)",
				icon: "tabler:users"
			},
			{
				value: "Cancel anytime",
				label: "one click, no call",
				icon: "tabler:lock-open"
			},
			{
				value: "MIT",
				label: "licensed template",
				icon: "tabler:license"
			}
		]
	})}${renderComponent($$result, "Note", $$Note, {
		"title": "Why it works:",
		"description": "A subscription is a promise repeated every month. The hero states the promise; the next block shows what actually arrives, so the price that follows has something to be compared with."
	})}${renderComponent($$result, "Content", $$Content, {
		"id": "value",
		"tagline": "Recurring value",
		"title": "What subscribers get, every month",
		"items": [
			{
				title: "A delivery with a rhythm",
				description: "Say what arrives and when: “a new template pack on the first Monday”. Predictability is what people pay for monthly."
			},
			{
				title: "Access that accumulates",
				description: "The library, the archive, the community: things that grow while the subscription runs and make leaving cost something."
			},
			{
				title: "A first win in the first week",
				description: "Describe what a new subscriber achieves before the second charge. If you cannot name it, churn starts there."
			}
		],
		"image": {
			src: "https://images.unsplash.com/photo-1525909002-1b05e0c869d8?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1674&q=80",
			alt: "A person reading on a tablet, receiving a recurring delivery"
		}
	}, { "content": ($$result) => renderTemplate`${renderComponent($$result, "Fragment", Fragment, { "slot": "content" }, { "default": ($$result) => renderTemplate`${maybeRenderHead($$result)}<h3 class="text-2xl font-bold tracking-tight dark:text-white sm:text-3xl mb-2">Sell the second month</h3>
      Anyone can sell the first month. Describe the value in a way that still makes sense in month six, and the page will
      attract subscribers who stay instead of ones who try.
    ` })}` })}${renderComponent($$result, "Pricing", $$Pricing, {
		"id": "plans",
		"tagline": "Plans",
		"title": "Two ways to pay for the same thing",
		"subtitle": "Sample plans to show the block: monthly anchors the value, yearly is highlighted with the saving in plain units. Replace with your real prices.",
		"prices": [
			{
				title: "Monthly",
				subtitle: "Sample plan",
				price: 12,
				period: "per month",
				items: [
					{ description: "Everything in the subscription" },
					{ description: "Billed monthly, cancel anytime" },
					{ description: "The anchor the yearly plan is compared with" }
				],
				callToAction: {
					text: "Start monthly",
					href: getPermalink("/contact")
				}
			},
			{
				title: "Yearly",
				subtitle: "Sample plan, 2 months free",
				price: 120,
				period: "per year",
				items: [
					{ description: "Everything in Monthly" },
					{ description: "Two months free compared with paying monthly" },
					{ description: "One charge, one renewal reminder before it" },
					{ description: "Same one-click cancellation" }
				],
				callToAction: {
					text: "Start yearly",
					href: getPermalink("/contact")
				},
				hasRibbon: true,
				ribbonTitle: "best value"
			},
			{
				title: "Team",
				subtitle: "Sample plan",
				price: 39,
				period: "per month",
				items: [
					{ description: "Everything in Yearly, for up to 5 seats" },
					{ description: "Shared library and billing" },
					{ description: "The anchor that makes Yearly feel reasonable" }
				],
				callToAction: {
					text: "Talk to us",
					href: getPermalink("/contact")
				}
			}
		]
	})}${renderComponent($$result, "Note", $$Note, {
		"icon": "tabler:lock-open",
		"title": "Cancel anytime:",
		"description": "One click, from the account page, effective at the end of the paid period, no email to write and no call to make. State your policy this plainly right under the plans."
	})}${renderComponent($$result, "Bento", $$Bento, {
		"id": "retention",
		"tagline": "Retention",
		"title": "What makes subscribers stay",
		"subtitle": "A subscription page should promise the things that reduce churn, and only the ones you deliver. Six that matter.",
		"items": [
			{
				title: "A fast first win",
				description: "Onboarding that gets the subscriber to the first result in the first session, before the second charge is even close.",
				icon: "tabler:trophy",
				span: 2
			},
			{
				title: "A predictable rhythm",
				description: "New value on a schedule people can anticipate. Irregular delivery reads as neglect, even when the total is the same.",
				icon: "tabler:calendar-repeat"
			},
			{
				title: "Visible new value",
				description: "A changelog, a “new this month” email, a badge in the library. Subscribers should never wonder what they paid for.",
				icon: "tabler:list-check"
			},
			{
				title: "A pause option",
				description: "Pausing keeps a subscriber who would otherwise cancel. Offer it before the cancel button, not instead of it.",
				icon: "tabler:player-pause"
			},
			{
				title: "Transparent billing",
				description: "A reminder before every renewal, receipts that explain themselves, no price change without notice.",
				icon: "tabler:receipt"
			},
			{
				title: "An exit without friction",
				description: "Cancelling in one click is the strongest reason to sign up in the first place. Make it true and say it.",
				icon: "tabler:lock-open",
				span: 3
			}
		]
	})}${renderComponent($$result, "Steps2", $$Steps2, {
		"id": "how-it-works",
		"tagline": "How it works",
		"title": "Subscribe, receive, manage",
		"subtitle": "Three steps, so the visitor knows what happens after the button and how they stay in control.",
		"isReversed": true,
		"callToAction": {
			text: "See the plans",
			href: "#plans",
			variant: "primary"
		},
		"items": [
			{
				title: "Subscribe",
				description: "Pick monthly or yearly, pay once, get immediate access. The confirmation email says when the next charge is.",
				icon: "tabler:number-1"
			},
			{
				title: "Receive",
				description: "New value arrives on the promised rhythm; the library grows; the “new this month” email keeps it visible.",
				icon: "tabler:number-2"
			},
			{
				title: "Manage",
				description: "Switch plans, pause or cancel from the account page. Every change takes effect at the end of the paid period.",
				icon: "tabler:number-3"
			}
		]
	})}${renderComponent($$result, "Testimonials", $$Testimonials, {
		"id": "proof",
		"tagline": "Proof",
		"title": "Quotes from people who renewed",
		"subtitle": "Placeholders on purpose. On a subscription page the best proof is tenure: quotes that mention how long someone has stayed and why.",
		"testimonials": [
			{
				testimonial: "A quote that mentions how many months the subscriber has stayed and what keeps them.",
				name: "Subscriber name",
				job: "Role, subscriber since month/year (sample testimonial)",
				image: {
					src: "https://images.unsplash.com/photo-1618835962148-cf177563c6c0?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=930&q=80",
					alt: "Portrait placeholder for a subscriber testimonial"
				}
			},
			{
				testimonial: "A quote about the first win: what they got done in the first week.",
				name: "Subscriber name",
				job: "Role, subscriber since month/year (sample testimonial)",
				image: {
					src: "https://images.unsplash.com/photo-1453738773917-9c3eff1db985?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1320&q=80",
					alt: "Portrait placeholder for a subscriber testimonial"
				}
			},
			{
				testimonial: "A quote from someone who paused and came back. Nothing says “easy to leave” like someone who left and returned.",
				name: "Subscriber name",
				job: "Role, subscriber since month/year (sample testimonial)",
				image: {
					src: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1320&q=80",
					alt: "Portrait placeholder for a subscriber testimonial"
				}
			}
		]
	})}${renderComponent($$result, "FAQs", $$FAQs, {
		"id": "faq",
		"tagline": "FAQ",
		"title": "Questions people ask before they subscribe",
		"subtitle": "Billing, cancellation and value questions, answered before checkout. The same answers feed a FAQ rich result in search.",
		"items": faqs,
		"schema": true
	})}${renderComponent($$result, "Newsletter", $$Newsletter, {
		"id": "newsletter",
		"tagline": "Not ready yet?",
		"title": "Get the retention checklist by email",
		"subtitle": "One email with the six practices above as a checklist. No sequence, no follow-ups; the plans will still be here.",
		"placeholder": "you@company.com",
		"button": "Send it",
		"disclaimer": "One email, then nothing unless you subscribe. This form is a template: pass an <code>action</code> to connect it to your email tool."
	})}${renderComponent($$result, "CallToAction", $$CallToAction, {
		"id": "get-template",
		"title": "Build your subscription page",
		"subtitle": "This page is part of the free AstroWind template: Astro + Tailwind CSS, every block a reusable widget. Replace the plans, keep value before price.",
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
}, "/Users/mac/Documents/Projects/lifestyle/mkt/tudonofree/site/src/pages/landing/subscription.astro", void 0);
var $$file = "/Users/mac/Documents/Projects/lifestyle/mkt/tudonofree/site/src/pages/landing/subscription.astro";
var $$url = "/landing/subscription";
// \0virtual:astro:page:src/pages/landing/subscription@_@astro
var page = () => subscription_exports;
export { page };
