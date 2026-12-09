globalThis.process ??= {};
globalThis.process.env ??= {};
import { r as __exportAll } from "./rolldown-runtime_Dh9938uW.mjs";
import { d as renderComponent, y as renderTemplate } from "./jsx-runtime_CgUKJyEc.mjs";
import { t as createComponent } from "./astro-component_ChN2wwIh.mjs";
import "./compiler_qXSUE430.mjs";
import { t as $$PageLayout } from "./PageLayout_BeSfRDkq.mjs";
import { t as $$HeroText } from "./HeroText_D7AN068Y.mjs";
import { t as $$Contact$1 } from "./Contact_T-QoeCbB.mjs";
import { t as $$Features2 } from "./Features2_b0V2QiuF.mjs";
// src/pages/contact.astro
var contact_exports = /* @__PURE__ */ __exportAll({
	default: () => $$Contact,
	file: () => $$file,
	url: () => $$url
});
var $$Contact = createComponent(($$result, $$props, $$slots) => {
	return renderTemplate`${renderComponent($$result, "Layout", $$PageLayout, { "metadata": {
		title: "Contact",
		description: "Contact page demo built with AstroWind: a form, contact details and support links in one accessible layout."
	} }, { "default": ($$result) => renderTemplate`${renderComponent($$result, "HeroText", $$HeroText, {
		"tagline": "Contact",
		"title": "Let's Connect!"
	})}${renderComponent($$result, "ContactUs", $$Contact$1, {
		"id": "form",
		"title": "Drop us a message today!",
		"subtitle": "For quicker answers, explore our FAQs section. You may find the solution you're looking  for right there! If not, our support team is delighted to help you.",
		"inputs": [{
			type: "text",
			name: "name",
			label: "Name"
		}, {
			type: "email",
			name: "email",
			label: "Email"
		}],
		"textarea": { label: "Message" },
		"disclaimer": { label: "By submitting this contact form, you acknowledge and agree to the collection of your personal information." },
		"description": "Our support team typically responds within 24 business hours."
	})}${renderComponent($$result, "Features2", $$Features2, {
		"title": "We are here to help!",
		"items": [
			{
				title: "General support",
				description: `Chat with us for inquiries related to account management, website navigation, payment issues, accessing purchased templates or general questions about the website's functionality.`
			},
			{
				title: "Contact sales",
				description: "Chat with us for questions about purchases, customization options, licensing for commercial use, inquiries about specific template, etc."
			},
			{
				title: "Technical support",
				description: "Chat with us when facing issues like template installation, problems editing difficulties, compatibility issues with software or download errors, or other technical challenges related to using the templates."
			},
			{
				title: "Phone",
				description: "+1 (234) 567-890",
				icon: "tabler:headset"
			},
			{
				title: "Email",
				description: "contact@support.com",
				icon: "tabler:mail"
			},
			{
				title: "Location",
				description: "1234 Lorem Ipsum St, 12345, Miami, EEUU",
				icon: "tabler:map-pin"
			}
		]
	})}` })}`;
}, "/Users/mac/Documents/Projects/lifestyle/mkt/tudonofree/site/src/pages/contact.astro", void 0);
var $$file = "/Users/mac/Documents/Projects/lifestyle/mkt/tudonofree/site/src/pages/contact.astro";
var $$url = "/contact";
// \0virtual:astro:page:src/pages/contact@_@astro
var page = () => contact_exports;
export { page };
