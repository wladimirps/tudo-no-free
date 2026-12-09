globalThis.process ??= {};
globalThis.process.env ??= {};
import { r as __exportAll } from "./rolldown-runtime_Dh9938uW.mjs";
import { env } from "cloudflare:workers";
import { t as config_default } from "./config_xJ6jxmal.mjs";
import { t as transform } from "./image-binding-transform_CAUM_cW3.mjs";
import { n as imageConfig } from "./_astro_assets_DCPaNWek.mjs";
import { _ as validatorHeaders, a as canonicalTransformRedirect, f as matchInternalMediaKey, g as resolveTransformQuality, h as parseTransformParams, i as canDelegateImageHref, l as isCacheableMediaSource, m as originalMediaHeaders, n as MUTABLE_MEDIA_CACHE_CONTROL, o as canonicalTransformSearch, r as cacheMediaResponse, s as getTransformFingerprint, u as isNotModified } from "./image-endpoint_DKIAY8jB.mjs";
// node_modules/@astrojs/cloudflare/dist/entrypoints/image-transform-endpoint.js
var GET$1 = async (ctx) => {
	const cache = caches.default;
	if (cache) {
		const cached = await cache.match(ctx.request.url);
		if (cached) return cached;
	}
	const response = await transform(ctx.request.url, env.IMAGES, env.ASSETS);
	if (!response.ok) return response;
	const headers = new Headers(response.headers);
	headers.set("Cache-Control", "public, max-age=31536000, immutable");
	const cachedResponse = new Response(response.body, {
		status: response.status,
		headers
	});
	if (cache) {
		const cfContext = ctx.locals.cfContext;
		if (cfContext) cfContext.waitUntil(cache.put(ctx.request.url, cachedResponse.clone()));
	}
	return cachedResponse;
};
// node_modules/@emdash-cms/cloudflare/dist/image-endpoint.mjs
var image_endpoint_exports = /* @__PURE__ */ __exportAll({
	GET: () => GET,
	prerender: () => false
});
var ORIGINAL_FALLBACK = "original";
var FORMAT_MIME = {
	webp: "image/webp",
	avif: "image/avif",
	jpeg: "image/jpeg",
	png: "image/png"
};
/** Resolve the Images binding by the name the Cloudflare adapter configured. */
function resolveImagesBinding() {
	return env["IMAGES"];
}
function notModifiedResponse(contentType, size, lastModified, suffix) {
	return new Response(null, {
		status: 304,
		headers: {
			"Content-Type": contentType,
			"Cache-Control": MUTABLE_MEDIA_CACHE_CONTROL,
			"X-Content-Type-Options": "nosniff",
			...validatorHeaders(size, lastModified, suffix)
		}
	});
}
function isNotFound(error) {
	return error instanceof Error && (error.message.includes("not found") || error.message.includes("NOT_FOUND"));
}
var GET = async (ctx) => {
	const url = new URL(ctx.request.url);
	const href = url.searchParams.get("href");
	const key = matchInternalMediaKey(href);
	const storage = ctx.locals.emdash?.storage;
	if (!key || !storage) {
		if (!canDelegateImageHref(href, url.origin)) return new Response("Not Found", { status: 404 });
		return GET$1(ctx);
	}
	const config = imageConfig;
	const stockService = config.service.entrypoint === "@astrojs/cloudflare/image-service-workerd";
	if (stockService) {
		const canonical = canonicalTransformSearch(url, config.assetQueryParams);
		if (canonical !== null) return canonicalTransformRedirect(url, canonical);
	}
	let unusedBody;
	const serveOriginal = (source, suffix) => {
		if (isNotModified(ctx.request, source.size, source.lastModified, suffix)) {
			const notModified = notModifiedResponse(source.contentType, source.size, source.lastModified, suffix);
			if (suffix) notModified.headers.delete("Last-Modified");
			return notModified;
		}
		const headers = {
			...originalMediaHeaders(source.contentType, source.size, source.lastModified),
			...suffix ? validatorHeaders(source.size, source.lastModified, suffix) : {}
		};
		if (suffix) delete headers["Last-Modified"];
		if (ctx.request.method === "HEAD") return new Response(null, {
			status: 200,
			headers
		});
		unusedBody = void 0;
		return new Response(source.body, {
			status: 200,
			headers
		});
	};
	try {
		const source = await storage.download(key);
		unusedBody = source.body;
		if (!source.contentType.startsWith("image/")) return serveOriginal(source);
		const images = resolveImagesBinding();
		const parsed = parseTransformParams(url.searchParams);
		if (!images || !parsed.ok) return serveOriginal(source);
		const fingerprint = getTransformFingerprint(url.searchParams);
		if (isNotModified(ctx.request, source.size, source.lastModified, fingerprint)) return notModifiedResponse(source.contentType, source.size, source.lastModified, fingerprint);
		const { width, height, format, quality } = parsed.options;
		const outputMime = FORMAT_MIME[format] ?? "image/webp";
		const transform = {};
		if (width) transform.width = width;
		if (height) transform.height = height;
		const output = { format: outputMime };
		const effectiveQuality = resolveTransformQuality(format, quality);
		if (effectiveQuality !== void 0) output.quality = effectiveQuality;
		let response;
		try {
			const result = await images.input(source.body).transform(transform).output(output);
			unusedBody = void 0;
			response = result.response();
			if (!response.body) throw new Error("Images binding returned no body");
		} catch (error) {
			console.error("[emdash] image transform failed, serving the original:", error);
			if (unusedBody && !unusedBody.locked) await unusedBody.cancel().catch(() => void 0);
			if (ctx.cache?.enabled) ctx.cache.set(false);
			const original = await storage.download(key);
			unusedBody = original.body;
			return serveOriginal(original, ORIGINAL_FALLBACK);
		}
		if (stockService && config_default?.routeCacheProvider !== "memory" && isCacheableMediaSource(url.searchParams.get("href"), url)) cacheMediaResponse(ctx.cache, key);
		return new Response(response.body, {
			status: 200,
			headers: {
				"Content-Type": response.headers.get("Content-Type") ?? outputMime,
				"Cache-Control": MUTABLE_MEDIA_CACHE_CONTROL,
				"X-Content-Type-Options": "nosniff",
				...validatorHeaders(source.size, source.lastModified, fingerprint)
			}
		});
	} catch (error) {
		if (isNotFound(error)) return new Response("Not Found", { status: 404 });
		console.error("[emdash] image transform failed:", error);
		return new Response("Internal Server Error", { status: 500 });
	} finally {
		if (unusedBody && !unusedBody.locked) await unusedBody.cancel().catch(() => void 0);
	}
};
// \0virtual:astro:page:node_modules/@emdash-cms/cloudflare/dist/image-endpoint@_@mjs
var page = () => image_endpoint_exports;
export { page };
