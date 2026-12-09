globalThis.process ??= {};
globalThis.process.env ??= {};
import { r as __exportAll } from "./rolldown-runtime_Dh9938uW.mjs";
import { r as mapErrorStatus } from "./errors-DW8D47_2_CqsBZA9f.mjs";
import { i as unwrapResult, t as apiError } from "./error-DrLQblU6_CK_nxkYI.mjs";
import { r as parseOptionalBody, t as isParseError } from "./parse-rAzyg9TY_BoNOWn1k.mjs";
import { vt as revisionRestoreBody } from "./entry-lock-BijvJFth_ETJ92Pw7.mjs";
import { c as requireOwnerPerm, l as requirePerm } from "./authorize-OZDOQtAt_DKynkyez.mjs";
import { t as claimEntryLockForWrite } from "./entry-lock-B4BHti4b_IZB2FQTJ.mjs";
// node_modules/emdash/dist/astro/routes/api/revisions/_revisionId_/restore.mjs
var restore_exports = /* @__PURE__ */ __exportAll({
	POST: () => POST,
	prerender: () => false
});
var POST = async ({ params, request, locals }) => {
	const { emdash, user } = locals;
	const revisionId = params.revisionId;
	const body = await parseOptionalBody(request, revisionRestoreBody, {});
	if (isParseError(body)) return body;
	if (!emdash?.handleRevisionRestore || !emdash?.handleRevisionGet || !emdash?.handleContentGetById) return apiError("NOT_CONFIGURED", "EmDash not configured", 500);
	const roleDenied = requirePerm(user, "content:edit_own");
	if (roleDenied) return roleDenied;
	const revision = await emdash.handleRevisionGet(revisionId);
	if (!revision.success) return apiError(revision.error?.code ?? "UNKNOWN_ERROR", revision.error?.message ?? "Revision not found", mapErrorStatus(revision.error?.code));
	const collection = revision.data?.item?.collection;
	const entryId = revision.data?.item?.entryId;
	if (!collection || !entryId) return apiError("INVALID_REVISION", "Revision is missing collection or entry reference", 400);
	const existing = await emdash.handleContentGetById(collection, entryId);
	if (!existing.success) return apiError(existing.error?.code ?? "UNKNOWN_ERROR", existing.error?.message ?? "Content not found", mapErrorStatus(existing.error?.code));
	const denied = requireOwnerPerm(user, existing.data?.item?.authorId ?? "", "content:edit_own", "content:edit_any");
	if (denied) return denied;
	const refusal = await claimEntryLockForWrite(emdash.db, collection, entryId, user.id, { override: body.overrideLock });
	if (refusal) return apiError(refusal.code, refusal.message, mapErrorStatus(refusal.code), { ...refusal.details });
	return unwrapResult(await emdash.handleRevisionRestore(revisionId, user.id, user.role));
};
// \0virtual:astro:page:node_modules/emdash/dist/astro/routes/api/revisions/_revisionId_/restore@_@mjs
var page = () => restore_exports;
export { page };
