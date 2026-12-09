globalThis.process ??= {};
globalThis.process.env ??= {};
import { r as __exportAll } from "./rolldown-runtime_Dh9938uW.mjs";
import { M as string, T as object } from "./schemas_DgbRFmg0.mjs";
import { i as getPublicOrigin } from "./public-url-CwhQr_z1_CSLt4DkL.mjs";
import { i as unwrapResult, r as handleError, t as apiError } from "./error-DrLQblU6_CK_nxkYI.mjs";
import { n as parseBody, t as isParseError } from "./parse-rAzyg9TY_BoNOWn1k.mjs";
import { t as getTrustedProxyHeaders } from "./trusted-proxy-DRHsl2OV_Dca36e97.mjs";
import { i as rateLimitResponse, r as getClientNetwork, t as checkRateLimit } from "./rate-limit-DBssreeN_BP8LuDJb.mjs";
import { r as handleDeviceCodeRequest } from "./device-flow-xC9DruJv_Dqdq7GPv.mjs";
// node_modules/emdash/dist/astro/routes/api/oauth/device/code.mjs
var code_exports = /* @__PURE__ */ __exportAll({
	POST: () => POST,
	prerender: () => false
});
var deviceCodeSchema = object({
	client_id: string().optional(),
	scope: string().optional()
});
var POST = async ({ request, locals, url }) => {
	const { emdash } = locals;
	if (!emdash?.db) return apiError("NOT_CONFIGURED", "EmDash is not initialized", 500);
	try {
		const body = await parseBody(request, deviceCodeSchema);
		if (isParseError(body)) return body;
		const client = getClientNetwork(request, getTrustedProxyHeaders(emdash.config));
		if (!(await checkRateLimit(emdash.db, client, "device/code", 10, 60)).allowed) return rateLimitResponse(60);
		const verificationUri = new URL("/_emdash/admin/device", getPublicOrigin(url, emdash?.config)).toString();
		return unwrapResult(await handleDeviceCodeRequest(emdash.db, body, verificationUri));
	} catch (error) {
		return handleError(error, "Failed to create device code", "DEVICE_CODE_ERROR");
	}
};
// \0virtual:astro:page:node_modules/emdash/dist/astro/routes/api/oauth/device/code@_@mjs
var page = () => code_exports;
export { page };
