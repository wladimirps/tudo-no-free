globalThis.process ??= {};
globalThis.process.env ??= {};
import { r as __exportAll } from "./rolldown-runtime_Dh9938uW.mjs";
import { t as createComponent } from "./astro-component_ChN2wwIh.mjs";
import { t as createAstro } from "./compiler_qXSUE430.mjs";
import { env } from "cloudflare:workers";
// src/pages/callback.astro
var callback_exports = /* @__PURE__ */ __exportAll({
	default: () => $$Callback,
	file: () => $$file,
	prerender: () => false,
	url: () => $$url
});
createAstro("https://apps.tudonofree.com");
var $$Callback = createComponent(async ($$result, $$props, $$slots) => {
	const Astro = $$result.createAstro($$props, $$slots);
	Astro.self = $$Callback;
	const url = new URL(Astro.request.url);
	const code = url.searchParams.get("code");
	const errorParam = url.searchParams.get("error");
	if (errorParam || !code) {
		const desc = url.searchParams.get("error_description") ?? "";
		return Astro.redirect(`/obrigado?oauth_error=${encodeURIComponent(errorParam ?? "nocode")}&desc=${encodeURIComponent(desc)}`);
	}
	const clientId = env.CF_OAUTH_CLIENT_ID ?? "f96909bbc18dbb4aa06e3a8e02b9bd58" ?? "";
	const clientSecret = env.CF_OAUTH_CLIENT_SECRET ?? "cfoc_uFFh7hC7PmLP6KJwfqfzPNSCBGuZShntWokI8SDT529ebf44" ?? "";
	const redirectUri = new URL("/callback", Astro.request.url).toString().split("?")[0];
	if (!clientId || !clientSecret) return Astro.redirect("/obrigado?oauth_error=config");
	try {
		const tokenData = await (await fetch("https://dash.cloudflare.com/oauth2/token", {
			method: "POST",
			headers: { "Content-Type": "application/x-www-form-urlencoded" },
			body: new URLSearchParams({
				grant_type: "authorization_code",
				code,
				redirect_uri: redirectUri,
				client_id: clientId,
				client_secret: clientSecret
			})
		})).json();
		if (!tokenData.access_token) {
			console.error("[oauth/callback] Token exchange failed:", JSON.stringify(tokenData));
			return Astro.redirect("/obrigado?oauth_error=token");
		}
		Astro.cookies.set("_cf_tok", tokenData.access_token, {
			httpOnly: true,
			secure: true,
			sameSite: "lax",
			maxAge: 300,
			path: "/"
		});
		return Astro.redirect("/obrigado?deploy=ready");
	} catch (err) {
		console.error("[oauth/callback] Error:", err.message);
		return Astro.redirect("/obrigado?oauth_error=server");
	}
}, "/Users/mac/Documents/Projects/lifestyle/mkt/tudonofree/site/src/pages/callback.astro", void 0);
var $$file = "/Users/mac/Documents/Projects/lifestyle/mkt/tudonofree/site/src/pages/callback.astro";
var $$url = "/callback";
// \0virtual:astro:page:src/pages/callback@_@astro
var page = () => callback_exports;
export { page };
