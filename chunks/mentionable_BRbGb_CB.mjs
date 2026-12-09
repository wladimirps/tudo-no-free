globalThis.process ??= {};
globalThis.process.env ??= {};
import { r as __exportAll } from "./rolldown-runtime_Dh9938uW.mjs";
import { i as unwrapResult, t as apiError } from "./error-DrLQblU6_CK_nxkYI.mjs";
import { i as parseQuery, t as isParseError } from "./parse-rAzyg9TY_BoNOWn1k.mjs";
import { Q as editorialMentionableQuery } from "./entry-lock-BijvJFth_ETJ92Pw7.mjs";
import { o as requireEditorialPerm } from "./authorize-OZDOQtAt_DKynkyez.mjs";
import { s as handleEditorialMentionable } from "./editorial-comments-BXNxQkzt_CUz78NXk.mjs";
// node_modules/emdash/dist/astro/routes/api/content/_collection_/_id_/threads/mentionable.mjs
var mentionable_exports = /* @__PURE__ */ __exportAll({
	GET: () => GET,
	prerender: () => false
});
var GET = async ({ params, locals, url }) => {
	const { emdash, user } = locals;
	if (!emdash?.db) return apiError("NOT_CONFIGURED", "EmDash is not initialized", 500);
	const denied = requireEditorialPerm(user);
	if (denied) return denied;
	const query = parseQuery(url, editorialMentionableQuery);
	if (isParseError(query)) return query;
	return unwrapResult(await handleEditorialMentionable(emdash.db, {
		collection: params.collection,
		id: params.id,
		locale: url.searchParams.get("locale") || void 0
	}, query.q));
};
// \0virtual:astro:page:node_modules/emdash/dist/astro/routes/api/content/_collection_/_id_/threads/mentionable@_@mjs
var page = () => mentionable_exports;
export { page };
