globalThis.process ??= {};
globalThis.process.env ??= {};
import { r as __exportAll } from "./rolldown-runtime_Dh9938uW.mjs";
import { t as OptionsRepository } from "./options-CMocxAku_CfE4A0Ie.mjs";
import { i as getPublicOrigin } from "./public-url-CwhQr_z1_CSLt4DkL.mjs";
import { n as apiSuccess, r as handleError, t as apiError } from "./error-DrLQblU6_CK_nxkYI.mjs";
import { n as parseBody, t as isParseError } from "./parse-rAzyg9TY_BoNOWn1k.mjs";
import { C as signupCompleteBody } from "./rooms-CHgqxEIb_BCTo5k1Z.mjs";
import { n as validateAllowedOrigins, t as getConfiguredAllowedOrigins } from "./allowed-origins-BTwJq7KO_CK2StJBU.mjs";
import { t as getSiteTitle } from "./site-title-LZX29S7Z_Cj_5zeXw.mjs";
import { n as createChallengeStore } from "./challenge-store-B4qputJv_BT8DtFfF.mjs";
import { r as sessionUnavailableError } from "./session-user-DKODifWP_BNtoqw0X.mjs";
import { t as startUserSession } from "./start-user-session-C0PIWN4j_DG9JBAON.mjs";
import { t as getPasskeyConfig } from "./passkey-config-D10ec3Tn_CWj6470g.mjs";
import { a as SignupError, l as completeSignup } from "./dist_LzGx_Ytf.mjs";
import { t as createKyselyAdapter } from "./kysely_D1_3YPq9.mjs";
import { g as registerPasskey, v as verifyRegistrationResponse } from "./passkey_DWL84CGs.mjs";
// node_modules/emdash/dist/astro/routes/api/auth/signup/complete.mjs
var complete_exports = /* @__PURE__ */ __exportAll({
	POST: () => POST,
	prerender: () => false
});
var POST = async ({ request, locals, session }) => {
	const { emdash } = locals;
	if (!emdash?.db) return apiError("NOT_CONFIGURED", "EmDash is not initialized", 500);
	if (!session) return sessionUnavailableError();
	try {
		const body = await parseBody(request, signupCompleteBody);
		if (isParseError(body)) return body;
		const adapter = createKyselyAdapter(emdash.db);
		const url = new URL(request.url);
		const siteName = await getSiteTitle(new OptionsRepository(emdash.db));
		const siteUrl = getPublicOrigin(url, emdash?.config);
		const passkeyConfig = getPasskeyConfig(url, siteName, siteUrl, validateAllowedOrigins(siteUrl, getConfiguredAllowedOrigins(emdash?.config)));
		const challengeStore = createChallengeStore(emdash.db);
		const verified = await verifyRegistrationResponse(passkeyConfig, body.credential, challengeStore);
		const user = await completeSignup(adapter, body.token, { name: body.name });
		await registerPasskey(adapter, user.id, verified, "Initial passkey");
		await startUserSession(emdash.db, session, user.id);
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
		if (error instanceof SignupError) return apiError(error.code.toUpperCase(), error.message, {
			invalid_token: 404,
			token_expired: 410,
			user_exists: 409,
			domain_not_allowed: 403
		}[error.code] ?? 400);
		return handleError(error, "Failed to complete signup", "SIGNUP_COMPLETE_ERROR");
	}
};
// \0virtual:astro:page:node_modules/emdash/dist/astro/routes/api/auth/signup/complete@_@mjs
var page = () => complete_exports;
export { page };
