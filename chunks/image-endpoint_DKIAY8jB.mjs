globalThis.process ??= {};
globalThis.process.env ??= {};
import { t as INTERNAL_MEDIA_PREFIX } from "./normalize-qcU0SKGf_DOhjUU4x.mjs";
import { t as index_lite_default } from "./index_lite_DydpOIhR.mjs";
// node_modules/emdash/dist/media/image-endpoint.mjs
/**
* Portable helpers shared by the platform image-endpoint modules.
*
* EmDash wraps Astro's image endpoint (`image.endpoint`) so that source bytes
* for EmDash media are read straight from the storage adapter instead of being
* fetched over HTTP. The platform endpoint modules (Node: sharp via
* `astro:assets`; Cloudflare: the `IMAGES` binding) do the actual transform;
* this module holds the platform-agnostic bits they share: recognizing an
* EmDash media URL and validating transform query params.
*
* Kept free of `astro:*` / `virtual:emdash/*` imports so it stays in the
* precompiled package and can be unit-tested directly.
*/
/** Output formats the wrapped endpoint can produce on Cloudflare. */
var ALLOWED_TRANSFORM_FORMATS = [
	"webp",
	"avif",
	"jpeg",
	"png"
];
/** Default output format -- broad support, strong compression. */
var DEFAULT_TRANSFORM_FORMAT = "webp";
/** Weak prefix on an ETag, stripped for weak comparison per RFC 7232. */
var WEAK_ETAG_PREFIX = /^W\//;
/**
* Strip surrounding whitespace and the weak prefix from an ETag value for
* weak comparison. Defined at module scope so it is not recreated per request.
*/
function stripWeakEtagPrefix(value) {
	return value.trim().replace(WEAK_ETAG_PREFIX, "");
}
/** Long-lived cache for content-addressed image URLs. */
var IMMUTABLE_IMAGE_CACHE = "public, max-age=31536000, immutable";
/** Cache policy for media keys that Replace original may overwrite. */
var MUTABLE_MEDIA_CACHE_CONTROL = "public, max-age=0, must-revalidate";
/** Route cache lifetime for media responses; replace and delete purge them sooner. */
var MEDIA_ROUTE_CACHE_MAX_AGE = 31536e3;
/** Route cache tag for the original file and every variant of a storage key. */
function mediaCacheTag(storageKey) {
	return `emdash:media:${storageKey}`;
}
/** Cloudflare drops tags longer than 1024 characters but still caches the response. */
function isCacheableMediaKey(storageKey) {
	return isSafeTransformKey(storageKey) && mediaCacheTag(storageKey).length <= 1024;
}
/**
* Whether media of this type and key can be in the route cache, so deleting its file needs a purge.
* Storage backends that infer the served type from the key's extension can serve an image even
* when the stored MIME type is not one.
*/
function isRouteCachedMedia(storageKey, mimeType) {
	if (!isCacheableMediaKey(storageKey)) return false;
	return mimeType.startsWith("image/") || (index_lite_default.getType(storageKey) ?? "").startsWith("image/");
}
/** Cache only plain local source URLs; preview queries still reach the transformer unchanged. */
function isCacheableMediaSource(href, requestUrl) {
	const key = matchInternalMediaKey(href);
	if (!key) return false;
	const pathname = `${INTERNAL_MEDIA_PREFIX}${key}`;
	return href === pathname || href === `${requestUrl.origin}${pathname}`;
}
/** Store the current response in the route cache only when its tag can be purged. */
function cacheMediaResponse(cache, storageKey) {
	if (!cache?.enabled || !isCacheableMediaKey(storageKey)) return;
	cache.set({
		maxAge: MEDIA_ROUTE_CACHE_MAX_AGE,
		tags: [mediaCacheTag(storageKey)]
	});
}
/**
* Query parameters of an image endpoint URL, in the order Astro's `getURL`
* writes them. Stock-service endpoints redirect to this order without changing
* the source `href` value.
*/
var CANONICAL_TRANSFORM_PARAMS = [
	"href",
	"w",
	"h",
	"q",
	"f",
	"fit",
	"position",
	"background"
];
/**
* The canonical query for an image endpoint request, or `null` when the
* request already uses it. Known parameters keep their first value (the one
* the endpoint reads) in canonical order, followed by the parameters named in
* the adapter's `assetQueryParams` with the request's own values; everything
* else is dropped.
*/
function canonicalTransformSearch(url, assetQueryParams) {
	const params = url.searchParams;
	const names = [...CANONICAL_TRANSFORM_PARAMS];
	for (const name of assetQueryParams?.keys() ?? []) if (!names.includes(name)) names.push(name);
	const canonical = new URLSearchParams();
	for (const name of names) {
		const value = params.get(name);
		if (value !== null) canonical.append(name, value);
	}
	const search = canonical.toString();
	return search === url.search.slice(1) ? null : search;
}
/** `301` to the canonical form of an image endpoint URL. */
function canonicalTransformRedirect(url, search) {
	return new Response(null, {
		status: 301,
		headers: { Location: `${url.pathname}?${search}` }
	});
}
/**
* Format a Date as an HTTP-date (RFC 7231).
*/
function formatHttpDate(date) {
	return date.toUTCString();
}
/**
* Build a weak validator from representation metadata. Weak because it is based
* on size and modification time rather than a content hash. Keeps the same
* shape for stored files and derived transforms so replacements change the tag.
*/
function makeWeakEtag(size, lastModified, suffix) {
	let value = String(size);
	if (lastModified) value += `-${lastModified.getTime()}`;
	if (suffix) value += `-${suffix}`;
	return `W/"${value}"`;
}
/**
* Build a canonical fingerprint of the transform query params that affect the
* derived /_image bytes. Used as the suffix of a transform's weak ETag.
*/
function getTransformFingerprint(params) {
	const parts = [];
	const append = (name) => {
		const value = params.get(name);
		if (value !== null) parts.push(`${name}=${value}`);
	};
	append("w");
	append("h");
	append("f");
	append("q");
	append("fit");
	return parts.join("&");
}
/**
* Check whether a request's preconditions are satisfied for the given
* representation. Returns true when the client already has the current version.
*/
function isNotModified(request, size, lastModified, suffix) {
	const etag = makeWeakEtag(size, lastModified, suffix);
	const ifNoneMatch = request.headers.get("If-None-Match");
	if (ifNoneMatch !== null) {
		if (ifNoneMatch.trim() === "*") return true;
		return ifNoneMatch.split(",").map(stripWeakEtagPrefix).includes(stripWeakEtagPrefix(etag));
	}
	const ifModifiedSince = request.headers.get("If-Modified-Since");
	if (ifModifiedSince !== null && lastModified) {
		const since = Date.parse(ifModifiedSince);
		if (!Number.isNaN(since)) return Math.floor(lastModified.getTime() / 1e3) * 1e3 <= since;
	}
	return false;
}
/**
* Headers that make a mutable representation conditionally cacheable.
*/
function validatorHeaders(size, lastModified, suffix) {
	const headers = { ETag: makeWeakEtag(size, lastModified, suffix) };
	if (lastModified) headers["Last-Modified"] = formatHttpDate(lastModified);
	return headers;
}
/**
* Raster types safe to render inline. Anything else (SVG, PDF, ...) is served
* as an attachment so it can't execute as an active document. Mirrors the
* `/_emdash/api/media/file/{key}` route's allowlist.
*/
var SAFE_INLINE_IMAGE_TYPES = /* @__PURE__ */ new Set([
	"image/jpeg",
	"image/png",
	"image/gif",
	"image/webp",
	"image/avif",
	"image/bmp",
	"image/x-icon"
]);
/**
* The media file route's stored-XSS protections: a sandbox CSP, `nosniff`, and
* `Content-Disposition: attachment` for anything not on the inline raster
* allowlist (so a stored SVG can't run scripts in the site origin).
*/
function storedMediaProtectionHeaders(contentType) {
	return {
		"X-Content-Type-Options": "nosniff",
		"Content-Security-Policy": "sandbox; default-src 'none'; img-src 'self'; style-src 'unsafe-inline'",
		"Content-Disposition": SAFE_INLINE_IMAGE_TYPES.has(contentType) ? "inline" : "attachment"
	};
}
/**
* Headers for streaming **original** stored bytes (the no-transform fallback,
* and sources an image service hands back without rasterizing them). Carries
* the same stored-XSS protections as the media file route. Output the endpoint
* generated as raster doesn't need this.
*/
function originalMediaHeaders(contentType, size, lastModified) {
	return {
		"Content-Type": contentType,
		"Cache-Control": MUTABLE_MEDIA_CACHE_CONTROL,
		...storedMediaProtectionHeaders(contentType),
		...size !== void 0 ? validatorHeaders(size, lastModified) : {}
	};
}
/** Storage keys safe to serve: the flat `{ulid}{ext}` shape, no slashes/traversal. */
var SAFE_STORAGE_KEY = /^[A-Za-z0-9._-]+$/;
/** Plain decimal digits only -- rejects "1e3", "0x10", "+5", whitespace. */
var DECIMAL_DIGITS = /^\d+$/;
var NUMERIC_QUALITY = /^-?\d+(?:\.\d+)?(?:e[+-]?\d+)?$/i;
var QUALITY_PRESETS = {
	low: 25,
	mid: 50,
	high: 80,
	max: 100
};
/** Whether a storage key is safe to resolve against the storage backend. */
function isSafeTransformKey(key) {
	return SAFE_STORAGE_KEY.test(key);
}
/**
* If `href` points at the internal EmDash media route
* (`/_emdash/api/media/file/{key}`) with a safe key, return the key; otherwise
* `null` (the endpoint then delegates to the stock image endpoint for bundled
* assets, allowed remote, and `publicUrl` media).
*
* The component absolutizes same-origin media (Astro only optimizes absolute,
* remote-allowed URLs), so `href` is typically `https://site/_emdash/...` but
* may be relative. We match on the **pathname** only and never fetch `href` —
* the key is read from our own storage. Hrefs that don't match are checked by
* {@link canDelegateImageHref} before the stock endpoint may fetch them. A
* dummy base resolves both absolute and relative forms and strips any
* query/fragment.
*/
function matchInternalMediaKey(href) {
	const pathname = internalMediaPathname(href);
	if (pathname === null) return null;
	const key = pathname.slice(INTERNAL_MEDIA_PREFIX.length);
	if (!key || !isSafeTransformKey(key)) return null;
	return key;
}
/**
* Whether the stock endpoint may load `href`, given the request's `origin`.
*
* `image.remotePatterns` allows the internal media route on every host, so the
* stock endpoint would fetch such an `href` from whatever host it names, and
* the request's own origin comes from a client-supplied `Host` header. EmDash
* media is only ever served from storage, so the internal media route is never
* delegated; other images are left to the stock endpoint's own checks. This
* checks `href` only: a redirect from an allowed host to a media path on
* another host is still followed by the stock endpoint.
*/
function canDelegateImageHref(href, origin) {
	if (!href) return true;
	const target = parseUrl(href, origin);
	if (!target) return false;
	return !isInternalMediaUrl(target) && !isInternalMediaUrl(parseUrl(href));
}
function parseUrl(href, base) {
	try {
		return new URL(href, base);
	} catch {
		return null;
	}
}
function isInternalMediaUrl(url) {
	return url?.pathname.startsWith("/_emdash/api/media/file/") ?? false;
}
function internalMediaPathname(href) {
	if (!href) return null;
	let pathname;
	try {
		pathname = new URL(href, "http://localhost").pathname;
	} catch {
		return null;
	}
	return pathname.startsWith("/_emdash/api/media/file/") ? pathname : null;
}
/** Type guard for {@link ImageTransformFormat}. */
function isTransformFormat(value) {
	return ALLOWED_TRANSFORM_FORMATS.includes(value);
}
/**
* Resolve the quality to send to the image binding for a transform. An
* explicitly-requested quality always wins. Otherwise lossy formats
* (WebP/AVIF/JPEG) get {@link DEFAULT_TRANSFORM_QUALITY} because the Images
* binding encodes near-losslessly when quality is omitted; lossless PNG gets
* `undefined` because an explicit PNG quality switches the binding to lossy
* PNG8, which is not a safe default for a lossless format.
*/
function resolveTransformQuality(format, requested) {
	if (requested !== void 0) return requested;
	return format === "png" ? void 0 : 85;
}
/**
* Parse and validate `?w=&h=&f=&q=` query params. Width is required (it sizes
* the rendition); dimensions are bounded so a request can't ask for an
* unbounded or nonsensical transform. Format falls back to
* {@link DEFAULT_TRANSFORM_FORMAT} when not requested. `q` accepts Astro presets
* or finite numbers rounded and clamped to 1-100. It is otherwise left
* `undefined` so the caller can apply a per-format
* default (lossy formats get one, lossless PNG does not — see
* {@link DEFAULT_TRANSFORM_QUALITY}).
*/
function parseTransformParams(params) {
	const width = parseDimension(params.get("w"));
	if (width === null) return {
		ok: false,
		message: "Invalid 'w' (width)"
	};
	if (width === void 0) return {
		ok: false,
		message: "Missing 'w' (width)"
	};
	const height = parseDimension(params.get("h"));
	if (height === null) return {
		ok: false,
		message: "Invalid 'h' (height)"
	};
	const formatRaw = params.get("f");
	let format = DEFAULT_TRANSFORM_FORMAT;
	if (formatRaw !== null) {
		if (!isTransformFormat(formatRaw)) return {
			ok: false,
			message: `Unsupported 'f' (format): ${formatRaw}`
		};
		format = formatRaw;
	}
	let quality;
	const qualityRaw = params.get("q");
	if (qualityRaw !== null) if (Object.hasOwn(QUALITY_PRESETS, qualityRaw)) quality = QUALITY_PRESETS[qualityRaw];
	else {
		const q = NUMERIC_QUALITY.test(qualityRaw) ? Number(qualityRaw) : NaN;
		if (!Number.isFinite(q)) return {
			ok: false,
			message: "Invalid 'q' (quality), expected a number or Astro preset"
		};
		quality = Math.round(Math.min(100, Math.max(1, q)));
	}
	return {
		ok: true,
		options: {
			width,
			height,
			format,
			quality
		}
	};
}
/**
* Parse a dimension query value.
* - `undefined`: param absent
* - `null`: present but invalid (non-integer, out of range)
* - `number`: valid, within [1, MAX_TRANSFORM_DIMENSION]
*/
function parseDimension(raw) {
	if (raw === null) return void 0;
	if (!DECIMAL_DIGITS.test(raw)) return null;
	const n = Number(raw);
	if (n < 1 || n > 4e3) return null;
	return n;
}
export { validatorHeaders as _, canonicalTransformRedirect as a, isCacheableMediaKey as c, isRouteCachedMedia as d, matchInternalMediaKey as f, resolveTransformQuality as g, parseTransformParams as h, canDelegateImageHref as i, isCacheableMediaSource as l, originalMediaHeaders as m, MUTABLE_MEDIA_CACHE_CONTROL as n, canonicalTransformSearch as o, mediaCacheTag as p, cacheMediaResponse as r, getTransformFingerprint as s, IMMUTABLE_IMAGE_CACHE as t, isNotModified as u };
