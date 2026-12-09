globalThis.process ??= {};
globalThis.process.env ??= {};
import { t as createConsoleLogger } from "./console_B7pFbTYg.mjs";
import { t as level } from "./_virtual_astro_logger_N2-ZMqvY.mjs";
import { n as getImage$1 } from "./assets_Dmj3T0ul.mjs";
// \0virtual:astro:get-image
var imageConfig = {
	"endpoint": {
		"entrypoint": "@emdash-cms/cloudflare/image-endpoint",
		"route": "/_image"
	},
	"service": {
		"entrypoint": "@astrojs/cloudflare/image-service-workerd",
		"config": {}
	},
	"dangerouslyProcessSVG": false,
	"domains": [
		"cdn.pixabay.com",
		"images.unsplash.com",
		"cdn.pixabay.com",
		"images.unsplash.com"
	],
	"remotePatterns": [{ "pathname": "/_emdash/api/media/file/**" }],
	"responsiveStyles": true
};
Object.defineProperties(imageConfig, {
	assetQueryParams: {
		value: void 0,
		enumerable: false,
		configurable: true
	},
	staticImageConfig: {
		value: {
			"base": "/",
			"assetsDir": "_astro"
		},
		enumerable: false,
		configurable: true
	}
});
var _astroLogger = createConsoleLogger({ level });
var _runtimeLogger = {
	info: (message) => _astroLogger.info(null, message),
	warn: (message) => _astroLogger.warn(null, message),
	error: (message) => _astroLogger.error(null, message)
};
var getImage = async (options) => await getImage$1(options, imageConfig, _runtimeLogger);
export { getImage };
