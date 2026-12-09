globalThis.process ??= {};
globalThis.process.env ??= {};
import { n as imageConfig } from "./_astro_assets_DCPaNWek.mjs";
import { a as fetchWithRedirects } from "./assets_Dmj3T0ul.mjs";
// node_modules/@astrojs/cloudflare/node_modules/@astrojs/internal-helpers/dist/path.js
/**
* Checks whether the path is considered a remote path.
* Remote means untrusted in this context, so anything that isn't a straightforward
* local path is considered remote.
*
* @param src
*/
function isRemotePath(src) {
	if (!src) return false;
	const trimmed = src.trim();
	if (!trimmed) return false;
	let decoded = trimmed;
	let previousDecoded = "";
	let maxIterations = 10;
	while (decoded !== previousDecoded && maxIterations > 0) {
		previousDecoded = decoded;
		try {
			decoded = decodeURIComponent(decoded);
		} catch {
			break;
		}
		maxIterations--;
	}
	if (/^[a-zA-Z]:/.test(decoded)) return false;
	if (decoded[0] === "/" && /^\/[\w.@-]/.test(decoded)) return false;
	if (decoded[0] === "\\") return true;
	if (decoded.startsWith("//")) return true;
	try {
		const url = new URL(decoded, "http://n");
		if (url.username || url.password) return true;
		if (decoded.includes("@") && !url.pathname.includes("@") && !url.search.includes("@")) return true;
		if (url.origin !== "http://n") {
			if (url.protocol.toLowerCase() === "file:") return false;
			return true;
		}
		if (URL.canParse(decoded)) return true;
		return false;
	} catch {
		return true;
	}
}
// node_modules/@astrojs/cloudflare/node_modules/@astrojs/internal-helpers/dist/remote.js
/**
* Evaluates whether a given URL matches the specified remote pattern based on protocol, hostname, port, and pathname.
*
* @param {URL} url - The URL object to be matched against the remote pattern.
* @param {RemotePattern} remotePattern - The remote pattern object containing the protocol, hostname, port, and pathname to match.
* @return {boolean} Returns `true` if the URL matches the given remote pattern; otherwise, `false`.
*/
function matchPattern(url, remotePattern) {
	return matchOrigin(url, remotePattern) && matchPathname(url, remotePattern.pathname, true);
}
/**
* Evaluates whether a URL's protocol, hostname and port match a pattern. This is the single
* place these rules live: image `remotePatterns` and `domains`, and `security.allowedDomains`,
* all match through it.
*
* @param url - The protocol (with trailing colon), hostname and port to match.
* @param pattern - The pattern to match against. Its `pathname` is ignored.
* @return `true` if the protocol, hostname and port all match; otherwise, `false`.
*/
function matchOrigin(url, pattern) {
	return matchProtocol(url, pattern.protocol) && matchHostname(url, pattern.hostname, true) && matchPort(url, pattern.port);
}
var DEFAULT_PORTS = {
	http: "80",
	https: "443"
};
/**
* Checks if the given URL's port matches the specified port. A URL without a port is compared
* using its protocol's default port, so `443` matches `https://example.com`.
*
* @param url - The URL whose port will be checked.
* @param [port] - The port to match against the URL's port. If not provided, any port matches.
* @return `true` if the URL's port matches the specified port or if no port is provided; otherwise, `false`.
*/
function matchPort(url, port) {
	return !port || port === (url.port || DEFAULT_PORTS[url.protocol.slice(0, -1)]);
}
/**
* Compares the protocol of the provided URL with a specified protocol.
*
* @param url - The URL whose protocol needs to be checked.
* @param [protocol] - The protocol to compare against, without the trailing colon. If not
*   provided, only `http` and `https` match. Any other protocol, such as `data`, must be
*   listed explicitly.
* @return `true` if the protocol matches; otherwise, `false`.
*/
function matchProtocol(url, protocol) {
	const urlProtocol = url.protocol.slice(0, -1).toLowerCase();
	if (!protocol) return urlProtocol === "http" || urlProtocol === "https";
	return protocol.toLowerCase() === urlProtocol;
}
/**
* Matches a given URL's hostname against a specified hostname, with optional support for wildcard patterns.
*
* @param {URL} url - The URL object whose hostname is to be matched.
* @param {string} [hostname] - The hostname to match against. Supports wildcard patterns if `allowWildcard` is `true`.
* @param {boolean} [allowWildcard=false] - Indicates whether wildcard patterns in the `hostname` parameter are allowed.
* @return {boolean} - Returns `true` if the URL's hostname matches the given hostname criteria; otherwise, `false`.
*/
function matchHostname(url, hostname, allowWildcard = false) {
	if (!hostname) return true;
	else if (!allowWildcard || !hostname.startsWith("*")) return hostname === url.hostname;
	else if (hostname.startsWith("**.")) {
		const slicedHostname = hostname.slice(2);
		return slicedHostname !== url.hostname && url.hostname.endsWith(slicedHostname);
	} else if (hostname.startsWith("*.")) {
		const slicedHostname = hostname.slice(1);
		if (!url.hostname.endsWith(slicedHostname)) return false;
		const subdomainWithDot = url.hostname.slice(0, -(slicedHostname.length - 1));
		return subdomainWithDot.endsWith(".") && !subdomainWithDot.slice(0, -1).includes(".");
	}
	return false;
}
/**
* Matches a given URL's pathname against a specified pattern, with optional support for wildcards.
*
* @param {URL} url - The URL object containing the pathname to be matched.
* @param {string} [pathname] - The pathname pattern to match the URL against.
* @param {boolean} [allowWildcard=false] - Determines whether wildcard matching is allowed.
* @return {boolean} - Returns `true` if the URL's pathname matches the specified pattern; otherwise, `false`.
*/
function matchPathname(url, pathname, allowWildcard = false) {
	if (!pathname) return true;
	else if (!allowWildcard || !pathname.endsWith("*")) return pathname === url.pathname;
	else if (pathname.endsWith("/**")) {
		const slicedPathname = pathname.slice(0, -2);
		return slicedPathname !== url.pathname && url.pathname.startsWith(slicedPathname);
	} else if (pathname.endsWith("/*")) {
		const slicedPathname = pathname.slice(0, -1);
		if (!url.pathname.startsWith(slicedPathname)) return false;
		return url.pathname.slice(slicedPathname.length).split("/").filter(Boolean).length === 1;
	}
	return false;
}
/**
* Determines whether a given remote resource, identified by its source URL,
* is allowed based on specified domains and remote patterns.
*
* @param {string} src - The source URL of the remote resource to be validated.
* @param {Object} options - The configuration options for domain and pattern matching.
* @param {string[]} options.domains - A list of allowed domain names.
* @param {RemotePattern[]} options.remotePatterns - A list of allowed remote patterns for matching.
* @return {boolean} Returns `true` if the source URL matches any of the specified domains or remote patterns; otherwise, `false`.
*/
function isRemoteAllowed(src, { domains, remotePatterns }) {
	if (!URL.canParse(src)) return false;
	const url = new URL(src);
	if (![
		"http:",
		"https:",
		"data:"
	].includes(url.protocol)) return false;
	return domains.some((domain) => matchProtocol(url) && matchHostname(url, domain)) || remotePatterns.some((remotePattern) => matchPattern(url, remotePattern));
}
// node_modules/@astrojs/cloudflare/dist/utils/image-binding-transform-stream.js
var qualityTable = {
	low: 25,
	mid: 50,
	high: 85,
	max: 100
};
var defaultQuality = 85;
var SVG_CONTENT_TYPE = "image/svg+xml";
/**
* Transforms an already-resolved image stream. Split out from `transform` so the build
* can hand over source bytes it read itself: during the build the original image lives
* in Astro's intermediate output rather than behind the ASSETS binding, so the worker
* has no way to fetch it.
*
* `sourceContentType` is the media type the source was served with. It resolves the output
* format for requests that carry no `f` parameter, which core omits whenever it cannot
* infer a source format from the URL — extensionless remote images such as
* `https://avatars.githubusercontent.com/u/1234` are the common case. Core leaves the
* format undefined there on purpose, expecting the image service to determine it from the
* source itself, as the Sharp service does. See withastro/astro.build#2610.
*/
async function transformStream(body, params, images, sourceContentType) {
	const supportedFormats = {
		jpeg: "image/jpeg",
		jpg: "image/jpeg",
		png: "image/png",
		gif: "image/gif",
		webp: "image/webp",
		avif: "image/avif"
	};
	const requestedFormat = params.get("f");
	const sourceType = sourceContentType?.split(";")[0].trim().toLowerCase();
	if (requestedFormat === "svg" || !requestedFormat && sourceType === SVG_CONTENT_TYPE) return new Response(body, { headers: { "Content-Type": sourceContentType || SVG_CONTENT_TYPE } });
	const outputFormat = requestedFormat ? supportedFormats[requestedFormat] : "image/webp";
	if (!outputFormat) return new Response(`Unsupported format: ${requestedFormat}`, { status: 400 });
	const qualityParam = params.get("q");
	const quality = qualityParam ? qualityTable[qualityParam] ?? Number.parseInt(qualityParam) : params.has("q") ? void 0 : defaultQuality;
	try {
		return (await images.input(body).transform({
			width: params.has("w") ? Number.parseInt(params.get("w")) : void 0,
			height: params.has("h") ? Number.parseInt(params.get("h")) : void 0,
			fit: params.get("fit")
		}).output({
			quality,
			format: outputFormat
		})).response();
	} catch (error) {
		if (error instanceof Error && error.message.startsWith("IMAGES_TRANSFORM_ERROR 9412")) return new Response("Source is not an image", { status: 400 });
		throw error;
	}
}
// node_modules/@astrojs/cloudflare/dist/utils/image-binding-transform.js
async function transform(rawUrl, images, assets) {
	const url = new URL(rawUrl);
	const href = url.searchParams.get("href");
	if (!href || isRemotePath(href) && !isRemoteAllowed(href, imageConfig)) return new Response("Forbidden", { status: 403 });
	const imageSrc = new URL(href, url.origin);
	let content;
	if (isRemotePath(href)) try {
		content = await fetchWithRedirects({
			url: imageSrc,
			imageConfig
		});
		if (!isRemoteAllowed(content.url, imageConfig)) return new Response("Forbidden", { status: 403 });
	} catch {
		return new Response("Not Found", { status: 404 });
	}
	else {
		content = await assets.fetch(imageSrc);
		if (!content.ok) return new Response("Not Found", { status: 404 });
	}
	if (!content.body) return new Response(null, { status: 404 });
	return transformStream(content.body, url.searchParams, images, content.headers.get("content-type"));
}
export { transform as t };
