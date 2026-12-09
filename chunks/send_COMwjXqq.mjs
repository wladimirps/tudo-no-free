globalThis.process ??= {};
globalThis.process.env ??= {};
import { r as __exportAll } from "./rolldown-runtime_Dh9938uW.mjs";
import { n as canRunAfterResponse, t as after } from "./after-jtqmSF2I_BBZiaxhT.mjs";
import { t as OptionsRepository } from "./options-CMocxAku_CfE4A0Ie.mjs";
import { n as getSiteBaseUrl } from "./site-url-DqnGSXDj_BY90DqaE.mjs";
import { n as apiSuccess, t as apiError } from "./error-DrLQblU6_CK_nxkYI.mjs";
import { n as parseBody, t as isParseError } from "./parse-rAzyg9TY_BoNOWn1k.mjs";
import { u as magicLinkSendBody } from "./rooms-CHgqxEIb_BCTo5k1Z.mjs";
import { t as getTrustedProxyHeaders } from "./trusted-proxy-DRHsl2OV_Dca36e97.mjs";
import { n as resolveSiteTitle } from "./site-title-LZX29S7Z_Cj_5zeXw.mjs";
import { r as getClientNetwork, t as checkRateLimit } from "./rate-limit-DBssreeN_BP8LuDJb.mjs";
import { t as resolveEmailLocale } from "./email-locale-IGZb9i78_DiHVRjA_.mjs";
import { v as sendMagicLink } from "./dist_LzGx_Ytf.mjs";
import { t as createKyselyAdapter } from "./kysely_D1_3YPq9.mjs";
import { r as getMagicLinkEmailStrings } from "./emails_87-aNmw2.mjs";
// node_modules/emdash/dist/astro/routes/api/auth/magic-link/send.mjs
var send_exports = /* @__PURE__ */ __exportAll({
	POST: () => POST,
	prerender: () => false
});
var POST = async ({ request, locals }) => {
	const { emdash } = locals;
	if (!emdash?.db) return apiError("NOT_CONFIGURED", "EmDash is not initialized", 500);
	try {
		const body = await parseBody(request, magicLinkSendBody);
		if (isParseError(body)) return body;
		const client = getClientNetwork(request, getTrustedProxyHeaders(emdash.config));
		if (!(await checkRateLimit(emdash.db, client, "magic-link/send", 3, 300)).allowed) return apiSuccess({
			success: true,
			message: "If an account exists for this email, a magic link has been sent."
		});
		if (!emdash.email?.isAvailable()) return apiError("EMAIL_NOT_CONFIGURED", "Email is not configured. Magic link authentication requires an email provider.", 503);
		const options = new OptionsRepository(emdash.db);
		const baseUrl = await getSiteBaseUrl(emdash.db, request, emdash.config);
		const siteOptions = await options.getMany([
			"site:title",
			"emdash:site_title",
			"emdash:locale"
		]);
		const siteName = resolveSiteTitle(siteOptions.get("site:title"), siteOptions.get("emdash:site_title")) ?? "EmDash";
		const emailLocale = resolveEmailLocale(siteOptions.get("emdash:locale"), request);
		const deferred = await canRunAfterResponse();
		const config = {
			baseUrl,
			siteName,
			email: (message) => emdash.email.send(message, "system"),
			emailStrings: await getMagicLinkEmailStrings(emailLocale, siteName),
			emailLocale,
			delayWhenUnsent: !deferred
		};
		const adapter = createKyselyAdapter(emdash.db);
		const email = body.email.toLowerCase();
		if (deferred) after(async () => {
			try {
				await new Promise((resolve) => setTimeout(resolve, 0));
				await sendMagicLink(config, adapter, email);
			} catch (error) {
				console.error("Magic link send error:", error);
			}
		});
		else await sendMagicLink(config, adapter, email);
		return apiSuccess({
			success: true,
			message: "If an account exists for this email, a magic link has been sent."
		});
	} catch (error) {
		console.error("Magic link send error:", error);
		return apiSuccess({
			success: true,
			message: "If an account exists for this email, a magic link has been sent."
		});
	}
};
// \0virtual:astro:page:node_modules/emdash/dist/astro/routes/api/auth/magic-link/send@_@mjs
var page = () => send_exports;
export { page };
