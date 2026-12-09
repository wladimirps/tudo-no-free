globalThis.process ??= {};
globalThis.process.env ??= {};
import { I as url, M as string, P as union, S as literal, T as object, m as boolean, p as array, u as _enum, w as number } from "./schemas_DgbRFmg0.mjs";
import { n as datetime } from "./iso_DrGz9h22.mjs";
import { n as number$1 } from "./coerce_CddqOtss.mjs";
import { t as LOCALE_CODE_PATTERN } from "./config-Cs_AwWXI_CXaAJ0tq.mjs";
import { r as isTerminalStatus, t as REDIRECT_RULE_STATUSES } from "./status-vvme29qV_cDNqiC8P.mjs";
// node_modules/emdash/dist/redirects-BQI0O1-M.mjs
/** Valid role level values */
var VALID_ROLE_LEVELS = /* @__PURE__ */ new Set([
	10,
	20,
	30,
	40,
	50
]);
/** Role level — coerces string/number to valid RoleLevel (10|20|30|40|50) */
var roleLevel = number$1().int().refine((n) => VALID_ROLE_LEVELS.has(n), { message: "Invalid role level. Must be 10, 20, 30, 40, or 50" });
/** Pagination query params — cursor-based */
var cursorPaginationQuery = object({
	cursor: string().max(2048).optional().meta({ description: "Opaque cursor for pagination" }),
	limit: number$1().int().min(1).max(100).optional().default(50).meta({ description: "Maximum number of items to return (1-100, default 50)" })
}).meta({ id: "CursorPaginationQuery" });
object({
	limit: number$1().int().min(1).max(100).optional().default(50),
	offset: number$1().int().min(0).optional().default(0)
}).meta({ id: "OffsetPaginationQuery" });
/** Slug pattern: lowercase letters, digits, underscores; starts with letter */
var slugPattern = /^[a-z][a-z0-9_]*$/;
/** Matches http(s) scheme at start of URL */
var HTTP_SCHEME_RE = /^https?:\/\//i;
/** Validates that a URL string uses http or https scheme. Rejects javascript:/data: URI XSS vectors. */
var httpUrl = url().refine((url) => HTTP_SCHEME_RE.test(url), "URL must use http or https");
/**
* BCP 47 locale code — language with optional script/region subtags (e.g. en, en-US, pt-BR, es-419, zh-Hant).
* Validation is case-insensitive, but the value is preserved verbatim because the site config, stored
* `locale` columns, and public query path all keep the raw BCP-47 casing.
*/
var localeCode = string().regex(LOCALE_CODE_PATTERN, "Invalid locale code");
/** Shared `?locale=xx` query shape for endpoints that filter by locale. */
var localeFilterQuery = object({ locale: localeCode.optional() }).meta({ id: "LocaleFilterQuery" });
/** Standard API error response */
var apiErrorSchema = object({
	success: literal(false).meta({ description: "Discriminant: always false for errors" }),
	error: object({
		code: string().meta({
			description: "Machine-readable error code",
			examples: ["NOT_FOUND"]
		}),
		message: string().meta({ description: "Human-readable error message" })
	})
}).meta({ id: "ApiError" });
/** Wrap a data schema in the standard success envelope: { success: true, data: T } */
function successEnvelope(dataSchema) {
	return object({
		success: literal(true).meta({ description: "Discriminant: always true for success" }),
		data: dataSchema
	});
}
/** Standard delete response */
var deleteResponseSchema = object({ deleted: literal(true) }).meta({ id: "DeleteResponse" });
/** Media delete response: `storageDeleted` is false when the stored file survived and is retried by cleanup */
var mediaDeleteResponseSchema = deleteResponseSchema.extend({ storageDeleted: boolean() }).meta({ id: "MediaDeleteResponse" });
object({ count: number().int().min(0) }).meta({ id: "CountResponse" });
var redirectType = number$1().int().refine((n) => REDIRECT_RULE_STATUSES.includes(n), { message: "Redirect type must be 301, 302, 307, 308, 410, or 451" });
/** Matches CR or LF characters */
var CRLF = /[\r\n]/;
/** Path must start with / and not be protocol-relative, contain no CRLF, and no path traversal */
var urlPath = string().min(1).refine((s) => s.startsWith("/") && !s.startsWith("//"), { message: "Must be a path starting with / (no protocol-relative URLs)" }).refine((s) => !CRLF.test(s), { message: "URL must not contain newline characters" }).refine((s) => {
	try {
		return !decodeURIComponent(s).split("/").includes("..");
	} catch {
		return false;
	}
}, { message: "URL must not contain path traversal segments" });
var createRedirectBody = object({
	source: urlPath,
	destination: union([urlPath, literal("")]).optional(),
	type: redirectType.optional().default(301),
	enabled: boolean().optional().default(true),
	groupName: string().nullish()
}).refine((o) => isTerminalStatus(o.type ?? 301) || !!o.destination, {
	message: "destination is required for redirect types (301, 302, 307, 308)",
	path: ["destination"]
}).meta({ id: "CreateRedirectBody" });
var updateRedirectBody = object({
	source: urlPath.optional(),
	destination: union([urlPath, literal("")]).optional(),
	type: redirectType.optional(),
	enabled: boolean().optional(),
	groupName: string().nullish()
}).refine((o) => Object.values(o).some((v) => v !== void 0), { message: "At least one field must be provided" }).meta({ id: "UpdateRedirectBody" });
var redirectsListQuery = cursorPaginationQuery.extend({
	search: string().optional(),
	group: string().optional(),
	enabled: _enum(["true", "false"]).transform((v) => v === "true").optional(),
	auto: _enum(["true", "false"]).transform((v) => v === "true").optional()
}).meta({ id: "RedirectsListQuery" });
var notFoundListQuery = cursorPaginationQuery.extend({ search: string().optional() }).meta({ id: "NotFoundListQuery" });
var notFoundSummaryQuery = object({ limit: number$1().int().min(1).max(100).optional().default(50) });
var notFoundPruneBody = object({ olderThan: datetime({ message: "olderThan must be an ISO 8601 datetime" }).or(datetime({
	precision: -1,
	message: "olderThan must be an ISO 8601 datetime"
})) }).meta({ id: "NotFoundPruneBody" });
var redirectSchema = object({
	id: string(),
	source: string(),
	destination: string(),
	type: number().int(),
	isPattern: boolean(),
	enabled: boolean(),
	hits: number().int(),
	lastHitAt: string().nullable(),
	groupName: string().nullable(),
	auto: boolean(),
	createdAt: string(),
	updatedAt: string()
}).meta({ id: "Redirect" });
var redirectListResponseSchema = object({
	items: array(redirectSchema),
	nextCursor: string().optional(),
	loopRedirectIds: array(string()).optional()
}).meta({ id: "RedirectListResponse" });
var notFoundEntrySchema = object({
	id: string(),
	path: string(),
	referrer: string().nullable(),
	userAgent: string().nullable(),
	ip: string().nullable(),
	createdAt: string()
}).meta({ id: "NotFoundEntry" });
var notFoundListResponseSchema = object({
	items: array(notFoundEntrySchema),
	nextCursor: string().optional()
}).meta({ id: "NotFoundListResponse" });
var notFoundSummarySchema = object({
	path: string(),
	count: number().int(),
	lastSeen: string(),
	topReferrer: string().nullable()
}).meta({ id: "NotFoundSummary" });
var notFoundSummaryResponseSchema = object({ items: array(notFoundSummarySchema) }).meta({ id: "NotFoundSummaryResponse" });
export { roleLevel as _, httpUrl as a, updateRedirectBody as b, mediaDeleteResponseSchema as c, notFoundPruneBody as d, notFoundSummaryQuery as f, redirectsListQuery as g, redirectSchema as h, deleteResponseSchema as i, notFoundListQuery as l, redirectListResponseSchema as m, createRedirectBody as n, localeCode as o, notFoundSummaryResponseSchema as p, cursorPaginationQuery as r, localeFilterQuery as s, apiErrorSchema as t, notFoundListResponseSchema as u, slugPattern as v, successEnvelope as y };
