globalThis.process ??= {};
globalThis.process.env ??= {};
import { r as __exportAll } from "./rolldown-runtime_Dh9938uW.mjs";
import { i as unwrapResult, t as apiError } from "./error-DrLQblU6_CK_nxkYI.mjs";
import { l as requirePerm } from "./authorize-OZDOQtAt_DKynkyez.mjs";
import { s as handleBylineFieldUsage } from "./byline-fields-Dss-3EEy_f30sZtYA.mjs";
// node_modules/emdash/dist/astro/routes/api/admin/byline-fields/_slug_/usage.mjs
var usage_exports = /* @__PURE__ */ __exportAll({
	GET: () => GET,
	prerender: () => false
});
var GET = async ({ params, locals }) => {
	const { emdash, user } = locals;
	const denied = requirePerm(user, "schema:read");
	if (denied) return denied;
	if (!emdash?.db) return apiError("NOT_CONFIGURED", "EmDash is not initialized", 500);
	const slug = params.slug;
	if (!slug) return apiError("MISSING_PARAM", "Field slug is required", 400);
	return unwrapResult(await handleBylineFieldUsage(emdash.db, slug));
};
// \0virtual:astro:page:node_modules/emdash/dist/astro/routes/api/admin/byline-fields/_slug_/usage@_@mjs
var page = () => usage_exports;
export { page };
