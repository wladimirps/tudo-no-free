globalThis.process ??= {};
globalThis.process.env ??= {};
import { t as sql } from "./dist_BVTj6gZf.mjs";
import { t as PostgresAdapter } from "./postgres-adapter_B2iQ75a6.mjs";
import { AsyncLocalStorage } from "node:async_hooks";
// node_modules/emdash/src/deferred-tasks.ts
var DEFERRED_TASKS_KEY = Symbol.for("emdash:deferred-tasks");
var deferredTasks = globalThis[DEFERRED_TASKS_KEY] ?? (() => {
	const tasks = /* @__PURE__ */ new Set();
	globalThis[DEFERRED_TASKS_KEY] = tasks;
	return tasks;
})();
function trackDeferredTask(promise) {
	let tracked;
	tracked = promise.finally(() => deferredTasks.delete(tracked));
	deferredTasks.add(tracked);
	return tracked;
}
// node_modules/emdash/src/request-context.ts
/**
* EmDash Request Context
*
* Uses AsyncLocalStorage to provide request-scoped state to query functions
* without requiring explicit parameter passing. The middleware wraps next()
* in als.run(), making the context available to all code during rendering.
*
* Middleware always wraps each request in a context so per-request
* metrics (db.*, cache.*) can be surfaced via Server-Timing. The cost is
* one ALS frame per request — sub-microsecond, negligible compared to
* any real work.
*
* The AsyncLocalStorage instance is stored on globalThis with a Symbol key
* to guarantee a singleton even when bundlers duplicate this module across
* code-split chunks. Without this, Rollup/Vite may inline the module into
* multiple chunks (e.g. middleware and page components), each with its own
* ALS instance — breaking request-scoped state propagation.
*/
var ALS_KEY = Symbol.for("emdash:request-context");
var storage = globalThis[ALS_KEY] ?? (() => {
	const als = new AsyncLocalStorage();
	globalThis[ALS_KEY] = als;
	return als;
})();
/**
* Get the current request context.
* Returns undefined if no context is set (logged-out fast path).
*/
function getRequestContext() {
	return storage.getStore();
}
// node_modules/emdash/src/after.ts
/**
* Defer work past the HTTP response.
*
* Use for bookkeeping that doesn't need to complete before the client
* gets bytes — writes that record state, maintenance queries, cache
* refreshes. `after()` hands the promise to a host lifetime extender. A
* per-request `waitUntil` on `locals` (Netlify's `locals.netlify.context`, or
* `locals.waitUntil` set by the site) takes precedence over Vercel's request
* context, then `virtual:emdash/wait-until` (Cloudflare), with a workerd
* runtime probe when the adapter did not provide a binding.
*
* With none of these the task runs without one, which is only safe when the
* process outlives the response (`@astrojs/node`). Import failures are
* caught so tools that load core in plain Node (`astro check`, Vitest, etc.)
* work without either host module.
*/
var hostReady = (async () => {
	let longLivedProcess = false;
	try {
		const mod = await import("./wait-until_DfkzWz5k.mjs");
		if (mod.waitUntil) return {
			waitUntil: mod.waitUntil,
			longLivedProcess: false
		};
		longLivedProcess = mod.longLivedProcess === true;
	} catch {}
	try {
		return {
			waitUntil: (await import("cloudflare:workers")).waitUntil ?? null,
			longLivedProcess
		};
	} catch {
		return {
			waitUntil: null,
			longLivedProcess
		};
	}
})();
hostReady.catch(() => {});
var VERCEL_REQUEST_CONTEXT = Symbol.for("@vercel/request-context");
function requestWaitUntil() {
	const fromRequest = getRequestContext()?.hostWaitUntil?.();
	if (fromRequest) return fromRequest;
	const context = globalThis[VERCEL_REQUEST_CONTEXT]?.get?.();
	const waitUntil = context?.waitUntil;
	return typeof waitUntil === "function" ? waitUntil.bind(context) : void 0;
}
/**
* Schedule `fn` to run without blocking the response.
*
* Errors are caught and logged — a deferred task should never surface
* as an unhandled rejection because the response is long gone. Callers
* that care about errors should handle them inside `fn`.
*/
function after(fn) {
	const task = Promise.resolve().then(fn).catch((error) => {
		console.error("[emdash] deferred task failed:", error);
	});
	const promise = trackDeferredTask(getRequestContext()?.deferredTasks?.track(task) ?? task);
	const fromRequest = requestWaitUntil();
	if (fromRequest) {
		fromRequest(promise);
		return;
	}
	hostReady.then(({ waitUntil }) => {
		if (waitUntil) waitUntil(promise);
		return null;
	});
}
// node_modules/emdash/src/utils/base64.ts
/**
* Base64 encoding/decoding utilities.
*
* Uses native Uint8Array.prototype.toBase64 / Uint8Array.fromBase64 when
* available (workerd, Node 26+, modern browsers), falls back to btoa/atob.
*
* All base64url encoding uses the { alphabet: "base64url" } option natively
* or manual character replacement as fallback.
*
* Delete the fallback paths when the minimum Node version supports these
* methods natively.
*/
var hasNative = typeof Uint8Array.prototype.toBase64 === "function" && typeof Uint8Array.fromBase64 === "function";
/** Encode a UTF-8 string as standard base64. */
function encodeBase64(str) {
	const bytes = new TextEncoder().encode(str);
	if (hasNative) return bytes.toBase64();
	let binary = "";
	for (const b of bytes) binary += String.fromCharCode(b);
	return btoa(binary);
}
/** Decode a standard base64 string to a UTF-8 string. */
function decodeBase64(base64) {
	return new TextDecoder().decode(decodeBase64Bytes(base64));
}
/** Decode a standard base64 string to raw bytes (for binary payloads). */
function decodeBase64Bytes(base64) {
	if (hasNative) return Uint8Array.fromBase64(base64);
	const binary = atob(base64);
	const bytes = new Uint8Array(binary.length);
	for (let i = 0; i < binary.length; i++) bytes[i] = binary.charCodeAt(i);
	return bytes;
}
// node_modules/emdash/src/utils/init-lock.ts
function createInitLock() {
	return {
		ownerStartedAt: null,
		generation: 0
	};
}
var DEFAULT_DEADLINE_MS = 15e3;
var DEFAULT_POLL_MS = 50;
var MAX_WAIT_HEADROOM_MS = 15e3;
function sleep(ms) {
	return new Promise((resolve) => setTimeout(resolve, ms));
}
/**
* Return the cached value if present, otherwise initialize it under the
* lock. `init` is responsible for storing the value so that `getCached`
* returns it on subsequent calls — waiters re-check `getCached` after the
* owner finishes rather than sharing the owner's promise.
*
* `init` receives an `isCurrentClaim` predicate and must gate its cache
* publication on it: a slow init that was reclaimed past the deadline
* must not overwrite the value published by the reclaimer (for the
* runtime singleton that would orphan the reclaimer's active cron
* scheduler). A losing init should also tear down any side resources it
* started, since its result will never be published.
*/
async function initWithLock(lock, getCached, init, options) {
	const deadlineMs = options?.deadlineMs ?? DEFAULT_DEADLINE_MS;
	const pollMs = options?.pollMs ?? DEFAULT_POLL_MS;
	const maxWaitMs = options?.maxWaitMs ?? deadlineMs + MAX_WAIT_HEADROOM_MS;
	const waitStart = Date.now();
	for (;;) {
		const cached = getCached();
		if (cached !== null && cached !== void 0) return cached;
		const ownerStartedAt = lock.ownerStartedAt;
		if (ownerStartedAt === null || Date.now() - ownerStartedAt > deadlineMs) {
			lock.generation += 1;
			const claim = lock.generation;
			lock.ownerStartedAt = Date.now();
			try {
				const isCurrentClaim = () => lock.generation === claim;
				const initPromise = Promise.resolve().then(() => init(isCurrentClaim));
				options?.anchor?.(initPromise.then(() => void 0, () => void 0));
				return await initPromise;
			} finally {
				if (lock.generation === claim) lock.ownerStartedAt = null;
			}
		}
		if (Date.now() - waitStart > maxWaitMs) throw new Error(`initWithLock: timed out after ${maxWaitMs}ms waiting for initialization`);
		await sleep(pollMs);
	}
}
// node_modules/emdash/src/database/validate.ts
/**
* SQL Identifier Validation
*
* Validates identifiers (table names, column names, index names) before
* they are used in raw SQL expressions. This is the primary defense against
* SQL injection via dynamic identifier interpolation.
*
* @see AGENTS.md § Database: Never Interpolate Into SQL
*/
/**
* Pattern for safe SQL identifiers.
* Must start with a lowercase letter, followed by lowercase letters, digits, or underscores.
*/
var IDENTIFIER_PATTERN = /^[a-z][a-z0-9_]*$/;
/**
* Maximum length for SQL identifiers.
* SQLite has no formal limit, but we cap at 128 for sanity.
*/
var MAX_IDENTIFIER_LENGTH = 128;
/**
* Error thrown when an identifier fails validation.
*/
var IdentifierError = class extends Error {
	identifier;
	constructor(message, identifier) {
		super(message);
		this.identifier = identifier;
		this.name = "IdentifierError";
	}
};
/**
* Validate that a string is a safe SQL identifier.
*
* Safe identifiers match `/^[a-z][a-z0-9_]*$/` and are at most 128 characters.
* This prevents SQL injection when identifiers must be interpolated into raw SQL
* (e.g., dynamic table names, column names in json_extract paths).
*
* @param value - The string to validate
* @param label - Human-readable label for error messages (e.g., "field name", "table name")
* @throws {IdentifierError} If the value is not a valid identifier
*
* @example
* ```typescript
* validateIdentifier(fieldName, "field name");
* // safe to use in: json_extract(data, '$.${fieldName}')
* ```
*/
function validateIdentifier(value, label = "identifier") {
	if (!value || typeof value !== "string") throw new IdentifierError(`${label} must be a non-empty string`, String(value));
	if (value.length > MAX_IDENTIFIER_LENGTH) throw new IdentifierError(`${label} must be ${MAX_IDENTIFIER_LENGTH} characters or less, got ${value.length}`, value);
	if (!IDENTIFIER_PATTERN.test(value)) throw new IdentifierError(`${label} must match /^[a-z][a-z0-9_]*$/ (got "${value}")`, value);
}
// node_modules/emdash/src/database/dialect-helpers.ts
/**
* Detect dialect type from a Kysely instance via the adapter class.
*/
function detectDialect(db) {
	const adapter = db.getExecutor().adapter;
	if (adapter instanceof PostgresAdapter || adapter.constructor.name === "PostgresAdapter") return "postgres";
	return "sqlite";
}
function isSqlite(db) {
	return detectDialect(db) === "sqlite";
}
function isPostgres(db) {
	return detectDialect(db) === "postgres";
}
/** Literal substring position, avoiding D1's 50-byte LIKE pattern limit. */
function textPosition(db, value, term) {
	return isPostgres(db) ? sql`strpos(${value}, ${term})` : sql`instr(${value}, ${term})`;
}
function isAtomicBatchAdapter(adapter) {
	return "executeAtomicBatch" in adapter && typeof adapter.executeAtomicBatch === "function";
}
/**
* Execute a fixed statement list atomically when the active adapter supports
* it. Returns `null` for adapters that should use an ordinary transaction.
*/
async function executeAtomicBatchIfSupported(db, queries) {
	const adapter = db.getExecutor().adapter;
	if (!isAtomicBatchAdapter(adapter)) return null;
	return adapter.executeAtomicBatch(queries.map((query) => "isRawBuilder" in query ? query.compile(db) : query.compile()));
}
/**
* The backend's compound-SELECT ceiling, or null when it has none worth
* splitting statements for. Only the adapter knows: the limit is a property of
* the SQLite build behind the dialect, not of the SQL flavour, so two "sqlite"
* dialects can answer differently.
*
* A declared ceiling must be a positive integer — callers batch by it, and
* every other value silently misbehaves rather than failing: 0 and negatives
* never advance the batch cursor, fractions overlap batches and double-count,
* NaN yields an empty batch. A malformed declaration throws here, where the
* message can name the adapter.
*/
function compoundSelectLimit(db) {
	const adapter = db.getExecutor().adapter;
	if (!("compoundSelectLimit" in adapter)) return null;
	const limit = adapter.compoundSelectLimit;
	if (typeof limit !== "number" || !Number.isInteger(limit) || limit < 1) throw new Error(`${adapter.constructor.name} declares compoundSelectLimit ${String(limit)}; it must be a positive integer.`);
	return limit;
}
/**
* Default timestamp expression for column defaults.
* Wrapped in parens for use in CREATE TABLE ... DEFAULT (...).
*
* sqlite:   (datetime('now'))
* postgres: CURRENT_TIMESTAMP
*/
function currentTimestamp(db) {
	if (isPostgres(db)) return sql`CURRENT_TIMESTAMP`;
	return sql`(datetime('now'))`;
}
/**
* Build WHERE clause for status filtering on a content table.
* Scheduled content becomes public only after the publication sweep commits
* the row with a literal `published` status.
*/
function buildStatusCondition(_db, status, tablePrefix) {
	const statusField = tablePrefix ? `${tablePrefix}.status` : "status";
	return sql`${sql.ref(statusField)} = ${status}`;
}
/**
* Check if a table exists in the database.
*/
async function tableExists(db, tableName) {
	if (isPostgres(db)) return (await sql`
			SELECT EXISTS(
				SELECT 1 FROM information_schema.tables
				WHERE table_schema = current_schema() AND table_name = ${tableName}
			) as exists
		`.execute(db)).rows[0]?.exists === true;
	return (await sql`
		SELECT name FROM sqlite_master
		WHERE type = 'table' AND name = ${tableName}
	`.execute(db)).rows.length > 0;
}
/**
* Check if a column exists in the database.
*/
async function columnExists(db, tableName, columnName) {
	if (isPostgres(db)) return (await sql`
			SELECT EXISTS(
				SELECT 1 FROM information_schema.columns
				WHERE table_schema = current_schema()
					AND table_name = ${tableName}
					AND column_name = ${columnName}
			) as exists
		`.execute(db)).rows[0]?.exists === true;
	return (await sql`
		SELECT name FROM pragma_table_info(${tableName})
		WHERE name = ${columnName}
	`.execute(db)).rows.length > 0;
}
/**
* List tables matching a LIKE pattern.
*/
async function listTablesLike(db, pattern) {
	if (isPostgres(db)) return (await sql`
			SELECT table_name FROM information_schema.tables
			WHERE table_schema = current_schema() AND table_name LIKE ${pattern}
			ORDER BY table_name
		`.execute(db)).rows.map((r) => r.table_name);
	return (await sql`
		SELECT name FROM sqlite_master
		WHERE type = 'table' AND name LIKE ${pattern}
		ORDER BY name
	`.execute(db)).rows.map((r) => r.name);
}
/** Encode a cursor from order value + id, optionally carrying the ordered field values. */
function encodeCursor(orderValue, id, sortValues) {
	const payload = {
		orderValue,
		id
	};
	if (sortValues !== void 0 && sortValues.length > 0) payload.sortValues = sortValues;
	return encodeBase64(JSON.stringify(payload));
}
/**
* Thrown when a pagination cursor cannot be decoded.
*
* Repository callers should let this propagate; handler catch blocks
* map it to a structured `INVALID_CURSOR` error so client pagination
* bugs surface immediately rather than silently re-fetching the first
* page.
*/
var InvalidCursorError = class extends Error {
	constructor(cursor) {
		const display = cursor.length > 50 ? `${cursor.slice(0, 47)}...` : cursor;
		super(`Invalid pagination cursor: ${display}`);
		this.name = "InvalidCursorError";
	}
};
function isSortFieldBoundary(item) {
	if (item === null || typeof item !== "object") return false;
	const candidate = item;
	if (candidate.missing !== void 0 && typeof candidate.missing !== "boolean") return false;
	return true;
}
function normalizeSortBoundary(item) {
	if (isSortFieldBoundary(item)) return {
		value: item.value,
		missing: item.missing
	};
	return {
		value: item,
		missing: false
	};
}
/**
* Decode a cursor to order value + id.
*
* Throws `InvalidCursorError` if the cursor is empty, not valid base64,
* not valid JSON, or doesn't contain string `orderValue` and `id` fields.
*/
function decodeCursor(cursor) {
	if (!cursor) throw new InvalidCursorError(cursor);
	if (cursor.length > 4096) throw new InvalidCursorError(cursor);
	let parsed;
	try {
		parsed = JSON.parse(decodeBase64(cursor));
	} catch {
		throw new InvalidCursorError(cursor);
	}
	if (parsed === null || typeof parsed !== "object") throw new InvalidCursorError(cursor);
	const candidate = parsed;
	if (typeof candidate.orderValue !== "string" || typeof candidate.id !== "string") throw new InvalidCursorError(cursor);
	let sortValues;
	if (candidate.sortValues !== void 0) {
		if (!Array.isArray(candidate.sortValues)) throw new InvalidCursorError(cursor);
		sortValues = candidate.sortValues.map(normalizeSortBoundary);
	}
	return {
		orderValue: candidate.orderValue,
		id: candidate.id,
		sortValues
	};
}
var EmDashValidationError = class extends Error {
	details;
	constructor(message, details) {
		super(message);
		this.details = details;
		this.name = "EmDashValidationError";
	}
};
var ContentCollectionNotFoundError = class extends Error {
	constructor(collection) {
		super(`Collection '${collection}' not found`);
		this.name = "ContentCollectionNotFoundError";
	}
};
/**
* Thrown by `publish()` when called with `requireDue` for a row that is no
* longer due (its `scheduled_at` was cleared or pushed into the future between
* selection and publish — e.g. an editor unscheduled it). Lets the scheduled
* sweep skip the row silently rather than treating it as a publish failure.
*/
var ScheduledNotDueError = class extends Error {
	constructor(message = "Content is no longer scheduled to publish") {
		super(message);
		this.name = "ScheduledNotDueError";
	}
};
var ContentMutationConflictError = class extends Error {
	constructor(message = "Content changed while the operation was in progress") {
		super(message);
		this.name = "ContentMutationConflictError";
	}
};
var ContentSlugConflictError = class extends Error {
	constructor() {
		super("The slug is already used by another content entry");
		this.name = "ContentSlugConflictError";
	}
};
// node_modules/emdash/src/i18n/config.ts
var I18N_CONFIG_KEY = Symbol.for("emdash:i18n-config");
function configStore() {
	return globalThis;
}
/**
* Get the current i18n config.
* Returns null if i18n is not configured.
*/
function getI18nConfig() {
	return configStore()[I18N_CONFIG_KEY] ?? null;
}
/** Match a locale path or Astro code to the canonical content locale. */
function resolveConfiguredLocale(locale, config = getI18nConfig()) {
	const configured = config?.locales.find((candidate) => candidate.toLowerCase() === locale.toLowerCase());
	if (configured) return configured;
	const aliased = Object.entries(config?.localeAliases ?? {}).find(([code]) => code.toLowerCase() === locale.toLowerCase())?.[1];
	if (aliased === void 0) return locale;
	return config?.locales.find((candidate) => candidate.toLowerCase() === aliased.toLowerCase()) ?? aliased;
}
/** Stored locale spellings for one configured locale, in read-preference order. */
function getLocaleCandidates(locale) {
	const canonical = resolveConfiguredLocale(locale);
	const candidates = [canonical];
	const seen = /* @__PURE__ */ new Set([canonical.toLowerCase()]);
	for (const code of Object.keys(getI18nConfig()?.localeAliases ?? {})) if (resolveConfiguredLocale(code) === canonical && !seen.has(code.toLowerCase())) {
		candidates.push(code);
		seen.add(code.toLowerCase());
	}
	return candidates;
}
/** Rank a stored row's locale for a lookup by path or code. */
function getLocaleRank(stored, requested) {
	const candidates = getLocaleCandidates(requested);
	const rank = candidates.findIndex((candidate) => candidate.toLowerCase() === stored.toLowerCase());
	return rank === -1 ? candidates.length : rank;
}
/** Rank stored locale variants before moving to the next fallback locale. */
function getLocaleChainRank(stored, chain) {
	let offset = 0;
	for (const locale of chain) {
		const candidates = getLocaleCandidates(locale);
		const rank = getLocaleRank(stored, locale);
		if (rank < candidates.length) return offset + rank;
		offset += candidates.length;
	}
	return offset;
}
/**
* Check if i18n is enabled.
* Returns true when multiple locales are configured.
*/
function isI18nEnabled() {
	const config = getI18nConfig();
	return config != null && config.locales.length > 1;
}
/**
* Resolve fallback locale chain for a given locale.
* Returns array of locales to try, from most preferred to least.
* Always ends with defaultLocale.
*/
function getFallbackChain(locale) {
	const config = getI18nConfig();
	if (!config) return [locale];
	locale = resolveConfiguredLocale(locale, config);
	const chain = [locale];
	let current = locale;
	const visited = /* @__PURE__ */ new Set([locale]);
	while (config.fallback?.[current]) {
		const next = resolveConfiguredLocale(config.fallback[current], config);
		if (visited.has(next)) break;
		chain.push(next);
		visited.add(next);
		current = next;
	}
	if (!visited.has(config.defaultLocale)) chain.push(config.defaultLocale);
	return chain;
}
// node_modules/emdash/src/i18n/query.ts
/** Match both canonical paths and code-stamped rows written by older versions. */
function localeMatches(column, locale) {
	const candidates = getLocaleCandidates(locale);
	if (candidates.length === 1) return sql`${sql.ref(column)} = ${candidates[0]}`;
	return sql`${sql.ref(column)} IN (${sql.join(candidates)})`;
}
/** Prefer the configured path, then its Astro codes in configuration order. */
function localeOrder(column, locale) {
	const candidates = getLocaleCandidates(locale);
	return sql`CASE lower(${sql.ref(column)}) ${sql.join(candidates.map((candidate, rank) => sql`WHEN ${candidate.toLowerCase()} THEN ${sql.lit(rank)}`), sql` `)} ELSE ${sql.lit(candidates.length)} END`;
}
/** Compare locale columns without losing rows stored under an Astro code. */
function canonicalLocaleColumn(column) {
	const aliases = (getI18nConfig()?.locales ?? []).flatMap((locale) => getLocaleCandidates(locale).slice(1).map((code) => ({
		code,
		locale
	})));
	if (aliases.length === 0) return sql`${sql.ref(column)}`;
	return sql`CASE lower(${sql.ref(column)}) ${sql.join(aliases.map(({ code, locale }) => sql`WHEN ${code.toLowerCase()} THEN ${locale.toLowerCase()}`), sql` `)} ELSE lower(${sql.ref(column)}) END`;
}
/** Rank a row's code within its own configured locale; paths always rank first. */
function storedLocaleOrder(column) {
	const aliases = (getI18nConfig()?.locales ?? []).flatMap((locale) => getLocaleCandidates(locale).slice(1).map((code, index) => ({
		code,
		rank: index + 1
	})));
	if (aliases.length === 0) return sql`0`;
	return sql`CASE lower(${sql.ref(column)}) ${sql.join(aliases.map(({ code, rank }) => sql`WHEN ${code.toLowerCase()} THEN ${sql.lit(rank)}`), sql` `)} ELSE 0 END`;
}
/**
* Rank rows stored under the site's default locale first, the configured path
* ahead of its Astro codes. The comparison is case-sensitive so a row stored as
* `EN` does not rank level with `en`.
*/
function defaultLocaleFirst(column) {
	const candidates = getLocaleCandidates(getI18nConfig()?.defaultLocale ?? "en");
	return sql`CASE ${sql.ref(column)} ${sql.join(candidates.map((candidate, rank) => sql`WHEN ${candidate} THEN ${sql.lit(rank)}`), sql` `)} ELSE ${sql.lit(candidates.length)} END`;
}
export { tableExists as A, compoundSelectLimit as C, isPostgres as D, executeAtomicBatchIfSupported as E, after as F, getRequestContext as I, validateIdentifier as M, createInitLock as N, isSqlite as O, initWithLock as P, columnExists as S, detectDialect as T, InvalidCursorError as _, storedLocaleOrder as a, encodeCursor as b, getLocaleCandidates as c, isI18nEnabled as d, resolveConfiguredLocale as f, EmDashValidationError as g, ContentSlugConflictError as h, localeOrder as i, textPosition as j, listTablesLike as k, getLocaleChainRank as l, ContentMutationConflictError as m, defaultLocaleFirst as n, getFallbackChain as o, ContentCollectionNotFoundError as p, localeMatches as r, getI18nConfig as s, canonicalLocaleColumn as t, getLocaleRank as u, ScheduledNotDueError as v, currentTimestamp as w, buildStatusCondition as x, decodeCursor as y };
