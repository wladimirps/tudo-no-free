globalThis.process ??= {};
globalThis.process.env ??= {};
import { r as __exportAll } from "./rolldown-runtime_Dh9938uW.mjs";
import { F as unknown, M as string, T as object } from "./schemas_DgbRFmg0.mjs";
import { r as getRegistryConfigInput } from "./config-PXnTuooM_BhO4sz3z.mjs";
import { n as VERSION } from "./version-BnqPIiVk_BQtsCbeN.mjs";
import { i as unwrapResult, r as handleError, t as apiError } from "./error-DrLQblU6_CK_nxkYI.mjs";
import { i as checkSiteWriteFence } from "./fence-B1mjUreT_N6zC7h60.mjs";
import { a as hostEnvFromVersions, n as handleRegistryUninstall, t as handleRegistryInstall } from "./registry-DKqOjZjT_DX1FmVsH.mjs";
import { n as parseBody, t as isParseError } from "./parse-rAzyg9TY_BoNOWn1k.mjs";
import { l as requirePerm } from "./authorize-OZDOQtAt_DKynkyez.mjs";
import { t as finalizePluginInstall } from "./install-finalization-DJj8zwSq_uIZxwNJj.mjs";
// node_modules/emdash/dist/astro/routes/api/admin/plugins/registry/install.mjs
var install_exports = /* @__PURE__ */ __exportAll({
	POST: () => POST,
	prerender: () => false
});
var installBodySchema = object({
	did: string().min(1).max(2048).regex(/^did:[a-z]+:/, "Invalid DID"),
	slug: string().min(1).max(64).regex(/^[a-zA-Z][a-zA-Z0-9_-]*$/, "Invalid slug"),
	version: string().min(1).max(64).optional(),
	acknowledgedDeclaredAccess: unknown().optional(),
	acknowledgedMcpTools: unknown().optional(),
	acknowledgedPublicRoutes: unknown().optional(),
	acknowledgedProfileCid: string().min(1).max(256).optional(),
	acknowledgedReleaseCid: string().min(1).max(256).optional()
});
var POST = async ({ request, locals }) => {
	try {
		const { emdash, user } = locals;
		if (!emdash?.db) return apiError("NOT_CONFIGURED", "EmDash is not initialized", 500);
		const denied = requirePerm(user, "plugins:manage");
		if (denied) return denied;
		const writeFence = await checkSiteWriteFence(emdash.db);
		if (writeFence) return writeFence;
		const body = await parseBody(request, installBodySchema);
		if (isParseError(body)) return body;
		const reservedPluginIds = /* @__PURE__ */ new Set([...emdash.configuredPlugins.map((p) => p.id), ...(emdash.config.sandboxed ?? []).map((p) => p.id)]);
		const result = await handleRegistryInstall(emdash.db, emdash.storage, emdash.getSandboxRunner(), getRegistryConfigInput(emdash.config.registry), {
			did: body.did,
			slug: body.slug,
			version: body.version,
			acknowledgedDeclaredAccess: body.acknowledgedDeclaredAccess,
			acknowledgedMcpTools: body.acknowledgedMcpTools,
			acknowledgedPublicRoutes: body.acknowledgedPublicRoutes,
			acknowledgedProfileCid: body.acknowledgedProfileCid,
			acknowledgedReleaseCid: body.acknowledgedReleaseCid
		}, {
			configuredPluginIds: reservedPluginIds,
			hostEnv: hostEnvFromVersions(VERSION, emdash.config.astroVersion)
		});
		if (!result.success) return unwrapResult(result);
		await finalizePluginInstall({
			pluginId: result.data.pluginId,
			syncRuntime: () => emdash.syncRegistryPlugins(),
			runLifecycle: () => emdash.runPluginInstallLifecycle(result.data.pluginId),
			rollback: () => handleRegistryUninstall(emdash.db, emdash.storage, result.data.pluginId, { rollbackInstall: true })
		});
		return unwrapResult(result, 201);
	} catch (error) {
		console.error("[registry-install] Unhandled error:", error);
		return handleError(error, "Failed to install plugin from registry", "INSTALL_FAILED");
	}
};
// \0virtual:astro:page:node_modules/emdash/dist/astro/routes/api/admin/plugins/registry/install@_@mjs
var page = () => install_exports;
export { page };
