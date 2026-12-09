globalThis.process ??= {};
globalThis.process.env ??= {};
import { r as __exportAll } from "./rolldown-runtime_Dh9938uW.mjs";
import { M as string, T as object } from "./schemas_DgbRFmg0.mjs";
import { i as unwrapResult, r as handleError, t as apiError } from "./error-DrLQblU6_CK_nxkYI.mjs";
import { n as parseBody, t as isParseError } from "./parse-rAzyg9TY_BoNOWn1k.mjs";
import { o as handleTokenRevoke } from "./device-flow-xC9DruJv_Dqdq7GPv.mjs";
// node_modules/emdash/dist/astro/routes/api/oauth/token/revoke.mjs
var revoke_exports = /* @__PURE__ */ __exportAll({
	POST: () => POST,
	prerender: () => false
});
var revokeSchema = object({ token: string().min(1) });
var POST = async ({ request, locals }) => {
	const { emdash } = locals;
	if (!emdash?.db) return apiError("NOT_CONFIGURED", "EmDash is not initialized", 500);
	try {
		const body = await parseBody(request, revokeSchema);
		if (isParseError(body)) return body;
		return unwrapResult(await handleTokenRevoke(emdash.db, body));
	} catch (error) {
		return handleError(error, "Failed to revoke token", "TOKEN_REVOKE_ERROR");
	}
};
// \0virtual:astro:page:node_modules/emdash/dist/astro/routes/api/oauth/token/revoke@_@mjs
var page = () => revoke_exports;
export { page };
