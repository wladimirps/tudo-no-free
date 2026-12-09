globalThis.process ??= {};
globalThis.process.env ??= {};
import { r as __exportAll } from "./rolldown-runtime_Dh9938uW.mjs";
import { S as addAttribute, b as maybeRenderHead, d as renderComponent, j as unescapeHTML, p as Fragment, y as renderTemplate } from "./jsx-runtime_CgUKJyEc.mjs";
import { t as createComponent } from "./astro-component_ChN2wwIh.mjs";
import { t as createAstro } from "./compiler_qXSUE430.mjs";
import { n as $$LandingLayout, t as $$Note } from "./Note_Cp7RTsEk.mjs";
import { t as $$Hero2 } from "./Hero2_ID-KyYTD.mjs";
import { t as $$Contact } from "./Contact_T-QoeCbB.mjs";
import { t as $$Features2 } from "./Features2_b0V2QiuF.mjs";
import { i as $$Button, o as $$Icon } from "./PageLayout_BeSfRDkq.mjs";
import { t as $$Image } from "./Image_B40BMfdA.mjs";
import { n as $$Headline, t as $$WidgetWrapper } from "./WidgetWrapper_DsXW5vO3.mjs";
import { t as $$Stats } from "./Stats_Bf9lchlk.mjs";
import { t as $$Content } from "./Content_CinIWxX3.mjs";
import { t as $$FAQs } from "./FAQs_C2uHD1ay.mjs";
import { t as $$CallToAction } from "./CallToAction_CR1cW242.mjs";
import { f as renderScript, o as getPermalink } from "./Layout_B76KWGd-.mjs";
// src/components/widgets/Timeline.astro
createAstro("https://apps.tudonofree.com");
var $$Timeline = createComponent(async ($$result, $$props, $$slots) => {
	const Astro = $$result.createAstro($$props, $$slots);
	Astro.self = $$Timeline;
	const { title = await Astro.slots.render("title"), subtitle = await Astro.slots.render("subtitle"), tagline = await Astro.slots.render("tagline"), items = [], layout = "vertical", id, isDark = false, classes = {}, bg = await Astro.slots.render("bg") } = Astro.props;
	const alternate = layout === "alternate";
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
	})}${maybeRenderHead($$result)}<ol${addAttribute(["relative list-none", alternate ? "lg:grid lg:grid-cols-2" : "max-w-3xl mx-auto"], "class:list")}><div${addAttribute(["absolute top-0 bottom-0 w-px bg-black/10 dark:bg-slate-400/40", alternate ? "left-5 lg:left-1/2 lg:-translate-x-px" : "left-5"], "class:list")} aria-hidden="true"></div>${items.map(({ date, title: itemTitle, description, icon, image, highlight, ghost }, index) => renderTemplate`<li${addAttribute([
		"relative pl-14 pb-10 last:pb-0 intersect-once intersect-quarter motion-safe:md:opacity-0 motion-safe:md:intersect:animate-fade",
		ghost ? "opacity-80" : "",
		!date && !itemTitle && !description && !image ? "min-h-20" : "",
		alternate ? index % 2 === 0 ? "lg:col-start-1 lg:pl-0 lg:pr-16 lg:text-right" : "lg:col-start-2 lg:pl-16" : "",
		alternate && index % 2 === 1 ? "lg:mt-24" : ""
	], "class:list")}><span${addAttribute([
		"absolute top-0 left-0 flex h-10 w-10 items-center justify-center rounded-full border-2 bg-page",
		ghost ? "border-dashed border-slate-400/70 text-muted" : highlight ? "border-primary bg-primary text-white" : "border-primary/40 text-primary",
		alternate ? index % 2 === 0 ? "lg:left-auto lg:-right-5" : "lg:-left-5" : ""
	], "class:list")} aria-hidden="true">${renderComponent($$result, "Icon", $$Icon, {
		"name": icon || (ghost ? "tabler:dots" : "tabler:point-filled"),
		"class": "h-5 w-5"
	})}</span>${date && renderTemplate`<time${addAttribute(["block text-sm font-semibold uppercase tracking-wide", ghost ? "text-muted" : "text-primary"], "class:list")}>${date}</time>`}${itemTitle && renderTemplate`<h3${addAttribute(["mt-1 text-xl font-bold", ghost ? "text-muted italic" : "text-heading"], "class:list")}>${itemTitle}</h3>`}${description && renderTemplate`<p class="mt-2 text-muted text-pretty">${unescapeHTML(description)}</p>`}${image && (typeof image === "string" ? renderTemplate`${renderComponent($$result, "Fragment", Fragment, {}, { "default": async ($$result) => renderTemplate`${unescapeHTML(image)}` })}` : renderTemplate`${renderComponent($$result, "Image", $$Image, {
		"class:list": ["mt-4 rounded-lg shadow-md", alternate && index % 2 === 0 ? "lg:ml-auto" : ""],
		"widths": [400, 640],
		"sizes": "(max-width: 1023px) 100vw, 480px",
		"width": 480,
		"height": 300,
		"layout": "constrained",
		"format": "webp",
		"alt": itemTitle ?? "",
		...image
	})}`)}</li>`)}</ol>` })}`;
}, "/Users/mac/Documents/Projects/lifestyle/mkt/tudonofree/site/src/components/widgets/Timeline.astro", void 0);
// src/components/widgets/Countdown.astro
createAstro("https://apps.tudonofree.com");
var $$Countdown = createComponent(async ($$result, $$props, $$slots) => {
	const Astro = $$result.createAstro($$props, $$slots);
	Astro.self = $$Countdown;
	const { title = await Astro.slots.render("title"), subtitle = await Astro.slots.render("subtitle"), tagline = await Astro.slots.render("tagline"), date, labels = {
		days: "Days",
		hours: "Hours",
		minutes: "Minutes",
		seconds: "Seconds"
	}, expiredText = "We are live!", callToAction, id, isDark = false, classes = {}, bg = await Astro.slots.render("bg") } = Astro.props;
	const target = date ? new Date(date) : void 0;
	const formatted = target ? new Intl.DateTimeFormat("en", {
		dateStyle: "long",
		timeStyle: "short",
		timeZone: "UTC"
	}).format(target) + " UTC" : "";
	return renderTemplate`${renderComponent($$result, "WidgetWrapper", $$WidgetWrapper, {
		"id": id,
		"isDark": isDark,
		"containerClass": `max-w-4xl mx-auto ${classes?.container ?? ""}`,
		"bg": bg
	}, { "default": ($$result) => renderTemplate`${renderComponent($$result, "Headline", $$Headline, {
		"title": title,
		"subtitle": subtitle,
		"tagline": tagline,
		"classes": classes?.headline
	})}${target && renderTemplate`${renderComponent($$result, "aw-countdown", "aw-countdown", {
		"data-date": target.toISOString(),
		"data-expired": expiredText,
		"class": "block text-center"
	}, { "default": ($$result) => renderTemplate`${maybeRenderHead($$result)}<p class="aw-countdown-fallback text-lg text-muted"><time${addAttribute(target.toISOString(), "datetime")}>${formatted}</time></p><div class="aw-countdown-units mx-auto hidden max-w-2xl grid-cols-2 gap-4 sm:grid-cols-4" role="timer" aria-live="off">${[
		"days",
		"hours",
		"minutes",
		"seconds"
	].map((unit) => renderTemplate`<div class="rounded-2xl border border-gray-200 bg-white p-4 dark:border-slate-700 dark:bg-slate-900"><span class="block font-heading text-4xl font-bold tabular-nums text-heading md:text-5xl"${addAttribute(unit, "data-unit")}>00</span><span class="mt-1 block text-xs font-semibold uppercase tracking-wider text-muted">${labels[unit]}</span></div>`)}</div><p class="aw-countdown-expired hidden text-2xl font-bold text-heading"></p>` })}`}${callToAction && renderTemplate`<div class="mt-8 flex justify-center">${renderComponent($$result, "Button", $$Button, {
		"variant": "primary",
		...callToAction
	})}</div>`}` })}${renderScript($$result, "/Users/mac/Documents/Projects/lifestyle/mkt/tudonofree/site/src/components/widgets/Countdown.astro?astro&type=script&index=0&lang.ts")}`;
}, "/Users/mac/Documents/Projects/lifestyle/mkt/tudonofree/site/src/components/widgets/Countdown.astro", void 0);
// src/pages/landing/pre-launch.astro
var pre_launch_exports = /* @__PURE__ */ __exportAll({
	default: () => $$PreLaunch,
	file: () => $$file,
	url: () => $$url
});
var $$PreLaunch = createComponent(($$result, $$props, $$slots) => {
	const metadata = {
		title: "Pre-Launch & Coming Soon Landing Page Example & Guide",
		description: "A complete pre-launch landing page built with AstroWind: early signup form, what is coming, launch roadmap, honest launch facts, a real teaser and FAQ, with notes on why each block earns the email. Free Astro template.",
		openGraph: { type: "website" }
	};
	const faqs = [
		{
			title: "What is a pre-launch or coming soon landing page?",
			description: "A page published before the product is available. It explains what is coming and collects email addresses from people who want to know when it does. Its success metric is signups, not sales."
		},
		{
			title: "What should I offer in exchange for the email?",
			description: "Something only early signups get: early access, a launch discount, a founder price, or simply being first in line. Say it in the form’s title, not in the fine print."
		},
		{
			title: "Do I need a countdown?",
			description: "Only if the date is real and near. A countdown to an unknown date, or one that gets reset, destroys trust. A launch window (“early next quarter”) with a roadmap is more honest and works just as well."
		},
		{
			title: "How much of the product should I show?",
			description: "Something real: a screenshot, a short clip, a prototype. A page with only adjectives asks people to trust a promise; a page with one real image asks them to trust their eyes."
		},
		{
			title: "What do I send to the people who signed up?",
			description: "A confirmation right away, then two or three short updates before launch (progress, a behind-the-scenes look, the exact date). Silence between signup and launch is where waitlists die."
		},
		{
			title: "How do I adapt this page with AstroWind?",
			description: "Every block is a widget from src/components/widgets (Hero2, Contact, Features2, Steps, Stats, Content, FAQs, CallToAction). Connect the form in src/components/ui/Form.astro to your email tool, replace the copy and dates, keep the form at the top."
		}
	];
	return renderTemplate`${renderComponent($$result, "Layout", $$LandingLayout, { "metadata": metadata }, { "default": ($$result) => renderTemplate`${renderComponent($$result, "Hero2", $$Hero2, {
		"tagline": "Pre-launch Demo",
		"title": "Pre-launch Landing Page: Build the Hype Before the Big Reveal!",
		"subtitle": "Craft a tantalizing Coming Soon or Pre-Launch Landing Page that leaves visitors eagerly awaiting your launch.",
		"actions": [{
			variant: "primary",
			text: "Call to Action",
			href: "#notify",
			icon: "tabler:square-rounded-arrow-right"
		}, {
			text: "Learn more",
			href: "#coming"
		}],
		"image": {
			src: "https://images.unsplash.com/photo-1558803116-c1b4ac867b31?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2069&q=80",
			alt: "Store with a Coming Soon sign. Pre-launch Landing Page"
		}
	})}${renderComponent($$result, "Countdown", $$Countdown, {
		"id": "launch",
		"tagline": "Launch day",
		"title": "The reveal is scheduled",
		"subtitle": "A visible date beats a vague “coming soon”: it tells visitors how long they are being asked to wait and gives the email sequence a natural rhythm.",
		"date": "2026-12-01T09:00:00Z",
		"expiredText": "It launched. From here on, this page becomes the product page."
	})}${renderComponent($$result, "Contact", $$Contact, {
		"id": "notify",
		"tagline": "Early access",
		"title": "Be first in line when it launches",
		"subtitle": "One field. You get the launch date before anyone else and the early-access price. Nothing else.",
		"inputs": [{
			type: "email",
			name: "email",
			label: "Email",
			autocomplete: "email",
			placeholder: "you@company.com"
		}],
		"disclaimer": { label: "Email me about this launch only. I can unsubscribe with one click." },
		"description": "This form is a template: connect it to your email tool or to Netlify Forms in src/components/ui/Form.astro.",
		"button": "Notify me at launch"
	})}${renderComponent($$result, "Note", $$Note, {
		"title": "Why it works:",
		"description": "On a pre-launch page the form is the product. It comes right after the hero, asks for one thing and says exactly what the signup gets. Everything below exists for the visitors who need more before they type."
	})}${renderComponent($$result, "Features2", $$Features2, {
		"id": "coming",
		"tagline": "What is coming",
		"title": "Tell them what, when and why now",
		"subtitle": "A coming-soon page has three facts to deliver. Each card below is one, and says how to state it.",
		"columns": 3,
		"items": [
			{
				title: "What: the product in one sentence",
				description: "Name the outcome, not the category. “Publish a fast site in an afternoon” beats “a modern web platform”. If you cannot say it in one line yet, the page is early.",
				icon: "tabler:rocket"
			},
			{
				title: "When: a date or an honest window",
				description: "A real date if you have one, a window if you do not. Never a countdown you might reset. The roadmap below shows how to make a window feel concrete.",
				icon: "tabler:calendar-event"
			},
			{
				title: "Why now: what early signups get",
				description: "Early access, a launch price, a say in the roadmap. The reason to sign up today rather than after launch is the whole conversion argument of this page.",
				icon: "tabler:gift"
			}
		]
	})}${renderComponent($$result, "Timeline", $$Timeline, {
		"id": "roadmap",
		"tagline": "Roadmap",
		"title": "From this page to launch day",
		"subtitle": "A dated timeline sets expectations. Each step is a promise the emails will keep.",
		"items": [
			{
				date: "Week 0",
				title: "The waitlist opens",
				description: "This page goes live with the form, the three facts above and one real teaser. Signups start counting.",
				icon: "tabler:bell-ringing",
				highlight: true
			},
			{
				date: "Weeks 2 to 6",
				title: "Progress updates",
				description: "Two or three short emails: what shipped, what changed, one behind-the-scenes image. Keep the list warm.",
				icon: "tabler:mail-fast"
			},
			{
				date: "Week 8",
				title: "Early access for the list",
				description: "Subscribers get in first, at the price promised on this page. Their feedback shapes the public release.",
				icon: "tabler:users-group"
			},
			{
				date: "Launch day",
				title: "This page becomes the product page",
				description: "Same URL, new content: the coming-soon page turns into the product details page so no link goes stale.",
				icon: "tabler:confetti"
			}
		]
	})}${renderComponent($$result, "Stats", $$Stats, {
		"id": "facts",
		"tagline": "Launch facts",
		"title": "Numbers a pre-launch page can state honestly",
		"subtitle": "Before launch you have no customers and no results. You still have facts: state these instead of inventing traction.",
		"stats": [
			{
				title: "field in the form",
				amount: "1"
			},
			{
				title: "date or window, stated once",
				amount: "1"
			},
			{
				title: "updates before launch",
				amount: "3"
			},
			{
				title: "features promised you cannot show",
				amount: "0"
			}
		]
	})}${renderComponent($$result, "Content", $$Content, {
		"id": "teaser",
		"isReversed": true,
		"tagline": "The teaser",
		"title": "Show one real thing",
		"items": [
			{
				title: "A screenshot, not a mockup",
				description: "Even an unfinished screen is proof that the product exists. Label it as a work in progress if it is."
			},
			{
				title: "The people behind it",
				description: "A name and a face turn a promise into a commitment. One sentence about why you are building this."
			},
			{
				title: "What you will not do",
				description: "No spam, no selling the list, no launch that slips silently. Saying it here is what makes the single field above enough."
			}
		],
		"image": {
			src: "https://images.unsplash.com/photo-1519389950473-47ba0277781c?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2070&q=80",
			alt: "A team working on laptops around a table, a stand-in for a real product teaser"
		},
		"callToAction": {
			text: "Join the waitlist",
			href: "#notify",
			icon: "tabler:arrow-up"
		}
	}, { "content": ($$result) => renderTemplate`${renderComponent($$result, "Fragment", Fragment, { "slot": "content" }, { "default": ($$result) => renderTemplate`${maybeRenderHead($$result)}<h3 class="text-2xl font-bold tracking-tight dark:text-white sm:text-3xl mb-2">Proof before there are customers</h3>
      Testimonials do not exist yet, so this section carries the trust: something real from the product, someone real behind
      it, and a plain statement of what the signup does and does not mean.
    ` })}` })}${renderComponent($$result, "FAQs", $$FAQs, {
		"id": "faq",
		"tagline": "FAQ",
		"title": "Questions people ask before joining a waitlist",
		"subtitle": "Short answers. The same answers feed a FAQ rich result in search, which is how a coming-soon page gets found before launch.",
		"items": faqs,
		"schema": true
	})}${renderComponent($$result, "CallToAction", $$CallToAction, {
		"id": "join",
		"title": "Build your pre-launch page",
		"subtitle": "This page is part of the free AstroWind template: Astro + Tailwind CSS, every block a reusable widget. Put the form first, replace the facts, connect your email tool.",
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
}, "/Users/mac/Documents/Projects/lifestyle/mkt/tudonofree/site/src/pages/landing/pre-launch.astro", void 0);
var $$file = "/Users/mac/Documents/Projects/lifestyle/mkt/tudonofree/site/src/pages/landing/pre-launch.astro";
var $$url = "/landing/pre-launch";
// \0virtual:astro:page:src/pages/landing/pre-launch@_@astro
var page = () => pre_launch_exports;
export { page };
