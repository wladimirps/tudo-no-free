globalThis.process ??= {};
globalThis.process.env ??= {};
import { T as validateIdentifier } from "./dialect-helpers-4AEEkN4w_JmGahHDj.mjs";
import { a as getLocaleChainRank, o as getLocaleRank } from "./config-Cs_AwWXI_CXaAJ0tq.mjs";
import { n as getRequestContext } from "./request-context_C2ticOgw.mjs";
import { r as localeMatches } from "./query-D4gFGWiM_C0iqxKf2.mjs";
import { _ as isObjectCacheActive, a as contentCacheNamespaces, r as cachedQueryWithEpochs, t as CacheNamespace } from "./object-cache-Bcn8HboT_C9GT_bgz.mjs";
import { t as chunks } from "./chunks-OPHRzeOg_DvfXtScK.mjs";
import { r as requestCached } from "./request-cache-BYMs-BGX_gcExNyCq.mjs";
import { a as sanitizeHref } from "./url-JUK4bSYA_Gl1olf2K.mjs";
import { a as resolveLocaleChain, i as resolveLocale, o as resolveLocalizedContentRoutePath, t as getHostTrailingSlash } from "./resolve-BRQ31Cud_BNTcnlkQ.mjs";
import { p as getDb } from "./loader-B0IkrhZx_DuUah1rE.mjs";
import { c as withBase, t as getBasePath } from "./public-url-CwhQr_z1_CSLt4DkL.mjs";
import { t as sql } from "./dist_BVTj6gZf.mjs";
// node_modules/emdash/dist/menus-CXL9QZl-.mjs
/** A configuration failure whose message is safe to return from the API. */
var EmDashConfigurationError = class extends Error {
	constructor(message, code, cause) {
		super(message);
		this.code = code;
		this.cause = cause;
		this.name = "EmDashConfigurationError";
	}
};
/** Per isolate: the namespaces each resolved menu was last cached under. */
var LAST_RESOLVED_NAMESPACES_KEY = Symbol.for("emdash:menu-resolved-namespaces");
var lastResolvedNamespaces = globalThis[LAST_RESOLVED_NAMESPACES_KEY] ?? (() => {
	const map = /* @__PURE__ */ new Map();
	globalThis[LAST_RESOLVED_NAMESPACES_KEY] = map;
	return map;
})();
/**
* Get a menu by name with resolved URLs.
*
* @example
* ```ts
* const menu = await getMenu("primary");
* const menuEs = await getMenu("primary", { locale: "es" });
* ```
*/
async function getMenu(name, options = {}) {
	const locale = resolveLocale(options.locale);
	const trailingSlash = options.trailingSlash ?? await getHostTrailingSlash();
	const base = getBasePath();
	const key = `${name}:${locale ?? "*"}:${trailingSlash}${base ? `:${base}` : ""}`;
	return requestCached(`menu:${key}`, async () => {
		if (!await isObjectCacheActive()) return getMenuWithDb(name, await getDb(), {
			locale,
			trailingSlash
		});
		const readRows = async () => {
			let epoch;
			return {
				rows: await cachedQueryWithEpochs({
					namespace: CacheNamespace.MENUS,
					key: `rows:${name}:${locale ?? "*"}`,
					load: async () => loadMenuRows(name, await getDb(), locale),
					onEpochs: ([menus]) => {
						epoch = menus;
					}
				}),
				epoch
			};
		};
		const remembered = lastResolvedNamespaces.get(key);
		const earlyRead = remembered ? void 0 : await readRows();
		const namespaces = remembered ?? (earlyRead?.rows && resolvedMenuNamespaces(earlyRead.rows.items));
		if (!namespaces) return null;
		let resolvedEpoch;
		let loaded;
		const menu = await cachedQueryWithEpochs({
			namespace: namespaces,
			key,
			onEpochs: ([menus]) => {
				resolvedEpoch = menus;
			},
			load: async () => {
				const { rows } = earlyRead && earlyRead.epoch === resolvedEpoch ? earlyRead : await readRows();
				if (!rows) return null;
				loaded = resolvedMenuNamespaces(rows.items);
				return resolveMenu(rows, await getDb(), trailingSlash);
			},
			cacheable: (value) => value !== null && sameNamespaces(loaded, namespaces)
		});
		if (menu) lastResolvedNamespaces.set(key, loaded ?? namespaces);
		else lastResolvedNamespaces.delete(key);
		return menu;
	});
}
/**
* Object-cache namespaces for a resolved menu: the menu epoch plus the content
* epoch of every collection its items link to, and the taxonomy epoch when it
* links to terms. Which links resolve depends on those rows, so publishing,
* unpublishing, or trashing a linked entry invalidates the cached menu.
*/
function resolvedMenuNamespaces(items) {
	const namespaces = [CacheNamespace.MENUS];
	for (const collection of collectContentReferences(items).keys()) namespaces.push(...contentCacheNamespaces(collection));
	if (items.some((item) => item.type === "taxonomy" && item.reference_id)) namespaces.push(CacheNamespace.TAXONOMIES);
	return namespaces;
}
function sameNamespaces(a, b) {
	return a !== void 0 && a.length === b.length && a.every((namespace, i) => namespace === b[i]);
}
/**
* Get menu by name with resolved URLs (with explicit db). Internal helper for
* admin routes that already have a database handle.
*/
async function getMenuWithDb(name, db, options = {}) {
	const rows = await loadMenuRows(name, db, options.locale);
	return rows && resolveMenu(rows, db, options.trailingSlash);
}
async function loadMenuRows(name, db, requestedLocale) {
	const chain = resolveLocaleChain(requestedLocale);
	let query = db.selectFrom("_emdash_menus as m").leftJoin("_emdash_menu_items as i", "i.menu_id", "m.id").selectAll("i").select([
		"m.id as m_id",
		"m.name as m_name",
		"m.label as m_label",
		"m.locale as m_locale",
		"m.translation_group as m_translation_group"
	]).where("m.name", "=", name).orderBy("i.sort_order", "asc");
	if (chain.length > 0) query = query.where((eb) => eb.or(chain.map((locale) => localeMatches("m.locale", locale))));
	const rows = await query.execute();
	const menuRow = rows.toSorted((a, b) => {
		if (chain.length === 0) return a.m_locale.localeCompare(b.m_locale) || a.m_id.localeCompare(b.m_id);
		return getLocaleChainRank(a.m_locale, chain) - getLocaleChainRank(b.m_locale, chain) || a.m_id.localeCompare(b.m_id);
	})[0];
	if (!menuRow) return null;
	const menuId = menuRow.m_id;
	const itemRows = rows.filter((row) => row.m_id === menuId && row.id !== null);
	return {
		menu: {
			id: menuRow.m_id,
			name: menuRow.m_name,
			label: menuRow.m_label,
			locale: menuRow.m_locale,
			translationGroup: menuRow.m_translation_group
		},
		items: itemRows
	};
}
async function resolveMenu(rows, db, trailingSlash) {
	return {
		...rows.menu,
		items: await buildMenuTree(rows.items, db, rows.menu.locale, trailingSlash)
	};
}
/**
* Build a hierarchical menu tree from a flat list of items. Items are
* resolved against the given `locale` so references land on the right
* per-locale content rows.
*/
async function buildMenuTree(items, db, locale, trailingSlash) {
	const contentReferences = collectContentReferences(items);
	const taxonomyReferences = new Set(items.flatMap((item) => item.type === "taxonomy" && item.reference_id ? [item.reference_id] : []));
	const [urlPatterns, contentLookup, taxonomyLookup] = await Promise.all([
		contentReferences.size > 0 ? getCollectionUrlPatterns(db, new Set(contentReferences.keys())) : /* @__PURE__ */ new Map(),
		resolveContentReferences(db, contentReferences, locale),
		resolveTaxonomyReferences(db, taxonomyReferences, locale)
	]);
	const validItems = (await Promise.all(items.map((item) => resolveMenuItem(item, urlPatterns, contentLookup, taxonomyLookup, locale, trailingSlash)))).filter((item) => item !== null);
	const itemMap = /* @__PURE__ */ new Map();
	const rootItems = [];
	const itemIds = new Set(items.map((item) => item.id));
	for (const item of validItems) itemMap.set(item.id, {
		...item,
		children: []
	});
	for (const item of items) {
		const menuItem = itemMap.get(item.id);
		if (!menuItem) continue;
		if (item.parent_id && itemIds.has(item.parent_id)) itemMap.get(item.parent_id)?.children.push(menuItem);
		else rootItems.push(menuItem);
	}
	return rootItems;
}
function collectContentReferences(items) {
	const references = /* @__PURE__ */ new Map();
	for (const item of items) {
		const reference = getContentReference(item);
		if (!reference) continue;
		let ids = references.get(reference.collection);
		if (!ids) {
			ids = /* @__PURE__ */ new Set();
			references.set(reference.collection, ids);
		}
		ids.add(reference.id);
	}
	return references;
}
function getContentReference(item) {
	if (item.type === "page" || item.type === "post") {
		if (!item.reference_id) return null;
		return {
			collection: item.reference_collection || `${item.type}s`,
			id: item.reference_id
		};
	}
	if (item.type === "collection") {
		if (!item.reference_collection || !item.reference_id) return null;
		return {
			collection: item.reference_collection,
			id: item.reference_id
		};
	}
	if (item.type !== "custom" && item.type !== "taxonomy" && item.reference_collection && item.reference_id) return {
		collection: item.reference_collection,
		id: item.reference_id
	};
	return null;
}
/**
* Look up the `url_pattern` for a set of collection slugs, request-cached so
* a page rendering several menus (header, footer, ...) only pays for the
* lookup once per distinct slug set. Callers must treat the returned map as
* read-only — it is shared across cache hits within the request.
*/
function getCollectionUrlPatterns(db, collectionSlugs) {
	return requestCached(`menu-collection-patterns:${[...collectionSlugs].toSorted().join(",")}`, async () => {
		const rows = await db.selectFrom("_emdash_collections").select(["slug", "url_pattern"]).where("slug", "in", [...collectionSlugs]).execute();
		const urlPatterns = /* @__PURE__ */ new Map();
		for (const row of rows) urlPatterns.set(row.slug, row.url_pattern);
		return urlPatterns;
	});
}
/**
* Resolve a single menu item's URL. `reference_id` is a translation_group
* (migration 036 remapped all existing references); we look it up against
* the per-locale ec_* row or per-locale taxonomy row.
*/
async function resolveMenuItem(item, urlPatterns, contentLookup, taxonomyLookup, locale, trailingSlash) {
	let url;
	switch (item.type) {
		case "custom":
			url = item.custom_url || "#";
			break;
		case "page":
		case "post":
			url = await resolveContentUrl(item.reference_collection || `${item.type}s`, item.reference_id, urlPatterns, contentLookup, locale, trailingSlash);
			if (url === null) return null;
			break;
		case "taxonomy":
			url = resolveTaxonomyUrl(item.reference_id, taxonomyLookup);
			if (url === null) return null;
			break;
		case "collection":
			if (!item.reference_collection) return null;
			if (item.reference_id) {
				url = await resolveContentUrl(item.reference_collection, item.reference_id, urlPatterns, contentLookup, locale, trailingSlash);
				if (url === null) return null;
			} else url = withBase(`/${item.reference_collection}/`);
			break;
		default: if (item.reference_collection && item.reference_id) {
			url = await resolveContentUrl(item.reference_collection, item.reference_id, urlPatterns, contentLookup, locale, trailingSlash);
			if (url === null) return null;
		} else url = "#";
	}
	return {
		id: item.id,
		label: item.label,
		url: sanitizeHref(url),
		target: item.target || void 0,
		titleAttr: item.title_attr || void 0,
		cssClasses: item.css_classes || void 0,
		children: []
	};
}
async function resolveContentReferences(db, references, locale) {
	const editMode = getRequestContext()?.editMode === true;
	const isVisible = (row) => row.deleted_at === null && (editMode || row.status === "published");
	const entries = await Promise.all(Array.from(references, async ([collection, referenceGroups]) => {
		const lookup = /* @__PURE__ */ new Map();
		const localized = /* @__PURE__ */ new Map();
		const found = /* @__PURE__ */ new Set();
		try {
			validateIdentifier(collection, "menu item collection");
			for (const batch of chunks([...referenceGroups], 50)) {
				const result = await sql`
						SELECT id, slug, published_at, locale, translation_group, status, deleted_at
						FROM ${sql.ref(`ec_${collection}`)}
						WHERE translation_group IN (${sql.join(batch)})
					`.execute(db);
				for (const row of result.rows) {
					found.add(row.translation_group);
					if (!isVisible(row)) continue;
					if (shouldPreferLocalizedRow(row, localized.get(row.translation_group), locale)) localized.set(row.translation_group, row);
				}
			}
			for (const [referenceGroup, row] of localized) lookup.set(referenceGroup, {
				id: row.id,
				slug: row.slug,
				publishedAt: row.published_at
			});
			const unresolved = [...referenceGroups].filter((id) => !found.has(id));
			for (const batch of chunks(unresolved, 50)) {
				const result = await sql`
						SELECT id, slug, published_at, status, deleted_at FROM ${sql.ref(`ec_${collection}`)}
						WHERE id IN (${sql.join(batch)})
					`.execute(db);
				for (const row of result.rows) {
					if (!isVisible(row)) continue;
					lookup.set(row.id, {
						id: row.id,
						slug: row.slug,
						publishedAt: row.published_at
					});
				}
			}
		} catch (error) {
			console.error(`Failed to resolve content URLs for ${collection}:`, error);
		}
		return [collection, lookup];
	}));
	return new Map(entries);
}
function shouldPreferLocalizedRow(candidate, existing, locale) {
	if (!existing) return true;
	const candidateRank = getLocaleRank(candidate.locale, locale);
	const existingRank = getLocaleRank(existing.locale, locale);
	return candidateRank < existingRank || candidateRank === existingRank && (candidate.locale < existing.locale || candidate.locale === existing.locale && candidate.id < existing.id);
}
/**
* Resolve the URL for a content reference. `referenceGroup` is the content
* row's translation_group; we look up the row in the requested locale
* (falling back to the source if no translation exists so the menu link is
* still clickable).
*/
async function resolveContentUrl(collection, referenceGroup, urlPatterns, contentLookup, locale, trailingSlash) {
	if (!referenceGroup) return null;
	const row = contentLookup.get(collection)?.get(referenceGroup);
	if (!row) return null;
	const path = await resolveLocalizedContentRoutePath({
		pattern: urlPatterns.get(collection) ?? null,
		collection,
		slug: row.slug,
		id: row.id,
		date: row.publishedAt,
		locale,
		trailingSlash
	});
	return path === null ? null : withBase(path);
}
async function resolveTaxonomyReferences(db, referenceGroups, locale) {
	const lookup = /* @__PURE__ */ new Map();
	const localized = /* @__PURE__ */ new Map();
	try {
		for (const batch of chunks([...referenceGroups], 50)) {
			const rows = await db.selectFrom("taxonomies").select([
				"id",
				"name",
				"slug",
				"locale",
				"translation_group"
			]).where("translation_group", "in", batch).$narrowType().execute();
			for (const row of rows) if (shouldPreferLocalizedRow(row, localized.get(row.translation_group), locale)) localized.set(row.translation_group, row);
		}
		for (const [referenceGroup, row] of localized) lookup.set(referenceGroup, {
			name: row.name,
			slug: row.slug
		});
		const unresolved = [...referenceGroups].filter((id) => !lookup.has(id));
		for (const batch of chunks(unresolved, 50)) {
			const rows = await db.selectFrom("taxonomies").select([
				"id",
				"name",
				"slug"
			]).where("id", "in", batch).execute();
			for (const row of rows) lookup.set(row.id, {
				name: row.name,
				slug: row.slug
			});
		}
	} catch (error) {
		console.error("Failed to resolve taxonomy URLs:", error);
	}
	return lookup;
}
/**
* Resolve URL for a taxonomy term reference. `referenceGroup` is the term's
* translation_group; we pick the row in the active locale (or fall back).
*/
function resolveTaxonomyUrl(referenceGroup, taxonomyLookup) {
	if (!referenceGroup) return null;
	const taxonomy = taxonomyLookup.get(referenceGroup);
	if (!taxonomy) return null;
	return withBase(`/${taxonomy.name}/${taxonomy.slug}`);
}
export { getMenu as n, EmDashConfigurationError as t };
