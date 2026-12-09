globalThis.process ??= {};
globalThis.process.env ??= {};
import { r as __exportAll } from "./rolldown-runtime_Dh9938uW.mjs";
import { n as handleMediaUsageProgress, r as handleMediaUsageProgressAdvance } from "./media-usage-D-vzremS_6CX9J7pB.mjs";
import { i as unwrapResult, t as apiError } from "./error-DrLQblU6_CK_nxkYI.mjs";
import { l as requirePerm } from "./authorize-OZDOQtAt_DKynkyez.mjs";
import { n as requireScope } from "./scopes-GV8b4uLC_Bq-_Xoaj.mjs";
// node_modules/emdash/dist/astro/routes/api/admin/media-usage/progress.mjs
var progress_exports = /* @__PURE__ */ __exportAll({
	GET: () => GET,
	POST: () => POST,
	prerender: () => false
});
var GET = async ({ locals }) => {
	const { emdash, user } = locals;
	if (!emdash?.db) return apiError("NOT_CONFIGURED", "EmDash is not initialized", 500);
	const denied = requirePerm(user, "schema:manage");
	if (denied) return denied;
	const scopeDenied = requireScope(locals, "admin");
	if (scopeDenied) return scopeDenied;
	return unwrapResult(await handleMediaUsageProgress(emdash.db));
};
var POST = async ({ locals }) => {
	const { emdash, user } = locals;
	if (!emdash?.db) return apiError("NOT_CONFIGURED", "EmDash is not initialized", 500);
	const denied = requirePerm(user, "schema:manage");
	if (denied) return denied;
	const scopeDenied = requireScope(locals, "admin");
	if (scopeDenied) return scopeDenied;
	return unwrapResult(await handleMediaUsageProgressAdvance(emdash.db));
};
// \0virtual:astro:page:node_modules/emdash/dist/astro/routes/api/admin/media-usage/progress@_@mjs
var page = () => progress_exports;
export { page };
