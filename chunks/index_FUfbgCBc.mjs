globalThis.process ??= {};
globalThis.process.env ??= {};
import { r as __exportAll } from "./rolldown-runtime_Dh9938uW.mjs";
import { t as handleMediaUsageCollectionDeletionList } from "./media-usage-work-BJG9T_Y2_BWPtnLA6.mjs";
import { i as unwrapResult, t as apiError } from "./error-DrLQblU6_CK_nxkYI.mjs";
import { i as parseQuery, t as isParseError } from "./parse-rAzyg9TY_BoNOWn1k.mjs";
import { P as mediaUsageCollectionDeletionListQuery } from "./media-b24Hx-f0_DjaqSdgZ.mjs";
import { l as requirePerm } from "./authorize-OZDOQtAt_DKynkyez.mjs";
import { n as requireScope } from "./scopes-GV8b4uLC_Bq-_Xoaj.mjs";
// node_modules/emdash/dist/astro/routes/api/admin/media-usage/collection-deletions/index.mjs
var collection_deletions_exports = /* @__PURE__ */ __exportAll({
	GET: () => GET,
	prerender: () => false
});
var GET = async ({ request, locals }) => {
	if (!locals.emdash?.db) return apiError("NOT_CONFIGURED", "EmDash is not initialized", 500);
	const denied = requirePerm(locals.user, "schema:manage");
	if (denied) return denied;
	const scopeDenied = requireScope(locals, "admin");
	if (scopeDenied) return scopeDenied;
	const query = parseQuery(new URL(request.url), mediaUsageCollectionDeletionListQuery);
	if (isParseError(query)) return query;
	return unwrapResult(await handleMediaUsageCollectionDeletionList(locals.emdash.db, query));
};
// \0virtual:astro:page:node_modules/emdash/dist/astro/routes/api/admin/media-usage/collection-deletions/index@_@mjs
var page = () => collection_deletions_exports;
export { page };
