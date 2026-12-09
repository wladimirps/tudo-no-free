globalThis.process ??= {};
globalThis.process.env ??= {};
import { r as __exportAll } from "./rolldown-runtime_Dh9938uW.mjs";
import { M as string, T as object, m as boolean } from "./schemas_DgbRFmg0.mjs";
import { i as unwrapResult, r as handleError, t as apiError } from "./error-DrLQblU6_CK_nxkYI.mjs";
import { i as checkSiteWriteFence } from "./fence-B1mjUreT_N6zC7h60.mjs";
import { l as handleMarketplaceUninstall, s as handleMarketplaceInstall } from "./marketplace-BW8hIKFj_CWXO4A1R.mjs";
import { r as parseOptionalBody, t as isParseError } from "./parse-rAzyg9TY_BoNOWn1k.mjs";
import { i as pluginPublicRouteAcknowledgementSchema } from "./routes-BPfEOKZ6_BRalrQZ_.mjs";
import { l as requirePerm } from "./authorize-OZDOQtAt_DKynkyez.mjs";
import { t as finalizePluginInstall } from "./install-finalization-DJj8zwSq_uIZxwNJj.mjs";
// node_modules/emdash/dist/astro/routes/api/admin/plugins/marketplace/_id_/install.mjs
var install_exports = /* @__PURE__ */ __exportAll({
	POST: () => POST,
	prerender: () => false
});
var installBodySchema = object({
	version: string().min(1).optional(),
	confirmMcpTools: boolean().optional(),
	acknowledgedPublicRoutes: pluginPublicRouteAcknowledgementSchema.optional()
});
var POST = async ({ params, request, locals }) => {
	try {
		const { emdash, user } = locals;
		const { id } = params;
		if (!emdash?.db) return apiError("NOT_CONFIGURED", "EmDash is not initialized", 500);
		const denied = requirePerm(user, "plugins:manage");
		if (denied) return denied;
		const writeFence = await checkSiteWriteFence(emdash.db);
		if (writeFence) return writeFence;
		if (!id) return apiError("INVALID_REQUEST", "Plugin ID required", 400);
		const body = await parseOptionalBody(request, installBodySchema, {});
		if (isParseError(body)) return body;
		const configuredPluginIds = /* @__PURE__ */ new Set([...emdash.configuredPlugins.map((p) => p.id), ...emdash.sandboxedPluginEntries.map((p) => p.id)]);
		const siteOrigin = new URL(request.url).origin;
		const result = await handleMarketplaceInstall(emdash.db, emdash.storage, emdash.getSandboxRunner(), emdash.config.marketplace, id, {
			version: body.version,
			configuredPluginIds,
			siteOrigin,
			sandboxBypassed: emdash.isSandboxBypassed(),
			confirmMcpTools: body.confirmMcpTools,
			acknowledgedPublicRoutes: body.acknowledgedPublicRoutes
		});
		if (!result.success) return unwrapResult(result);
		await finalizePluginInstall({
			pluginId: id,
			syncRuntime: () => emdash.syncMarketplacePlugins(),
			runLifecycle: () => emdash.runPluginInstallLifecycle(id),
			rollback: () => handleMarketplaceUninstall(emdash.db, emdash.storage, id, { rollbackInstall: true })
		});
		return unwrapResult(result, 201);
	} catch (error) {
		console.error("[marketplace-install] Unhandled error:", error);
		return handleError(error, "Failed to install plugin from marketplace", "INSTALL_FAILED");
	}
};
// \0virtual:astro:page:node_modules/emdash/dist/astro/routes/api/admin/plugins/marketplace/_id_/install@_@mjs
var page = () => install_exports;
export { page };
