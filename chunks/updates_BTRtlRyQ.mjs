globalThis.process ??= {};
globalThis.process.env ??= {};
import { r as __exportAll } from "./rolldown-runtime_Dh9938uW.mjs";
import { r as getRegistryConfigInput } from "./config-PXnTuooM_BhO4sz3z.mjs";
import { n as apiSuccess, t as apiError } from "./error-DrLQblU6_CK_nxkYI.mjs";
import { d as handleMarketplaceUpdateCheck } from "./marketplace-BW8hIKFj_CWXO4A1R.mjs";
import { i as handleRegistryUpdateCheck } from "./registry-DKqOjZjT_DX1FmVsH.mjs";
import { l as requirePerm } from "./authorize-OZDOQtAt_DKynkyez.mjs";
// node_modules/emdash/dist/astro/routes/api/admin/plugins/updates.mjs
var updates_exports = /* @__PURE__ */ __exportAll({
	GET: () => GET,
	prerender: () => false
});
var GET = async ({ locals }) => {
	const { emdash, user } = locals;
	if (!emdash?.db) return apiError("NOT_CONFIGURED", "EmDash is not initialized", 500);
	const denied = requirePerm(user, "plugins:read");
	if (denied) return denied;
	const [marketplace, registry] = await Promise.all([handleMarketplaceUpdateCheck(emdash.db, emdash.config.marketplace).catch((err) => {
		console.warn("[plugins/updates] marketplace check threw:", err);
		return null;
	}), handleRegistryUpdateCheck(emdash.db, getRegistryConfigInput(emdash.config.registry)).catch((err) => {
		console.warn("[plugins/updates] registry check threw:", err);
		return null;
	})]);
	if (marketplace && !marketplace.success) console.warn(`[plugins/updates] marketplace check failed: ${marketplace.error.code} ${marketplace.error.message}`);
	if (registry && !registry.success) console.warn(`[plugins/updates] registry check failed: ${registry.error.code} ${registry.error.message}`);
	const items = [];
	if (marketplace?.success) items.push(...marketplace.data.items);
	if (registry?.success) items.push(...registry.data.items);
	return apiSuccess({ items });
};
// \0virtual:astro:page:node_modules/emdash/dist/astro/routes/api/admin/plugins/updates@_@mjs
var page = () => updates_exports;
export { page };
