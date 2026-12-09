globalThis.process ??= {};
globalThis.process.env ??= {};
import { r as __exportAll } from "./rolldown-runtime_Dh9938uW.mjs";
import { t as menuTag } from "./chrome-tags-CjDLUAyO_D6xgcpOp.mjs";
import { c as handleMenuList, t as handleMenuCreate } from "./menus-yB8TrSug_DtoZtyOJ.mjs";
import { i as unwrapResult, r as handleError, t as apiError } from "./error-DrLQblU6_CK_nxkYI.mjs";
import { i as parseQuery, n as parseBody, t as isParseError } from "./parse-rAzyg9TY_BoNOWn1k.mjs";
import { s as localeFilterQuery } from "./redirects-BQI0O1-M_BrUGmQWp.mjs";
import { t as createMenuBody } from "./menus-DMHXkCKK_B5MPcfGG.mjs";
import { l as requirePerm } from "./authorize-OZDOQtAt_DKynkyez.mjs";
import { t as invalidateRouteCache } from "./route-cache-CsAxY21G_B0PexSTa.mjs";
import { h as hasPermission } from "./dist_LzGx_Ytf.mjs";
// node_modules/emdash/dist/astro/routes/api/menus/index.mjs
var menus_exports = /* @__PURE__ */ __exportAll({
	GET: () => GET,
	POST: () => POST,
	prerender: () => false
});
var GET = async ({ request, locals }) => {
	const { emdash, user } = locals;
	const denied = requirePerm(user, "menus:read");
	if (denied) return denied;
	if (!emdash?.db) return apiError("NOT_CONFIGURED", "EmDash is not initialized", 500);
	const query = parseQuery(new URL(request.url), localeFilterQuery);
	if (isParseError(query)) return query;
	try {
		return unwrapResult(await handleMenuList(emdash.db, {
			locale: query.locale,
			includeDrafts: hasPermission(user, "content:read_drafts")
		}));
	} catch (error) {
		return handleError(error, "Failed to fetch menus", "MENU_LIST_ERROR");
	}
};
var POST = async ({ request, locals, cache }) => {
	const { emdash, user } = locals;
	const denied = requirePerm(user, "menus:manage");
	if (denied) return denied;
	if (!emdash?.db) return apiError("NOT_CONFIGURED", "EmDash is not initialized", 500);
	try {
		const body = await parseBody(request, createMenuBody);
		if (isParseError(body)) return body;
		const result = await handleMenuCreate(emdash.db, body);
		if (!result.success) return unwrapResult(result, 201);
		await invalidateRouteCache(cache, [menuTag(result.data.name)]);
		return unwrapResult(result, 201);
	} catch (error) {
		return handleError(error, "Failed to create menu", "MENU_CREATE_ERROR");
	}
};
// \0virtual:astro:page:node_modules/emdash/dist/astro/routes/api/menus/index@_@mjs
var page = () => menus_exports;
export { page };
