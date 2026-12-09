globalThis.process ??= {};
globalThis.process.env ??= {};
import { r as __exportAll } from "./rolldown-runtime_Dh9938uW.mjs";
import { t as after } from "./after-jtqmSF2I_BBZiaxhT.mjs";
import { t as OptionsRepository } from "./options-CMocxAku_CfE4A0Ie.mjs";
import { i as getPublicOrigin } from "./public-url-CwhQr_z1_CSLt4DkL.mjs";
import { n as apiSuccess, r as handleError, t as apiError } from "./error-DrLQblU6_CK_nxkYI.mjs";
import { r as parseOptionalBody, t as isParseError } from "./parse-rAzyg9TY_BoNOWn1k.mjs";
import { f as passkeyOptionsBody } from "./rooms-CHgqxEIb_BCTo5k1Z.mjs";
import { t as getTrustedProxyHeaders } from "./trusted-proxy-DRHsl2OV_Dca36e97.mjs";
import { t as getSiteTitle } from "./site-title-LZX29S7Z_Cj_5zeXw.mjs";
import { n as createChallengeStore, t as cleanupExpiredChallenges } from "./challenge-store-B4qputJv_BT8DtFfF.mjs";
import { i as rateLimitResponse, r as getClientNetwork, t as checkRateLimit } from "./rate-limit-DBssreeN_BP8LuDJb.mjs";
import { t as getPasskeyConfig } from "./passkey-config-D10ec3Tn_CWj6470g.mjs";
import { s as generateAuthenticationOptions } from "./passkey_DWL84CGs.mjs";
// node_modules/emdash/dist/astro/routes/api/auth/passkey/options.mjs
var options_exports = /* @__PURE__ */ __exportAll({
	POST: () => POST,
	prerender: () => false
});
var POST = async ({ request, locals }) => {
	const { emdash } = locals;
	if (!emdash?.db) return apiError("NOT_CONFIGURED", "EmDash is not initialized", 500);
	try {
		after(async () => {
			try {
				await cleanupExpiredChallenges(emdash.db);
			} catch (error) {
				console.error("[passkey] failed to delete expired challenges:", error);
			}
		});
		const body = await parseOptionalBody(request, passkeyOptionsBody, {});
		if (isParseError(body)) return body;
		const client = getClientNetwork(request, getTrustedProxyHeaders(emdash.config));
		if (!(await checkRateLimit(emdash.db, client, "passkey/options", 10, 60)).allowed) return rateLimitResponse(60);
		const url = new URL(request.url);
		return apiSuccess({
			success: true,
			options: await generateAuthenticationOptions(getPasskeyConfig(url, await getSiteTitle(new OptionsRepository(emdash.db)), getPublicOrigin(url, emdash?.config)), [], createChallengeStore(emdash.db))
		});
	} catch (error) {
		return handleError(error, "Failed to generate passkey options", "PASSKEY_OPTIONS_ERROR");
	}
};
// \0virtual:astro:page:node_modules/emdash/dist/astro/routes/api/auth/passkey/options@_@mjs
var page = () => options_exports;
export { page };
