globalThis.process ??= {};
globalThis.process.env ??= {};
import { i as unwrapResult, t as apiError } from "./error-DrLQblU6_CK_nxkYI.mjs";
import { l as requirePerm } from "./authorize-OZDOQtAt_DKynkyez.mjs";
import { n as requireScope } from "./scopes-GV8b4uLC_Bq-_Xoaj.mjs";
import { c as handleExportFile } from "./transfer-30c8mKBT_7xEwxep3.mjs";
import { n as exportFileResponse } from "./transfer-download-2KIy2z8a_B0Q-JPxj.mjs";
// node_modules/emdash/dist/astro/routes/api/admin/transfer/exports/_id_/files/_...path_.mjs
var prerender = false;
var GET = async ({ params, locals }) => {
	const { emdash, user } = locals;
	if (!emdash?.db) return apiError("NOT_CONFIGURED", "EmDash is not initialized", 500);
	const denied = requirePerm(user, "transfer:export");
	if (denied) return denied;
	const scopeDenied = requireScope(locals, "transfer:export");
	if (scopeDenied) return scopeDenied;
	if (!emdash.storage) return apiError("STORAGE_NOT_CONFIGURED", "No storage backend is configured", 503);
	const result = await handleExportFile(emdash.db, emdash.storage, params.id ?? "", params.path ?? "");
	return result.success ? exportFileResponse(result.data) : unwrapResult(result);
};
export { GET, prerender };
