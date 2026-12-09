globalThis.process ??= {};
globalThis.process.env ??= {};
import { t as sql } from "./dist_BVTj6gZf.mjs";
import { C as compoundSelectLimit, F as after, I as getRequestContext, M as validateIdentifier, a as storedLocaleOrder, d as isI18nEnabled, f as resolveConfiguredLocale, i as localeOrder, l as getLocaleChainRank, o as getFallbackChain, r as localeMatches, s as getI18nConfig, t as canonicalLocaleColumn, x as buildStatusCondition } from "./query_DB-puBcY.mjs";
import { f as createRevalidatingCache, g as singleFlightCached, h as invalidateSingleFlightCache, m as createSingleFlightCache, p as revalidatingCached, u as getDb } from "./loader_DMCXCQAF.mjs";
import { a as CacheNamespace, c as contentCacheNamespaces, i as setRequestCacheEntry, m as chunks, o as cachedQuery, p as isObjectCacheActive, r as requestCached } from "./request-cache_Dk5cst0n.mjs";
import { n as isMissingTableError } from "./db-errors_BzTlBrYp.mjs";
// node_modules/emdash/src/database/repositories/taxonomy-def.ts
/**
* Select definition rows (aliased `d`) with their taxonomy's structure.
* Qualify columns in `where` and `orderBy`: `id` and `name` exist on both tables.
*
* A row that has no group yet, because code without the group table wrote it
* during a rolling deploy, reads its own copy.
*/
function selectTaxonomyDefs(db, locale) {
	let query = db.selectFrom("_emdash_taxonomy_defs as d").leftJoin("_emdash_taxonomy_def_groups as g", "g.name", "d.name").select([
		"d.id",
		"d.name",
		"d.label",
		"d.label_singular",
		"d.created_at",
		"d.locale",
		"d.translation_group",
		sql`coalesce(g.hierarchical, d.hierarchical)`.as("hierarchical"),
		sql`coalesce(g.collections, d.collections)`.as("collections")
	]);
	if (locale !== void 0) query = query.where(localeMatches("d.locale", locale)).orderBy(localeOrder("d.locale", locale), "asc");
	return query;
}
/** Parse a stored `collections` value, skipping anything that isn't a string list. */
function parseTaxonomyCollections(value) {
	if (!value) return [];
	let parsed;
	try {
		parsed = JSON.parse(value);
	} catch {
		return [];
	}
	if (!Array.isArray(parsed)) return [];
	return [...new Set(parsed.filter((entry) => typeof entry === "string"))];
}
// node_modules/emdash/src/i18n/resolve.ts
/**
* Shared locale-resolution helpers.
*
* Matches the pattern used by `query.ts` for content: an explicit locale wins,
* otherwise we fall back to the request-context locale, otherwise to
* `defaultLocale` when i18n is enabled, otherwise to `undefined` (meaning "do
* not filter by locale" — legacy single-locale behaviour).
*/
/**
* Resolve the locale to use for a query given an optional explicit value.
* Returns `undefined` when no locale information is available; callers should
* treat that as "do not filter by locale".
*/
function resolveLocale(explicit) {
	if (explicit !== void 0) return resolveConfiguredLocale(explicit);
	const ctxLocale = getRequestContext()?.locale;
	if (ctxLocale !== void 0) return resolveConfiguredLocale(ctxLocale);
	const cfg = getI18nConfig();
	if (cfg && isI18nEnabled()) return cfg.defaultLocale;
}
/**
* Fallback chain to try when looking up a single item. When i18n is disabled
* or the locale is unspecified, returns a single-element array (or empty when
* no locale resolves) so callers can iterate uniformly.
*/
function resolveLocaleChain(explicit) {
	const locale = resolveLocale(explicit);
	if (locale === void 0) return [];
	if (!isI18nEnabled()) return [locale];
	return getFallbackChain(locale);
}
var REPEATED_SLASHES = /\/{2,}/g;
var TRAILING_SLASH = /\/$/;
var DATE_TOKEN = /\{(year|month|day|hour|minute|second)\}/g;
var OFFSETLESS_DATETIME = /^(\d{4}-\d{2}-\d{2})[ T](\d{2}:\d{2}(?::\d{2}(?:\.\d+)?)?)$/;
var pad2 = (n) => String(n).padStart(2, "0");
function parseUtcDate(date) {
	if (date instanceof Date) return date;
	const offsetless = OFFSETLESS_DATETIME.exec(date);
	return new Date(offsetless ? `${offsetless[1]}T${offsetless[2]}Z` : date);
}
/**
* Substitute WordPress-style date tokens (`{year}`, `{month}`, `{day}`,
* `{hour}`, `{minute}`, `{second}`) from a publish date. Month/day/time parts
* are zero-padded, mirroring WordPress (`%monthnum%`, `%day%`, ...). Tokens are
* left untouched when no valid date is available, so callers without a date
* (or unpublished entries) never produce a half-resolved URL.
*/
function applyDateTokens(path, date) {
	const d = date == null ? null : parseUtcDate(date);
	if (!d || Number.isNaN(d.getTime())) return path;
	const parts = {
		year: String(d.getUTCFullYear()),
		month: pad2(d.getUTCMonth() + 1),
		day: pad2(d.getUTCDate()),
		hour: pad2(d.getUTCHours()),
		minute: pad2(d.getUTCMinutes()),
		second: pad2(d.getUTCSeconds())
	};
	return path.replace(DATE_TOKEN, (match, key) => parts[key] ?? match);
}
/**
* Interpolate a collection `url_pattern` with a row's slug, id and publish date.
*
* Supported tokens: `{slug}`, `{id}`, and the date tokens `{year}`,
* `{month}`, `{day}`, `{hour}`, `{minute}`, `{second}` (resolved from `date`,
* for WordPress-style permalinks like `/{year}/{month}/{day}/{slug}.html`).
*
* Falls back to `/{collection}/{slug}` when no pattern is configured.
* Does NOT apply any locale prefix — pass the result through
* Astro's `getRelativeLocaleUrl` / `getAbsoluteLocaleUrl` (or the
* `localizePath` helper below) to add the locale segment.
*/
function interpolateUrlPattern(options) {
	const { pattern, collection, slug, id, date } = options;
	let path = (pattern ?? `/${encodeURIComponent(collection)}/{slug}`).replaceAll("{slug}", encodeURIComponent(slug)).replaceAll("{id}", encodeURIComponent(id));
	path = applyDateTokens(path, date);
	path = path.replace(REPEATED_SLASHES, "/");
	if (path.length > 1 && path.endsWith("/")) path = path.slice(0, -1);
	if (!path.startsWith("/")) path = `/${path}`;
	return path;
}
async function getHostTrailingSlash() {
	try {
		return (await import("./config_B5ihrfuq.mjs")).default?.trailingSlash ?? "ignore";
	} catch {
		return "ignore";
	}
}
/** Resolve a content row to its locale-aware route path. */
async function resolveLocalizedContentRoutePath(options) {
	const localized = await localizePath(interpolateUrlPattern(options), options.locale);
	if (localized === null) return null;
	if (options.trailingSlash === "always" && localized !== "/") return `${localized}/`;
	if (options.trailingSlash === "never" && localized !== "/") return localized.replace(TRAILING_SLASH, "");
	return localized;
}
/**
* Apply a locale prefix to a path, honouring the user's Astro `i18n`
* routing config (`prefixDefaultLocale`, custom `path`/`codes` mappings).
*
* Reads the resolved config from `astro:config/server`, which is always
* available regardless of whether i18n is enabled -- so this function
* works in both i18n and non-i18n builds without tripping Astro's
* `i18nNotEnabled` resolver (the case with importing `astro:i18n`).
*
* Returns:
*   - The original `path` when i18n is not configured.
*   - The original `path` for the default locale when
*     `prefixDefaultLocale` is false.
*   - `/{segment}{path}` for any other configured locale, where
*     `{segment}` is the locale's custom `path` if one is set,
*     otherwise the locale code.
*   - `null` when the row's locale isn't in the configured list.
*     Callers should drop the entry: a sitemap link to a route the
*     site can't serve is worse than no link at all (search engines
*     get a 404 / soft-404 and downrank the page).
*
* Falls back to `getI18nConfig()` (EmDash's mirror of the same config,
* populated at runtime startup) when `astro:config/server` is
* unavailable -- e.g. running outside an Astro build context, such as
* in vitest.
*/
async function localizePath(path, locale) {
	const segment = await resolveLocaleSegment(locale);
	if (segment === void 0) return null;
	if (segment === null || segment === "") return normalizePath(path);
	return normalizePath(`/${segment}${path}`);
}
/**
* The path prefix of a locale's pages, such as `/en`. Empty when the locale
* is the unprefixed default, isn't configured, or isn't given.
*/
async function localePathPrefix(locale) {
	if (!locale) return "";
	const root = await localizePath("/", locale);
	return root && root !== "/" ? root : "";
}
/**
* Resolve the URL segment to use for a locale.
*
* Returns:
*   - `null` when i18n isn't configured (caller should not prefix).
*   - `""` when the locale is the default locale and
*     `prefixDefaultLocale` is false (caller should not prefix).
*   - The locale's custom `path` value, or the locale string itself.
*   - `undefined` when the locale isn't in the configured list --
*     the row points at a route the site can't serve.
*/
async function resolveLocaleSegment(locale) {
	return resolveLocaleSegmentFromConfig(await readAstroI18nConfig(), locale);
}
/** @internal Exported for testing Astro object-locale routing without a virtual module. */
function resolveLocaleSegmentFromConfig(i18n, locale) {
	if (!i18n || !i18n.locales || i18n.locales.length <= 1) return null;
	let segment;
	let isDefault = locale === i18n.defaultLocale;
	for (const entry of i18n.locales) if (typeof entry === "string") {
		if (entry === locale) {
			segment = entry;
			break;
		}
	} else if (entry.path === locale || entry.codes.includes(locale)) {
		segment = entry.path;
		isDefault ||= entry.path === i18n.defaultLocale || entry.codes.includes(i18n.defaultLocale);
		break;
	}
	if (segment === void 0) return void 0;
	if (isDefault && !i18n.prefixDefaultLocale) return "";
	return segment;
}
var astroI18nCache;
async function readAstroI18nConfig() {
	if (astroI18nCache !== void 0) return astroI18nCache;
	try {
		const mod = await import("./server_ZtEyLCu1.mjs");
		if (!mod.i18n) {
			astroI18nCache = null;
			return null;
		}
		const routing = mod.i18n.routing;
		astroI18nCache = {
			defaultLocale: mod.i18n.defaultLocale,
			locales: mod.i18n.locales,
			prefixDefaultLocale: typeof routing === "object" ? routing.prefixDefaultLocale ?? false : false
		};
		return astroI18nCache;
	} catch {
		const cfg = getI18nConfig();
		if (!cfg || !isI18nEnabled()) {
			astroI18nCache = null;
			return null;
		}
		astroI18nCache = {
			defaultLocale: cfg.defaultLocale,
			locales: cfg.locales,
			prefixDefaultLocale: cfg.prefixDefaultLocale
		};
		return astroI18nCache;
	}
}
function normalizePath(path) {
	let p = path.replace(REPEATED_SLASHES, "/");
	if (p.length > 1 && p.endsWith("/")) p = p.slice(0, -1);
	if (!p.startsWith("/")) p = `/${p}`;
	return p;
}
// node_modules/emdash/src/schema/collection-slugs-cache.ts
var HOLDER_KEY = Symbol.for("emdash:collection-slugs@2");
var g = globalThis;
var holder = g[HOLDER_KEY] ?? (() => {
	const h = {
		cache: createSingleFlightCache(),
		fetchedAt: 0
	};
	g[HOLDER_KEY] = h;
	return h;
})();
var revalidateWindowMs = 6e4;
async function fetchSlugs(db) {
	const rows = await db.selectFrom("_emdash_collections").select("slug").execute();
	return new Set(rows.map((row) => row.slug));
}
function loadSlugs(db) {
	return singleFlightCached(holder.cache, async () => {
		const slugs = await fetchSlugs(db);
		holder.fetchedAt = Date.now();
		return slugs;
	}, {
		anchor: (promise) => after(() => promise),
		ownerTimeoutMs: 3e4
	});
}
/**
* Keep only the collections that have a `_emdash_collections` row, i.e. whose
* `ec_*` table the registry has created. When the filter would drop a
* collection and the cached set is older than the revalidation window, the
* set is re-fetched once so a collection created by another isolate becomes
* visible without waiting for an isolate recycle.
*/
async function filterToRegisteredCollections(db, collections) {
	if (collections.length === 0) return [];
	if (getRequestContext()?.dbIsIsolated === true) {
		const slugs = await requestCached("collection-slugs", () => fetchSlugs(db));
		return collections.filter((slug) => slugs.has(slug));
	}
	let slugs = await loadSlugs(db);
	let present = collections.filter((slug) => slugs.has(slug));
	if (present.length < collections.length && Date.now() - holder.fetchedAt > revalidateWindowMs) {
		holder.fetchedAt = Date.now();
		invalidateSingleFlightCache(holder.cache);
		slugs = await loadSlugs(db);
		present = collections.filter((slug) => slugs.has(slug));
	}
	return present;
}
/**
* Drop the cached slug set so the next reader re-fetches. Called from every
* schema-mutation path (`invalidateUrlPatternCache`, `SchemaRegistry`
* create/delete). Other isolates converge through bounded revalidation.
*/
function resetRegisteredCollectionsCache() {
	invalidateSingleFlightCache(holder.cache);
	holder.fetchedAt = 0;
}
/**
* Note that a query hit a missing `ec_*` table despite the slug filter: the
* cached set is stale (the collection was deleted on another isolate) or the
* registry has drifted from the physical schema. Drops the cached set at most
* once per revalidation window, so the delete case converges like the create
* case while genuine drift costs one slug re-fetch per window instead of one
* per render.
*/
function noteStaleRegisteredCollections() {
	if (Date.now() - holder.fetchedAt > revalidateWindowMs) resetRegisteredCollectionsCache();
}
// node_modules/emdash/src/taxonomies/term-counts.ts
/**
* Per-collection count branch. `taxonomy_id` stores the term's
* translation_group, so results are keyed by group (locale-independent) and
* each assignment is counted once per content translation group. When a
* locale is provided, only that group's matching content row contributes.
*
* Scoping to the taxonomy uses `translation_group IN (...)` rather than a
* join on `taxonomies.id` — the anchor row (id == group) can be deleted while
* sibling translations survive, and a plain join on `translation_group` would
* multiply counts by the number of locales.
*
* CROSS JOIN with the join predicate in WHERE keeps stats-blind SQLite/D1 from
* reordering content_taxonomies out of the outer position; it touches ec_* only
* through the translation-group index. Postgres treats this as an ordinary
* inner join and plans freely.
*/
function collectionBranch(db, taxonomyName, collection, locale) {
	return sql`
		SELECT ct.taxonomy_id AS taxonomy_id, COUNT(DISTINCT e.translation_group) AS count
		FROM content_taxonomies AS ct
		CROSS JOIN ${sql.ref(`ec_${collection}`)} AS e
		WHERE e.translation_group = ct.entry_id
			AND ct.collection = ${collection}
			AND ct.taxonomy_id IN (SELECT translation_group FROM taxonomies WHERE name = ${taxonomyName})
			${locale ? sql`AND ${localeMatches("e.locale", locale)}` : sql``}
			AND ${buildStatusCondition(db, "published", "e")}
			AND e.deleted_at IS NULL
		GROUP BY ct.taxonomy_id`;
}
async function runCounts(db, taxonomyName, collections, locale) {
	const branches = collections.map((collection) => collectionBranch(db, taxonomyName, collection, locale));
	const union = sql.join(branches, sql` UNION ALL `);
	const result = await sql`
		SELECT taxonomy_id, SUM(count) AS count
		FROM (${union}) AS per_collection
		GROUP BY taxonomy_id`.execute(db);
	const counts = /* @__PURE__ */ new Map();
	for (const row of result.rows) counts.set(row.taxonomy_id, Number(row.count));
	return counts;
}
function addCounts(into, from) {
	for (const [group, count] of from) into.set(group, (into.get(group) ?? 0) + count);
}
/**
* Counts for one batch of collections, degrading to a query per collection
* when a declared collection has no ec_* table so the rest still contribute.
*/
async function runBatch(db, taxonomyName, collections, locale) {
	try {
		return await runCounts(db, taxonomyName, collections, locale);
	} catch (error) {
		if (!isMissingTableError(error)) throw error;
		noteStaleRegisteredCollections();
	}
	const counts = /* @__PURE__ */ new Map();
	for (const collection of collections) try {
		addCounts(counts, await runCounts(db, taxonomyName, [collection], locale));
	} catch (error) {
		if (!isMissingTableError(error)) throw error;
	}
	return counts;
}
/**
* Count publicly-visible term assignments for one taxonomy, keyed by the
* term's translation_group (what `content_taxonomies.taxonomy_id` stores).
* When `locale` is provided, only entries in that locale contribute. Omitting
* it preserves the locale-agnostic API used by legacy callers.
*
* Counts are scoped to the taxonomy's declared collections — pass
* `TaxonomyDef.collections` (`_emdash_taxonomy_defs.collections`). Declared
* collections without a `_emdash_collections` row (the migration-seeded
* defaults declare `posts` unconditionally) are filtered out before any SQL
* is built, so no statement referencing a missing `ec_*` table is sent — a
* failed statement is logged by the database even when the caller recovers,
* flooding D1 observability with phantom errors. The missing-table guards in
* `runBatch` stay as the backstop for registry/table drift (e.g. a partially
* applied D1 create) and for a table dropped mid-flight, yielding a
* partial-but-correct count rather than a throw.
*
* One database round-trip for the whole taxonomy (UNION ALL across
* collections). On a backend that caps compound-SELECT terms — D1 allows five
* — the branches are split into one statement per batch, since a taxonomy
* declaring more collections than that would otherwise take down every path
* that shows counts. Per-collection sums are commutative, so batching cannot
* change the total.
*
* Callers on the public render path should go through the request-cached
* wrapper in `taxonomies/index.ts` so a page rendering both the widget and a
* term detail shares one computation.
*/
async function fetchVisibleTermCounts(db, taxonomyName, collections, locale) {
	const unique = [...new Set(collections)];
	for (const collection of unique) validateIdentifier(collection, "collection slug");
	if (unique.length === 0) return /* @__PURE__ */ new Map();
	const present = await filterToRegisteredCollections(db, unique);
	if (present.length === 0) return /* @__PURE__ */ new Map();
	const limit = compoundSelectLimit(db);
	const batched = limit === null ? [present] : chunks(present, limit);
	const batches = await Promise.all(batched.map((batch) => runBatch(db, taxonomyName, batch, locale)));
	const counts = /* @__PURE__ */ new Map();
	for (const batch of batches) addCounts(counts, batch);
	return counts;
}
// node_modules/emdash/src/taxonomies/index.ts
/**
* Runtime API for taxonomies.
*
* All helpers are locale-aware. When a locale is not passed explicitly we fall
* back to the request context or the configured `defaultLocale` (see
* `i18n/resolve.ts`).
*
* Because `content_taxonomies.taxonomy_id` stores the translation_group (not a
* specific term id), and `entry_id` stores the content translation_group, one
* assignment resolves to the requested locale on both sides.
*/
async function selectEntryTermRows(db, collection, entryIds, taxonomyName, locale) {
	validateIdentifier(collection, "collection slug");
	const tableName = `ec_${collection}`;
	const defaultLocale = getI18nConfig()?.defaultLocale ?? "en";
	const preferredMatch = locale ? localeMatches("exact_term.locale", locale) : sql`${canonicalLocaleColumn("exact_term.locale")} = ${canonicalLocaleColumn("content.locale")}`;
	const defaultMatch = localeMatches("default_term.locale", defaultLocale);
	const hasAliases = Object.keys(getI18nConfig()?.localeAliases ?? {}).length > 0;
	return (await sql`
		SELECT content.id AS entry_id,
			coalesce(exact_term.id, default_term.id) AS id,
			coalesce(exact_term.name, default_term.name) AS name,
			coalesce(exact_term.slug, default_term.slug) AS slug,
			coalesce(exact_term.label, default_term.label) AS label,
			coalesce(exact_term.parent_id, default_term.parent_id) AS parent_id,
			coalesce(exact_term.locale, default_term.locale) AS locale,
			coalesce(exact_term.translation_group, default_term.translation_group) AS translation_group
		FROM ${sql.ref(tableName)} AS content
		INNER JOIN content_taxonomies AS pivot
			ON pivot.entry_id = content.translation_group
			AND pivot.collection = ${collection}
		LEFT JOIN taxonomies AS exact_term
			ON exact_term.translation_group = pivot.taxonomy_id
			AND ${preferredMatch}
			${hasAliases ? sql`AND exact_term.id = (
				SELECT candidate.id FROM taxonomies AS candidate
				WHERE candidate.translation_group = pivot.taxonomy_id
					AND ${locale ? localeMatches("candidate.locale", locale) : sql`${canonicalLocaleColumn("candidate.locale")} = ${canonicalLocaleColumn("content.locale")}`}
				ORDER BY ${locale ? localeOrder("candidate.locale", locale) : storedLocaleOrder("candidate.locale")}, candidate.id LIMIT 1
			)` : sql``}
		LEFT JOIN taxonomies AS default_term
			ON default_term.translation_group = pivot.taxonomy_id
			AND ${defaultMatch}
			${hasAliases ? sql`AND default_term.id = (
				SELECT candidate.id FROM taxonomies AS candidate
				WHERE candidate.translation_group = pivot.taxonomy_id
					AND ${localeMatches("candidate.locale", defaultLocale)}
				ORDER BY ${localeOrder("candidate.locale", defaultLocale)}, candidate.id LIMIT 1
			)` : sql``}
		WHERE content.id IN (${sql.join(entryIds.map((id) => sql`${id}`))})
			AND coalesce(exact_term.id, default_term.id) IS NOT NULL
			${taxonomyName ? sql`AND coalesce(exact_term.name, default_term.name) = ${taxonomyName}` : sql``}
		ORDER BY coalesce(exact_term.label, default_term.label) ASC,
			coalesce(exact_term.id, default_term.id) ASC
	`.execute(db)).rows;
}
/**
* Every locale's definition rows, revalidated in the background after 30 seconds.
* The optional object cache remains authoritative when configured; isolated
* databases bypass the isolate snapshot.
*/
var TAXONOMY_DEFS_CACHE_KEY = Symbol.for("emdash:taxonomy-defs:swr");
var taxonomyDefsStore = globalThis;
var defsCache = taxonomyDefsStore[TAXONOMY_DEFS_CACHE_KEY] ?? (() => {
	const c = createRevalidatingCache();
	taxonomyDefsStore[TAXONOMY_DEFS_CACHE_KEY] = c;
	return c;
})();
/** Every locale's definition rows, straight from the database (no caching). */
async function fetchTaxonomyDefRows() {
	return (await selectTaxonomyDefs(await getDb()).orderBy("d.name", "asc").orderBy("d.locale", "asc").execute()).map(rowToTaxonomyDef);
}
/**
* Resolve the definition rows through the isolate fallback cache, bypassing it
* for isolated databases.
*/
function loadTaxonomyDefRows() {
	if (getRequestContext()?.dbIsIsolated) return fetchTaxonomyDefRows();
	return revalidatingCached(defsCache, fetchTaxonomyDefRows, (error) => console.error("[emdash:taxonomies] revalidating taxonomy definitions failed:", error));
}
/**
* Every locale's definition rows. Two-tier cache: per-request via
* `requestCached`, then the object cache when configured, else the isolate
* holder, so warm renders issue zero queries whatever locale they ask for.
*/
function getTaxonomyDefRows() {
	return requestCached("taxonomy-def-rows", async () => {
		if (await isObjectCacheActive()) return cachedQuery({
			namespace: CacheNamespace.TAXONOMIES,
			key: "defRows",
			load: fetchTaxonomyDefRows
		});
		return loadTaxonomyDefRows();
	});
}
/**
* One definition per taxonomy, in the first locale of `chain` that has one.
* A taxonomy with no definition anywhere on the chain still resolves, to its
* default-locale row or else its lowest locale: its structure is the same in
* every locale, and only the label falls back.
*/
function resolveDefs(rows, chain) {
	const defaultLocale = getI18nConfig()?.defaultLocale;
	const preference = defaultLocale === void 0 ? chain : [...chain, defaultLocale];
	const byName = /* @__PURE__ */ new Map();
	for (const row of rows) {
		const current = byName.get(row.name);
		if (!current || getLocaleChainRank(row.locale, preference) < getLocaleChainRank(current.locale, preference)) byName.set(row.name, row);
	}
	return [...byName.values()];
}
/**
* Get every taxonomy definition, one per taxonomy, labelled for the active
* locale (see `resolveDefs` for the fallback).
*/
async function getTaxonomyDefs(options = {}) {
	const chain = resolveLocaleChain(options.locale);
	return requestCached(`taxonomy-defs:${chain.join(",")}`, async () => resolveDefs(await getTaxonomyDefRows(), chain));
}
/**
* Get a single taxonomy definition by name, labelled for the active locale.
* Resolves whenever the taxonomy is defined in any locale (see `resolveDefs`).
*/
async function getTaxonomyDef(name, options = {}) {
	return (await getTaxonomyDefs(options)).find((def) => def.name === name) ?? null;
}
/**
* Object-cache namespaces for values that embed visible term counts: the
* taxonomy epoch (term/assignment writes) plus each counted collection's
* content epoch, so publishing, unpublishing, or trashing an entry
* invalidates the cached count promptly. Both content namespace generations
* participate so rolling deployments preserve invalidation in either direction.
*/
function termCountNamespaces(collections) {
	return [...[...new Set(collections)].flatMap((collection) => contentCacheNamespaces(collection)), CacheNamespace.TAXONOMIES];
}
/**
* All terms of a taxonomy in a specific locale (flat for non-hierarchical,
* tree for hierarchical).
*
* The term list and the visible-entry counts are loaded and cached separately:
* the list depends only on the taxonomy epoch, while the counts additionally
* depend on every counted collection's content epoch and cost an aggregate over
* the whole assignment pivot. Callers that don't render counts pass
* `includeCounts: false` and skip that aggregate entirely, while still sharing
* the term list with callers that do.
*/
async function getTaxonomyTerms(taxonomyName, options = {}) {
	const locale = resolveLocale(options.locale);
	const def = await getTaxonomyDef(taxonomyName, options);
	if (!def) return [];
	if (options.includeCounts === false) return getTermList(def, locale);
	const [terms, counts] = await Promise.all([getTermList(def, locale), getVisibleTermCounts(def.name, def.collections, locale)]);
	return withCounts(terms, counts);
}
/** Terms without counts, under the cache keys the layout prefetch warms. */
function getTermList(def, locale) {
	const localeKey = locale ?? "*";
	return requestCached(`taxonomy-terms:${def.name}:${localeKey}`, () => cachedQuery({
		namespace: CacheNamespace.TAXONOMIES,
		key: `termList:${def.name}:${localeKey}`,
		load: () => loadTaxonomyTerms(def, locale)
	}));
}
/**
* Copy a term list with counts attached. Counts are keyed by translation_group
* (what the pivot stores) and are locale-independent. Rebuilds every node so
* the shared, cached count-free list is never mutated.
*/
function withCounts(terms, counts) {
	return terms.map((term) => ({
		...term,
		count: counts.get(term.translationGroup ?? term.id) ?? 0,
		children: withCounts(term.children, counts)
	}));
}
async function loadTaxonomyTerms(def, locale) {
	let termsQuery = (await getDb()).selectFrom("taxonomies").selectAll().where("name", "=", def.name).orderBy("sort_order", "asc").orderBy("label", "asc");
	if (locale !== void 0) termsQuery = termsQuery.where(localeMatches("locale", locale)).orderBy(localeOrder("locale", locale), "asc");
	const flatTerms = (await termsQuery.execute()).map((row) => ({
		id: row.id,
		name: row.name,
		slug: row.slug,
		label: row.label,
		parent_id: row.parent_id,
		data: row.data,
		locale: row.locale,
		translation_group: row.translation_group
	}));
	if (def.hierarchical) return buildTree(flatTerms);
	return flatTerms.map((term) => ({
		id: term.id,
		name: term.name,
		slug: term.slug,
		label: term.label,
		description: term.data ? JSON.parse(term.data).description : void 0,
		children: [],
		locale: term.locale,
		translationGroup: term.translation_group
	}));
}
/**
* Per-translation-group visible-usage counts for one taxonomy, in a single
* round-trip (see `fetchVisibleTermCounts`). The pivot identity is the
* translation group, while entry rows are scoped to the resolved locale.
* Request and object cache keys include that locale so translated views never
* reuse each other's visible counts.
*/
function getVisibleTermCounts(taxonomyName, collections, locale) {
	const scope = [...new Set(collections)].toSorted().join(",");
	const localeScope = locale ?? "*";
	return requestCached(`taxonomy-term-counts:${taxonomyName}:${scope}:${localeScope}`, async () => {
		const entries = await cachedQuery({
			namespace: termCountNamespaces(collections),
			key: `termCounts:${taxonomyName}:${scope}:${localeScope}`,
			load: async () => {
				return [...await fetchVisibleTermCounts(await getDb(), taxonomyName, collections, locale)];
			}
		});
		return new Map(entries);
	});
}
/**
* Batch-fetch terms for multiple entries across ALL taxonomies in one query.
* Primes the request-cache for subsequent per-entry calls to `getEntryTerms`.
*/
async function getAllTermsForEntries(collection, entryIds, options = {}) {
	const result = /* @__PURE__ */ new Map();
	const uniqueIds = [...new Set(entryIds)];
	for (const id of uniqueIds) result.set(id, {});
	if (uniqueIds.length === 0) return result;
	const db = await getDb();
	const locale = resolveLocale(options.locale);
	const applicableTaxonomyNames = await getCollectionTaxonomyNames(collection, { locale });
	for (const chunk of chunks(uniqueIds, 50)) {
		let rows;
		try {
			rows = await selectEntryTermRows(db, collection, chunk, void 0, locale);
		} catch (error) {
			if (isMissingTableError(error)) {
				for (const id of uniqueIds) primeEntryTermsCache(collection, id, {}, applicableTaxonomyNames, locale);
				return result;
			}
			throw error;
		}
		for (const row of rows) {
			const term = {
				id: row.id,
				name: row.name,
				slug: row.slug,
				label: row.label,
				parentId: row.parent_id ?? void 0,
				children: [],
				locale: row.locale,
				translationGroup: row.translation_group
			};
			const byTaxonomy = result.get(row.entry_id);
			if (!byTaxonomy) continue;
			const existing = byTaxonomy[row.name];
			if (existing) existing.push(term);
			else byTaxonomy[row.name] = [term];
		}
	}
	for (const [entryId, byTaxonomy] of result) primeEntryTermsCache(collection, entryId, byTaxonomy, applicableTaxonomyNames, locale);
	return result;
}
/**
* Return the list of taxonomy names applicable to a collection, request-
* cached so a page render only pays for it once.
*
* Returns an empty list when taxonomies haven't been defined yet.
*/
async function getCollectionTaxonomyNames(collection, options) {
	try {
		return (await getTaxonomyDefs(options)).filter((d) => d.collections.includes(collection)).map((d) => d.name);
	} catch (error) {
		if (isMissingTableError(error)) return [];
		throw error;
	}
}
/**
* Pre-populate the request-cache for every getEntryTerms call-shape that
* could hit this entry:
*
*   getEntryTerms(collection, entryId)                 -> key `terms:C:E:*`
*   getEntryTerms(collection, entryId, "tag")          -> key `terms:C:E:tag`
*   getEntryTerms(collection, entryId, "category")     -> key `terms:C:E:category`
*   ...one per taxonomy that applies to this collection
*
* Taxonomies with no rows on this entry are seeded with `[]` so legacy
* callers short-circuit to the cached empty array instead of re-querying.
*/
function primeEntryTermsCache(collection, entryId, byTaxonomy, applicableTaxonomyNames, locale) {
	const localeKey = locale ?? "*";
	for (const name of applicableTaxonomyNames) setRequestCacheEntry(`terms:${collection}:${entryId}:${name}:${localeKey}`, byTaxonomy[name] ?? []);
	for (const [name, terms] of Object.entries(byTaxonomy)) setRequestCacheEntry(`terms:${collection}:${entryId}:${name}:${localeKey}`, terms);
	const allTerms = Object.values(byTaxonomy).flat();
	setRequestCacheEntry(`terms:${collection}:${entryId}:*:${localeKey}`, allTerms);
}
/**
* Prime the per-entry request cache from terms that were folded into the
* content query (query.ts `hydrateEntryTerms` fast path), so subsequent
* `getEntryTerms` calls in the same render hit the cache instead of issuing an
* N+1 query. Seeds the wildcard key and one key per taxonomy present on the
* entry — purely from the folded data, with no DB lookup.
*
* Unlike `getAllTermsForEntries`, this deliberately does NOT seed `[]` for
* taxonomies that apply to the collection but have no rows on the entry: doing
* so would require a `getTaxonomyDefs` query, adding a round trip to every fold
* render. `getEntryTerms` and `getTermsForEntries` answer an absent taxonomy
* from the wildcard key instead (`peekTermsFromWildcard`). Keeping the key shape
* here (rather than in query.ts) prevents the two from drifting.
*/
function primeFoldedEntryTerms(collection, perEntry, options = {}) {
	if (perEntry.length === 0) return;
	const locale = resolveLocale(options.locale);
	for (const { entryId, byTaxonomy } of perEntry) primeEntryTermsCache(collection, entryId, byTaxonomy, [], locale);
}
function rowToTaxonomyDef(row) {
	return {
		id: row.id,
		name: row.name,
		label: row.label,
		labelSingular: row.label_singular ?? void 0,
		hierarchical: row.hierarchical === 1,
		collections: parseTaxonomyCollections(row.collections),
		locale: row.locale,
		translationGroup: row.translation_group
	};
}
/**
* Build tree structure from flat terms
*/
function buildTree(flatTerms) {
	const byLocaleGroup = /* @__PURE__ */ new Map();
	const nodes = [];
	const roots = [];
	for (const term of flatTerms) {
		const node = {
			id: term.id,
			name: term.name,
			slug: term.slug,
			label: term.label,
			parentId: term.parent_id ?? void 0,
			description: term.data ? JSON.parse(term.data).description : void 0,
			children: [],
			locale: term.locale,
			translationGroup: term.translation_group
		};
		byLocaleGroup.set(`${term.locale}::${term.translation_group ?? term.id}`, node);
		nodes.push(node);
	}
	for (const node of nodes) {
		const parent = node.parentId ? byLocaleGroup.get(`${node.locale}::${node.parentId}`) : void 0;
		if (parent) parent.children.push(node);
		else roots.push(node);
	}
	return roots;
}
export { primeFoldedEntryTerms as a, localePathPrefix as c, resolveLocalizedContentRoutePath as d, getTaxonomyTerms as i, resolveLocale as l, getTaxonomyDef as n, resetRegisteredCollectionsCache as o, getTaxonomyDefs as r, getHostTrailingSlash as s, getAllTermsForEntries as t, resolveLocaleChain as u };
