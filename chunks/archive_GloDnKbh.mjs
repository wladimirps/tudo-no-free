globalThis.process ??= {};
globalThis.process.env ??= {};
import { i as unwrapResult, t as apiError } from "./error-DrLQblU6_CK_nxkYI.mjs";
import { l as requirePerm } from "./authorize-OZDOQtAt_DKynkyez.mjs";
import { n as requireScope } from "./scopes-GV8b4uLC_Bq-_Xoaj.mjs";
import { o as handleExportArchive } from "./transfer-30c8mKBT_7xEwxep3.mjs";
import { t as exportArchiveResponse } from "./transfer-download-2KIy2z8a_B0Q-JPxj.mjs";
// node_modules/emdash/dist/astro/routes/api/admin/transfer/exports/_id_/archive.mjs
var prerender = false;
var GET = async ({ params, locals }) => {
	const { emdash, user } = locals;
	if (!emdash?.db) return apiError("NOT_CONFIGURED", "EmDash is not initialized", 500);
	const denied = requirePerm(user, "transfer:export");
	if (denied) return denied;
	const scopeDenied = requireScope(locals, "transfer:export");
	if (scopeDenied) return scopeDenied;
	if (!emdash.storage) return apiError("STORAGE_NOT_CONFIGURED", "No storage backend is configured", 503);
	const id = params.id ?? "";
	const result = await handleExportArchive(emdash.db, emdash.storage, id);
	return result.success ? exportArchiveResponse(id, result.data.body) : unwrapResult(result);
};
export { GET, prerender };
