globalThis.process ??= {};
globalThis.process.env ??= {};
import { i as unwrapResult, t as apiError } from "./error-DrLQblU6_CK_nxkYI.mjs";
import { i as parseQuery, t as isParseError } from "./parse-rAzyg9TY_BoNOWn1k.mjs";
import { a as requireAnyPerm } from "./authorize-OZDOQtAt_DKynkyez.mjs";
import { i as handleApprovalList } from "./transfer-30c8mKBT_7xEwxep3.mjs";
import { n as transferApprovalListQuery } from "./transfer-DthfCg_F_5JTLND0r.mjs";
// node_modules/emdash/dist/astro/routes/api/admin/transfer/approvals/index.mjs
var prerender = false;
var GET = async ({ url, locals }) => {
	const { emdash, user } = locals;
	if (!emdash?.db) return apiError("NOT_CONFIGURED", "EmDash is not initialized", 500);
	const denied = requireAnyPerm(user, ["transfer:export", "transfer:import"]);
	if (denied) return denied;
	if (locals.tokenScopes !== void 0) return apiError("FORBIDDEN", "Transfer approvals require a signed-in session", 403);
	const query = parseQuery(url, transferApprovalListQuery);
	if (isParseError(query)) return query;
	return unwrapResult(await handleApprovalList(emdash.db, query));
};
export { GET, prerender };
