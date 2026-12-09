globalThis.process ??= {};
globalThis.process.env ??= {};
import { i as unwrapResult, t as apiError } from "./error-DrLQblU6_CK_nxkYI.mjs";
import { l as requirePerm } from "./authorize-OZDOQtAt_DKynkyez.mjs";
import { n as requireScope } from "./scopes-GV8b4uLC_Bq-_Xoaj.mjs";
import { d as handleImportAbandon } from "./transfer-30c8mKBT_7xEwxep3.mjs";
// node_modules/emdash/dist/astro/routes/api/admin/transfer/imports/_id_/abandon.mjs
var prerender = false;
var POST = async ({ params, locals }) => {
	const { emdash, user } = locals;
	if (!emdash?.db) return apiError("NOT_CONFIGURED", "EmDash is not initialized", 500);
	const denied = requirePerm(user, "transfer:import");
	if (denied) return denied;
	const scopeDenied = requireScope(locals, "transfer:execute");
	if (scopeDenied) return scopeDenied;
	return unwrapResult(await handleImportAbandon(emdash.db, params.id ?? "", user.id));
};
export { POST, prerender };
