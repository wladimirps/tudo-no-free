globalThis.process ??= {};
globalThis.process.env ??= {};
import { r as __exportAll } from "./rolldown-runtime_Dh9938uW.mjs";
import { t as OptionsRepository } from "./options-CMocxAku_CfE4A0Ie.mjs";
import { i as getPublicOrigin } from "./public-url-CwhQr_z1_CSLt4DkL.mjs";
import { n as apiSuccess, r as handleError, t as apiError } from "./error-DrLQblU6_CK_nxkYI.mjs";
import { n as parseBody, t as isParseError } from "./parse-rAzyg9TY_BoNOWn1k.mjs";
import { w as signupRegisterOptionsBody } from "./rooms-CHgqxEIb_BCTo5k1Z.mjs";
import { t as getSiteTitle } from "./site-title-LZX29S7Z_Cj_5zeXw.mjs";
import { n as createChallengeStore } from "./challenge-store-B4qputJv_BT8DtFfF.mjs";
import { t as getPasskeyConfig } from "./passkey-config-D10ec3Tn_CWj6470g.mjs";
import { o as ulid } from "./browser_BD95xKNi.mjs";
import { a as SignupError, b as validateSignupToken } from "./dist_LzGx_Ytf.mjs";
import { t as createKyselyAdapter } from "./kysely_D1_3YPq9.mjs";
import { l as generateRegistrationOptions } from "./passkey_DWL84CGs.mjs";
// node_modules/emdash/dist/astro/routes/api/auth/signup/register-options.mjs
var register_options_exports = /* @__PURE__ */ __exportAll({
	POST: () => POST,
	prerender: () => false
});
var POST = async ({ request, locals }) => {
	const { emdash } = locals;
	if (!emdash?.db) return apiError("NOT_CONFIGURED", "EmDash is not initialized", 500);
	try {
		const body = await parseBody(request, signupRegisterOptionsBody);
		if (isParseError(body)) return body;
		const signup = await validateSignupToken(createKyselyAdapter(emdash.db), body.token);
		const url = new URL(request.url);
		const passkeyConfig = getPasskeyConfig(url, await getSiteTitle(new OptionsRepository(emdash.db)), getPublicOrigin(url, emdash.config));
		const challengeStore = createChallengeStore(emdash.db);
		return apiSuccess({ options: await generateRegistrationOptions(passkeyConfig, {
			id: ulid(),
			email: signup.email,
			name: body.name || null
		}, [], challengeStore) });
	} catch (error) {
		if (error instanceof SignupError) return apiError(error.code.toUpperCase(), error.message, {
			invalid_token: 404,
			token_expired: 410,
			user_exists: 409,
			domain_not_allowed: 403
		}[error.code] ?? 400);
		return handleError(error, "Failed to generate registration options", "SIGNUP_REGISTER_OPTIONS_ERROR");
	}
};
// \0virtual:astro:page:node_modules/emdash/dist/astro/routes/api/auth/signup/register-options@_@mjs
var page = () => register_options_exports;
export { page };
