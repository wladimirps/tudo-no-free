globalThis.process ??= {};
globalThis.process.env ??= {};
import { r as __exportAll } from "./rolldown-runtime_Dh9938uW.mjs";
import { t as OptionsRepository } from "./options-CMocxAku_CfE4A0Ie.mjs";
import { i as scheduledPolicyRejectionKey } from "./content-policy-URbtFIXf_DF6alEf4.mjs";
import { n as apiSuccess, r as handleError, t as apiError } from "./error-DrLQblU6_CK_nxkYI.mjs";
import { l as requirePerm } from "./authorize-OZDOQtAt_DKynkyez.mjs";
// node_modules/emdash/dist/astro/routes/api/admin/scheduled-policy-rejections/_collection_/_id_.mjs
var _id__exports = /* @__PURE__ */ __exportAll({
	DELETE: () => DELETE,
	prerender: () => false
});
var DELETE = async ({ params, locals, url }) => {
	const { emdash, user } = locals;
	const denied = requirePerm(user, "content:publish_any");
	if (denied) return denied;
	if (!emdash?.db) return apiError("NOT_CONFIGURED", "EmDash is not initialized", 500);
	try {
		const revision = url.searchParams.get("rev");
		if (!revision) return apiError("INVALID_INPUT", "Rejection revision is required", 400);
		if (!(await new OptionsRepository(emdash.db).compareAndDelete(scheduledPolicyRejectionKey(params.collection, params.id), revision)).applied) return apiError("CONFLICT", "Scheduled publication rejection has changed", 409);
		return apiSuccess({ dismissed: true });
	} catch (error) {
		return handleError(error, "Failed to dismiss scheduled publication rejection", "POLICY_REJECTION_DISMISS_ERROR");
	}
};
// \0virtual:astro:page:node_modules/emdash/dist/astro/routes/api/admin/scheduled-policy-rejections/_collection_/_id_@_@mjs
var page = () => _id__exports;
export { page };
