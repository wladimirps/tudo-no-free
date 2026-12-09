globalThis.process ??= {};
globalThis.process.env ??= {};
import { t as Role } from "./types-ndj-bYfi_DbRI2GJl.mjs";
import { F as unknown, I as url, M as string, T as object, m as boolean, p as array, u as _enum, w as number } from "./schemas_DgbRFmg0.mjs";
import { d as generateTokenWithHash, m as hashToken } from "./passkey_DWL84CGs.mjs";
import { n as sha256 } from "./sha2_Crn1rXGW.mjs";
import { i as encodeBase64urlNoPadding } from "./dist_yyQi1rcT.mjs";
// node_modules/@emdash-cms/auth/dist/oauth/providers/github.mjs
/**
* GitHub OAuth provider
*/
var gitHubUserSchema = object({
	id: number(),
	login: string(),
	name: string().nullable(),
	email: string().nullable(),
	avatar_url: string()
});
var gitHubEmailSchema = object({
	email: string(),
	primary: boolean(),
	verified: boolean()
});
var github = {
	name: "github",
	authorizeUrl: "https://github.com/login/oauth/authorize",
	tokenUrl: "https://github.com/login/oauth/access_token",
	userInfoUrl: "https://api.github.com/user",
	scopes: ["read:user", "user:email"],
	parseProfile(data) {
		const user = gitHubUserSchema.parse(data);
		return {
			id: String(user.id),
			email: user.email || "",
			name: user.name,
			avatarUrl: user.avatar_url,
			emailVerified: true
		};
	}
};
/**
* Fetch the user's primary email from GitHub
* (needed because email may not be returned in the basic user endpoint)
*/
async function fetchGitHubEmail(accessToken) {
	const response = await fetch("https://api.github.com/user/emails", { headers: {
		Authorization: `Bearer ${accessToken}`,
		Accept: "application/vnd.github+json",
		"X-GitHub-Api-Version": "2022-11-28",
		"User-Agent": "emdash-cms"
	} });
	if (!response.ok) throw new Error(`Failed to fetch GitHub emails: ${response.status}`);
	const json = await response.json();
	const primary = array(gitHubEmailSchema).parse(json).find((e) => e.primary && e.verified);
	if (!primary) throw new Error("No verified primary email found on GitHub account");
	return primary.email;
}
// node_modules/@emdash-cms/auth/dist/oauth/providers/google.mjs
/**
* Google OAuth provider (using OIDC)
*/
var googleUserSchema = object({
	sub: string(),
	email: string(),
	email_verified: boolean(),
	name: string(),
	picture: string()
});
var google = {
	name: "google",
	authorizeUrl: "https://accounts.google.com/o/oauth2/v2/auth",
	tokenUrl: "https://oauth2.googleapis.com/token",
	userInfoUrl: "https://openidconnect.googleapis.com/v1/userinfo",
	scopes: [
		"openid",
		"email",
		"profile"
	],
	parseProfile(data) {
		const user = googleUserSchema.parse(data);
		return {
			id: user.sub,
			email: user.email,
			name: user.name,
			avatarUrl: user.picture,
			emailVerified: user.email_verified
		};
	}
};
// node_modules/jose/dist/webapi/lib/buffer_utils.js
var encoder = new TextEncoder();
var decoder = new TextDecoder();
var strictDecoder = new TextDecoder("utf-8", { fatal: !0 });
function concat(...buffers) {
	const size = buffers.reduce((acc, { length }) => acc + length, 0), buf = new Uint8Array(size);
	let i = 0;
	for (const buffer of buffers) buf.set(buffer, i), i += buffer.length;
	return buf;
}
var NON_ASCII = /[^\x00-\x7f]/;
function encode(string) {
	if (typeof string == "string" && string.length >= 128) {
		if (NON_ASCII.test(string)) throw new TypeError("non-ASCII string encountered in encode()");
		return encoder.encode(string);
	}
	const bytes = new Uint8Array(string.length);
	for (let i = 0; i < string.length; i++) {
		const code = string.charCodeAt(i);
		if (code > 127) throw new TypeError("non-ASCII string encountered in encode()");
		bytes[i] = code;
	}
	return bytes;
}
function decodeBase64(encoded, url = !1) {
	if (Uint8Array.fromBase64) return Uint8Array.fromBase64(encoded, { alphabet: url ? "base64url" : "base64" });
	if (url) {
		if (encoded.includes("+") || encoded.includes("/")) throw new TypeError("Invalid base64url");
		encoded = encoded.replace(/-/g, "+").replace(/_/g, "/");
	}
	const binary = atob(encoded), bytes = new Uint8Array(binary.length);
	for (let i = 0; i < binary.length; i++) bytes[i] = binary.charCodeAt(i);
	return bytes;
}
// node_modules/jose/dist/webapi/util/errors.js
var JOSEError = class extends Error {
	static code = "ERR_JOSE_GENERIC";
	code = "ERR_JOSE_GENERIC";
	constructor(message, options) {
		super(message, options), this.name = this.constructor.name, Error.captureStackTrace?.(this, this.constructor);
	}
};
var JWTClaimValidationFailed = class extends JOSEError {
	static code = "ERR_JWT_CLAIM_VALIDATION_FAILED";
	code = "ERR_JWT_CLAIM_VALIDATION_FAILED";
	claim;
	reason;
	payload;
	constructor(message, payload, claim = "unspecified", reason = "unspecified") {
		super(message, { cause: {
			claim,
			reason,
			payload
		} }), this.claim = claim, this.reason = reason, this.payload = payload;
	}
};
var JWTExpired = class extends JOSEError {
	static code = "ERR_JWT_EXPIRED";
	code = "ERR_JWT_EXPIRED";
	claim;
	reason;
	payload;
	constructor(message, payload, claim = "unspecified", reason = "unspecified") {
		super(message, { cause: {
			claim,
			reason,
			payload
		} }), this.claim = claim, this.reason = reason, this.payload = payload;
	}
};
var JOSEAlgNotAllowed = class extends JOSEError {
	static code = "ERR_JOSE_ALG_NOT_ALLOWED";
	code = "ERR_JOSE_ALG_NOT_ALLOWED";
};
var JOSENotSupported = class extends JOSEError {
	static code = "ERR_JOSE_NOT_SUPPORTED";
	code = "ERR_JOSE_NOT_SUPPORTED";
};
var JWSInvalid = class extends JOSEError {
	static code = "ERR_JWS_INVALID";
	code = "ERR_JWS_INVALID";
};
var JWTInvalid = class extends JOSEError {
	static code = "ERR_JWT_INVALID";
	code = "ERR_JWT_INVALID";
};
var JWKSInvalid = class extends JOSEError {
	static code = "ERR_JWKS_INVALID";
	code = "ERR_JWKS_INVALID";
};
var JWKSNoMatchingKey = class extends JOSEError {
	static code = "ERR_JWKS_NO_MATCHING_KEY";
	code = "ERR_JWKS_NO_MATCHING_KEY";
	constructor(message = "no applicable key found in the JSON Web Key Set", options) {
		super(message, options);
	}
};
var JWKSMultipleMatchingKeys = class extends JOSEError {
	[Symbol.asyncIterator] = async function* () {};
	static code = "ERR_JWKS_MULTIPLE_MATCHING_KEYS";
	code = "ERR_JWKS_MULTIPLE_MATCHING_KEYS";
	constructor(message = "multiple matching keys found in the JSON Web Key Set", options) {
		super(message, options);
	}
};
var JWKSTimeout = class extends JOSEError {
	static code = "ERR_JWKS_TIMEOUT";
	code = "ERR_JWKS_TIMEOUT";
	constructor(message = "request timed out", options) {
		super(message, options);
	}
};
var JWSSignatureVerificationFailed = class extends JOSEError {
	static code = "ERR_JWS_SIGNATURE_VERIFICATION_FAILED";
	code = "ERR_JWS_SIGNATURE_VERIFICATION_FAILED";
	constructor(message = "signature verification failed", options) {
		super(message, options);
	}
};
// node_modules/jose/dist/webapi/util/base64url.js
var invalid = "The input to be decoded is not correctly encoded.";
function decode(input) {
	try {
		return decodeBase64(typeof input == "string" ? input : decoder.decode(input), !0);
	} catch (cause) {
		throw new TypeError(invalid, { cause });
	}
}
// node_modules/jose/dist/webapi/lib/validate.js
function isObject(input) {
	if (typeof input != "object" || input === null || Object.prototype.toString.call(input) !== "[object Object]") return !1;
	const prototype = Object.getPrototypeOf(input);
	return prototype === null || Object.getPrototypeOf(prototype) === null;
}
function isJwkSet(input) {
	return isObject(input) && Array.isArray(input.keys) && Array.from(input.keys).every(isObject);
}
function isDisjoint(...headers) {
	const parameters = /* @__PURE__ */ new Set();
	for (const header of headers) if (header) for (const parameter of Object.keys(header)) {
		if (parameters.has(parameter)) return !1;
		parameters.add(parameter);
	}
	return !0;
}
function decodeBase64url(value, label, ErrorClass) {
	try {
		return decode(value);
	} catch (cause) {
		throw new ErrorClass(`Failed to base64url decode the ${label}`, { cause });
	}
}
function encodeAsciiMember(value, label, ErrorClass) {
	try {
		return encode(value);
	} catch (cause) {
		throw new ErrorClass(`The ${label} is not a valid base64url string`, { cause });
	}
}
function parseJoseHeader(encodedProtectedHeader, ErrorClass, message) {
	let parsed;
	try {
		parsed = JSON.parse(strictDecoder.decode(decode(encodedProtectedHeader)));
	} catch (cause) {
		throw new ErrorClass(message, { cause });
	}
	if (!isObject(parsed)) throw new ErrorClass(message);
	return parsed;
}
var JWS_RECOGNIZED = {
	__proto__: null,
	b64: !0
};
function validateAlgorithms(option, algorithms) {
	if (algorithms !== void 0 && (!Array.isArray(algorithms) || algorithms.some((s) => typeof s != "string"))) throw new TypeError(`"${option}" option must be an array of strings`);
	return algorithms === void 0 ? void 0 : new Set(algorithms);
}
function validateCrit(Err, recognizedDefault, recognizedOption, protectedHeader, joseHeader) {
	if (joseHeader.crit !== void 0 && protectedHeader?.crit === void 0) throw new Err("\"crit\" (Critical) Header Parameter MUST be integrity protected");
	if (!protectedHeader || protectedHeader.crit === void 0) return [];
	if (!Array.isArray(protectedHeader.crit) || protectedHeader.crit.length === 0 || protectedHeader.crit.some((input) => typeof input != "string" || input.length === 0)) throw new Err("\"crit\" (Critical) Header Parameter MUST be an array of non-empty strings when present");
	const recognized = recognizedOption === void 0 ? recognizedDefault : {
		__proto__: null,
		...recognizedOption,
		...recognizedDefault
	};
	for (const parameter of protectedHeader.crit) {
		if (!(parameter in recognized)) throw new JOSENotSupported(`Extension Header Parameter "${parameter}" is not recognized`);
		if (!Object.hasOwn(joseHeader, parameter) || joseHeader[parameter] === void 0) throw new Err(`Extension Header Parameter "${parameter}" is missing`);
		if (recognized[parameter] && (!Object.hasOwn(protectedHeader, parameter) || protectedHeader[parameter] === void 0)) throw new Err(`Extension Header Parameter "${parameter}" MUST be integrity protected`);
	}
	return protectedHeader.crit;
}
function validateB64(protectedHeader, extensions) {
	if (extensions.includes("b64")) {
		const b64 = protectedHeader.b64;
		if (typeof b64 != "boolean") throw new JWSInvalid("The \"b64\" (base64url-encode payload) Header Parameter must be a boolean");
		return b64;
	}
	return !0;
}
// node_modules/jose/dist/webapi/lib/key.js
var tag = (key) => key[Symbol.toStringTag];
var jwkMatchesOp = (entry, key, usage) => {
	const { alg } = entry;
	if (key.use !== void 0) {
		const expected = usage === "sign" || usage === "verify" ? "sig" : "enc";
		if (key.use !== expected) throw new TypeError(`Invalid key for this operation, its "use" must be "${expected}" when present`);
	}
	if (key.kty === "AKP" && key.alg === void 0) throw new TypeError("missing \"alg\" (Algorithm) Parameter value");
	if (key.alg !== void 0 && key.alg !== alg) throw new TypeError(`Invalid key for this operation, its "alg" must be "${alg}" when present`);
	if (Array.isArray(key.key_ops)) {
		const expectedKeyOp = usage === "encrypt" || usage === "decrypt" ? entry.ops?.[usage === "encrypt" ? 0 : 1] : usage;
		if (expectedKeyOp && !key.key_ops.includes(expectedKeyOp)) throw new TypeError(`Invalid key for this operation, its "key_ops" must include "${expectedKeyOp}" when present`);
	}
};
async function prepareKey(entry, key, usage) {
	const { alg, secret } = entry, requiresPrivateKey = usage === "decrypt" || usage === "sign";
	if (secret && key instanceof Uint8Array) return key;
	let normalized, keyObject;
	if (isObject(key)) {
		if (normalized = normalizeJwk(key), typeof normalized.kty != "string") throw invalidKeyType(alg, key, secret);
		if (!(secret ? normalized.kty === "oct" && typeof normalized.k == "string" : normalized.kty !== "oct" && (requiresPrivateKey ? normalized.kty === "AKP" && typeof normalized.priv == "string" || typeof normalized.d == "string" : normalized.d === void 0 && normalized.priv === void 0))) throw new TypeError(secret ? "JSON Web Key for symmetric algorithms must have JWK \"kty\" (Key Type) equal to \"oct\" and the JWK \"k\" (Key Value) present" : `JSON Web Key for this operation must be a ${requiresPrivateKey ? "private" : "public"} JWK`);
		if (jwkMatchesOp(entry, normalized, usage), normalized.kty === "oct") return decode(normalized.k);
		if (!Object.isFrozen(key)) {
			const { key_ops } = key;
			Array.isArray(key_ops) && Object.freeze(key_ops), Object.freeze(key);
		}
	} else {
		if (!isKeyLike(key)) throw invalidKeyType(alg, key, secret);
		const expectedType = secret ? "secret" : requiresPrivateKey ? "private" : "public";
		if (key.type !== expectedType && (secret || [
			"secret",
			"public",
			"private"
		].includes(key.type))) throw new TypeError(`${tag(key)} instances must be of type "${expectedType}" for the ${alg} algorithm`);
		if (isCryptoKey(key)) return key;
		if (keyObject = key, keyObject.type === "secret") return keyObject.export();
	}
	cache ||= /* @__PURE__ */ new WeakMap();
	const cacheKey = key;
	let cached = cache.get(cacheKey);
	if (cached?.[alg]) return cached[alg];
	if (cached || cache.set(cacheKey, cached = {}), keyObject && typeof keyObject.toCryptoKey == "function") {
		const isPublic = keyObject.type === "public", crv = nist[keyObject.asymmetricKeyDetails?.namedCurve], params = entry.resolve?.({
			crv,
			asymmetricKeyType: keyObject.asymmetricKeyType
		}) ?? entry.subtle;
		return cached[alg] = keyObject.toCryptoKey(params, isPublic, entry.usages[isPublic ? 0 : 1]);
	}
	return normalized ??= keyObject.export({ format: "jwk" }), normalized.alg = alg, cached[alg] = await jwkToKey(entry, normalized);
}
var cache;
var nist = {
	__proto__: null,
	prime256v1: "P-256",
	secp384r1: "P-384",
	secp521r1: "P-521"
};
var isCryptoKey = (key) => {
	if (key?.[Symbol.toStringTag] === "CryptoKey") return !0;
	try {
		return key instanceof CryptoKey;
	} catch {
		return !1;
	}
};
var isKeyObject = (key) => key?.[Symbol.toStringTag] === "KeyObject";
var isKeyLike = (key) => isCryptoKey(key) || isKeyObject(key);
function message(msg, actual, ...types) {
	if (types.length > 2) {
		const last = types.pop();
		msg += `one of type ${types.join(", ")}, or ${last}.`;
	} else types.length === 2 ? msg += `one of type ${types[0]} or ${types[1]}.` : msg += `of type ${types[0]}.`;
	return actual == null ? msg += ` Received ${actual}` : typeof actual == "function" && actual.name ? msg += ` Received function ${actual.name}` : typeof actual == "object" && actual != null && actual.constructor?.name && (msg += ` Received an instance of ${actual.constructor.name}`), msg;
}
function invalidKeyType(alg, actual, secret) {
	const types = [
		"CryptoKey",
		"KeyObject",
		"JSON Web Key"
	];
	return secret && types.push("Uint8Array"), new TypeError(message(`Key for the ${alg} algorithm must be `, actual, ...types));
}
var unusable = (name, prop = "algorithm.name") => /* @__PURE__ */ new TypeError(`CryptoKey does not support this operation, its ${prop} must be ${name}`);
function checkUsage(key, usage) {
	if (usage && !key.usages.includes(usage)) throw new TypeError(`CryptoKey does not support this operation, its usages must include ${usage}.`);
}
function checkModulusLength(alg, key) {
	const { modulusLength } = key.algorithm;
	if (typeof modulusLength != "number" || modulusLength < 2048) throw new TypeError(`${alg} requires key modulusLength to be 2048 bits or larger`);
}
function checkCryptoKey(key, expected, usage) {
	const algorithm = key.algorithm;
	if (algorithm.name !== expected.name) throw unusable(expected.name);
	if (expected.hash && algorithm.hash?.name !== expected.hash) throw unusable(expected.hash, "algorithm.hash");
	if (expected.namedCurve && algorithm.namedCurve !== expected.namedCurve) throw unusable(expected.namedCurve, "algorithm.namedCurve");
	if (expected.length !== void 0 && algorithm.length !== expected.length) throw unusable(expected.length, "algorithm.length");
	checkUsage(key, usage);
}
function snapshotJwk(jwk) {
	return {
		__proto__: null,
		...jwk
	};
}
function normalizeJwk(jwk) {
	const normalized = snapshotJwk(jwk);
	if (normalized.ext !== void 0 && typeof normalized.ext != "boolean") throw new TypeError("\"ext\" (Extractable) Parameter must be a boolean");
	if (normalized.key_ops !== void 0) {
		const value = normalized.key_ops, keyOps = Array.isArray(value) ? [...value] : void 0;
		if (!keyOps || keyOps.some((operation) => typeof operation != "string") || new Set(keyOps).size !== keyOps.length) throw new TypeError("\"key_ops\" (Key Operations) Parameter must be an array of unique strings");
		normalized.key_ops = keyOps;
	}
	return normalized;
}
async function jwkToKey(entry, jwk, extractable) {
	if (!entry.kty.includes(jwk.kty)) throw new JOSENotSupported("Invalid or unsupported JWK \"alg\" (Algorithm) Parameter value");
	const algorithm = entry.resolve?.({
		kty: jwk.kty,
		crv: jwk.crv
	}) ?? entry.subtle, isPrivate = !!(jwk.d || jwk.priv), keyData = {
		...jwk,
		ext: extractable ?? jwk.ext
	};
	return keyData.kty !== "AKP" && delete keyData.alg, delete keyData.use, crypto.subtle.importKey("jwk", keyData, algorithm, keyData.ext ?? !isPrivate, jwk.key_ops ?? entry.usages[isPrivate ? 1 : 0]);
}
async function rawKey(key, expected, usage, extractable = !1) {
	return key instanceof Uint8Array && (key = await crypto.subtle.importKey("raw", key, expected, extractable, [usage])), checkCryptoKey(key, expected, usage), key;
}
// node_modules/jose/dist/webapi/lib/key_descriptor.js
function table(entries) {
	const out = { __proto__: null };
	for (const alg in entries) out[alg] = {
		...entries[alg],
		alg
	};
	return out;
}
// node_modules/jose/dist/webapi/lib/jws_algorithms.js
var sig = [["verify"], ["sign"]];
function hmac(bits) {
	const subtle = {
		name: "HMAC",
		hash: `SHA-${bits}`
	};
	return {
		kty: ["oct"],
		secret: !0,
		subtle,
		signing: subtle,
		usages: sig
	};
}
function rsa(bits, saltLength) {
	const subtle = {
		name: saltLength ? "RSA-PSS" : "RSASSA-PKCS1-v1_5",
		hash: `SHA-${bits}`
	};
	return {
		kty: ["RSA"],
		subtle,
		signing: saltLength ? {
			...subtle,
			saltLength
		} : subtle,
		usages: sig,
		minRsaBits: 2048
	};
}
function ecdsa(crv, bits) {
	return {
		kty: ["EC"],
		crv,
		rawKeyFormats: ["raw"],
		subtle: {
			name: "ECDSA",
			namedCurve: crv
		},
		signing: {
			name: "ECDSA",
			hash: `SHA-${bits}`
		},
		usages: sig
	};
}
function eddsa() {
	const subtle = { name: "Ed25519" };
	return {
		kty: ["OKP"],
		crv: "Ed25519",
		rawKeyFormats: ["raw"],
		subtle,
		signing: subtle,
		usages: sig
	};
}
function mldsa(parameterSet) {
	const subtle = { name: `ML-DSA-${parameterSet}` };
	return {
		kty: ["AKP"],
		rawKeyFormats: ["raw-public", "raw-seed"],
		subtle,
		signing: subtle,
		usages: sig
	};
}
var JWS = table({
	HS256: hmac(256),
	HS384: hmac(384),
	HS512: hmac(512),
	RS256: rsa(256),
	RS384: rsa(384),
	RS512: rsa(512),
	PS256: rsa(256, 32),
	PS384: rsa(384, 48),
	PS512: rsa(512, 64),
	ES256: ecdsa("P-256", 256),
	ES384: ecdsa("P-384", 384),
	ES512: ecdsa("P-521", 512),
	EdDSA: eddsa(),
	Ed25519: eddsa(),
	"ML-DSA-44": mldsa(44),
	"ML-DSA-65": mldsa(65),
	"ML-DSA-87": mldsa(87)
});
function jwsAlgorithm(alg) {
	const entry = typeof alg == "string" ? JWS[alg] : void 0;
	if (!entry) throw new JOSENotSupported(`alg ${alg} is not supported either by JOSE or your javascript runtime`);
	return entry;
}
// node_modules/jose/dist/webapi/lib/jws_verify.js
function prepareVerify(options) {
	return [options && validateAlgorithms("algorithms", options.algorithms), options?.crit];
}
function parseProtectedHeader(encodedProtectedHeader) {
	return encodedProtectedHeader === void 0 ? {} : parseJoseHeader(encodedProtectedHeader, JWSInvalid, "JWS Protected Header is invalid");
}
function encodeCompactUnencodedPayload(payload) {
	try {
		return encode(payload);
	} catch (cause) {
		throw new JWSInvalid("JWS Compact Serialization payload must use only ASCII characters", { cause });
	}
}
async function verifySignature(jws, shared, key, encodeUnencodedPayload, parsedProtected) {
	const { protected: encodedProtectedHeader, header, payload: inputPayload } = jws, protectedHeader = parsedProtected ?? parseProtectedHeader(encodedProtectedHeader);
	if (!isDisjoint(protectedHeader, header)) throw new JWSInvalid("JWS Protected and JWS Unprotected Header Parameter names must be disjoint");
	const joseHeader = {
		...protectedHeader,
		...header
	}, b64 = validateB64(protectedHeader, validateCrit(JWSInvalid, JWS_RECOGNIZED, shared[1], protectedHeader, joseHeader)), { alg } = joseHeader;
	if (typeof alg != "string" || !alg) throw new JWSInvalid("JWS \"alg\" (Algorithm) Header Parameter missing or invalid");
	if (shared[0] && !shared[0].has(alg)) throw new JOSEAlgNotAllowed("\"alg\" (Algorithm) Header Parameter value not allowed");
	if (b64) {
		if (typeof inputPayload != "string") throw new JWSInvalid("JWS Payload must be a string");
	} else if (typeof inputPayload != "string" && !(inputPayload instanceof Uint8Array)) throw new JWSInvalid("JWS Payload must be a string or an Uint8Array instance");
	const signingPayload = b64 || typeof inputPayload != "string" ? inputPayload : encodeUnencodedPayload(inputPayload);
	let resolvedKey = !1;
	typeof key == "function" && (key = await key(protectedHeader, jws), resolvedKey = !0);
	const entry = jwsAlgorithm(alg), signingInput = concat(encodedProtectedHeader !== void 0 ? encode(encodedProtectedHeader) : /* @__PURE__ */ new Uint8Array(), encode("."), typeof signingPayload == "string" ? shared[2] ??= encodeAsciiMember(signingPayload, "payload", JWSInvalid) : signingPayload), signature = decodeBase64url(jws.signature, "signature", JWSInvalid), verificationKey = await prepareKey(entry, key, "verify"), cryptoKey = await rawKey(verificationKey, entry.subtle, "verify");
	entry.minRsaBits && checkModulusLength(entry.alg, cryptoKey);
	let verified = !1;
	try {
		verified = await crypto.subtle.verify(entry.signing, cryptoKey, signature, signingInput);
	} catch (cause) {
		throw new JWSSignatureVerificationFailed(void 0, { cause });
	}
	if (!verified) throw new JWSSignatureVerificationFailed();
	const result = { payload: typeof signingPayload == "string" ? decodeBase64url(signingPayload, "payload", JWSInvalid) : signingPayload };
	return encodedProtectedHeader !== void 0 && (result.protectedHeader = protectedHeader), header !== void 0 && (result.unprotectedHeader = header), resolvedKey ? [{
		...result,
		key: verificationKey
	}, b64] : [result, b64];
}
async function verifyCompact(jws, shared, key) {
	if (jws instanceof Uint8Array && (jws = decoder.decode(jws)), typeof jws != "string") throw new JWSInvalid("Compact JWS must be a string or Uint8Array");
	const { 0: protectedHeader, 1: payload, 2: signature, length } = jws.split(".");
	if (length !== 3) throw new JWSInvalid("Invalid Compact JWS");
	return verifySignature({
		payload,
		protected: protectedHeader,
		signature
	}, shared, key, encodeCompactUnencodedPayload);
}
// node_modules/jose/dist/webapi/lib/jwt_claims_set.js
var epoch = (date) => Math.floor(date.getTime() / 1e3);
var multipliers = {
	s: 1,
	m: 60,
	h: 3600,
	d: 86400,
	w: 604800,
	y: 31557600
};
var REGEX = /^(\+|\-)? ?(\d+|\d+\.\d+) ?(seconds?|secs?|s|minutes?|mins?|m|hours?|hrs?|h|days?|d|weeks?|w|years?|yrs?|y)(?: (ago|from now))?$/i;
var checkFailed = "check_failed";
function invalidDuration() {
	throw new TypeError("Invalid time period format");
}
function secs(str) {
	typeof str != "string" && invalidDuration();
	const matched = REGEX.exec(str);
	(!matched || matched[4] && matched[1]) && invalidDuration();
	const value = parseFloat(matched[2]), durationSeconds = Math.round(value * multipliers[matched[3][0].toLowerCase()]);
	return Number.isFinite(durationSeconds) || invalidDuration(), matched[1] === "-" || matched[4]?.toLowerCase() === "ago" ? -durationSeconds : durationSeconds;
}
function validateInput(label, input) {
	if (!Number.isFinite(input)) throw new TypeError(`Invalid ${label} input`);
	return input;
}
var normalizeTyp = (value) => {
	const normalized = value.toLowerCase();
	return value.includes("/") ? normalized : `application/${normalized}`;
};
var checkAudiencePresence = (audPayload, audOption) => {
	if (typeof audOption == "string") audOption = [audOption];
	else if (!Array.isArray(audOption)) return !1;
	return typeof audPayload == "string" ? audOption.includes(audPayload) : Array.isArray(audPayload) ? audOption.some((aud) => typeof aud == "string" && audPayload.includes(aud)) : !1;
};
function validateNumericDate(claimsSet, claim, required = !1) {
	const value = claimsSet[claim];
	if (!(value === void 0 && !required)) {
		if (typeof value != "number") throw new JWTClaimValidationFailed(`"${claim}" claim must be a number`, claimsSet, claim, "invalid");
		return value;
	}
}
function unexpectedClaim(claimsSet, claim) {
	throw new JWTClaimValidationFailed(`unexpected "${claim}" claim value`, claimsSet, claim, checkFailed);
}
function validateClaimsSet(protectedHeader, claimsSetBytes, options = {}) {
	let claimsSet;
	try {
		claimsSet = JSON.parse(strictDecoder.decode(claimsSetBytes));
	} catch (cause) {
		throw new JWTInvalid("JWT Claims Set must be a top-level JSON object", { cause });
	}
	if (!isObject(claimsSet)) throw new JWTInvalid("JWT Claims Set must be a top-level JSON object");
	const { typ } = options;
	if (typ !== void 0 && (typeof protectedHeader.typ != "string" || normalizeTyp(protectedHeader.typ) !== normalizeTyp(typ))) throw new JWTClaimValidationFailed("unexpected \"typ\" JWT header value", claimsSet, "typ", checkFailed);
	const { requiredClaims = [], issuer, subject, audience, maxTokenAge } = options, presenceCheck = [...requiredClaims];
	maxTokenAge !== void 0 && presenceCheck.push("iat"), audience !== void 0 && presenceCheck.push("aud"), subject !== void 0 && presenceCheck.push("sub"), issuer !== void 0 && presenceCheck.push("iss");
	for (const claim of new Set(presenceCheck.reverse())) if (!Object.hasOwn(claimsSet, claim)) throw new JWTClaimValidationFailed(`missing required "${claim}" claim`, claimsSet, claim, "missing");
	issuer !== void 0 && !(Array.isArray(issuer) ? issuer : [issuer]).includes(claimsSet.iss) && unexpectedClaim(claimsSet, "iss"), subject !== void 0 && claimsSet.sub !== subject && unexpectedClaim(claimsSet, "sub"), audience !== void 0 && !checkAudiencePresence(claimsSet.aud, audience) && unexpectedClaim(claimsSet, "aud");
	const { clockTolerance } = options;
	let tolerance = 0;
	if (typeof clockTolerance == "string") tolerance = secs(clockTolerance);
	else if (clockTolerance !== void 0) {
		if (typeof clockTolerance != "number") throw new TypeError("Invalid clockTolerance option type");
		tolerance = clockTolerance;
	}
	if (validateInput("clockTolerance option", tolerance), tolerance < 0) throw new TypeError("Invalid clockTolerance option input");
	const { currentDate } = options, now = validateInput("currentDate option", epoch(currentDate === void 0 ? /* @__PURE__ */ new Date() : currentDate)), iat = validateNumericDate(claimsSet, "iat", maxTokenAge !== void 0), nbf = validateNumericDate(claimsSet, "nbf");
	if (nbf !== void 0 && nbf > now + tolerance) throw new JWTClaimValidationFailed("\"nbf\" claim timestamp check failed", claimsSet, "nbf", checkFailed);
	const exp = validateNumericDate(claimsSet, "exp");
	if (exp !== void 0 && exp <= now - tolerance) throw new JWTExpired("\"exp\" claim timestamp check failed", claimsSet, "exp", checkFailed);
	if (maxTokenAge !== void 0) {
		const age = now - iat, max = validateInput("maxTokenAge option", typeof maxTokenAge == "number" ? maxTokenAge : secs(maxTokenAge));
		if (max < 0) throw new TypeError("Invalid maxTokenAge option input");
		if (age - tolerance > max) throw new JWTExpired("\"iat\" claim timestamp check failed (too far in the past)", claimsSet, "iat", checkFailed);
		if (age < -tolerance) throw new JWTClaimValidationFailed("\"iat\" claim timestamp check failed (it should be in the past)", claimsSet, "iat", checkFailed);
	}
	return claimsSet;
}
// node_modules/jose/dist/webapi/jwt/verify.js
async function jwtVerify(jwt, key, options) {
	const [verified, b64] = await verifyCompact(jwt, prepareVerify(options), key);
	if (!b64) throw new JWTInvalid("JWTs MUST NOT use unencoded payload");
	const payload = validateClaimsSet(verified.protectedHeader, verified.payload, options);
	return {
		...verified,
		payload
	};
}
// node_modules/jose/dist/webapi/jwks/local.js
function isUsableJWK(jwk, entry, alg, kid) {
	const { kty, key_ops: keyOps, ext, kid: jwkKid, alg: jwkAlg, use, crv } = jwk;
	return (ext === void 0 || typeof ext == "boolean") && (keyOps === void 0 || Array.isArray(keyOps) && keyOps.every((operation, index) => typeof operation == "string" && keyOps.indexOf(operation) === index) && keyOps.includes("verify")) && entry.kty.includes(kty) && (kid === void 0 || typeof kid == "string" && kid === jwkKid) && (jwkAlg === void 0 ? kty !== "AKP" : alg === jwkAlg) && (use === void 0 || use === "sig") && (!entry.crv || crv === entry.crv);
}
async function importWithAlgCache(cache, jwk, entry) {
	const cached = cache.get(jwk) || cache.set(jwk, {}).get(jwk), { alg } = entry;
	if (cached[alg] === void 0) {
		const pending = jwkToKey(entry, jwk, !0).then((key) => {
			if (key.type !== "public") throw new JWKSInvalid("JSON Web Key Set members must be public keys");
			return cached[alg] = key, key;
		}).catch((error) => {
			throw cached[alg] === pending && delete cached[alg], error;
		});
		cached[alg] = pending;
	}
	return cached[alg];
}
function createLocalJWKSet(jwks) {
	let snapshot;
	try {
		snapshot = structuredClone(jwks);
	} catch (cause) {
		throw new JWKSInvalid("JSON Web Key Set malformed", { cause });
	}
	if (!isJwkSet(snapshot)) throw new JWKSInvalid("JSON Web Key Set malformed");
	const metadata = snapshot.keys.map((jwk) => {
		const normalized = snapshotJwk(jwk);
		return Array.isArray(normalized.key_ops) && (normalized.key_ops = [...normalized.key_ops]), normalized;
	}), cached = /* @__PURE__ */ new WeakMap();
	return Object.defineProperty(async (protectedHeader, token) => {
		const { alg, kid } = {
			...protectedHeader,
			...token?.header
		}, entry = typeof alg == "string" ? JWS[alg] : void 0;
		if (!entry || entry.secret) throw new JOSENotSupported("Unsupported \"alg\" value for a JSON Web Key Set");
		const candidates = snapshot.keys.filter((_, index) => isUsableJWK(metadata[index], entry, alg, kid)), { 0: jwk, length } = candidates;
		if (!length) throw new JWKSNoMatchingKey();
		if (length !== 1) {
			const error = new JWKSMultipleMatchingKeys();
			throw error[Symbol.asyncIterator] = async function* () {
				for (const jwk2 of candidates) try {
					yield await importWithAlgCache(cached, jwk2, entry);
				} catch {}
			}, error;
		}
		return importWithAlgCache(cached, jwk, entry);
	}, "jwks", { value: () => structuredClone(snapshot) });
}
// node_modules/jose/dist/webapi/jwks/remote.js
function isCloudflareWorkers() {
	return typeof WebSocketPair < "u" || typeof navigator < "u" && navigator.userAgent === "Cloudflare-Workers" || typeof EdgeRuntime < "u" && EdgeRuntime === "vercel";
}
var USER_AGENT;
(typeof navigator > "u" || !navigator.userAgent?.startsWith?.("Mozilla/5.0 ")) && (USER_AGENT = "jose/v6.3.0");
var customFetch = /* @__PURE__ */ Symbol();
async function fetchJwks(url, headers, signal, fetchImpl = fetch) {
	const response = await fetchImpl(url, {
		method: "GET",
		signal,
		redirect: "manual",
		headers
	}).catch((err) => {
		throw err.name === "TimeoutError" ? new JWKSTimeout(void 0, { cause: err }) : err;
	});
	if (response.status !== 200) throw new JOSEError("Expected 200 OK from the JSON Web Key Set HTTP response");
	try {
		return await response.json();
	} catch (cause) {
		throw signal.aborted ? new JWKSTimeout(void 0, { cause }) : new JOSEError("Failed to parse the JSON Web Key Set HTTP response as JSON", { cause });
	}
}
var jwksCache = /* @__PURE__ */ Symbol();
function isFreshFor(timestamp, duration) {
	return Number.isFinite(timestamp) && Date.now() < timestamp + duration;
}
function validateDuration(value, fallback, option) {
	if (Number.isNaN(value)) throw new TypeError(`"${option}" option must not be NaN`);
	if (typeof value == "number" && value < 0) throw new TypeError(`"${option}" option must not be negative`);
	return typeof value == "number" ? value : fallback;
}
function createRemoteJWKSet(url, options) {
	if (!(url instanceof URL)) throw new TypeError("url must be an instance of URL");
	const href = new URL(url.href).href, opts = options ?? {}, timeoutOption = opts.timeoutDuration;
	if (typeof timeoutOption == "number" && (!Number.isInteger(timeoutOption) || timeoutOption < 0)) throw new TypeError("\"timeoutDuration\" option must be a non-negative integer");
	const timeoutDuration = typeof timeoutOption == "number" ? timeoutOption : 5e3, cooldownDuration = validateDuration(opts.cooldownDuration, 3e4, "cooldownDuration"), cacheMaxAge = validateDuration(opts.cacheMaxAge, 6e5, "cacheMaxAge"), headers = new Headers(opts.headers);
	USER_AGENT && !headers.has("User-Agent") && headers.set("User-Agent", USER_AGENT), headers.has("accept") || headers.set("accept", "application/json, application/jwk-set+json");
	const fetchImpl = opts[customFetch], cache = opts[jwksCache];
	let jwksTimestamp, pendingFetch, reloadSequence = 0, appliedSequence = 0, local;
	if (cache && typeof cache == "object") {
		const { uat, jwks } = cache;
		isFreshFor(uat, cacheMaxAge) && isJwkSet(jwks) && (jwksTimestamp = uat, local = createLocalJWKSet(jwks));
	}
	const reload = async () => {
		if (pendingFetch && isCloudflareWorkers() && (pendingFetch = void 0), !pendingFetch) {
			const sequence = ++reloadSequence, current = pendingFetch = fetchJwks(href, headers, AbortSignal.timeout(timeoutDuration), fetchImpl).then((json) => {
				const next = createLocalJWKSet(json);
				if (sequence <= appliedSequence) return;
				local = next;
				const updatedAt = Date.now();
				cache && (cache.uat = updatedAt, cache.jwks = json), jwksTimestamp = updatedAt, appliedSequence = sequence;
			}).finally(() => {
				pendingFetch === current && (pendingFetch = void 0);
			});
		}
		await pendingFetch;
	};
	return Object.defineProperties(async (protectedHeader, token) => {
		(!local || !isFreshFor(jwksTimestamp, cacheMaxAge)) && await reload();
		try {
			return await local(protectedHeader, token);
		} catch (err) {
			if (err instanceof JWKSNoMatchingKey && !isFreshFor(jwksTimestamp, cooldownDuration)) return await reload(), local(protectedHeader, token);
			throw err;
		}
	}, {
		coolingDown: {
			get: () => isFreshFor(jwksTimestamp, cooldownDuration),
			enumerable: !0
		},
		fresh: {
			get: () => isFreshFor(jwksTimestamp, cacheMaxAge),
			enumerable: !0
		},
		reload: {
			value: reload,
			enumerable: !0
		},
		reloading: {
			get: () => !!pendingFetch,
			enumerable: !0
		},
		jwks: {
			value: () => local?.jwks(),
			enumerable: !0
		}
	});
}
// node_modules/@emdash-cms/auth/dist/index.mjs
/**
* Configuration schema for @emdash-cms/auth
*/
/** Matches http(s) scheme at start of URL */
var HTTP_SCHEME_RE = /^https?:\/\//i;
/** Validates that a URL string uses http or https scheme. Rejects javascript:/data: URI XSS vectors. */
var httpUrl = url().refine((url) => HTTP_SCHEME_RE.test(url), "URL must use http or https");
/**
* OAuth provider configuration
*/
var oauthProviderSchema = object({
	clientId: string(),
	clientSecret: string()
});
object({
	secret: string().min(32, "Auth secret must be at least 32 characters"),
	passkeys: object({
		rpName: string(),
		rpId: string().optional()
	}).optional(),
	selfSignup: object({
		domains: array(string()),
		defaultRole: _enum([
			"subscriber",
			"contributor",
			"author"
		]).default("contributor")
	}).optional(),
	oauth: object({
		github: oauthProviderSchema.optional(),
		google: oauthProviderSchema.optional()
	}).optional(),
	provider: object({
		enabled: boolean(),
		issuer: httpUrl.optional()
	}).optional(),
	sso: object({ enabled: boolean() }).optional(),
	session: object({
		maxAge: number().default(2592e3),
		sliding: boolean().default(true)
	}).optional()
});
/**
* Permission definitions with minimum role required
*/
var Permissions = {
	"content:read": Role.SUBSCRIBER,
	"content:read_drafts": Role.CONTRIBUTOR,
	"content:create": Role.CONTRIBUTOR,
	"content:edit_own_drafts": Role.CONTRIBUTOR,
	"content:edit_own": Role.AUTHOR,
	"content:edit_any": Role.EDITOR,
	"content:delete_own": Role.AUTHOR,
	"content:delete_any": Role.EDITOR,
	"content:delete_permanent": Role.ADMIN,
	"content:publish_own": Role.AUTHOR,
	"content:publish_any": Role.EDITOR,
	"media:read": Role.SUBSCRIBER,
	"media:upload": Role.CONTRIBUTOR,
	"media:edit_own": Role.AUTHOR,
	"media:edit_any": Role.EDITOR,
	"media:delete_own": Role.AUTHOR,
	"media:delete_any": Role.EDITOR,
	"taxonomies:read": Role.SUBSCRIBER,
	"taxonomies:manage": Role.EDITOR,
	"comments:read": Role.SUBSCRIBER,
	"comments:moderate": Role.EDITOR,
	"comments:delete": Role.ADMIN,
	"comments:settings": Role.ADMIN,
	"editorial:comment": Role.CONTRIBUTOR,
	"editorial:manage": Role.EDITOR,
	"menus:read": Role.SUBSCRIBER,
	"menus:manage": Role.EDITOR,
	"bylines:read": Role.SUBSCRIBER,
	"bylines:manage": Role.EDITOR,
	"widgets:read": Role.SUBSCRIBER,
	"widgets:manage": Role.EDITOR,
	"sections:read": Role.SUBSCRIBER,
	"sections:manage": Role.EDITOR,
	"redirects:read": Role.EDITOR,
	"redirects:manage": Role.ADMIN,
	"users:read": Role.ADMIN,
	"users:invite": Role.ADMIN,
	"users:manage": Role.ADMIN,
	"settings:read": Role.EDITOR,
	"settings:manage": Role.ADMIN,
	"schema:read": Role.EDITOR,
	"schema:manage": Role.ADMIN,
	"plugins:read": Role.EDITOR,
	"plugins:manage": Role.ADMIN,
	"import:execute": Role.ADMIN,
	"backups:manage": Role.ADMIN,
	"transfer:export": Role.ADMIN,
	"transfer:import": Role.ADMIN,
	"updates:read": Role.ADMIN,
	"search:read": Role.SUBSCRIBER,
	"search:manage": Role.ADMIN,
	"auth:manage_own_credentials": Role.SUBSCRIBER,
	"auth:manage_connections": Role.ADMIN
};
/**
* Check if a user has a specific permission
*/
function hasPermission(user, permission) {
	if (!user) return false;
	return user.role >= Permissions[permission];
}
/**
* Check if user can perform action on a resource they own
*/
function canActOnOwn(user, ownerId, ownPermission, anyPermission) {
	if (!user) return false;
	if (ownerId !== "" && user.id === ownerId) return hasPermission(user, ownPermission);
	return hasPermission(user, anyPermission);
}
/**
* Minimum role required for each API token scope.
*
* This is the authoritative mapping between the two authorization systems
* (RBAC roles and API token scopes). When issuing a token, the granted
* scopes must be intersected with the scopes allowed by the user's role.
*/
var SCOPE_MIN_ROLE = {
	"content:read": Role.SUBSCRIBER,
	"content:write": Role.CONTRIBUTOR,
	"media:read": Role.SUBSCRIBER,
	"media:write": Role.CONTRIBUTOR,
	"schema:read": Role.EDITOR,
	"schema:write": Role.ADMIN,
	"taxonomies:manage": Role.EDITOR,
	"menus:manage": Role.EDITOR,
	"settings:read": Role.EDITOR,
	"settings:manage": Role.ADMIN,
	"mcp:tools": Role.ADMIN,
	"transfer:export": Role.ADMIN,
	"transfer:analyze": Role.ADMIN,
	"transfer:execute": Role.ADMIN,
	admin: Role.ADMIN
};
/**
* Return the maximum set of API token scopes a given role level may hold.
*
* Used at token issuance time (device flow, authorization code exchange)
* to enforce: effective_scopes = requested_scopes ∩ scopesForRole(role).
*/
function scopesForRole(role) {
	return Object.entries(SCOPE_MIN_ROLE).reduce((acc, [scope, minRole]) => {
		if (role >= minRole) acc.push(scope);
		return acc;
	}, []);
}
/**
* Clamp a set of requested scopes to those permitted by a user's role.
*
* Returns the intersection of `requested` and the scopes the role allows.
* This is the central policy enforcement point: effective permissions =
* role permissions ∩ token scopes.
*/
function clampScopes(requested, role) {
	const allowed = new Set(scopesForRole(role));
	return requested.filter((scope) => allowed.has(scope) || scope.startsWith("mcp:tools:") && role >= Role.SUBSCRIBER);
}
/**
* Invite system for new users
*/
/** Escape HTML special characters to prevent injection in email templates */
function escapeHtml(s) {
	return s.replaceAll("&", "&amp;").replaceAll("<", "&lt;").replaceAll(">", "&gt;").replaceAll("\"", "&quot;");
}
/**
* RTL primary language subtags (BCP 47). Mirrors the admin's
* `getLocaleDir` without @emdash-cms/auth depending on the admin package.
*/
var RTL_SUBTAGS = /* @__PURE__ */ new Set([
	"ar",
	"fa",
	"he",
	"ur",
	"ps",
	"sd",
	"ug",
	"yi",
	"ckb",
	"dv"
]);
var SUBTAG_SPLIT_RE = /[-_]/;
/** Text direction for a BCP 47 locale code ("ltr" unless the primary subtag is RTL). */
function localeDir(locale) {
	const primary = locale.toLowerCase().split(SUBTAG_SPLIT_RE)[0] ?? "";
	return RTL_SUBTAGS.has(primary) ? "rtl" : "ltr";
}
var TOKEN_EXPIRY_MS$2 = 6048e5;
/**
* Create an invite token and URL without sending email.
*
* Validates the user doesn't already exist, generates a token, stores it,
* and returns the invite URL. Callers decide whether to send email or
* display the URL as a copy-link fallback.
*/
async function createInviteToken(config, adapter, email, role, invitedBy) {
	if (await adapter.getUserByEmail(email)) throw new InviteError("user_exists", "A user with this email already exists");
	const { token, hash } = generateTokenWithHash();
	await adapter.createToken({
		hash,
		email,
		type: "invite",
		role,
		invitedBy,
		expiresAt: new Date(Date.now() + TOKEN_EXPIRY_MS$2)
	});
	const url = new URL(`${config.baseUrl}/admin/invite/accept`);
	url.searchParams.set("token", token);
	return {
		url: url.toString(),
		email
	};
}
/** English fallback copy for the invite email. */
function defaultInviteEmailStrings(siteName) {
	return {
		subject: `You've been invited to ${siteName}`,
		textIntro: `You've been invited to join ${siteName}.`,
		textLinkInstruction: "Click this link to create your account:",
		htmlInstruction: "Click the button below to create your account:",
		buttonLabel: "Accept Invite",
		expiryNote: "This link expires in 7 days."
	};
}
/**
* Build the invite email message.
*
* Exported for tests and for callers that render the message without
* sending (localized copy is injected via `strings`).
*/
function buildInviteEmail(inviteUrl, email, siteName, strings, locale) {
	const s = strings ?? defaultInviteEmailStrings(siteName);
	const langAttr = locale ? ` lang="${escapeHtml(locale)}" dir="${localeDir(locale)}"` : "";
	return {
		to: email,
		subject: s.subject,
		text: `${s.textIntro}\n\n${s.textLinkInstruction}\n${inviteUrl}\n\n${s.expiryNote}`,
		html: `
<!DOCTYPE html>
<html${langAttr}>
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
</head>
<body style="font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif; line-height: 1.5; color: #333; max-width: 600px; margin: 0 auto; padding: 20px;">
  <h1 style="font-size: 24px; margin-bottom: 20px;">${escapeHtml(s.subject)}</h1>
  <p>${escapeHtml(s.htmlInstruction)}</p>
  <p style="margin: 30px 0;">
    <a href="${inviteUrl}" style="background-color: #0066cc; color: white; padding: 12px 24px; text-decoration: none; border-radius: 6px; display: inline-block;">${escapeHtml(s.buttonLabel)}</a>
  </p>
  <p style="color: #666; font-size: 14px;">${escapeHtml(s.expiryNote)}</p>
</body>
</html>`
	};
}
/**
* Create and send an invite to a new user.
*
* When `config.email` is provided, sends the invite email.
* When omitted, creates the token and returns the invite URL
* without sending (for the copy-link fallback).
*/
async function createInvite(config, adapter, email, role, invitedBy) {
	const result = await createInviteToken(config, adapter, email, role, invitedBy);
	if (config.email) {
		const message = buildInviteEmail(result.url, email, config.siteName, config.emailStrings, config.emailLocale);
		await config.email(message);
	}
	return result;
}
/**
* Validate an invite token and return the invite data
*/
async function validateInvite(adapter, token) {
	const hash = hashToken(token);
	const authToken = await adapter.getToken(hash, "invite");
	if (!authToken) throw new InviteError("invalid_token", "Invalid or expired invite link");
	if (authToken.expiresAt < /* @__PURE__ */ new Date()) {
		await adapter.deleteToken(hash);
		throw new InviteError("token_expired", "This invite has expired");
	}
	if (!authToken.email || authToken.role === null) throw new InviteError("invalid_token", "Invalid invite data");
	return {
		email: authToken.email,
		role: authToken.role
	};
}
/**
* Complete the invite process (after passkey registration)
*/
async function completeInvite(adapter, token, userData) {
	const hash = hashToken(token);
	const authToken = await adapter.consumeToken(hash, "invite");
	if (!authToken || authToken.expiresAt < /* @__PURE__ */ new Date()) throw new InviteError("invalid_token", "Invalid or expired invite");
	if (!authToken.email || authToken.role === null) throw new InviteError("invalid_token", "Invalid invite data");
	return await adapter.createUser({
		email: authToken.email,
		name: userData.name,
		avatarUrl: userData.avatarUrl,
		role: authToken.role,
		emailVerified: true
	});
}
var InviteError = class extends Error {
	constructor(code, message) {
		super(message);
		this.code = code;
		this.name = "InviteError";
	}
};
/**
* Magic link authentication
*/
var TOKEN_EXPIRY_MS$1 = 9e5;
/**
* Add artificial delay with jitter to prevent timing attacks.
* Range approximates the time for token creation + email send.
*/
async function timingDelay$1() {
	const delay = 100 + Math.random() * 150;
	await new Promise((resolve) => setTimeout(resolve, delay));
}
/**
* Send a magic link to a user's email.
*
* Requires `config.email` to be set. Throws if no email sender is configured.
*/
async function sendMagicLink(config, adapter, email, type = "magic_link") {
	if (!config.email) throw new MagicLinkError("email_not_configured", "Email is not configured");
	const user = await adapter.getUserByEmail(email);
	if (!user) {
		if (config.delayWhenUnsent !== false) await timingDelay$1();
		return;
	}
	const message = buildMagicLinkEmail(await createMagicLinkUrl(adapter, user, config.baseUrl, { type }), user.email, config.siteName, config.emailStrings, config.emailLocale);
	await config.email(message);
}
/**
* Create a single-use sign-in link for `user` on `baseUrl`. The link opens
* the same confirmation page as an emailed sign-in link.
*/
async function createMagicLinkUrl(adapter, user, baseUrl, options = {}) {
	const { token, hash } = generateTokenWithHash();
	await adapter.createToken({
		hash,
		userId: user.id,
		email: user.email,
		type: options.type ?? "magic_link",
		expiresAt: new Date(Date.now() + (options.expiresInMs ?? TOKEN_EXPIRY_MS$1))
	});
	const url = new URL("/_emdash/api/auth/magic-link/verify", baseUrl);
	url.searchParams.set("token", token);
	if (options.redirect) url.searchParams.set("redirect", options.redirect);
	return url.toString();
}
/** English fallback copy for the sign-in email. */
function defaultMagicLinkEmailStrings(siteName) {
	return {
		subject: `Sign in to ${siteName}`,
		textLinkInstruction: `Click this link to sign in to ${siteName}:`,
		htmlInstruction: "Click the button below to sign in:",
		buttonLabel: "Sign in",
		expiryNote: "This link expires in 15 minutes.",
		ignoreNote: "If you didn't request this, you can safely ignore this email."
	};
}
/**
* Build the sign-in (magic link / recovery) email message.
*
* Exported for tests; localized copy is injected via `strings`.
*/
function buildMagicLinkEmail(linkUrl, email, siteName, strings, locale) {
	const s = strings ?? defaultMagicLinkEmailStrings(siteName);
	const langAttr = locale ? ` lang="${escapeHtml(locale)}" dir="${localeDir(locale)}"` : "";
	return {
		to: email,
		subject: s.subject,
		text: `${s.textLinkInstruction}\n\n${linkUrl}\n\n${s.expiryNote}\n\n${s.ignoreNote}`,
		html: `
<!DOCTYPE html>
<html${langAttr}>
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
</head>
<body style="font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif; line-height: 1.5; color: #333; max-width: 600px; margin: 0 auto; padding: 20px;">
  <h1 style="font-size: 24px; margin-bottom: 20px;">${escapeHtml(s.subject)}</h1>
  <p>${escapeHtml(s.htmlInstruction)}</p>
  <p style="margin: 30px 0;">
    <a href="${linkUrl}" style="background-color: #0066cc; color: white; padding: 12px 24px; text-decoration: none; border-radius: 6px; display: inline-block;">${escapeHtml(s.buttonLabel)}</a>
  </p>
  <p style="color: #666; font-size: 14px;">${escapeHtml(s.expiryNote)}</p>
  <p style="color: #666; font-size: 14px;">${escapeHtml(s.ignoreNote)}</p>
</body>
</html>`
	};
}
/**
* Verify a magic link token and return the user
*/
async function verifyMagicLink(adapter, token) {
	const hash = hashToken(token);
	const authToken = await adapter.consumeToken(hash, "magic_link") ?? await adapter.consumeToken(hash, "recovery");
	if (!authToken) throw new MagicLinkError("invalid_token", "Invalid or expired link");
	if (authToken.expiresAt < /* @__PURE__ */ new Date()) throw new MagicLinkError("token_expired", "This link has expired");
	if (!authToken.userId) throw new MagicLinkError("invalid_token", "Invalid token");
	const user = await adapter.getUserById(authToken.userId);
	if (!user) throw new MagicLinkError("user_not_found", "User not found");
	return user;
}
var MagicLinkError = class extends Error {
	constructor(code, message) {
		super(message);
		this.code = code;
		this.name = "MagicLinkError";
	}
};
/**
* Self-signup for allowed email domains
*/
var TOKEN_EXPIRY_MS = 9e5;
/**
* Add artificial delay with jitter to prevent timing attacks.
* Range approximates the time for token creation + email send.
*/
async function timingDelay() {
	const delay = 100 + Math.random() * 150;
	await new Promise((resolve) => setTimeout(resolve, delay));
}
/**
* Check if an email domain is allowed for self-signup
*/
async function canSignup(adapter, email) {
	const domain = email.split("@")[1]?.toLowerCase();
	if (!domain) return null;
	const allowedDomain = await adapter.getAllowedDomain(domain);
	if (!allowedDomain || !allowedDomain.enabled) return null;
	return {
		allowed: true,
		role: allowedDomain.defaultRole
	};
}
/**
* Request self-signup (sends verification email).
*
* Requires `config.email` to be set. Throws if no email sender is configured.
*/
async function requestSignup(config, adapter, email) {
	if (!config.email) throw new SignupError("email_not_configured", "Email is not configured");
	if (await adapter.getUserByEmail(email)) {
		if (config.delayWhenUnsent !== false) await timingDelay();
		return;
	}
	const signup = await canSignup(adapter, email);
	if (!signup) {
		if (config.delayWhenUnsent !== false) await timingDelay();
		return;
	}
	const { token, hash } = generateTokenWithHash();
	await adapter.createToken({
		hash,
		email,
		type: "email_verify",
		role: signup.role,
		expiresAt: new Date(Date.now() + TOKEN_EXPIRY_MS)
	});
	const url = new URL(`${config.baseUrl}/admin/signup`);
	url.searchParams.set("token", token);
	const safeName = escapeHtml(config.siteName);
	await config.email({
		to: email,
		subject: `Verify your email for ${config.siteName}`,
		text: `Click this link to verify your email and create your account:\n\n${url.toString()}\n\nThis link expires in 15 minutes.\n\nIf you didn't request this, you can safely ignore this email.`,
		html: `
<!DOCTYPE html>
<html>
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
</head>
<body style="font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif; line-height: 1.5; color: #333; max-width: 600px; margin: 0 auto; padding: 20px;">
  <h1 style="font-size: 24px; margin-bottom: 20px;">Verify your email</h1>
  <p>Click the button below to verify your email and create your ${safeName} account:</p>
  <p style="margin: 30px 0;">
    <a href="${url.toString()}" style="background-color: #0066cc; color: white; padding: 12px 24px; text-decoration: none; border-radius: 6px; display: inline-block;">Verify Email</a>
  </p>
  <p style="color: #666; font-size: 14px;">This link expires in 15 minutes.</p>
  <p style="color: #666; font-size: 14px;">If you didn't request this, you can safely ignore this email.</p>
</body>
</html>`
	});
}
/**
* Validate a signup verification token
*/
async function validateSignupToken(adapter, token) {
	const hash = hashToken(token);
	const authToken = await adapter.getToken(hash, "email_verify");
	if (!authToken) throw new SignupError("invalid_token", "Invalid or expired verification link");
	if (authToken.expiresAt < /* @__PURE__ */ new Date()) {
		await adapter.deleteToken(hash);
		throw new SignupError("token_expired", "This link has expired");
	}
	if (!authToken.email || authToken.role === null) throw new SignupError("invalid_token", "Invalid token data");
	return {
		email: authToken.email,
		role: authToken.role
	};
}
/**
* Complete signup process (after passkey registration)
*/
async function completeSignup(adapter, token, userData) {
	const hash = hashToken(token);
	const authToken = await adapter.consumeToken(hash, "email_verify");
	if (!authToken || authToken.expiresAt < /* @__PURE__ */ new Date()) throw new SignupError("invalid_token", "Invalid or expired verification");
	if (!authToken.email || authToken.role === null) throw new SignupError("invalid_token", "Invalid token data");
	if (await adapter.getUserByEmail(authToken.email)) throw new SignupError("user_exists", "An account with this email already exists");
	return await adapter.createUser({
		email: authToken.email,
		name: userData.name,
		avatarUrl: userData.avatarUrl,
		role: authToken.role,
		emailVerified: true
	});
}
var SignupError = class extends Error {
	constructor(code, message) {
		super(message);
		this.code = code;
		this.name = "SignupError";
	}
};
/**
* Microsoft Entra ID OAuth provider (OIDC, v2.0 endpoints)
*/
var LOGIN_HOST = "https://login.microsoftonline.com";
/** Tenant ID of personal Microsoft accounts */
var CONSUMERS_TENANT_ID = "9188040d-6c67-4c5b-b112-36a304b66dad";
var MULTI_TENANT_SEGMENTS = /* @__PURE__ */ new Set([
	"common",
	"organizations",
	"consumers"
]);
var TENANT_ID_PATTERN = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;
/**
* Microsoft documents `xms_edov` as a boolean, but its encoding in tokens is
* reported inconsistently, so the string and number forms of true count too.
*/
var XMS_EDOV_TRUE = /* @__PURE__ */ new Set([
	true,
	"true",
	1,
	"1"
]);
var idTokenClaimsSchema = object({
	sub: string(),
	iss: string(),
	tid: string(),
	nonce: string(),
	idp: string().optional(),
	email: string().optional(),
	preferred_username: string().optional(),
	name: string().optional(),
	xms_edov: unknown().optional()
});
/**
* Whether `tenant` is a directory (tenant) ID or one of the multi-tenant
* segments. Domain names are rejected because the ID token identifies the
* tenant by ID only, so a domain could not be checked against it.
*/
function isValidMicrosoftTenant(tenant) {
	return TENANT_ID_PATTERN.test(tenant) || MULTI_TENANT_SEGMENTS.has(tenant);
}
function domainOf(address) {
	if (!address) return void 0;
	const at = address.lastIndexOf("@");
	return at === -1 ? void 0 : address.slice(at + 1).toLowerCase();
}
var JWKS_CACHE_KEY = Symbol.for("emdash:auth:microsoft-jwks");
function getTenantKeys(tenant) {
	const g = globalThis;
	let cache = g[JWKS_CACHE_KEY];
	if (!cache) {
		cache = /* @__PURE__ */ new Map();
		g[JWKS_CACHE_KEY] = cache;
	}
	let keys = cache.get(tenant);
	if (!keys) {
		keys = createRemoteJWKSet(new URL(`${LOGIN_HOST}/${tenant}/discovery/v2.0/keys`));
		cache.set(tenant, keys);
	}
	return keys;
}
function checkTenant(configured, tid) {
	const tenantId = tid.toLowerCase();
	if (configured === "common") return;
	if (configured === "organizations") {
		if (tenantId === CONSUMERS_TENANT_ID) throw new Error("Personal Microsoft accounts are not accepted");
		return;
	}
	if (tenantId !== (configured === "consumers" ? CONSUMERS_TENANT_ID : configured.toLowerCase())) throw new Error("ID token was issued for a different tenant");
}
/**
* Create the Microsoft provider for one app registration.
*
* @param keys - Signing key source; defaults to the tenant's published JWKS
*/
function createMicrosoftProvider(config, keys) {
	if (!isValidMicrosoftTenant(config.tenant)) throw new Error(`Invalid Microsoft tenant: ${config.tenant}`);
	const specificTenant = !MULTI_TENANT_SEGMENTS.has(config.tenant) && config.tenant.toLowerCase() !== CONSUMERS_TENANT_ID;
	const endpoint = `${LOGIN_HOST}/${config.tenant}/oauth2/v2.0`;
	return {
		name: "microsoft",
		authorizeUrl: `${endpoint}/authorize`,
		tokenUrl: `${endpoint}/token`,
		scopes: [
			"openid",
			"email",
			"profile"
		],
		requireVerifiedEmailForSignup: true,
		async verifyIdToken(idToken, nonce) {
			const { payload } = await jwtVerify(idToken, keys ?? getTenantKeys(config.tenant), {
				audience: config.clientId,
				algorithms: ["RS256"],
				requiredClaims: ["exp"]
			});
			const claims = idTokenClaimsSchema.parse(payload);
			if (claims.iss !== `${LOGIN_HOST}/${claims.tid}/v2.0`) throw new Error("ID token issuer does not match its tenant");
			checkTenant(config.tenant, claims.tid);
			if (claims.nonce !== nonce) throw new Error("ID token nonce does not match");
			return payload;
		},
		parseProfile(data) {
			const claims = idTokenClaimsSchema.parse(data);
			const email = claims.email ?? claims.preferred_username;
			if (!email?.includes("@")) throw new Error("ID token carries no email address");
			const guest = claims.idp !== void 0 && claims.idp !== claims.iss;
			const domainOwned = claims.email === void 0 || domainOf(claims.email) === domainOf(claims.preferred_username) || XMS_EDOV_TRUE.has(claims.xms_edov);
			return {
				id: claims.sub,
				email,
				name: claims.name ?? null,
				avatarUrl: null,
				emailVerified: config.emailVerified ?? (specificTenant && !guest && domainOwned)
			};
		}
	};
}
/**
* OAuth consumer - "Login with X" functionality
*/
/**
* Generate an OAuth authorization URL
*/
async function createAuthorizationUrl(config, providerName, stateStore, options) {
	const providerConfig = config.providers[providerName];
	if (!providerConfig) throw new Error(`OAuth provider ${providerName} not configured`);
	const provider = getProvider(providerName, config);
	const state = generateState();
	const nonce = provider.verifyIdToken ? generateState() : void 0;
	const redirectUri = new URL(`/_emdash/api/auth/oauth/${providerName}/callback`, config.baseUrl).toString();
	const codeVerifier = generateCodeVerifier();
	const codeChallenge = await generateCodeChallenge(codeVerifier);
	await stateStore.set(state, {
		provider: providerName,
		redirectUri,
		codeVerifier,
		...nonce ? { nonce } : {},
		...options?.inviteToken ? { inviteToken: options.inviteToken } : {}
	});
	const url = new URL(provider.authorizeUrl);
	url.searchParams.set("client_id", providerConfig.clientId);
	url.searchParams.set("redirect_uri", redirectUri);
	url.searchParams.set("response_type", "code");
	url.searchParams.set("scope", provider.scopes.join(" "));
	url.searchParams.set("state", state);
	url.searchParams.set("code_challenge", codeChallenge);
	url.searchParams.set("code_challenge_method", "S256");
	if (nonce) url.searchParams.set("nonce", nonce);
	return {
		url: url.toString(),
		state
	};
}
/**
* Handle OAuth callback
*/
async function handleOAuthCallback(config, adapter, providerName, code, state, stateStore) {
	const providerConfig = config.providers[providerName];
	if (!providerConfig) throw new Error(`OAuth provider ${providerName} not configured`);
	const storedState = await stateStore.get(state);
	if (!storedState || storedState.provider !== providerName) throw new OAuthError("invalid_state", "Invalid OAuth state");
	await stateStore.delete(state);
	const provider = getProvider(providerName, config);
	const tokens = await exchangeCode(provider, providerConfig, code, storedState.redirectUri, storedState.codeVerifier);
	const profile = provider.verifyIdToken ? await profileFromIdToken(provider, tokens.idToken, storedState.nonce) : await fetchProfile(provider, tokens.accessToken, providerName);
	if (storedState.inviteToken) return acceptInviteViaOAuth(adapter, providerName, profile, storedState.inviteToken);
	return findOrCreateOAuthUser(adapter, providerName, profile, config.canSelfSignup, { requireVerifiedEmail: provider.requireVerifiedEmailForSignup });
}
/**
* Complete an invite using an OAuth identity.
*
* The invite is only accepted when the provider has verified the email AND it
* matches the invited address (case-insensitive), so a login for a different
* account cannot consume someone else's invite. On success the user is created
* with the invited role and the OAuth account is linked.
*/
async function acceptInviteViaOAuth(adapter, providerName, profile, inviteToken) {
	let invite;
	try {
		invite = await validateInvite(adapter, inviteToken);
	} catch (error) {
		if (error instanceof InviteError) throw new OAuthError("invite_invalid", error.message);
		throw error;
	}
	if (!profile.emailVerified) throw new OAuthError("invite_email_unverified", "Cannot accept invite: email not verified by provider");
	if (profile.email.toLowerCase() !== invite.email.toLowerCase()) throw new OAuthError("invite_email_mismatch", "This invite was sent to a different email address than your account.");
	const existingAccount = await adapter.getOAuthAccount(providerName, profile.id);
	if (existingAccount) {
		const user = await adapter.getUserById(existingAccount.userId);
		if (!user) throw new OAuthError("user_not_found", "Linked user not found");
		if (user.email.toLowerCase() !== invite.email.toLowerCase()) throw new OAuthError("invite_email_mismatch", "This invite was sent to a different email address than your account.");
		await adapter.deleteToken(hashToken(inviteToken));
		return user;
	}
	const existingUser = await adapter.getUserByEmail(profile.email);
	if (existingUser) {
		await adapter.createOAuthAccount({
			provider: providerName,
			providerAccountId: profile.id,
			userId: existingUser.id
		});
		await adapter.deleteToken(hashToken(inviteToken));
		return existingUser;
	}
	const user = await completeInvite(adapter, inviteToken, {
		name: profile.name ?? void 0,
		avatarUrl: profile.avatarUrl ?? void 0
	});
	await adapter.createOAuthAccount({
		provider: providerName,
		providerAccountId: profile.id,
		userId: user.id
	});
	return user;
}
/**
* Exchange authorization code for tokens
*/
async function exchangeCode(provider, config, code, redirectUri, codeVerifier) {
	const body = new URLSearchParams({
		grant_type: "authorization_code",
		code,
		redirect_uri: redirectUri,
		client_id: config.clientId,
		client_secret: config.clientSecret
	});
	if (codeVerifier) body.set("code_verifier", codeVerifier);
	const response = await fetch(provider.tokenUrl, {
		method: "POST",
		headers: {
			"Content-Type": "application/x-www-form-urlencoded",
			Accept: "application/json"
		},
		body
	});
	if (!response.ok) throw new OAuthError("token_exchange_failed", `Token exchange failed: ${await response.text()}`);
	const json = await response.json();
	const data = object({
		access_token: string(),
		id_token: string().optional()
	}).parse(json);
	return {
		accessToken: data.access_token,
		idToken: data.id_token
	};
}
/**
* Fetch user profile from OAuth provider
*/
async function fetchProfile(provider, accessToken, providerName) {
	if (!provider.userInfoUrl) throw new Error("Provider does not have userinfo URL");
	const response = await fetch(provider.userInfoUrl, { headers: {
		Authorization: `Bearer ${accessToken}`,
		Accept: "application/json",
		"User-Agent": "emdash-cms"
	} });
	if (!response.ok) throw new OAuthError("profile_fetch_failed", `Failed to fetch profile: ${response.status}`);
	const data = await response.json();
	const profile = provider.parseProfile(data);
	if (providerName === "github" && !profile.email) profile.email = await fetchGitHubEmail(accessToken);
	return profile;
}
/**
* Read the user profile from a verified ID token
*/
async function profileFromIdToken(provider, idToken, nonce) {
	if (!provider.verifyIdToken || !idToken || !nonce) throw new OAuthError("id_token_invalid", "Missing ID token or nonce");
	try {
		return provider.parseProfile(await provider.verifyIdToken(idToken, nonce));
	} catch (error) {
		throw new OAuthError("id_token_invalid", error instanceof Error ? error.message : "Invalid ID token");
	}
}
/**
* Find existing user or create new one (with auto-linking).
*
* Shared across all OAuth providers (GitHub, Google, AT Protocol, etc.).
* The provider-specific token exchange happens before this function is called;
* this function only deals with the EmDash user record.
*/
async function findOrCreateOAuthUser(adapter, providerName, profile, canSelfSignup, options) {
	const existingAccount = await adapter.getOAuthAccount(providerName, profile.id);
	if (existingAccount) {
		const user = await adapter.getUserById(existingAccount.userId);
		if (!user) throw new OAuthError("user_not_found", "Linked user not found");
		return user;
	}
	const existingUser = await adapter.getUserByEmail(profile.email);
	if (existingUser) {
		if (!profile.emailVerified) throw new OAuthError("signup_not_allowed", "Cannot link account: email not verified by provider");
		await adapter.createOAuthAccount({
			provider: providerName,
			providerAccountId: profile.id,
			userId: existingUser.id
		});
		return existingUser;
	}
	if (canSelfSignup) {
		const signup = await canSelfSignup(profile.email);
		if (signup?.allowed) {
			if (options?.requireVerifiedEmail && !profile.emailVerified) throw new OAuthError("signup_not_allowed", "Cannot sign up: email not verified by provider");
			const newUser = {
				email: profile.email,
				name: profile.name,
				avatarUrl: profile.avatarUrl,
				role: signup.role,
				emailVerified: profile.emailVerified
			};
			const user = signup.createUser ? await signup.createUser(newUser, {
				provider: providerName,
				providerAccountId: profile.id
			}) : await adapter.createUser(newUser);
			if (!user) throw new OAuthError("signup_not_allowed", "Self-signup is no longer allowed");
			await adapter.createOAuthAccount({
				provider: providerName,
				providerAccountId: profile.id,
				userId: user.id
			});
			return user;
		}
	}
	throw new OAuthError("signup_not_allowed", "Self-signup not allowed for this email domain");
}
function getProvider(name, config) {
	switch (name) {
		case "github": return github;
		case "google": return google;
		case "microsoft": {
			const microsoftConfig = config.providers.microsoft;
			if (!microsoftConfig) throw new Error("OAuth provider microsoft not configured");
			return createMicrosoftProvider(microsoftConfig);
		}
	}
}
/**
* Generate a random state string for OAuth CSRF protection
*/
function generateState() {
	const bytes = /* @__PURE__ */ new Uint8Array(32);
	crypto.getRandomValues(bytes);
	return encodeBase64urlNoPadding(bytes);
}
function generateCodeVerifier() {
	const bytes = /* @__PURE__ */ new Uint8Array(32);
	crypto.getRandomValues(bytes);
	return encodeBase64urlNoPadding(bytes);
}
async function generateCodeChallenge(verifier) {
	return encodeBase64urlNoPadding(sha256(new TextEncoder().encode(verifier)));
}
var OAuthError = class extends Error {
	constructor(code, message) {
		super(message);
		this.code = code;
		this.name = "OAuthError";
	}
};
export { requestSignup as _, SignupError as a, validateSignupToken as b, completeInvite as c, createInvite as d, createMagicLinkUrl as f, isValidMicrosoftTenant as g, hasPermission as h, Permissions as i, completeSignup as l, handleOAuthCallback as m, MagicLinkError as n, canActOnOwn as o, escapeHtml as p, OAuthError as r, clampScopes as s, InviteError as t, createAuthorizationUrl as u, sendMagicLink as v, verifyMagicLink as x, validateInvite as y };
