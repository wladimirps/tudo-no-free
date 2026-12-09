globalThis.process ??= {};
globalThis.process.env ??= {};
import { r as __exportAll } from "./rolldown-runtime_Dh9938uW.mjs";
import { M as string, T as object, m as boolean } from "./schemas_DgbRFmg0.mjs";
import { t as PluginStateRepository } from "./state-Bhsi0y_y_CTKy2myO.mjs";
import { i as unwrapResult, t as apiError } from "./error-DrLQblU6_CK_nxkYI.mjs";
import { i as checkSiteWriteFence } from "./fence-B1mjUreT_N6zC7h60.mjs";
import { g as rollbackPluginUpdate, u as handleMarketplaceUpdate } from "./marketplace-BW8hIKFj_CWXO4A1R.mjs";
import { r as parseOptionalBody, t as isParseError } from "./parse-rAzyg9TY_BoNOWn1k.mjs";
import { i as pluginPublicRouteAcknowledgementSchema } from "./routes-BPfEOKZ6_BRalrQZ_.mjs";
import { l as requirePerm } from "./authorize-OZDOQtAt_DKynkyez.mjs";
import { n as finalizePluginUpdate } from "./install-finalization-DJj8zwSq_uIZxwNJj.mjs";
// node_modules/emdash/dist/astro/routes/api/admin/plugins/_id_/update.mjs
var update_exports = /* @__PURE__ */ __exportAll({
	POST: () => POST,
	prerender: () => false
});
var updateBodySchema = object({
	version: string().min(1).optional(),
	confirmCapabilityChanges: boolean().optional(),
	acknowledgedPublicRoutes: pluginPublicRouteAcknowledgementSchema.optional(),
	confirmMcpTools: boolean().optional()
});
var POST = async ({ params, request, locals }) => {
	const { emdash, user } = locals;
	const { id } = params;
	if (!emdash?.db) return apiError("NOT_CONFIGURED", "EmDash is not initialized", 500);
	const denied = requirePerm(user, "plugins:manage");
	if (denied) return denied;
	const writeFence = await checkSiteWriteFence(emdash.db);
	if (writeFence) return writeFence;
	if (!id) return apiError("INVALID_REQUEST", "Plugin ID required", 400);
	const body = await parseOptionalBody(request, updateBodySchema, {});
	if (isParseError(body)) return body;
	const previousState = await new PluginStateRepository(emdash.db).get(id);
	const result = await handleMarketplaceUpdate(emdash.db, emdash.storage, emdash.getSandboxRunner(), emdash.config.marketplace, id, {
		version: body.version,
		confirmCapabilityChanges: body.confirmCapabilityChanges,
		acknowledgedPublicRoutes: body.acknowledgedPublicRoutes,
		confirmMcpTools: body.confirmMcpTools,
		sandboxBypassed: emdash.isSandboxBypassed()
	});
	if (!result.success) return unwrapResult(result);
	if (!previousState) return apiError("UPDATE_FAILED", "Failed to update plugin", 500);
	await finalizePluginUpdate({
		pluginId: id,
		syncRuntime: () => emdash.syncMarketplacePlugins(),
		runLifecycle: () => previousState.status === "active" ? emdash.runPluginActivateLifecycle(id) : Promise.resolve(),
		rollback: () => rollbackPluginUpdate(emdash.db, emdash.storage, previousState, result.data.newVersion, "marketplace"),
		runRollbackLifecycle: () => previousState.status === "active" ? emdash.runPluginActivateLifecycle(id) : Promise.resolve()
	});
	return unwrapResult(result);
};
// \0virtual:astro:page:node_modules/emdash/dist/astro/routes/api/admin/plugins/_id_/update@_@mjs
var page = () => update_exports;
export { page };
