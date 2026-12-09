globalThis.process ??= {};
globalThis.process.env ??= {};
import { r as __exportAll } from "./rolldown-runtime_Dh9938uW.mjs";
import { d as renderComponent, x as renderHead, y as renderTemplate } from "./jsx-runtime_CgUKJyEc.mjs";
import { t as createComponent } from "./astro-component_ChN2wwIh.mjs";
import { t as createAstro } from "./compiler_qXSUE430.mjs";
import { h as hasPermission } from "./dist_LzGx_Ytf.mjs";
// node_modules/emdash/src/api/error.ts
/**
* Standard cache headers for all API responses.
*
* Cache-Control: private, no-store -- prevents CDN/proxy caching of authenticated data.
* no-store already tells caches not to store the response, so Vary is unnecessary.
*/
var API_CACHE_HEADERS = { "Cache-Control": "private, no-store" };
/**
* Create a standardized error response.
*
* Always returns `{ success: false, error: { code, message } }` with correct
* Content-Type. Use this for all error responses in API routes.
*/
function apiError(code, message, status, details) {
	const error = {
		code,
		message
	};
	if (details !== void 0) error.details = details;
	return Response.json({
		success: false,
		error
	}, {
		status,
		headers: API_CACHE_HEADERS
	});
}
// node_modules/emdash/src/api/authorize.ts
/**
* Check if user has a permission. Returns a 401/403 Response if not, or null if authorized.
*
* Usage:
* ```ts
* const denied = requirePerm(user, "schema:manage");
* if (denied) return denied;
* ```
*/
function requirePerm(user, permission) {
	if (!user) return apiError("UNAUTHORIZED", "Authentication required", 401);
	if (!hasPermission(user, permission)) return apiError("FORBIDDEN", "Insufficient permissions", 403);
	return null;
}
var EDITORIAL_PERMISSIONS = ["content:read_drafts", "editorial:comment"];
/**
* Editorial threads discuss unpublished content, so every editorial route needs
* `content:read_drafts` as well as `editorial:comment`.
*/
function requireEditorialPerm(user) {
	for (const permission of EDITORIAL_PERMISSIONS) {
		const denied = requirePerm(user, permission);
		if (denied) return denied;
	}
	return null;
}
// node_modules/emdash/src/astro/routes/visual-editing-comments.astro
var visual_editing_comments_exports = /* @__PURE__ */ __exportAll({
	default: () => $$VisualEditingComments,
	file: () => $$file,
	prerender: () => false,
	url: () => void 0
});
createAstro("https://apps.tudonofree.com");
var $$VisualEditingComments = createComponent(($$result, $$props, $$slots) => {
	const Astro = $$result.createAstro($$props, $$slots);
	Astro.self = $$VisualEditingComments;
	Astro.response.headers.set("Cache-Control", "private, no-store");
	const denied = requireEditorialPerm(Astro.locals.user);
	if (denied) {
		denied.headers.set("Cache-Control", "private, no-store");
		return denied;
	}
	return renderTemplate`<html><head><meta charset="utf-8"><meta name="robots" content="noindex"><title>EmDash</title>${renderHead($$result)}</head><body>${renderComponent($$result, "EditorialCommentsHost", null, {
		"client:only": "react",
		"client:component-hydration": "only",
		"client:component-path": "/Users/mac/Documents/Projects/lifestyle/mkt/tudonofree/site/node_modules/emdash/src/components/EditorialCommentsPopover.tsx",
		"client:component-export": "EditorialCommentsHost"
	})}</body></html>`;
}, "/Users/mac/Documents/Projects/lifestyle/mkt/tudonofree/site/node_modules/emdash/src/astro/routes/visual-editing-comments.astro", void 0);
var $$file = "/Users/mac/Documents/Projects/lifestyle/mkt/tudonofree/site/node_modules/emdash/src/astro/routes/visual-editing-comments.astro";
// \0virtual:astro:page:node_modules/emdash/src/astro/routes/visual-editing-comments@_@astro
var page = () => visual_editing_comments_exports;
export { page };
