globalThis.process ??= {};
globalThis.process.env ??= {};
import { r as __exportAll } from "./rolldown-runtime_Dh9938uW.mjs";
import { t as apiError } from "./error-DrLQblU6_CK_nxkYI.mjs";
// node_modules/emdash/dist/astro/routes/api/setup/dev-bypass.mjs
var dev_bypass_exports = /* @__PURE__ */ __exportAll({
	GET: () => GET,
	POST: () => POST,
	prerender: () => false
});
async function handleDevBypass(context) {
	return apiError("FORBIDDEN", "Dev bypass is only available in development mode", 403);
}
var GET = handleDevBypass;
var POST = handleDevBypass;
// \0virtual:astro:page:node_modules/emdash/dist/astro/routes/api/setup/dev-bypass@_@mjs
var page = () => dev_bypass_exports;
export { page };
