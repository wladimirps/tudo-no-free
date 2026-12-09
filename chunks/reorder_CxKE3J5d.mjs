globalThis.process ??= {};
globalThis.process.env ??= {};
import { r as __exportAll } from "./rolldown-runtime_Dh9938uW.mjs";
import { g as invalidateWidgetObjectCache } from "./object-cache-Bcn8HboT_C9GT_bgz.mjs";
import { i as widgetAreaTag } from "./chrome-tags-CjDLUAyO_D6xgcpOp.mjs";
import { n as apiSuccess, r as handleError, t as apiError } from "./error-DrLQblU6_CK_nxkYI.mjs";
import { n as parseBody, t as isParseError } from "./parse-rAzyg9TY_BoNOWn1k.mjs";
import { _t as reorderWidgetsBody } from "./entry-lock-BijvJFth_ETJ92Pw7.mjs";
import { l as requirePerm } from "./authorize-OZDOQtAt_DKynkyez.mjs";
import { t as invalidateRouteCache } from "./route-cache-CsAxY21G_B0PexSTa.mjs";
// node_modules/emdash/dist/astro/routes/api/widget-areas/_name_/reorder.mjs
var reorder_exports = /* @__PURE__ */ __exportAll({
	POST: () => POST,
	prerender: () => false
});
var POST = async ({ params, request, locals, cache }) => {
	const { emdash, user } = locals;
	if (!emdash?.db) return apiError("NOT_CONFIGURED", "EmDash is not initialized", 500);
	const db = emdash.db;
	const { name } = params;
	const denied = requirePerm(user, "widgets:manage");
	if (denied) return denied;
	if (!name) return apiError("VALIDATION_ERROR", "name is required", 400);
	try {
		const area = await db.selectFrom("_emdash_widget_areas").select("id").where("name", "=", name).executeTakeFirst();
		if (!area) return apiError("NOT_FOUND", `Widget area "${name}" not found`, 404);
		const body = await parseBody(request, reorderWidgetsBody);
		if (isParseError(body)) return body;
		const existingWidgets = await db.selectFrom("_emdash_widgets").select("id").where("area_id", "=", area.id).execute();
		const existingIds = new Set(existingWidgets.map((w) => w.id));
		for (const id of body.widgetIds) if (!existingIds.has(id)) return apiError("VALIDATION_ERROR", `Widget "${id}" not found in area "${name}"`, 400);
		const results = await Promise.allSettled(body.widgetIds.map((id, index) => db.updateTable("_emdash_widgets").set({ sort_order: index }).where("id", "=", id).execute()));
		await invalidateWidgetObjectCache({ waitForPersist: true });
		const failed = results.find((result) => result.status === "rejected");
		if (failed) throw failed.reason;
		await invalidateRouteCache(cache, [widgetAreaTag(name)]);
		return apiSuccess({ success: true });
	} catch (error) {
		return handleError(error, "Failed to reorder widgets", "WIDGET_REORDER_ERROR");
	}
};
// \0virtual:astro:page:node_modules/emdash/dist/astro/routes/api/widget-areas/_name_/reorder@_@mjs
var page = () => reorder_exports;
export { page };
