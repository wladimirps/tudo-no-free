globalThis.process ??= {};
globalThis.process.env ??= {};
import { r as __exportAll } from "./rolldown-runtime_Dh9938uW.mjs";
import { M as string, T as object } from "./schemas_DgbRFmg0.mjs";
import { n as siteSettingsTag } from "./chrome-tags-CjDLUAyO_D6xgcpOp.mjs";
import { n as getConfiguredOrigin } from "./public-url-CwhQr_z1_CSLt4DkL.mjs";
import { t as getChosenSiteOrigin } from "./site-url-DqnGSXDj_BY90DqaE.mjs";
import { i as unwrapResult, n as apiSuccess, r as handleError, t as apiError } from "./error-DrLQblU6_CK_nxkYI.mjs";
import { n as parseBody, t as isParseError } from "./parse-rAzyg9TY_BoNOWn1k.mjs";
import { l as requirePerm } from "./authorize-OZDOQtAt_DKynkyez.mjs";
import { t as invalidateRouteCache } from "./route-cache-CsAxY21G_B0PexSTa.mjs";
import { n as handleSiteDomainChange } from "./site-domain-BnKu7Iig_B6v5ISsS.mjs";
// node_modules/emdash/dist/astro/routes/api/settings/domain.mjs
var domain_exports = /* @__PURE__ */ __exportAll({
	GET: () => GET,
	POST: () => POST,
	prerender: () => false
});
var siteDomainBody = object({ domain: string().min(1).max(253) });
var GET = async ({ locals }) => {
	const { emdash, user } = locals;
	if (!emdash?.db) return apiError("NOT_CONFIGURED", "EmDash is not initialized", 500);
	const denied = requirePerm(user, "settings:read");
	if (denied) return denied;
	try {
		const siteOrigin = await getChosenSiteOrigin(emdash.db, emdash.config) ?? null;
		return apiSuccess({
			configuredUrl: getConfiguredOrigin(emdash.config) ?? null,
			siteOrigin
		});
	} catch (error) {
		return handleError(error, "Failed to read the site domain", "SITE_DOMAIN_ERROR");
	}
};
var POST = async ({ request, locals, cache }) => {
	const { emdash, user } = locals;
	if (!emdash?.db) return apiError("NOT_CONFIGURED", "EmDash is not initialized", 500);
	const denied = requirePerm(user, "settings:manage");
	if (denied) return denied;
	try {
		const body = await parseBody(request, siteDomainBody);
		if (isParseError(body)) return body;
		const result = await handleSiteDomainChange(emdash.db, body.domain);
		if (result.success) await invalidateRouteCache(cache, [siteSettingsTag()]);
		return unwrapResult(result);
	} catch (error) {
		return handleError(error, "Failed to change the site domain", "SITE_DOMAIN_ERROR");
	}
};
// \0virtual:astro:page:node_modules/emdash/dist/astro/routes/api/settings/domain@_@mjs
var page = () => domain_exports;
export { page };
