globalThis.process ??= {};
globalThis.process.env ??= {};
import { r as __exportAll } from "./rolldown-runtime_Dh9938uW.mjs";
import { t as menuTag } from "./chrome-tags-CjDLUAyO_D6xgcpOp.mjs";
import { o as handleMenuItemReorder } from "./menus-yB8TrSug_DtoZtyOJ.mjs";
import { i as unwrapResult, r as handleError, t as apiError } from "./error-DrLQblU6_CK_nxkYI.mjs";
import { i as parseQuery, n as parseBody, t as isParseError } from "./parse-rAzyg9TY_BoNOWn1k.mjs";
import { s as localeFilterQuery } from "./redirects-BQI0O1-M_BrUGmQWp.mjs";
import { o as reorderMenuItemsBody } from "./menus-DMHXkCKK_B5MPcfGG.mjs";
import { l as requirePerm } from "./authorize-OZDOQtAt_DKynkyez.mjs";
import { t as invalidateRouteCache } from "./route-cache-CsAxY21G_B0PexSTa.mjs";
// node_modules/emdash/dist/astro/routes/api/menus/_name_/reorder.mjs
var reorder_exports = /* @__PURE__ */ __exportAll({
	POST: () => POST,
	prerender: () => false
});
var POST = async ({ params, request, locals, cache }) => {
	const { emdash, user } = locals;
	const name = params.name;
	const denied = requirePerm(user, "menus:manage");
	if (denied) return denied;
	if (!emdash?.db) return apiError("NOT_CONFIGURED", "EmDash is not initialized", 500);
	const localeQ = parseQuery(new URL(request.url), localeFilterQuery);
	if (isParseError(localeQ)) return localeQ;
	try {
		const body = await parseBody(request, reorderMenuItemsBody);
		if (isParseError(body)) return body;
		const result = await handleMenuItemReorder(emdash.db, name, body.items, { locale: localeQ.locale });
		if (!result.success) return unwrapResult(result);
		await invalidateRouteCache(cache, [menuTag(name)]);
		return unwrapResult(result);
	} catch (error) {
		return handleError(error, "Failed to reorder menu items", "MENU_REORDER_ERROR");
	}
};
// \0virtual:astro:page:node_modules/emdash/dist/astro/routes/api/menus/_name_/reorder@_@mjs
var page = () => reorder_exports;
export { page };
