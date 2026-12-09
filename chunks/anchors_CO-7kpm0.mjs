globalThis.process ??= {};
globalThis.process.env ??= {};
import { r as __exportAll } from "./rolldown-runtime_Dh9938uW.mjs";
import { i as unwrapResult, t as apiError } from "./error-DrLQblU6_CK_nxkYI.mjs";
import { n as parseBody, t as isParseError } from "./parse-rAzyg9TY_BoNOWn1k.mjs";
import { J as editorialAnchorsUpdateBody } from "./entry-lock-BijvJFth_ETJ92Pw7.mjs";
import { o as requireEditorialPerm } from "./authorize-OZDOQtAt_DKynkyez.mjs";
import { r as handleEditorialAnchorsUpdate } from "./editorial-comments-BXNxQkzt_CUz78NXk.mjs";
// node_modules/emdash/dist/astro/routes/api/content/_collection_/_id_/threads/anchors.mjs
var anchors_exports = /* @__PURE__ */ __exportAll({
	PATCH: () => PATCH,
	prerender: () => false
});
var PATCH = async ({ params, request, locals, url }) => {
	const { emdash, user } = locals;
	if (!emdash?.db) return apiError("NOT_CONFIGURED", "EmDash is not initialized", 500);
	const denied = requireEditorialPerm(user);
	if (denied) return denied;
	const body = await parseBody(request, editorialAnchorsUpdateBody);
	if (isParseError(body)) return body;
	return unwrapResult(await handleEditorialAnchorsUpdate(emdash.db, user, {
		collection: params.collection,
		id: params.id,
		locale: url.searchParams.get("locale") || void 0
	}, body));
};
// \0virtual:astro:page:node_modules/emdash/dist/astro/routes/api/content/_collection_/_id_/threads/anchors@_@mjs
var page = () => anchors_exports;
export { page };
