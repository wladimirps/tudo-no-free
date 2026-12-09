globalThis.process ??= {};
globalThis.process.env ??= {};
import { r as __exportAll } from "./rolldown-runtime_Dh9938uW.mjs";
import { i as unwrapResult, t as apiError } from "./error-DrLQblU6_CK_nxkYI.mjs";
import { n as parseBody, t as isParseError } from "./parse-rAzyg9TY_BoNOWn1k.mjs";
import { X as editorialCommentBody } from "./entry-lock-BijvJFth_ETJ92Pw7.mjs";
import { o as requireEditorialPerm } from "./authorize-OZDOQtAt_DKynkyez.mjs";
import { a as handleEditorialCommentDelete, o as handleEditorialCommentUpdate } from "./editorial-comments-BXNxQkzt_CUz78NXk.mjs";
import { t as queueEditorialCommentNotifications } from "./notifications-BfO1J6oW_C66STZwz.mjs";
// node_modules/emdash/dist/astro/routes/api/content/_collection_/_id_/threads/_threadId_/comments/_commentId_.mjs
var _commentId__exports = /* @__PURE__ */ __exportAll({
	DELETE: () => DELETE,
	PATCH: () => PATCH,
	prerender: () => false
});
var PATCH = async ({ params, request, locals, url }) => {
	const { emdash, user } = locals;
	if (!emdash?.db) return apiError("NOT_CONFIGURED", "EmDash is not initialized", 500);
	const denied = requireEditorialPerm(user);
	if (denied) return denied;
	const body = await parseBody(request, editorialCommentBody);
	if (isParseError(body)) return body;
	return unwrapResult(await handleEditorialCommentUpdate(emdash.db, user, {
		collection: params.collection,
		id: params.id,
		locale: url.searchParams.get("locale") || void 0
	}, params.threadId, params.commentId, body, (mentioned) => queueEditorialCommentNotifications({
		db: emdash.db,
		email: emdash.email,
		request,
		config: emdash.config
	}, mentioned)));
};
var DELETE = async ({ params, locals, url }) => {
	const { emdash, user } = locals;
	if (!emdash?.db) return apiError("NOT_CONFIGURED", "EmDash is not initialized", 500);
	const denied = requireEditorialPerm(user);
	if (denied) return denied;
	return unwrapResult(await handleEditorialCommentDelete(emdash.db, user, {
		collection: params.collection,
		id: params.id,
		locale: url.searchParams.get("locale") || void 0
	}, params.threadId, params.commentId));
};
// \0virtual:astro:page:node_modules/emdash/dist/astro/routes/api/content/_collection_/_id_/threads/_threadId_/comments/_commentId_@_@mjs
var page = () => _commentId__exports;
export { page };
