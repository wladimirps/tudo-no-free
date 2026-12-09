globalThis.process ??= {};
globalThis.process.env ??= {};
// \0virtual:emdash/config
var config_default = {
	"database": {
		"entrypoint": "@emdash-cms/cloudflare/db/d1",
		"config": {
			"binding": "DB",
			"session": "auto",
			"coalesce": true
		},
		"type": "sqlite",
		"migrations": {
			"entrypoint": "@emdash-cms/cloudflare/internal/db/d1-migrations",
			"manifestConfig": { "binding": "DB" }
		},
		"supportsRequestScope": true,
		"supportsCoalescing": true,
		"supportsCollectionDeletionGuard": true
	},
	"migrations": { "runtime": "auto" },
	"storage": {
		"entrypoint": "@emdash-cms/cloudflare/storage/r2",
		"config": { "binding": "MEDIA" }
	},
	"objectCacheEnabled": false,
	"astroVersion": "7.4.1",
	"astroCspEnabled": false,
	"trailingSlash": "ignore",
	"robotsTxtOverridden": false,
	"imageRoute": "/_image",
	"imageEndpointRoute": "/_image",
	"sessionCookieName": "astro-session"
};
export { config_default as t };
