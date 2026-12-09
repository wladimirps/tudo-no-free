globalThis.process ??= {};
globalThis.process.env ??= {};
import { r as __exportAll } from "./rolldown-runtime_Dh9938uW.mjs";
import { t as apiError } from "./error-DrLQblU6_CK_nxkYI.mjs";
// node_modules/emdash/dist/astro/routes/api/admin/transfer/_...path_.mjs
var ____path__exports = /* @__PURE__ */ __exportAll({
	DELETE: () => DELETE,
	GET: () => GET,
	HEAD: () => HEAD,
	POST: () => POST,
	PUT: () => PUT,
	prerender: () => false
});
var TRANSFER_ROUTES = [
	{
		pattern: /^capabilities$/,
		params: [],
		load: () => import("./capabilities_DwRkXiJK.mjs")
	},
	{
		pattern: /^approvals$/,
		params: [],
		load: () => import("./approvals_D8SReYDc.mjs")
	},
	{
		pattern: /^approvals\/([^/]+)\/approve$/,
		params: ["id"],
		load: () => import("./approve_D-kH_qVE.mjs")
	},
	{
		pattern: /^approvals\/([^/]+)\/deny$/,
		params: ["id"],
		load: () => import("./deny_BnBthgdA.mjs")
	},
	{
		pattern: /^exports$/,
		params: [],
		load: () => import("./exports_Bb_9FHu0.mjs")
	},
	{
		pattern: /^exports\/([^/]+)$/,
		params: ["id"],
		load: () => import("./_id__DABL1oYT.mjs")
	},
	{
		pattern: /^exports\/([^/]+)\/advance$/,
		params: ["id"],
		load: () => import("./advance_DuwvpKWP.mjs")
	},
	{
		pattern: /^exports\/([^/]+)\/manifest$/,
		params: ["id"],
		load: () => import("./manifest_DlLH10oT.mjs")
	},
	{
		pattern: /^exports\/([^/]+)\/archive$/,
		params: ["id"],
		load: () => import("./archive_GloDnKbh.mjs")
	},
	{
		pattern: /^exports\/([^/]+)\/files\/(.+)$/,
		params: ["id", "path"],
		load: () => import("./_...path__BWFk4Jhs.mjs")
	},
	{
		pattern: /^imports$/,
		params: [],
		load: () => import("./imports_CY9VmEAK.mjs")
	},
	{
		pattern: /^imports\/([^/]+)$/,
		params: ["id"],
		load: () => import("./_id__BNq2MVvg.mjs")
	},
	{
		pattern: /^imports\/([^/]+)\/missing$/,
		params: ["id"],
		load: () => import("./missing_Bph_Qv6H.mjs")
	},
	{
		pattern: /^imports\/([^/]+)\/files\/(.+)$/,
		params: ["id", "path"],
		load: () => import("./_...path__DnN53h49.mjs")
	},
	{
		pattern: /^imports\/([^/]+)\/analyze$/,
		params: ["id"],
		load: () => import("./analyze_DwXUZ5v4.mjs")
	},
	{
		pattern: /^imports\/([^/]+)\/plan$/,
		params: ["id"],
		load: () => import("./plan_DrvCfM2O.mjs")
	},
	{
		pattern: /^imports\/([^/]+)\/cancel$/,
		params: ["id"],
		load: () => import("./cancel_DfBpF7jU.mjs")
	},
	{
		pattern: /^imports\/([^/]+)\/abandon$/,
		params: ["id"],
		load: () => import("./abandon_BxoxuTdI.mjs")
	},
	{
		pattern: /^imports\/([^/]+)\/execute$/,
		params: ["id"],
		load: () => import("./execute_CUe7hIMN.mjs")
	},
	{
		pattern: /^imports\/([^/]+)\/advance$/,
		params: ["id"],
		load: () => import("./advance_Bse8Onis.mjs")
	},
	{
		pattern: /^imports\/([^/]+)\/receipt$/,
		params: ["id"],
		load: () => import("./receipt_D5AaQR_T.mjs")
	}
];
function isRouteMethod(method) {
	return method === "GET" || method === "HEAD" || method === "POST" || method === "PUT" || method === "DELETE";
}
var handleRequest = async (context) => {
	const path = context.params.path ?? "";
	for (const route of TRANSFER_ROUTES) {
		const match = route.pattern.exec(path);
		if (!match) continue;
		const params = {};
		route.params.forEach((name, index) => {
			params[name] = match[index + 1] ?? "";
		});
		const module = await route.load();
		const method = context.request.method.toUpperCase();
		const handler = isRouteMethod(method) ? module[method] : void 0;
		if (!handler) return apiError("METHOD_NOT_ALLOWED", "Method not allowed", 405);
		return handler(new Proxy(context, { get: (target, property) => property === "params" ? params : Reflect.get(target, property, target) }));
	}
	return apiError("NOT_FOUND", "Not found", 404);
};
var GET = handleRequest;
var HEAD = handleRequest;
var POST = handleRequest;
var PUT = handleRequest;
var DELETE = handleRequest;
// \0virtual:astro:page:node_modules/emdash/dist/astro/routes/api/admin/transfer/_...path_@_@mjs
var page = () => ____path__exports;
export { page };
