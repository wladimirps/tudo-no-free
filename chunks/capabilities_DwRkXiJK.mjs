globalThis.process ??= {};
globalThis.process.env ??= {};
import { r as getI18nConfig } from "./config-Cs_AwWXI_CXaAJ0tq.mjs";
import { i as unwrapResult, t as apiError } from "./error-DrLQblU6_CK_nxkYI.mjs";
import { a as requireAnyPerm } from "./authorize-OZDOQtAt_DKynkyez.mjs";
import { t as requireAnyScope } from "./scopes-GV8b4uLC_Bq-_Xoaj.mjs";
import { r as TRANSFER_SCOPES } from "./passkey_DWL84CGs.mjs";
import { C as handleTransferCapabilities, t as analysisTargetContext } from "./transfer-30c8mKBT_7xEwxep3.mjs";
// node_modules/emdash/dist/astro/routes/api/admin/transfer/capabilities.mjs
var prerender = false;
var GET = async ({ locals }) => {
	const { emdash, user } = locals;
	if (!emdash?.db) return apiError("NOT_CONFIGURED", "EmDash is not initialized", 500);
	const denied = requireAnyPerm(user, ["transfer:export", "transfer:import"]);
	if (denied) return denied;
	const scopeDenied = requireAnyScope(locals, TRANSFER_SCOPES);
	if (scopeDenied) return scopeDenied;
	const target = analysisTargetContext({
		i18n: getI18nConfig(),
		maxUploadSize: emdash.config.maxUploadSize
	});
	return unwrapResult(await handleTransferCapabilities(emdash.db, target));
};
export { GET, prerender };
