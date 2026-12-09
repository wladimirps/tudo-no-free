globalThis.process ??= {};
globalThis.process.env ??= {};
import { r as __exportAll } from "./rolldown-runtime_Dh9938uW.mjs";
import { i as unwrapResult, t as apiError } from "./error-DrLQblU6_CK_nxkYI.mjs";
import { o as handleMarketplaceGetPlugin } from "./marketplace-BW8hIKFj_CWXO4A1R.mjs";
import { l as requirePerm } from "./authorize-OZDOQtAt_DKynkyez.mjs";
// node_modules/emdash/dist/astro/routes/api/admin/plugins/marketplace/_id_/index.mjs
var _id__exports = /* @__PURE__ */ __exportAll({
	GET: () => GET,
	prerender: () => false
});
var GET = async ({ params, locals }) => {
	const { emdash, user } = locals;
	const { id } = params;
	if (!emdash?.db) return apiError("NOT_CONFIGURED", "EmDash is not initialized", 500);
	const denied = requirePerm(user, "plugins:read");
	if (denied) return denied;
	if (!id) return apiError("INVALID_REQUEST", "Plugin ID required", 400);
	return unwrapResult(await handleMarketplaceGetPlugin(emdash.config.marketplace, id));
};
// \0virtual:astro:page:node_modules/emdash/dist/astro/routes/api/admin/plugins/marketplace/_id_/index@_@mjs
var page = () => _id__exports;
export { page };
