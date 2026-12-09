globalThis.process ??= {};
globalThis.process.env ??= {};
import { r as __exportAll } from "./rolldown-runtime_Dh9938uW.mjs";
import { n as canRunAfterResponse, t as after } from "./after-jtqmSF2I_BBZiaxhT.mjs";
import { t as OptionsRepository } from "./options-CMocxAku_CfE4A0Ie.mjs";
import { n as getSiteBaseUrl } from "./site-url-DqnGSXDj_BY90DqaE.mjs";
import { n as apiSuccess, t as apiError } from "./error-DrLQblU6_CK_nxkYI.mjs";
import { n as parseBody, t as isParseError } from "./parse-rAzyg9TY_BoNOWn1k.mjs";
import { T as signupRequestBody } from "./rooms-CHgqxEIb_BCTo5k1Z.mjs";
import { t as getTrustedProxyHeaders } from "./trusted-proxy-DRHsl2OV_Dca36e97.mjs";
import { t as getSiteTitle } from "./site-title-LZX29S7Z_Cj_5zeXw.mjs";
import { r as getClientNetwork, t as checkRateLimit } from "./rate-limit-DBssreeN_BP8LuDJb.mjs";
import { _ as requestSignup } from "./dist_LzGx_Ytf.mjs";
import { t as createKyselyAdapter } from "./kysely_D1_3YPq9.mjs";
// node_modules/emdash/dist/astro/routes/api/auth/signup/request.mjs
var request_exports = /* @__PURE__ */ __exportAll({
	POST: () => POST,
	prerender: () => false
});
var GENERIC_SUCCESS = {
	success: true,
	message: "If your email domain is allowed, you'll receive a verification email."
};
var POST = async ({ request, locals }) => {
	const { emdash } = locals;
	if (!emdash?.db) return apiError("NOT_CONFIGURED", "EmDash is not initialized", 500);
	if (!emdash.email?.isAvailable()) return apiError("EMAIL_NOT_CONFIGURED", "Email not configured. Self-signup is unavailable.", 503);
	try {
		const body = await parseBody(request, signupRequestBody);
		if (isParseError(body)) return body;
		const client = getClientNetwork(request, getTrustedProxyHeaders(emdash.config));
		if (!(await checkRateLimit(emdash.db, client, "signup/request", 3, 300)).allowed) return apiSuccess(GENERIC_SUCCESS);
		const adapter = createKyselyAdapter(emdash.db);
		const siteName = await getSiteTitle(new OptionsRepository(emdash.db)) || "EmDash";
		const baseUrl = await getSiteBaseUrl(emdash.db, request, emdash.config);
		const deferred = await canRunAfterResponse();
		const config = {
			baseUrl,
			siteName,
			email: (message) => emdash.email.send(message, "system"),
			delayWhenUnsent: !deferred
		};
		const email = body.email.toLowerCase().trim();
		if (deferred) after(async () => {
			try {
				await new Promise((resolve) => setTimeout(resolve, 0));
				await requestSignup(config, adapter, email);
			} catch (error) {
				console.error("Signup request error:", error);
			}
		});
		else await requestSignup(config, adapter, email);
		return apiSuccess(GENERIC_SUCCESS);
	} catch (error) {
		console.error("Signup request error:", error);
		return apiSuccess(GENERIC_SUCCESS);
	}
};
// \0virtual:astro:page:node_modules/emdash/dist/astro/routes/api/auth/signup/request@_@mjs
var page = () => request_exports;
export { page };
