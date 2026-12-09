globalThis.process ??= {};
globalThis.process.env ??= {};
import { F as unknown, M as string, P as union, S as literal, T as object, _ as discriminatedUnion, k as record, m as boolean, p as array, u as _enum, w as number } from "./schemas_DgbRFmg0.mjs";
// node_modules/@emdash-cms/plugin-types/dist/index.js
var PLUGIN_ROUTE_MAX_BODY_BYTES = 8388608;
var PLUGIN_ROUTE_DEFAULT_BODY_BYTES = 1048576;
var PLUGIN_ROUTE_MAX_MULTIPART_PART_BYTES = 1048576;
var PLUGIN_ROUTE_METHODS = [
	"GET",
	"HEAD",
	"POST",
	"PUT",
	"PATCH",
	"DELETE"
];
var PLUGIN_ROUTE_BODY_MODES = [
	"none",
	"json",
	"text",
	"bytes",
	"form-data"
];
var PLUGIN_ROUTE_RESPONSE_MODES = ["json", "raw"];
var HEADER_NAME_PATTERN = /^[!#$%&'*+.^_`|~0-9A-Za-z-]+$/;
var FORBIDDEN_REQUEST_HEADERS = /* @__PURE__ */ new Set([
	"authorization",
	"cookie",
	"cf-access-client-id",
	"cf-access-client-secret",
	"cf-access-jwt-assertion",
	"proxy-authorization",
	"set-cookie",
	"x-emdash-request"
]);
var declaredHeadersSchema = array(string().min(1).max(128).regex(HEADER_NAME_PATTERN, "Invalid HTTP header name")).max(32).superRefine((headers, ctx) => {
	const seen = /* @__PURE__ */ new Set();
	for (const [index, header] of headers.entries()) {
		const normalized = header.toLowerCase();
		if (FORBIDDEN_REQUEST_HEADERS.has(normalized) || normalized.startsWith("cf-access-")) ctx.addIssue({
			code: "custom",
			message: `Header "${header}" cannot be exposed to a sandboxed route`,
			path: [index]
		});
		if (seen.has(normalized)) ctx.addIssue({
			code: "custom",
			message: `Header "${header}" is declared more than once`,
			path: [index]
		});
		seen.add(normalized);
	}
});
var pluginRouteRequestSchema = object({
	body: _enum(PLUGIN_ROUTE_BODY_MODES),
	maxBytes: number().int().positive().max(PLUGIN_ROUTE_MAX_BODY_BYTES).optional(),
	headers: declaredHeadersSchema.optional()
}).superRefine((request, ctx) => {
	if (request.body === "none" && request.maxBytes !== void 0) ctx.addIssue({
		code: "custom",
		message: "maxBytes cannot be set when request.body is none",
		path: ["maxBytes"]
	});
});
var routeOptionsSchema = object({
	methods: array(_enum(PLUGIN_ROUTE_METHODS)).min(1).max(PLUGIN_ROUTE_METHODS.length).optional(),
	request: pluginRouteRequestSchema.optional(),
	response: _enum(PLUGIN_ROUTE_RESPONSE_MODES).optional(),
	public: boolean().optional(),
	permission: string().min(1).optional(),
	cacheControl: string().min(1).optional()
}).superRefine((route, ctx) => {
	if (route.methods && new Set(route.methods).size !== route.methods.length) ctx.addIssue({
		code: "custom",
		message: "Route methods must not contain duplicates"
	});
});
var routeNameSchema = string().min(1).regex(/^[a-zA-Z0-9][a-zA-Z0-9_\-/]*$/, "Route name must be a safe path segment");
var manifestRouteEntrySchema = routeOptionsSchema.extend({ name: routeNameSchema });
function normalizeManifestRoute(entry) {
	return typeof entry === "string" ? { name: entry } : entry;
}
function isJsonPostRouteContract(route) {
	return route.response !== "raw" && (route.methods === void 0 || route.methods.includes("POST")) && (route.request === void 0 || route.request.body === "json");
}
/**
* Zod schema for PluginManifest validation
*
* Used to validate manifest.json from plugin bundles at every parse site:
* - client-side bundle download
* - registry and legacy marketplace ingestion
* - `emdash-plugin` build and publish validation
*/
/**
* Current capability names — the ones authors should use going forward.
* See `PluginCapability` in `types.ts` for documentation of each.
*/
var CURRENT_PLUGIN_CAPABILITIES = [
	"network:request",
	"network:request:unrestricted",
	"content:read",
	"content:revisions:read",
	"content:write",
	"content:publish",
	"content:restore",
	"comments:read",
	"comments:moderate",
	"schema:read",
	"admin.editor-draft:read",
	"admin.editor-draft:patch",
	"hooks.content-policy:register",
	"taxonomies:read",
	"taxonomies:write",
	"bylines:read",
	"redirects:read",
	"redirects:write",
	"media:read",
	"media:bytes:read",
	"media:metadata:write",
	"media:write",
	"users:read",
	"email:send",
	"hooks.email-transport:register",
	"hooks.email-events:register",
	"hooks.page-fragments:register"
];
/**
* Legacy capability names accepted during the deprecation window.
* Normalized to current names via `normalizeCapability()` in types.ts
* before reaching the runtime. Plugin authors are warned at bundle/validate
* and hard-failed at publish.
*/
var DEPRECATED_PLUGIN_CAPABILITIES = [
	"network:fetch",
	"network:fetch:any",
	"read:content",
	"write:content",
	"read:media",
	"write:media",
	"read:users",
	"email:provide",
	"email:intercept",
	"page:inject"
];
/**
* Full set of accepted capability strings — current + deprecated.
*
* The manifest schema accepts both during the transition. The runtime only
* ever sees current names because `normalizeCapability()` rewrites legacy
* names at every external boundary (definePlugin, adaptSandboxEntry).
*/
var PLUGIN_CAPABILITIES = [...CURRENT_PLUGIN_CAPABILITIES, ...DEPRECATED_PLUGIN_CAPABILITIES];
/** Must stay in sync with FieldType in schema/types.ts */
var FIELD_TYPES = [
	"string",
	"text",
	"number",
	"integer",
	"boolean",
	"datetime",
	"select",
	"multiSelect",
	"portableText",
	"image",
	"file",
	"reference",
	"json",
	"slug",
	"repeater"
];
var HOOK_NAMES = [
	"plugin:install",
	"plugin:activate",
	"plugin:deactivate",
	"plugin:uninstall",
	"content:beforeSave",
	"content:afterSave",
	"content:beforeDelete",
	"content:afterDelete",
	"content:beforePublish",
	"content:beforeSchedule",
	"content:beforeUnpublish",
	"content:afterPublish",
	"content:afterUnpublish",
	"content:afterRestore",
	"content:afterSchedule",
	"content:afterUnschedule",
	"media:beforeUpload",
	"media:afterUpload",
	"cron",
	"email:beforeSend",
	"email:deliver",
	"email:afterSend",
	"comment:beforeCreate",
	"comment:moderate",
	"comment:afterCreate",
	"comment:afterModerate",
	"byline:afterSave",
	"byline:afterDelete",
	"page:metadata",
	"page:fragments"
];
/**
* Structured hook entry for manifest — name plus optional metadata.
* During a transition period, both plain strings and objects are accepted.
*/
var manifestHookEntrySchema = object({
	name: _enum(HOOK_NAMES),
	exclusive: boolean().optional(),
	priority: number().int().optional(),
	timeout: number().int().positive().optional(),
	dependencies: array(string().min(1)).optional(),
	errorPolicy: _enum(["continue", "abort"]).optional()
});
/**
* Structured route entry for manifest — name plus optional metadata.
* Both plain strings and objects are accepted; strings are normalized
* to `{ name }` objects via `normalizeManifestRoute()`.
*/
var pluginJsonSchema = record(string(), unknown());
var pluginMcpConfigSchema = object({ tools: array(object({
	name: string().min(1),
	description: string().min(1),
	route: string().min(1),
	permission: string().min(1),
	destructive: boolean(),
	inputSchema: pluginJsonSchema,
	outputSchema: pluginJsonSchema.optional()
})) });
/** Index field names must be valid identifiers to prevent SQL injection via JSON path expressions */
var indexFieldName = string().regex(/^[a-zA-Z][a-zA-Z0-9_]*$/);
var storageCollectionSchema = object({
	indexes: array(union([indexFieldName, array(indexFieldName)])),
	uniqueIndexes: array(union([indexFieldName, array(indexFieldName)])).optional()
});
var baseSettingFields = {
	label: string(),
	description: string().optional()
};
var settingFieldSchema = discriminatedUnion("type", [
	object({
		...baseSettingFields,
		type: literal("string"),
		default: string().optional(),
		multiline: boolean().optional()
	}),
	object({
		...baseSettingFields,
		type: literal("number"),
		default: number().optional(),
		min: number().optional(),
		max: number().optional()
	}),
	object({
		...baseSettingFields,
		type: literal("boolean"),
		default: boolean().optional()
	}),
	object({
		...baseSettingFields,
		type: literal("select"),
		options: array(object({
			value: string(),
			label: string()
		})),
		default: string().optional()
	}),
	object({
		...baseSettingFields,
		type: literal("secret")
	}),
	object({
		...baseSettingFields,
		type: literal("url"),
		default: string().optional(),
		placeholder: string().optional()
	}),
	object({
		...baseSettingFields,
		type: literal("email"),
		default: string().optional(),
		placeholder: string().optional()
	})
]);
var adminPageSchema = object({
	path: string(),
	label: string(),
	icon: string().optional(),
	group: string().trim().min(1).max(100).optional()
});
var dashboardWidgetSchema = object({
	id: string(),
	size: _enum([
		"full",
		"half",
		"third"
	]).optional(),
	title: string().optional()
});
var editorExtensionIdPattern = /^[a-z][a-z0-9_-]*$/;
var collectionSlugPattern = /^[a-z][a-z0-9_]*$/;
var editorCollectionsSchema = array(string().max(63).regex(collectionSlugPattern, "Invalid collection slug")).max(64).refine((collections) => new Set(collections).size === collections.length, { message: "Editor extension collections must be unique" });
var editorDraftFieldSelectorSchema = object({
	fields: array(string().max(63).regex(collectionSlugPattern, "Invalid field slug")).max(32).refine((fields) => new Set(fields).size === fields.length, { message: "Editor draft fields must be unique" }).optional(),
	translatable: literal(true).optional()
}).refine((selector) => (selector.fields?.length ?? 0) > 0 || selector.translatable === true, { message: "Editor draft selector must include fields or translatable" });
var editorDraftAccessSchema = object({
	read: editorDraftFieldSelectorSchema.optional(),
	patch: editorDraftFieldSelectorSchema.optional()
}).refine((access) => access.read !== void 0 || access.patch !== void 0, { message: "Editor draft access must include read or patch" });
var editorPanelSchema = object({
	id: string().min(1).max(64).regex(editorExtensionIdPattern, "Invalid editor panel id"),
	title: string().min(1).max(128),
	route: routeNameSchema.max(128),
	collections: editorCollectionsSchema.optional(),
	order: number().int().min(-1e3).max(1e3).optional(),
	draft: editorDraftAccessSchema.optional()
}).refine((extension) => extension.draft === void 0 || (extension.collections?.length ?? 0) > 0, {
	message: "Editor draft access requires explicit collection scope",
	path: ["collections"]
});
var editorActionConfirmSchema = object({
	title: string().min(1).max(128),
	text: string().min(1).max(1024),
	confirm: string().min(1).max(64),
	deny: string().min(1).max(64),
	style: literal("danger").optional()
});
var editorActionSchema = object({
	id: string().min(1).max(64).regex(editorExtensionIdPattern, "Invalid editor action id"),
	label: string().min(1).max(128),
	route: routeNameSchema.max(128),
	placement: _enum(["toolbar", "overflow"]),
	collections: editorCollectionsSchema.optional(),
	style: _enum(["default", "danger"]).optional(),
	confirm: editorActionConfirmSchema.optional(),
	draft: editorDraftAccessSchema.optional()
}).refine((action) => action.style !== "danger" || action.confirm !== void 0, {
	message: "Danger editor actions require confirmation",
	path: ["confirm"]
}).refine((extension) => extension.draft === void 0 || (extension.collections?.length ?? 0) > 0, {
	message: "Editor draft access requires explicit collection scope",
	path: ["collections"]
});
function uniqueExtensionIds(items, ctx, path) {
	const seen = /* @__PURE__ */ new Set();
	for (const [index, item] of (items ?? []).entries()) {
		if (seen.has(item.id)) ctx.addIssue({
			code: "custom",
			message: `Duplicate ${path} id`,
			path: [
				path,
				index,
				"id"
			]
		});
		seen.add(item.id);
	}
}
var pluginAdminConfigSchema = object({
	entry: string().optional(),
	settingsSchema: record(string(), settingFieldSchema).optional(),
	pages: array(adminPageSchema).optional(),
	widgets: array(dashboardWidgetSchema).optional(),
	editorPanels: array(editorPanelSchema).max(32).optional(),
	editorActions: array(editorActionSchema).max(32).optional(),
	fieldWidgets: array(object({
		name: string().min(1),
		label: string().min(1),
		fieldTypes: array(_enum(FIELD_TYPES)),
		elements: array(object({
			type: string(),
			action_id: string(),
			label: string().optional()
		}).loose()).optional()
	})).optional()
}).superRefine((admin, ctx) => {
	uniqueExtensionIds(admin.editorPanels, ctx, "editorPanels");
	uniqueExtensionIds(admin.editorActions, ctx, "editorActions");
});
/**
* An operation's constraint object. Open vocabulary: keys the runtime
* recognises are enforced, others are advisory. The bundler emits `{}` for a
* granted operation; presence (not value) signals the grant.
*/
var accessConstraints = record(string(), unknown());
/**
* Structured trust contract embedded in the bundle manifest. Mirrors
* `DeclaredAccess` in `@emdash-cms/plugin-types`. Categories are host
* subsystems; operations are modes of participation.
*/
var declaredAccessSchema = object({
	content: object({
		read: accessConstraints.optional(),
		revisionsRead: accessConstraints.optional(),
		write: accessConstraints.optional(),
		publish: accessConstraints.optional(),
		restore: accessConstraints.optional(),
		policy: accessConstraints.optional()
	}).optional(),
	comments: object({
		read: accessConstraints.optional(),
		moderate: accessConstraints.optional()
	}).optional(),
	schema: object({ read: accessConstraints.optional() }).optional(),
	admin: object({
		editorDraftRead: accessConstraints.optional(),
		editorDraftPatch: accessConstraints.optional()
	}).optional(),
	taxonomies: object({
		read: accessConstraints.optional(),
		write: accessConstraints.optional()
	}).optional(),
	bylines: object({ read: accessConstraints.optional() }).optional(),
	redirects: object({
		read: accessConstraints.optional(),
		write: accessConstraints.optional()
	}).optional(),
	media: object({
		read: accessConstraints.optional(),
		bytesRead: accessConstraints.optional(),
		metadataWrite: accessConstraints.optional(),
		write: accessConstraints.optional()
	}).optional(),
	network: object({ request: object({ allowedHosts: array(string()).min(1).optional() }).optional() }).optional(),
	email: object({
		send: accessConstraints.optional(),
		events: accessConstraints.optional(),
		transport: accessConstraints.optional()
	}).optional(),
	page: object({ fragments: accessConstraints.optional() }).optional(),
	users: object({ read: accessConstraints.optional() }).optional()
});
/**
* Zod schema matching the PluginManifest interface from types.ts.
*
* Every JSON.parse of a manifest.json should validate through this.
*
* `declaredAccess` is the trust contract; `capabilities`/`allowedHosts` are the
* runtime's enforcement currency. Apply `reconcileManifestAccess` after parsing
* to make them consistent (declaredAccess authoritative when present). Kept a
* plain object (no `.transform`) because callers `.pick()`/`.extend()` it.
*/
var pluginManifestBaseSchema = object({
	id: string().min(1),
	version: string().min(1),
	declaredAccess: declaredAccessSchema.optional(),
	capabilities: array(_enum(PLUGIN_CAPABILITIES)),
	allowedHosts: array(string()),
	storage: record(string(), storageCollectionSchema),
	hooks: array(union([_enum(HOOK_NAMES), manifestHookEntrySchema])),
	routes: array(union([routeNameSchema, manifestRouteEntrySchema])),
	mcp: pluginMcpConfigSchema.optional(),
	admin: pluginAdminConfigSchema
});
function validateEditorExtensionRoutes(manifest, ctx) {
	for (const [kind, extensions] of [["editorPanels", manifest.admin.editorPanels], ["editorActions", manifest.admin.editorActions]]) for (const [index, extension] of (extensions ?? []).entries()) {
		const matches = manifest.routes.filter((route) => (typeof route === "string" ? route : route.name) === extension.route);
		if (matches.length !== 1) {
			ctx.addIssue({
				code: "custom",
				message: matches.length === 0 ? "Editor extension route is not declared" : "Editor extension route must be declared exactly once",
				path: [
					"admin",
					kind,
					index,
					"route"
				]
			});
			continue;
		}
		const route = matches[0];
		if (!route) continue;
		if (typeof route !== "string" && route.public === true) ctx.addIssue({
			code: "custom",
			message: "Editor extension routes must be private",
			path: [
				"admin",
				kind,
				index,
				"route"
			]
		});
		if (typeof route !== "string" && !isJsonPostRouteContract(route)) ctx.addIssue({
			code: "custom",
			message: "Editor extension routes must accept POST JSON requests and return JSON",
			path: [
				"admin",
				kind,
				index,
				"route"
			]
		});
	}
}
function validateUniqueRoutes(manifest, ctx) {
	const seen = /* @__PURE__ */ new Set();
	for (const [index, route] of manifest.routes.entries()) {
		const name = typeof route === "string" ? route : route.name;
		if (seen.has(name)) ctx.addIssue({
			code: "custom",
			message: `Route "${name}" must be declared exactly once`,
			path: ["routes", index]
		});
		seen.add(name);
	}
}
function validateMcpToolRoutes(manifest, ctx) {
	for (const [index, tool] of (manifest.mcp?.tools ?? []).entries()) {
		const route = manifest.routes.find((candidate) => (typeof candidate === "string" ? candidate : candidate.name) === tool.route);
		if (typeof route === "string" || route === void 0 || route.public === true || route.permission !== tool.permission || !isJsonPostRouteContract(route)) ctx.addIssue({
			code: "custom",
			message: "MCP tools must reference a private POST-compatible JSON route",
			path: [
				"mcp",
				"tools",
				index,
				"route"
			]
		});
	}
}
function validateBlockKitAdminRoute(manifest, ctx) {
	if ((manifest.admin.pages?.length ?? 0) === 0 && (manifest.admin.widgets?.length ?? 0) === 0) return;
	const routeIndex = manifest.routes.findIndex((route) => (typeof route === "string" ? route : route.name) === "admin");
	if (routeIndex < 0) return;
	const route = manifest.routes[routeIndex];
	if (!route) return;
	if (typeof route !== "string" && (route.public === true || !isJsonPostRouteContract(route))) ctx.addIssue({
		code: "custom",
		message: "Block Kit admin routes must be private POST-compatible JSON routes",
		path: ["routes", routeIndex]
	});
}
var pluginManifestSchema = pluginManifestBaseSchema.superRefine((manifest, ctx) => {
	validateUniqueRoutes(manifest, ctx);
	validateEditorExtensionRoutes(manifest, ctx);
	validateMcpToolRoutes(manifest, ctx);
	validateBlockKitAdminRoute(manifest, ctx);
});
/**
* Reconcile a parsed manifest's trust contract with its enforcement currency.
* `declaredAccess` is authoritative: when present, `capabilities`/`allowedHosts`
* are re-derived from it so what the runtime enforces always matches what was
* recorded and consented to. A pre-migration bundle without `declaredAccess`
* has it derived from the legacy capability list instead. The result always
* carries both, mutually consistent. Apply this at every bundle-parse site.
*/
function reconcileManifestAccess(manifest) {
	return manifest.declaredAccess ? {
		...manifest,
		...declaredAccessToCapabilities(manifest.declaredAccess)
	} : {
		...manifest,
		declaredAccess: capabilitiesToDeclaredAccess(manifest.capabilities, manifest.allowedHosts)
	};
}
function isObject(value) {
	return value !== null && typeof value === "object" && !Array.isArray(value);
}
function isStringArray(value) {
	return Array.isArray(value) && value.every((item) => typeof item === "string");
}
function compareStrings(left, right) {
	return left < right ? -1 : left > right ? 1 : 0;
}
function defineDataProperty(target, key, value) {
	Object.defineProperty(target, key, {
		value,
		writable: true,
		enumerable: true,
		configurable: true
	});
}
function canonicalizeJson(value, ancestors, path) {
	if (value === null || typeof value === "string" || typeof value === "boolean") return value;
	if (typeof value === "number") {
		if (!Number.isFinite(value)) throw new TypeError(`Non-finite number at ${path.join(".") || "root"}`);
		return Object.is(value, -0) ? 0 : value;
	}
	if (typeof value !== "object") throw new TypeError(`Non-JSON value at ${path.join(".") || "root"}`);
	if (Object.getOwnPropertySymbols(value).length > 0) throw new TypeError(`Symbol-keyed property at ${path.join(".") || "root"}`);
	if (ancestors.has(value)) throw new TypeError(`Circular value at ${path.join(".") || "root"}`);
	ancestors.add(value);
	let result;
	if (Array.isArray(value)) {
		const output = [];
		for (let index = 0; index < value.length; index++) {
			if (!Object.hasOwn(value, index)) throw new TypeError(`Sparse array at ${[...path, String(index)].join(".")}`);
			output.push(canonicalizeJson(value[index], ancestors, [...path, String(index)]));
		}
		result = Object.freeze(output);
	} else {
		const prototype = Object.getPrototypeOf(value);
		if (prototype !== Object.prototype && prototype !== null) throw new TypeError(`Non-JSON object at ${path.join(".") || "root"}`);
		const output = {};
		for (const key of Object.keys(value).toSorted(compareStrings)) {
			const descriptor = Object.getOwnPropertyDescriptor(value, key);
			if (!descriptor || !("value" in descriptor)) throw new TypeError(`Non-JSON property at ${[...path, key].join(".")}`);
			defineDataProperty(output, key, canonicalizeJson(descriptor.value, ancestors, [...path, key]));
		}
		result = Object.freeze(output);
	}
	ancestors.delete(value);
	return result;
}
function requireObject(value, path) {
	if (!isObject(value)) throw new TypeError(`Expected object at ${path.join(".") || "root"}`);
	return value;
}
function normalizeDeclaredAccess(value) {
	const canonical = requireObject(canonicalizeJson(value, /* @__PURE__ */ new Set(), []), []);
	const output = {};
	for (const category of Object.keys(canonical)) {
		const operations = requireObject(canonical[category], [category]);
		const normalizedOperations = {};
		for (const operation of Object.keys(operations)) {
			const constraints = requireObject(operations[operation], [category, operation]);
			const normalizedConstraints = { ...constraints };
			if (category === "network" && operation === "request" && Object.hasOwn(constraints, "allowedHosts")) {
				const hosts = constraints.allowedHosts;
				if (!isStringArray(hosts)) throw new TypeError("Expected network.request.allowedHosts to be an array of strings");
				normalizedConstraints.allowedHosts = Object.freeze([...new Set(hosts)].toSorted(compareStrings));
			}
			defineDataProperty(normalizedOperations, operation, Object.freeze(normalizedConstraints));
		}
		if (category === "comments" && Object.hasOwn(normalizedOperations, "moderate")) normalizedOperations.read ??= Object.freeze({});
		if (((category === "content" || category === "media" || category === "redirects" || category === "taxonomies") && Object.hasOwn(normalizedOperations, "write") || category === "content" && Object.hasOwn(normalizedOperations, "publish")) && !Object.hasOwn(normalizedOperations, "read")) normalizedOperations.read = Object.freeze({});
		if (category === "content" && Object.hasOwn(normalizedOperations, "revisionsRead")) normalizedOperations.read ??= Object.freeze({});
		defineDataProperty(output, category, Object.freeze(Object.fromEntries(Object.entries(normalizedOperations).toSorted(([left], [right]) => compareStrings(left, right)))));
	}
	return Object.freeze(output);
}
/**
* Returns an immutable, implication-closed declared-access value with recursively
* sorted keys and canonical host sets. Non-JSON runtime values throw TypeError.
*/
function canonicalizeDeclaredAccess(value) {
	return normalizeDeclaredAccess(value);
}
/**
* Mapping from deprecated capability names to their current replacements.
*
* Used to compare manifests across the rename without flagging spurious
* "capability changed" prompts on upgrade, and to produce the warning
* messages at bundle time.
*/
var CAPABILITY_RENAMES = Object.freeze({
	"network:fetch": "network:request",
	"network:fetch:any": "network:request:unrestricted",
	"read:content": "content:read",
	"write:content": "content:write",
	"read:media": "media:read",
	"write:media": "media:write",
	"read:users": "users:read",
	"email:provide": "hooks.email-transport:register",
	"email:intercept": "hooks.email-events:register",
	"page:inject": "hooks.page-fragments:register"
});
/**
* Type guard: is this capability one of the deprecated legacy names?
*
* Uses an own-property check so prototype keys like "toString" don't
* accidentally pass.
*/
function isDeprecatedCapability(cap) {
	return Object.hasOwn(CAPABILITY_RENAMES, cap);
}
/**
* Normalize a capability string -- deprecated names map to current names,
* current names pass through unchanged. Unknown strings are returned as-is
* so downstream validators can produce a precise error.
*/
function normalizeCapability(cap) {
	if (isDeprecatedCapability(cap)) return CAPABILITY_RENAMES[cap];
	return cap;
}
function normalizeCapabilities(caps) {
	const seen = /* @__PURE__ */ new Set();
	const out = [];
	for (const cap of caps) {
		const norm = normalizeCapability(cap);
		if (!seen.has(norm)) {
			seen.add(norm);
			out.push(norm);
		}
	}
	return out;
}
/**
* Lower a normalized capability list + `allowedHosts` into the structured
* `declaredAccess` contract. Total over the current capability vocabulary and
* the inverse of {@link declaredAccessToCapabilities} for implication-closed
* inputs (the shape `definePlugin` produces).
*
* Network semantics are faithful to the legacy capability/allowedHosts model:
* an ABSENT `allowedHosts` key means unrestricted (`network:request:unrestricted`);
* a PRESENT `allowedHosts` -- even an empty array -- means host-restricted
* (`network:request`), where the empty list is deny-all at the runtime boundary.
* An empty list never widens to unrestricted. (The record lexicon forbids the
* empty array and publish rejects `network:request` with no hosts, so deny-all
* only arises for non-registry/in-process plugins.)
*/
function capabilitiesToDeclaredAccess(capabilities, allowedHosts) {
	const caps = new Set(capabilities.map((c) => normalizeCapability(c)));
	const out = {};
	if (caps.has("content:read") || caps.has("content:revisions:read") || caps.has("content:write") || caps.has("content:publish")) {
		out.content = { read: {} };
		if (caps.has("content:write")) out.content.write = {};
	}
	if (caps.has("content:publish")) (out.content ??= {}).publish = {};
	if (caps.has("content:restore")) (out.content ??= {}).restore = {};
	if (caps.has("comments:read") || caps.has("comments:moderate")) {
		out.comments = { read: {} };
		if (caps.has("comments:moderate")) out.comments.moderate = {};
	}
	if (caps.has("content:revisions:read")) (out.content ??= {}).revisionsRead = {};
	if (caps.has("schema:read")) out.schema = { read: {} };
	if (caps.has("admin.editor-draft:read")) (out.admin ??= {}).editorDraftRead = {};
	if (caps.has("admin.editor-draft:patch")) (out.admin ??= {}).editorDraftPatch = {};
	if (caps.has("taxonomies:read") || caps.has("taxonomies:write")) {
		out.taxonomies = { read: {} };
		if (caps.has("taxonomies:write")) out.taxonomies.write = {};
	}
	if (caps.has("bylines:read")) out.bylines = { read: {} };
	if (caps.has("redirects:read") || caps.has("redirects:write")) {
		out.redirects = { read: {} };
		if (caps.has("redirects:write")) out.redirects.write = {};
	}
	if (caps.has("hooks.content-policy:register")) (out.content ??= {}).policy = {};
	if (caps.has("media:read") || caps.has("media:write")) {
		out.media = { read: {} };
		if (caps.has("media:write")) out.media.write = {};
	}
	if (caps.has("media:bytes:read")) (out.media ??= {}).bytesRead = {};
	if (caps.has("media:metadata:write")) (out.media ??= {}).metadataWrite = {};
	if (caps.has("network:request:unrestricted")) out.network = { request: {} };
	else if (caps.has("network:request")) out.network = { request: { allowedHosts: [...allowedHosts] } };
	if (caps.has("email:send")) (out.email ??= {}).send = {};
	if (caps.has("hooks.email-events:register")) (out.email ??= {}).events = {};
	if (caps.has("hooks.email-transport:register")) (out.email ??= {}).transport = {};
	if (caps.has("hooks.page-fragments:register")) out.page = { fragments: {} };
	if (caps.has("users:read")) out.users = { read: {} };
	return out;
}
/**
* Raise a `declaredAccess` block back to normalized capability strings +
* `allowedHosts` -- the runtime's internal enforcement currency. Total: every
* facet maps to exactly one capability. The result is closed under the same
* implications `definePlugin` applies (write implies read; unrestricted implies
* request), so it round-trips with {@link capabilitiesToDeclaredAccess}.
*/
function declaredAccessToCapabilities(declaredAccess) {
	const caps = /* @__PURE__ */ new Set();
	let allowedHosts = [];
	if (declaredAccess.content?.read) caps.add("content:read");
	if (declaredAccess.content?.revisionsRead) {
		caps.add("content:revisions:read");
		caps.add("content:read");
	}
	if (declaredAccess.content?.write) {
		caps.add("content:write");
		caps.add("content:read");
	}
	if (declaredAccess.content?.publish) {
		caps.add("content:publish");
		caps.add("content:read");
	}
	if (declaredAccess.content?.restore) caps.add("content:restore");
	if (declaredAccess.comments?.read) caps.add("comments:read");
	if (declaredAccess.comments?.moderate) {
		caps.add("comments:moderate");
		caps.add("comments:read");
	}
	if (declaredAccess.schema?.read) caps.add("schema:read");
	if (declaredAccess.admin?.editorDraftRead) caps.add("admin.editor-draft:read");
	if (declaredAccess.admin?.editorDraftPatch) caps.add("admin.editor-draft:patch");
	if (declaredAccess.content?.policy) caps.add("hooks.content-policy:register");
	if (declaredAccess.taxonomies?.read) caps.add("taxonomies:read");
	if (declaredAccess.taxonomies?.write) {
		caps.add("taxonomies:write");
		caps.add("taxonomies:read");
	}
	if (declaredAccess.bylines?.read) caps.add("bylines:read");
	if (declaredAccess.redirects?.read) caps.add("redirects:read");
	if (declaredAccess.redirects?.write) {
		caps.add("redirects:write");
		caps.add("redirects:read");
	}
	if (declaredAccess.media?.read) caps.add("media:read");
	if (declaredAccess.media?.bytesRead) caps.add("media:bytes:read");
	if (declaredAccess.media?.metadataWrite) caps.add("media:metadata:write");
	if (declaredAccess.media?.write) {
		caps.add("media:write");
		caps.add("media:read");
	}
	if (declaredAccess.network?.request) {
		const hosts = declaredAccess.network.request.allowedHosts;
		if (hosts === void 0) {
			caps.add("network:request:unrestricted");
			caps.add("network:request");
		} else {
			caps.add("network:request");
			allowedHosts = [...hosts];
		}
	}
	if (declaredAccess.email?.send) caps.add("email:send");
	if (declaredAccess.email?.events) caps.add("hooks.email-events:register");
	if (declaredAccess.email?.transport) caps.add("hooks.email-transport:register");
	if (declaredAccess.page?.fragments) caps.add("hooks.page-fragments:register");
	if (declaredAccess.users?.read) caps.add("users:read");
	return {
		capabilities: [...caps],
		allowedHosts
	};
}
/**
* Slug constraint per the registry lexicon: ASCII lowercase letter, then
* lowercase letters / digits / hyphen / underscore, max 64 chars. The lexicon
* description spells it out; the JSON itself only enforces minLength/maxLength
* so we add the regex check here.
*/
var PLUGIN_SLUG_RE = /^[a-z][a-z0-9_-]*$/;
/**
* Version constraint per the registry lexicon: a subset of semver 2.0 with
* the build-metadata suffix (`+...`) explicitly disallowed (atproto record
* keys can't contain `+`), and the version composed only of characters
* allowed in atproto record keys.
*
* The shape mirrors the official semver 2.0 BNF:
*
*   <major>.<minor>.<patch>[-<pre-release>]
*
* where each numeric component has no leading zeros (except the literal
* `0`), and the optional pre-release is `.`-separated identifiers, each
* being either a numeric (no leading zeros) or alphanumeric-with-hyphens
* (must include a non-digit if it has hyphens).
*
* If you want to accept build metadata, this is the wrong type -- the
* registry rejects it because the atproto rkey alphabet doesn't include
* `+`. Build metadata is "ignored when comparing versions" per semver
* anyway, so dropping it before publish is fine.
*/
var PLUGIN_VERSION_RE = /^(0|[1-9]\d*)\.(0|[1-9]\d*)\.(0|[1-9]\d*)(?:-((?:0|[1-9]\d*|\d*[a-zA-Z-][0-9a-zA-Z-]*)(?:\.(?:0|[1-9]\d*|\d*[a-zA-Z-][0-9a-zA-Z-]*))*))?$/;
function isPluginSlug(value) {
	return value.length > 0 && value.length <= 64 && PLUGIN_SLUG_RE.test(value);
}
function isPluginVersion(value) {
	return value.length > 0 && value.length <= 64 && PLUGIN_VERSION_RE.test(value);
}
export { reconcileManifestAccess as _, PLUGIN_ROUTE_MAX_MULTIPART_PART_BYTES as a, declaredAccessToCapabilities as c, isPluginSlug as d, isPluginVersion as f, pluginManifestSchema as g, normalizeManifestRoute as h, PLUGIN_ROUTE_MAX_BODY_BYTES as i, isDeprecatedCapability as l, normalizeCapabilities as m, PLUGIN_CAPABILITIES as n, canonicalizeDeclaredAccess as o, manifestRouteEntrySchema as p, PLUGIN_ROUTE_DEFAULT_BODY_BYTES as r, capabilitiesToDeclaredAccess as s, CAPABILITY_RENAMES as t, isJsonPostRouteContract as u, routeNameSchema as v };
