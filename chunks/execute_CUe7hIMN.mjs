globalThis.process ??= {};
globalThis.process.env ??= {};
import { f as toSha256Digest } from "./digest-D7bZAGUO_DP42FXla.mjs";
import { i as unwrapResult, t as apiError } from "./error-DrLQblU6_CK_nxkYI.mjs";
import { n as parseBody, t as isParseError } from "./parse-rAzyg9TY_BoNOWn1k.mjs";
import { l as requirePerm } from "./authorize-OZDOQtAt_DKynkyez.mjs";
import { n as requireScope } from "./scopes-GV8b4uLC_Bq-_Xoaj.mjs";
import { g as handleImportExecute } from "./transfer-30c8mKBT_7xEwxep3.mjs";
import { f as transferImportExecuteBody } from "./transfer-DthfCg_F_5JTLND0r.mjs";
// node_modules/emdash/dist/astro/routes/api/admin/transfer/imports/_id_/execute.mjs
var prerender = false;
var POST = async ({ params, request, locals }) => {
	const { emdash, user } = locals;
	if (!emdash?.db) return apiError("NOT_CONFIGURED", "EmDash is not initialized", 500);
	if (!user) return apiError("UNAUTHORIZED", "Authentication required", 401);
	const denied = requirePerm(user, "transfer:import");
	if (denied) return denied;
	const scopeDenied = requireScope(locals, "transfer:execute");
	if (scopeDenied) return scopeDenied;
	if (!emdash.storage) return apiError("STORAGE_NOT_CONFIGURED", "No storage backend is configured", 503);
	const body = await parseBody(request, transferImportExecuteBody);
	if (isParseError(body)) return body;
	return unwrapResult(await handleImportExecute(emdash.db, emdash.storage, {
		operationId: params.id ?? "",
		userId: user.id,
		packageDigest: toSha256Digest(body.packageDigest.slice(7)),
		planDigest: toSha256Digest(body.planDigest.slice(7))
	}));
};
export { POST, prerender };
