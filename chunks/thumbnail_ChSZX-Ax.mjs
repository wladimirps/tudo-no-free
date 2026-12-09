globalThis.process ??= {};
globalThis.process.env ??= {};
import { r as __exportAll } from "./rolldown-runtime_Dh9938uW.mjs";
import { t as apiError } from "./error-DrLQblU6_CK_nxkYI.mjs";
import { a as proxiedImageResponse, i as fetchWithinOrigin, t as MarketplaceError } from "./marketplace-DrNjhj4F_B52yq0TW.mjs";
import { l as requirePerm } from "./authorize-OZDOQtAt_DKynkyez.mjs";
// node_modules/emdash/dist/astro/routes/api/admin/themes/marketplace/_id_/thumbnail.mjs
var thumbnail_exports = /* @__PURE__ */ __exportAll({
	GET: () => GET,
	prerender: () => false
});
var GET = async ({ params, url, locals }) => {
	const { emdash, user } = locals;
	const { id } = params;
	if (!emdash?.db) return apiError("NOT_CONFIGURED", "EmDash is not initialized", 500);
	const denied = requirePerm(user, "plugins:read");
	if (denied) return denied;
	const marketplaceUrl = emdash.config.marketplace;
	if (!marketplaceUrl || !id) return apiError("NOT_CONFIGURED", "Marketplace not configured", 400);
	const width = url.searchParams.get("w");
	const target = new URL(`/api/v1/themes/${encodeURIComponent(id)}/thumbnail`, marketplaceUrl);
	if (width) target.searchParams.set("w", width);
	try {
		const resp = await fetchWithinOrigin(target.href, "Thumbnail fetch", "PROXY");
		const image = await proxiedImageResponse(resp);
		if (image) return image;
		if (resp.status === 404) return apiError("NOT_FOUND", "Thumbnail not found", 404);
		return apiError("PROXY_ERROR", "Marketplace did not return an image", 502);
	} catch (error) {
		if (error instanceof MarketplaceError && error.code) return apiError(error.code, "Thumbnail redirect was not followed", 502);
		return apiError("PROXY_ERROR", "Failed to fetch thumbnail", 502);
	}
};
// \0virtual:astro:page:node_modules/emdash/dist/astro/routes/api/admin/themes/marketplace/_id_/thumbnail@_@mjs
var page = () => thumbnail_exports;
export { page };
