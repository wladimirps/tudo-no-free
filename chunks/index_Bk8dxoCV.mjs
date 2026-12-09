globalThis.process ??= {};
globalThis.process.env ??= {};
import { r as __exportAll } from "./rolldown-runtime_Dh9938uW.mjs";
import { i as unwrapResult, t as apiError } from "./error-DrLQblU6_CK_nxkYI.mjs";
import { i as parseQuery, n as parseBody, t as isParseError } from "./parse-rAzyg9TY_BoNOWn1k.mjs";
import { et as editorialThreadCreateBody, nt as editorialThreadListQuery } from "./entry-lock-BijvJFth_ETJ92Pw7.mjs";
import { o as requireEditorialPerm } from "./authorize-OZDOQtAt_DKynkyez.mjs";
import { c as handleEditorialThreadCreate, u as handleEditorialThreadList } from "./editorial-comments-BXNxQkzt_CUz78NXk.mjs";
import { t as queueEditorialCommentNotifications } from "./notifications-BfO1J6oW_C66STZwz.mjs";
// node_modules/emdash/dist/astro/routes/api/content/_collection_/_id_/threads/index.mjs
var threads_exports = /* @__PURE__ */ __exportAll({
	GET: () => GET,
	POST: () => POST,
	prerender: () => false
});
var GET = async ({ params, locals, url }) => {
	const { emdash, user } = locals;
	if (!emdash?.db) return apiError("NOT_CONFIGURED", "EmDash is not initialized", 500);
	const denied = requireEditorialPerm(user);
	if (denied) return denied;
	const query = parseQuery(url, editorialThreadListQuery);
	if (isParseError(query)) return query;
	return unwrapResult(await handleEditorialThreadList(emdash.db, user, {
		collection: params.collection,
		id: params.id,
		locale: url.searchParams.get("locale") || void 0
	}, query));
};
var POST = async ({ params, request, locals, url }) => {
	const { emdash, user } = locals;
	if (!emdash?.db) return apiError("NOT_CONFIGURED", "EmDash is not initialized", 500);
	const denied = requireEditorialPerm(user);
	if (denied) return denied;
	const body = await parseBody(request, editorialThreadCreateBody);
	if (isParseError(body)) return body;
	return unwrapResult(await handleEditorialThreadCreate(emdash.db, user, {
		collection: params.collection,
		id: params.id,
		locale: url.searchParams.get("locale") || void 0
	}, body, (created) => queueEditorialCommentNotifications({
		db: emdash.db,
		email: emdash.email,
		request,
		config: emdash.config
	}, created)), 201);
};
// \0virtual:astro:page:node_modules/emdash/dist/astro/routes/api/content/_collection_/_id_/threads/index@_@mjs
var page = () => threads_exports;
export { page };
