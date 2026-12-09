globalThis.process ??= {};
globalThis.process.env ??= {};
// node_modules/emdash/dist/oauth-state-store-LiaTXZao.mjs
/**
* Choose the env object OAuth provider credentials are read from.
*
* A non-null `platformEnv` is the Cloudflare Workers env and is returned
* unchanged. Otherwise the runtime env is used. `buildEnv` fills gaps only
* in dev: Vite inlines `import.meta.env`, so spreading it in a production
* server bundle bakes build-machine secrets in and shadows credentials
* configured on the host. See `readDefaultEnv` in `config/secrets.ts`.
*/
function resolveOAuthEnv(platformEnv, runtimeEnv, buildEnv, dev) {
	if (platformEnv != null) return platformEnv;
	return dev ? {
		...buildEnv,
		...runtimeEnv
	} : { ...runtimeEnv };
}
/**
* Read OAuth credentials for the current adapter.
*
* `virtual:emdash/env` is the Worker env on Cloudflare and `undefined` on
* Node. Built output reads `process.env` only. Build-time `import.meta.env`
* is a fallback under `astro dev` for values it loaded from `.env`.
*/
async function getOAuthEnv() {
	const { env: platformEnv } = await import("./env_DT3lbEX8.mjs");
	return resolveOAuthEnv(platformEnv, typeof process !== "undefined" ? process.env : void 0, (Object.assign({
		"ASSETS_PREFIX": void 0,
		"BASE_URL": "/",
		"DEV": false,
		"MODE": "production",
		"PROD": true,
		"SITE": "https://apps.tudonofree.com",
		"SSR": true
	}, {
		PATH: "/Users/mac/Documents/Projects/lifestyle/mkt/tudonofree/site/node_modules/.bin:/Users/mac/Documents/Projects/lifestyle/mkt/tudonofree/node_modules/.bin:/Users/mac/Documents/Projects/lifestyle/mkt/node_modules/.bin:/Users/mac/Documents/Projects/lifestyle/node_modules/.bin:/Users/mac/Documents/Projects/node_modules/.bin:/Users/mac/Documents/node_modules/.bin:/Users/mac/node_modules/.bin:/Users/node_modules/.bin:/node_modules/.bin:/Users/mac/.nvm/versions/node/v22.22.2/lib/node_modules/npm/node_modules/@npmcli/run-script/lib/node-gyp-bin:/Users/mac/bin:/Users/mac/.local/bin:/Users/mac/bin:/Users/mac/.bun/bin:/Users/mac/.antigravity/antigravity/bin:/opt/homebrew/bin:/opt/homebrew/sbin:/Users/mac/.nvm/versions/node/v22.22.2/bin:/opt/homebrew/bin:/opt/homebrew/sbin:/usr/local/bin:/System/Cryptexes/App/usr/bin:/usr/bin:/bin:/usr/sbin:/sbin:/var/run/com.apple.security.cryptexd/codex.system/bootstrap/usr/local/bin:/var/run/com.apple.security.cryptexd/codex.system/bootstrap/usr/bin:/var/run/com.apple.security.cryptexd/codex.system/bootstrap/usr/appleinternal/bin:/Applications/Orca.app/Contents/Resources/bin:/opt/homebrew/bin:/opt/homebrew/sbin:/usr/local/sbin:/nix/var/nix/profiles/default/bin:/Users/mac/bin:/Users/mac/.local/bin:/Users/mac/.nix-profile/bin:/Users/mac/.opencode/bin:/Users/mac/.vite-plus/bin:/Users/mac/.nvm/versions/node/v23.8.0/bin:/Users/mac/.volta/bin:/Users/mac/.asdf/shims:/Users/mac/.fnm/aliases/default/bin:/Users/mac/.local/share/mise/shims:/Users/mac/Library/pnpm:/Users/mac/.yarn/bin:/Users/mac/.bun/bin:/Users/mac/.lmstudio/bin:/Users/mac/.turso",
		_: "/Users/mac/Documents/Projects/lifestyle/mkt/tudonofree/site/node_modules/.bin/astro"
	}).DEV, {}), Object.assign({
		"ASSETS_PREFIX": void 0,
		"BASE_URL": "/",
		"DEV": false,
		"MODE": "production",
		"PROD": true,
		"SITE": "https://apps.tudonofree.com",
		"SSR": true
	}, {
		PATH: "/Users/mac/Documents/Projects/lifestyle/mkt/tudonofree/site/node_modules/.bin:/Users/mac/Documents/Projects/lifestyle/mkt/tudonofree/node_modules/.bin:/Users/mac/Documents/Projects/lifestyle/mkt/node_modules/.bin:/Users/mac/Documents/Projects/lifestyle/node_modules/.bin:/Users/mac/Documents/Projects/node_modules/.bin:/Users/mac/Documents/node_modules/.bin:/Users/mac/node_modules/.bin:/Users/node_modules/.bin:/node_modules/.bin:/Users/mac/.nvm/versions/node/v22.22.2/lib/node_modules/npm/node_modules/@npmcli/run-script/lib/node-gyp-bin:/Users/mac/bin:/Users/mac/.local/bin:/Users/mac/bin:/Users/mac/.bun/bin:/Users/mac/.antigravity/antigravity/bin:/opt/homebrew/bin:/opt/homebrew/sbin:/Users/mac/.nvm/versions/node/v22.22.2/bin:/opt/homebrew/bin:/opt/homebrew/sbin:/usr/local/bin:/System/Cryptexes/App/usr/bin:/usr/bin:/bin:/usr/sbin:/sbin:/var/run/com.apple.security.cryptexd/codex.system/bootstrap/usr/local/bin:/var/run/com.apple.security.cryptexd/codex.system/bootstrap/usr/bin:/var/run/com.apple.security.cryptexd/codex.system/bootstrap/usr/appleinternal/bin:/Applications/Orca.app/Contents/Resources/bin:/opt/homebrew/bin:/opt/homebrew/sbin:/usr/local/sbin:/nix/var/nix/profiles/default/bin:/Users/mac/bin:/Users/mac/.local/bin:/Users/mac/.nix-profile/bin:/Users/mac/.opencode/bin:/Users/mac/.vite-plus/bin:/Users/mac/.nvm/versions/node/v23.8.0/bin:/Users/mac/.volta/bin:/Users/mac/.asdf/shims:/Users/mac/.fnm/aliases/default/bin:/Users/mac/.local/share/mise/shims:/Users/mac/Library/pnpm:/Users/mac/.yarn/bin:/Users/mac/.bun/bin:/Users/mac/.lmstudio/bin:/Users/mac/.turso",
		_: "/Users/mac/Documents/Projects/lifestyle/mkt/tudonofree/site/node_modules/.bin/astro"
	}).DEV && false);
}
var OAUTH_STATE_TTL_MS = 6e5;
/**
* Holds the `state` of a sign-in this browser started. A stored state only
* shows that some browser started a sign-in, so the callback also requires
* this cookie to match. Each sign-in gets its own cookie, named after the
* start of its state, so sign-ins started in several tabs can all finish.
*/
var OAUTH_STATE_COOKIE_PREFIX = "emdash_oauth_state_";
var STATE_NAME_LENGTH = 16;
var STATE_PATTERN = /^[A-Za-z0-9_-]{16,128}$/;
var OAUTH_STATE_COOKIE_PATH = "/_emdash/api/auth/oauth/";
/** Cookie name for `state`, or null when `state` is not a state EmDash issues. */
function oauthStateCookieName(state) {
	if (!STATE_PATTERN.test(state)) return null;
	return OAUTH_STATE_COOKIE_PREFIX + state.slice(0, STATE_NAME_LENGTH);
}
function createOAuthStateStore(db) {
	return {
		async set(state, data) {
			const expiresAt = new Date(Date.now() + OAUTH_STATE_TTL_MS).toISOString();
			await db.insertInto("auth_challenges").values({
				challenge: state,
				type: "oauth",
				user_id: null,
				data: JSON.stringify(data),
				expires_at: expiresAt
			}).onConflict((oc) => oc.column("challenge").doUpdateSet({
				type: "oauth",
				data: JSON.stringify(data),
				expires_at: expiresAt
			})).execute();
		},
		async get(state) {
			const row = await db.selectFrom("auth_challenges").selectAll().where("challenge", "=", state).where("type", "=", "oauth").executeTakeFirst();
			if (!row) return null;
			if (new Date(row.expires_at).getTime() < Date.now()) {
				await this.delete(state);
				return null;
			}
			if (!row.data) return null;
			try {
				const parsed = JSON.parse(row.data);
				if (typeof parsed !== "object" || parsed === null || !("provider" in parsed) || typeof parsed.provider !== "string" || !("redirectUri" in parsed) || typeof parsed.redirectUri !== "string") return null;
				const oauthState = {
					provider: parsed.provider,
					redirectUri: parsed.redirectUri
				};
				if ("codeVerifier" in parsed && typeof parsed.codeVerifier === "string") oauthState.codeVerifier = parsed.codeVerifier;
				if ("nonce" in parsed && typeof parsed.nonce === "string") oauthState.nonce = parsed.nonce;
				if ("inviteToken" in parsed && typeof parsed.inviteToken === "string") oauthState.inviteToken = parsed.inviteToken;
				return oauthState;
			} catch {
				return null;
			}
		},
		async delete(state) {
			await db.deleteFrom("auth_challenges").where("challenge", "=", state).where("type", "=", "oauth").execute();
		}
	};
}
export { oauthStateCookieName as a, getOAuthEnv as i, OAUTH_STATE_TTL_MS as n, createOAuthStateStore as r, OAUTH_STATE_COOKIE_PATH as t };
