globalThis.process ??= {};
globalThis.process.env ??= {};
import { i as unwrapResult, t as apiError } from "./error-DrLQblU6_CK_nxkYI.mjs";
import { l as requirePerm } from "./authorize-OZDOQtAt_DKynkyez.mjs";
import { n as requireScope } from "./scopes-GV8b4uLC_Bq-_Xoaj.mjs";
import { a as handleExportAdvance } from "./transfer-30c8mKBT_7xEwxep3.mjs";
// node_modules/emdash/dist/astro/routes/api/admin/transfer/exports/_id_/advance.mjs
var prerender = false;
var POST = async ({ params, locals }) => {
	const { emdash, user } = locals;
	if (!emdash?.db) return apiError("NOT_CONFIGURED", "EmDash is not initialized", 500);
	const denied = requirePerm(user, "transfer:export");
	if (denied) return denied;
	const scopeDenied = requireScope(locals, "transfer:export");
	if (scopeDenied) return scopeDenied;
	if (!emdash.storage) return apiError("STORAGE_NOT_CONFIGURED", "No storage backend is configured", 503);
	return unwrapResult(await handleExportAdvance(emdash.db, emdash.storage, { operationId: params.id ?? "" }));
};
export { POST, prerender };
