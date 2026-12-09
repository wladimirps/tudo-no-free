globalThis.process ??= {};
globalThis.process.env ??= {};
import { r as __exportAll } from "./rolldown-runtime_Dh9938uW.mjs";
import { t as OptionsRepository } from "./options-CMocxAku_CfE4A0Ie.mjs";
import { i as getPublicOrigin } from "./public-url-CwhQr_z1_CSLt4DkL.mjs";
import { n as apiSuccess, r as handleError, t as apiError } from "./error-DrLQblU6_CK_nxkYI.mjs";
import { n as parseBody, t as isParseError } from "./parse-rAzyg9TY_BoNOWn1k.mjs";
import { x as setupAdminVerifyBody } from "./rooms-CHgqxEIb_BCTo5k1Z.mjs";
import { n as validateAllowedOrigins, t as getConfiguredAllowedOrigins } from "./allowed-origins-BTwJq7KO_CK2StJBU.mjs";
import { t as getSiteTitle } from "./site-title-LZX29S7Z_Cj_5zeXw.mjs";
import { t as getAuthMode } from "./mode-Z5P54O8N_dWGwNgFy.mjs";
import { n as createChallengeStore } from "./challenge-store-B4qputJv_BT8DtFfF.mjs";
import { r as sessionUnavailableError } from "./session-user-DKODifWP_BNtoqw0X.mjs";
import { n as createFirstAdmin } from "./setup-complete-BV2gYgP2_BL_WFzxW.mjs";
import { t as startUserSession } from "./start-user-session-C0PIWN4j_DG9JBAON.mjs";
import { t as getPasskeyConfig } from "./passkey-config-D10ec3Tn_CWj6470g.mjs";
import { t as SETUP_NONCE_COOKIE } from "./setup-nonce-z7BPn_4z_uZM8JmnW.mjs";
import "./dist_LzGx_Ytf.mjs";
import { t as createKyselyAdapter } from "./kysely_D1_3YPq9.mjs";
import { _ as secureCompare, g as registerPasskey, v as verifyRegistrationResponse } from "./passkey_DWL84CGs.mjs";
// node_modules/emdash/dist/astro/routes/api/setup/admin-verify.mjs
var admin_verify_exports = /* @__PURE__ */ __exportAll({
	POST: () => POST,
	prerender: () => false
});
var POST = async ({ cookies, request, locals, session }) => {
	const { emdash } = locals;
	if (!emdash?.db) return apiError("NOT_CONFIGURED", "EmDash is not initialized", 500);
	if (getAuthMode(emdash.config).type === "external") return apiError("NOT_SUPPORTED", "Users sign in through an external provider", 400);
	if (!session) return sessionUnavailableError();
	try {
		const options = new OptionsRepository(emdash.db);
		const setupComplete = await options.get("emdash:setup_complete");
		const isComplete = setupComplete === true || setupComplete === "true";
		const adapter = createKyselyAdapter(emdash.db);
		if (await adapter.countUsers() > 0) {
			if (isComplete) return apiError("SETUP_COMPLETE", "Setup already complete", 400);
			return apiError("ADMIN_EXISTS", "Admin user already exists", 400);
		}
		const setupState = await options.get("emdash:setup_state");
		if (!setupState || setupState.step !== "admin") return apiError("INVALID_STATE", "Invalid setup state. Please restart setup.", 400);
		const cookieNonce = cookies.get(SETUP_NONCE_COOKIE)?.value;
		if (!setupState.nonce || !cookieNonce || !secureCompare(cookieNonce, setupState.nonce)) return apiError("INVALID_STATE", "Setup session expired or tampered with. Please restart the admin step.", 400);
		if (!setupState.email) return apiError("INVALID_STATE", "Invalid setup state. Please restart setup.", 400);
		const body = await parseBody(request, setupAdminVerifyBody);
		if (isParseError(body)) return body;
		const url = new URL(request.url);
		const siteName = await getSiteTitle(options);
		const siteUrl = getPublicOrigin(url, emdash?.config);
		const passkeyConfig = getPasskeyConfig(url, siteName, siteUrl, validateAllowedOrigins(siteUrl, getConfiguredAllowedOrigins(emdash?.config)));
		const challengeStore = createChallengeStore(emdash.db);
		const verified = await verifyRegistrationResponse(passkeyConfig, body.credential, challengeStore);
		const user = await createFirstAdmin(emdash.db, {
			email: setupState.email,
			name: setupState.name ?? null
		});
		if (!user) return apiError("ADMIN_EXISTS", "Admin user already exists", 400);
		await registerPasskey(adapter, user.id, verified, "Setup passkey");
		await options.set("emdash:setup_complete", true);
		await startUserSession(emdash.db, session, user.id);
		await options.delete("emdash:setup_state");
		cookies.delete(SETUP_NONCE_COOKIE, { path: "/_emdash/" });
		return apiSuccess({
			success: true,
			user: {
				id: user.id,
				email: user.email,
				name: user.name,
				role: user.role
			}
		});
	} catch (error) {
		return handleError(error, "Failed to verify admin setup", "SETUP_VERIFY_ERROR");
	}
};
// \0virtual:astro:page:node_modules/emdash/dist/astro/routes/api/setup/admin-verify@_@mjs
var page = () => admin_verify_exports;
export { page };
