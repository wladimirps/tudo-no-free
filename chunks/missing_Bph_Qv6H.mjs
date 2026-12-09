globalThis.process ??= {};
globalThis.process.env ??= {};
import { i as unwrapResult, t as apiError } from "./error-DrLQblU6_CK_nxkYI.mjs";
import { i as parseQuery, t as isParseError } from "./parse-rAzyg9TY_BoNOWn1k.mjs";
import { l as requirePerm } from "./authorize-OZDOQtAt_DKynkyez.mjs";
import { n as requireScope } from "./scopes-GV8b4uLC_Bq-_Xoaj.mjs";
import { b as handleImportMissing } from "./transfer-30c8mKBT_7xEwxep3.mjs";
import { y as transferPaginationQuery } from "./transfer-DthfCg_F_5JTLND0r.mjs";
// node_modules/emdash/dist/astro/routes/api/admin/transfer/imports/_id_/missing.mjs
var prerender = false;
var GET = async ({ params, url, locals }) => {
	const { emdash, user } = locals;
	if (!emdash?.db) return apiError("NOT_CONFIGURED", "EmDash is not initialized", 500);
	const denied = requirePerm(user, "transfer:import");
	if (denied) return denied;
	const scopeDenied = requireScope(locals, "transfer:analyze");
	if (scopeDenied) return scopeDenied;
	const query = parseQuery(url, transferPaginationQuery);
	if (isParseError(query)) return query;
	return unwrapResult(await handleImportMissing(emdash.db, params.id ?? "", query));
};
export { GET, prerender };
