globalThis.process ??= {};
globalThis.process.env ??= {};
import { i as unwrapResult, t as apiError } from "./error-DrLQblU6_CK_nxkYI.mjs";
import { i as parseQuery, r as parseOptionalBody, t as isParseError } from "./parse-rAzyg9TY_BoNOWn1k.mjs";
import { l as requirePerm } from "./authorize-OZDOQtAt_DKynkyez.mjs";
import { n as requireScope } from "./scopes-GV8b4uLC_Bq-_Xoaj.mjs";
import { s as handleExportCreate, u as handleExportList } from "./transfer-30c8mKBT_7xEwxep3.mjs";
import { o as transferExportCreateBody, y as transferPaginationQuery } from "./transfer-DthfCg_F_5JTLND0r.mjs";
// node_modules/emdash/dist/astro/routes/api/admin/transfer/exports/index.mjs
var prerender = false;
var IDEMPOTENCY_KEY_PATTERN = /^[\x21-\x7e]{1,255}$/;
var GET = async ({ url, locals }) => {
	const { emdash, user } = locals;
	if (!emdash?.db) return apiError("NOT_CONFIGURED", "EmDash is not initialized", 500);
	const denied = requirePerm(user, "transfer:export");
	if (denied) return denied;
	const scopeDenied = requireScope(locals, "transfer:export");
	if (scopeDenied) return scopeDenied;
	const query = parseQuery(url, transferPaginationQuery);
	if (isParseError(query)) return query;
	return unwrapResult(await handleExportList(emdash.db, query));
};
var POST = async ({ request, locals }) => {
	const { emdash, user } = locals;
	if (!emdash?.db) return apiError("NOT_CONFIGURED", "EmDash is not initialized", 500);
	if (!user) return apiError("UNAUTHORIZED", "Authentication required", 401);
	const denied = requirePerm(user, "transfer:export");
	if (denied) return denied;
	const scopeDenied = requireScope(locals, "transfer:export");
	if (scopeDenied) return scopeDenied;
	const idempotencyKey = request.headers.get("Idempotency-Key") ?? void 0;
	if (idempotencyKey !== void 0 && !IDEMPOTENCY_KEY_PATTERN.test(idempotencyKey)) return apiError("VALIDATION_ERROR", "Invalid Idempotency-Key header", 400);
	const body = await parseOptionalBody(request, transferExportCreateBody, {});
	if (isParseError(body)) return body;
	const result = await handleExportCreate(emdash.db, {
		userId: user.id,
		options: body.comments === void 0 ? {} : { comments: body.comments },
		idempotencyKey
	});
	return unwrapResult(result, result.success && result.data.created ? 201 : 200);
};
export { GET, POST, prerender };
