globalThis.process ??= {};
globalThis.process.env ??= {};
import { r as __exportAll } from "./rolldown-runtime_Dh9938uW.mjs";
import { r as mapErrorStatus } from "./errors-DW8D47_2_CqsBZA9f.mjs";
import { i as unwrapResult, t as apiError } from "./error-DrLQblU6_CK_nxkYI.mjs";
import { r as parseOptionalBody, t as isParseError } from "./parse-rAzyg9TY_BoNOWn1k.mjs";
import { D as contentPublishBody } from "./entry-lock-BijvJFth_ETJ92Pw7.mjs";
import { c as requireOwnerPerm, l as requirePerm } from "./authorize-OZDOQtAt_DKynkyez.mjs";
import { t as invalidateRouteCache } from "./route-cache-CsAxY21G_B0PexSTa.mjs";
import { t as claimEntryLockForWrite } from "./entry-lock-B4BHti4b_IZB2FQTJ.mjs";
import { h as hasPermission } from "./dist_LzGx_Ytf.mjs";
// node_modules/emdash/dist/astro/routes/api/content/_collection_/_id_/publish.mjs
var publish_exports = /* @__PURE__ */ __exportAll({
	POST: () => POST,
	prerender: () => false,
	publishContent: () => publishContent
});
async function publishContent({ params, request, locals, url, cache }, originSource) {
	const { emdash, user } = locals;
	const collection = params.collection;
	const id = params.id;
	if (!emdash?.handleContentPublish || !emdash?.handleContentGetForWrite) return apiError("NOT_CONFIGURED", "EmDash is not initialized", 500);
	const body = await parseOptionalBody(request, contentPublishBody, {});
	if (isParseError(body)) return body;
	const locale = url.searchParams.get("locale") || void 0;
	const roleDenied = requirePerm(user, "content:publish_own");
	if (roleDenied) return roleDenied;
	const existing = await emdash.handleContentGetForWrite(collection, id, locale);
	if (!existing.success) return apiError(existing.error?.code ?? "UNKNOWN_ERROR", existing.error?.message ?? "Unknown error", mapErrorStatus(existing.error?.code));
	const existingItem = existing.data.item;
	const denied = requireOwnerPerm(user, existingItem.authorId ?? "", "content:publish_own", "content:publish_any");
	if (denied) return denied;
	const publishedAt = body?.publishedAt;
	if (publishedAt !== void 0 && !hasPermission(user, "content:publish_any")) return apiError("FORBIDDEN", "Setting publishedAt requires content:publish_any permission", 403);
	const resolvedId = existingItem.id;
	const refusal = await claimEntryLockForWrite(emdash.db, collection, resolvedId, user.id, { override: body?.overrideLock });
	if (refusal) return apiError(refusal.code, refusal.message, mapErrorStatus(refusal.code), { ...refusal.details });
	const result = await emdash.handleContentPublish(collection, resolvedId, {
		publishedAt,
		_rev: body?._rev,
		actor: {
			id: user.id,
			role: user.role
		},
		origin: { source: originSource }
	});
	if (!result.success) return unwrapResult(result);
	await invalidateRouteCache(cache, [collection, resolvedId]);
	return unwrapResult(result);
}
var POST = (context) => publishContent(context, "api");
export { publish_exports as n, publishContent as t };
