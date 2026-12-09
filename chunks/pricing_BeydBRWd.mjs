globalThis.process ??= {};
globalThis.process.env ??= {};
import { r as __exportAll } from "./rolldown-runtime_Dh9938uW.mjs";
import { d as renderComponent, y as renderTemplate } from "./jsx-runtime_CgUKJyEc.mjs";
import { t as createComponent } from "./astro-component_ChN2wwIh.mjs";
import "./compiler_qXSUE430.mjs";
import { t as $$PageLayout } from "./PageLayout_BeSfRDkq.mjs";
import { t as $$HeroText } from "./HeroText_D7AN068Y.mjs";
import { t as $$Pricing$1 } from "./Pricing_BxE4h8Pa.mjs";
import { t as $$Comparison } from "./Comparison_D9amZ2lo.mjs";
import { t as $$FAQs } from "./FAQs_C2uHD1ay.mjs";
import { t as $$Steps } from "./Steps_Phxyz8mj.mjs";
import { t as $$Features3 } from "./Features3_Cp8K7HIj.mjs";
import { t as $$CallToAction } from "./CallToAction_CR1cW242.mjs";
// src/pages/pricing.astro
var pricing_exports = /* @__PURE__ */ __exportAll({
	default: () => $$Pricing,
	file: () => $$file,
	url: () => $$url
});
var $$Pricing = createComponent(($$result, $$props, $$slots) => {
	return renderTemplate`${renderComponent($$result, "Layout", $$PageLayout, { "metadata": {
		title: "Pricing",
		description: "Pricing page demo built with AstroWind: tiered plans, feature comparison, steps and FAQs styled with Tailwind CSS."
	} }, { "default": ($$result) => renderTemplate`${renderComponent($$result, "HeroText", $$HeroText, {
		"tagline": "Pricing",
		"title": "Stellar Pricing for Every Journey",
		"subtitle": "Choose the perfect plan that aligns with your cosmic goals."
	})}${renderComponent($$result, "Prices", $$Pricing$1, {
		"title": "Our prices",
		"subtitle": "Only pay for what you need",
		"prices": [
			{
				title: "basic",
				subtitle: "Optimal choice for personal use",
				price: {
					monthly: 29,
					yearly: 290
				},
				period: {
					monthly: "per month",
					yearly: "per year"
				},
				items: [
					{ description: "Etiam in libero, et volutpat" },
					{ description: "Aenean ac nunc dolor tristique" },
					{ description: "Cras scelerisque accumsan lib" },
					{ description: "In hac habitasse" }
				],
				callToAction: {
					text: "Get started",
					href: "#"
				}
			},
			{
				title: "standard",
				subtitle: "Optimal choice for small teams",
				price: {
					monthly: 69,
					yearly: 690
				},
				period: {
					monthly: "per month",
					yearly: "per year"
				},
				note: "Two months free on the yearly plan",
				highlight: true,
				items: [
					{ description: "Proin vel laoreet" },
					{ description: "Ut efficitur habitasse egestas" },
					{ description: "Volutpat hac curabitur" },
					{ description: "Pellentesque blandit ut nibh" },
					{ description: "Donec fringilla sem" }
				],
				callToAction: {
					text: "Get started",
					href: "#"
				},
				hasRibbon: true,
				ribbonTitle: "popular"
			},
			{
				title: "premium",
				subtitle: "Optimal choice for companies",
				price: {
					monthly: 199,
					yearly: 1990
				},
				period: {
					monthly: "per month",
					yearly: "per year"
				},
				items: [
					{ description: "Curabitur suscipit risus" },
					{ description: "Aliquam habitasse malesuada" },
					{ description: "Suspendisse sit amet blandit" },
					{ description: "Suspendisse auctor blandit dui" }
				],
				callToAction: {
					text: "Get started",
					href: "#"
				}
			}
		]
	})}${renderComponent($$result, "Comparison", $$Comparison, {
		"id": "compare",
		"tagline": "Compare plans",
		"title": "Everything in each plan",
		"subtitle": "The full feature matrix. Highlighted column: the plan most teams pick.",
		"firstColumnLabel": "Features",
		"columns": [
			{
				title: "Basic",
				subtitle: "$29 / month",
				callToAction: {
					text: "Get started",
					href: "/contact"
				}
			},
			{
				title: "Standard",
				subtitle: "$69 / month",
				highlight: true,
				callToAction: {
					text: "Get started",
					href: "/contact"
				}
			},
			{
				title: "Premium",
				subtitle: "$199 / month",
				callToAction: {
					text: "Talk to us",
					href: "/contact"
				}
			}
		],
		"rows": [
			{
				group: "Core",
				label: "Pages",
				values: [
					"Unlimited",
					"Unlimited",
					"Unlimited"
				]
			},
			{
				group: "Core",
				label: "Projects",
				values: [
					"1",
					"5",
					"Unlimited"
				]
			},
			{
				group: "Core",
				label: "Team members",
				values: [
					"1",
					"5",
					"25"
				]
			},
			{
				group: "Core",
				label: "Custom domain",
				values: [
					true,
					true,
					true
				]
			},
			{
				group: "Support",
				label: "Email support",
				values: [
					true,
					true,
					true
				]
			},
			{
				group: "Support",
				label: "Priority support",
				description: "Response within one business day",
				values: [
					false,
					true,
					true
				]
			},
			{
				group: "Support",
				label: "Dedicated manager",
				values: [
					false,
					false,
					true
				]
			},
			{
				group: "Extras",
				label: "Analytics dashboard",
				values: [
					false,
					true,
					true
				]
			},
			{
				group: "Extras",
				label: "Single sign-on (SSO)",
				values: [
					false,
					false,
					true
				]
			},
			{
				group: "Extras",
				label: "Audit log",
				values: [
					false,
					false,
					"90 days"
				]
			}
		]
	})}${renderComponent($$result, "Features3", $$Features3, {
		"title": "Price-related features",
		"subtitle": "Discover the advantages of choosing our plans",
		"columns": 2,
		"items": [
			{
				title: "Tiered Pricing Plans",
				description: "Choose from a range of pricing plans designed to accommodate different budgets and requirements.",
				icon: "tabler:stairs"
			},
			{
				title: "Transparent Pricing",
				description: "Clearly displayed pricing details for each plan, with no hidden costs or unexpected charges.",
				icon: "tabler:flip-vertical"
			},
			{
				title: "Secure Payment Methods",
				description: "Secure payment gateways to protect your financial information during transactions.",
				icon: "tabler:shield-lock"
			},
			{
				title: "Instant Access",
				description: `Immediate access to your chosen plan's features and templates upon subscription.`,
				icon: "tabler:accessible"
			},
			{
				title: "Upgrade Value",
				description: "Upgrade to higher-tier plans to unlock more features and benefits for an enhanced experience.",
				icon: "tabler:chevrons-up"
			},
			{
				title: "24H support",
				description: "Questions answered via live chat, email or phone, every calendar day.",
				icon: "tabler:headset"
			}
		],
		"classes": { container: "max-w-5xl" }
	})}${renderComponent($$result, "Steps", $$Steps, {
		"title": "A guided journey from plans to creativity",
		"tagline": "simplified process",
		"isReversed": true,
		"items": [
			{
				title: "Pick a plan",
				description: "Compare the three plans and choose the one that fits your project.",
				icon: "tabler:number-1"
			},
			{
				title: "Create your account",
				description: "Sign up or log in. It takes a minute and you only do it once.",
				icon: "tabler:number-2"
			},
			{
				title: "Pay securely",
				description: "Enter your payment details, review the order and confirm.",
				icon: "tabler:number-3"
			},
			{
				title: "Download and build",
				description: "Get the template and start editing right away.",
				icon: "tabler:number-4"
			}
		],
		"image": {
			src: "https://images.unsplash.com/photo-1536816579748-4ecb3f03d72a?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=987&q=80",
			alt: "Steps image"
		}
	})}${renderComponent($$result, "FAQs", $$FAQs, {
		"title": "Pricing FAQs",
		"subtitle": "Choosing the right plan is important, and we're here to answer your questions. If you have queries about our pricing options, you're in the right place.",
		"columns": 1,
		"items": [
			{
				title: "Do the plans come with customer support?",
				description: "Absolutely, all plans include access to our dedicated customer support to assist you with any queries or concerns."
			},
			{
				title: "Is there a trial period for the different plans?",
				description: "Unfortunately, we don't offer trial periods for the plans. However, you can check out our demo section to preview the quality of our templates."
			},
			{
				title: "Can I switch between plans?",
				description: "Certainly! You can easily upgrade or downgrade your plan, at any time, to find the one that best suits your evolving requirements."
			},
			{
				title: "What payment methods do you accept?",
				description: "We accept major credit cards and online payment methods to ensure a convenient and secure transaction process."
			},
			{
				title: "Are there any hidden fees beyond the displayed cost?",
				description: "No, the subscription cost covers all the features and templates listed under each plan. There are no hidden fees or extra charges."
			}
		]
	})}${renderComponent($$result, "CallToAction", $$CallToAction, {
		"title": "Ready to boost your projects?",
		"subtitle": "Join our community of satisfied customers who have transformed their work with our templates.",
		"actions": [{
			variant: "primary",
			text: "Get started now",
			href: "/"
		}]
	})}` })}`;
}, "/Users/mac/Documents/Projects/lifestyle/mkt/tudonofree/site/src/pages/pricing.astro", void 0);
var $$file = "/Users/mac/Documents/Projects/lifestyle/mkt/tudonofree/site/src/pages/pricing.astro";
var $$url = "/pricing";
// \0virtual:astro:page:src/pages/pricing@_@astro
var page = () => pricing_exports;
export { page };
