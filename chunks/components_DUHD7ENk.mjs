globalThis.process ??= {};
globalThis.process.env ??= {};
import { a as __toCommonJS, n as __esmMin, o as __toESM, r as __exportAll, t as __commonJSMin } from "./rolldown-runtime_Dh9938uW.mjs";
import { n as encodeHexLowerCase } from "./hex_DqsEPNjd.mjs";
import { t as createAstro } from "./compiler_qXSUE430.mjs";
import { M as string, P as union, d as _null, k as record, m as boolean, w as number } from "./schemas_DgbRFmg0.mjs";
import { S as addAttribute, b as maybeRenderHead, d as renderComponent, g as renderSlot, j as unescapeHTML, p as Fragment, r as spreadAttributes, y as renderTemplate } from "./jsx-runtime_CgUKJyEc.mjs";
import { n as datetime } from "./iso_DrGz9h22.mjs";
import { t as createComponent } from "./astro-component_ChN2wwIh.mjs";
import { a as RESERVED_COLLECTION_SLUGS, c as isStoragelessField, i as REPEATER_SUB_FIELD_TYPES, l as isStoragelessFieldRow, n as primeBylineFieldsVersion, o as RESERVED_FIELD_SLUGS, r as FIELD_TYPE_TO_COLUMN, s as isIndexableFieldType } from "./field-defs-cache_B1r7cdM_.mjs";
import { f as renderScript } from "./Layout_B76KWGd-.mjs";
import { A as tableExists, D as isPostgres, E as executeAtomicBatchIfSupported, I as getRequestContext, M as validateIdentifier, O as isSqlite, S as columnExists, T as detectDialect, _ as InvalidCursorError, b as encodeCursor, c as getLocaleCandidates, d as isI18nEnabled, f as resolveConfiguredLocale, g as EmDashValidationError, h as ContentSlugConflictError, i as localeOrder, j as textPosition, k as listTablesLike, l as getLocaleChainRank, m as ContentMutationConflictError, n as defaultLocaleFirst, p as ContentCollectionNotFoundError, r as localeMatches, s as getI18nConfig, t as canonicalLocaleColumn, u as getLocaleRank, v as ScheduledNotDueError, w as currentTimestamp, y as decodeCursor } from "./query_DB-puBcY.mjs";
import { c as localePathPrefix, d as resolveLocalizedContentRoutePath, i as getTaxonomyTerms, l as resolveLocale, o as resetRegisteredCollectionsCache, s as getHostTrailingSlash, u as resolveLocaleChain } from "./taxonomies_B9cTsaAA.mjs";
import { a as FOLDED_BYLINE_FIELDS_VERSION, c as creditsFromFoldedBylines, d as loadPublishedDates, i as FOLDED_BYLINES_EXIST, l as encodeSortCursor, n as FOLDED_AUTHOR_BYLINE, o as FOLDED_TERMS, r as FOLDED_BYLINES, s as creditFromFoldedAuthorByline, t as CURSOR_RAW_VALUES, u as getDb } from "./loader_DMCXCQAF.mjs";
import { a as CacheNamespace, c as contentCacheNamespaces, f as invalidateCollectionCache, l as contentNamespaces, m as chunks, n as peekRequestCache, o as cachedQuery, p as isObjectCacheActive, r as requestCached, s as cachedQueryWithEpochs } from "./request-cache_Dk5cst0n.mjs";
import { n as isMissingTableError, t as isMissingColumnError } from "./db-errors_BzTlBrYp.mjs";
import { t as sql } from "./dist_BVTj6gZf.mjs";
import { a as INTERNAL_MEDIA_PREFIX, c as canResumeMediaUsageCollectionCapture, d as installPreparedMediaUsageCollectionCapture, f as markMediaUsageCollectionCaptureReady, h as focalPointToObjectPosition, i as localMediaFileUrl, l as finalizeMediaUsageCollectionCapture, m as verifyMediaUsageCaptureTriggers, n as getSiteSettingsWithDb, o as normalizeLegacyExternalMediaValue, p as prepareMediaUsageCollectionCapture, r as buildRenderMediaUrl, s as MediaUsageRepository, t as getSiteSettings, u as findResumableMediaUsageCollectionCaptureId } from "./settings_DXAIeKsX.mjs";
import { a as $$ResponsivePicture, o as $$ResponsiveImage, t as getImage } from "./_astro_assets_DCPaNWek.mjs";
import { t as config_default } from "./config_xJ6jxmal.mjs";
import "./index_lite_DydpOIhR.mjs";
import { a as HTML_BLOCK_FRAME_SANDBOX, c as SITE_HTML_ALLOWED_TAGS, d as htmlBlockFields, i as normalizePortableTextTable, l as SITE_HTML_IFRAME_HOSTS, n as createPortableTextTableCellMarkResolver, o as SITE_HTML_ALLOWED_ATTRIBUTES, r as getPortableTextTableColumnWidths, s as SITE_HTML_ALLOWED_SCHEMES, u as buildHtmlBlockFrame } from "./portable-text-table_C153N6cB.mjs";
import * as m$2 from "path";
import * as m$1 from "url";
import * as m from "fs";
import { r as isVideoBlock } from "./video-block_DNWcPqUo.mjs";
import { a as monotonicFactory, i as encodeTime, n as ULID_REGEX, o as ulid$1, r as decodeTime, t as B32_CHARACTERS } from "./browser_BD95xKNi.mjs";
import { r as notifyRoom, t as withTransaction } from "./transaction_DmO_h2mR.mjs";
import { t as slugify } from "./slugify_DopFUXMd.mjs";
import { t as SHA256 } from "./sha2_Crn1rXGW.mjs";
import "./dist_yyQi1rcT.mjs";
// node_modules/emdash/src/cache/chrome-tags.ts
/**
* Stable cache tags for EmDash chrome (settings, menus, taxonomies, widget areas).
*
* These tags are used by both the public read helpers (cacheHint) and the
* admin write routes (cache.invalidate), closing the Workers edge cache loop.
*/
var PREFIX = "emdash";
function widgetAreaTag(name) {
	return `${PREFIX}:widget-area:${name}`;
}
// node_modules/emdash/src/page/seo-panel.ts
function seoPanelCacheKey(collection, id) {
	return `seo-panel:${collection}:${id}`;
}
/**
* Read the SEO panel data primed for a content entry in this request.
*
* Returns `null` when nothing was primed — either the entry has no SEO
* row, or it was not fetched through an EmDash loader in this request
* (e.g. prerendered pages, or a hand-rolled query). Callers treat null as
* "no overlay"; this never falls back to a database lookup, so the
* logged-out hot path gains zero queries.
*/
async function peekSeoPanel(collection, id) {
	const primed = peekRequestCache(seoPanelCacheKey(collection, id));
	return primed ? await primed : null;
}
// node_modules/emdash/src/seo/title-field.ts
/**
* Hidden property on a loaded entry's `data` naming its collection's
* `titleField`. The loader reads the setting in the entry query, so
* `getSeoMeta()` can fall back to that field without a query of its own.
*/
var ENTRY_TITLE_FIELD = Symbol.for("emdash:entryTitleField");
function setEntryTitleField(data, titleField) {
	Object.defineProperty(data, ENTRY_TITLE_FIELD, {
		value: titleField,
		enumerable: false,
		configurable: true
	});
}
function getEntryTitleField(data) {
	const titleField = Reflect.get(data, ENTRY_TITLE_FIELD);
	return typeof titleField === "string" ? titleField : void 0;
}
// node_modules/emdash/src/search/errors.ts
var MISSING_FTS5_PATTERN = /no such (?:module: fts5\b|function: bm25\b)/i;
/** Search requires SQLite's FTS5 extension, which some Node builds omit. */
var SearchUnavailableError = class extends Error {
	code = "SEARCH_UNAVAILABLE";
	constructor(cause) {
		super("Search is unavailable because this SQLite build does not include FTS5. Use a SQLite build with FTS5 support, then enable search for the affected collections.", { cause });
		this.name = "SearchUnavailableError";
	}
};
function normalizeSearchError(error) {
	if (error instanceof Error && MISSING_FTS5_PATTERN.test(error.message)) return new SearchUnavailableError(error);
	return error;
}
// node_modules/emdash/src/transfer/errors.ts
/**
* Stable error codes for site transfer (export, analysis, import).
*
* Every code is `SCREAMING_SNAKE_CASE` with the `TRANSFER_` prefix and has a
* fixed HTTP status. `mapErrorStatus` in `api/errors.ts` consults
* {@link transferErrorStatus} first, so handlers can return these codes in an
* `ApiResult` and `unwrapResult` picks the right status.
*/
var TRANSFER_ERROR_STATUS = Object.freeze({
	TRANSFER_IMPORT_IN_PROGRESS: 503,
	TRANSFER_FENCE_CHECK_FAILED: 503,
	TRANSFER_EXPORT_CONCURRENT_WRITES: 409,
	TRANSFER_OPERATION_NOT_FOUND: 404,
	TRANSFER_INVALID_STATE: 409,
	TRANSFER_LEASE_ACTIVE: 409,
	TRANSFER_LEASE_LOST: 409,
	TRANSFER_RUNTIME_MISMATCH: 409,
	TRANSFER_IDEMPOTENCY_CONFLICT: 409,
	TRANSFER_TARGET_NOT_EMPTY: 409,
	TRANSFER_EXPIRED: 410,
	TRANSFER_MANIFEST_INVALID: 422,
	TRANSFER_UNSUPPORTED_FORMAT: 422,
	TRANSFER_UNSUPPORTED_FEATURE: 422,
	TRANSFER_PATH_INVALID: 422,
	TRANSFER_FILE_NOT_DECLARED: 422,
	TRANSFER_FILE_MISSING: 422,
	TRANSFER_FILE_SIZE_MISMATCH: 422,
	TRANSFER_FILE_DIGEST_MISMATCH: 422,
	TRANSFER_CONTAINER_INVALID: 422,
	TRANSFER_LIMIT_EXCEEDED: 413,
	TRANSFER_RECORD_INVALID: 422,
	TRANSFER_REFERENCE_INVALID: 422,
	TRANSFER_MEDIA_REF_INVALID: 422,
	TRANSFER_MEDIA_BLOB_MISSING: 422,
	TRANSFER_SCHEMA_UNCLASSIFIED: 500,
	TRANSFER_PACKAGE_DIGEST_MISMATCH: 409,
	TRANSFER_PLAN_DIGEST_MISMATCH: 409,
	TRANSFER_PLAN_BLOCKED: 409,
	TRANSFER_DECISIONS_INVALID: 422,
	TRANSFER_VERIFICATION_FAILED: 422,
	TRANSFER_APPROVAL_REQUIRED: 403,
	TRANSFER_APPROVAL_INVALID: 403,
	TRANSFER_STORAGE_ERROR: 500,
	TRANSFER_EXPORT_ERROR: 500,
	TRANSFER_ANALYZE_ERROR: 500,
	TRANSFER_IMPORT_ERROR: 500
});
record(string(), union([
	string(),
	number(),
	boolean(),
	_null()
]));
var TransferError = class extends Error {
	code;
	status;
	detail;
	constructor(code, message, options = {}) {
		super(message, options.cause === void 0 ? void 0 : { cause: options.cause });
		this.name = "TransferError";
		this.code = code;
		this.status = TRANSFER_ERROR_STATUS[code];
		this.detail = options.detail;
	}
};
function isTransferError(error) {
	return error instanceof TransferError;
}
// node_modules/astro-portabletext/node_modules/@portabletext/toolkit/dist/index.js
function isPortableTextSpan(node) {
	return node._type === "span" && "text" in node && typeof node.text == "string" && (typeof node.marks > "u" || Array.isArray(node.marks) && node.marks.every((mark) => typeof mark == "string"));
}
function isPortableTextBlock(node) {
	return typeof node._type == "string" && node._type[0] !== "@" && (!("markDefs" in node) || !node.markDefs || Array.isArray(node.markDefs) && node.markDefs.every((def) => typeof def._key == "string")) && "children" in node && Array.isArray(node.children) && node.children.every((child) => typeof child == "object" && "_type" in child);
}
function isPortableTextListItemBlock(block) {
	return isPortableTextBlock(block) && "listItem" in block && typeof block.listItem == "string" && (typeof block.level > "u" || typeof block.level == "number");
}
function isPortableTextToolkitList(block) {
	return block._type === "@list";
}
function isPortableTextToolkitSpan(span) {
	return span._type === "@span";
}
function isPortableTextToolkitTextNode(node) {
	return node._type === "@text";
}
var knownDecorators = [
	"strong",
	"em",
	"code",
	"underline",
	"strike-through"
];
function sortMarksByOccurences(span, index, blockChildren) {
	if (!isPortableTextSpan(span) || !span.marks) return [];
	if (!span.marks.length) return [];
	const marks = span.marks.slice(), occurences = {};
	return marks.forEach((mark) => {
		occurences[mark] = 1;
		for (let siblingIndex = index + 1; siblingIndex < blockChildren.length; siblingIndex++) {
			const sibling = blockChildren[siblingIndex];
			if (sibling && isPortableTextSpan(sibling) && Array.isArray(sibling.marks) && sibling.marks.indexOf(mark) !== -1) occurences[mark]++;
			else break;
		}
	}), marks.sort((markA, markB) => sortMarks(occurences, markA, markB));
}
function sortMarks(occurences, markA, markB) {
	const aOccurences = occurences[markA], bOccurences = occurences[markB];
	if (aOccurences !== bOccurences) return bOccurences - aOccurences;
	const aKnownPos = knownDecorators.indexOf(markA), bKnownPos = knownDecorators.indexOf(markB);
	return aKnownPos !== bKnownPos ? aKnownPos - bKnownPos : markA.localeCompare(markB);
}
function buildMarksTree(block) {
	var _a;
	const { children } = block, markDefs = block.markDefs ?? [];
	if (!children || !children.length) return [];
	const sortedMarks = children.map(sortMarksByOccurences), rootNode = {
		_type: "@span",
		children: [],
		markType: "<unknown>"
	};
	let nodeStack = [rootNode];
	for (let i = 0; i < children.length; i++) {
		const span = children[i];
		if (!span) continue;
		const marksNeeded = sortedMarks[i] || [];
		let pos = 1;
		if (nodeStack.length > 1) for (; pos < nodeStack.length; pos++) {
			const mark = ((_a = nodeStack[pos]) == null ? void 0 : _a.markKey) || "", index = marksNeeded.indexOf(mark);
			if (index === -1) break;
			marksNeeded.splice(index, 1);
		}
		nodeStack = nodeStack.slice(0, pos);
		let currentNode = nodeStack[nodeStack.length - 1];
		if (currentNode) {
			for (const markKey of marksNeeded) {
				const markDef = markDefs == null ? void 0 : markDefs.find((def) => def._key === markKey), markType = markDef ? markDef._type : markKey, node = {
					_type: "@span",
					_key: span._key,
					children: [],
					markDef,
					markType,
					markKey
				};
				currentNode.children.push(node), nodeStack.push(node), currentNode = node;
			}
			if (isPortableTextSpan(span)) {
				const lines = span.text.split(`
`);
				for (let line = lines.length; line-- > 1;) lines.splice(line, 0, `
`);
				currentNode.children = currentNode.children.concat(lines.map((text) => ({
					_type: "@text",
					text
				})));
			} else currentNode.children = currentNode.children.concat(span);
		}
	}
	return rootNode.children;
}
function nestLists(blocks, mode) {
	const tree = [];
	let currentList;
	for (let i = 0; i < blocks.length; i++) {
		const block = blocks[i];
		if (block) {
			if (!isPortableTextListItemBlock(block)) {
				tree.push(block), currentList = void 0;
				continue;
			}
			if (!currentList) {
				currentList = listFromBlock(block, i, mode), tree.push(currentList);
				continue;
			}
			if (blockMatchesList(block, currentList)) {
				currentList.children.push(block);
				continue;
			}
			if ((block.level || 1) > currentList.level) {
				const newList = listFromBlock(block, i, mode);
				if (mode === "html") {
					const lastListItem = currentList.children[currentList.children.length - 1], newLastChild = {
						...lastListItem,
						children: [...lastListItem.children, newList]
					};
					currentList.children[currentList.children.length - 1] = newLastChild;
				} else currentList.children.push(newList);
				currentList = newList;
				continue;
			}
			if ((block.level || 1) < currentList.level) {
				const matchingBranch = tree[tree.length - 1], match = matchingBranch && findListMatching(matchingBranch, block);
				if (match) {
					currentList = match, currentList.children.push(block);
					continue;
				}
				currentList = listFromBlock(block, i, mode), tree.push(currentList);
				continue;
			}
			if (block.listItem !== currentList.listItem) {
				const matchingBranch = tree[tree.length - 1], match = matchingBranch && findListMatching(matchingBranch, { level: block.level || 1 });
				if (match && match.listItem === block.listItem) {
					currentList = match, currentList.children.push(block);
					continue;
				} else {
					currentList = listFromBlock(block, i, mode), tree.push(currentList);
					continue;
				}
			}
			console.warn("Unknown state encountered for block", block), tree.push(block);
		}
	}
	return tree;
}
function blockMatchesList(block, list) {
	return (block.level || 1) === list.level && block.listItem === list.listItem;
}
function listFromBlock(block, index, mode) {
	return {
		_type: "@list",
		_key: `${block._key || `${index}`}-parent`,
		mode,
		level: block.level || 1,
		listItem: block.listItem,
		children: [block]
	};
}
function findListMatching(rootNode, matching) {
	const level = matching.level || 1, style = matching.listItem || "normal", filterOnType = typeof matching.listItem == "string";
	if (isPortableTextToolkitList(rootNode) && (rootNode.level || 1) === level && filterOnType && (rootNode.listItem || "normal") === style) return rootNode;
	if (!("children" in rootNode)) return;
	const node = rootNode.children[rootNode.children.length - 1];
	return node && !isPortableTextSpan(node) ? findListMatching(node, matching) : void 0;
}
var LIST_NEST_MODE_HTML = "html";
// node_modules/astro-portabletext/lib/internal.ts
/**
* Returns true if `it` is component
*/
function isComponent(it) {
	return typeof it === "function";
}
/**
* Merges two {@link SomePortableTextComponents} objects, giving priority to overrides.
*
* This function combines two component objects used in Portable Text rendering.
* If both objects have the same key, the value from `overrides` takes precedence.
* This is useful for customizing the rendering of specific components while keeping
* the default behavior for others.
*
* @typeParam Components - The type of the base components object.
* @typeParam Overrides - The type of the overrides components object.
* @typeParam MergedComponents - The type of the resulting merged components object.
*
* @param components - The base components object.
* @param overrides - The overrides components object.
*
* @returns A new object with the merged components.
*/
function mergeComponents(components, overrides) {
	const cmps = { ...components };
	for (const [key, override] of Object.entries(overrides)) {
		const current = components[key];
		cmps[key] = !current || isComponent(override) || isComponent(current) ? override : {
			...current,
			...override
		};
	}
	return cmps;
}
// node_modules/astro-portabletext/lib/warnings.ts
var getTemplate = (prop, type) => `PortableText [components.${prop}] is missing "${type}"`;
var unknownTypeWarning = (type) => getTemplate("type", type);
var unknownMarkWarning = (markType) => getTemplate("mark", markType);
var unknownBlockWarning = (style) => getTemplate("block", style);
var unknownListWarning = (listItem) => getTemplate("list", listItem);
var unknownListItemWarning = (listStyle) => getTemplate("listItem", listStyle);
var getWarningMessage = (nodeType, type) => {
	return {
		block: unknownBlockWarning,
		list: unknownListWarning,
		listItem: unknownListItemWarning,
		mark: unknownMarkWarning,
		type: unknownTypeWarning
	}[nodeType](type);
};
function printWarning(message) {
	console.warn(message);
}
// node_modules/astro-portabletext/lib/context.ts
var key = Symbol("astro-portabletext");
/**
* This function returns rendering utility functions within a Portable Text tree. It should
* only be used within an Astro component that has been passed into the PortableText `components` prop.
* It follows a naming convention similar to React hooks, though it is not a hook as such.
*
* @param node - The Portable Text node that was passed into the Astro component
* @returns Rendering utility functions
*/
function usePortableText(node) {
	if (!(key in globalThis)) throw new Error(`PortableText "context" has not been initialised`);
	return globalThis[key](node);
}
// node_modules/astro-portabletext/components/Block.astro
createAstro("https://apps.tudonofree.com");
var $$Block$1 = createComponent(($$result, $$props, $$slots) => {
	const Astro = $$result.createAstro($$props, $$slots);
	Astro.self = $$Block$1;
	const props = Astro.props;
	const { node, index, isInline, ...attrs } = props;
	const styleIs = (style) => style === node.style;
	const { getUnknownComponent } = usePortableText(node);
	const UnknownStyle = getUnknownComponent();
	return renderTemplate`${styleIs("h1") ? renderTemplate`${maybeRenderHead($$result)}<h1${spreadAttributes(attrs)}>${renderSlot($$result, $$slots["default"])}</h1>` : styleIs("h2") ? renderTemplate`<h2${spreadAttributes(attrs)}>${renderSlot($$result, $$slots["default"])}</h2>` : styleIs("h3") ? renderTemplate`<h3${spreadAttributes(attrs)}>${renderSlot($$result, $$slots["default"])}</h3>` : styleIs("h4") ? renderTemplate`<h4${spreadAttributes(attrs)}>${renderSlot($$result, $$slots["default"])}</h4>` : styleIs("h5") ? renderTemplate`<h5${spreadAttributes(attrs)}>${renderSlot($$result, $$slots["default"])}</h5>` : styleIs("h6") ? renderTemplate`<h6${spreadAttributes(attrs)}>${renderSlot($$result, $$slots["default"])}</h6>` : styleIs("blockquote") ? renderTemplate`<blockquote${spreadAttributes(attrs)}>${renderSlot($$result, $$slots["default"])}</blockquote>` : styleIs("normal") ? renderTemplate`<p${spreadAttributes(attrs)}>${renderSlot($$result, $$slots["default"])}</p>` : renderTemplate`${renderComponent($$result, "UnknownStyle", UnknownStyle, { ...props }, { "default": ($$result) => renderTemplate`${renderSlot($$result, $$slots["default"])}` })}`}`;
}, "/Users/mac/Documents/Projects/lifestyle/mkt/tudonofree/site/node_modules/astro-portabletext/components/Block.astro", void 0);
// node_modules/astro-portabletext/components/HardBreak.astro
var $$HardBreak = createComponent(($$result, $$props, $$slots) => {
	return renderTemplate`${maybeRenderHead($$result)}<br>`;
}, "/Users/mac/Documents/Projects/lifestyle/mkt/tudonofree/site/node_modules/astro-portabletext/components/HardBreak.astro", void 0);
// node_modules/astro-portabletext/components/List.astro
createAstro("https://apps.tudonofree.com");
var $$List = createComponent(($$result, $$props, $$slots) => {
	const Astro = $$result.createAstro($$props, $$slots);
	Astro.self = $$List;
	const { node, index, isInline, ...attrs } = Astro.props;
	const listItemIs = (listItem) => listItem === node.listItem;
	return renderTemplate`${listItemIs("menu") ? renderTemplate`${maybeRenderHead($$result)}<menu${spreadAttributes(attrs)}>${renderSlot($$result, $$slots["default"])}</menu>` : listItemIs("number") ? renderTemplate`<ol${spreadAttributes(attrs)}>${renderSlot($$result, $$slots["default"])}</ol>` : renderTemplate`<ul${spreadAttributes(attrs)}>${renderSlot($$result, $$slots["default"])}</ul>`}`;
}, "/Users/mac/Documents/Projects/lifestyle/mkt/tudonofree/site/node_modules/astro-portabletext/components/List.astro", void 0);
// node_modules/astro-portabletext/components/ListItem.astro
createAstro("https://apps.tudonofree.com");
var $$ListItem = createComponent(($$result, $$props, $$slots) => {
	const Astro = $$result.createAstro($$props, $$slots);
	Astro.self = $$ListItem;
	const { node, index, isInline, ...attrs } = Astro.props;
	return renderTemplate`${maybeRenderHead($$result)}<li${spreadAttributes(attrs)}>${renderSlot($$result, $$slots["default"])}</li>`;
}, "/Users/mac/Documents/Projects/lifestyle/mkt/tudonofree/site/node_modules/astro-portabletext/components/ListItem.astro", void 0);
// node_modules/astro-portabletext/components/Mark.astro
createAstro("https://apps.tudonofree.com");
var $$Mark = createComponent(($$result, $$props, $$slots) => {
	const Astro = $$result.createAstro($$props, $$slots);
	Astro.self = $$Mark;
	const props = Astro.props;
	const { node, index, isInline, ...attrs } = props;
	const markTypeIs = (markType) => markType === node.markType;
	const { getUnknownComponent } = usePortableText(node);
	const UnknownMarkType = getUnknownComponent();
	return renderTemplate`${markTypeIs("code") ? renderTemplate`${maybeRenderHead($$result)}<code${spreadAttributes(attrs)}>${renderSlot($$result, $$slots["default"])}</code>` : markTypeIs("em") ? renderTemplate`<em${spreadAttributes(attrs)}>${renderSlot($$result, $$slots["default"])}</em>` : markTypeIs("link") ? renderTemplate`<a${addAttribute(node.markDef.href, "href")}${spreadAttributes(attrs)}>${renderSlot($$result, $$slots["default"])}</a>` : markTypeIs("strike-through") ? renderTemplate`<del${spreadAttributes(attrs)}>${renderSlot($$result, $$slots["default"])}</del>` : markTypeIs("strong") ? renderTemplate`<strong${spreadAttributes(attrs)}>${renderSlot($$result, $$slots["default"])}</strong>` : markTypeIs("underline") ? renderTemplate`<span style="text-decoration: underline;"${spreadAttributes(attrs)}>${renderSlot($$result, $$slots["default"])}</span>` : renderTemplate`${renderComponent($$result, "UnknownMarkType", UnknownMarkType, { ...props }, { "default": ($$result) => renderTemplate`${renderSlot($$result, $$slots["default"])}` })}`}`;
}, "/Users/mac/Documents/Projects/lifestyle/mkt/tudonofree/site/node_modules/astro-portabletext/components/Mark.astro", void 0);
// node_modules/astro-portabletext/components/Text.astro
createAstro("https://apps.tudonofree.com");
var $$Text = createComponent(($$result, $$props, $$slots) => {
	const Astro = $$result.createAstro($$props, $$slots);
	Astro.self = $$Text;
	const { node } = Astro.props;
	return renderTemplate`${node.text}`;
}, "/Users/mac/Documents/Projects/lifestyle/mkt/tudonofree/site/node_modules/astro-portabletext/components/Text.astro", void 0);
// node_modules/astro-portabletext/components/UnknownBlock.astro
var $$UnknownBlock = createComponent(($$result, $$props, $$slots) => {
	return renderTemplate`${maybeRenderHead($$result)}<p data-portabletext-unknown="block">${renderSlot($$result, $$slots["default"])}</p>`;
}, "/Users/mac/Documents/Projects/lifestyle/mkt/tudonofree/site/node_modules/astro-portabletext/components/UnknownBlock.astro", void 0);
// node_modules/astro-portabletext/components/UnknownList.astro
var $$UnknownList = createComponent(($$result, $$props, $$slots) => {
	return renderTemplate`${maybeRenderHead($$result)}<ul data-portabletext-unknown="list">${renderSlot($$result, $$slots["default"])}</ul>`;
}, "/Users/mac/Documents/Projects/lifestyle/mkt/tudonofree/site/node_modules/astro-portabletext/components/UnknownList.astro", void 0);
// node_modules/astro-portabletext/components/UnknownListItem.astro
var $$UnknownListItem = createComponent(($$result, $$props, $$slots) => {
	return renderTemplate`${maybeRenderHead($$result)}<li data-portabletext-unknown="listitem">${renderSlot($$result, $$slots["default"])}</li>`;
}, "/Users/mac/Documents/Projects/lifestyle/mkt/tudonofree/site/node_modules/astro-portabletext/components/UnknownListItem.astro", void 0);
// node_modules/astro-portabletext/components/UnknownMark.astro
var $$UnknownMark = createComponent(($$result, $$props, $$slots) => {
	return renderTemplate`${maybeRenderHead($$result)}<span data-portabletext-unknown="mark">${renderSlot($$result, $$slots["default"])}</span>`;
}, "/Users/mac/Documents/Projects/lifestyle/mkt/tudonofree/site/node_modules/astro-portabletext/components/UnknownMark.astro", void 0);
// node_modules/astro-portabletext/components/UnknownType.astro
createAstro("https://apps.tudonofree.com");
var $$UnknownType = createComponent(($$result, $$props, $$slots) => {
	const Astro = $$result.createAstro($$props, $$slots);
	Astro.self = $$UnknownType;
	const { node, isInline } = Astro.props;
	const warning = getWarningMessage("type", node._type);
	return renderTemplate`${isInline ? renderTemplate`${maybeRenderHead($$result)}<span style="display:none" data-portabletext-unknown="type">${warning}</span>` : renderTemplate`<div style="display:none" data-portabletext-unknown="type">${warning}</div>`}`;
}, "/Users/mac/Documents/Projects/lifestyle/mkt/tudonofree/site/node_modules/astro-portabletext/components/UnknownType.astro", void 0);
// node_modules/astro-portabletext/components/PortableText.astro
createAstro("https://apps.tudonofree.com");
var $$PortableText$1 = createComponent(($$result, $$props, $$slots) => {
	const Astro = $$result.createAstro($$props, $$slots);
	Astro.self = $$PortableText$1;
	const { value, components: componentOverrides = {}, listNestingMode = LIST_NEST_MODE_HTML, onMissingComponent = true } = Astro.props;
	const components = mergeComponents({
		type: {},
		unknownType: $$UnknownType,
		block: {
			h1: $$Block$1,
			h2: $$Block$1,
			h3: $$Block$1,
			h4: $$Block$1,
			h5: $$Block$1,
			h6: $$Block$1,
			blockquote: $$Block$1,
			normal: $$Block$1
		},
		unknownBlock: $$UnknownBlock,
		list: {
			bullet: $$List,
			number: $$List,
			menu: $$List
		},
		unknownList: $$UnknownList,
		listItem: {
			bullet: $$ListItem,
			number: $$ListItem,
			menu: $$ListItem
		},
		unknownListItem: $$UnknownListItem,
		mark: {
			code: $$Mark,
			em: $$Mark,
			link: $$Mark,
			"strike-through": $$Mark,
			strong: $$Mark,
			underline: $$Mark
		},
		unknownMark: $$UnknownMark,
		text: $$Text,
		hardBreak: $$HardBreak
	}, componentOverrides);
	const noop = () => {};
	const missingComponentHandler = ((handler) => {
		if (typeof handler === "function") return handler;
		return !handler ? noop : printWarning;
	})(onMissingComponent);
	const asComponentProps = (node, index, isInline) => ({
		node,
		index,
		isInline
	});
	const provideComponent = (nodeType, type, fallbackComponent) => {
		const component = ((component) => {
			return component[type] || component;
		})(components[nodeType]);
		if (isComponent(component)) return component;
		missingComponentHandler(getWarningMessage(nodeType, type), {
			nodeType,
			type
		});
		return fallbackComponent;
	};
	const cachedNodes = /* @__PURE__ */ new WeakMap();
	function cacheNode(node, Default, Unknown) {
		cachedNodes.set(node, {
			Default,
			Unknown
		});
	}
	let fallbackRenderOptions;
	const portableTextRender = (options, isInline) => {
		if (!fallbackRenderOptions) throw new Error("[PortableText portableTextRender] fallbackRenderOptions is undefined");
		const renderChildren = (children, inline = false) => {
			return children?.map(portableTextRender(options, inline)) ?? [];
		};
		const renderOptions = {
			...fallbackRenderOptions,
			...options ?? {}
		};
		return function renderNode(node, index) {
			function run(handler, props) {
				if (!isComponent(handler)) throw new Error(`[PortableText render] No handler found for node type ${node._type}.`);
				return handler(props);
			}
			if (isPortableTextToolkitList(node)) {
				const UnknownComponent = components.unknownList ?? $$UnknownList;
				cacheNode(node, $$List, UnknownComponent);
				return run(renderOptions.list, {
					Component: provideComponent("list", node.listItem, UnknownComponent),
					props: asComponentProps(node, index, false),
					children: renderChildren(node.children, false)
				});
			}
			if (isPortableTextListItemBlock(node)) {
				const { listItem, ...blockNode } = node;
				const isStyled = node.style && node.style !== "normal";
				node.children = isStyled ? renderNode(blockNode, index) : buildMarksTree(node);
				const UnknownComponent = components.unknownListItem ?? $$UnknownListItem;
				cacheNode(node, $$ListItem, UnknownComponent);
				return run(renderOptions.listItem, {
					Component: provideComponent("listItem", node.listItem, UnknownComponent),
					props: asComponentProps(node, index, false),
					children: isStyled ? node.children : renderChildren(node.children, true)
				});
			}
			if (isPortableTextToolkitSpan(node)) {
				const UnknownComponent = components.unknownMark ?? $$UnknownMark;
				cacheNode(node, $$Mark, UnknownComponent);
				return run(renderOptions.mark, {
					Component: provideComponent("mark", node.markType, UnknownComponent),
					props: asComponentProps(node, index, true),
					children: renderChildren(node.children, true)
				});
			}
			if (isPortableTextBlock(node)) {
				node.style ??= "normal";
				node.children = buildMarksTree(node);
				const UnknownComponent = components.unknownBlock ?? $$UnknownBlock;
				cacheNode(node, $$Block$1, UnknownComponent);
				return run(renderOptions.block, {
					Component: provideComponent("block", node.style, UnknownComponent),
					props: asComponentProps(node, index, false),
					children: renderChildren(node.children, true)
				});
			}
			if (isPortableTextToolkitTextNode(node)) {
				const isHardBreak = "\n" === node.text;
				const props = asComponentProps(node, index, true);
				if (isHardBreak) return run(renderOptions.hardBreak, {
					Component: isComponent(components.hardBreak) ? components.hardBreak : $$HardBreak,
					props
				});
				return run(renderOptions.text, {
					Component: isComponent(components.text) ? components.text : $$Text,
					props
				});
			}
			const UnknownComponent = components.unknownType ?? $$UnknownType;
			return run(renderOptions.type, {
				Component: provideComponent("type", node._type, UnknownComponent),
				props: asComponentProps(node, index, isInline ?? false)
			});
		};
	};
	globalThis[key] = (node) => ({
		getDefaultComponent: provideDefaultComponent.bind(null, node),
		getUnknownComponent: provideUnknownComponent.bind(null, node),
		render: (options) => node.children?.map(portableTextRender(options))
	});
	const provideDefaultComponent = (node) => {
		const DefaultComponent = cachedNodes.get(node)?.Default;
		if (DefaultComponent) return DefaultComponent;
		if (isPortableTextToolkitList(node)) return $$List;
		if (isPortableTextListItemBlock(node)) return $$ListItem;
		if (isPortableTextToolkitSpan(node)) return $$Mark;
		if (isPortableTextBlock(node)) return $$Block$1;
		if (isPortableTextToolkitTextNode(node)) return "\n" === node.text ? $$HardBreak : $$Text;
		return $$UnknownType;
	};
	const provideUnknownComponent = (node) => {
		const UnknownComponent = cachedNodes.get(node)?.Unknown;
		if (UnknownComponent) return UnknownComponent;
		if (isPortableTextToolkitList(node)) return components.unknownList ?? $$UnknownList;
		if (isPortableTextListItemBlock(node)) return components.unknownListItem ?? $$UnknownListItem;
		if (isPortableTextToolkitSpan(node)) return components.unknownMark ?? $$UnknownMark;
		if (isPortableTextBlock(node)) return components.unknownBlock ?? $$UnknownBlock;
		if (!isPortableTextToolkitTextNode(node)) return components.unknownType ?? $$UnknownType;
		throw new Error(`[PortableText getUnknownComponent] Unable to provide component with node type ${node._type}`);
	};
	const nodes = nestLists(Array.isArray(value) ? value : value ? [value] : [], listNestingMode);
	const render = (options) => {
		fallbackRenderOptions = options;
		return portableTextRender(options);
	};
	const createSlotRenderer = (slotName) => Astro.slots.render.bind(Astro.slots, slotName);
	const slots = [
		"type",
		"block",
		"list",
		"listItem",
		"mark",
		"text",
		"hardBreak"
	].reduce((obj, name) => {
		obj[name] = Astro.slots.has(name) ? createSlotRenderer(name) : void 0;
		return obj;
	}, {});
	return renderTemplate`${(() => {
		const renderNode = (slotRenderer) => {
			return ({ Component, props, children }) => slotRenderer?.([{
				Component,
				props,
				children
			}]) ?? renderTemplate`${renderComponent($$result, "Component", Component, { ...props }, { "default": ($$result) => renderTemplate`${children}` })}`;
		};
		return nodes.map(render({
			type: renderNode(slots.type),
			block: renderNode(slots.block),
			list: renderNode(slots.list),
			listItem: renderNode(slots.listItem),
			mark: renderNode(slots.mark),
			text: renderNode(slots.text),
			hardBreak: renderNode(slots.hardBreak)
		}));
	})()}`;
}, "/Users/mac/Documents/Projects/lifestyle/mkt/tudonofree/site/node_modules/astro-portabletext/components/PortableText.astro", void 0);
function normalizeListId(value) {
	if (typeof value !== "string") return void 0;
	const normalized = value.trim();
	return normalized.length > 0 && normalized.length <= 128 ? normalized : void 0;
}
function normalizeListStart(value) {
	return typeof value === "number" && Number.isInteger(value) && value >= 1 && value <= 0x7fffffff ? value : void 0;
}
function deriveLegacyListId(seed) {
	const readable = `legacy:${seed}`;
	if (readable.length <= 128) return readable;
	let hash = 0x811c9dc5;
	for (let i = 0; i < seed.length; i++) {
		hash ^= seed.charCodeAt(i);
		hash = Math.imul(hash, 16777619);
	}
	return `legacy:${seed.slice(0, 96)}:${(hash >>> 0).toString(36)}:${seed.length.toString(36)}`;
}
// node_modules/emdash/src/content/portable-text-lists.ts
function isListBlock(node) {
	return node._type === "block" && typeof node.listItem === "string" && Array.isArray(node.children);
}
function readLevel(value) {
	return typeof value === "number" && Number.isInteger(value) && value >= 1 ? value : 1;
}
function findParentItem(items, level) {
	let nearestLevel = 0;
	let nearest;
	for (const [candidate, item] of items) if (candidate < level && candidate > nearestLevel) {
		nearestLevel = candidate;
		nearest = item;
	}
	return nearest;
}
function matchesList(descriptor, listItem, sourceId, parentContext) {
	return descriptor !== void 0 && descriptor.node.listItem === listItem && descriptor.parentContext === parentContext && (listItem !== "number" || descriptor.sourceId === sourceId);
}
function buildListTree(blocks, mode) {
	const tree = [];
	const descriptors = [];
	const activeLists = /* @__PURE__ */ new Map();
	const lastItems = /* @__PURE__ */ new Map();
	let segment = 0;
	for (let index = 0; index < blocks.length; index++) {
		const block = blocks[index];
		if (!isListBlock(block)) {
			tree.push(block);
			activeLists.clear();
			lastItems.clear();
			continue;
		}
		const level = readLevel(block.level);
		for (const activeLevel of activeLists.keys()) if (activeLevel > level) activeLists.delete(activeLevel);
		for (const itemLevel of lastItems.keys()) if (itemLevel > level) lastItems.delete(itemLevel);
		const parent = findParentItem(lastItems, level);
		const parentContext = parent?.context ?? "root";
		const sourceId = block.listItem === "number" ? normalizeListId(block.listId) : void 0;
		let descriptor = activeLists.get(level);
		if (!matchesList(descriptor, block.listItem, sourceId, parentContext)) {
			const node = {
				_type: "@list",
				_key: `${typeof block._key === "string" ? block._key : index}-parent`,
				children: [],
				level,
				listItem: block.listItem,
				mode
			};
			descriptor = {
				node,
				directItems: [],
				level,
				parentContext,
				sourceId,
				segment: segment++
			};
			descriptors.push(descriptor);
			activeLists.set(level, descriptor);
			if (!parent) tree.push(node);
			else if (mode === "direct") parent.list.node.children.push(node);
			else parent.rendered.children.push(node);
		}
		const rendered = {
			...block,
			children: [...block.children]
		};
		descriptor.node.children.push(rendered);
		descriptor.directItems.push({
			original: block,
			rendered
		});
		lastItems.set(level, {
			context: `${parentContext}/item:${index}`,
			list: descriptor,
			rendered
		});
	}
	return {
		tree,
		descriptors
	};
}
function applyNumbering(descriptors) {
	const bases = /* @__PURE__ */ new Map();
	const scopeKeys = /* @__PURE__ */ new Map();
	for (const descriptor of descriptors) {
		if (descriptor.node.listItem !== "number") continue;
		const identity = descriptor.sourceId ?? deriveLegacyListId(`render:${descriptor.segment}:${descriptor.level}:${descriptor.parentContext}`);
		const scope = JSON.stringify([
			identity,
			descriptor.level,
			descriptor.parentContext
		]);
		scopeKeys.set(descriptor, scope);
		if (!descriptor.sourceId || bases.has(scope)) continue;
		for (const { original } of descriptor.directItems) {
			const base = normalizeListStart(original.listStart);
			if (base === void 0) continue;
			bases.set(scope, base);
			break;
		}
	}
	const counts = /* @__PURE__ */ new Map();
	for (const descriptor of descriptors) {
		if (descriptor.node.listItem !== "number") continue;
		const scope = scopeKeys.get(descriptor);
		const base = bases.get(scope) ?? 1;
		const count = counts.get(scope) ?? 0;
		descriptor.node.start = normalizeListStart(base + count) ?? 1;
		counts.set(scope, count + descriptor.directItems.length);
	}
}
function preprocessLists(blocks, mode) {
	const result = buildListTree(blocks, mode);
	applyNumbering(result.descriptors);
	return result;
}
function clonePortableTextValue(value) {
	return structuredClone(value);
}
function buildPortableTextListTree(blocks, mode = "html") {
	return preprocessLists(blocks, mode).tree;
}
// node_modules/emdash/src/schema/url-pattern.ts
var URL_PARAM_PATTERN = /\{(\w+)\}/g;
var REGEX_SPECIAL_CHARACTERS = /[.*+?^${}()|[\]\\]/g;
var INVALID_LITERAL_PATTERN = /[{}]/;
function escapeRegex(literal) {
	return literal.replace(REGEX_SPECIAL_CHARACTERS, "\\$&");
}
/**
* Compile a collection URL pattern to an anchored regex.
*
* Each placeholder must sit in its own path segment. Two `[^/]+` groups in one
* segment can split the segment many ways, so a crafted request path makes the
* regex backtrack polynomially (exponentially in the placeholder count).
*/
function compileUrlPattern(pattern) {
	const paramNames = [];
	let regexSource = "";
	let previousIndex = 0;
	for (const match of pattern.matchAll(URL_PARAM_PATTERN)) {
		const matchIndex = match.index;
		const literal = pattern.slice(previousIndex, matchIndex);
		if (INVALID_LITERAL_PATTERN.test(literal)) throw new Error("Invalid URL pattern placeholder");
		if (paramNames.length > 0 && !literal.includes("/")) throw new Error("URL patterns allow only one placeholder per path segment");
		regexSource += escapeRegex(literal);
		const name = match[1];
		paramNames.push(name);
		regexSource += "([^/]+)";
		previousIndex = matchIndex + match[0].length;
	}
	const trailingLiteral = pattern.slice(previousIndex);
	if (INVALID_LITERAL_PATTERN.test(trailingLiteral)) throw new Error("Invalid URL pattern placeholder");
	regexSource += escapeRegex(trailingLiteral);
	return {
		regex: new RegExp(`^${regexSource}$`),
		paramNames
	};
}
// node_modules/emdash/src/visual-editing/editable.ts
/**
* Create an editable proxy for an entry.
*
* Usage:
* - `{...entry.edit}` - entry-level annotation (includes status/hasDraft)
* - `{...entry.edit.title}` - field-level annotation
* - `{...entry.edit['nested.field']}` - nested field (bracket notation)
*/
function createEditable(collection, id, options) {
	const base = {
		collection,
		id,
		...options?.status && { status: options.status },
		...options?.hasDraft && { hasDraft: true }
	};
	return new Proxy({}, {
		get(_, prop) {
			if (prop === "toJSON") return () => ({ "data-emdash-ref": JSON.stringify(base) });
			if (typeof prop === "symbol") return void 0;
			if (prop === "data-emdash-ref") return JSON.stringify(base);
			return { "data-emdash-ref": JSON.stringify({
				...base,
				field: String(prop)
			}) };
		},
		ownKeys() {
			return ["data-emdash-ref"];
		},
		getOwnPropertyDescriptor(_, prop) {
			if (prop === "data-emdash-ref") return {
				configurable: true,
				enumerable: true,
				value: JSON.stringify(base)
			};
		}
	});
}
/**
* Create a noop proxy for production mode.
* Spreading this produces no attributes.
*/
function createNoop() {
	return new Proxy({}, {
		get(_, prop) {
			if (typeof prop === "symbol") return void 0;
		},
		ownKeys() {
			return [];
		},
		getOwnPropertyDescriptor() {}
	});
}
// node_modules/emdash/src/query.ts
/**
* Query functions for EmDash content
*
* These wrap Astro's getLiveCollection/getLiveEntry with type filtering.
* Use these instead of calling Astro's functions directly.
*
* Error handling follows Astro's pattern - returns { entries/entry, error }
* so callers can gracefully handle errors (including 404s).
*
* Preview mode is handled implicitly via ALS request context —
* no parameters needed. The middleware verifies the preview token
* and sets the context; query functions read it automatically.
*
* The triple-slash directive above pulls in the ambient declaration for
* `astro:content` (used by the dynamic imports below) so this source
* file typechecks even when reached transitively by a sibling package
* whose tsconfig doesn't list `astro/client` in `compilerOptions.types`.
*
* Note: the directive is stripped from the compiled output (`dist/*`)
* by tsdown, so it does not propagate to downstream consumers of the
* published package. Consumers are Astro sites and already provide their
* own `astro/client` ambient surface anyway, so the runtime dynamic
* import resolves there at typecheck time without our help.
*/
/** @internal Publication dates for the Archives widget. */
async function getPublishedDates(type, options) {
	const locale = effectiveLocaleKey(options) || void 0;
	const key = `publishedDates:v2:${JSON.stringify([type, locale])}`;
	try {
		return await requestCached(key, () => cachedQuery({
			namespace: contentCacheNamespaces(type),
			key,
			load: async () => {
				const rows = await loadPublishedDates(type, locale);
				const dates = [];
				for (const row of rows) if (row.published_at) {
					const date = new Date(row.published_at);
					if (!Number.isNaN(date.getTime())) dates.push(date);
				}
				return {
					dates,
					cacheHint: { tags: [type] }
				};
			}
		}));
	} catch (error) {
		return {
			dates: [],
			cacheHint: {},
			error: isMissingTableError(error) || isMissingColumnError(error) ? void 0 : error instanceof Error ? error : /* @__PURE__ */ new Error("Failed to load publication dates")
		};
	}
}
var COLLECTION_NAME = "_emdash";
/** Symbol key for edit metadata on PT arrays — avoids collision with user data */
var EMDASH_EDIT = Symbol.for("__emdash");
/** Type guard for EditFieldMeta */
function isEditFieldMeta(value) {
	if (typeof value !== "object" || value === null) return false;
	if (!("collection" in value) || !("id" in value) || !("field" in value)) return false;
	const { collection, id, field } = value;
	return typeof collection === "string" && typeof id === "string" && typeof field === "string";
}
/**
* Read edit metadata from a value (returns undefined if not tagged).
* Uses Object.getOwnPropertyDescriptor to access Symbol-keyed property
* without an unsafe type assertion.
*/
function getEditMeta(value) {
	if (value && typeof value === "object") {
		const meta = Object.getOwnPropertyDescriptor(value, EMDASH_EDIT)?.value;
		if (isEditFieldMeta(meta)) return meta;
	}
}
/** Slugs of a collection's Portable Text fields; empty when they can't be read. */
function getPortableTextFieldSlugs(collection) {
	return requestCached(`portable-text-fields:${collection}`, async () => {
		try {
			const { getDb } = await import("./loader_Bqk0U43c.mjs");
			const rows = await (await getDb()).selectFrom("_emdash_fields as f").innerJoin("_emdash_collections as c", "c.id", "f.collection_id").select("f.slug").where("c.slug", "=", collection).where("f.type", "=", "portableText").execute();
			return new Set(rows.map((row) => row.slug));
		} catch (error) {
			if (!isMissingTableError(error)) {
				const msg = error instanceof Error ? error.message : String(error);
				console.warn("[emdash] Failed to load Portable Text fields:", msg);
			}
			return /* @__PURE__ */ new Set();
		}
	});
}
/**
* Tag PT-like arrays in entry data with edit metadata (non-enumerable).
* A PT array is identified by: is an array, first element has _type property.
* An empty one is identified by its field being in `portableTextFields`, and
* a missing or blank one becomes an empty array, so the page can still render
* an editor for it.
*/
function tagEditableFields(data, collection, id, portableTextFields = /* @__PURE__ */ new Set()) {
	for (const field of portableTextFields) {
		const value = data[field];
		if (value == null || typeof value === "string" && !value.trim()) data[field] = [];
	}
	for (const [field, value] of Object.entries(data)) {
		if (!Array.isArray(value)) continue;
		const first = value[0];
		if (value.length === 0 ? portableTextFields.has(field) : typeof first === "object" && first !== null && "_type" in first) Object.defineProperty(value, EMDASH_EDIT, {
			value: {
				collection,
				id,
				field
			},
			enumerable: false,
			configurable: true
		});
	}
}
/** Safely read a string field from a Record, with optional fallback */
function dataStr(data, key, fallback = "") {
	const val = data[key];
	return typeof val === "string" ? val : fallback;
}
/** Type guard for Record<string, unknown> */
function isRecord$4(value) {
	return typeof value === "object" && value !== null && !Array.isArray(value);
}
/** Extract data as Record from an Astro entry (which is any-typed) */
function entryData(entry) {
	return isRecord$4(entry.data) ? entry.data : {};
}
/** Extract the database ID from entry data (data.id is the ULID, entry.id is the slug) */
function entryDatabaseId(entry) {
	return dataStr(entryData(entry), "id") || entry.id;
}
/** Extract edit options from entry data for the proxy */
function entryEditOptions(entry) {
	const data = entryData(entry);
	const status = dataStr(data, "status", "draft");
	const draftRevisionId = dataStr(data, "draftRevisionId") || void 0;
	const liveRevisionId = dataStr(data, "liveRevisionId") || void 0;
	return {
		status,
		hasDraft: !!draftRevisionId && draftRevisionId !== liveRevisionId
	};
}
function stripRevisionMetadata(entry) {
	const data = entryData(entry);
	delete data.draftRevisionId;
	delete data.liveRevisionId;
}
function canExposeRevisionMetadata(entry, collection) {
	const ctx = getRequestContext();
	if (ctx?.editMode) return true;
	if (ctx?.preview?.collection !== collection) return false;
	const dbId = entryDatabaseId(entry);
	return ctx.preview.id === dbId || ctx.preview.id === entry.id;
}
/**
* Get all entries of a content type
*
* Returns { entries, error } for graceful error handling.
*
* When emdash-env.d.ts is generated, the collection name will be
* type-checked and the return type will be inferred automatically.
*
* @example
* ```ts
* import { getEmDashCollection } from "emdash";
*
* const { entries: posts, error } = await getEmDashCollection("posts");
* if (error) {
*   console.error("Failed to load posts:", error);
*   return;
* }
* // posts[0].data.title is typed (if emdash-env.d.ts exists)
*
* // With filters
* const { entries: drafts } = await getEmDashCollection("posts", { status: "draft" });
* ```
*/
async function getEmDashCollection(type, filter) {
	const bucketed = bucketFilter(filter);
	const ctx = getRequestContext();
	const serveDrafts = ctx?.editMode === true || ctx?.preview !== void 0;
	const cached = await requestCached(collectionCacheKey(type, bucketed.fetchFilter), () => serveDrafts ? getEmDashCollectionUncached(type, bucketed.fetchFilter) : loadCollectionCached(type, bucketed.fetchFilter));
	return bucketed.requestedLimit === void 0 ? cached : sliceCollectionResult(cached, bucketed.requestedLimit, filter?.orderBy);
}
/**
* Distributed (L2) read-through around {@link getEmDashCollectionUncached}.
*
* Caches a JSON-safe snapshot keyed by collection + filter + effective locale,
* folding the shared `bylines`/`taxonomies` epochs into the key so renaming an
* author or term invalidates affected lists. Errors are never cached.
*/
async function loadCollectionCached(type, filter) {
	const snapshot = await cachedQuery({
		namespace: contentNamespaces(type),
		key: `collection:v2:${collectionCacheKey(type, filter)}|loc=${effectiveLocaleKey(filter)}`,
		load: async () => {
			const result = await getEmDashCollectionUncached(type, filter);
			if (result.error) return {
				ok: false,
				error: result.error,
				cacheHint: result.cacheHint
			};
			return {
				ok: true,
				value: {
					entries: result.entries.map(entrySnapshot),
					nextCursor: result.nextCursor,
					hasMore: result.hasMore,
					cacheHint: result.cacheHint
				}
			};
		},
		cacheable: (snap) => snap.ok
	});
	if (!snapshot.ok) return {
		entries: [],
		error: snapshot.error,
		cacheHint: snapshot.cacheHint
	};
	return {
		entries: snapshot.value.entries.map((entry) => {
			const revived = reviveEntry(entry);
			if (!canExposeRevisionMetadata(revived, type)) stripRevisionMetadata(revived);
			return revived;
		}),
		nextCursor: snapshot.value.nextCursor,
		hasMore: snapshot.value.hasMore,
		cacheHint: snapshot.value.cacheHint
	};
}
/**
* Threshold for limit bucketing. Page templates routinely render small
* "recent posts" widgets at limits 3-8; rounding those up to a single
* shared bucket lets one fetch satisfy several widgets within a request.
* Above this, the requested limit is honoured exactly — bucketing limit:50
* to limit:64 would waste hydration work for callers fetching real pages.
*/
var BUCKET_LIMIT_THRESHOLD = 10;
/** @internal exported for unit tests; not part of the public API. */
function bucketFilter(filter) {
	const limit = filter?.limit;
	if (limit === void 0 || limit >= BUCKET_LIMIT_THRESHOLD || limit <= 0 || filter?.cursor !== void 0 || filter?.offset !== void 0) return {
		fetchFilter: filter,
		requestedLimit: void 0
	};
	return {
		fetchFilter: {
			...filter,
			limit: BUCKET_LIMIT_THRESHOLD
		},
		requestedLimit: limit
	};
}
/**
* Slice a cached bucketed result down to the originally-requested limit
* and recompute `nextCursor` from the row that would have been the
* over-fetch detector for that limit. When truncation is needed, returns
* a shallow-copied result with a new `entries` array; otherwise returns
* the cached result unchanged (including error results and results
* already within the requested limit).
*/
/** @internal exported for unit tests; not part of the public API. */
function sliceCollectionResult(cached, limit, orderBy) {
	if (cached.error) return cached;
	if (cached.entries.length <= limit) return cached;
	const sliced = cached.entries.slice(0, limit);
	const lastEntry = sliced.at(-1);
	const nextCursor = lastEntry ? encodeEntryCursor(lastEntry, orderBy) : void 0;
	return {
		...cached,
		entries: sliced,
		nextCursor,
		hasMore: true
	};
}
/** Map of database column names to camelCase keys present on entry.data. */
var ENTRY_DATA_KEY_MAP = {
	created_at: "createdAt",
	updated_at: "updatedAt",
	published_at: "publishedAt",
	scheduled_at: "scheduledAt",
	author_id: "authorId",
	primary_byline_id: "primaryBylineId"
};
var FIELD_NAME_PATTERN = /^[a-zA-Z_][a-zA-Z0-9_]*$/;
/**
* Encode a `nextCursor` from a content entry, as the loader encodes one from
* the entry's row. Reads the sort column's raw DB value the loader stashed via
* CURSOR_RAW_VALUES, since `entry.data` can't reproduce it for every column.
*/
function encodeEntryCursor(entry, orderBy) {
	const data = entryData(entry);
	const id = dataStr(data, "id");
	if (!id) return void 0;
	let dbField = "created_at";
	if (orderBy) {
		for (const field of Object.keys(orderBy)) if (FIELD_NAME_PATTERN.test(field)) {
			dbField = field;
			break;
		}
	}
	const rawValues = Reflect.get(data, CURSOR_RAW_VALUES);
	if (rawValues !== null && typeof rawValues === "object" && Object.hasOwn(rawValues, dbField)) return encodeSortCursor(dbField, Reflect.get(rawValues, dbField), id);
	return encodeSortCursor(dbField, data[ENTRY_DATA_KEY_MAP[dbField] ?? dbField], id);
}
/**
* Build a canonical cache key for `getEmDashCollection`.
*
* `JSON.stringify` is insertion-order-sensitive, so two callers passing
* semantically identical filters with different key orders would miss
* the cache. We fix the top-level field order and sort `where` keys
* (order there is irrelevant), while preserving `orderBy` key order
* because that's the sort priority.
*/
function collectionCacheKey(type, filter) {
	if (!filter) return `collection:${type}:`;
	return `collection:${type}:${[
		filter.status ?? "",
		filter.limit ?? "",
		filter.cursor ?? "",
		filter.offset ?? "",
		filter.where ? stableStringify(filter.where) : "",
		filter.orderBy ? JSON.stringify(filter.orderBy) : "",
		filter.locale === void 0 ? "" : resolveConfiguredLocale(filter.locale)
	].join("|")}`;
}
function stableStringify(value) {
	return JSON.stringify(stableOrder(value));
}
function stableOrder(value) {
	const keys = Object.keys(value).toSorted();
	const ordered = {};
	for (const k of keys) {
		const v = value[k];
		if (isRecord$4(v)) ordered[k] = stableOrder(v);
		else ordered[k] = v;
	}
	return ordered;
}
/** Enumerable field carrying the {@link CURSOR_RAW_VALUES} payload in snapshots. */
var CURSOR_RAW_FIELD = "__emdashCursorRaw";
/** Enumerable field carrying the `ENTRY_TITLE_FIELD` value in snapshots. */
var TITLE_FIELD_KEY = "__emdashTitleField";
function dataSnapshot(data) {
	const rawCursor = Reflect.get(data, CURSOR_RAW_VALUES);
	const titleField = getEntryTitleField(data);
	return {
		...data,
		[CURSOR_RAW_FIELD]: rawCursor ?? {},
		...titleField ? { [TITLE_FIELD_KEY]: titleField } : {}
	};
}
function reviveData(raw) {
	const data = { ...raw };
	const rawCursor = data[CURSOR_RAW_FIELD] ?? {};
	const titleField = data[TITLE_FIELD_KEY];
	delete data[CURSOR_RAW_FIELD];
	delete data[TITLE_FIELD_KEY];
	Object.defineProperty(data, CURSOR_RAW_VALUES, {
		value: rawCursor,
		enumerable: false,
		configurable: false,
		writable: false
	});
	if (typeof titleField === "string") setEntryTitleField(data, titleField);
	return data;
}
function entrySnapshot(entry) {
	const { edit: _edit, references, ...rest } = entry;
	return {
		...rest,
		data: dataSnapshot(entryData(entry)),
		...references ? { references: referencesSnapshot(references) } : {}
	};
}
function referencesSnapshot(references) {
	const snapshot = {};
	for (const [field, page] of Object.entries(references)) snapshot[field] = {
		entries: page.entries.map((child) => ({
			id: child.id,
			data: dataSnapshot(entryData(child))
		})),
		...page.nextCursor === void 0 ? {} : { nextCursor: page.nextCursor }
	};
	return snapshot;
}
/**
* Rebuild the reference pages a snapshot carried.
*
* Every child comes back with a no-op `edit` proxy and no revision metadata,
* which is lossless: the object cache is bypassed for edit-mode and preview
* requests, so a snapshot is only ever written — and read back — by a render
* that had neither to begin with.
*/
function reviveReferences(raw) {
	if (!isRecord$4(raw)) return void 0;
	const references = {};
	for (const [field, page] of Object.entries(raw)) {
		const snapshot = page;
		references[field] = {
			entries: snapshot.entries.map((child) => ({
				id: child.id,
				data: reviveData(child.data),
				edit: createNoop()
			})),
			...snapshot.nextCursor === void 0 ? {} : { nextCursor: snapshot.nextCursor }
		};
	}
	return references;
}
function reviveEntry(raw) {
	const entry = raw;
	const data = reviveData(entry.data);
	const references = reviveReferences(entry.references);
	return {
		...entry,
		data,
		...references ? { references } : {},
		edit: createNoop()
	};
}
/** Resolve the effective locale used by content reads, for the L2 cache key. */
function effectiveLocaleKey(filter) {
	return resolveLocale(filter?.locale) ?? "";
}
async function getEmDashCollectionUncached(type, filter) {
	const { getLiveCollection } = await import("./_astro_content_DHQN_jq1.mjs");
	const ctx = getRequestContext();
	const resolvedLocale = resolveLocale(filter?.locale);
	const requestedLimit = filter?.limit;
	const pageParam = filter?.cursor !== void 0 ? { cursor: filter.cursor } : filter?.offset !== void 0 ? { offset: filter.offset } : {};
	const draftRevisions = ctx?.editMode ? "all" : ctx?.preview?.collection === type ? { id: ctx.preview.id } : void 0;
	const { entries, error, cacheHint } = await getLiveCollection(COLLECTION_NAME, {
		type,
		status: filter?.status,
		limit: requestedLimit && requestedLimit > 0 ? requestedLimit + 1 : filter?.limit,
		...pageParam,
		where: filter?.where,
		orderBy: filter?.orderBy,
		locale: resolvedLocale,
		draftRevisions
	});
	if (error) return {
		entries: [],
		error,
		cacheHint: {}
	};
	const hasMore = requestedLimit != null && requestedLimit > 0 && entries.length > requestedLimit;
	const pageEntries = hasMore ? entries.slice(0, requestedLimit) : entries;
	const nextCursor = hasMore ? encodeEntryCursor(pageEntries.at(-1), filter?.orderBy) : void 0;
	const hasMoreResult = requestedLimit != null && requestedLimit > 0 ? hasMore : void 0;
	const isEditMode = ctx?.editMode ?? false;
	const portableTextFields = isEditMode && pageEntries.length > 0 ? await getPortableTextFieldSlugs(type) : void 0;
	const entriesWithEdit = pageEntries.map((entry) => {
		const dbId = entryDatabaseId(entry);
		if (isEditMode) tagEditableFields(entryData(entry), type, dbId, portableTextFields);
		if (!canExposeRevisionMetadata(entry, type)) stripRevisionMetadata(entry);
		return {
			...entry,
			edit: isEditMode ? createEditable(type, dbId, entryEditOptions(entry)) : createNoop()
		};
	});
	await Promise.all([hydrateEntryBylines(type, entriesWithEdit), hydrateEntryTerms(type, entriesWithEdit, resolvedLocale)]);
	return {
		entries: entriesWithEdit,
		nextCursor,
		hasMore: hasMoreResult,
		cacheHint: cacheHint ?? {}
	};
}
/**
* Eagerly hydrate byline data onto entry.data for one or more entries.
*
* Attaches `bylines` (array of ContentBylineCredit) and `byline`
* (primary BylineSummary or null) to each entry's data object.
* Uses batch queries to avoid N+1.
*
* Fails silently if the byline tables don't exist yet (pre-migration).
*/
async function hydrateEntryBylines(type, entries) {
	if (entries.length === 0) return;
	const foldedVersion = Reflect.get(entryData(entries[0]), FOLDED_BYLINE_FIELDS_VERSION);
	if (typeof foldedVersion === "number") primeBylineFieldsVersion(foldedVersion);
	if (entries.every((e) => FOLDED_BYLINES in entryData(e))) {
		const parsed = entries.map((entry) => {
			const data = entryData(entry);
			const folded = Reflect.get(data, FOLDED_BYLINES);
			const credits = creditsFromFoldedBylines(Array.isArray(folded) ? folded : []);
			const authorFolded = FOLDED_AUTHOR_BYLINE in data && dataStr(data, "locale") !== "";
			if (credits.length === 0 && authorFolded && dataStr(data, "primaryBylineId") === "") {
				const author = Reflect.get(data, FOLDED_AUTHOR_BYLINE);
				if (dataStr(data, "authorId") !== "" && isRecord$4(author)) credits.push(creditFromFoldedAuthorByline(author));
			}
			return {
				data,
				credits,
				complete: credits.length > 0 || authorFolded
			};
		});
		let needsQueryPath = !entries.every((e) => Reflect.get(entryData(e), FOLDED_BYLINES_EXIST) === false) && parsed.some((p) => !p.complete && (dataStr(p.data, "authorId") !== "" || dataStr(p.data, "primaryBylineId") !== ""));
		const summaries = parsed.flatMap((p) => p.credits.map((c) => c.byline));
		if (!needsQueryPath && summaries.length > 0) try {
			const { getDb } = await import("./loader_Bqk0U43c.mjs");
			const { BylineRepository } = await import("./byline_DoyGp1NG.mjs");
			await new BylineRepository(await getDb()).hydrateBylineCustomFields(summaries);
		} catch (error) {
			if (!isMissingTableError(error)) needsQueryPath = true;
		}
		if (!needsQueryPath) {
			for (const p of parsed) {
				p.data.bylines = p.credits;
				p.data.byline = p.credits[0]?.byline ?? null;
			}
			return;
		}
	}
	try {
		const { getBylinesForEntries } = await import("./bylines_xp_YrKjo.mjs");
		const refs = entries.map((e) => {
			const data = entryData(e);
			const id = dataStr(data, "id");
			if (!id) return null;
			return {
				id,
				authorId: dataStr(data, "authorId") || null,
				primaryBylineId: dataStr(data, "primaryBylineId") || null,
				locale: dataStr(data, "locale") || null
			};
		}).filter((r) => r !== null);
		if (refs.length === 0) return;
		const bylinesMap = await getBylinesForEntries(type, refs);
		for (const entry of entries) {
			const data = entryData(entry);
			const dbId = dataStr(data, "id");
			if (!dbId) continue;
			const credits = bylinesMap.get(dbId) ?? [];
			data.bylines = credits;
			data.byline = credits[0]?.byline ?? null;
		}
	} catch (err) {
		if (!isMissingTableError(err)) {
			const msg = err instanceof Error ? err.message : String(err);
			console.warn("[emdash] Failed to hydrate bylines:", msg);
		}
	}
}
/**
* Eagerly hydrate taxonomy term data onto entry.data for one or more entries.
*
* Attaches `terms` (Record keyed by taxonomy name with an array of TaxonomyTerm
* values) to each entry's data object. Uses a single batched JOIN query across
* all taxonomies so the cost is O(1) regardless of the number of entries or
* taxonomies on the site.
*
* This eliminates the common N+1 pattern where templates loop over list
* results and call getEntryTerms() per entry. With hydration, the list page
* stays at a single round-trip for term data.
*
* `locale` is the preferred locale the entries were resolved to. Each assigned
* group resolves that variant first, then the configured default. When it is
* omitted, the stored locale of each content row is preferred.
*
* Fails silently if the taxonomy tables don't exist yet (pre-migration).
*/
async function hydrateEntryTerms(type, entries, locale) {
	if (entries.length === 0) return;
	if (entries.every((e) => FOLDED_TERMS in entryData(e))) {
		const perEntry = [];
		for (const entry of entries) {
			const data = entryData(entry);
			const folded = Reflect.get(data, FOLDED_TERMS);
			const rows = Array.isArray(folded) ? folded : [];
			const grouped = {};
			for (const r of rows) {
				const name = String(r?.name);
				(grouped[name] ??= []).push({
					id: r?.id,
					name,
					slug: r?.slug,
					label: r?.label,
					parentId: r?.parent_id ?? void 0,
					children: [],
					locale: r?.locale,
					translationGroup: r?.translation_group
				});
			}
			for (const [name, arr] of Object.entries(grouped)) grouped[name] = arr.toSorted((a, b) => String(a.label).localeCompare(String(b.label)));
			data.terms = grouped;
			const entryId = dataStr(data, "id");
			if (entryId) perEntry.push({
				entryId,
				byTaxonomy: grouped
			});
		}
		const { primeFoldedEntryTerms } = await import("./taxonomies_DvzLMLFp.mjs");
		primeFoldedEntryTerms(type, perEntry, { locale });
		return;
	}
	try {
		const { getAllTermsForEntries } = await import("./taxonomies_DvzLMLFp.mjs");
		const ids = entries.map((e) => dataStr(entryData(e), "id")).filter(Boolean);
		if (ids.length === 0) return;
		const termsMap = await getAllTermsForEntries(type, ids, { locale });
		for (const entry of entries) {
			const data = entryData(entry);
			const dbId = dataStr(data, "id");
			if (!dbId) continue;
			data.terms = termsMap.get(dbId) ?? {};
		}
	} catch (err) {
		if (!isMissingTableError(err)) {
			const msg = err instanceof Error ? err.message : String(err);
			console.warn("[emdash] Failed to hydrate terms:", msg);
		}
	}
}
var URL_PATTERN_CACHE_KEY = Symbol.for("emdash:url-pattern-cache");
var queryGlobal = globalThis;
queryGlobal[URL_PATTERN_CACHE_KEY] ?? (() => {
	const cache = { patterns: null };
	queryGlobal[URL_PATTERN_CACHE_KEY] = cache;
	return cache;
})();
// \0virtual:emdash/block-components
var pluginBlockComponents = {};
// node_modules/emdash/src/components/InlineEditor.astro
createAstro("https://apps.tudonofree.com");
var $$InlineEditor = createComponent(($$result, $$props, $$slots) => {
	const Astro = $$result.createAstro($$props, $$slots);
	Astro.self = $$InlineEditor;
	const { value, collection, entryId, field, tablePlaceholder } = Astro.props;
	return renderTemplate`${renderComponent($$result, "InlinePortableTextEditor", null, {
		"client:only": "react",
		"value": value,
		"collection": collection,
		"entryId": entryId,
		"field": field,
		"tablePlaceholder": tablePlaceholder,
		"client:component-hydration": "only",
		"client:component-path": "/Users/mac/Documents/Projects/lifestyle/mkt/tudonofree/site/node_modules/emdash/src/components/InlinePortableTextEditor.tsx",
		"client:component-export": "InlinePortableTextEditor"
	})}`;
}, "/Users/mac/Documents/Projects/lifestyle/mkt/tudonofree/site/node_modules/emdash/src/components/InlineEditor.astro", void 0);
// node_modules/emdash/src/components/portable-text-blockquote-group.ts
function isBlockquoteBlock(block) {
	if (typeof block !== "object" || block === null) return false;
	const b = block;
	return b._type === "block" && b.style === "blockquote" && b.listItem === void 0;
}
function groupBlockquoteRuns(blocks) {
	const result = [];
	let i = 0;
	while (i < blocks.length) {
		const current = blocks[i];
		if (!isBlockquoteBlock(current)) {
			result.push(current);
			i++;
			continue;
		}
		const run = [];
		let next = current;
		while (i < blocks.length && isBlockquoteBlock(next)) {
			run.push(next);
			i++;
			next = blocks[i];
		}
		if (run.length === 1) result.push(run[0]);
		else {
			const group = {
				_type: "blockquoteGroup",
				_key: `${run[0]?._key ?? "quote"}-group`,
				blocks: run
			};
			result.push(group);
		}
	}
	return result;
}
// node_modules/emdash/src/components/PortableText.astro
createAstro("https://apps.tudonofree.com");
var $$PortableText = createComponent(($$result, $$props, $$slots) => {
	const Astro = $$result.createAstro($$props, $$slots);
	Astro.self = $$PortableText;
	const { value = [], components: userComponents, listNestingMode = "html", tablePlaceholder, ...rest } = Astro.props;
	const editMeta = getEditMeta(value);
	const withPlugins = mergeComponents(emdashComponents, { type: pluginBlockComponents });
	const mergedComponents = userComponents ? mergeComponents(withPlugins, userComponents) : withPlugins;
	let renderValue = value;
	if (!editMeta) renderValue = buildPortableTextListTree(groupBlockquoteRuns(clonePortableTextValue(Array.isArray(value) ? value : value ? [value] : [])), listNestingMode);
	return renderTemplate`${editMeta ? renderTemplate`${renderComponent($$result, "InlineEditor", $$InlineEditor, {
		"value": Array.isArray(value) ? value : [value],
		"collection": editMeta.collection,
		"entryId": editMeta.id,
		"field": editMeta.field,
		"tablePlaceholder": tablePlaceholder
	})}` : renderTemplate`${renderComponent($$result, "BasePortableText", $$PortableText$1, {
		"value": renderValue,
		"components": mergedComponents,
		"listNestingMode": listNestingMode,
		...rest
	})}`}`;
}, "/Users/mac/Documents/Projects/lifestyle/mkt/tudonofree/site/node_modules/emdash/src/components/PortableText.astro", void 0);
// node_modules/emdash/src/components/blocks.ts
function resolveBlockRenderer(block, components, fallback, development) {
	const component = components[block._type];
	if (component) return {
		kind: "component",
		component
	};
	if (development) return { kind: "diagnostic" };
	return fallback ? {
		kind: "fallback",
		component: fallback
	} : { kind: "none" };
}
// node_modules/emdash/src/components/Blocks.astro
createAstro("https://apps.tudonofree.com");
var $$Blocks = createComponent(($$result, $$props, $$slots) => {
	const Astro = $$result.createAstro($$props, $$slots);
	Astro.self = $$Blocks;
	const { value, components = {}, fallback } = Astro.props;
	const entries = (Array.isArray(value) ? value : []).map((block, index) => ({
		block,
		index,
		resolution: resolveBlockRenderer(block, components, fallback, false)
	}));
	return renderTemplate`${entries.map(({ block, index, resolution }) => {
		const props = {
			value: block,
			index,
			blockKey: block._key
		};
		if (resolution.kind === "component" || resolution.kind === "fallback") {
			const Component = resolution.component;
			return renderTemplate`${renderComponent($$result, "Component", Component, { ...props })}`;
		}
		if (resolution.kind === "diagnostic") return renderTemplate`${maybeRenderHead($$result)}<div role="alert"${addAttribute(block._type, "data-emdash-missing-block")}>No component was provided for block type “${block._type}”.</div>`;
		return null;
	})}`;
}, "/Users/mac/Documents/Projects/lifestyle/mkt/tudonofree/site/node_modules/emdash/src/components/Blocks.astro", void 0);
// node_modules/emdash/src/widgets/index.ts
/**
* Get a widget area by name, with all its widgets.
*/
async function getWidgetArea(name) {
	return requestCached(`widget-area:${name}`, async () => {
		const prefetched = peekRequestCache("widget-areas");
		if (prefetched) try {
			return (await prefetched).find((area) => area.name === name) ?? null;
		} catch {}
		return cachedQuery({
			namespace: CacheNamespace.WIDGETS,
			key: `area:${name}`,
			load: async () => {
				return groupAreaRows(await selectAreasWithWidgets(await getDb()).where("a.name", "=", name).orderBy("w.sort_order", "asc").execute())[0] ?? null;
			}
		});
	});
}
/**
* Areas left-joined with their widgets, so areas and widgets load in one
* round trip. An area with no widgets yields one row with null widget columns.
*/
function selectAreasWithWidgets(db) {
	return db.selectFrom("_emdash_widget_areas as a").leftJoin("_emdash_widgets as w", "w.area_id", "a.id").select([
		"a.id as a_id",
		"a.name as a_name",
		"a.label as a_label",
		"a.description as a_description",
		"w.id as w_id",
		"w.type as w_type",
		"w.title as w_title",
		"w.content as w_content",
		"w.menu_name as w_menu_name",
		"w.component_id as w_component_id",
		"w.component_props as w_component_props",
		"w.area_id as w_area_id",
		"w.sort_order as w_sort_order",
		"w.created_at as w_created_at"
	]);
}
/** Group joined rows into areas, keeping row order for areas and widgets. */
function groupAreaRows(rows) {
	const areas = /* @__PURE__ */ new Map();
	for (const row of rows) {
		let area = areas.get(row.a_id);
		if (!area) {
			area = {
				id: row.a_id,
				name: row.a_name,
				label: row.a_label,
				description: row.a_description ?? void 0,
				widgets: []
			};
			areas.set(row.a_id, area);
		}
		if (row.w_id === null) continue;
		const widgetRow = {
			id: row.w_id,
			type: row.w_type,
			title: row.w_title,
			content: row.w_content,
			menu_name: row.w_menu_name,
			component_id: row.w_component_id,
			component_props: row.w_component_props,
			area_id: row.w_area_id,
			sort_order: row.w_sort_order,
			created_at: row.w_created_at
		};
		area.widgets.push(rowToWidget(widgetRow));
	}
	return [...areas.values()];
}
/**
* Get a widget area by name with a Workers edge-cache hint.
*
* Use the returned `cacheHint` with `Astro.cache.set()` so pages that render
* this widget area can be purged automatically when its widgets change.
*/
async function getWidgetAreaWithCacheHint(name) {
	return {
		data: await getWidgetArea(name),
		cacheHint: { tags: [widgetAreaTag(name)] }
	};
}
/**
* Convert a widget row to the API type
*/
function rowToWidget(row) {
	const widget = {
		id: row.id,
		type: row.type,
		title: row.title ?? void 0
	};
	if (row.type === "content" && row.content) try {
		widget.content = JSON.parse(row.content);
	} catch {}
	if (row.type === "menu" && row.menu_name) widget.menuName = row.menu_name;
	if (row.type === "component" && row.component_id) {
		widget.componentId = row.component_id;
		if (row.component_props) try {
			widget.componentProps = JSON.parse(row.component_props);
		} catch {}
	}
	return widget;
}
// node_modules/emdash/src/api/public-url.ts
/**
* Public URL helpers for reverse-proxy deployments.
*
* Behind a TLS-terminating proxy the internal request URL
* (`http://localhost:4321`) differs from the browser-facing origin
* (`https://mysite.example.com`). These pure helpers resolve the
* correct public origin from config, falling back to the request URL.
*
* Workers-safe: no Node.js imports.
*/
var TRAILING_SLASH_RE$2 = /\/$/;
/**
* Resolve siteUrl from runtime environment variables.
*
* Uses process.env (not import.meta.env) because Vite statically replaces
* import.meta.env at build time, baking out any env vars not present during
* the build. Container deployments set env vars at runtime, so we must read
* process.env which Vite leaves untouched.
*
* On Cloudflare Workers process.env is empty by default, so the fallback
* chain continues to url.origin — unless the Worker enables the
* `nodejs_compat_populate_process_env` compatibility flag, in which case
* `vars`/secrets (e.g. EMDASH_SITE_URL) are readable here too.
*
* Caches after first call.
*/
var _envSiteUrl = null;
function getEnvSiteUrl() {
	if (_envSiteUrl !== null) return _envSiteUrl || void 0;
	try {
		const value = typeof process !== "undefined" && process.env?.EMDASH_SITE_URL || typeof process !== "undefined" && process.env?.SITE_URL || "";
		if (value) {
			const parsed = new URL(value);
			if (parsed.protocol !== "http:" && parsed.protocol !== "https:") {
				_envSiteUrl = "";
				return;
			}
			_envSiteUrl = parsed.origin;
		} else _envSiteUrl = "";
	} catch {
		_envSiteUrl = "";
	}
	return _envSiteUrl || void 0;
}
/**
* Return the operator-configured public origin, if any.
*
* The first two steps of {@link getPublicOrigin}'s resolution —
* `config.siteUrl`, then the `EMDASH_SITE_URL`/`SITE_URL` env vars — without
* the request-URL fallback. For callers that have a more trustworthy fallback
* than the request (e.g. the stored setup origin used for outbound emails).
*/
function getConfiguredOrigin(config) {
	return config?.siteUrl || getEnvSiteUrl() || void 0;
}
/** Astro's base without its trailing slash: `""` at the root, `"/blog"` under a base. */
function getBasePath() {
	return (Object.assign({
		"ASSETS_PREFIX": void 0,
		"BASE_URL": "/",
		"DEV": false,
		"MODE": "production",
		"PROD": true,
		"SITE": "https://apps.tudonofree.com",
		"SSR": true
	}, { _: "/Users/mac/Documents/Projects/lifestyle/mkt/tudonofree/site/node_modules/.bin/astro" })?.BASE_URL ?? "/").replace(TRAILING_SLASH_RE$2, "");
}
/** Prefix a root-relative site path with Astro's base. */
function withBase(path) {
	return `${getBasePath()}${path}`;
}
/** Append Astro's base to an absolute site URL unless its pathname already ends with it. */
function withBasePath(siteUrl, base) {
	const trimmed = siteUrl.replace(TRAILING_SLASH_RE$2, "");
	const basePath = base.replace(TRAILING_SLASH_RE$2, "");
	if (!basePath) return trimmed;
	return new URL(trimmed).pathname.replace(TRAILING_SLASH_RE$2, "").endsWith(basePath) ? trimmed : `${trimmed}${basePath}`;
}
// node_modules/emdash/src/utils/url.ts
/**
* URL scheme validation utilities
*
* Prevents XSS via dangerous URL schemes (javascript:, data:, vbscript:, etc.)
* by allowlisting known-safe schemes before rendering into href attributes.
*/
/**
* Matches URLs that are safe to render in href attributes.
*
* Allowed:
* - http:// and https://
* - mailto: and tel:
* - Relative paths (starting with /)
* - Fragment links (starting with #)
* - Protocol-relative URLs are NOT allowed (starting with //) as they can
*   redirect to attacker-controlled hosts.
*/
var SAFE_ABSOLUTE_URL_RE = /^(https?:|mailto:|tel:)/i;
var SITE_RELATIVE_HREF_RE = /^(\/(?![/\\])|#)/;
var URL_SCHEME_RE = /^([a-z][a-z0-9+.-]*):/i;
var URL_BASE = new URL("https://emdash.invalid/");
function containsHrefControl(value) {
	for (const character of value) {
		const codePoint = character.codePointAt(0);
		if (codePoint !== void 0 && (codePoint <= 31 || codePoint === 127)) return true;
	}
	return false;
}
function resolvesOnSite(value) {
	try {
		return new URL(value, URL_BASE).origin === URL_BASE.origin;
	} catch {
		return false;
	}
}
/**
* Returns the URL unchanged if it uses a safe scheme, otherwise returns "#".
*
* Use this at the render layer as the primary defense against XSS via
* dangerous URL schemes like `javascript:`, `data:`, or `vbscript:`.
*
* @example
* ```ts
* sanitizeHref("https://example.com")        // "https://example.com"
* sanitizeHref("/about")                      // "/about"
* sanitizeHref("#section")                    // "#section"
* sanitizeHref("mailto:a@b.com")              // "mailto:a@b.com"
* sanitizeHref("javascript:alert(1)")         // "#"
* sanitizeHref("data:text/html,<script>")     // "#"
* sanitizeHref("")                            // "#"
* ```
*/
function sanitizeHref(url) {
	if (!url) return "#";
	return isSafeHref$1(url) ? url : "#";
}
/**
* Returns true if the URL uses a safe scheme for rendering in href attributes.
*/
function isSafeHref$1(url) {
	if (containsHrefControl(url)) return false;
	if (SAFE_ABSOLUTE_URL_RE.test(url)) return URL.canParse(url);
	return SITE_RELATIVE_HREF_RE.test(url) && resolvesOnSite(url);
}
var ALLOWED_URL_SCHEMES = /* @__PURE__ */ new Set([
	"http",
	"https",
	"mailto",
	"tel"
]);
/**
* Returns true if the value names a URL scheme other than http, https,
* mailto, or tel, as a browser would resolve it in an href.
*/
function hasUnsafeUrlScheme(value) {
	const stripped = value.replace(/[\t\n\r]/g, "").trimStart();
	const scheme = URL_SCHEME_RE.exec(stripped)?.[1];
	return scheme !== void 0 && !ALLOWED_URL_SCHEMES.has(scheme.toLowerCase());
}
/**
* Returns true when a repository write may keep the value. Repository callers
* preserve legacy scheme-less values, but reject anything a browser resolves
* off-site or to a script-capable scheme, and anything that does not read
* back as the string checked here: a value of another type, or text that
* looks like JSON, which reads parse into an array or object.
*/
function isSafeUrlFieldWriteValue(value) {
	if (typeof value !== "string") return false;
	if (containsHrefControl(value) || hasUnsafeUrlScheme(value)) return false;
	const candidate = value.trimStart();
	if (candidate.startsWith("[") || candidate.startsWith("{")) return false;
	const scheme = URL_SCHEME_RE.exec(candidate)?.[1];
	if (scheme !== void 0) return ALLOWED_URL_SCHEMES.has(scheme.toLowerCase());
	return resolvesOnSite(candidate);
}
var ALLOWED_MEDIA_URL_SCHEMES = /* @__PURE__ */ new Set(["http", "https"]);
/**
* Returns true if the value may be stored as a URL of an `image` or `file`
* value (`src`, `url`, `previewUrl`): an http or https URL, or a value without
* a scheme, such as a site-relative path or a legacy relative path.
*/
function isSafeMediaUrl(value) {
	if (containsHrefControl(value)) return false;
	const scheme = URL_SCHEME_RE.exec(value.trimStart())?.[1];
	return scheme === void 0 || ALLOWED_MEDIA_URL_SCHEMES.has(scheme.toLowerCase());
}
// node_modules/emdash/src/menus/index.ts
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
	const key = `menu-collection-patterns:${[...collectionSlugs].toSorted().join(",")}`;
	return requestCached(key, async () => {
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
// node_modules/emdash/src/media/provider-loader.ts
var virtualMediaProviders;
var mediaProviderInstances = /* @__PURE__ */ new Map();
/**
* Load media providers from virtual module
*/
async function loadMediaProviders() {
	if (virtualMediaProviders === void 0) virtualMediaProviders = (await import("./media-providers_B7JkWUDJ.mjs")).mediaProviders || [];
}
/**
* Get a media provider by ID.
*
* Used by EmDashMedia component for frontend rendering.
* Providers are lazy-loaded from virtual module and cached.
*
* @example
* ```ts
* const provider = await getMediaProvider("cloudflare-images");
* if (provider) {
*   const embed = provider.getEmbed(mediaValue, { width: 800 });
* }
* ```
*/
async function getMediaProvider(providerId) {
	const cached = mediaProviderInstances.get(providerId);
	if (cached) return cached;
	await loadMediaProviders();
	const entry = virtualMediaProviders?.find((p) => p.id === providerId);
	if (!entry) return;
	const provider = entry.createProvider({});
	mediaProviderInstances.set(providerId, provider);
	return provider;
}
// node_modules/emdash/src/media/image-endpoint.ts
/** Storage keys safe to serve: the flat `{ulid}{ext}` shape, no slashes/traversal. */
var SAFE_STORAGE_KEY = /^[A-Za-z0-9._-]+$/;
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
// node_modules/emdash/src/media/responsive.ts
/**
* Responsive image helpers shared by the public Image components.
*
* These build a `srcset` for locally-stored / R2-stored media by delegating to
* Astro's configured image service (`astro:assets`). On Cloudflare that is the
* Images binding; on Node it is sharp; if neither is available it is a no-op
* passthrough. The calling `.astro` component passes Astro's `getImage` in so
* this module stays free of the `astro:assets` virtual import (which only
* resolves inside an Astro project, not in this precompiled package).
*/
/** Standard responsive breakpoints. Matches CDN-provider srcset generation. */
var RESPONSIVE_BREAKPOINTS = [
	640,
	750,
	828,
	960,
	1080,
	1280,
	1600,
	1920
];
/** Matches absolute http(s) URLs — the only shape Astro's image services optimize. */
var ABSOLUTE_HTTP_URL = /^https?:\/\//i;
/**
* Pick the srcset widths to generate for an image rendered at `maxWidth`.
* Includes breakpoints up to 2x (retina) plus the rendered width itself, so the
* browser always has an exact-fit candidate. A known `originalWidth` below 2x
* lowers that limit, so the source is never upscaled for a high-density
* candidate. The limit itself is a candidate up to the largest breakpoint, so
* images narrower than the first breakpoint still get one.
*/
function responsiveWidths(maxWidth, originalWidth) {
	const width = Math.round(maxWidth);
	if (!(width >= 1)) return [];
	const original = Math.round(originalWidth ?? 0);
	const cap = original >= 1 && original < width * 2 ? original : width * 2;
	const widths = new Set(RESPONSIVE_BREAKPOINTS.filter((w) => w <= cap));
	widths.add(width);
	if (cap <= Math.max(...RESPONSIVE_BREAKPOINTS)) widths.add(cap);
	return [...widths].toSorted((a, b) => a - b);
}
/** Build the `sizes` attribute for an image with a known display width. */
function responsiveSizes(width) {
	return width ? `(min-width: ${width}px) ${width}px, 100vw` : "100vw";
}
/** The gallery block's column count: its positive integer `columns`, or the default. */
function galleryColumns(columns) {
	return typeof columns === "number" && Number.isInteger(columns) && columns > 0 ? columns : 3;
}
/**
* Build the `sizes` attribute for one cell of a Portable Text gallery.
*
* Mirrors the gallery's CSS: `columns` equal cells with a `1rem` gap, and two
* columns at `640px` and below. Each cell is estimated against the viewport, so
* a gallery inside a narrower content column still gets a larger slot than it
* renders at; pass `sizes` to `Gallery` when the container width is known.
*/
function gallerySizes(columns) {
	const count = galleryColumns(columns);
	return `(max-width: 640px) ${galleryCell(2)}, ${galleryCell(count)}`;
}
function galleryCell(columns) {
	return columns === 1 ? "100vw" : `calc((100vw - ${columns - 1}rem) / ${columns})`;
}
/**
* Make a same-origin media URL absolute so Astro's image service can optimize it.
*
* Astro only optimizes absolute http(s) URLs; a same-origin proxy path like
* `/_emdash/api/media/file/x.jpg` is otherwise treated as an unoptimizable
* public asset. Resolving it against the site's public origin (and authorizing
* that origin via `image.remotePatterns`) lets the service transform it.
*
* Only **same-origin** root-relative paths are resolved. Protocol-relative
* URLs (`//evil.com/x`) and backslash tricks (`/\evil.com`) also start with `/`
* but resolve to a different origin -- a classic SSRF vector once a
* remotePattern authorizes the media path -- so anything that escapes the
* origin is returned unchanged (and then skipped by `buildResponsiveImage`,
* which only accepts absolute http(s) URLs). Already-absolute URLs (CDN/public
* bucket) and non-path values (`data:`, `blob:`) are returned unchanged too.
*/
function toAbsoluteMediaUrl(src, origin) {
	if (!src || !origin || !src.startsWith("/")) return src;
	try {
		const resolved = new URL(src, origin);
		if (resolved.origin !== new URL(origin).origin) return src;
		return resolved.href;
	} catch {
		return src;
	}
}
/**
* The origin EmDash media URLs are optimized on: the configured public URL, or
* the request's origin when the page is rendered on demand.
*
* Anonymous requests get `locals.emdash` without `config`, so the build-time
* configuration is the fallback for `siteUrl`.
*/
function mediaOrigin(astro) {
	const configured = getConfiguredOrigin(astro.locals.emdash?.config ?? config_default ?? void 0);
	if (configured) try {
		return new URL(configured).origin;
	} catch {
		return;
	}
	return astro.isPrerendered ? void 0 : astro.url.origin;
}
/**
* The absolute URL to hand to Astro's image service for `src`, or `null` when
* the image must render unoptimized.
*
* EmDash media URLs are only optimized on `origin`: the image endpoint reads
* them from this site's storage, so another site's media URL would resolve to
* the wrong file. Without an `origin` (a prerendered page on a site without a
* configured public URL), the build has no server to load them from.
*/
function optimizableMediaUrl(src, origin) {
	const absolute = toAbsoluteMediaUrl(src, origin);
	if (!ABSOLUTE_HTTP_URL.test(absolute)) return null;
	let url;
	try {
		url = new URL(absolute);
	} catch {
		return null;
	}
	if (!url.pathname.startsWith("/_emdash/api/media/file/")) return absolute;
	if (!origin || url.origin !== new URL(origin).origin) return null;
	return matchInternalMediaKey(absolute) ? absolute : null;
}
/** MIME type for a transform output format, for `<source type>`. */
function formatContentType(format) {
	return `image/${format === "jpg" ? "jpeg" : format}`;
}
/** Return whether the image service rewrites the URL for this transform. */
async function canOptimizeImage(getImage, opts) {
	if (!ABSOLUTE_HTTP_URL.test(opts.src)) return false;
	try {
		const result = await getImage(opts);
		return Boolean(result.src && result.src !== opts.src);
	} catch {
		return false;
	}
}
/**
* Generate a responsive `src`/`srcset`/`sizes` for a media URL via Astro's
* configured image service.
*
* Astro's image services (sharp, Cloudflare `/cdn-cgi/image`, and the default
* Cloudflare `cloudflare-binding` service) only optimize **absolute** URLs whose
* host is authorized via `image.domains` / `image.remotePatterns`. Anything else
* is passed through unchanged, which would yield a useless srcset (the same URL
* at every width descriptor). We therefore only attempt optimization for
* absolute http(s) URLs and verify the service actually rewrote the URL.
*
* Returns `null` so callers fall back to a plain `<img>` when:
*  - dimensions are unknown (avoids an inferSize fetch on every render),
*  - the URL is relative (a same-origin proxy/public asset Astro won't optimize),
*  - the host isn't authorized (the service passed the URL through unchanged),
*  - no image service is configured / `getImage` throws.
*/
async function buildResponsiveImage(getImage, opts) {
	const { src, width, height, originalWidth, format, quality } = opts;
	if (!src || !width || !height) return null;
	if (!ABSOLUTE_HTTP_URL.test(src)) return null;
	try {
		const sizes = responsiveSizes(width);
		const result = await getImage({
			src,
			width,
			height,
			widths: responsiveWidths(width, originalWidth),
			sizes,
			format,
			...quality !== void 0 ? { quality } : {}
		});
		if (!result.src || result.src === src) return null;
		return {
			src: result.src,
			srcset: result.srcSet?.attribute || void 0,
			sizes
		};
	} catch {
		return null;
	}
}
// node_modules/emdash/src/utils/css-value.ts
/**
* Validation for stored values that a component writes into an inline `style`
* attribute. Content fields are not constrained when they are saved, so a
* value is only usable as CSS once it matches one of these shapes; anything
* else could set properties beyond the one it is written for.
*/
var NUMBER = String.raw`[+-]?(?:\d+(?:\.\d+)?|\.\d+)(?:e[+-]?\d+)?`;
var HEX_COLOR_PATTERN = /^#(?:[0-9a-f]{3,4}|[0-9a-f]{6}|[0-9a-f]{8})$/i;
var KEYWORD_PATTERN = /^[a-z][a-z0-9]*(?:-[a-z0-9]+)*$/i;
var COLOR_FUNCTION_PATTERN = /^(?:rgba?|hsla?|hwb|lab|lch|oklab|oklch|color)\((?:[a-z0-9 .,%/+-]|var\(--[a-z0-9_-]+\))+\)$/i;
var MATH_FUNCTION_PATTERN = /^(?:calc|min|max|clamp)\([a-z0-9 .,%*/+-]+\)$/i;
var LENGTH_PATTERN = new RegExp(String.raw`^(?:0|${NUMBER}(?:[a-z]{1,5}|%))$`, "i");
var NUMBER_PATTERN = new RegExp(`^${NUMBER}$`, "i");
var PERCENTAGE_PATTERN = new RegExp(`^${NUMBER}%$`, "i");
var CUSTOM_PROPERTY_PATTERN = /^var\(\s*--[a-z0-9_-]+\s*(?:,\s*(.+?)\s*)?\)$/i;
/** Accepts `var(--name)`, or `var(--name, fallback)` when the fallback itself passes `check`. */
function isCustomProperty(value, check) {
	const match = CUSTOM_PROPERTY_PATTERN.exec(value);
	if (!match) return false;
	const fallback = match[1];
	return fallback === void 0 || check(fallback);
}
function isColor(value) {
	return HEX_COLOR_PATTERN.test(value) || KEYWORD_PATTERN.test(value) || COLOR_FUNCTION_PATTERN.test(value) || isCustomProperty(value, isColor);
}
function isLength(value) {
	return LENGTH_PATTERN.test(value) || KEYWORD_PATTERN.test(value) || MATH_FUNCTION_PATTERN.test(value) || isCustomProperty(value, isLength);
}
/**
* Returns the value when it is a single CSS color (hex, a keyword such as
* `rebeccapurple` or `transparent`, a color function, or a `var()` reference),
* otherwise `undefined`.
*/
function cssColor(value) {
	return typeof value === "string" && isColor(value) ? value : void 0;
}
/**
* Returns the value when it is a single CSS size: a length or percentage such
* as `300px` or `33.33%`, a keyword such as `auto`, a `calc()`, `min()`,
* `max()` or `clamp()` of numbers and units, or a `var()` reference. Otherwise
* `undefined`.
*/
function cssLength(value) {
	return typeof value === "string" && isLength(value) ? value : void 0;
}
/**
* Returns an opacity between 0 and 1 from a number, a numeric string or a
* percentage string, clamped as CSS would clamp it, otherwise `undefined`.
*/
function cssOpacity(value) {
	let number = NaN;
	if (typeof value === "number") number = value;
	else if (typeof value === "string") {
		const trimmed = value.trim();
		if (NUMBER_PATTERN.test(trimmed)) number = Number(trimmed);
		else if (PERCENTAGE_PATTERN.test(trimmed)) number = Number(trimmed.slice(0, -1)) / 100;
	}
	return Number.isFinite(number) ? Math.min(1, Math.max(0, number)) : void 0;
}
// node_modules/emdash/src/components/EmDashImage.astro
createAstro("https://apps.tudonofree.com");
var $$EmDashImage = createComponent(async ($$result, $$props, $$slots) => {
	const Astro = $$result.createAstro($$props, $$slots);
	Astro.self = $$EmDashImage;
	const { image, darkVariant, alt, width, height, quality, priority, placeholder = true, formats, fallbackFormat, class: className, id, ...attrs } = Astro.props;
	function normalizeImage(img) {
		if (!img) return null;
		if (typeof img === "string") return {
			id: "",
			src: img
		};
		return normalizeLegacyExternalMediaValue(img);
	}
	function buildLocalImageUrl(img) {
		return buildRenderMediaUrl(Astro.locals.emdash?.getPublicMediaUrl, {
			storageKey: img.meta?.storageKey,
			id: img.id
		});
	}
	function generateSrcset(getSrc, maxWidth, aspectRatio, originalWidth) {
		return responsiveWidths(maxWidth, originalWidth).map((w) => {
			return `${getSrc({
				width: w,
				height: aspectRatio ? Math.round(w / aspectRatio) : void 0,
				quality
			})} ${w}w`;
		}).join(", ");
	}
	const imgFormat = formats?.length ? fallbackFormat ?? formats.at(-1) : void 0;
	const sourceFormats = formats?.length ? fallbackFormat ? formats : formats.slice(0, -1) : [];
	const outputFormats = [.../* @__PURE__ */ new Set([imgFormat, ...sourceFormats])];
	async function resolveImage(img) {
		const finalWidth = width ?? img.width;
		const finalHeight = height ?? img.height;
		const aspectRatio = finalWidth && finalHeight ? finalWidth / finalHeight : void 0;
		let src = "";
		let srcset;
		let sizes;
		let astroImageSrc = "";
		const sources = [];
		const providerId = img.provider ?? "local";
		if (providerId === "local" || img.src) {
			src = img.src || buildLocalImageUrl(img);
			const origin = mediaOrigin(Astro);
			const absoluteSrc = optimizableMediaUrl(src, origin);
			if (absoluteSrc && finalWidth && finalHeight && origin && absoluteSrc.startsWith(`${origin}/`)) {
				if ((await Promise.all(outputFormats.map((format) => canOptimizeImage(getImage, {
					src: absoluteSrc,
					width: finalWidth,
					height: finalHeight,
					...format !== void 0 ? { format } : {},
					...quality !== void 0 ? { quality } : {}
				})))).every(Boolean)) astroImageSrc = absoluteSrc;
			} else if (absoluteSrc) {
				const optimized = await buildResponsiveImage(getImage, {
					src: absoluteSrc,
					width: finalWidth,
					height: finalHeight,
					originalWidth: img.width,
					format: imgFormat,
					quality
				});
				if (optimized) {
					src = optimized.src;
					srcset = optimized.srcset;
					sizes = optimized.sizes;
					const alternates = await Promise.all(sourceFormats.map((sourceFormat) => sourceFormat === imgFormat ? Promise.resolve({
						sourceFormat,
						alternate: optimized
					}) : buildResponsiveImage(getImage, {
						src: absoluteSrc,
						width: finalWidth,
						height: finalHeight,
						originalWidth: img.width,
						format: sourceFormat,
						quality
					}).then((alternate) => ({
						sourceFormat,
						alternate
					}))));
					for (const { sourceFormat, alternate } of alternates) {
						if (!alternate) continue;
						sources.push({
							type: formatContentType(sourceFormat),
							srcset: alternate.srcset || alternate.src,
							sizes: alternate.srcset ? attrs.sizes ?? alternate.sizes : void 0
						});
					}
				}
			}
		} else {
			try {
				const provider = await getMediaProvider(providerId);
				if (provider) {
					const result = provider.getEmbed(img, {
						width: finalWidth,
						height: finalHeight,
						quality
					});
					const embed = result instanceof Promise ? await result : result;
					if (embed.type === "image") {
						src = embed.src;
						if (embed.getSrc) {
							const maxWidth = finalWidth || 1200;
							srcset = generateSrcset(embed.getSrc, maxWidth, aspectRatio, img.width);
							sizes = finalWidth ? `(min-width: ${finalWidth}px) ${finalWidth}px, 100vw` : "100vw";
						}
					}
				} else console.warn(`[EmDashImage] Provider not found: ${providerId}`);
			} catch (error) {
				console.error(`[EmDashImage] Failed to get embed for image ${img.id}:`, error);
			}
			if (!src) src = buildLocalImageUrl(img);
		}
		const blurhash = img.blurhash ?? img.meta?.blurhash;
		const dominantColor = cssColor(img.dominantColor) ?? cssColor(img.meta?.dominantColor);
		let placeholderStyle = "";
		if (placeholder && blurhash) {
			const { blurhashToImageCssString } = await import("./dist_DVoqMU4r.mjs");
			placeholderStyle = blurhashToImageCssString(blurhash);
		} else if (placeholder && dominantColor) placeholderStyle = `background-color: ${dominantColor};`;
		const objectPosition = focalPointToObjectPosition(img.focalX, img.focalY);
		const generatedStyle = [placeholderStyle && !placeholderStyle.endsWith(";") ? `${placeholderStyle};` : placeholderStyle, objectPosition ? `object-position: ${objectPosition};` : ""].filter(Boolean).join(" ");
		return {
			src,
			srcset,
			sizes,
			astroImageSrc,
			width: finalWidth,
			height: finalHeight,
			generatedStyle,
			sources
		};
	}
	const img = normalizeImage(image);
	const darkSource = darkVariant ?? (typeof image === "object" ? image?.darkVariant : void 0);
	const dark = img ? normalizeImage(darkSource) : null;
	const finalAlt = alt ?? img?.alt ?? "";
	const resolved = img ? await resolveImage(img) : null;
	const resolvedDark = dark ? await resolveImage(dark) : null;
	function imgProps(r, variantClass, elementId) {
		return {
			id: elementId,
			src: r.src,
			srcset: r.srcset,
			sizes: r.sizes,
			width: r.width,
			height: r.height,
			alt: finalAlt,
			loading: priority ? "eager" : "lazy",
			fetchpriority: priority ? "high" : void 0,
			decoding: "async",
			style: r.generatedStyle || void 0,
			class: [
				"emdash-image-media",
				variantClass,
				className
			].filter(Boolean).join(" "),
			...attrs
		};
	}
	const lightClass = resolvedDark ? "emdash-image--light" : void 0;
	const darkId = id ? `${id}--dark` : void 0;
	const astroClass = (variantClass) => [variantClass, className].filter(Boolean).join(" ") || void 0;
	return renderTemplate`${resolved && resolved.astroImageSrc ? sourceFormats.length ? renderTemplate`${renderComponent($$result, "AstroPicture", $$ResponsivePicture, {
		"id": id,
		"src": resolved.astroImageSrc,
		"alt": finalAlt,
		"width": resolved.width,
		"height": resolved.height,
		"sizes": responsiveSizes(resolved.width),
		"quality": quality,
		"priority": priority,
		"layout": "constrained",
		"formats": sourceFormats,
		"fallbackFormat": imgFormat,
		"pictureAttributes": { class: lightClass },
		"loading": priority ? "eager" : "lazy",
		"decoding": "async",
		"class": astroClass(lightClass),
		"style": resolved.generatedStyle || void 0,
		...attrs,
		"data-astro-cid-6depetnu": true
	})}` : renderTemplate`${renderComponent($$result, "AstroImage", $$ResponsiveImage, {
		"id": id,
		"src": resolved.astroImageSrc,
		"alt": finalAlt,
		"width": resolved.width,
		"height": resolved.height,
		"quality": quality,
		"priority": priority,
		"layout": "constrained",
		"format": imgFormat,
		"loading": priority ? "eager" : "lazy",
		"decoding": "async",
		"class": astroClass(lightClass),
		"style": resolved.generatedStyle || void 0,
		...attrs,
		"data-astro-cid-6depetnu": true
	})}` : resolved && resolved.src ? resolved.sources.length ? renderTemplate`${maybeRenderHead($$result)}<picture${addAttribute(lightClass, "class")} data-astro-cid-6depetnu>${resolved.sources.map((source) => renderTemplate`<source${addAttribute(source.type, "type")}${addAttribute(source.srcset, "srcset")}${addAttribute(source.sizes, "sizes")} data-astro-cid-6depetnu>`)}<img${spreadAttributes(imgProps(resolved, lightClass, id))} data-astro-cid-6depetnu></picture>` : renderTemplate`<img${spreadAttributes(imgProps(resolved, lightClass, id))} data-astro-cid-6depetnu>` : null}${resolvedDark && resolvedDark.astroImageSrc ? sourceFormats.length ? renderTemplate`${renderComponent($$result, "AstroPicture", $$ResponsivePicture, {
		"id": darkId,
		"src": resolvedDark.astroImageSrc,
		"alt": finalAlt,
		"width": resolvedDark.width,
		"height": resolvedDark.height,
		"sizes": responsiveSizes(resolvedDark.width),
		"quality": quality,
		"priority": priority,
		"layout": "constrained",
		"formats": sourceFormats,
		"fallbackFormat": imgFormat,
		"pictureAttributes": { class: "emdash-image--dark" },
		"loading": priority ? "eager" : "lazy",
		"decoding": "async",
		"class": astroClass("emdash-image--dark"),
		"style": resolvedDark.generatedStyle || void 0,
		...attrs,
		"data-astro-cid-6depetnu": true
	})}` : renderTemplate`${renderComponent($$result, "AstroImage", $$ResponsiveImage, {
		"id": darkId,
		"src": resolvedDark.astroImageSrc,
		"alt": finalAlt,
		"width": resolvedDark.width,
		"height": resolvedDark.height,
		"quality": quality,
		"priority": priority,
		"layout": "constrained",
		"format": imgFormat,
		"loading": priority ? "eager" : "lazy",
		"decoding": "async",
		"class": astroClass("emdash-image--dark"),
		"style": resolvedDark.generatedStyle || void 0,
		...attrs,
		"data-astro-cid-6depetnu": true
	})}` : resolvedDark && resolvedDark.src ? resolvedDark.sources.length ? renderTemplate`<picture class="emdash-image--dark" data-astro-cid-6depetnu>${resolvedDark.sources.map((source) => renderTemplate`<source${addAttribute(source.type, "type")}${addAttribute(source.srcset, "srcset")}${addAttribute(source.sizes, "sizes")} data-astro-cid-6depetnu>`)}<img${spreadAttributes(imgProps(resolvedDark, "emdash-image--dark", darkId))} data-astro-cid-6depetnu></picture>` : renderTemplate`<img${spreadAttributes(imgProps(resolvedDark, "emdash-image--dark", darkId))} data-astro-cid-6depetnu>` : null}`;
}, "/Users/mac/Documents/Projects/lifestyle/mkt/tudonofree/site/node_modules/emdash/src/components/EmDashImage.astro", void 0);
// node_modules/emdash/src/components/live-search-routing.ts
function replaceRouteToken(template, token, value) {
	return template.split(token).join(value);
}
function buildLiveSearchResultUrl(result, routeMap = {}) {
	const path = result.slug ?? result.id;
	const template = routeMap[result.collection];
	if (!template) return result.url ?? `/${result.collection}/${path}`;
	return [
		[":collection", result.collection],
		[":id", result.id],
		[":slug", result.slug ?? result.id],
		[":path", path]
	].reduce((url, [token, value]) => replaceRouteToken(url, token, value), template);
}
// node_modules/emdash/src/widgets/recent-posts.ts
var FALLBACK_LOCALE = "en";
var FALLBACK_TIMEZONE = "UTC";
/**
* Convert a post's `publishedAt` value into a valid Date, or null.
*/
function toPublishedDate$1(value) {
	if (value instanceof Date) return Number.isNaN(value.getTime()) ? null : value;
	if (typeof value === "string" || typeof value === "number") {
		const date = new Date(value);
		return Number.isNaN(date.getTime()) ? null : date;
	}
	return null;
}
function isSupportedLocale(locale) {
	try {
		return Intl.DateTimeFormat.supportedLocalesOf(locale).length > 0;
	} catch {
		return false;
	}
}
function isSupportedTimeZone(timeZone) {
	try {
		Intl.DateTimeFormat(FALLBACK_LOCALE, { timeZone });
		return true;
	} catch {
		return false;
	}
}
/**
* Create the long-date formatter for the widget's publication dates.
*
* An unsupported locale falls back to English and an unrecognized timezone
* to UTC. `Intl.DateTimeFormat` throws a `RangeError` for either.
*/
function createPublishedDateFormatter(options = {}) {
	const { locale, timezone } = options;
	return new Intl.DateTimeFormat(locale && isSupportedLocale(locale) ? locale : FALLBACK_LOCALE, {
		dateStyle: "long",
		timeZone: timezone && isSupportedTimeZone(timezone) ? timezone : FALLBACK_TIMEZONE
	});
}
/**
* Whether a featured-image value is something `EmDashImage` can render: a
* media value or an image URL.
*/
function isThumbnailImage(value) {
	if (typeof value === "string") return value !== "";
	return typeof value === "object" && value !== null && "id" in value && typeof value.id === "string";
}
/**
* Put a root-relative URL under a locale's path prefix, such as `/en`,
* unless it is already there. A URL under the site's base path, such as
* `/docs`, gets the prefix after the base. Other URLs are returned unchanged.
*/
function withLocalePrefix(url, prefix, base = "") {
	if (!prefix || !url.startsWith("/") || url.startsWith("//")) return url;
	const root = base && (url === base || url.startsWith(`${base}/`)) ? base : "";
	const path = url.slice(root.length);
	if (path === prefix || path.startsWith(`${prefix}/`)) return url;
	return `${root}${prefix}${path}`;
}
// node_modules/emdash/src/components/widgets/RecentPosts.astro
createAstro("https://apps.tudonofree.com");
var $$RecentPosts = createComponent(async ($$result, $$props, $$slots) => {
	const Astro = $$result.createAstro($$props, $$slots);
	Astro.self = $$RecentPosts;
	const { count = 5, showThumbnails = false, showDate = true, urlTemplate } = Astro.props;
	const base = "/".replace(/\/$/, "");
	const [{ entries: posts }, settings] = await Promise.all([getEmDashCollection("posts", {
		limit: count,
		orderBy: { published_at: "desc" },
		locale: Astro.currentLocale
	}), showDate ? getSiteSettings() : void 0]);
	const localePrefix = await localePathPrefix(Astro.currentLocale);
	const dateFormatter = createPublishedDateFormatter({
		locale: Astro.currentLocale ?? getI18nConfig()?.defaultLocale,
		timezone: settings?.timezone
	});
	function getTitle(data) {
		return typeof data.title === "string" ? data.title : void 0;
	}
	return renderTemplate`${maybeRenderHead($$result)}<ul class="widget-recent-posts">${posts.map((post) => {
		const title = getTitle(post.data);
		const publishedAt = toPublishedDate$1(post.data.publishedAt);
		const featuredImage = post.data.featured_image;
		const slug = typeof post.data.slug === "string" ? post.data.slug : post.id;
		const href = urlTemplate ? sanitizeHref(withLocalePrefix(buildLiveSearchResultUrl({
			collection: "posts",
			id: typeof post.data.id === "string" ? post.data.id : post.id,
			slug
		}, { posts: urlTemplate }), localePrefix, base)) : `${base}${localePrefix}/posts/${slug}`;
		return renderTemplate`<li>${showThumbnails && isThumbnailImage(featuredImage) && renderTemplate`${renderComponent($$result, "EmDashImage", $$EmDashImage, {
			"image": featuredImage,
			"alt": "",
			"width": 96,
			"height": 96,
			"class": "widget-recent-posts__thumbnail"
		})}`}<a${addAttribute(href, "href")} class="widget-recent-posts__link">${title}</a>${showDate && publishedAt && renderTemplate`<time${addAttribute(publishedAt.toISOString(), "datetime")} class="widget-recent-posts__date">${dateFormatter.format(publishedAt)}</time>`}</li>`;
	})}</ul>`;
}, "/Users/mac/Documents/Projects/lifestyle/mkt/tudonofree/site/node_modules/emdash/src/components/widgets/RecentPosts.astro", void 0);
// node_modules/emdash/src/components/widgets/Categories.astro
createAstro("https://apps.tudonofree.com");
var $$Categories = createComponent(async ($$result, $$props, $$slots) => {
	const Astro = $$result.createAstro($$props, $$slots);
	Astro.self = $$Categories;
	const { showCount = true, hierarchical = true } = Astro.props;
	const locale = Astro.currentLocale;
	const categories = await getTaxonomyTerms("category", {
		includeCounts: showCount,
		locale
	});
	const base = "/".replace(/\/$/, "");
	const localePrefix = await localePathPrefix(locale);
	return renderTemplate`${maybeRenderHead($$result)}<ul class="widget-categories">${categories.length > 0 ? categories.map((category) => renderTemplate`<li><a${addAttribute(`${base}${localePrefix}/category/${category.slug}`, "href")} class="widget-categories__link">${category.label}</a>${showCount && category.count !== void 0 && renderTemplate`<span class="widget-categories__count">(${category.count})</span>`}</li>`) : renderTemplate`<li class="widget-categories__empty">No categories yet</li>`}</ul>`;
}, "/Users/mac/Documents/Projects/lifestyle/mkt/tudonofree/site/node_modules/emdash/src/components/widgets/Categories.astro", void 0);
// node_modules/emdash/src/components/widgets/Tags.astro
createAstro("https://apps.tudonofree.com");
var $$Tags = createComponent(async ($$result, $$props, $$slots) => {
	const Astro = $$result.createAstro($$props, $$slots);
	Astro.self = $$Tags;
	const { showCount = false, limit = 20 } = Astro.props;
	const locale = Astro.currentLocale;
	const tags = (await getTaxonomyTerms("tag", {
		includeCounts: showCount,
		locale
	})).slice(0, limit);
	const base = "/".replace(/\/$/, "");
	const localePrefix = await localePathPrefix(locale);
	return renderTemplate`${maybeRenderHead($$result)}<div class="widget-tags">${tags.length > 0 ? renderTemplate`<ul class="widget-tags__cloud">${tags.map((tag) => renderTemplate`<li><a${addAttribute(`${base}${localePrefix}/tag/${tag.slug}`, "href")} class="widget-tags__link">${tag.label}</a>${showCount && tag.count !== void 0 && renderTemplate`<span class="widget-tags__count">(${tag.count})</span>`}</li>`)}</ul>` : renderTemplate`<p class="widget-tags__empty">No tags yet</p>`}</div>`;
}, "/Users/mac/Documents/Projects/lifestyle/mkt/tudonofree/site/node_modules/emdash/src/components/widgets/Tags.astro", void 0);
// node_modules/emdash/src/components/widgets/Search.astro
createAstro("https://apps.tudonofree.com");
var $$Search = createComponent(($$result, $$props, $$slots) => {
	const Astro = $$result.createAstro($$props, $$slots);
	Astro.self = $$Search;
	const { placeholder = "Search..." } = Astro.props;
	const base = "/".replace(/\/$/, "");
	return renderTemplate`${maybeRenderHead($$result)}<form method="get"${addAttribute(`${base}/search`, "action")} class="widget-search"><input type="search" name="q"${addAttribute(placeholder, "placeholder")} aria-label="Search" class="widget-search__input"><button type="submit" class="widget-search__button">Search</button></form>`;
}, "/Users/mac/Documents/Projects/lifestyle/mkt/tudonofree/site/node_modules/emdash/src/components/widgets/Search.astro", void 0);
// node_modules/emdash/src/widgets/archives.ts
function toPublishedDate(value) {
	if (value instanceof Date) return Number.isNaN(value.getTime()) ? null : value;
	if (typeof value === "string" || typeof value === "number") {
		const date = new Date(value);
		return Number.isNaN(date.getTime()) ? null : date;
	}
	return null;
}
/**
* Group collection entries by published date for the Archives widget.
*
* Accepts `Date` objects, ISO strings, and numeric timestamps; `getEmDashCollection()`
* returns `publishedAt` as a `Date`.
*/
function groupEntriesByPublishedAt(entries, options = {}) {
	const type = options.type ?? "monthly";
	const limit = options.limit ?? 12;
	const archives = /* @__PURE__ */ new Map();
	for (const entry of entries) {
		const date = toPublishedDate(entry.data.publishedAt);
		if (!date) continue;
		let key;
		let url;
		if (type === "yearly") {
			const year = date.getFullYear();
			key = `${year}`;
			url = `/archives/${year}`;
		} else {
			const year = date.getFullYear();
			const month = date.getMonth() + 1;
			key = `${year}-${month.toString().padStart(2, "0")}`;
			url = `/archives/${year}/${month.toString().padStart(2, "0")}`;
		}
		const existing = archives.get(key);
		if (existing) existing.count++;
		else archives.set(key, {
			date,
			count: 1,
			url
		});
	}
	return [...archives.values()].slice(0, limit).map(({ date, count, url }) => ({
		label: type === "yearly" ? `${date.getFullYear()}` : date.toLocaleDateString("en-US", {
			year: "numeric",
			month: "long"
		}),
		count,
		url
	}));
}
// node_modules/emdash/src/components/widgets/Archives.astro
createAstro("https://apps.tudonofree.com");
var $$Archives = createComponent(async ($$result, $$props, $$slots) => {
	const Astro = $$result.createAstro($$props, $$slots);
	Astro.self = $$Archives;
	const { type = "monthly", limit = 12 } = Astro.props;
	const base = "/".replace(/\/$/, "");
	const locale = Astro.currentLocale;
	const { dates } = await getPublishedDates("posts", { locale });
	const localePrefix = await localePathPrefix(locale);
	const archiveList = groupEntriesByPublishedAt(dates.map((publishedAt) => ({ data: { publishedAt } })), {
		type,
		limit
	});
	return renderTemplate`${maybeRenderHead($$result)}<ul class="widget-archives">${archiveList.map((archive) => renderTemplate`<li><a${addAttribute(`${base}${localePrefix}${archive.url}`, "href")} class="widget-archives__link">${archive.label}</a><span class="widget-archives__count">(${archive.count})</span></li>`)}</ul>`;
}, "/Users/mac/Documents/Projects/lifestyle/mkt/tudonofree/site/node_modules/emdash/src/components/widgets/Archives.astro", void 0);
// node_modules/emdash/src/components/WidgetRenderer.astro
createAstro("https://apps.tudonofree.com");
var $$WidgetRenderer = createComponent(async ($$result, $$props, $$slots) => {
	const Astro = $$result.createAstro($$props, $$slots);
	Astro.self = $$WidgetRenderer;
	const { widget } = Astro.props;
	const componentMap = {
		"core:recent-posts": $$RecentPosts,
		"core:categories": $$Categories,
		"core:tags": $$Tags,
		"core:search": $$Search,
		"core:archives": $$Archives
	};
	let menuData = null;
	if (widget.type === "menu" && widget.menuName) menuData = await getMenu(widget.menuName);
	let WidgetComponent = null;
	if (widget.type === "component" && widget.componentId) WidgetComponent = componentMap[widget.componentId];
	return renderTemplate`${maybeRenderHead($$result)}<div class="widget"${addAttribute(widget.id, "data-widget-id")}${addAttribute(widget.type, "data-widget-type")}>${widget.title && renderTemplate`<h3 class="widget__title">${widget.title}</h3>`}<div class="widget__content">${widget.type === "content" && widget.content && renderTemplate`${renderComponent($$result, "PortableText", $$PortableText, { "value": widget.content })}`}${widget.type === "menu" && menuData && renderTemplate`<nav class="widget__menu"><ul>${menuData.items.map((item) => renderTemplate`<li><a${addAttribute(sanitizeHref(item.url), "href")}${addAttribute(item.titleAttr || void 0, "title")}>${item.label}</a></li>`)}</ul></nav>`}${widget.type === "component" && WidgetComponent && renderTemplate`${renderComponent($$result, "WidgetComponent", WidgetComponent, { ...widget.componentProps || {} })}`}</div></div>`;
}, "/Users/mac/Documents/Projects/lifestyle/mkt/tudonofree/site/node_modules/emdash/src/components/WidgetRenderer.astro", void 0);
// node_modules/emdash/src/components/WidgetArea.astro
createAstro("https://apps.tudonofree.com");
var $$WidgetArea = createComponent(async ($$result, $$props, $$slots) => {
	const Astro = $$result.createAstro($$props, $$slots);
	Astro.self = $$WidgetArea;
	const { name, class: className } = Astro.props;
	const { data: area, cacheHint } = await getWidgetAreaWithCacheHint(name);
	if (Astro.cache?.enabled) Astro.cache.set(cacheHint);
	return renderTemplate`${area && area.widgets.length > 0 && renderTemplate`${maybeRenderHead($$result)}<div${addAttribute(["widget-area", className], "class:list")}${addAttribute(name, "data-widget-area")}>${area.widgets.map((widget) => renderTemplate`${renderComponent($$result, "WidgetRenderer", $$WidgetRenderer, { "widget": widget })}`)}</div>`}`;
}, "/Users/mac/Documents/Projects/lifestyle/mkt/tudonofree/site/node_modules/emdash/src/components/WidgetArea.astro", void 0);
// node_modules/emdash/src/components/EmDashMedia.astro
createAstro("https://apps.tudonofree.com");
var $$EmDashMedia = createComponent(async ($$result, $$props, $$slots) => {
	const Astro = $$result.createAstro($$props, $$slots);
	Astro.self = $$EmDashMedia;
	const { value, alt, width, height, format, ...attrs } = Astro.props;
	function normalizeValue(val) {
		if (!val) return null;
		if (typeof val === "string") return {
			id: "",
			src: val,
			provider: "local"
		};
		return normalizeLegacyExternalMediaValue(val);
	}
	const media = normalizeValue(value);
	let embed = null;
	if (media) {
		const providerId = media.provider ?? "local";
		if (providerId === "local") {
			const src = buildRenderMediaUrl(Astro.locals.emdash?.getPublicMediaUrl, {
				storageKey: typeof media.meta?.storageKey === "string" ? media.meta.storageKey : void 0,
				url: media.src,
				id: media.id
			});
			if (src) {
				const mimeType = media.mimeType || "";
				if (mimeType.startsWith("video/")) embed = {
					type: "video",
					src,
					width: media.width,
					height: media.height,
					controls: true,
					preload: "metadata"
				};
				else if (mimeType.startsWith("audio/")) embed = {
					type: "audio",
					src,
					controls: true,
					preload: "metadata"
				};
				else embed = {
					type: "image",
					src,
					width: media.width,
					height: media.height,
					alt: media.alt
				};
			}
		} else {
			const provider = await getMediaProvider(providerId);
			if (provider) {
				const embedOptions = {
					width,
					height,
					format
				};
				try {
					const result = provider.getEmbed(media, embedOptions);
					embed = result instanceof Promise ? await result : result;
				} catch (error) {
					console.warn(`Failed to get embed for media ${media.id}:`, error);
				}
			} else if (media.src) embed = {
				type: "image",
				src: media.src,
				width: media.width,
				height: media.height,
				alt: media.alt
			};
		}
	}
	const finalAlt = alt ?? (embed?.type === "image" ? embed.alt : void 0) ?? media?.alt ?? "";
	return renderTemplate`${embed?.type === "image" && renderTemplate`${maybeRenderHead($$result)}<img${addAttribute(embed.src, "src")}${addAttribute(embed.srcset, "srcset")}${addAttribute(embed.sizes, "sizes")}${addAttribute(embed.width, "width")}${addAttribute(embed.height, "height")}${addAttribute(finalAlt, "alt")} loading="lazy" decoding="async"${spreadAttributes(attrs)}>`}${embed?.type === "video" && renderTemplate`<video${addAttribute(embed.width, "width")}${addAttribute(embed.height, "height")}${addAttribute(embed.controls ?? true, "controls")}${addAttribute(embed.autoplay, "autoplay")}${addAttribute(embed.muted, "muted")}${addAttribute(embed.loop, "loop")}${addAttribute(embed.playsinline, "playsinline")}${addAttribute(embed.preload ?? "metadata", "preload")}${addAttribute(embed.crossorigin, "crossorigin")}${addAttribute(embed.poster, "poster")}${spreadAttributes(attrs)}>${embed.src && renderTemplate`<source${addAttribute(embed.src, "src")}>`}${embed.sources?.map((s) => renderTemplate`<source${addAttribute(s.src, "src")}${addAttribute(s.type, "type")}>`)}</video>`}${embed?.type === "audio" && renderTemplate`<audio${addAttribute(embed.controls ?? true, "controls")}${addAttribute(embed.autoplay, "autoplay")}${addAttribute(embed.muted, "muted")}${addAttribute(embed.loop, "loop")}${addAttribute(embed.preload ?? "metadata", "preload")}${spreadAttributes(attrs)}>${embed.src && renderTemplate`<source${addAttribute(embed.src, "src")}>`}${embed.sources?.map((s) => renderTemplate`<source${addAttribute(s.src, "src")}${addAttribute(s.type, "type")}>`)}</audio>`}${embed?.type === "component" && renderTemplate`<div class="emdash-media-component"${addAttribute(embed.package, "data-package")}${addAttribute(embed.export, "data-export")}><p>Custom media component: ${embed.package}</p></div>`}`;
}, "/Users/mac/Documents/Projects/lifestyle/mkt/tudonofree/site/node_modules/emdash/src/components/EmDashMedia.astro", void 0);
// node_modules/emdash/src/components/portable-text-text-align.ts
var ALIGN_CLASS_MAP = {
	center: "has-text-align-center",
	right: "has-text-align-right",
	justify: "has-text-align-justify"
};
/**
* Returns the CSS class for a textAlign value, or `undefined` when no class
* should be emitted (default left, missing, or unknown values).
*
* Allowlist-only by design: arbitrary strings are rejected so a hand-edited
* or imported Portable Text block cannot inject attacker-controlled class
* names into the rendered HTML.
*/
function textAlignClassName(value) {
	if (value === void 0) return void 0;
	if (Object.hasOwn(ALIGN_CLASS_MAP, value)) return ALIGN_CLASS_MAP[value];
}
// node_modules/emdash/src/components/Block.astro
createAstro("https://apps.tudonofree.com");
var $$Block = createComponent(($$result, $$props, $$slots) => {
	const Astro = $$result.createAstro($$props, $$slots);
	Astro.self = $$Block;
	const { node, index: _index, isInline: _isInline, ...attrs } = Astro.props;
	const styleIs = (style) => style === node.style;
	const alignClass = textAlignClassName(node.textAlign);
	return renderTemplate`${styleIs("h1") ? renderTemplate`${maybeRenderHead($$result)}<h1${addAttribute(alignClass, "class")}${spreadAttributes(attrs)} data-astro-cid-44ocxh3s>${renderSlot($$result, $$slots["default"])}</h1>` : styleIs("h2") ? renderTemplate`<h2${addAttribute(alignClass, "class")}${spreadAttributes(attrs)} data-astro-cid-44ocxh3s>${renderSlot($$result, $$slots["default"])}</h2>` : styleIs("h3") ? renderTemplate`<h3${addAttribute(alignClass, "class")}${spreadAttributes(attrs)} data-astro-cid-44ocxh3s>${renderSlot($$result, $$slots["default"])}</h3>` : styleIs("h4") ? renderTemplate`<h4${addAttribute(alignClass, "class")}${spreadAttributes(attrs)} data-astro-cid-44ocxh3s>${renderSlot($$result, $$slots["default"])}</h4>` : styleIs("h5") ? renderTemplate`<h5${addAttribute(alignClass, "class")}${spreadAttributes(attrs)} data-astro-cid-44ocxh3s>${renderSlot($$result, $$slots["default"])}</h5>` : styleIs("h6") ? renderTemplate`<h6${addAttribute(alignClass, "class")}${spreadAttributes(attrs)} data-astro-cid-44ocxh3s>${renderSlot($$result, $$slots["default"])}</h6>` : styleIs("blockquote") ? renderTemplate`<blockquote${addAttribute(alignClass, "class")}${spreadAttributes(attrs)} data-astro-cid-44ocxh3s>${renderSlot($$result, $$slots["default"])}</blockquote>` : styleIs("normal") ? renderTemplate`<p${addAttribute(alignClass, "class")}${spreadAttributes(attrs)} data-astro-cid-44ocxh3s>${renderSlot($$result, $$slots["default"])}</p>` : renderTemplate`<p${addAttribute(alignClass, "class")}${spreadAttributes(attrs)} data-astro-cid-44ocxh3s>${renderSlot($$result, $$slots["default"])}</p>`}`;
}, "/Users/mac/Documents/Projects/lifestyle/mkt/tudonofree/site/node_modules/emdash/src/components/Block.astro", void 0);
// node_modules/emdash/src/content/converters/image-link.ts
function normalizeImageLink(raw) {
	if (typeof raw === "string") {
		const href = raw.trim();
		return href ? { href } : null;
	}
	if (typeof raw !== "object" || raw === null) return null;
	const { href, blank } = raw;
	if (typeof href !== "string") return null;
	const trimmed = href.trim();
	if (!trimmed) return null;
	return blank === true ? {
		href: trimmed,
		blank: true
	} : { href: trimmed };
}
// node_modules/emdash/src/content/converters/gallery.ts
/**
* Shared sanitization for gallery block images and image media, used by both
* converters so the editor round-trip and the stored shape stay in lockstep.
*/
/**
* Read an image's media reference, alt text, and dimensions. Accepts the
* reference shape (`_ref`, `url`) and the MediaValue that seeded `$media`
* stores instead (`id`, `src`, `meta.storageKey`, dimensions). The image's own
* `alt`, `width`, and `height` take precedence over the asset's.
*/
function resolveImageMedia(image) {
	const record = isRecord$3(image) ? image : {};
	const asset = isRecord$3(record.asset) ? record.asset : {};
	const storageKey = isRecord$3(asset.meta) ? nonEmptyString(asset.meta.storageKey) : void 0;
	const url = nonEmptyString(asset.url) ?? nonEmptyString(asset.src) ?? (storageKey ? localMediaFileUrl(storageKey) : void 0);
	const provider = nonEmptyString(asset.provider);
	const alt = nonEmptyString(record.alt) ?? nonEmptyString(asset.alt);
	const width = typeof record.width === "number" ? record.width : asset.width;
	const height = typeof record.height === "number" ? record.height : asset.height;
	const media = { asset: {
		_type: "reference",
		_ref: nonEmptyString(asset._ref) ?? nonEmptyString(asset.id) ?? "",
		...url ? { url } : {},
		...provider ? { provider } : {}
	} };
	if (alt) media.alt = alt;
	if (typeof width === "number") media.width = width;
	if (typeof height === "number") media.height = height;
	return media;
}
/**
* Normalize an untrusted `images` value into well-formed gallery images.
* Non-object entries and entries without an asset object are dropped.
* Missing `_key`s are filled via `generateKey` when provided (PM → PT);
* left empty otherwise (PT → PM keeps whatever the block carried).
*/
function sanitizeGalleryImages(value, generateKey) {
	if (!Array.isArray(value)) return [];
	const images = [];
	for (const entry of value) {
		if (!isRecord$3(entry)) continue;
		const record = entry;
		if (!isRecord$3(record.asset)) continue;
		const { asset, alt, width, height } = resolveImageMedia(record);
		const image = {
			_type: "image",
			_key: typeof record._key === "string" && record._key ? record._key : generateKey ? generateKey() : "",
			asset
		};
		if (alt) image.alt = alt;
		if (typeof record.caption === "string" && record.caption) image.caption = record.caption;
		if (width !== void 0) image.width = width;
		if (height !== void 0) image.height = height;
		if (typeof record.focalX === "number") image.focalX = record.focalX;
		if (typeof record.focalY === "number") image.focalY = record.focalY;
		if (typeof record.blurhash === "string" && record.blurhash) image.blurhash = record.blurhash;
		if (typeof record.dominantColor === "string" && record.dominantColor) image.dominantColor = record.dominantColor;
		images.push(image);
	}
	return images;
}
function nonEmptyString(value) {
	return typeof value === "string" && value ? value : void 0;
}
function isRecord$3(value) {
	return typeof value === "object" && value !== null && !Array.isArray(value);
}
// node_modules/emdash/src/components/Image.astro
createAstro("https://apps.tudonofree.com");
var $$Image = createComponent(async ($$result, $$props, $$slots) => {
	const Astro = $$result.createAstro($$props, $$slots);
	Astro.self = $$Image;
	function generateSrcset(getSrc, maxWidth, aspectRatio, originalWidth) {
		return responsiveWidths(maxWidth, originalWidth).map((w) => {
			return `${getSrc({
				width: w,
				height: aspectRatio ? Math.round(w / aspectRatio) : void 0
			})} ${w}w`;
		}).join(", ");
	}
	const { node, placeholder = true } = Astro.props;
	if (!node?.asset) return null;
	const { caption, title, displayWidth, displayHeight, alignment, link } = node;
	const { asset, alt = "", width, height } = resolveImageMedia(node);
	const dimension = (value) => typeof value === "number" && Number.isFinite(value) && value > 0 ? value : void 0;
	const originalWidth = dimension(width);
	const originalHeight = dimension(height);
	const customWidth = dimension(displayWidth);
	const customHeight = dimension(displayHeight);
	const imageLink = normalizeImageLink(link);
	const linkHref = imageLink ? sanitizeHref(imageLink.href) : null;
	const linkBlank = !(linkHref?.startsWith("#") ?? false) && imageLink?.blank === true;
	const linkTarget = linkBlank ? "_blank" : void 0;
	const linkRel = linkBlank ? "noopener noreferrer" : void 0;
	const aspectRatio = originalWidth && originalHeight ? originalWidth / originalHeight : void 0;
	let renderWidth;
	let renderHeight;
	if (customWidth && customHeight) {
		renderWidth = customWidth;
		renderHeight = customHeight;
	} else if (customWidth && aspectRatio) {
		renderWidth = customWidth;
		renderHeight = Math.round(customWidth / aspectRatio);
	} else if (customHeight && aspectRatio) {
		renderWidth = Math.round(customHeight * aspectRatio);
		renderHeight = customHeight;
	} else {
		renderWidth = originalWidth;
		renderHeight = originalHeight;
	}
	let src = "";
	let srcset;
	let sizes;
	let astroImageSrc = "";
	const providerId = asset.provider;
	if (providerId && providerId !== "local") {
		const provider = await getMediaProvider(providerId);
		if (provider) try {
			const mediaValue = {
				provider: providerId,
				id: asset._ref,
				width: renderWidth,
				height: renderHeight,
				alt
			};
			const result = provider.getEmbed(mediaValue, {
				width: renderWidth,
				height: renderHeight
			});
			const embed = result instanceof Promise ? await result : result;
			if (embed.type === "image") {
				src = embed.src;
				if (embed.getSrc) {
					const maxWidth = renderWidth || 1200;
					const ar = renderWidth && renderHeight ? renderWidth / renderHeight : aspectRatio;
					srcset = generateSrcset(embed.getSrc, maxWidth, ar, originalWidth);
					sizes = renderWidth ? `(min-width: ${renderWidth}px) ${renderWidth}px, 100vw` : "100vw";
				}
			}
		} catch (error) {
			console.warn(`Failed to get embed for image ${asset._ref}:`, error);
		}
	}
	if (!src) {
		src = buildRenderMediaUrl(Astro.locals.emdash?.getPublicMediaUrl, {
			url: asset.url,
			id: asset._ref
		});
		if (renderWidth && renderHeight) {
			const absoluteSrc = optimizableMediaUrl(src, mediaOrigin(Astro));
			if (absoluteSrc && await canOptimizeImage(getImage, {
				src: absoluteSrc,
				width: renderWidth,
				height: renderHeight
			})) astroImageSrc = absoluteSrc;
		}
	}
	const blurhash = node.blurhash ?? node.asset.meta?.blurhash;
	const dominantColor = cssColor(node.dominantColor) ?? cssColor(node.asset.meta?.dominantColor);
	let placeholderStyle = "";
	if (placeholder && blurhash) {
		const { blurhashToImageCssString } = await import("./dist_DVoqMU4r.mjs");
		placeholderStyle = blurhashToImageCssString(blurhash);
	} else if (placeholder && dominantColor) placeholderStyle = `background-color: ${dominantColor};`;
	return renderTemplate`${maybeRenderHead($$result)}<figure${addAttribute(["emdash-image", alignment && `emdash-image--align-${alignment}`], "class:list")} data-astro-cid-nzlefzml>${linkHref ? renderTemplate`<a${addAttribute(linkHref, "href")}${addAttribute(linkTarget, "target")}${addAttribute(linkRel, "rel")} data-astro-cid-nzlefzml>${astroImageSrc ? renderTemplate`${renderComponent($$result, "AstroImage", $$ResponsiveImage, {
		"src": astroImageSrc,
		"alt": alt,
		"title": title,
		"width": renderWidth,
		"height": renderHeight,
		"layout": "constrained",
		"loading": "lazy",
		"decoding": "async",
		"style": placeholderStyle || void 0,
		"data-astro-cid-nzlefzml": true
	})}` : renderTemplate`<img${addAttribute(src, "src")}${addAttribute(srcset, "srcset")}${addAttribute(sizes, "sizes")}${addAttribute(alt, "alt")}${addAttribute(title, "title")}${addAttribute(renderWidth, "width")}${addAttribute(renderHeight, "height")} loading="lazy" decoding="async"${addAttribute(placeholderStyle || void 0, "style")} data-astro-cid-nzlefzml>`}</a>` : astroImageSrc ? renderTemplate`${renderComponent($$result, "AstroImage", $$ResponsiveImage, {
		"src": astroImageSrc,
		"alt": alt,
		"title": title,
		"width": renderWidth,
		"height": renderHeight,
		"layout": "constrained",
		"loading": "lazy",
		"decoding": "async",
		"style": placeholderStyle || void 0,
		"data-astro-cid-nzlefzml": true
	})}` : renderTemplate`<img${addAttribute(src, "src")}${addAttribute(srcset, "srcset")}${addAttribute(sizes, "sizes")}${addAttribute(alt, "alt")}${addAttribute(title, "title")}${addAttribute(renderWidth, "width")}${addAttribute(renderHeight, "height")} loading="lazy" decoding="async"${addAttribute(placeholderStyle || void 0, "style")} data-astro-cid-nzlefzml>`}${caption && renderTemplate`<figcaption data-astro-cid-nzlefzml>${caption}</figcaption>`}</figure>`;
}, "/Users/mac/Documents/Projects/lifestyle/mkt/tudonofree/site/node_modules/emdash/src/components/Image.astro", void 0);
// node_modules/emdash/src/components/Code.astro
createAstro("https://apps.tudonofree.com");
var $$Code = createComponent(($$result, $$props, $$slots) => {
	const Astro = $$result.createAstro($$props, $$slots);
	Astro.self = $$Code;
	const { node } = Astro.props;
	if (!node?.code) return null;
	const { code, language, filename } = node;
	const languageClass = language ? `language-${language}` : "";
	const label = filename || (language ? `Code: ${language}` : "Code");
	return renderTemplate`${maybeRenderHead($$result)}<div class="emdash-code" data-astro-cid-dgremz56>${filename && renderTemplate`<div class="emdash-code-filename" data-astro-cid-dgremz56>${filename}</div>`}<pre${addAttribute(languageClass, "class")} tabindex="0" role="region"${addAttribute(label, "aria-label")} data-astro-cid-dgremz56><code${addAttribute(languageClass, "class")} data-astro-cid-dgremz56>${code}</code></pre></div>`;
}, "/Users/mac/Documents/Projects/lifestyle/mkt/tudonofree/site/node_modules/emdash/src/components/Code.astro", void 0);
// node_modules/sanitize-html/node_modules/htmlparser2/node_modules/entities/dist/decode-codepoint.js
/**
* True for NUL, UTF-16 surrogates, and values past U+10FFFF.
* @param codePoint Unicode code point to check.
*/
function isInvalidCodePoint$1(codePoint) {
	return codePoint === 0 || codePoint >= 55296 && codePoint <= 57343 || codePoint > 1114111;
}
/**
* Replace the given code point with U+FFFD if it is NUL (0), a surrogate, or
* outside the valid Unicode range. Code points in the C1 controls range
* (128–159) are remapped to their Windows-1252 equivalents, following the
* HTML spec. All other code points are returned unchanged.
* @param codePoint Unicode code point to convert.
*/
function replaceCodePoint$1(codePoint) {
	if (isInvalidCodePoint$1(codePoint)) return 65533;
	if (codePoint >= 128 && codePoint <= 159) return c1$1[codePoint - 128] || codePoint;
	return codePoint;
}
/**
* XML numeric character references are the referenced Unicode code point.
* Invalid values still become U+FFFD; the HTML Windows-1252 C1 remap is not
* applied.
* @see https://www.w3.org/TR/xml/#NT-CharRef
* @param codePoint Unicode code point to convert.
*/
function replaceCodePointXML(codePoint) {
	return isInvalidCodePoint$1(codePoint) ? 65533 : codePoint;
}
var c1$1;
var init_decode_codepoint$1 = __esmMin(() => {
	c1$1 = [
		8364,
		0,
		8218,
		402,
		8222,
		8230,
		8224,
		8225,
		710,
		8240,
		352,
		8249,
		338,
		0,
		381,
		0,
		0,
		8216,
		8217,
		8220,
		8221,
		8226,
		8211,
		8212,
		732,
		8482,
		353,
		8250,
		339,
		0,
		382,
		376
	];
});
// node_modules/sanitize-html/node_modules/htmlparser2/node_modules/entities/dist/internal/decode-shared.js
/**
* Decode a dictionary-encoded trie string back into its Uint16Array.
*
* Stream layout (consumed in this order):
*   1. dict1 atoms — `dict1AtomCount` uint16 values, delta+RLE encoded.
*   2. dict2 atoms — `atomCount - dict1AtomCount` values, delta+RLE.
*   3. dict2 ngrams — `ngramCount - (dictSize - dict1AtomCount)` entries,
*      each a pair of slot codes that resolve to earlier slots.
*   4. dict1 ngrams — `dictSize - dict1AtomCount` entries, same shape.
*   5. data — slot codes, each expanding to one or more uint16 values.
*
* Codes use a 91-char base (printable ASCII minus `"`, `$`, `\`):
*   - char1 < dictSize  → 1-char code, slot = char1
*   - char1 ≥ dictSize  → 2-char code, slot = dictSize + (char1 - dictSize)*91 + char2
*
* Slot index → token kind:
*   [0, A)                  dict1 atoms     (1-char codes)
*   [A, dictSize)           dict1 ngrams    (1-char codes)
*   [dictSize, dictSize+D)  dict2 atoms     (2-char codes)
*   [dictSize+D, end)       dict2 ngrams    (2-char codes)
*
* Both atom dicts decode before any ngram, and dict2 ngrams decode before
* dict1 ngrams. So every ngram entry references slots whose contents are
* already filled — no forward references to handle.
*
* This runs on library import. Flat typed arrays store each slot as either
* a plain value (`single`, covering every atom) or a range in a shared
* `pool` (ngrams).
* @param input Packed trie string.
* @param resultLength Expected number of uint16 values in the output.
* @param atomCount Total number of distinct uint16 values in the trie.
* @param dict1AtomCount Atoms in the 1-char range (`A` above).
* @param ngramCount Total number of ngram entries (dict1 + dict2).
* @param dictSize Number of 1-char code slots; the rest of `BASE - dictSize`
*   first-byte values are 2-char codes.
*/
function decodeTrieDict(input, resultLength, atomCount, dict1AtomCount, ngramCount, dictSize) {
	const base = 91;
	const inputLength = input.length;
	const twoCharBias = dictSize * 90;
	let pos = 0;
	/** Read one slot code at `pos` and return its slot index, advancing pos. */
	const readSlotCode = () => {
		const c1 = BASE91_INVERSE[input.charCodeAt(pos++)];
		return c1 < dictSize ? c1 : c1 * base - twoCharBias + BASE91_INVERSE[input.charCodeAt(pos++)];
	};
	const dict2AtomCount = atomCount - dict1AtomCount;
	const slotCount = atomCount + ngramCount;
	const single = new Int32Array(slotCount);
	single.fill(-1, dict1AtomCount, dictSize);
	single.fill(-1, dictSize + dict2AtomCount, slotCount);
	const start = new Int32Array(slotCount);
	const length = new Int32Array(slotCount);
	/**
	* Decode `count` ascending uint16 values from a delta+RLE stream into
	* `single[off..off+count)`.
	*
	*   code < 89   → delta = code
	*   code == 89  → run-length: next char encodes runLength-2; emit `runLength` consecutive +1 values
	*   code == 90, next < 90  → escape: delta = 89 + next * BASE + after-next
	*   code == 90, next == 90 → double-escape: extra char for very large deltas
	* @param count
	* @param off
	*/
	function decodeDelta(count, off) {
		let previous = 0;
		let slot = off;
		const end = off + count;
		while (slot < end) {
			const code = BASE91_INVERSE[input.charCodeAt(pos++)];
			if (code < 89) {
				previous += code;
				single[slot++] = previous;
			} else if (code === 89) {
				let runLength = BASE91_INVERSE[input.charCodeAt(pos++)] + 2;
				while (runLength--) single[slot++] = ++previous;
			} else {
				const next = BASE91_INVERSE[input.charCodeAt(pos++)];
				previous += 89 + (next < 90 ? next * base + BASE91_INVERSE[input.charCodeAt(pos++)] : BASE91_INVERSE[input.charCodeAt(pos++)] * 8281 + BASE91_INVERSE[input.charCodeAt(pos++)] * base + BASE91_INVERSE[input.charCodeAt(pos++)]);
				single[slot++] = previous;
			}
		}
	}
	decodeDelta(dict1AtomCount, 0);
	decodeDelta(dict2AtomCount, dictSize);
	const references = new Int32Array(ngramCount * 2);
	let poolSize = 0;
	let ngramIndex = 0;
	/**
	* Read `count` ngram entries (each = 2 slot-code references) for the slots
	* starting at `startSlot`, recording references and assigning pool ranges.
	* @param count
	* @param startSlot
	*/
	function readNgramReferences(count, startSlot) {
		for (let index = 0; index < count; index++) {
			const slot = startSlot + index;
			const a = readSlotCode();
			const b = readSlotCode();
			references[ngramIndex * 2] = a;
			references[ngramIndex * 2 + 1] = b;
			ngramIndex += 1;
			start[slot] = poolSize;
			const entryLength = (single[a] < 0 ? length[a] : 1) + (single[b] < 0 ? length[b] : 1);
			length[slot] = entryLength;
			poolSize += entryLength;
		}
	}
	readNgramReferences(ngramCount - dictSize + dict1AtomCount, dictSize + dict2AtomCount);
	readNgramReferences(dictSize - dict1AtomCount, dict1AtomCount);
	const pool = new Uint16Array(poolSize);
	let write = 0;
	for (let index = 0; index < ngramIndex; index++) for (let half = 0; half < 2; half++) {
		const source = references[index * 2 + half];
		const value = single[source];
		if (value < 0) {
			let read = start[source];
			const readEnd = read + length[source];
			while (read < readEnd) pool[write++] = pool[read++];
		} else pool[write++] = value;
	}
	const out = new Uint16Array(resultLength);
	let outIndex = 0;
	while (pos < inputLength) {
		let slot = BASE91_INVERSE[input.charCodeAt(pos++)];
		if (slot >= dictSize) slot = slot * base - twoCharBias + BASE91_INVERSE[input.charCodeAt(pos++)];
		const value = single[slot];
		if (value < 0) {
			let read = start[slot];
			const readEnd = read + length[slot];
			while (read < readEnd) out[outIndex++] = pool[read++];
		} else out[outIndex++] = value;
	}
	return out;
}
var BASE91_INVERSE;
var init_decode_shared = __esmMin(() => {
	BASE91_INVERSE = /* #__PURE__ */ (() => {
		const table = /* @__PURE__ */ new Uint8Array(127);
		let code = 0;
		for (let char = 33; char <= 126; char++) if (char !== 34 && char !== 36 && char !== 92) table[char] = code++;
		return table;
	})();
});
// node_modules/sanitize-html/node_modules/htmlparser2/node_modules/entities/dist/generated/decode-data-html.js
var htmlDecodeTree;
var init_decode_data_html$1 = __esmMin(() => {
	init_decode_shared();
	htmlDecodeTree = /* #__PURE__ */ decodeTrieDict("!}.&u%}'&}*'~!6*)%&,~!J~!J~%L~y<~!R,~~%Lu~~#GD~~#|)1#%}^%}2%+#.##%##%}&%##%'#%##&%#%#'%#&#%#&#'#%%#&#%##%#)%''%&%#%#'%#%%#%%}%%%#%#&(23#%%#&-%0%('1#(##%#'##+%'*.:1}#%#6-+(%'%%#%%%}#L'2351&('%}&/N'(0(/*-%(%%}#'+&T%7.2}#&%&#%#36/5##%&%%#&#%%#))2%%##%&&'0~!#*+&'%1~!%).'3q?&%'1~!.##%6(~!+%%%(Gw'rT~!E#<nA%#jZ~!H%(~!42##~!*31&~!G%U~#)5~#`3~!J~!Z~%]~%Y~%C~!q~!u~#kz~%#~!6'~!D~!U~!?~#T~!c%~!G#'~%7|~!G~!J~!G&~#pb~(Df}#%}*&}#%##%##%##&#-}&'#'&%#.++}%mI,#,@&(}*%}*'%&##&#%##%}&0}#.},U},%}+%}&%}#%##&}B%(}(%}+%)})%##%#&}&%##%&}<%}>%#%&}*%}(%}9%}/%})%}*%}*%}?&}&%}3%}&*#%})%#%#)}#&#-#+*%E%%'%'#%}#*V##&##I}#&&##%&%#&&Qf%%))w/0+&%#(#.%-''''++++7}>%4'',##1,#%#&%##&#'##&#*#9)%&%}#*}%,#+P(%A&%#'&##wSD',9E00#y#@}(+}&%&>~!#~!X}#*}(&&}(&}(,%}%&#+&}#&}I%#%}%)#(},'%#*}4%%#%}(''}#/##(##),%-##%%)#&}(.}&%#&}%%}*&#%},&&}&%}#%*'#%})%}D&}&%}-&}6&#&}-,%}#%})-(~+`~,=?~I9'9%~!,#%})%})%}@%}?%}(~!?~#<~#pP~#BG~#=1#%K+~#?#~%;)~#A~#mF1~#A'~'X%'~#lR~#N~'N~#r~#m#-~#i'?%#'%~#B%##%,%#~#_%#0%~#]732~,w~2+#:&#%&'0%&>%}#>##F+)#%&&#(+_}4&}-%}(&}@&}O7Fdf0@+/v4}&WU##&/0#&'('B#%}.%}'+#%}#%%&#&%#%##+#&#)#6#'#.},%}c%},%#%##%&#&%#&~#>'*-.%##%##%}#%%}%'~#)D1}#%*&~#_%%'(~#S2%'.}#~#=##*'*-%}&'%'##&&~'E%.#&~#M4}%%##&'%#~#O1##%&#'+~#<B%##%%'%+~#;#@%}#&%#&&%#(~#H1}'%'##&&~#?A}&'~#D#%32}'&&&&~#[}'(#%}'~#;C})&}%%#%~#=&%,3}%'(#%%~#^'#&&)#%'~#Y%-~#d-%'~#^%%&#&&&}#~#b~2t*&'~&(~&@~0%~e~3}%*''0})&}+~!9##-}#%-hD*)1fC#%/&/fB#40~!+#)*4~!+~!K'&:~!/*7~!.#~!H~!L':~%x&~!H#~!*~%1~!I#~!+A~#p'~!F~~#-#~,,(~.Z~!V~%;'B'mq-W~!N~%I%#&&#&}#%},%%}'%}+X#%}#&}(%}'%}<%}#%}%%'}'%}:~![)9@~%>~#UA%-%##&~!C%~!-.9:~!1~!-^2/:a~!y,D*J#-5)/4~%23,~#G~!L1~!0X3`~!2+~!!0-~&E~!W~!o,>Y&]~%cZx_&~#O*9#A#'#+I'%#)~!0B*-5A+-((F&*M#)(-7-5+'-3a5Vi~!Y~!?+[)%3),ERHm~!+:D,VG.+)?fB%%*(%)'(#&80%1'8`K8?`+'Z#&O&'H5#*9)A%%5&3))0%39+.*7#()&&*=4@**L)<'_&*+..;(#*+)./&0#3)%')-8(4ixD(&.}%,('aI:,)%,k2231T)I'#/-W7,/'Q#.'Y24+h')37</31&83##&0#),H(?'&?/1##%#&&#%''-%&&&#(&''&#.-'%#%%(,')*'&#&#'##%(%(#%('#&##%%%%('%#%#%%#%#&%##h>w+v<ayvyvcg.uuhKr}g/v|g>u9i[~>g5uI~=RvdwEg;v/g;uk!!TTSx]@RT!U!#!@VBRUU!'UTe-d0c`e&gSdicedFcrdTaqb.kYcAohdYd@a3e+d}dMdtd.aJ#bqcK`dle/e.e'dwdPdodddjbEb}ogd^ofdpduc6j?l%d{drdqc)d7bacOdQ%T#Y)X.sR[yH>6Vyv3[xwLu>vo'!*.[yBacahoj>6Rew3[xqdZa#!a&#^(X-[yG>6Vyu3[xvg3sEr|g.u/Ri9db0T#^(Xa)!-[y;>6Vylg4wKs{JwNZt3@3r=c4Z([xlg;wKt!cpq's@v7A'*a(a+!-a#[y<3Dt?3Dt'>6Vym3[xmg9rxsNJwLZt4~?r?db1T#`-!(Xa,!0[yS>6Vz%NuQs.g4wKtnJwNZtS@3r>c4Z([y%g;wKtrdga8!a(!#&T*Y-Xa#!a0<or[yc3Dtq>6Vz43[y3JwNZtf@3s!Ju}!%Dti:pm3c_%X#tjB5pkd6q!r]u?voC'*-a.a2!0a&a+[yI3DtI3Ds~3DtH>6Vyw3[xx;:s#~<5pKJwNZtE@3r~d`a)!a2T#a.(!+U.X1[yT3Dt`3Dtv>6Vz&3[y&g9rxwzcxstPu.<rAJwLZtT~?r@dZa%!a.&^*Za(/Reu[ya>6Vz23[y1g3sEr}wkg{NuQRg{ci(U#5@b`~,cg#U(2WnH5wugcRh7dX#T(Y,a'Ta!!a,[yZ<]mj>6Vz,3[y+Pv#5ReZKu+=,%!H}7ABwkaS?Rh:BcW(X#<]mrj:ubv/ARekdg%!(!a.*Ta(Y.X1!#sP>Rl*Dt6[y>>6Vyo3Wf*jOvuumvuRgRJuq*!:9<B@bX~3jVv&v@s@5Re[d/rQt{uAvo&a&a*)a2!,0Wf!3Dt0=Bs'>6Re}3[xy~<5s%JwJZt1~Gs)c;&!#2sJkNuXvzq7rxu,Re8dka4!a8(aEZ+a@Y.X1Xa)[yd=Bs(3DtP>6Vz53[y4cX#X&Re:avRe9~<5s&JwJZtQ~Gs*i^rzvdRg+Jv{%!2sbB@bX}kdga,!Za?&^*T1/!a'Dt+[y6>6Vyf3Wf%g/u;s4hGu6?Rh-JvZ,!c%#&RoX54Rivj7uyvf8RgTKvZB%*!2sGh<vu5Rgq<=C::9bb~#dZ#T&Ta6Y.X*Dt>[y93Wf)coZ(T,6VyifluvRgC@95@B@bX~/hFu34cC#T,k/unq8w8Q5RkUklwQuzunq8w8Q5Rk8d/rJu?v8w9)-&!a0a;a&aIWejg3sEr/h1s<DtDJvyZqY5aws3Jvy!&Wei~Hr1:au5@Bag>23E~5c:Z&bX};kKv?w&unuVu5Rjc;>bs)#~@:Rh.=ay<a]C;b`}Vd6s/t{uAvoaxa()!a,a7%-a#a2Dt,[yF2Wo[>6Vyt3[xuNuPRi&NuPwpi#RoWh?vf8Ri%Jv]!%Ri:KvxD!.'2WeAjZu`q9rxu,Re7woeAg-unLq(qA_/*2Wg_g3u5q^9:4E}/jTrxrzv=Wkkd~0UX#^^Xa-a1a5T&a=U1a'*aEa]!a*aPaA-adok[y54Rn>;:p3~Dp5g9rpsFNvZqjg3uJp4~<5p0Pw;5qlJwNZt*@3p1Pw:5p/Ou!5p2JvG'!6Vye=<qnJvh_[xhg3v,Rh3kOwOw-sDuev/Re^dha[a%!%!a+#Ta7)-5TaCaO!aka!a)sf[yb2>Rl!9ARiq5E}Qg=ucRkBE|oJrJ_@Wk~@Wk{JrJ_@Wk|@WkyJrJ_@Wk}@WkzJvO_[y2g-vMRmiKuYC!)&>Ri;>Ri<@3RkNc](X#@9Rk=g5vuRmhKvDB!+'=]meg3u4Rmgd)#Y'Vz3CARmfd`a+!%T'!+#Ta1Ta6TaM-sTDt9[yA9sYd'%Y#s[[xpj:ueunaXRgEjRq,v-vuqdd2'`#6Rev<32@5>:2<E}5xIo9a*X#Y(;5RePJvD_g>vyRgNj8w)v8<wggs:RgXiZt|vjx,hSq3ah!-(~@:Ro/Ou!5RhWj^v(pyw8unRhUdx-UY#^Ua.a3a70!)%UX1TaDa)'omRiRRhE[y:3Dsz=Br,>6Vyj3[xkg6ruwjcqsrPw;5r*Ku]D'Zt-@3r(~?r.i[vwv]dU1a--U#`a4(g/vsRhPOu!5RhLj:rmu9Wo!~@:wdh@g/vsRiTjXuvvNr}:RhBj^v(pyw8unRn]dz1UYa'a+^Y(!aETZalaRY.Ta?a4[yDJw1!#qLsW>6Vyrfzq-pLflpwRe|Js>%!Dt@3Dt&Jvy_[xs~HrnjMuwpsw'RecKu+D#'!t<~Grl~?rjg5u-x,gwp{ah!-(~@:Rg~Ou!5Rh'jXuvvNr}:Rh#cW#X/c;&!#2sLi[v7u7RgpJv)(!iLrxu,Re6j7v@s@5Se[e7d`aW!Za(a`T.a#!a3!&aDa-!9)Dt_=6s+3[x~~DR|h~DS6avhGun5RkZj3w)v-]mkKunB!&*]kb97R|i<ARk<c:Z(6Vy}Juh'!wziMRoS:F|vkLuauJv5vtvQRh1d='T+Y#VyO~DR|jcF#T'7R|g97R|kJv3'!ay<Rj,Jvh&!:ReXcsa6*a+#a#_aIRf9aLRf?c,Z&Rf5Rf7c.Z&Rf;Rf>cQ#%T'p-Rf8Rf=ct#%'(*!,p,Rf4p+Rf6Rf:Rf<d~'Ua%U*^UYa(!a,-!#a4YaTalaEX0a8a<Weo3Dt/3Dsx=Br93Wen~Dr;~<5p<JwNZt2@3p=Pw:5p;Ou!5r3c7&!#:p>3Ds}KvGB)_6Vyk2sM=<r7x'eovA(!hFu1ARf}cV#X&@r5j6rvwQa^Rf3c=Za'wkghJv__g;unRggA53B9=b^}%j6uduo5Jq;!(hIv%2Re`Ou4ARe_e%a#^^^Xa&!a*a2!&a6YaP!*ad!#a:aE/5Rn?[y@>6Vyp;:pE~DrY~<5pBJwNZt8@3pCh=rt3rWPw:5pAJup_[xoNuPpF9c!#'45pD5ARn)d8#X'X*3@rU72s]h>v<<sSjJpqvewOJq/(!hNw'5ReBk0s2u3w/w'5ReE5@Jq.!a+JQ!&WeU23d(#Y&RjG5]jBk!u7w&u0udARjEe#+^^^Ub#!a2/a`Z(agT1!a-a;|@TaG!aS[yV=Re~fow'RguNuPRe?bz#'>RoUWeL>:Cbb|?JwPZtVg6ruRmzJvD'!6Vz(g/vmRh~Jvy_[y(g9voRgyx*cy(#2>Ri2B9b]~9kIw9u7rluJu3Rg]dI#a%UY'@=p%CAx.gQZ&RhwwygtRm{x5g_Z'+ABqR9Woa=Bp&dV#^*Xa'!&@o{g4v]Rk;Jv{!%Rk[wkkiA5RkiwwfUB=x,fUuqC&*!>RfTg8v0RfV~ARfSd;rJsAuAv9wR'ae+/aO!a@aza/a#[yQ@Wg!2Wemg3sEr0JvB_g>uvReWg2v+Re=KupB_+[y!2AbY~-~Hr2AJwD!(h<~El>h<~El?Kun@+_:9b`}Kg-v/Ri3g;vtwyk_9]k_d=&T#*U.6qh@Ab`|K9:H|CJv[!&3Dtex'fDwC%!Rf[9WlMd[(^X,!a%Z06Vz!@WgBg=v~Rgvg,QRe@awd,#Y+jTv|Q~EfWj]uNr|~FRfXdy#Y&^Ua%!aO.!(a)Ua;=!a@aKap!a-,a!Ta]a[rSa]p?[y82sK=Bq~;:p:~<5p8Pw:5p7d'#Y'Wf(;RnRi[u4w&RgJJvG'!6Vyh=<r#ijuuv/sIKuYD'ZtG@3p9~Gr&d2#`(g<vtRgFj`u5w&rqpxRf2CJuY!+:wfnTOu!5Rg}jNs1ucv&RfwJvA!&3@q|BDcC#T,k/unq8w8Q5RkTklwQuzunq8w8Q5Rk9dga#!a'!a=#a0!:+Tb*b@aO.a4!aba8aFJv^}?!VyR~Dr<g;u%Rn.~<5p[x'e`wNZtR@3p]Pw:5pZhNvjBp.woe_g5u-r4JwF!%DtO3:ooc7&!#:p^3DtpLuGw(!+%)Dtk6Vz#2sd=<r8d'#Y([y#<x3gJt`w@!)%}MRiowzikRij=]ilxAf3,U(#B2Rf#g0v-Rm[ck{`U#]giKv3>)!&6Ri154s,KuGB_%@r68r:dJ|t`#X(9<E|u2@H|rx3gJu?w'!+'1Nu7Reg4=H~+9<wxgY95Rm]xLggZ-`(X}U2:Ri4h<uOawRmsJv__5@bb{jbV~3dka#a'a]!,#a+U=a>b6a3b%!/aKa/)!arwve^VyJ;:pR~DpTg3uJpS~<5pOPw;5qmPw:5pNOu!5pQJvG'!6Vyx=<qoJvA!{~Jup!%@qk7Rn/KvyD!}''[xz;>wkh'?Rh,x8gyt`w5D!&),(SgyccRgztJ@3pPB5p#d'(Y#<]mmifubw&RgoJvE&!82s^JvF&!8Rf,ADb]~;x=h'rNu]vK!,%'*0RnORh)4Rh*AqQg-vaRnNg;wHwkh'ba~4cE#Ta*x3gctyw@'!+%RnFRnD<4Rn@hFvK5RnCxWg[#`&a0Ua()`1Rm75Rg[c]%X#qi8Rg^NvdRj>BwzgZauwji7Rm6A4wgg]d1#&(*,.0a#Rm;Rm<Rm=Rm>Rm?Rm@RmARmBe%#^^^Xaea?aC/b+(,!a+a#!a/!>a&Ta<aKbD!2wphBRnk[yPw}hE|.=Br-3Dtm>6Vy~g6urRf.x,hPrNav!%'RnqRo%Ro#Nu;q[Pw;5r+JwNZtM@3r)d'#Y'Weh;xChL#`&RnmRnoKu}>%(!Rne~Bs-;2wjcussJv+'!aYSO}6@B<5?ba~8LrNvj!.%*ROwungw~ng~:9;Ri^>wtnig;wHRnixDh@|(UZ.x1h@|)!#:2<H|*xHn]#-UX'3Ro)z=iT}6ARns=Bwsn_wpnaRncw]aR(#UXa&Ua*a/=]iPd'#Y&Ro'WnXf{QRm2hNvj]nZd`'T~&1`{|`#9b]{}c:'!#Wl{>@=be}]?cl{{U#:5Abb}Jds#^YaF!a*b4a#a3aPa>&Tb!bH!*a_!Eau?/a&RjY<]gj>6Vz*;:pe~DrZg,QRj1JwNZtX@wihspcJvZ&!VyX9WmOJu|!|N2WmHJvh&!]ht~Bpbcn&T(!#RmQ<s7Nu;padH#X'`+WmJ@>RmKCARhnKup=!)&Wf+:RhqNuPpf9c!#'45pd5AwghpARn(Ls@w!%,)!RmP@Wfe<E|IJva!&WmNg8vsRmLd`*.`#Y'Xa!axRn*]hrA8Rhug5s@rXg8u!RmMd8#X'X*3@rV72smdI*#UY&RmICARho~GsgxVgd)Ta'U-Y&Xa!T#RnEWnA@Wffg1uDRi0hFvK5RnBxGnG&#`%owp)@wsf+bX}Ze-*1!a*^^^Ua|!#a.aq&Ya2!a>.a6!a:aO`aJDtL[y`@Wg#>6Vz12@wzoYRoZNuPRi!NuPRhzg=ucRi,@=b`{Yg=ucRi-ACJvB!&Sh[ebSh]ebi`wUuFRm4Jw2_[y0JvB!.<Ju(!&SoG}6Shd}6<Ju(!&SoH}6She}6Kur@._g5vHRieJvx!{L2G{Kx6gd'T#?Rh82Wi5cZ#X(g1w)Rm5dW-Y(Ta#!a)!#aYa=wnfE=su2>>bU{0j9udv:<svj8uQv-7RgHdE%#^'sq9sp=>Bb_{TJv`!&g/r|snj6v(us5d,#Y(56H}[978H}]Jw5!&g1rushJvB!+j;v{u5?zDhd}6}bj;v{u5?zDhe}6}ce*#`(^^^a[aea!=!a6a*aoXb1a.!aAbL!b>,b'aL!aV@Wf|2Wlg3[y/JwNZt^@3piPw:5pgJunZou3@rsJva&!Vy_g<v~Rm#JvG'!6Vz0=<r{Ju{%!:pj@WfsiXuJu3Rm:JvZ&!WfA~Bph@c4Z&Dtwax5rubx(#:awRk1@d,#Y&RfjRfid1#,Y(@Wfp2Wlrg5s@ryKu[@!,'=]ig9wlk?Rk>g5u-rqJvy'!@9RkQcH(T#=>Ri~@<wkj(Wj(KuZB*!&<7rw@9RkRcH(T#=>Ri}@<wkj)Wj)dg(Ta2Xa9X#`-!a*CARhg@@=I}d9x;c~#X%so=<sj>2@@=aybb}XjWv0Q~EfEj3vLv;<d,#Y(56H}`978H}_dgaPaFa'a/!#a3Y0a_a;a|!1(a7-[yE3[xt;:pJNvZrrg3uJrvJwNZt=@3pIh=rt3rxPw:5pGOu!5rpJvG'!6Vys=<rz@c4Z&Dt(ax5rtJvZ!&~BpH@wsfNg-vaRlNci*U#=<wei<F}a5@Jq.!a*JQ!%@qZ23d(#Y&RjH5]jCk!u7w&u0udARjFd/prq=tyvpaEa(a:.!a1aZ(@@=I}:9wpd%=<sX55w_h}@@=I{t=ay<aU@@=I}T=ay<2@@=I})?C9:9au@9Cb]}DP~=x-fAZ(2Wl1=ay<aU@@=I}>5@d##Y+jTv|vV~EfFj]uNpn~FRfGdgaK!Z2&!a8a-Tb({E!acTbM*!a(DtY[yYd'%Y#sl[y*hHvh>Re5x2c{Z}.j4uCvcawRiMd+#X+_x&d!},<5RkX;2Hzw@x,gavfB-!{CcF&T#Roe;RodwWbBg5urRgaKvHC*_6Vz+<4opieuew&Rmq@d]&Y)X,T#X0Rh}<BqP=4qS9:ReMg/ujReNJw0!/<Jui%!bd{kawwnemRelAxUa?a3#*.&UX(Ya+a/RhvRnQ<o}9Wmtd-#Y&RgSRmw9;Rmxay=Rmyg-vaRmuxEhSrNu,v-voC!%(aR.a(a7+1Ro1>Ro5CE{A9b]{@;5x#eO{:g;urRi+KrNA!%(Ro3>Ro79;Ri_Ku@>{;&!x%gX|{KunA_+g5QRj/g3u5Rj#g>uERj%wio/xRhS&!,!#^1U}wba{8>>@=be}qC@:D5ba{7Ku+A&!}x?ba}t>>@=be}se(aA^^^Uat!b0#{pa+awUazbGa#aLb9bgaWac'a5TbS=Br!d1#`%scp_Jvl!#rT>Re0JvX&!VyN=H{Fcm#U&:pY=ReaJv2&!]h0=]nUJvG'!6Vy|=<r%JrM_=]h2@Wlud'#)U'Wf'b]{i=]h/Jvh!&~BpWg=v]RnMx+ny#'Nu;pVwjnu=]nwxJnx,T#`&Reqwjnt=]nvieu9vrRjLLuYwP(#+!th@wih5pX~Gr'g5v/Rh4KunA'!-CARnP@wwiN:Rm_9x'cvw>!|l=<saKvAA!0&3@q}>w^e1bp#&Re2Re3BDx7gH#T|f5H|eKuZ>!%(:qNAH{]Jv6!+3B2B9=b^{X<5<B92:E{ZLvhwA(a;a%!igQuyRmad+#Y}m@3Rh5d8#X'X*:AqUAHzmaxwbh<aXRnVcF}RT#Nw&cj#U(BWnug/vsRntdka)(a3+.Zb7aYYan1!bVa@Xa}[y^@b[{G=H{+hFu73Rj&Pv#5ReQcK%T#sig1v{Rj'Ku+D#'!t]~Grm~?rkKuMB!01d5#`'Vy.ta3Dtu~Hroc8#'{^45s85AwZbP&!#Rn!wghxWn#KvEA!)&2RlA2RlBx:h|#(T,=]j09Wobz>x]z/@awRoTd+#Y(az]hFhCrm4d,#Y+jTv|Q~EfMj]uNr|~FRfOdCa!Xa9_X#@<plJvf!%b`{(9;Rgwc;.!#2x7cw#T|UDb]|T5Ju={(!=@E{&Jv)&!Ab`{'awJvf!~*>>@=be{#KuY>!+&4Ezyi[ugv&RjIdea+T)#UXa&T-T&a!Rh9auRmW=]kLg5vuRn+g3u4Rn-Ow6ARn,hHus5xNk?#UX(U~)/g8v0RkD~AwkkF?Ri.OuNBwkkA?Ri/d|a2`a*^UYa.!aBTZaTa'Xa;!(!2!-a#b2[yC>6Vyq3[xr2Wi?g1rusVh%s?DtF~<5rbJs;%!DtBfswKtCj[uvuSsEu3RgVx3o:u+wN'*Zt;@3rd~Grh~?rfg8w)Lq)qE&-a%!>bI|`jWv0vV~EfCjTv|vV~Ef@j]uNpn~FRfBcK#T']gWNu7x,k7q4ai(0!hHv8<RhmkMu9vrsBuev/RhlCJvB!,g<v{wchh~@:Rhji[vrv{wchi~@:RhkdS&a5UY#Ta!RgPwwiI5BwciI~@:Rh`x'iJvj'!5]iJPu8Bwch]~@:Rhach)U#h3rp]gLh@t|Ax,hTq3ah!-(~@:Ro0Ou!5RhXj^v(pyw8unRhVd|)`,^UYas!a?/a2Z'a^Ta{Tb7Ta(a#!a,Wf&9sZ3DtAadamov=Bqt3[xig8vsRm~>waiL2b`{QJv*_Ouv2qgj<v]v2BqfdR'X*X#Y-@3qr~Gqv~?p6hHv-]glPup5Lq+q?_%*b_{qF{n9b^{rOu4ARhpKvCD!+&~Bqp:5Dbb}nwoiKl&unuTuBv]v+ueunaXRf0=Jvh!0nKufu8v1w&w7q%w&uHrz:Rgnj5w,uxDJq/(!hNw'5ReCk0s2u3w/w'5ReFd>Za&!*UaA=<wkgsRnSJv^!%Refifw3vyRgOKu_B'!,<]gkiiu:w&Rh<=C@a^<B57@2F{[<B5@aW:=3away9A5aW=<B=C@a^<B57@2F{Ie-#`(^^^bCara.b8aza6!/bZ,!adTbnTbOb+aFaS!aAT9@Wf~2Wli3Dtl2@d,#Y&RfnRfmJwJZtN~GqyJva&!VyMg<v~Rm%iXuJu3Rm9Jv[_=]ih9wlkDRkCd1#`(@Wg>2Wls3cH#T(@<Rj*=>Ri|b~'#23s9h<~El.d'#Y&Dtxi^rzvdRl#d*#U%(o|B2s`hJwSaxRmDKv4B&!1:Rmdd5#`'Vx}to~Hq{x'f1v3(!BA5ba|bJv_&!Wfug1v]ReIdO+U/Y#&G}-8wze=Rh{g1v]ReHg/uQRf/by#)ibQwERl/cH#T(@<Rj+=>Ri{cNu+vlax-!(#a0qa9<Rii2;;bU{H;x<i=&X#Rk`<4wwi=C9H~8xAI(Y#<azRi@45wXI<B9;5bb~7dL(X#Xa(+!aL6Vy{g5QqOau:5au2@ay547EzbxOcU(UX-T#Ta#:Cbb|A?wjh/b_|SOw6ARgtihr}u7Rhy<d1#T)X1@@=I|~=ay<2@@=aybb}Sj3vLv;<d,#Y(56H}A978H}@dGpvs@uAu`vcw9*!aFa+ai%(b!aXa8.a?a[ozWey=sU2@G}Nch&U#Rf_WexKu+D#'!t:~Gr`~?r^j]uNr|~FRg*j^psurwJt|RmcKv)@&!)7Rkv~Br[@wxfO:Rl3co#U'6Rezj_q#vIuavjRltwzeyh@vr5JqD0!>aY?C9:9au@9Cb]}9cl#U*5;5<H||jbuus1ucv&Rfvg1v~d/pppzqFr^a--a~!aMat1(hFv;Wiz@@=Izoj5uuv-7Rix~Cw`fk2WlVcZ#X,k)u3vWs@u2]ktg;wEx'fBq(_2Wg/jTv|vV~EfoJv]!15x'hzqG!(P~EfU~CRl_j6v(us5x4i-#T(2WmZ?C2F|d>Kq<aj1!*jTqIsBv=Wl`~Cw`fi2WlWj`v0u*~>RlR=c>Z,k#u3vWs@u2]kr<c1Z+jTqIsBv=Wla~Cw`fm2WlXdmb3!a{(arZa`bkTa%TbQTa-a9+c'!aM!/[yL=Bqug.w'RifhFvyDRj.g>vgwyk^9]k^Jv3_@WfbAARkhJw2_[x|JvB_wkoIRoKwkoJRoLd'(Y#<]gm=<9<H|yd'%_X#skDtb3awwqkgNulRkgdB#^',9:p'hJwSaxRmEBwVb8@4=H|qLu+w50&!)@3qs~?pU>Awwn;;Rn=c:Z'ARn<=<qwKvC@!/&~BqqJv6!&]eVb^z^xRge'/a%+^`#Sge}6<4Rn3=]n0Pw2>Rn8Jw0!&>Rn:>Rn6cY#a7+!a&=<wkaNw~h3z_c5Z{=wjh#=]nLKv^D!&)Vyz=bW|swYb<WetcG#T(2wxa@qVx@gD#Y&b^|V5JwG&!5bb|pg/w&RgD@x=kHs=uAvn!a%%/'+RmSRh694Ro`g-vaRmRhHv-]mlxCcS#`&ba~.5cD#Ta)P~=d,#Y(56H{>978H{Dd_#{2^Y%_+qbbb{6g3sERhsbU{?dfa.,`a(Xa<!aiX#(55RiG54RiHcI#T'WiU3RiVNvdwtfcRlKNvdd,#Y&RlHRlExQgf.1*^T'X#Sgf}6Wn4=]hfPrk>Rn7Jw0!&>Rn5>Rn9Lunw?&a2!,5<oq@@wqfdRlJj5Q~=d,#Y(~ARfcOuN]fdDKw;ay(}i!547E}j?cI#T(@5bV}iCbV}hdv(^^Tb?a40,b##Tbo!a*bR!a<b|a/!aKai!aU[yK=]o^g:v>ReGJwPZtK<7Rh+h<~El,Pv#5ReR@awwxjCg,ulRjDJv6&!]j!z?aQeeg>w=Sh<eeJw;!&axEzOg,Qosc!#*:wkeJ]eJ>x'h-u(!%Ro.w~h.zPdNZ(X,Ya![x{;9ReY;wkgxRiF:x?ap#Y&RmUg<s2Rkod]+UY0TZ'!a&A9sw<=bczLNvuw{gqzNhJwSaxRmCKuLay!#&s_Rf-55b^{uJvZa!!c%#(55Ri654wmiu5RiuawLu,vp!+}^%b_}Y9;wkgxba}o>A9:=b^}zKuh=a''!3awRk3c*'!#aHRk6c+Z&Rk5Rk4Jv)&!awRjSawd9*`#0?C2@EzMj8u<uJ5RmbjQrquJu3x,k>uq@_+=ayb^|W~ARkEOuN]k@7dhzV^X/X&a-#zRzSb`zXcJzTT#2WkVKvDBzW!%FzY9;5bbzWjQrquJu3Jw3%!b`zU=ayb^zQd:#X(T-a!6Vyywxh}=b]{Jg=u1RiAdGp~qHtzv!w(wA+a+a;<!aJaYai'anasb(=azRmV:Cbb{MLq2vb!%')RjuRjrRjtRjqx3jnqCw3!%')Rk(Rk+Rk&Rk)Lq2vb!%')Rj{RjxRjzRjwLq2vb!%')RjsRjpRjfRjex3jcqCw3!%')Rk'Rk*RjkRjl9<CbbzfOu4ARhxLq2vb!%')RjyRjvRjhRjgx=joq*uKvb!%')+-Rk.Rk%Rj~Rk-Rk#Rj}x=jdq*uKvb!%')+-Rk,Rk!Rj|RjmRjjRjidAq&qKs@uAv8Aa.'*-a@a&0!aM@a5[y73Dsy3Ds|3Dt):wxgI2sHJwJZt.~Gqxwsf0ikrzt}Rl0Jvy_[xj~HqzKv_A|D!&WfP8axRoVcf,U#k(v]v+ueunaXRf1Ju}'!g8u#Ri=jQw!sCunLprq>!,')~<5qeGzq9F{W=c##%s5au:5aU3CBE|;d4#X(D!a&6Vygx(b;#(=]ed?C2F{N<capoq2r[a&!aPa9,'Pw;5s:@@=I|,55w_h|@@=IzcP~=x'fCqB_2Wl2>aU@@=I|1OuNBc1Z+jTqIsBv=Wlc~Cw`fl2WlZ~AcTa%!Z+jTqIsBv=Wlb~Cw`fh2WlYk+uNqJsBv=WlSg,u3dca3#UXaMYa)TaB-=cM|7T#<bI}l5@B932:aV2G{BOuNBJq:|M!5Ezt=<B=C@a^<B57@2F{v>cB{/T#=ay<bI{3Jv6!a.6BKq0ah&+!5E}HP~Ef{978BaU@@=Iza<7d#.Y#978BaU@@=IzH~AJq0!(@@=IzG978BaU@@=IzFe,aU*Y&^^^bvJb,b:bFad!a,c2Ta>aL.bo6!a#CbTa'T#Re{2Wlh2@G{yg6t~Ro_NvdRfticuRQRllJv3&!x&c|zs@Jw3!%RflwpfkRlpKuL;%(!Re<@G|C2GzdhIvuBwgjAg-u0RjAKQB%!(GzZ@G|5NuuRl7d='T+Y#Vy[g<v~Rm!==G|>JvA!)@wma=]m1ifuaw&RmnLs@vT'!|/+[y,g:v>ReTJw1!#qX=x!eC{bLu+wT&)ZtZauq_~Graci&U#F|89:r_Lupvq!.)&2RlG8RfaC=x!eF{_h?rpWlmd&'!#X|&]k::xJey#`'T|+<E|&2@H|%dE#(^,g;u.RiEg6vjRiC9xCkA{O|zY#g=ucRmXKs0@!&*@G|m@awRknJuh!,3d(}gY}eJvj!%Rm):Jw3!%Rm+Rm-Ls0w(&!a(a#@b[|6cZ#X'7RkxWgAOu4ARn'dH'U#Y*Vz-Wm'CARm}d]*#a%^a*T'aK!a<9bV{PC=p*Jw4!&SgxcbB5r]idw(wBRmF7xFkt#&`(Rm/Rm8E|!JuY_9:Rl5=wrgr2:bbxd@xXfB(a*#T+!.X0X1Ta/a'T&RlDRfL>RlyARl9b[z[>RfZ:RlL:RfRwlg/ARl;9;RlxKv,A/!%7s69<74=BA5ba{-8Bde#`a<XaKYa1,a'P~=wxfB2bZ}}?C972@@=I}r8@55B9;5bb}G978B2@@=aybb}3j3vLv;<Jw3&!>Rfk=ayb^}4~Ad1#`*@@=aybb{w2@>==<bbz]dx+UY#^UaF!a9!bB'Ya1.!ajXa#%olRhD[y=3Dt#Ov5BrHKuMB%!(Rf^Wep~HrJwkiQjKr|~FRg)Ku+D#'!t5~GrF~?rDdV)UY,Z/_7RkuG{<~BrBg,rlsO:235B@bX}|d?a1!#`(6Vyn5@d##Y+jTv|vV~EfIj]uNpn~FRfH7Lq2vb1!a9-978BaU@@=Iz9978BbU}#~AJq0!(@@=Iz8978BaU@@=Iz7~AJQ|}!978BbU}!JvkaK!AdUa21-U#`a+(g/vsRn~Ou!5RPj:rmu9WhOjXuvvNr}:RhAj^v(pyw8unRn[kPr}p|u7vwv]RiSBd;pppzq@qHQa?(b.!a.a`@.|xa(hFv;Wiyj5uuv-7Riw~Cw`fg2WlU978BbU|wOuNBJqG!(P~EfD~CRlQcZ#X,k)u3vWs@u2]ksg;wEx'f@q1_2Wg.j]uNpn~FRfqJv]!15x'h{qG!(@@=IzK~CRl^j6v(us5x4i,#T(2WmY?C2F{1>Kq<aj1!*jTqIsBv=Wld~Cw`fj2Wl[j`v0u*~>RlT=c>Z,k#u3vWs@u2]kq<c1Z+jTqIsBv=Wle~Cw`fn2Wl]dn1#c(a(b^a2!b/bAT(bj!aDa7bu,a_a{c0!2T0g:v>ReD2@G{42@G{5~DpM~<5rc=Bx6i>{RT#RnI@zCx]y]z:2Jv[!zr5Awyk]9]k]dD(Y+X#6Vz.g=wKtgwhaCwgmTWj2Lu,w%_+/[y-B;b^xeg3u3Rj-2@bX{*KrJ<!+'@Wg(g?QRlC@Jv`!%b[zIwsfII}8JQ_@w|kW|=Jv(%!AqcOuNBJvEzh!bYzjLs@wP#(0!oy@>RkdJwMZtc3Dtd@BcG#T'9bWxg2@2Fznd*#Y+;2x'c}w<zizixNgwa#Z'U+!/!a'!a+w~g~z6wcn{Rn}wcnzRn|5Rh%=]nJg5vuRmvNvdRlvcprJu}w*az*a#!%.a.'Bot9qT]kj@Wg'ay2Gzv@Jv`!%b[zEwsfHI}1;ck#Ux`<Cbbx_Lu+w!a&0*!wko*wwo,So,}6Juqxf!E}PigQuyRm`d3(`#8>Rn%:A5B;bZ~%KvhCa!a2!x>k7#Uxb@b{#xaRk7Jw0!)>wwhlShl}6>wwhmShm}6CJvB!.x'hhvj{!!5Bwkhhbaz}x'hivjz~!5Bwkhibaz|xEhTrNu,v-vpD!a%&/)a3a.,%Ro2t[CE{)@3re9b]{%wjo09:rgc:Z&Ro6=<riifuaw&RmoKrNA!%(Ro4>Ro89;Ri`dSaL'UYzxZb)7Rka3xRhT&!,!#^1U}vbaz{>>@=be}yC@:D5bazzKu+A&!}{?ba}y>>@=be}wxBh[t`u~vJvr!%a!a()a,a0a4RoC=]o;Ju(!%RoGRhdwjh`=]oAg>w#Ro?g5vuRo=NvdRl|Ku]C.!&;RoEJvB!%RoORoMBx'h[v+_?w~h`}~5?w~hd~!xKh]oiptu-utv.vp!#%&a30a@a'a+(a/aOp(o~p!RoDJu(!%RoHRhewjha=]oBNvdRl}g>w#Ro@g5vuRo>c[#X']o<CauRoRAd-#Y':RkpauRoQKu]C.!&;RoFJvB!%RoNRoPBx'h]v+_?w~ha}t5?w~he}ue!/UbhYacXaW^Tc&a;b:a-c/#b&aja1(!cL+!bKbt!bmcRc9aIc?8[yW3Dtt94Rg`Jv}!&SiRMzBhEebShEMNuPRe>x7gL#TzuwjirRipc<Z&>on;>z=h-MSh.Mwqczx'a7vj&!>Re4@=ResJt__NuPRi*NuPRi)j]uNr|~FRfzKrJ>_+@Wfy@Wf]2WocKrJ<!+'@Wg%g/QRl@@Jv`!&awRl<wsfFIzgLu(w*!.*&ShBMwvhIRhI9;RhNx1hK'!#Sn]Mx1hK~0!#:2<H~7cNu+w7D*'1ZtW>Rn1~?rOc:Z&Rn2=<rQ<7wjh&=BSnLMc]#X(6Vz)w[b=a!U#9wzgMc3#&(RgMRitRis<x,gKt`ax!&+SioM=BSilMc3#&(RgKRinRimKurB,!&SiQMzBhDebShDM6BJQ!(P~Efx978B2@@=I}WLrJw!!,a*&@G}O@9wkibRid@@x'fKwC!&SlDMSfLMjUv~Q~EfKKv3@a+!(hFv-]mpx/hYZ(C5RiWz<o/MwkhY?So/M@x,gbvfB*&!SgEM:SoeeehFu3:Rgbda(,^TZa)X/7Sg[eb:2RgI~BrMC@wgkc:wwkcRerx3h(uUvK!&*,SnOM4Sh*MArRg;wHRh(x=h;rJvPwI!a4',a'0@Wg&=BSh/Mg>w=Rh=g3w*wwgGRgGcW(X#;Sg}M2Gzk@Jv`!&awRl=wsfGIz`dKZ*T'Y-:RhR7RhQg5u-p`j6v(us5d,#Y+~Awkia?RicOuNBwkibba}Ld6p~tyu_vbAa'a+!a/'a3aEa8a!>Sh,ebJv{!&Sh@ebSaReb9;SgwebNuPRi(NvdRl)NuPRi'hHu^<Rm^Jvv_@Wl(g;u1Si/ebKu'B&!*Sh?eb@Wl'z@aPeb95Si.ebcpputyvjB)!,&a+0a%ShAMWeK@G}C@WfJ9;RhMwvhH9w{ia}ix,hJvRA1(!zAn[MRhHx1hJ~*!#hFv(BSn[MBJQ!(@@=I~'978B2@@=I}2db.Ua<'X}+T#a0XaG2G}E;wkg|wuh!Rh!x,hZu,@)!&So0MVy)C5RiXACJvB!&5RiY5RiZg8w)cG}*T#2@bU}=KsA>(!a.3wkhZba~(x,h^u(A!&(SoCMRhb5Bz=h[eb?w~hb~6x,h_u(A!&(SoDMRhc5Bz=h]eb?w~hc~6e)aA1T#T,^^^c-bMb&blcPaP(a/!0!bA=b5c@a(!bfbrc#2afwmhARnjwchORnp2Wlf3DtsNvdRl-2@wpa<]m0bx(#:awRk2@Jw3!%RfhwpfgRlnKQB%!(G{V@G|'NuuRl6d='T+Y#VyUg<v~Rl~==G|<Jv+'!aYShC}6@B<5?ba~8@Jw3'!g2QRljhLrpWlOd+#Y'g.w'rIg>w*wgj@g-u0Rj@Lu+wT&)ZtUauq]~GrGci&U#F|39:rELrNvj!.%*RhCwunfw~nf~:9;Ri]>wtnhg;wHRnhx3hDs@v~!/+'@Wfr@9RkSNu&Rlo=@<5GzoKs0@_+@Wl+@awRkmJuh!-3d(}pY#qWJvj!%Rm(:Jw3!%Rm,Rm*de&!1U-U#`)Re;@G|.@9Ri82@wjfvRlq=@<5GzpLvOvr!).&2RlF8Rf`C=x!eE{.Jw3_g2QRlkhLrpWlPde(!#U{s,UXa*Ta'[y'g:v>ReS;x0PZ&RnlRnn~HrKJw1}f!=x!eB|2w]aP(#Xa&a*Ta.Ua2a7=]iOd'#Y&Ro&WnWg;u.RiDg6vjRiBNvdRlzhNvj]nYJuW_2Wm3x)kFze{9d])!a.!,Y01!#&aC!a3RndC=ox~BrC@2b^{pg,rlse7x'ksuq!%Rm.E{xidw(wBRmGx9o+)X#wwo-So-}69:Rl4@xSf@a#XZ'X)X,Ta(/ARl8b[xc>RfY:RlI:RfQwlg.ARl:9;Rlwdn'#^XafaQa1X1TaHTa)@b[{zcZ#X'7RkwWg@Ou4ARn&x)kG#{,g7u/RkGdH'U#Y*Vz'Wm&CARm|bx#(A]gUbUzJj9Q~=d,#Y(56H}l978H{U7d,0#U*2>ABb_xZ978BbU{e~AJQ{g!978BbU{hxMh?ad{oUYZ.x1h?{l!#:2<H{mx3n[t{vl!,&a%3Ro(z=iS}6ARnr=Bwsn^wvn`Rnbd`*T}B0!#^X'BG{c9b]{a>>@=be}F?JvS!&BG{d7BG}(Bde#`a1X,Ya@!a'P~=wxf@2bZ}I56B2@@=aybb}08@55B9;5bb}<j3vLv;<Jw3&!>Rfg=ayb^}&OuNBKuLA!)a!P~=x#fD{f2@>==<bbzl?C972@@=Ix^d6rSu,v7w*C(0a)a6#B+a%!sQ[y?3Dt%3[xn~<5rLOu!5p@Ku+D#'!t7~GrP~?rNKvlaya7'!h+v-5qMg=t|cd,U#5AAaa5Abb{S@52B5@a[@52B5Gx[iXueu;d<#`a(!/549C;ag>23ExY5@Dah89b^~689Jv)!~2b[~1Lv'w(%*!a#bX|aPrmawRe]keu7uhv-q6rxu,q`xTo]/a5aU!bNaDXbi!b-!ao!b<bwA!#5@B932:aV2G|:d-)Y#hJrL>RhG<7@C5<H|_=Cau:5aj5@B932:bJ|ng>vIbs)#?C2F|9jPv0w.vISh-MKvUaz(.!9ABbb|[5;5<H|Eg>unwfh;9:4E|YjQsBt|vjx'hYq3!(?C2F|J:2<BaY?C2F|GOu!5x,g|p{ah!-(?C2F|c9:4E|OjXuvvNr}:Rh&i[w*t|cd+U#jJvsu)vsSn~Mkfrmu9p}u7vwv]So!McW#Xa!ax5@A5aY:5;5<H|>kJv~vYrquJu3x4ib#T)2@SmZM?C2F|Bj:rmu9@xPhI(a*a#U#`a3-5Abb|L~@:RhK9:4E|0@52B5G|#C::aY?C2F|-:2<BaY?C2F|.5Jvk!a)javYrquJu3x4ia#T)2@SmYM?C2F|HAxPhH(!a#U#`a*-5Abb|4~@:RhJ9:4E|R@52B5G|F:2<BaY?C2F|Sc^#Xa2j=Qq5CJvB!-g<v{z;hhM?C2F|Zi[vrv{z;hiM?C2F|XKsA>!a)-g<v{z;h[eb?C2F|]i[vrv{z;h]eb?C2F|^iZu.vix,hZq3ah!.(?C2F|QOu!5ShXM:2<BaY?C2F|P", 13494, 2713, 49, 25, 61);
});
// node_modules/sanitize-html/node_modules/htmlparser2/node_modules/entities/dist/generated/decode-data-xml.js
var xmlDecodeTree;
var init_decode_data_xml = __esmMin(() => {
	xmlDecodeTree = /* #__PURE__ */ new Uint16Array([
		512,
		26465,
		29036,
		7,
		0,
		2,
		4,
		116,
		24638,
		116,
		24636,
		8693,
		29807,
		24610,
		621,
		1,
		0,
		0,
		3,
		112,
		24614,
		111,
		115,
		24615
	]);
});
// node_modules/sanitize-html/node_modules/htmlparser2/node_modules/entities/dist/internal/bin-trie-flags.js
var BinTrieFlags;
var init_bin_trie_flags = __esmMin(() => {
	(function(BinTrieFlags) {
		BinTrieFlags[BinTrieFlags["VALUE_LENGTH"] = 49152] = "VALUE_LENGTH";
		BinTrieFlags[BinTrieFlags["FLAG13"] = 8192] = "FLAG13";
		BinTrieFlags[BinTrieFlags["BRANCH_LENGTH"] = 8064] = "BRANCH_LENGTH";
		BinTrieFlags[BinTrieFlags["JUMP_TABLE"] = 127] = "JUMP_TABLE";
		/** Bits 12..0: the inline value of a VALUE_LENGTH = 1 header word. */
		BinTrieFlags[BinTrieFlags["VALUE_MASK"] = 8191] = "VALUE_MASK";
	})(BinTrieFlags || (BinTrieFlags = {}));
});
// node_modules/sanitize-html/node_modules/htmlparser2/node_modules/entities/dist/decode.js
/**
* Unsigned subtraction trick: (code - lo) >>> 0 wraps negatives to large
* values, so a single `<=` covers the entire [lo..hi] range check.
* @param code Code point to check.
*/
function isNumber$1(code) {
	return code - CharCodes$1.ZERO >>> 0 <= 9;
}
function isHexadecimalCharacter(code) {
	return (code | TO_LOWER_BIT$1) - CharCodes$1.LOWER_A >>> 0 <= 5;
}
function isAlpha(code) {
	return (code | TO_LOWER_BIT$1) - CharCodes$1.LOWER_A >>> 0 <= 25;
}
/**
* Checks if the given character is a valid end character for an entity in an attribute.
*
* Attribute values that aren't terminated properly aren't parsed, and shouldn't lead to a parser error.
* See the example in https://html.spec.whatwg.org/multipage/parsing.html#named-character-reference-state
* @param code Code point to check.
*/
function isEntityInAttributeInvalidEnd$1(code) {
	return code === CharCodes$1.EQUALS || isAlpha(code) || isNumber$1(code);
}
/**
* Determines the branch of the current node that is taken given the current
* character. This function is used to traverse the trie.
*
* See `BinTrieFlags` for the branch-data layouts handled here.
* @param decodeTree The trie.
* @param current The current node's header word.
* @param nodeIndex Index of the node's first branch-data word (the header
*   plus any value words have been skipped by the caller).
* @param char The current character.
* @returns The index of the next node, or -1 if no branch is taken.
*/
function determineBranch(decodeTree, current, nodeIndex, char) {
	const branchCount = (current & BinTrieFlags.BRANCH_LENGTH) >> 7;
	const jumpOffset = current & BinTrieFlags.JUMP_TABLE;
	if (jumpOffset) {
		if (branchCount === 0) return char === jumpOffset ? nodeIndex : -1;
		const slot = char - jumpOffset;
		if (slot >>> 0 >= branchCount) return -1;
		const stored = decodeTree[nodeIndex + slot];
		return stored === 0 ? -1 : nodeIndex + branchCount + stored - 1 & 65535;
	}
	if (branchCount === 0) return -1;
	const packedKeySlots = branchCount + 1 >> 1;
	const branchEnd = nodeIndex + packedKeySlots + branchCount;
	for (let index = 0; index < branchCount; index++) {
		const key = decodeTree[nodeIndex + (index >> 1)] >> ((index & 1) << 3) & 255;
		if (key === char) return branchEnd + decodeTree[nodeIndex + packedKeySlots + index] & 65535;
		if (key > char) return -1;
	}
	return -1;
}
var CharCodes$1, TO_LOWER_BIT$1, EntityDecoderState, DecodingMode$1, EntityDecoder;
var init_decode$1 = __esmMin(() => {
	init_decode_codepoint$1();
	init_decode_data_xml();
	init_bin_trie_flags();
	init_decode_data_html$1();
	(function(CharCodes) {
		CharCodes[CharCodes["AMP"] = 38] = "AMP";
		CharCodes[CharCodes["NUM"] = 35] = "NUM";
		CharCodes[CharCodes["SEMI"] = 59] = "SEMI";
		CharCodes[CharCodes["EQUALS"] = 61] = "EQUALS";
		CharCodes[CharCodes["ZERO"] = 48] = "ZERO";
		CharCodes[CharCodes["NINE"] = 57] = "NINE";
		CharCodes[CharCodes["LOWER_A"] = 97] = "LOWER_A";
		CharCodes[CharCodes["LOWER_X"] = 120] = "LOWER_X";
	})(CharCodes$1 || (CharCodes$1 = {}));
	TO_LOWER_BIT$1 = 32;
	(function(EntityDecoderState) {
		EntityDecoderState[EntityDecoderState["EntityStart"] = 0] = "EntityStart";
		EntityDecoderState[EntityDecoderState["NumericStart"] = 1] = "NumericStart";
		EntityDecoderState[EntityDecoderState["NumericDecimal"] = 2] = "NumericDecimal";
		EntityDecoderState[EntityDecoderState["NumericHex"] = 3] = "NumericHex";
		EntityDecoderState[EntityDecoderState["NamedEntity"] = 4] = "NamedEntity";
	})(EntityDecoderState || (EntityDecoderState = {}));
	(function(DecodingMode) {
		/** Entities in text nodes that can end with any character. */
		DecodingMode[DecodingMode["Legacy"] = 0] = "Legacy";
		/** Only allow entities terminated with a semicolon. */
		DecodingMode[DecodingMode["Strict"] = 1] = "Strict";
		/** Entities in attributes have limitations on ending characters. */
		DecodingMode[DecodingMode["Attribute"] = 2] = "Attribute";
	})(DecodingMode$1 || (DecodingMode$1 = {}));
	EntityDecoder = class {
		decodeTree;
		emitCodePoint;
		errors;
		/** The current state of the decoder. */
		state = EntityDecoderState.EntityStart;
		/** Characters that were consumed while parsing an entity. */
		consumed = 1;
		/**
		* The result of the entity.
		*
		* For named entities: the trie index of the best legacy match so far
		* (0 = none). For numeric entities: the accumulated code point.
		*/
		result = 0;
		/** The current index in the decode tree. */
		treeIndex = 0;
		/**
		* Characters consumed since the last recorded legacy match, plus one.
		* Invariant at the top of the `stateNamedEntity` loop: `excess` equals
		* the number of unrecorded consumed characters + 1.
		*/
		excess = 1;
		/** The mode in which the decoder is operating. */
		decodeMode = DecodingMode$1.Strict;
		/** The number of characters that have been consumed in the current run. */
		runConsumed = 0;
		constructor(decodeTree, emitCodePoint, errors) {
			this.decodeTree = decodeTree;
			this.emitCodePoint = emitCodePoint;
			this.errors = errors;
		}
		/**
		* Resets the instance to make it reusable.
		* @param decodeMode Entity decoding mode to use.
		*/
		startEntity(decodeMode) {
			this.decodeMode = decodeMode;
			this.state = EntityDecoderState.EntityStart;
			this.result = 0;
			this.treeIndex = 0;
			this.excess = 1;
			this.consumed = 1;
			this.runConsumed = 0;
		}
		/**
		* Write an entity to the decoder. This can be called multiple times with partial entities.
		* If the entity is incomplete, the decoder will return -1.
		*
		* Mirrors the non-streaming `decodeWithTrie`, but with the ability to stop decoding if the
		* entity is incomplete, and resume when the next string is written.
		* @param input The string containing the entity (or a continuation of the entity).
		* @param offset The offset at which the entity begins. Should be 0 if this is not the first call.
		* @returns The number of characters that were consumed, or -1 if the entity is incomplete.
		*/
		write(input, offset) {
			switch (this.state) {
				case EntityDecoderState.EntityStart:
					if (input.charCodeAt(offset) === CharCodes$1.NUM) {
						this.state = EntityDecoderState.NumericStart;
						this.consumed += 1;
						return this.stateNumericStart(input, offset + 1);
					}
					this.state = EntityDecoderState.NamedEntity;
					return this.stateNamedEntity(input, offset);
				case EntityDecoderState.NumericStart: return this.stateNumericStart(input, offset);
				case EntityDecoderState.NumericDecimal: return this.stateNumericDecimal(input, offset);
				case EntityDecoderState.NumericHex: return this.stateNumericHex(input, offset);
				default: return this.stateNamedEntity(input, offset);
			}
		}
		/**
		* Switches between the numeric decimal and hexadecimal states.
		*
		* Equivalent to the `Numeric character reference state` in the HTML spec.
		* @param input The string containing the entity (or a continuation of the entity).
		* @param offset The current offset.
		* @returns The number of characters that were consumed, or -1 if the entity is incomplete.
		*/
		stateNumericStart(input, offset) {
			if (offset >= input.length) return -1;
			if ((input.charCodeAt(offset) | TO_LOWER_BIT$1) === CharCodes$1.LOWER_X) {
				this.state = EntityDecoderState.NumericHex;
				this.consumed += 1;
				return this.stateNumericHex(input, offset + 1);
			}
			this.state = EntityDecoderState.NumericDecimal;
			return this.stateNumericDecimal(input, offset);
		}
		/**
		* Parses a hexadecimal numeric entity.
		*
		* Equivalent to the `Hexademical character reference state` in the HTML
		* spec. Digit parsing matches the hex loop in `parseNumericEntity`.
		* The accumulated value is preserved for numeric validation callbacks.
		* @param input The string containing the entity (or a continuation of the entity).
		* @param offset The current offset.
		* @returns The number of characters that were consumed, or -1 if the entity is incomplete.
		*/
		stateNumericHex(input, offset) {
			const inputLength = input.length;
			let { result } = this;
			let { consumed } = this;
			while (offset < inputLength) {
				const char = input.charCodeAt(offset);
				if (isNumber$1(char) || isHexadecimalCharacter(char)) {
					const digit = char <= CharCodes$1.NINE ? char - CharCodes$1.ZERO : (char | TO_LOWER_BIT$1) - CharCodes$1.LOWER_A + 10;
					result = result * 16 + digit;
					consumed += 1;
					offset += 1;
				} else {
					this.result = result;
					this.consumed = consumed;
					return this.emitNumericEntity(char, 3);
				}
			}
			this.result = result;
			this.consumed = consumed;
			return -1;
		}
		/**
		* Parses a decimal numeric entity.
		*
		* Equivalent to the `Decimal character reference state` in the HTML
		* spec. Digit parsing matches the decimal loop in `parseNumericEntity`.
		* The accumulated value is preserved for numeric validation callbacks.
		* @param input The string containing the entity (or a continuation of the entity).
		* @param offset The current offset.
		* @returns The number of characters that were consumed, or -1 if the entity is incomplete.
		*/
		stateNumericDecimal(input, offset) {
			const inputLength = input.length;
			let { result } = this;
			let { consumed } = this;
			while (offset < inputLength) {
				const digit = input.charCodeAt(offset) - CharCodes$1.ZERO;
				if (digit >>> 0 > 9) {
					this.result = result;
					this.consumed = consumed;
					return this.emitNumericEntity(digit + CharCodes$1.ZERO, 2);
				}
				result = result * 10 + digit;
				consumed += 1;
				offset += 1;
			}
			this.result = result;
			this.consumed = consumed;
			return -1;
		}
		/**
		* Validate and emit a numeric entity.
		*
		* Implements the logic from the `Hexademical character reference start
		* state` and `Numeric character reference end state` in the HTML spec.
		* @param lastCp The last code point of the entity. Used to see if the
		*               entity was terminated with a semicolon.
		* @param expectedLength The minimum number of characters that should be
		*                       consumed. Used to validate that at least one digit
		*                       was consumed.
		* @returns The number of characters that were consumed.
		*/
		emitNumericEntity(lastCp, expectedLength) {
			if (this.consumed <= expectedLength) {
				this.errors?.absenceOfDigitsInNumericCharacterReference(this.consumed);
				return 0;
			}
			if (lastCp === CharCodes$1.SEMI) this.consumed += 1;
			else if (this.decodeMode === DecodingMode$1.Strict) return 0;
			this.emitCodePoint((this.decodeTree === xmlDecodeTree ? replaceCodePointXML : replaceCodePoint$1)(this.result), this.consumed);
			if (this.errors) {
				if (lastCp !== CharCodes$1.SEMI) this.errors.missingSemicolonAfterCharacterReference();
				this.errors.validateNumericCharacterReference(this.result);
			}
			return this.consumed;
		}
		/**
		* Flush locally-tracked walk state back to the fields, then emit the
		* recorded legacy match or reject (cold path — at most once per
		* entity). Called after failed navigation (leaf node, branch miss, or
		* compact-run mismatch). In attribute mode, reject if no legacy was
		* recorded at the current node, if we descended past it, or if the
		* pending input character is an invalid attribute terminator.
		* @param consumed Locally-tracked consumed count.
		* @param excess Locally-tracked excess count.
		* @param char Pending input character (may be the mismatching char).
		* @param valueLength Value length at the current trie node.
		*/
		flushAndEmitLegacyOrReject(consumed, excess, char, valueLength) {
			this.consumed = consumed;
			this.excess = excess;
			return this.result === 0 || this.decodeMode === DecodingMode$1.Attribute && (valueLength === 0 || excess > 1 || isEntityInAttributeInvalidEnd$1(char)) ? 0 : this.emitNotTerminatedNamedEntity();
		}
		/**
		* Parses a named entity.
		*
		* Equivalent to the `Named character reference state` in the HTML spec.
		* @param input The string containing the entity (or a continuation of the entity).
		* @param offset The current offset.
		* @returns The number of characters that were consumed, or -1 if the entity is incomplete.
		*/
		stateNamedEntity(input, offset) {
			const { decodeTree } = this;
			const inputLength = input.length;
			const isStrict = this.decodeMode === DecodingMode$1.Strict;
			let { treeIndex } = this;
			let { excess } = this;
			let { consumed } = this;
			let current = decodeTree[treeIndex];
			while (offset < inputLength) {
				while ((current & (BinTrieFlags.VALUE_LENGTH | BinTrieFlags.FLAG13)) === 0 && (current & BinTrieFlags.JUMP_TABLE) !== 0) {
					const char = input.charCodeAt(offset);
					const jumpOffset = current & BinTrieFlags.JUMP_TABLE;
					const branchCount = (current & BinTrieFlags.BRANCH_LENGTH) >> 7;
					if (branchCount === 0) {
						if (char !== jumpOffset) return this.flushAndEmitLegacyOrReject(consumed, excess, char, 0);
						treeIndex += 1;
					} else {
						const slot = char - jumpOffset;
						if (slot >>> 0 >= branchCount) return this.flushAndEmitLegacyOrReject(consumed, excess, char, 0);
						const stored = decodeTree[treeIndex + 1 + slot];
						if (stored === 0) return this.flushAndEmitLegacyOrReject(consumed, excess, char, 0);
						treeIndex = treeIndex + branchCount + stored & 65535;
					}
					current = decodeTree[treeIndex];
					offset += 1;
					excess += 1;
					if (offset >= inputLength) break;
				}
				if (offset >= inputLength) break;
				if ((current & (BinTrieFlags.VALUE_LENGTH | BinTrieFlags.FLAG13)) === BinTrieFlags.FLAG13) {
					const runLength = (current & BinTrieFlags.BRANCH_LENGTH) >> 7;
					let { runConsumed } = this;
					if (runConsumed === 0) {
						const char = input.charCodeAt(offset);
						if (char !== (current & BinTrieFlags.JUMP_TABLE)) return this.flushAndEmitLegacyOrReject(consumed, excess, char, 0);
						offset += 1;
						excess += 1;
						runConsumed = 1;
					}
					while (runConsumed < runLength) {
						if (offset >= inputLength) {
							this.treeIndex = treeIndex;
							this.excess = excess;
							this.consumed = consumed;
							this.runConsumed = runConsumed;
							return -1;
						}
						const charIndexInPacked = runConsumed - 1;
						const expectedChar = decodeTree[treeIndex + 1 + (charIndexInPacked >> 1)] >> ((charIndexInPacked & 1) << 3) & 255;
						const char = input.charCodeAt(offset);
						if (char !== expectedChar) {
							this.runConsumed = 0;
							return this.flushAndEmitLegacyOrReject(consumed, excess, char, 0);
						}
						offset += 1;
						excess += 1;
						runConsumed += 1;
					}
					this.runConsumed = 0;
					treeIndex += 1 + (runLength >> 1);
					current = decodeTree[treeIndex];
					continue;
				}
				const valueLength = current >>> 14;
				const char = input.charCodeAt(offset);
				if (valueLength !== 0) {
					if (!isStrict && (current & BinTrieFlags.FLAG13) === 0) {
						this.result = treeIndex;
						consumed += excess - 1;
						excess = 1;
					}
					if (char === CharCodes$1.SEMI) return this.emitNamedEntityData(treeIndex, valueLength, consumed + excess);
					if (valueLength === 1) return this.flushAndEmitLegacyOrReject(consumed, excess, char, valueLength);
				}
				const next = determineBranch(decodeTree, current, treeIndex + (valueLength || 1), char);
				if (next < 0) return this.flushAndEmitLegacyOrReject(consumed, excess, char, valueLength);
				treeIndex = next;
				current = decodeTree[treeIndex];
				offset += 1;
				excess += 1;
			}
			if (!isStrict && current >>> 14 !== 0 && (current & BinTrieFlags.FLAG13) === 0) {
				this.result = treeIndex;
				consumed += excess - 1;
				excess = 1;
			}
			this.treeIndex = treeIndex;
			this.excess = excess;
			this.consumed = consumed;
			return -1;
		}
		/**
		* Emit a named entity that was not terminated with a semicolon.
		* @returns The number of characters consumed.
		*/
		emitNotTerminatedNamedEntity() {
			const { result, decodeTree } = this;
			const valueLength = decodeTree[result] >>> 14;
			this.emitNamedEntityData(result, valueLength, this.consumed);
			this.errors?.missingSemicolonAfterCharacterReference();
			return this.consumed;
		}
		/**
		* Emit a named entity.
		* @param result The index of the entity in the decode tree.
		* @param valueLength Encoded value length (header plus any value words).
		* @param consumed The number of characters consumed.
		* @returns The number of characters consumed.
		*/
		emitNamedEntityData(result, valueLength, consumed) {
			const { decodeTree } = this;
			this.emitCodePoint(valueLength === 1 ? decodeTree[result] & BinTrieFlags.VALUE_MASK : decodeTree[result + 1], consumed);
			if (valueLength === 3) this.emitCodePoint(decodeTree[result + 2], consumed);
			return consumed;
		}
		/**
		* Signal to the parser that the end of the input was reached.
		*
		* Remaining data will be emitted and relevant errors will be produced.
		* @returns The number of characters consumed.
		*/
		end() {
			switch (this.state) {
				case EntityDecoderState.NamedEntity: return this.result !== 0 && (this.decodeMode !== DecodingMode$1.Attribute || this.result === this.treeIndex) ? this.emitNotTerminatedNamedEntity() : 0;
				case EntityDecoderState.NumericDecimal: return this.emitNumericEntity(0, 2);
				case EntityDecoderState.NumericHex: return this.emitNumericEntity(0, 3);
				case EntityDecoderState.NumericStart:
					this.errors?.absenceOfDigitsInNumericCharacterReference(this.consumed);
					return 0;
				default: return 0;
			}
		}
	};
});
// node_modules/sanitize-html/node_modules/htmlparser2/dist/Tokenizer.js
function isWhitespace(c) {
	return c === CharCodes.Space || c === CharCodes.NewLine || c === CharCodes.Tab || c === CharCodes.FormFeed || c === CharCodes.CarriageReturn;
}
function isEndOfTagSection(c) {
	return c === CharCodes.Slash || c === CharCodes.Gt || isWhitespace(c);
}
function isASCIIAlpha(c) {
	return c >= CharCodes.LowerA && c <= CharCodes.LowerZ || c >= CharCodes.UpperA && c <= CharCodes.UpperZ;
}
var CharCodes, State, QuoteType, Sequences, specialStartSequences, Tokenizer;
var init_Tokenizer = __esmMin(() => {
	init_decode$1();
	(function(CharCodes) {
		CharCodes[CharCodes["Tab"] = 9] = "Tab";
		CharCodes[CharCodes["NewLine"] = 10] = "NewLine";
		CharCodes[CharCodes["FormFeed"] = 12] = "FormFeed";
		CharCodes[CharCodes["CarriageReturn"] = 13] = "CarriageReturn";
		CharCodes[CharCodes["Space"] = 32] = "Space";
		CharCodes[CharCodes["ExclamationMark"] = 33] = "ExclamationMark";
		CharCodes[CharCodes["Number"] = 35] = "Number";
		CharCodes[CharCodes["Amp"] = 38] = "Amp";
		CharCodes[CharCodes["SingleQuote"] = 39] = "SingleQuote";
		CharCodes[CharCodes["DoubleQuote"] = 34] = "DoubleQuote";
		CharCodes[CharCodes["Dash"] = 45] = "Dash";
		CharCodes[CharCodes["Slash"] = 47] = "Slash";
		CharCodes[CharCodes["Zero"] = 48] = "Zero";
		CharCodes[CharCodes["Nine"] = 57] = "Nine";
		CharCodes[CharCodes["Semi"] = 59] = "Semi";
		CharCodes[CharCodes["Lt"] = 60] = "Lt";
		CharCodes[CharCodes["Eq"] = 61] = "Eq";
		CharCodes[CharCodes["Gt"] = 62] = "Gt";
		CharCodes[CharCodes["Questionmark"] = 63] = "Questionmark";
		CharCodes[CharCodes["UpperA"] = 65] = "UpperA";
		CharCodes[CharCodes["LowerA"] = 97] = "LowerA";
		CharCodes[CharCodes["UpperF"] = 70] = "UpperF";
		CharCodes[CharCodes["LowerF"] = 102] = "LowerF";
		CharCodes[CharCodes["UpperZ"] = 90] = "UpperZ";
		CharCodes[CharCodes["LowerZ"] = 122] = "LowerZ";
		CharCodes[CharCodes["LowerX"] = 120] = "LowerX";
		CharCodes[CharCodes["OpeningSquareBracket"] = 91] = "OpeningSquareBracket";
	})(CharCodes || (CharCodes = {}));
	(function(State) {
		State[State["Text"] = 1] = "Text";
		State[State["BeforeTagName"] = 2] = "BeforeTagName";
		State[State["InTagName"] = 3] = "InTagName";
		State[State["InSelfClosingTag"] = 4] = "InSelfClosingTag";
		State[State["BeforeClosingTagName"] = 5] = "BeforeClosingTagName";
		State[State["InClosingTagName"] = 6] = "InClosingTagName";
		State[State["AfterClosingTagName"] = 7] = "AfterClosingTagName";
		State[State["BeforeAttributeName"] = 8] = "BeforeAttributeName";
		State[State["InAttributeName"] = 9] = "InAttributeName";
		State[State["AfterAttributeName"] = 10] = "AfterAttributeName";
		State[State["BeforeAttributeValue"] = 11] = "BeforeAttributeValue";
		State[State["InAttributeValueDq"] = 12] = "InAttributeValueDq";
		State[State["InAttributeValueSq"] = 13] = "InAttributeValueSq";
		State[State["InAttributeValueNq"] = 14] = "InAttributeValueNq";
		State[State["BeforeDeclaration"] = 15] = "BeforeDeclaration";
		State[State["InDeclaration"] = 16] = "InDeclaration";
		State[State["InProcessingInstruction"] = 17] = "InProcessingInstruction";
		State[State["BeforeComment"] = 18] = "BeforeComment";
		State[State["CDATASequence"] = 19] = "CDATASequence";
		State[State["DeclarationSequence"] = 20] = "DeclarationSequence";
		State[State["InSpecialComment"] = 21] = "InSpecialComment";
		State[State["InCommentLike"] = 22] = "InCommentLike";
		State[State["SpecialStartSequence"] = 23] = "SpecialStartSequence";
		State[State["InSpecialTag"] = 24] = "InSpecialTag";
		State[State["InPlainText"] = 25] = "InPlainText";
		State[State["InEntity"] = 26] = "InEntity";
	})(State || (State = {}));
	(function(QuoteType) {
		QuoteType[QuoteType["NoValue"] = 0] = "NoValue";
		QuoteType[QuoteType["Unquoted"] = 1] = "Unquoted";
		QuoteType[QuoteType["Single"] = 2] = "Single";
		QuoteType[QuoteType["Double"] = 3] = "Double";
	})(QuoteType || (QuoteType = {}));
	Sequences = {
		Empty: /* @__PURE__ */ new Uint8Array(0),
		Cdata: new Uint8Array([
			67,
			68,
			65,
			84,
			65,
			91
		]),
		CdataEnd: new Uint8Array([
			93,
			93,
			62
		]),
		CommentEnd: new Uint8Array([
			45,
			45,
			33,
			62
		]),
		Doctype: new Uint8Array([
			100,
			111,
			99,
			116,
			121,
			112,
			101
		]),
		IframeEnd: new Uint8Array([
			60,
			47,
			105,
			102,
			114,
			97,
			109,
			101
		]),
		NoembedEnd: new Uint8Array([
			60,
			47,
			110,
			111,
			101,
			109,
			98,
			101,
			100
		]),
		NoframesEnd: new Uint8Array([
			60,
			47,
			110,
			111,
			102,
			114,
			97,
			109,
			101,
			115
		]),
		Plaintext: new Uint8Array([
			60,
			47,
			112,
			108,
			97,
			105,
			110,
			116,
			101,
			120,
			116
		]),
		ScriptEnd: new Uint8Array([
			60,
			47,
			115,
			99,
			114,
			105,
			112,
			116
		]),
		StyleEnd: new Uint8Array([
			60,
			47,
			115,
			116,
			121,
			108,
			101
		]),
		TitleEnd: new Uint8Array([
			60,
			47,
			116,
			105,
			116,
			108,
			101
		]),
		TextareaEnd: new Uint8Array([
			60,
			47,
			116,
			101,
			120,
			116,
			97,
			114,
			101,
			97
		]),
		XmpEnd: new Uint8Array([
			60,
			47,
			120,
			109,
			112
		])
	};
	specialStartSequences = /* @__PURE__ */ new Map([
		[Sequences.IframeEnd[2], Sequences.IframeEnd],
		[Sequences.NoembedEnd[2], Sequences.NoembedEnd],
		[Sequences.Plaintext[2], Sequences.Plaintext],
		[Sequences.ScriptEnd[2], Sequences.ScriptEnd],
		[Sequences.TitleEnd[2], Sequences.TitleEnd],
		[Sequences.XmpEnd[2], Sequences.XmpEnd]
	]);
	Tokenizer = class {
		cbs;
		/** The current state the tokenizer is in. */
		state = State.Text;
		/** The read buffer. */
		buffer = "";
		/** The beginning of the section that is currently being read. */
		sectionStart = 0;
		/** The index within the buffer that we are currently looking at. */
		index = 0;
		/** The start of the last entity. */
		entityStart = 0;
		/** Some behavior, eg. when decoding entities, is done while we are in another state. This keeps track of the other state type. */
		baseState = State.Text;
		/** For special parsing behavior inside of script and style tags. */
		isSpecial = false;
		/** Indicates whether the tokenizer has been paused. */
		running = true;
		/** The offset of the current buffer. */
		offset = 0;
		xmlMode;
		decodeEntities;
		recognizeSelfClosing;
		entityDecoder;
		constructor({ xmlMode = false, decodeEntities = true, recognizeSelfClosing = xmlMode }, cbs) {
			this.cbs = cbs;
			this.xmlMode = xmlMode;
			this.decodeEntities = decodeEntities;
			this.recognizeSelfClosing = recognizeSelfClosing;
			this.entityDecoder = new EntityDecoder(xmlMode ? xmlDecodeTree : htmlDecodeTree, (cp, consumed) => this.emitCodePoint(cp, consumed));
		}
		reset() {
			this.state = State.Text;
			this.buffer = "";
			this.sectionStart = 0;
			this.index = 0;
			this.baseState = State.Text;
			this.isSpecial = false;
			this.currentSequence = Sequences.Empty;
			this.sequenceIndex = 0;
			this.running = true;
			this.offset = 0;
		}
		write(chunk) {
			this.offset += this.buffer.length;
			this.buffer = chunk;
			this.parse();
		}
		end() {
			if (this.running) this.finish();
		}
		pause() {
			this.running = false;
		}
		resume() {
			this.running = true;
			if (this.index < this.buffer.length + this.offset) this.parse();
		}
		stateText(c) {
			if (c === CharCodes.Lt || !this.decodeEntities && this.fastForwardTo(CharCodes.Lt)) {
				if (this.index > this.sectionStart) this.cbs.ontext(this.sectionStart, this.index);
				this.state = State.BeforeTagName;
				this.sectionStart = this.index;
			} else if (this.decodeEntities && c === CharCodes.Amp) this.startEntity();
		}
		currentSequence = Sequences.Empty;
		sequenceIndex = 0;
		enterTagBody() {
			if (this.currentSequence === Sequences.Plaintext) {
				this.currentSequence = Sequences.Empty;
				this.state = State.InPlainText;
			} else if (this.isSpecial) {
				this.state = State.InSpecialTag;
				this.sequenceIndex = 0;
			} else this.state = State.Text;
		}
		/**
		* Match the opening tag name against an HTML text-only tag sequence.
		*
		* Some tags share an initial prefix (`script`/`style`, `title`/`textarea`,
		* `noembed`/`noframes`), so we may switch to an alternate sequence at the
		* first distinguishing byte.  On a successful full match we fall back to
		* the normal tag-name state; a later `>` will enter raw-text, RCDATA, or
		* plaintext mode based on `currentSequence` / `isSpecial`.
		* @param c Current character code point.
		*/
		stateSpecialStartSequence(c) {
			const lower = c | 32;
			if (this.sequenceIndex < this.currentSequence.length) {
				if (lower === this.currentSequence[this.sequenceIndex]) {
					this.sequenceIndex++;
					return;
				}
				if (this.sequenceIndex === 3) {
					if (this.currentSequence === Sequences.ScriptEnd && lower === Sequences.StyleEnd[3]) {
						this.currentSequence = Sequences.StyleEnd;
						this.sequenceIndex = 4;
						return;
					}
					if (this.currentSequence === Sequences.TitleEnd && lower === Sequences.TextareaEnd[3]) {
						this.currentSequence = Sequences.TextareaEnd;
						this.sequenceIndex = 4;
						return;
					}
				} else if (this.sequenceIndex === 4 && this.currentSequence === Sequences.NoembedEnd && lower === Sequences.NoframesEnd[4]) {
					this.currentSequence = Sequences.NoframesEnd;
					this.sequenceIndex = 5;
					return;
				}
			} else if (isEndOfTagSection(c)) {
				this.sequenceIndex = 0;
				this.state = State.InTagName;
				this.stateInTagName(c);
				return;
			}
			this.isSpecial = false;
			this.currentSequence = Sequences.Empty;
			this.sequenceIndex = 0;
			this.state = State.InTagName;
			this.stateInTagName(c);
		}
		stateCDATASequence(c) {
			if (c === Sequences.Cdata[this.sequenceIndex]) {
				if (++this.sequenceIndex === Sequences.Cdata.length) {
					this.state = State.InCommentLike;
					this.currentSequence = Sequences.CdataEnd;
					this.sequenceIndex = 0;
					this.sectionStart = this.index + 1;
				}
			} else {
				this.sequenceIndex = 0;
				if (this.xmlMode) {
					this.state = State.InDeclaration;
					this.stateInDeclaration(c);
				} else {
					this.state = State.InSpecialComment;
					this.stateInSpecialComment(c);
				}
			}
		}
		/**
		* When we wait for one specific character, we can speed things up
		* by skipping through the buffer until we find it.
		* @param c Current character code point.
		* @returns Whether the character was found.
		*/
		fastForwardTo(c) {
			while (++this.index < this.buffer.length + this.offset) if (this.buffer.charCodeAt(this.index - this.offset) === c) return true;
			this.index = this.buffer.length + this.offset - 1;
			return false;
		}
		/**
		* Emit a comment token and return to the text state.
		* @param offset Number of characters in the end sequence that have already been matched.
		*/
		emitComment(offset) {
			this.cbs.oncomment(this.sectionStart, this.index, offset);
			this.sequenceIndex = 0;
			this.sectionStart = this.index + 1;
			this.state = State.Text;
		}
		/**
		* Comments and CDATA end with `-->` and `]]>`.
		*
		* Their common qualities are:
		* - Their end sequences have a distinct character they start with.
		* - That character is then repeated, so we have to check multiple repeats.
		* - All characters but the start character of the sequence can be skipped.
		* @param c Current character code point.
		*/
		stateInCommentLike(c) {
			if (!this.xmlMode && this.currentSequence === Sequences.CommentEnd && this.sequenceIndex <= 1 && this.index === this.sectionStart + this.sequenceIndex && c === CharCodes.Gt) this.emitComment(this.sequenceIndex);
			else if (this.currentSequence === Sequences.CommentEnd && this.sequenceIndex === 2 && c === CharCodes.Gt) this.emitComment(2);
			else if (this.currentSequence === Sequences.CommentEnd && this.sequenceIndex === this.currentSequence.length - 1 && c !== CharCodes.Gt) this.sequenceIndex = Number(c === CharCodes.Dash);
			else if (c === this.currentSequence[this.sequenceIndex]) {
				if (++this.sequenceIndex === this.currentSequence.length) {
					if (this.currentSequence === Sequences.CdataEnd) this.cbs.oncdata(this.sectionStart, this.index, 2);
					else this.cbs.oncomment(this.sectionStart, this.index, 3);
					this.sequenceIndex = 0;
					this.sectionStart = this.index + 1;
					this.state = State.Text;
				}
			} else if (this.sequenceIndex === 0) {
				if (this.fastForwardTo(this.currentSequence[0])) this.sequenceIndex = 1;
			} else if (c !== this.currentSequence[this.sequenceIndex - 1]) this.sequenceIndex = 0;
		}
		/**
		* HTML only allows ASCII alpha characters (a-z and A-Z) at the beginning of a tag name.
		*
		* XML allows a lot more characters here (@see https://www.w3.org/TR/REC-xml/#NT-NameStartChar).
		* We allow anything that wouldn't end the tag.
		* @param c Current character code point.
		*/
		isTagStartChar(c) {
			return this.xmlMode ? !isEndOfTagSection(c) : isASCIIAlpha(c);
		}
		/**
		* Scan raw-text / RCDATA content for the matching end tag.
		*
		* For RCDATA tags (`<title>`, `<textarea>`) entities are decoded inline.
		* For raw-text tags (`<script>`, `<style>`, etc.) we fast-forward to `<`.
		* @param c Current character code point.
		*/
		stateInSpecialTag(c) {
			if (this.sequenceIndex === this.currentSequence.length) {
				if (isEndOfTagSection(c)) {
					const endOfText = this.index - this.currentSequence.length;
					if (this.sectionStart < endOfText) {
						const actualIndex = this.index;
						this.index = endOfText;
						this.cbs.ontext(this.sectionStart, endOfText);
						this.index = actualIndex;
					}
					this.isSpecial = false;
					this.sectionStart = endOfText + 2;
					this.stateInClosingTagName(c);
					return;
				}
				this.sequenceIndex = 0;
			}
			if ((c | 32) === this.currentSequence[this.sequenceIndex]) this.sequenceIndex += 1;
			else if (this.sequenceIndex === 0) {
				if (this.currentSequence === Sequences.TitleEnd || this.currentSequence === Sequences.TextareaEnd) {
					if (this.decodeEntities && c === CharCodes.Amp) this.startEntity();
				} else if (this.fastForwardTo(CharCodes.Lt)) this.sequenceIndex = 1;
			} else this.sequenceIndex = Number(c === CharCodes.Lt);
		}
		stateBeforeTagName(c) {
			if (c === CharCodes.ExclamationMark) {
				this.state = State.BeforeDeclaration;
				this.sectionStart = this.index + 1;
			} else if (c === CharCodes.Questionmark) {
				if (this.xmlMode) {
					this.state = State.InProcessingInstruction;
					this.sequenceIndex = 0;
					this.sectionStart = this.index + 1;
				} else {
					this.state = State.InSpecialComment;
					this.sectionStart = this.index;
				}
			} else if (this.isTagStartChar(c)) {
				this.sectionStart = this.index;
				const special = this.xmlMode || this.cbs.isInForeignContext?.() ? void 0 : specialStartSequences.get(c | 32);
				if (special === void 0) this.state = State.InTagName;
				else {
					this.isSpecial = true;
					this.currentSequence = special;
					this.sequenceIndex = 3;
					this.state = State.SpecialStartSequence;
				}
			} else if (c === CharCodes.Slash) this.state = State.BeforeClosingTagName;
			else {
				this.state = State.Text;
				this.stateText(c);
			}
		}
		stateInTagName(c) {
			if (isEndOfTagSection(c)) {
				this.cbs.onopentagname(this.sectionStart, this.index);
				this.sectionStart = -1;
				this.state = State.BeforeAttributeName;
				this.stateBeforeAttributeName(c);
			}
		}
		stateBeforeClosingTagName(c) {
			if (isWhitespace(c)) {
				if (this.xmlMode) {} else {
					this.state = State.InSpecialComment;
					this.sectionStart = this.index;
				}
			} else if (c === CharCodes.Gt) {
				this.state = State.Text;
				if (!this.xmlMode) this.sectionStart = this.index + 1;
			} else {
				this.state = this.isTagStartChar(c) ? State.InClosingTagName : State.InSpecialComment;
				this.sectionStart = this.index;
			}
		}
		stateInClosingTagName(c) {
			if (isEndOfTagSection(c)) {
				this.cbs.onclosetag(this.sectionStart, this.index);
				this.sectionStart = -1;
				this.state = State.AfterClosingTagName;
				this.stateAfterClosingTagName(c);
			}
		}
		stateAfterClosingTagName(c) {
			if (c === CharCodes.Gt || this.fastForwardTo(CharCodes.Gt)) {
				this.state = State.Text;
				this.sectionStart = this.index + 1;
			}
		}
		stateBeforeAttributeName(c) {
			if (c === CharCodes.Gt) {
				this.cbs.onopentagend(this.index);
				this.enterTagBody();
				this.sectionStart = this.index + 1;
			} else if (c === CharCodes.Slash) this.state = State.InSelfClosingTag;
			else if (!isWhitespace(c)) {
				this.state = State.InAttributeName;
				this.sectionStart = this.index;
			}
		}
		/**
		* Handle `/` before `>` in an opening tag.
		*
		* In HTML mode, text-only tags ignore the self-closing flag and still enter
		* their raw-text/RCDATA/plaintext state unless self-closing tags are being
		* recognized. In XML mode, or for ordinary tags, the tokenizer returns to
		* regular text parsing after emitting the self-closing callback.
		* @param c Current character code point.
		*/
		stateInSelfClosingTag(c) {
			if (c === CharCodes.Gt) {
				this.cbs.onselfclosingtag(this.index);
				this.sectionStart = this.index + 1;
				if (!this.recognizeSelfClosing) {
					this.enterTagBody();
					return;
				}
				this.state = State.Text;
				this.isSpecial = false;
				this.currentSequence = Sequences.Empty;
			} else if (!isWhitespace(c)) {
				this.state = State.BeforeAttributeName;
				this.stateBeforeAttributeName(c);
			}
		}
		stateInAttributeName(c) {
			if (c === CharCodes.Eq || isEndOfTagSection(c)) {
				this.cbs.onattribname(this.sectionStart, this.index);
				this.sectionStart = this.index;
				this.state = State.AfterAttributeName;
				this.stateAfterAttributeName(c);
			}
		}
		stateAfterAttributeName(c) {
			if (c === CharCodes.Eq) this.state = State.BeforeAttributeValue;
			else if (c === CharCodes.Slash || c === CharCodes.Gt) {
				this.cbs.onattribend(QuoteType.NoValue, this.sectionStart);
				this.sectionStart = -1;
				this.state = State.BeforeAttributeName;
				this.stateBeforeAttributeName(c);
			} else if (!isWhitespace(c)) {
				this.cbs.onattribend(QuoteType.NoValue, this.sectionStart);
				this.state = State.InAttributeName;
				this.sectionStart = this.index;
			}
		}
		stateBeforeAttributeValue(c) {
			if (c === CharCodes.DoubleQuote) {
				this.state = State.InAttributeValueDq;
				this.sectionStart = this.index + 1;
			} else if (c === CharCodes.SingleQuote) {
				this.state = State.InAttributeValueSq;
				this.sectionStart = this.index + 1;
			} else if (!isWhitespace(c)) {
				this.sectionStart = this.index;
				this.state = State.InAttributeValueNq;
				this.stateInAttributeValueNoQuotes(c);
			}
		}
		handleInAttributeValue(c, quote) {
			if (c === quote || !this.decodeEntities && this.fastForwardTo(quote)) {
				this.cbs.onattribdata(this.sectionStart, this.index);
				this.sectionStart = -1;
				this.cbs.onattribend(quote === CharCodes.DoubleQuote ? QuoteType.Double : QuoteType.Single, this.index + 1);
				this.state = State.BeforeAttributeName;
			} else if (this.decodeEntities && c === CharCodes.Amp) this.startEntity();
		}
		stateInAttributeValueDoubleQuotes(c) {
			this.handleInAttributeValue(c, CharCodes.DoubleQuote);
		}
		stateInAttributeValueSingleQuotes(c) {
			this.handleInAttributeValue(c, CharCodes.SingleQuote);
		}
		stateInAttributeValueNoQuotes(c) {
			if (isWhitespace(c) || c === CharCodes.Gt) {
				this.cbs.onattribdata(this.sectionStart, this.index);
				this.sectionStart = -1;
				this.cbs.onattribend(QuoteType.Unquoted, this.index);
				this.state = State.BeforeAttributeName;
				this.stateBeforeAttributeName(c);
			} else if (this.decodeEntities && c === CharCodes.Amp) this.startEntity();
		}
		/**
		* Distinguish between CDATA, declarations, HTML comments, and HTML bogus
		* comments after `<!`.
		*
		* In HTML mode, only real comments and doctypes stay on declaration paths;
		* everything else becomes a bogus comment terminated by the next `>`.
		* @param c Current character code point.
		*/
		stateBeforeDeclaration(c) {
			if (c === CharCodes.OpeningSquareBracket) {
				this.state = State.CDATASequence;
				this.sequenceIndex = 0;
			} else if (this.xmlMode) this.state = c === CharCodes.Dash ? State.BeforeComment : State.InDeclaration;
			else if ((c | 32) === Sequences.Doctype[0]) {
				this.state = State.DeclarationSequence;
				this.currentSequence = Sequences.Doctype;
				this.sequenceIndex = 1;
			} else if (c === CharCodes.Gt) {
				this.cbs.oncomment(this.sectionStart, this.index, 0);
				this.state = State.Text;
				this.sectionStart = this.index + 1;
			} else if (c === CharCodes.Dash) this.state = State.BeforeComment;
			else this.state = State.InSpecialComment;
		}
		/**
		* Continue matching `doctype` after `<!d`.
		*
		* A full `doctype` match stays on the declaration path; any other name falls
		* back to an HTML bogus comment, which matches browser behavior for
		* non-doctype `<!...>` constructs.
		* @param c Current character code point.
		*/
		stateDeclarationSequence(c) {
			if (this.sequenceIndex === this.currentSequence.length) {
				this.state = State.InDeclaration;
				this.stateInDeclaration(c);
			} else if ((c | 32) === this.currentSequence[this.sequenceIndex]) this.sequenceIndex += 1;
			else if (c === CharCodes.Gt) {
				this.cbs.oncomment(this.sectionStart, this.index, 0);
				this.state = State.Text;
				this.sectionStart = this.index + 1;
			} else this.state = State.InSpecialComment;
		}
		stateInDeclaration(c) {
			if (c === CharCodes.Gt || this.fastForwardTo(CharCodes.Gt)) {
				this.cbs.ondeclaration(this.sectionStart, this.index);
				this.state = State.Text;
				this.sectionStart = this.index + 1;
			}
		}
		/**
		* XML processing instructions (`<?...?>`).
		*
		* In HTML mode `<?` is routed to `InSpecialComment` instead, so this
		* state is only reachable in XML mode.
		* @param c Current character code point.
		*/
		stateInProcessingInstruction(c) {
			if (c === CharCodes.Questionmark) this.sequenceIndex = 1;
			else if (c === CharCodes.Gt && this.sequenceIndex === 1) {
				this.cbs.onprocessinginstruction(this.sectionStart, this.index - 1);
				this.sequenceIndex = 0;
				this.state = State.Text;
				this.sectionStart = this.index + 1;
			} else this.sequenceIndex = Number(this.fastForwardTo(CharCodes.Questionmark));
		}
		stateBeforeComment(c) {
			if (c === CharCodes.Dash) {
				this.state = State.InCommentLike;
				this.currentSequence = Sequences.CommentEnd;
				this.sequenceIndex = 0;
				this.sectionStart = this.index + 1;
			} else if (this.xmlMode) this.state = State.InDeclaration;
			else if (c === CharCodes.Gt) {
				this.cbs.oncomment(this.sectionStart, this.index, 0);
				this.state = State.Text;
				this.sectionStart = this.index + 1;
			} else this.state = State.InSpecialComment;
		}
		stateInSpecialComment(c) {
			if (c === CharCodes.Gt || this.fastForwardTo(CharCodes.Gt)) {
				this.cbs.oncomment(this.sectionStart, this.index, 0);
				this.state = State.Text;
				this.sectionStart = this.index + 1;
			}
		}
		startEntity() {
			this.baseState = this.state;
			this.state = State.InEntity;
			this.entityStart = this.index;
			this.entityDecoder.startEntity(this.xmlMode ? DecodingMode$1.Strict : this.baseState === State.Text || this.baseState === State.InSpecialTag ? DecodingMode$1.Legacy : DecodingMode$1.Attribute);
		}
		stateInEntity() {
			const indexInBuffer = this.index - this.offset;
			const length = this.entityDecoder.write(this.buffer, indexInBuffer);
			if (length >= 0) {
				this.state = this.baseState;
				if (length === 0) this.index -= 1;
			} else {
				if (indexInBuffer < this.buffer.length && this.buffer.charCodeAt(indexInBuffer) === CharCodes.Amp) {
					this.state = this.baseState;
					this.index -= 1;
					return;
				}
				this.index = this.offset + this.buffer.length - 1;
			}
		}
		/**
		* Remove data that has already been consumed from the buffer.
		*/
		cleanup() {
			if (this.running && this.sectionStart !== this.index) {
				if (this.state === State.Text || this.state === State.InPlainText || this.state === State.InSpecialTag && this.sequenceIndex === 0) {
					this.cbs.ontext(this.sectionStart, this.index);
					this.sectionStart = this.index;
				} else if (this.state === State.InAttributeValueDq || this.state === State.InAttributeValueSq || this.state === State.InAttributeValueNq) {
					this.cbs.onattribdata(this.sectionStart, this.index);
					this.sectionStart = this.index;
				}
			}
		}
		shouldContinue() {
			return this.index < this.buffer.length + this.offset && this.running;
		}
		/**
		* Iterates through the buffer, calling the function corresponding to the current state.
		*
		* States that are more likely to be hit are higher up, as a performance improvement.
		*/
		parse() {
			while (this.shouldContinue()) {
				const c = this.buffer.charCodeAt(this.index - this.offset);
				switch (this.state) {
					case State.Text:
						this.stateText(c);
						break;
					case State.InPlainText:
						this.index = this.buffer.length + this.offset - 1;
						break;
					case State.SpecialStartSequence:
						this.stateSpecialStartSequence(c);
						break;
					case State.InSpecialTag:
						this.stateInSpecialTag(c);
						break;
					case State.CDATASequence:
						this.stateCDATASequence(c);
						break;
					case State.DeclarationSequence:
						this.stateDeclarationSequence(c);
						break;
					case State.InAttributeValueDq:
						this.stateInAttributeValueDoubleQuotes(c);
						break;
					case State.InAttributeName:
						this.stateInAttributeName(c);
						break;
					case State.InCommentLike:
						this.stateInCommentLike(c);
						break;
					case State.InSpecialComment:
						this.stateInSpecialComment(c);
						break;
					case State.BeforeAttributeName:
						this.stateBeforeAttributeName(c);
						break;
					case State.InTagName:
						this.stateInTagName(c);
						break;
					case State.InClosingTagName:
						this.stateInClosingTagName(c);
						break;
					case State.BeforeTagName:
						this.stateBeforeTagName(c);
						break;
					case State.AfterAttributeName:
						this.stateAfterAttributeName(c);
						break;
					case State.InAttributeValueSq:
						this.stateInAttributeValueSingleQuotes(c);
						break;
					case State.BeforeAttributeValue:
						this.stateBeforeAttributeValue(c);
						break;
					case State.BeforeClosingTagName:
						this.stateBeforeClosingTagName(c);
						break;
					case State.AfterClosingTagName:
						this.stateAfterClosingTagName(c);
						break;
					case State.InAttributeValueNq:
						this.stateInAttributeValueNoQuotes(c);
						break;
					case State.InSelfClosingTag:
						this.stateInSelfClosingTag(c);
						break;
					case State.InDeclaration:
						this.stateInDeclaration(c);
						break;
					case State.BeforeDeclaration:
						this.stateBeforeDeclaration(c);
						break;
					case State.BeforeComment:
						this.stateBeforeComment(c);
						break;
					case State.InProcessingInstruction:
						this.stateInProcessingInstruction(c);
						break;
					case State.InEntity: this.stateInEntity();
				}
				this.index++;
			}
			this.cleanup();
		}
		finish() {
			if (this.state === State.InEntity) {
				this.entityDecoder.end();
				this.state = this.baseState;
			}
			this.handleTrailingData();
			this.cbs.onend();
		}
		handleTrailingCommentLikeData(endIndex) {
			if (this.state !== State.InCommentLike) return false;
			if (this.currentSequence === Sequences.CdataEnd) {
				if (this.xmlMode) {
					if (this.sectionStart < endIndex) this.cbs.oncdata(this.sectionStart, endIndex, 0);
				} else {
					const cdataStart = this.sectionStart - Sequences.Cdata.length - 1;
					this.cbs.oncomment(cdataStart, endIndex, 0);
				}
			} else {
				const offset = this.xmlMode ? 0 : Math.min(this.sequenceIndex, Sequences.CommentEnd.length - 1);
				this.cbs.oncomment(this.sectionStart, endIndex, offset);
			}
			return true;
		}
		handleTrailingMarkupDeclaration(endIndex) {
			if (this.xmlMode) switch (this.state) {
				case State.InSpecialComment:
				case State.BeforeComment:
				case State.CDATASequence:
				case State.DeclarationSequence:
				case State.InDeclaration:
					this.cbs.ontext(this.sectionStart, endIndex);
					return true;
				default: return false;
			}
			switch (this.state) {
				case State.BeforeDeclaration:
				case State.InSpecialComment:
				case State.BeforeComment:
				case State.CDATASequence:
					this.cbs.oncomment(this.sectionStart, endIndex, 0);
					return true;
				case State.DeclarationSequence:
					if (this.sequenceIndex !== Sequences.Doctype.length) this.cbs.oncomment(this.sectionStart, endIndex, 0);
					return true;
				case State.InDeclaration: return true;
				default: return false;
			}
		}
		/** Handle any trailing data. */
		handleTrailingData() {
			const endIndex = this.buffer.length + this.offset;
			if (this.handleTrailingCommentLikeData(endIndex) || this.handleTrailingMarkupDeclaration(endIndex)) return;
			if (this.sectionStart >= endIndex) return;
			switch (this.state) {
				case State.InTagName:
				case State.BeforeAttributeName:
				case State.BeforeAttributeValue:
				case State.AfterAttributeName:
				case State.InAttributeName:
				case State.InAttributeValueSq:
				case State.InAttributeValueDq:
				case State.InAttributeValueNq:
				case State.InClosingTagName: break;
				default: this.cbs.ontext(this.sectionStart, endIndex);
			}
		}
		emitCodePoint(cp, consumed) {
			if (this.baseState !== State.Text && this.baseState !== State.InSpecialTag) {
				if (this.sectionStart < this.entityStart) this.cbs.onattribdata(this.sectionStart, this.entityStart);
				this.sectionStart = this.entityStart + consumed;
				this.index = this.sectionStart - 1;
				this.cbs.onattribentity(cp);
			} else {
				if (this.sectionStart < this.entityStart) this.cbs.ontext(this.sectionStart, this.entityStart);
				this.sectionStart = this.entityStart + consumed;
				this.index = this.sectionStart - 1;
				this.cbs.ontextentity(cp, this.sectionStart);
			}
		}
	};
});
// node_modules/sanitize-html/node_modules/htmlparser2/dist/Parser.js
var fromCodePoint, formTags, pTag, headingTags, tableSectionTags, ddtTags, rtpTags, openImpliesClose, DOCUMENT_TYPE, voidElements$1, foreignContextElements, htmlIntegrationElements, svgTagNameAdjustments, ForeignContext, reNameEnd, Parser;
var init_Parser = __esmMin(() => {
	init_Tokenizer();
	({fromCodePoint} = String);
	formTags = /* @__PURE__ */ new Set([
		"input",
		"option",
		"optgroup",
		"select",
		"button",
		"datalist",
		"textarea"
	]);
	pTag = /* @__PURE__ */ new Set(["p"]);
	headingTags = /* @__PURE__ */ new Set([
		"h1",
		"h2",
		"h3",
		"h4",
		"h5",
		"h6",
		"p"
	]);
	tableSectionTags = /* @__PURE__ */ new Set(["thead", "tbody"]);
	ddtTags = /* @__PURE__ */ new Set(["dd", "dt"]);
	rtpTags = /* @__PURE__ */ new Set(["rt", "rp"]);
	openImpliesClose = /* @__PURE__ */ new Map([
		["tr", /* @__PURE__ */ new Set([
			"tr",
			"th",
			"td"
		])],
		["th", /* @__PURE__ */ new Set(["th"])],
		["td", /* @__PURE__ */ new Set([
			"thead",
			"th",
			"td"
		])],
		["body", /* @__PURE__ */ new Set([
			"head",
			"link",
			"script"
		])],
		["a", /* @__PURE__ */ new Set(["a"])],
		["li", /* @__PURE__ */ new Set(["li"])],
		["p", pTag],
		["h1", headingTags],
		["h2", headingTags],
		["h3", headingTags],
		["h4", headingTags],
		["h5", headingTags],
		["h6", headingTags],
		["select", formTags],
		["input", formTags],
		["output", formTags],
		["button", formTags],
		["datalist", formTags],
		["textarea", formTags],
		["option", /* @__PURE__ */ new Set(["option"])],
		["optgroup", /* @__PURE__ */ new Set(["optgroup", "option"])],
		["dd", ddtTags],
		["dt", ddtTags],
		["address", pTag],
		["article", pTag],
		["aside", pTag],
		["blockquote", pTag],
		["details", pTag],
		["div", pTag],
		["dl", pTag],
		["fieldset", pTag],
		["figcaption", pTag],
		["figure", pTag],
		["footer", pTag],
		["form", pTag],
		["header", pTag],
		["hr", pTag],
		["main", pTag],
		["nav", pTag],
		["ol", pTag],
		["pre", pTag],
		["section", pTag],
		["table", pTag],
		["ul", pTag],
		["rt", rtpTags],
		["rp", rtpTags],
		["tbody", tableSectionTags],
		["tfoot", tableSectionTags]
	]);
	DOCUMENT_TYPE = "doctype";
	voidElements$1 = /* @__PURE__ */ new Set([
		"area",
		"base",
		"basefont",
		"br",
		"col",
		"command",
		"embed",
		"frame",
		"hr",
		"img",
		"input",
		"isindex",
		"keygen",
		"link",
		"meta",
		"param",
		"source",
		"track",
		"wbr"
	]);
	foreignContextElements = /* @__PURE__ */ new Set(["math", "svg"]);
	htmlIntegrationElements = /* @__PURE__ */ new Set([
		"mi",
		"mo",
		"mn",
		"ms",
		"mtext",
		"annotation-xml",
		"foreignObject",
		"desc",
		"title"
	]);
	svgTagNameAdjustments = /* @__PURE__ */ new Map([
		["altglyph", "altGlyph"],
		["altglyphdef", "altGlyphDef"],
		["altglyphitem", "altGlyphItem"],
		["animatecolor", "animateColor"],
		["animatemotion", "animateMotion"],
		["animatetransform", "animateTransform"],
		["clippath", "clipPath"],
		["feblend", "feBlend"],
		["fecolormatrix", "feColorMatrix"],
		["fecomponenttransfer", "feComponentTransfer"],
		["fecomposite", "feComposite"],
		["feconvolvematrix", "feConvolveMatrix"],
		["fediffuselighting", "feDiffuseLighting"],
		["fedisplacementmap", "feDisplacementMap"],
		["fedistantlight", "feDistantLight"],
		["fedropshadow", "feDropShadow"],
		["feflood", "feFlood"],
		["fefunca", "feFuncA"],
		["fefuncb", "feFuncB"],
		["fefuncg", "feFuncG"],
		["fefuncr", "feFuncR"],
		["fegaussianblur", "feGaussianBlur"],
		["feimage", "feImage"],
		["femerge", "feMerge"],
		["femergenode", "feMergeNode"],
		["femorphology", "feMorphology"],
		["feoffset", "feOffset"],
		["fepointlight", "fePointLight"],
		["fespecularlighting", "feSpecularLighting"],
		["fespotlight", "feSpotLight"],
		["fetile", "feTile"],
		["feturbulence", "feTurbulence"],
		["foreignobject", "foreignObject"],
		["glyphref", "glyphRef"],
		["lineargradient", "linearGradient"],
		["radialgradient", "radialGradient"],
		["textpath", "textPath"]
	]);
	(function(ForeignContext) {
		ForeignContext[ForeignContext["None"] = 0] = "None";
		ForeignContext[ForeignContext["Svg"] = 1] = "Svg";
		ForeignContext[ForeignContext["MathML"] = 2] = "MathML";
	})(ForeignContext || (ForeignContext = {}));
	reNameEnd = /\s|\//;
	Parser = class {
		options;
		/** The start index of the last event. */
		startIndex = 0;
		/** The end index of the last event. */
		endIndex = 0;
		/**
		* Store the start index of the current open tag,
		* so we can update the start index for attributes.
		*/
		openTagStart = 0;
		tagname = "";
		attribname = "";
		attribvalue = "";
		attribs = null;
		stack = [];
		foreignContext;
		cbs;
		lowerCaseTagNames;
		lowerCaseAttributeNames;
		recognizeSelfClosing;
		/** We are parsing HTML. Inverse of the `xmlMode` option. */
		htmlMode;
		tokenizer;
		buffers = [];
		bufferOffset = 0;
		/** The index of the last written buffer. Used when resuming after a `pause()`. */
		writeIndex = 0;
		/** Indicates whether the parser has finished running / `.end` has been called. */
		ended = false;
		constructor(cbs, options = {}) {
			this.options = options;
			this.cbs = cbs ?? {};
			this.htmlMode = !this.options.xmlMode;
			this.lowerCaseTagNames = options.lowerCaseTags ?? this.htmlMode;
			this.lowerCaseAttributeNames = options.lowerCaseAttributeNames ?? this.htmlMode;
			this.recognizeSelfClosing = options.recognizeSelfClosing ?? !this.htmlMode;
			this.tokenizer = new (options.Tokenizer ?? Tokenizer)(this.options, this);
			this.foreignContext = [ForeignContext.None];
			this.cbs.onparserinit?.(this);
		}
		/**
		* @param start Start index for the current parser event.
		* @param endIndex End index for the current parser event.
		* @internal
		*/
		ontext(start, endIndex) {
			const data = this.getSlice(start, endIndex);
			this.endIndex = endIndex - 1;
			this.cbs.ontext?.(data);
			this.startIndex = endIndex;
		}
		/**
		* @param cp Current Unicode code point.
		* @param endIndex End index for the current parser event.
		* @internal
		*/
		ontextentity(cp, endIndex) {
			this.endIndex = endIndex - 1;
			this.cbs.ontext?.(fromCodePoint(cp));
			this.startIndex = endIndex;
		}
		/** @internal */
		isInForeignContext() {
			return this.foreignContext[0] !== ForeignContext.None;
		}
		/**
		* Checks if the current tag is a void element. Override this if you want
		* to specify your own additional void elements.
		* @param name Name of the pseudo selector.
		*/
		isVoidElement(name) {
			return this.htmlMode && voidElements$1.has(name);
		}
		/**
		* Read a tag name from the buffer.
		*
		* When `lowerCaseTagNames` is enabled (the default in HTML mode), the name
		* is lowercased and may be adjusted for SVG casing or the `image` → `img`
		* alias.
		* @param start Start index of the tag name in the buffer.
		* @param endIndex End index of the tag name in the buffer.
		*/
		readTagName(start, endIndex) {
			const name = this.lowerCaseTagNames ? this.getSlice(start, endIndex).toLowerCase() : this.getSlice(start, endIndex);
			if (!(this.lowerCaseTagNames && this.htmlMode)) return name;
			if (this.foreignContext[0] === ForeignContext.Svg) return svgTagNameAdjustments.get(name) ?? name;
			if (this.foreignContext.length > 1) {
				const adjusted = svgTagNameAdjustments.get(name);
				if (adjusted !== void 0 && this.stack.includes(adjusted)) return adjusted;
			}
			if (!this.isInForeignContext()) return name === "image" ? "img" : name;
			return name;
		}
		/**
		* @param start Start index for the current parser event.
		* @param endIndex End index for the current parser event.
		* @internal
		*/
		onopentagname(start, endIndex) {
			this.endIndex = endIndex;
			this.emitOpenTag(this.readTagName(start, endIndex));
		}
		emitOpenTag(name) {
			this.openTagStart = this.startIndex;
			this.tagname = name;
			if (this.htmlMode && name === "form" && this.stack.includes("form")) {
				this.tagname = "";
				return;
			}
			const impliesClose = this.htmlMode && openImpliesClose.get(name);
			if (impliesClose) while (this.stack.length > 0 && impliesClose.has(this.stack[0])) this.popElement(true);
			if (!this.isVoidElement(name)) {
				this.stack.unshift(name);
				if (this.htmlMode) {
					if (name === "svg") this.foreignContext.unshift(ForeignContext.Svg);
					else if (name === "math") this.foreignContext.unshift(ForeignContext.MathML);
					else if (htmlIntegrationElements.has(name)) this.foreignContext.unshift(ForeignContext.None);
				}
			}
			this.cbs.onopentagname?.(name);
			if (this.cbs.onopentag) this.attribs = {};
		}
		endOpenTag(isImplied) {
			this.startIndex = this.openTagStart;
			if (this.attribs) {
				this.cbs.onopentag?.(this.tagname, this.attribs, isImplied);
				this.attribs = null;
			}
			if (this.cbs.onclosetag && this.isVoidElement(this.tagname)) this.cbs.onclosetag(this.tagname, true);
			this.tagname = "";
		}
		/**
		* @param endIndex End index for the current parser event.
		* @internal
		*/
		onopentagend(endIndex) {
			this.endIndex = endIndex;
			this.endOpenTag(false);
			this.startIndex = endIndex + 1;
		}
		/**
		* @param start Start index for the current parser event.
		* @param endIndex End index for the current parser event.
		* @internal
		*/
		onclosetag(start, endIndex) {
			this.endIndex = endIndex;
			const name = this.readTagName(start, endIndex);
			if (!this.isVoidElement(name)) {
				const pos = this.stack.indexOf(name);
				if (pos !== -1) {
					for (let index = 0; index < pos; index++) this.popElement(true);
					this.popElement(false);
				} else if (this.htmlMode && name === "p") {
					this.emitOpenTag("p");
					this.closeCurrentTag(true);
				}
			} else if (this.htmlMode && name === "br") {
				this.cbs.onopentagname?.("br");
				this.cbs.onopentag?.("br", {}, true);
				this.cbs.onclosetag?.("br", false);
			}
			this.startIndex = endIndex + 1;
		}
		/**
		* @param endIndex End index for the current parser event.
		* @internal
		*/
		onselfclosingtag(endIndex) {
			this.endIndex = endIndex;
			if (this.recognizeSelfClosing || this.isInForeignContext()) {
				this.closeCurrentTag(false);
				this.startIndex = endIndex + 1;
			} else this.onopentagend(endIndex);
		}
		/**
		* Pop the top element off the stack, emit a close event, and maintain
		* the foreign context stack.
		* @param implied Whether this close is implied (not from an explicit end tag).
		*/
		popElement(implied) {
			const element = this.stack.shift();
			if (this.htmlMode && (foreignContextElements.has(element) || htmlIntegrationElements.has(element))) this.foreignContext.shift();
			this.cbs.onclosetag?.(element, implied);
		}
		closeCurrentTag(isOpenImplied) {
			const name = this.tagname;
			this.endOpenTag(isOpenImplied);
			if (this.stack[0] === name) this.popElement(!isOpenImplied);
		}
		/**
		* @param start Start index for the current parser event.
		* @param endIndex End index for the current parser event.
		* @internal
		*/
		onattribname(start, endIndex) {
			this.startIndex = start;
			const name = this.getSlice(start, endIndex);
			this.attribname = this.lowerCaseAttributeNames ? name.toLowerCase() : name;
		}
		/**
		* @param start Start index for the current parser event.
		* @param endIndex End index for the current parser event.
		* @internal
		*/
		onattribdata(start, endIndex) {
			this.attribvalue += this.getSlice(start, endIndex);
		}
		/**
		* @param cp Current Unicode code point.
		* @internal
		*/
		onattribentity(cp) {
			this.attribvalue += fromCodePoint(cp);
		}
		/**
		* @param quote Quote type used for the current attribute.
		* @param endIndex End index for the current parser event.
		* @internal
		*/
		onattribend(quote, endIndex) {
			this.endIndex = endIndex;
			this.cbs.onattribute?.(this.attribname, this.attribvalue, quote === QuoteType.Double ? "\"" : quote === QuoteType.Single ? "'" : quote === QuoteType.NoValue ? void 0 : null);
			if (this.attribs && !Object.hasOwn(this.attribs, this.attribname)) this.attribs[this.attribname] = this.attribvalue;
			this.attribvalue = "";
		}
		getInstructionName(value) {
			const index = value.search(reNameEnd);
			let name = index < 0 ? value : value.substr(0, index);
			if (this.lowerCaseTagNames) name = name.toLowerCase();
			return name;
		}
		/**
		* @param start Start index for the current parser event.
		* @param endIndex End index for the current parser event.
		* @internal
		*/
		ondeclaration(start, endIndex) {
			this.endIndex = endIndex;
			const value = this.getSlice(start, endIndex);
			if (this.cbs.onprocessinginstruction) {
				const name = this.htmlMode ? this.lowerCaseTagNames ? DOCUMENT_TYPE : value.slice(0, 7) : this.getInstructionName(value);
				this.cbs.onprocessinginstruction(`!${name}`, `!${value}`);
			}
			this.startIndex = endIndex + 1;
		}
		/**
		* @param start Start index for the current parser event.
		* @param endIndex End index for the current parser event.
		* @internal
		*/
		onprocessinginstruction(start, endIndex) {
			this.endIndex = endIndex;
			const value = this.getSlice(start, endIndex);
			if (this.cbs.onprocessinginstruction) {
				const name = this.getInstructionName(value);
				this.cbs.onprocessinginstruction(`?${name}`, `?${value}`);
			}
			this.startIndex = endIndex + 1;
		}
		/**
		* @param start Start index for the current parser event.
		* @param endIndex End index for the current parser event.
		* @param offset Offset applied when computing parser indices.
		* @internal
		*/
		oncomment(start, endIndex, offset) {
			this.endIndex = endIndex;
			this.cbs.oncomment?.(this.getSlice(start, endIndex - offset));
			this.cbs.oncommentend?.();
			this.startIndex = endIndex + 1;
		}
		/**
		* @param start Start index for the current parser event.
		* @param endIndex End index for the current parser event.
		* @param offset Offset applied when computing parser indices.
		* @internal
		*/
		oncdata(start, endIndex, offset) {
			this.endIndex = endIndex;
			const value = this.getSlice(start, endIndex - offset);
			if (!this.htmlMode || this.options.recognizeCDATA) {
				this.cbs.oncdatastart?.();
				this.cbs.ontext?.(value);
				this.cbs.oncdataend?.();
			} else if (this.isInForeignContext()) this.cbs.ontext?.(value);
			else {
				this.cbs.oncomment?.(`[CDATA[${value}]]`);
				this.cbs.oncommentend?.();
			}
			this.startIndex = endIndex + 1;
		}
		/** @internal */
		onend() {
			if (this.cbs.onclosetag) {
				this.endIndex = this.startIndex;
				for (let index = 0; index < this.stack.length; index++) this.cbs.onclosetag(this.stack[index], true);
			}
			this.cbs.onend?.();
		}
		/**
		* Resets the parser to a blank state, ready to parse a new HTML document
		*/
		reset() {
			this.cbs.onreset?.();
			this.tokenizer.reset();
			this.tagname = "";
			this.attribname = "";
			this.attribvalue = "";
			this.attribs = null;
			this.stack.length = 0;
			this.startIndex = 0;
			this.endIndex = 0;
			this.cbs.onparserinit?.(this);
			this.buffers.length = 0;
			this.foreignContext.length = 0;
			this.foreignContext.unshift(ForeignContext.None);
			this.bufferOffset = 0;
			this.writeIndex = 0;
			this.ended = false;
		}
		/**
		* Resets the parser, then parses a complete document and
		* pushes it to the handler.
		* @param data Document to parse.
		*/
		parseComplete(data) {
			this.reset();
			this.end(data);
		}
		getSlice(start, end) {
			if (start === end) return "";
			while (start - this.bufferOffset >= this.buffers[0].length) this.shiftBuffer();
			let slice = this.buffers[0].slice(start - this.bufferOffset, end - this.bufferOffset);
			while (end - this.bufferOffset > this.buffers[0].length) {
				this.shiftBuffer();
				slice += this.buffers[0].slice(0, end - this.bufferOffset);
			}
			return slice;
		}
		shiftBuffer() {
			this.bufferOffset += this.buffers[0].length;
			this.writeIndex--;
			this.buffers.shift();
		}
		/**
		* Parses a chunk of data and calls the corresponding callbacks.
		* @param chunk Chunk to parse.
		*/
		write(chunk) {
			if (this.ended) {
				this.cbs.onerror?.(/* @__PURE__ */ new Error(".write() after done!"));
				return;
			}
			this.buffers.push(chunk);
			if (this.tokenizer.running) {
				this.tokenizer.write(chunk);
				this.writeIndex++;
			}
		}
		/**
		* Parses the end of the buffer and clears the stack, calls onend.
		* @param chunk Optional final chunk to parse.
		*/
		end(chunk) {
			if (this.ended) {
				this.cbs.onerror?.(/* @__PURE__ */ new Error(".end() after done!"));
				return;
			}
			if (chunk) this.write(chunk);
			this.ended = true;
			this.tokenizer.end();
		}
		/**
		* Pauses parsing. The parser won't emit events until `resume` is called.
		*/
		pause() {
			this.tokenizer.pause();
		}
		/**
		* Resumes parsing after `pause` was called.
		*/
		resume() {
			this.tokenizer.resume();
			while (this.tokenizer.running && this.writeIndex < this.buffers.length) this.tokenizer.write(this.buffers[this.writeIndex++]);
			if (this.ended) this.tokenizer.end();
		}
	};
});
// node_modules/sanitize-html/node_modules/htmlparser2/node_modules/domelementtype/dist/index.js
var dist_exports$2 = /* @__PURE__ */ __exportAll({
	CDATA: () => CDATA$1,
	Comment: () => Comment$1,
	Directive: () => Directive,
	Doctype: () => Doctype,
	ElementType: () => ElementType,
	Root: () => Root,
	Script: () => Script,
	Style: () => Style,
	Tag: () => Tag,
	Text: () => Text$1,
	isTag: () => isTag$1
});
/**
* Tests whether an element is a tag or not.
* @param element Element to test
* @param element.type Node type discriminator to check.
*/
function isTag$1(element) {
	return element.type === ElementType.Tag || element.type === ElementType.Script || element.type === ElementType.Style;
}
var ElementType, Root, Text$1, Directive, Comment$1, Script, Style, Tag, CDATA$1, Doctype;
var init_dist$5 = __esmMin(() => {
	(function(ElementType) {
		/** Type for the root element of a document */
		ElementType["Root"] = "root";
		/** Type for Text */
		ElementType["Text"] = "text";
		/** Type for <? ... ?> */
		ElementType["Directive"] = "directive";
		/** Type for <!-- ... --> */
		ElementType["Comment"] = "comment";
		/** Type for <script> tags */
		ElementType["Script"] = "script";
		/** Type for <style> tags */
		ElementType["Style"] = "style";
		/** Type for Any tag */
		ElementType["Tag"] = "tag";
		/** Type for <![CDATA[ ... ]]> */
		ElementType["CDATA"] = "cdata";
		/** Type for <!doctype ...> */
		ElementType["Doctype"] = "doctype";
	})(ElementType || (ElementType = {}));
	Root = ElementType.Root;
	Text$1 = ElementType.Text;
	Directive = ElementType.Directive;
	Comment$1 = ElementType.Comment;
	Script = ElementType.Script;
	Style = ElementType.Style;
	Tag = ElementType.Tag;
	CDATA$1 = ElementType.CDATA;
	Doctype = ElementType.Doctype;
});
// node_modules/sanitize-html/node_modules/htmlparser2/node_modules/domhandler/dist/node.js
/**
* Checks if `node` is an element node.
* @param node Node to check.
* @returns `true` if the node is an element node.
*/
function isTag(node) {
	return isTag$1(node);
}
/**
* Checks if `node` is a CDATA node.
* @param node Node to check.
* @returns `true` if the node is a CDATA node.
*/
function isCDATA(node) {
	return node.type === ElementType.CDATA;
}
/**
* Checks if `node` is a text node.
* @param node Node to check.
* @returns `true` if the node is a text node.
*/
function isText(node) {
	return node.type === ElementType.Text;
}
/**
* Checks if `node` is a comment node.
* @param node Node to check.
* @returns `true` if the node is a comment node.
*/
function isComment(node) {
	return node.type === ElementType.Comment;
}
/**
* Checks if `node` is a directive node.
* @param node Node to check.
* @returns `true` if the node is a directive node.
*/
function isDirective(node) {
	return node.type === ElementType.Directive;
}
/**
* Checks if `node` is a document node.
* @param node Node to check.
* @returns `true` if the node is a document node.
*/
function isDocument(node) {
	return node.type === ElementType.Root;
}
/**
* Checks if `node` has children.
* @param node Node to check.
* @returns `true` if the node has children.
*/
function hasChildren(node) {
	return Object.hasOwn(node, "children");
}
/**
* Clone a node, and optionally its children.
* @param node Node to clone.
* @param recursive Clone child nodes as well.
* @returns A clone of the node.
*/
function cloneNode(node, recursive = false) {
	let result;
	if (isText(node)) result = new Text(node.data);
	else if (isComment(node)) result = new Comment(node.data);
	else if (isTag(node)) {
		const children = recursive ? cloneChildren(node.children) : [];
		const clone = new Element(node.name, { ...node.attribs }, children);
		for (const child of children) child.parent = clone;
		if (node.namespace != null) clone.namespace = node.namespace;
		if (node["x-attribsNamespace"]) clone["x-attribsNamespace"] = { ...node["x-attribsNamespace"] };
		if (node["x-attribsPrefix"]) clone["x-attribsPrefix"] = { ...node["x-attribsPrefix"] };
		result = clone;
	} else if (isCDATA(node)) {
		const children = recursive ? cloneChildren(node.children) : [];
		const clone = new CDATA(children);
		for (const child of children) child.parent = clone;
		result = clone;
	} else if (isDocument(node)) {
		const children = recursive ? cloneChildren(node.children) : [];
		const clone = new Document(children);
		for (const child of children) child.parent = clone;
		if (node["x-mode"]) clone["x-mode"] = node["x-mode"];
		result = clone;
	} else if (isDirective(node)) {
		const instruction = new ProcessingInstruction(node.name, node.data);
		if (node["x-name"] != null) {
			instruction["x-name"] = node["x-name"];
			instruction["x-publicId"] = node["x-publicId"];
			instruction["x-systemId"] = node["x-systemId"];
		}
		result = instruction;
	} else throw new Error(`Not implemented yet: ${node.type}`);
	result.startIndex = node.startIndex;
	result.endIndex = node.endIndex;
	if (node.sourceCodeLocation != null) result.sourceCodeLocation = node.sourceCodeLocation;
	return result;
}
/**
* Clone a list of child nodes.
* @param childs The child nodes to clone.
* @returns A list of cloned child nodes.
*/
function cloneChildren(childs) {
	const children = childs.map((child) => cloneNode(child, true));
	for (let index = 1; index < children.length; index++) {
		children[index].prev = children[index - 1];
		children[index - 1].next = children[index];
	}
	return children;
}
var Node, DataNode, Text, Comment, ProcessingInstruction, NodeWithChildren, CDATA, Document, Element;
var init_node = __esmMin(() => {
	init_dist$5();
	Node = class {
		/** Parent of the node */
		parent = null;
		/** Previous sibling */
		prev = null;
		/** Next sibling */
		next = null;
		/** The start index of the node. Requires `withStartIndices` on the handler to be `true. */
		startIndex = null;
		/** The end index of the node. Requires `withEndIndices` on the handler to be `true. */
		endIndex = null;
		/**
		* Same as {@link parent}.
		* [DOM spec](https://dom.spec.whatwg.org)-compatible alias.
		*/
		get parentNode() {
			return this.parent;
		}
		set parentNode(parent) {
			this.parent = parent;
		}
		/**
		* Same as {@link prev}.
		* [DOM spec](https://dom.spec.whatwg.org)-compatible alias.
		*/
		get previousSibling() {
			return this.prev;
		}
		set previousSibling(previous) {
			this.prev = previous;
		}
		/**
		* Same as {@link next}.
		* [DOM spec](https://dom.spec.whatwg.org)-compatible alias.
		*/
		get nextSibling() {
			return this.next;
		}
		set nextSibling(next) {
			this.next = next;
		}
		/**
		* Clone this node, and optionally its children.
		* @param recursive Clone child nodes as well.
		* @returns A clone of the node.
		*/
		cloneNode(recursive = false) {
			return cloneNode(this, recursive);
		}
	};
	DataNode = class extends Node {
		data;
		/**
		* @param data The content of the data node
		*/
		constructor(data) {
			super();
			this.data = data;
		}
		/**
		* Same as {@link data}.
		* [DOM spec](https://dom.spec.whatwg.org)-compatible alias.
		*/
		get nodeValue() {
			return this.data;
		}
		set nodeValue(data) {
			this.data = data;
		}
	};
	Text = class extends DataNode {
		type = ElementType.Text;
		get nodeType() {
			return 3;
		}
	};
	Comment = class extends DataNode {
		type = ElementType.Comment;
		get nodeType() {
			return 8;
		}
	};
	ProcessingInstruction = class extends DataNode {
		type = ElementType.Directive;
		name;
		constructor(name, data) {
			super(data);
			this.name = name;
		}
		get nodeType() {
			return 1;
		}
		/** If this is a doctype, the document type name (parse5 only). */
		"x-name";
		/** If this is a doctype, the document type public identifier (parse5 only). */
		"x-publicId";
		/** If this is a doctype, the document type system identifier (parse5 only). */
		"x-systemId";
	};
	NodeWithChildren = class extends Node {
		children;
		/**
		* @param children Children of the node. Only certain node types can have children.
		*/
		constructor(children) {
			super();
			this.children = children;
		}
		/** First child of the node. */
		get firstChild() {
			return this.children[0] ?? null;
		}
		/** Last child of the node. */
		get lastChild() {
			return this.children.length > 0 ? this.children[this.children.length - 1] : null;
		}
		/**
		* Same as {@link children}.
		* [DOM spec](https://dom.spec.whatwg.org)-compatible alias.
		*/
		get childNodes() {
			return this.children;
		}
		set childNodes(children) {
			this.children = children;
		}
	};
	CDATA = class extends NodeWithChildren {
		type = ElementType.CDATA;
		get nodeType() {
			return 4;
		}
	};
	Document = class extends NodeWithChildren {
		type = ElementType.Root;
		get nodeType() {
			return 9;
		}
	};
	Element = class extends NodeWithChildren {
		name;
		attribs;
		type;
		/**
		* @param name Name of the tag, eg. `div`, `span`.
		* @param attribs Object mapping attribute names to attribute values.
		* @param children Children of the node.
		* @param type Node type used for the new node instance.
		*/
		constructor(name, attribs, children = [], type = name === "script" ? ElementType.Script : name === "style" ? ElementType.Style : ElementType.Tag) {
			super(children);
			this.name = name;
			this.attribs = attribs;
			this.type = type;
		}
		get nodeType() {
			return 1;
		}
		/**
		* Same as {@link name}.
		* [DOM spec](https://dom.spec.whatwg.org)-compatible alias.
		*/
		get tagName() {
			return this.name;
		}
		set tagName(name) {
			this.name = name;
		}
		get attributes() {
			return Object.keys(this.attribs).map((name) => ({
				name,
				value: this.attribs[name],
				namespace: this["x-attribsNamespace"]?.[name],
				prefix: this["x-attribsPrefix"]?.[name]
			}));
		}
		/** Element namespace (parse5 only). */
		namespace;
		/** Element attribute namespaces (parse5 only). */
		"x-attribsNamespace";
		/** Element attribute namespace-related prefixes (parse5 only). */
		"x-attribsPrefix";
	};
});
// node_modules/sanitize-html/node_modules/htmlparser2/node_modules/domhandler/dist/index.js
var defaultOptions, DomHandler;
var init_dist$4 = __esmMin(() => {
	init_dist$5();
	init_node();
	init_node();
	defaultOptions = {
		withStartIndices: false,
		withEndIndices: false,
		xmlMode: false
	};
	DomHandler = class {
		/** The elements of the DOM */
		dom = [];
		/** The root element for the DOM */
		root = new Document(this.dom);
		/** Called once parsing has completed. */
		callback;
		/** Settings for the handler. */
		options;
		/** Callback whenever a tag is closed. */
		elementCB;
		/** Indicated whether parsing has been completed. */
		done = false;
		/** Stack of open tags. */
		tagStack = [this.root];
		/** A data node that is still being written to. */
		lastNode = null;
		/** Reference to the parser instance. Used for location information. */
		parser = null;
		/**
		* @param callback Called once parsing has completed.
		* @param options Settings for the handler.
		* @param elementCB Callback whenever a tag is closed.
		*/
		constructor(callback, options, elementCB) {
			if (typeof options === "function") {
				elementCB = options;
				options = defaultOptions;
			}
			if (typeof callback === "object") {
				options = callback;
				callback = void 0;
			}
			this.callback = callback ?? null;
			this.options = options ?? defaultOptions;
			this.elementCB = elementCB ?? null;
		}
		onparserinit(parser) {
			this.parser = parser;
		}
		onreset() {
			this.dom = [];
			this.root = new Document(this.dom);
			this.done = false;
			this.tagStack = [this.root];
			this.lastNode = null;
			this.parser = null;
		}
		onend() {
			if (this.done) return;
			this.done = true;
			this.parser = null;
			this.handleCallback(null);
		}
		onerror(error) {
			this.handleCallback(error);
		}
		onclosetag() {
			this.lastNode = null;
			const element = this.tagStack.pop();
			if (this.options.withEndIndices && this.parser) element.endIndex = this.parser.endIndex;
			if (this.elementCB) this.elementCB(element);
		}
		onopentag(name, attribs) {
			const type = this.options.xmlMode ? ElementType.Tag : void 0;
			const element = new Element(name, attribs, void 0, type);
			this.addNode(element);
			this.tagStack.push(element);
		}
		ontext(data) {
			const { lastNode } = this;
			if (lastNode && lastNode.type === ElementType.Text) {
				lastNode.data += data;
				if (this.options.withEndIndices && this.parser) lastNode.endIndex = this.parser.endIndex;
			} else {
				const node = new Text(data);
				this.addNode(node);
				this.lastNode = node;
			}
		}
		oncomment(data) {
			if (this.lastNode && this.lastNode.type === ElementType.Comment) {
				this.lastNode.data += data;
				return;
			}
			const node = new Comment(data);
			this.addNode(node);
			this.lastNode = node;
		}
		oncommentend() {
			this.lastNode = null;
		}
		oncdatastart() {
			const text = new Text("");
			const node = new CDATA([text]);
			this.addNode(node);
			text.parent = node;
			this.lastNode = text;
		}
		oncdataend() {
			this.lastNode = null;
		}
		onprocessinginstruction(name, data) {
			const node = new ProcessingInstruction(name, data);
			this.addNode(node);
		}
		handleCallback(error) {
			if (typeof this.callback === "function") this.callback(error, this.dom);
			else if (error) throw error;
		}
		addNode(node) {
			const parent = this.tagStack[this.tagStack.length - 1];
			const previousSibling = parent.children[parent.children.length - 1];
			if (this.options.withStartIndices && this.parser) node.startIndex = this.parser.startIndex;
			if (this.options.withEndIndices && this.parser) node.endIndex = this.parser.endIndex;
			parent.children.push(node);
			if (previousSibling) {
				node.prev = previousSibling;
				previousSibling.next = node;
			}
			node.parent = parent;
			this.lastNode = null;
		}
	};
});
// node_modules/sanitize-html/node_modules/htmlparser2/node_modules/domutils/dist/querying.js
function filter(isMatch, node, shouldRecurse = true, limit = Number.POSITIVE_INFINITY) {
	return find(isMatch, Array.isArray(node) ? node : [node], shouldRecurse, limit);
}
function find(isMatch, nodes, shouldRecurse, limit) {
	const result = [];
	if (limit <= 0) return result;
	if (!shouldRecurse) {
		const searchedNodes = Array.isArray(nodes) ? nodes : [nodes];
		for (let index = 0; index < searchedNodes.length; index++) {
			const node = searchedNodes[index];
			if (!isMatch(node)) continue;
			result.push(node);
			if (--limit <= 0) break;
		}
		return result;
	}
	/** Stack of the arrays we are looking at. */
	const nodeStack = [Array.isArray(nodes) ? nodes : [nodes]];
	/** Stack of the indices within the arrays. */
	const indexStack = [0];
	while (true) {
		const top = nodeStack.length - 1;
		if (indexStack[top] >= nodeStack[top].length) {
			if (indexStack.length === 1) return result;
			nodeStack.pop();
			indexStack.pop();
			continue;
		}
		const element = nodeStack[top][indexStack[top]++];
		if (isMatch(element)) {
			result.push(element);
			if (--limit <= 0) return result;
		}
		if (hasChildren(element) && element.children.length > 0) {
			indexStack.push(0);
			nodeStack.push(element.children);
		}
	}
}
function findOne(isMatch, nodes, shouldRecurse = true) {
	const searchedNodes = Array.isArray(nodes) ? nodes : [nodes];
	for (const node of searchedNodes) {
		if (isTag(node) && isMatch(node)) return node;
		if (!(shouldRecurse && hasChildren(node))) continue;
		const { children } = node;
		if (children.length > 0) {
			const found = findOneNested(isMatch, children, 1);
			if (found) return found;
		}
	}
	return null;
}
/**
* `findOne` that recurses for the first levels of nesting only.
*
* @param isMatch Function to test nodes on.
* @param nodes Array of nodes to search.
* @param depth Number of levels above `nodes` that were searched recursively.
* @returns The first node that passes `isMatch`.
*/
function findOneNested(isMatch, nodes, depth) {
	if (depth > 256) {
		const root = nodes[Symbol.iterator]();
		const stack = [{
			iterator: root,
			next: root.next
		}];
		let found = null;
		let failure;
		try {
			while (stack.length > 0) {
				const list = stack.pop();
				const next = Reflect.apply(list.next, list.iterator, []);
				if (next.done) continue;
				const node = next.value;
				stack.push(list);
				if (isTag(node) && isMatch(node)) {
					found = node;
					break;
				}
				if (!hasChildren(node)) continue;
				const { children } = node;
				if (children.length > 0) {
					const iterator = children[Symbol.iterator]();
					stack.push({
						iterator,
						next: iterator.next
					});
				}
			}
		} catch (error) {
			failure = { error };
		}
		while (stack.length > 0) try {
			stack.pop()?.iterator.return?.();
		} catch (error) {
			failure ??= { error };
		}
		if (failure) throw failure.error;
		return found;
	}
	for (const node of nodes) {
		if (isTag(node) && isMatch(node)) return node;
		if (!hasChildren(node)) continue;
		const { children } = node;
		if (children.length > 0) {
			const found = findOneNested(isMatch, children, depth + 1);
			if (found) return found;
		}
	}
	return null;
}
/**
* Checks if a tree of nodes contains at least one node passing a test.
*
* @category Querying
* @param isMatch Function to test nodes on.
* @param nodes Array of nodes to search.
* @returns Whether a tree of nodes contains at least one node passing the test.
*/
function existsOne(isMatch, nodes) {
	return findOne(isMatch, nodes) !== null;
}
function findAll(isMatch, nodes) {
	const result = [];
	const nodeStack = [Array.isArray(nodes) ? nodes : [nodes]];
	const indexStack = [0];
	while (true) {
		const top = nodeStack.length - 1;
		if (indexStack[top] >= nodeStack[top].length) {
			if (nodeStack.length === 1) return result;
			nodeStack.pop();
			indexStack.pop();
			continue;
		}
		const element = nodeStack[top][indexStack[top]++];
		if (isTag(element) && isMatch(element)) result.push(element);
		if (hasChildren(element) && element.children.length > 0) {
			indexStack.push(0);
			nodeStack.push(element.children);
		}
	}
}
var init_querying = __esmMin(() => {
	init_dist$4();
});
// node_modules/sanitize-html/node_modules/htmlparser2/node_modules/domutils/dist/traversal.js
/**
* Get a node's children.
*
* @category Traversal
* @param element Node to get the children of.
* @returns `element`'s children, or an empty array.
*/
function getChildren(element) {
	return hasChildren(element) ? element.children : [];
}
function getParent(element) {
	return element.parent || null;
}
/**
* Gets an elements siblings, including the element itself.
*
* Attempts to get the children through the element's parent first. If we don't
* have a parent (the element is a root node), we walk the element's `prev` &
* `next` to get all remaining nodes.
*
* @category Traversal
* @param element Element to get the siblings of.
* @returns `element`'s siblings, including `element`.
*/
function getSiblings(element) {
	const parent = getParent(element);
	if (parent != null) return getChildren(parent);
	const siblings = [element];
	let { prev, next } = element;
	while (prev != null) {
		siblings.push(prev);
		({prev} = prev);
	}
	if (siblings.length > 1) siblings.reverse();
	while (next != null) {
		siblings.push(next);
		({next} = next);
	}
	return siblings;
}
/**
* Gets an attribute from an element.
*
* @category Traversal
* @param element Element to check.
* @param name Attribute name to retrieve.
* @returns The element's attribute value, or `undefined`.
*/
function getAttributeValue(element, name) {
	const { attribs } = element;
	return attribs != null && Object.hasOwn(attribs, name) ? attribs[name] : void 0;
}
/**
* Checks whether an element has an attribute.
*
* @category Traversal
* @param element Element to check.
* @param name Attribute name to look for.
* @returns Returns whether `element` has the attribute `name`.
*/
function hasAttrib(element, name) {
	const { attribs } = element;
	return attribs != null && Object.hasOwn(attribs, name) && attribs[name] != null;
}
/**
* Get the tag name of an element.
*
* @category Traversal
* @param element The element to get the name for.
* @returns The tag name of `element`.
*/
function getName(element) {
	return element.name;
}
/**
* Returns the next element sibling of a node.
*
* @category Traversal
* @param element The element to get the next sibling of.
* @returns `element`'s next sibling that is a tag, or `null` if there is no next
* sibling.
*/
function nextElementSibling(element) {
	let { next } = element;
	while (next !== null && !isTag(next)) ({next} = next);
	return next;
}
/**
* Returns the previous element sibling of a node.
*
* @category Traversal
* @param element The element to get the previous sibling of.
* @returns `element`'s previous sibling that is a tag, or `null` if there is no
* previous sibling.
*/
function prevElementSibling(element) {
	let { prev } = element;
	while (prev !== null && !isTag(prev)) ({prev} = prev);
	return prev;
}
var init_traversal = __esmMin(() => {
	init_dist$4();
});
// node_modules/sanitize-html/node_modules/htmlparser2/node_modules/domutils/dist/legacy.js
/**
* Returns a function to check whether a node has an attribute with a particular
* value.
*
* @param attrib Attribute to check.
* @param value Attribute value to look for.
* @returns A function to check whether the a node has an attribute with a
*   particular value.
*/
function getAttribCheck(attrib, value) {
	if (typeof value === "function") return (element) => isTag(element) && value(getAttributeValue(element, attrib));
	return (element) => isTag(element) && getAttributeValue(element, attrib) === value;
}
/**
* Returns a function that returns `true` if either of the input functions
* returns `true` for a node.
*
* @param isFirstMatch First function to combine.
* @param isSecondMatch Second function to combine.
* @returns A function taking a node and returning `true` if either of the input
*   functions returns `true` for the node.
*/
function combineFuncs(isFirstMatch, isSecondMatch) {
	return (element) => isFirstMatch(element) || isSecondMatch(element);
}
/**
* Returns a function that executes all checks in `options` and returns `true`
* if any of them match a node.
*
* @param options An object describing nodes to look for.
* @returns A function that executes all checks in `options` and returns `true`
*   if any of them match a node.
*/
function compileTest(options) {
	const funcs = Object.entries(options).map(([key, value]) => Object.hasOwn(Checks, key) ? Checks[key](value) : getAttribCheck(key, value));
	return funcs.length === 0 ? null : funcs.reduce(combineFuncs);
}
/**
* Checks whether a node matches the description in `options`.
*
* @category Legacy Query Functions
* @param options An object describing nodes to look for.
* @param node The element to test.
* @returns Whether the element matches the description in `options`.
*/
function testElement(options, node) {
	const test = compileTest(options);
	return test ? test(node) : true;
}
/**
* Returns all nodes that match `options`.
*
* @category Legacy Query Functions
* @param options An object describing nodes to look for.
* @param nodes Nodes to search through.
* @param shouldRecurse Also consider child nodes.
* @param limit Maximum number of nodes to return.
* @returns All nodes that match `options`.
*/
function getElements(options, nodes, shouldRecurse, limit = Number.POSITIVE_INFINITY) {
	const test = compileTest(options);
	return test ? filter(test, nodes, shouldRecurse, limit) : [];
}
/**
* Returns the node with the supplied ID.
*
* @category Legacy Query Functions
* @param id The unique ID attribute value to look for.
* @param nodes Nodes to search through.
* @param shouldRecurse Also consider child nodes.
* @returns The node with the supplied ID.
*/
function getElementById(id, nodes, shouldRecurse = true) {
	if (!Array.isArray(nodes)) nodes = [nodes];
	return findOne(getAttribCheck("id", id), nodes, shouldRecurse);
}
/**
* Returns all nodes with the supplied `tagName`.
*
* @category Legacy Query Functions
* @param tagName Tag name to search for.
* @param nodes Nodes to search through.
* @param shouldRecurse Also consider child nodes.
* @param limit Maximum number of nodes to return.
* @returns All nodes with the supplied `tagName`.
*/
function getElementsByTagName(tagName, nodes, shouldRecurse = true, limit = Number.POSITIVE_INFINITY) {
	return filter(Checks["tag_name"](tagName), nodes, shouldRecurse, limit);
}
/**
* Returns all nodes with the supplied `className`.
*
* @category Legacy Query Functions
* @param className Class name to search for.
* @param nodes Nodes to search through.
* @param shouldRecurse Also consider child nodes.
* @param limit Maximum number of nodes to return.
* @returns All nodes with the supplied `className`.
*/
function getElementsByClassName(className, nodes, shouldRecurse = true, limit = Number.POSITIVE_INFINITY) {
	return filter(getAttribCheck("class", className), nodes, shouldRecurse, limit);
}
/**
* Returns all nodes with the supplied `type`.
*
* @category Legacy Query Functions
* @param type Element type to look for.
* @param nodes Nodes to search through.
* @param shouldRecurse Also consider child nodes.
* @param limit Maximum number of nodes to return.
* @returns All nodes with the supplied `type`.
*/
function getElementsByTagType(type, nodes, shouldRecurse = true, limit = Number.POSITIVE_INFINITY) {
	return filter(Checks["tag_type"](type), nodes, shouldRecurse, limit);
}
var Checks;
var init_legacy = __esmMin(() => {
	init_dist$4();
	init_querying();
	init_traversal();
	Checks = {
		tag_name(name) {
			if (typeof name === "function") return (element) => isTag(element) && name(element.name);
			if (name === "*") return isTag;
			return (element) => isTag(element) && element.name === name;
		},
		tag_type(type) {
			if (typeof type === "function") return (element) => type(element.type);
			return (element) => element.type === type;
		},
		tag_contains(data) {
			if (typeof data === "function") return (element) => isText(element) && data(element.data);
			return (element) => isText(element) && element.data === data;
		}
	};
});
// node_modules/sanitize-html/node_modules/htmlparser2/node_modules/domutils/node_modules/dom-serializer/node_modules/entities/dist/decode-codepoint.js
/**
* True for NUL, UTF-16 surrogates, and values past U+10FFFF.
* @param codePoint Unicode code point to check.
*/
function isInvalidCodePoint(codePoint) {
	return codePoint === 0 || codePoint >= 55296 && codePoint <= 57343 || codePoint > 1114111;
}
/**
* Replace the given code point with U+FFFD if it is NUL (0), a surrogate, or
* outside the valid Unicode range. Code points in the C1 controls range
* (128-159) are remapped to their Windows-1252 equivalents, following the
* HTML spec. All other code points are returned unchanged.
* @param codePoint Unicode code point to convert.
*/
function replaceCodePoint(codePoint) {
	if (isInvalidCodePoint(codePoint)) return 65533;
	if (codePoint >= 128 && codePoint <= 159) return c1[codePoint - 128] || codePoint;
	return codePoint;
}
/**
* Convert the code point of a decoded numeric entity to a string, replacing
* invalid values.
*
* Fast path for plain BMP code points: [1..0x7F] and [0xA0..0xD7FF] pass
* `replaceCodePoint` unchanged (no NUL, C1 remap, surrogate, or out-of-range
* handling) and fit a single charCode. 0xd760 = 0xD800 (the first surrogate)
* - 0xA0.
* @param codePoint Unicode code point to convert.
*/
function codePointToString(codePoint) {
	return codePoint - 1 >>> 0 < 127 || codePoint - 160 >>> 0 < 55136 ? String.fromCharCode(codePoint) : String.fromCodePoint(replaceCodePoint(codePoint));
}
var c1;
var init_decode_codepoint = __esmMin(() => {
	c1 = [
		8364,
		0,
		8218,
		402,
		8222,
		8230,
		8224,
		8225,
		710,
		8240,
		352,
		8249,
		338,
		0,
		381,
		0,
		0,
		8216,
		8217,
		8220,
		8221,
		8226,
		8211,
		8212,
		732,
		8482,
		353,
		8250,
		339,
		0,
		382,
		376
	];
});
// node_modules/sanitize-html/node_modules/htmlparser2/node_modules/domutils/node_modules/dom-serializer/node_modules/entities/dist/generated/decode-data-html.js
var htmlDecodeData;
var init_decode_data_html = __esmMin(() => {
	htmlDecodeData = ["Q=¨`p0AEligMPacutebrevecircyfrgravelphamacrndogonpfpplyFunctionringscrsigntildeumlBackslashrvwedcyecausernoullistafropfrevescrumpeqCHcyOPYacutepitalDifferentialDyleyscaronedilirconintdotedillanterDotfrhiircleDotMinusPlusTimeslockwiseContourIntegralseCurlyDoubleQuoteQuoteolonengruentinttourIntegralpfroductunterClockwiseContourIntegralrossscrupCapDDotrahdJcyScyZcyaggerrrshvcaronyeltafriacriticalAcuteDotubleAcuteGraveTildemondfferentialDopftDotEqualubleContourIntegralDotwnArrowLeftArrowRightArrowTeeongLeftArrowRightArrowRightArrowRightArrowTeeUpArrowDownArrowVerticalBarwnArrowBarUpArrowBreveLeftRightVectorTeeVectorVectorBarRightTeeVectorVectorBarTeeArrowarrowscrtrokENGTHacutecaronircydotfrgravelementmacrptySmallSquareVerySmallSquareogonpfpsilonqualTildeilibriumscrimtaumlxistsponentialEFcyfrilledSmallSquareVerySmallSquareopfrAlluriertrfscrGJcyTammadbrevecedilircydotfrgopfreaterEqualLessFullEqualGreaterLessSlantEqualTildescrtHARDcyacektcircfrilbertSpaceopfrizontalLinescrtrokumpDownHumpEqualIEcyJligOcyacutecircydotfrgravemacrginaryIpliesntegralrsectionvisibleCommaTimesogonpftascrtildeukcymlJcircyfropfscrercyukcyKHcyJcyappacedilyfropfscrLJcyTacutembdangplacetrfrrcaronedilyeftAngleBracketrrowBarRightArrowCeilingDoubleBracketwnTeeVectorVectorBarFloorRightArrowVectorTeeArrowVectorriangleBarEqualUpDownVectorTeeVectorVectorBarVectorBararrowrightarrowssEqualGreaterFullEqualGreaterLessSlantEqualTildefrleftarrowmidotongLeftArrowRightArrowRightArrowleftarrowrightarrowrightarrowpfwerLeftArrowRightArrowscrhtroktMapcyediumSpacellintrffrinusPlusopfscruNJcyacutecaronedilyegativeMediumSpaceThickSpacenSpaceVeryThinSpacestedGreaterGreaterLessLesswLinefroBreaknBreakingSpacepftCongruentupCapDoubleVerticalBarElementqualTildexistsGreaterEqualFullEqualGreaterLessSlantEqualTildeHumpDownHumpEqualLeftTriangleBarEqualssEqualGreaterLessSlantEqualTildeNestedGreaterGreaterLessLessPrecedesEqualSlantEqualReverseElementightTriangleBarEqualSquareSubsetEqualpersetEqualubsetEqualcceedsEqualSlantEqualTildepersetEqualTildeEqualFullEqualTildeVerticalBarscrtildeuOEligacutecircydblacfrgravemacregaicronopfpenCurlyDoubleQuoteQuoterscrlashtildemesumlverBarraceketParenthesisPartialDcyfrhiilusMinusoincareplanepfrecedesEqualSlantEqualTildeimeoductportionalscriQUOTfropfscrRBarrEGacutengrrtlcaronedilyeverseElementquilibriumUpEquilibriumfrhoightAngleBracketrrowBarLeftArrowCeilingDoubleBracketwnTeeVectorVectorBarFloorTeeArrowVectorriangleBarEqualUpDownVectorTeeVectorVectorBarVectorBararrowopfundImpliesrightarrowscrhuleDelayedSHCHcycyOFTcyacutecaronedilircyfrhortDownArrowLeftArrowRightArrowUpArrowigmamallCircleopfqrtuareIntersectionSubsetEqualpersetEqualUnionscrtarubsetEqualcceedsEqualSlantEqualTildehThatmpersetEqualsetTHORNRADESHcycyabucaronedilyfrhereforetaickSpacenSpaceildeEqualFullEqualTildeopfripleDotscrtrokUacuterrocirbrcyevecircydblacfrgravemacrnderBarraceketParenthesisionPlusogonpfpArrowBarDownArrowDownArrowEquilibriumTeeArrowarrowdownarrowperLeftArrowRightArrowsilonringscrtildeumlVDashbarcydashleerbarticalBarLineSeparatorTildeyThinSpacefropfscrvdashWcircedgefropfscrXfriopfscrYAcyIcyUcyacutecircyfropfscrumlZHcyacutecaronydoteroWidthSpacetafropfscraacutebrevecEdircuteyeligfrgravelefsymphphamacrlgpndanddslopevgelemsdaabcdefghrtvbdsphtzarrogonpfpEacireidosproxeqringscrtympeqtildeumlwconintintbNotackcongepsilonprimesimeqrveewedgebrktbrkcongydquoecausemptyvpsirnoutahweenfrigcapircupodotplustimessqcuptartriangledownupuplusveewedgekarowlacklozengesquaretriangledownleftrightnkk12434ocknequivotopfttomwtiexDLRlrHDUduULRlrVHLRhlrboxdLRlrhDUduminusplustimesuLRlrvHLRhlrprimerevevbarscremiimeolbhsubulletmpEeqcacutepandbrcupcapupdotsretoncapsronedilircupssmdotedilmptyvnterdotfrhcyeckmarkiirEceqlearrowleftrightdRSastcircdashefnintmidscirlubsuitoloneqmmatpfnlementxesngdotintpfrodysrrarrossscrubepetdotudarrlreprsclarrppbrcapcapupdotorsrarrmlyeqprecsuccveewedgerenvearrowleftrightveewedwconintintylctydArrHaraggerlethrrshvbkarowlaccaronydaggerrrotseqegltamptyvfishtrharlriamondsuitsegammasinvideontimesonxjcylcornropollarpfteqdotminusplussquareublebarwedgewnarrowdownarrowsharpoonleftrightrbkarowcornropscryoltroktdotrifuarrharwanglezcyigrarreDDototacutestercaronircolonydotefDotrgravesdotlinterslsdotmacrptysetvsp134ngspogonpfparsllussilonvqcircolonsimlantgtrlessualsestivDDvparslrDotarrscrdotimtahumlroxclistpectationonentialefallingdotseqcyemalefiligligligriligjliglatligtnsnofopfrallkvpartintrac123456823534584556878slownscrgElacutemmadpbrevecircydotelqqslantsccdotollesfrggimeljcylEajnEapproxeqqsimopfravescrimeltccirdotlParquestrapproxrrdoteqlessqlesslesssimvertneqqnEhArrairsplfmiltrdcyrcirwbarcirceartsuitlliprconfrksearowwarowoarrmthtokleftarrowrightarrowpfrbarscrlashtrokybullpheniacutecircyecyxclffrgraveiiintntnfinotajligmacrgelinepartthofpedncarefintieodottcalegersrcallarhkprodocygonpftaprodquestscrinEdotsvvtildeukcymljcircyfrmathopfscrercyukcykappavcedilyfrgreenhcyjcyopfscrlAarrrrtailBarrEgHaracuteemptyvgranmbdangdlepquorrbfsfshklpplsimtltailesbarrbrkracekkeslducaronedililubydcaquorrdharusharsheftarrowtailharpoondownupleftarrowsrightarrowsharpoonssquigarrowthreetimesgqqslantsccdotorgessapproxdoteqgtrqgtrgtrsimfishtloorrgEhardulblkjcylarrcornerhardtrimidotoustachenEapproxeqqsimoangrrbrkngleftarrowrightarrowmapstorightarrowoparrowleftrightparflustimeswastbarzengefparltrarrcornerhardmtrisaquocrhimegqbuortroktccirdothreeimeslarrquestrPariefurdsharuharvertneqqnEmDDotacrletesepstodownleftuprkercommaydasheasuredanglefrhoicrodastcirdotnusbdulcpdrnplusodelspfpscrtposultimapmapnGgtvLeftarrowrightarrowltvRightarrowVDashdashablacutengpEidosproxturalsbspumpecapronedilongdotupydasheArrarhkrowdotquivsearimxistsfrgEeqqslantssimtrhArrarrparisdvjcylArrEarrdreftarrowrightarrowqqslantsssimtriemidopftinEdotvabcnivabcparallelsltolintrcueeceqrArrarrcwightarrowtriesccueerhortmidparallelimeqmidparqsubepeubEeseteqqcceqpEeseteqqtglildelgrianglelefteqrightequmerospvDashHarrapdashgetinfinlArretrierArrtriesimwArrarhkrownearoSacutestcircydashblacivotsoldeligfcirrgonravethbarmintlarrcirrossinetmacregaicrondnusopfparerplusrarrderoffmigoforslopevscrlasholtildemesasumlvbarparallelsimltcyercntiodmilptenkfrhivmmatoneitchforkvlanckhkvusacirbcirdouemnsimtwomointintpfundrEapcueecapproxcurlyeqeqnapproxeqqsimsimimesnEapsimodfalarlinesurfptosimurelscriuncspqfrintopfprimescruaternionsintesteqotrAarrrrtailBarrHaraceutedicemptyvngdelequorrapbfscfshklpplsimtlwtailionalsbarrbrkracekkeslducaronedililubydcaldharquorshealinepartsctgfishtloorrhardulovightarrowtailharpoondownupleftarrowsharpoonsrightarrowssquigarrowthreetimesngsingdotseqlarrharmmoustachenmidoangrrbrkparflustimespargtpolintrarrsaquocrhqbuorthreeimesriefltriuluharxsacutebquocEaproncueedilircnEapsimpolintsimydotbeeArrarhkrowctmiswartminusnxtfrownharpchcyyortmidparallelyigmafvmdoteqgElEneplusrarrlarrmallsetminusshpeparslidletesoftcylbarpfpadesuitrqcapsupssubeseteqpesetequareffrarrscretmnmiletarftarfraightepsilonphinsubEdotedotmultnEeplusrarrseteqqneqqimubpccapproxcurlyeqeqnapproxeqqsimsimmngp123EdotsubedothsolublarrmultnEeplusseteqqneqqimubpwArrarhkrownwarzligtargetubrkcaronedilydotelrecfrhere4foretasymvickapproxsimnspkapsimornildemesbardntoeapbotcirforksaprimeradeiangledownlefteqqrighteqdoteminusplussbtimepeziumscryhcytrokwixtoheadleftarrowrightarrowuArrHaracuterrbrcyevecircydarrblacharfishtrgraveharlrblklcornerroptrimacrlogonpfparrowdownarrowharpoonleftrightlussihlonuparrowsrcornerropingtriscrtdotilderifuarrmlwanglevArrBarvDashangrtrepsilonkappanothingphiiroptorhosigmaubsetneqqpsetneqqthetariangleleftrightcydasheebareqlliprbartfrltrinsubpopfproprtriscrubnEepnEezigzagwcircedbargeqierpfropfpreathscrxcapircupdtrifrhArrarrilArrarrmapnisodotpflustimerArrarrscrqcupuplustriveewedgeyacuteycircyenfricyopfscrucymlzacutecaronydoteetrftafrhcyigrarropfscrwjnjC(D%D($(D'%$$ED($'$'$%$'%E$/D'$F%'D(D&#,%%&&$%$)%+%%$E$F$'$&$(#'D&$(%$&4%($(E'%&%($&$)%*$%$%$+)()')($:&5-($'($%*&&&/%%&)%@$'$F$%&&#%%)$&$&$&$(%%%&$(%$$%&%$E$2.&0,.(.(&'%.$F%$&&&(%6)&+*),---&*/1---)-.&)*+,).%*,&,*'('2+,+)1&'1,)2&'&*('($F%'#&D%D($(E&%$$&$ED($)$'%1(2$'%E$)$'((&+$&%%$%D&$(%-#&$E$3)2$F%'%+$&#'D$$'($$($(%&%$$&$E$$$F$./'*,***'*-*($F$$#)$'%$$'$%$.$&%/$&%'$.'(#'$'$&D(D'%$$&$%D($$%&&*%($%&('+%/,($'%E%%$&$($'E%#(%$$E$F$F%'$'#'$&$'$(%$$E$F$F#'D$$(%'%%%+%%$(%'%$$2(',&,-'*'0).+)1&'('-,)'&*(*)(*/&/('/),))/&')-&'('-%1','*'''-'($E$$%+$($/+-'-',+-'-%E%/(-$&%$%'$$#&$%$-%*$E$+$F$&$$#'$($(%'%$$5+-.)+0%5)+%($E$)%1%%%$&,'(&4&*''+H'(&*-(-L-J-'-M-(&O*H&/2F2((%*(***G*M*(&W,K&+.H.-&1'/3F3(&O2(.I4('H,(().H.-.H(I.(&(+(+,+(&.$FD($$#(D(D'%$$($ED($'%&%($F$6,($$$FE'D(&&D&$)('+&'.#+$%$E$%$$$+$/%%$$%)+(+-+(%&%(&*-%$F%$C'$E$&$F#(D%$(%%%%'%$(%'%$$$%/+-*0$%$%$3)'-&-,(*(0*.,)2&(((&+(+))*0&0((/*,*)0&().&(($&%-$-$&%$$-#)%%$($($$%'%'%&%$$E$0(,(-(*$'$-$F$&%')/))/(+)1()($F$&$%&&)(%)+(+-+(&(%$%$&(+(&&C($'$'%%$%%$$(%'%$$E$+&%%K&)$'(((,(($F$+$F%'C)%%''$'&&D'%$$($ED($'$*)',&(.%&('$'%E$)*&*,%,%.%&((%(%,%/(-%%'&$'$F$(D&#($&$%$'($$%%'&$'*+'+,+(&-$E$F$F$(#($'$E$F$F#F$$$F$F#'$&$&D($'%$$E$F$F$&#'$($(%$$&$0%%$%$&$FC)$($$%D%$E&E&%$D'$$%DD($)&%%&$'&%E$$%&&&$&(&$%$&$&%&&)%*$*$*$*$*$*$*$&%(%*$&&'$&'$'%E$$%$%'%$%%%%%')%D'$F%$%&(%D(D&$*%&#'$*'*'('&*%%'&&)%$&''$'%$$'$()$%(%&%'%%&$&'$E$('&'%&''''(&('&&/.%&(&&&($($.()(+0'0'0(&%%&'$&%%&$E&G%%$F%$&&%'%&'$'$'$&$'$'$'$'$&%'$'$'$&$'$'$'$'$'$'$&&&%'$'$'$&$'$'$'$'$&(&'&(&%'$'$'$&$'$'$'$'$'$'$$($'E'$F%&%%'$%%'$''$&'%%%'$'$($#)%$&&&(&&'%&&&D%&&%$'&&E'%&%&(%$&D'%(E%'($E$&%&('%$$%&$&$'%'..()%*$*&*'*'&$&(&&&'$'(&$'($)$%&($&$'%'))&%%'&&&%E&&F$'%$'%&$F%%'$&$'$$'$))$%&&%%')$%$&(&&'%&&&%&D%')$&+*'(&((F&&.-(%&%&$*%&$(#'$&$(%'%%%%'$$)%&$(%$$$%(&%%(D%%&%($(%D$''$$&'&*''$%$%(%&%$F&)*&&$&$(&&$(%E%$&%(&&(&'&)%/%*'-'..($*%'&&$F&$%%%'$'%%'$$'%&$)$&%)#(%%D(%'$(%%G$%'%$$&$$$'%D$$E'%$&&$$%)%$%$&&$'%&(&($%%'%($$%%%$'%E$&'%%&%%'&'$$(&'%&&**'%'&&&%(%%)$'%&$&%&%%$%E$D&%%$&%&%,&,#0$%$($(%&&&%D$'$G$&%&%&$&$F%'&$'$$*D(($H$($($($'%($G%($($'%'%($'%&%%&$F#%%$$(%&($%$$($'%$$&$$%$%$&$&(%$&%&&)$*$&D'%$E$$%$$'$&$$%$%$%$$%%%''%$&$'$%&$F$'$&%%'$'$D$%%&%%&%'%(%*'%&&&)((&'&&$K%E#'$(%%%'%'&$'&'$$&$'$()&%'%'$E$*&($'%'%.'-%E%'$F%'%'$(%'C)$$E&%$$&E&$%%DD($$%'&%%'%&$'$'&%''''&%%%%&$$%'%&(&%'%$&&&(''&(&'$&%&%E%%$'D($F%%'$'&'$($'$$$%'$'E%#(%$$E$'$F$F%'$'#(($$(%$$E$($&$&$F$F#(%%%'$'$$%$$&$(%)%'%'%%'$'%%$E&%%'$(%'%'%'%'%'&'%%$&&&$'D$'%&%'($&%'&)$$(%'&%%%%$$&%&($%(&(%%$$%*,''..%'-'-1$,+,-'-%$%$&$&(%$&%&&)$*$&D'%&*'&'()''&'&$(%'%D$$%$$''$($%&$&$$%&%)%'%&$(%')'$%%%''%$&$'$%&$'&%%&%.+-')'-%.,(%&&D&&%(%'&&%$&'&$$&'%$'%)%&($%$%&$(%E%$%%'$'$%%&%($%'D$%%&%%&%'%'%'%(%'&$'$'$$*&'$K%E#(D&%%&$'&%$&&)')')%%'$(%$$'$/$E$%D'%$&&&&F&%&($($)$$&%%$($(%E$$$F%'$$%)%&#F%D&D$,(-%D%D&D$-$(%'$'%'%E%$&D&E&%&'%&(%*$D&%F(D$&&&%'%&(F%%%$$'$$%&%''$(%%F%'%'&E%')$$E$E%$&$'D'H&D%&%$&$$'%&%&$$%$&$%$$&$'%D%&%%%$&*(-&$'D'H&D'$%&%$&%($$&$FE$&%(D(F(%)$)$&%(%)$)$$&'('E'D%(%$&&&D'$(E$'%&(D(D%,%&($$%&&&D&D%*)+%%'$($%&%&%((%%%'D'$'F*%,D&%(E&$'D'$'F*%,D$&E'%%%.0%,(1%$$%$&&&%$(%'%E%'%E&D%(%'&D&D'F%'&G%F$'%''$(%%'#%D(%%$&G$%$$'%'%%%%%'$'$'%D$&E'%$$'%$$&$'%&&'%&%$$'%&%(&$&&$F$&%&%&$$%&%$&%(%F$F$%'%%%(%$$&E'%%D(&&)%D&$'#&F$''&&'$&$$%$(&&&&&$&'$E$%&$%'%&$$%*%$$()$'%%%'''$'&'%($'$G%'&'&$$$*%EE&$$%$%%%&%$&$')'*'%'*(&(&'&%&($%%&%&&%%&(''''&$'%%&%'$F%$$(#F$&$F$($F$-'&%&(%E%#(%%%'$'$&$F&&%&%)%%'$'$'%E&%%'%'$(%'$'%'%'%'%'&'%'$%'&%('$'%&%'($&%'&)$$(%'&%%%%$$&%(%&($%%$&'&'''$%%E$$(%'%D$''$($%$&$$,-'(./%(-,+(.(-(-%%%-$'%&%$$()'$'$'&%%&%&&D&&%($&'%%)$'$(%E%$%%&%($$(%'%%'$'$''$)$$#)$'$$%$%%&&%&%$&&%&%%&%&&%)%&%$$&'$'$$'%''$(%E%%%%'%)'$%%$E&&$'%'&$%)(+E$$'($($%$&&&$'$&$'$&$'$&%&'&'$'$/&&%)%%&%%$&$'D$(%$&$'%%E$()&&$$'(D&%(D%&($(&+%'$($(&+%%$&&($&$$'$F%'%'%'$&'$%0+&&%$%&$&&&$'&&'&%'$&'&'&&)%+$)&,$'%'%($%%')'*'%'*(&(&'&%$%%%$F$F$F$&$&&'&&$'&&'(%&'&'&%'$&'&&)%+$)&,$'%'%($$'%''$(%%'D'#)%$$&$(%'%$$&$($E$(('&%(&($%,(&&&%&&&E&$'E&($)%($%%$&%$&&&&&D'&%%$($'%)+'+'/%+$+(0%&&&$&(&'&%&'%)$F&$%&%'$'%1*-#'$&D(%%$'&&D'%$$'%'%&$(%DD($''$%&$()%&&%&$'E$$'%E$)%,%.,(%&%%'$'&%+$()%&&%&%&$F$'%'%%'$$'E%$)#'$&'$$'$(%+&(&*&&'$'(&$'%&('K/D(J/D&('..($%$'$%&&&%%'%'&$$E$'$G'D$F$'$'$F%G(D&F(D$)#($(&%($%'$E$F$$$$%'$F#'%&%%$'$E$'%&$$$'%&$&$&$'%E&&%'$'%&$F%'$(%&$&$(C)&$$'%$D%$E$&$F$F$&E%#)$(%$$&$(%%$E$&$)$F$F$%%%0@0000H8H40H000047P00P@001000@0B0HP@:H9T8P000LB8d@800@I0<110000QQ8400P10030005940@410020000Q02000@0200000@P0101@8000440400000000808000000000@00000000P`0000000040400@0004<000000000008000030000000000P020T400020@0@00000000000000000000000000P0000000400400000400220080000100000000000000000P000000000000P000000@00402000000000@00000000000000000000040000000000000", "Æ&ÁĂÂА𝔄ÀΑĀ⩓Ą𝔸⁡Å𝒜≔ÃÄ∖⫧⌆Б∵ℬΒ𝔅𝔹˘ℬ≎Ч©Ć⋒ⅅℭČÇĈ∰Ċ¸·ℭΧ⊙⊖⊕⊗∲”’∷⩴≡∯∮ℂ∐∳⨯𝒞⋓≍ⅅ⤑ЂЅЏ‡↡⫤ĎД∇Δ𝔇´˙˝`˜⋄ⅆ𝔻¨⃜≐∯¨⇓⇐⇔⫤⟸⟺⟹⇒⊨⇑⇕∥↓⤓⇵̑⥐⥞↽⥖⥟⇁⥗⊤↧⇓𝒟ĐŊÐÉĚÊЭĖ𝔈È∈Ē◻▫Ę𝔼Ε⩵≂⇌ℰ⩳ΗË∃ⅇФ𝔉◼▪𝔽∀ℱℱЃ>ΓϜĞĢĜГĠ𝔊⋙𝔾≥⋛≧⪢≷⩾≳𝒢≫Ъˇ^Ĥℌℋℍ─ℋĦ≎≏ЕĲЁÍÎИİℑÌℑĪⅈ⇒∬∫⋂⁣⁢Į𝕀ΙℐĨІÏĴЙ𝔍𝕁𝒥ЈЄХЌΚĶК𝔎𝕂𝒦Љ<ĹΛ⟪ℒ↞ĽĻЛ⟨←⇤⇆⌈⟦⥡⇃⥙⌊↔⥎⊣↤⥚⊲⧏⊴⥑⥠↿⥘↼⥒⇐⇔⋚≦≶⪡⩽≲𝔏⋘⇚Ŀ⟵⟷⟶⟸⟺⟹𝕃↙↘ℒ↰Ł≪⤅М ℳ𝔐∓𝕄ℳΜЊŃŇŅН​​​​≫≪\n𝔑⁠\xA0ℕ⫬≢≭∦∉≠≂̸∄≯≱≧̸≫̸≹⩾̸≵≎̸≏̸⋪⧏̸⋬≮≰≸≪̸⩽̸≴⪢̸⪡̸⊀⪯̸⋠∌⋫⧐̸⋭⊏̸⋢⊐̸⋣⊂⃒⊈⊁⪰̸⋡≿̸⊃⃒⊉≁≄≇≉∤𝒩ÑΝŒÓÔОŐ𝔒ÒŌΩΟ𝕆“‘⩔𝒪ØÕ⨷Ö‾⏞⎴⏜∂П𝔓ΦΠ±ℌℙ⪻≺⪯≼≾″∏∷∝𝒫Ψ\"𝔔ℚ𝒬⤐®Ŕ⟫↠⤖ŘŖРℜ∋⇋⥯ℜΡ⟩→⇥⇄⌉⟧⥝⇂⥕⌋⊢↦⥛⊳⧐⊵⥏⥜↾⥔⇀⥓⇒ℝ⥰⇛ℛ↱⧴ЩШЬŚ⪼ŠŞŜС𝔖↓←→↑Σ∘𝕊√□⊓⊏⊑⊐⊒⊔𝒮⋆⋐⋐⊆≻⪰≽≿∋∑⋑⊃⊇⋑Þ™ЋЦ	ΤŤŢТ𝔗∴Θ   ∼≃≅≈𝕋⃛𝒯ŦÚ↟⥉ЎŬÛУŰ𝔘ÙŪ_⏟⎵⏝⋃⊎Ų𝕌↑⤒⇅↕⥮⊥↥⇑⇕↖↗ϒΥŮ𝒰ŨÜ⊫⫫В⊩⫦⋁‖‖∣|❘≀ 𝔙𝕍𝒱⊪Ŵ⋀𝔚𝕎𝒲𝔛Ξ𝕏𝒳ЯЇЮÝŶЫ𝔜𝕐𝒴ŸЖŹŽЗŻ​Ζℨℤ𝒵áă∾∾̳∿â´аæ⁡𝔞àℵℵαā⨿&∧⩕⩜⩘⩚∠⦤∠∡⦨⦩⦪⦫⦬⦭⦮⦯∟⊾⦝∢Å⍼ą𝕒≈⩰⩯≊≋'≈≊å𝒶*≈≍ãä∳⨑⫭≌϶‵∽⋍⊽⌅⌅⎵⎶≌б„∵∵⦰϶ℬβℶ≬𝔟⋂◯⋃⨀⨁⨂⨆★▽△⨄⋁⋀⤍⧫▪▴▾◂▸␣▒░▓█=⃥≡⃥⌐𝕓⊥⊥⋈╗╔╖╓═╦╩╤╧╝╚╜╙║╬╣╠╫╢╟⧉╕╒┐┌─╥╨┬┴⊟⊞⊠╛╘┘└│╪╡╞┼┤├‵˘¦𝒷⁏∽⋍\\⧅⟈••≎⪮≏≏ć∩⩄⩉⩋⩇⩀∩︀⁁ˇ⩍čçĉ⩌⩐ċ¸⦲¢·𝔠ч✓✓χ○⧃ˆ≗↺↻®Ⓢ⊛⊚⊝≗⨐⫯⧂♣♣:≔≔,@∁∘∁ℂ≅⩭∮𝕔∐©℗↵✗𝒸⫏⫑⫐⫒⋯⤸⤵⋞⋟↶⤽∪⩈⩆⩊⊍⩅∪︀↷⤼⋞⋟⋎⋏¤↶↷⋎⋏∲∱⌭⇓⥥†ℸ↓‐⊣⤏˝ďдⅆ‡⇊⩷°δ⦱⥿𝔡⇃⇂⋄⋄♦♦¨ϝ⋲÷÷⋇⋇ђ⌞⌍$𝕕˙≐≑∸∔⊡⌆↓⇊⇃⇂⤐⌟⌌𝒹ѕ⧶đ⋱▿▾⇵⥯⦦џ⟿⩷≑é⩮ě≖ê≕эėⅇ≒𝔢⪚è⪖⪘⪙⏧ℓ⪕⪗ē∅∅∅   ŋ ę𝕖⋕⧣⩱εεϵ≖≕≂⪖⪕=≟≡⩸⧥≓⥱ℯ≐≂ηðë€!∃ℰⅇ≒ф♀ﬃﬀﬄ𝔣ﬁfj♭ﬂ▱ƒ𝕗∀⋔⫙⨍½⅓¼⅕⅙⅛⅔⅖¾⅗⅜⅘⅚⅝⅞⁄⌢𝒻≧⪌ǵγϝ⪆ğĝгġ≥⋛≥≧⩾⩾⪩⪀⪂⪄⋛︀⪔𝔤≫⋙ℷѓ≷⪒⪥⪤≩⪊⪊⪈⪈≩⋧𝕘`ℊ≳⪎⪐>⪧⩺⋗⦕⩼⪆⥸⋗⋛⪌≷≳≩︀≩︀⇔ ½ℋъ↔⥈↭ℏĥ♥♥…⊹𝔥⤥⤦⇿∻↩↪𝕙―𝒽ℏħ⁃‐í⁣îие¡⇔𝔦ìⅈ⨌∭⧜℩ĳīℑℐℑı⊷Ƶ∈℅∞⧝ı∫⊺ℤ⊺⨗⨼ёį𝕚ι⨼¿𝒾∈⋹⋵⋴⋳∈⁢ĩіïĵй𝔧ȷ𝕛𝒿јєκϰķк𝔨ĸхќ𝕜𝓀⇚⇐⤛⤎≦⪋⥢ĺ⦴ℒλ⟨⦑⟨⪅«←⇤⤟⤝↩↫⤹⥳↢⪫⤙⪭⪭︀⤌❲{[⦋⦏⦍ľļ⌈{л⤶“„⥧⥋↲≤←↢↽↼⇇↔⇆⇋↭⋋⋚≤≦⩽⩽⪨⩿⪁⪃⋚︀⪓⪅⋖⋚⪋≶≲⥼⌊𝔩≶⪑↽↼⥪▄љ≪⇇⌞⥫◺ŀ⎰⎰≨⪉⪉⪇⪇≨⋦⟬⇽⟦⟵⟷⟼⟶↫↬⦅𝕝⨭⨴∗_◊◊⧫(⦓⇆⌟⇋⥭‎⊿‹𝓁↰≲⪍⪏[‘‚ł<⪦⩹⋖⋋⋉⥶⩻⦖◃⊴◂⥊⥦≨︀≨︀∺¯♂✠✠↦↦↧↤↥▮⨩м—∡𝔪℧µ∣*⫰·−⊟∸⨪⫛…∓⊧𝕞∓𝓂∾μ⊸⊸⋙̸≫⃒≫̸⇍⇎⋘̸≪⃒≪̸⇏⊯⊮∇ń∠⃒≉⩰̸≋̸ŉ≉♮♮ℕ\xA0≎̸≏̸⩃ňņ≇⩭̸⩂н–≠⇗⤤↗↗≐̸≢⤨≂̸∄∄𝔫≧̸≱≱≧̸⩾̸⩾̸≵≯≯⇎↮⫲∋⋼⋺∋њ⇍≦̸↚‥≰↚↮≰≦̸⩽̸⩽̸≮≴≮⋪⋬∤𝕟¬∉⋹̸⋵̸∉⋷⋶∌∌⋾⋽∦∦⫽⃥∂̸⨔⊀⋠⪯̸⊀⪯̸⇏↛⤳̸↝̸↛⋫⋭⊁⋡⪰̸𝓃∤∦≁≄≄∤∦⋢⋣⊄⫅̸⊈⊂⃒⊈⫅̸⊁⪰̸⊅⫆̸⊉⊃⃒⊉⫆̸≹ñ≸⋪⋬⋫⋭ν#№ ⊭⤄≍⃒⊬≥⃒>⃒⧞⤂≤⃒<⃒⊴⃒⤃⊵⃒∼⃒⇖⤣↖↖⤧Ⓢó⊛⊚ôо⊝ő⨸⊙⦼œ⦿𝔬˛ò⧁⦵Ω∮↺⦾⦻‾⧀ōωο⦶⊖𝕠⦷⦹⊕∨↻⩝ℴℴªº⊶⩖⩗⩛ℴø⊘õ⊗⨶ö⌽∥¶∥⫳⫽∂п%.‰⊥‱𝔭φϕℳ☎π⋔ϖℏℎℏ+⨣⊞⨢∔⨥⩲±⨦⨧±⨕𝕡£≺⪳⪷≼⪯≺⪷≼⪯⪹⪵⋨≾′ℙ⪵⪹⋨∏⌮⌒⌓∝∝≾⊰𝓅ψ 𝔮⨌𝕢⁗𝓆ℍ⨖?≟\"⇛⇒⤜⤏⥤∽̱ŕ√⦳⟩⦒⦥⟩»→⥵⇥⤠⤳⤞↪↬⥅⥴↣↝⤚∶ℚ⤍❳}]⦌⦎⦐řŗ⌉}р⤷⥩””↳ℜℛℜℝ▭®⥽⌋𝔯⇁⇀⥬ρϱ→↣⇁⇀⇄⇌⇉↝⋌˚≓⇄⇌‏⎱⎱⫮⟭⇾⟧⦆𝕣⨮⨵)⦔⨒⇉›𝓇↱]’’⋌⋊▹⊵▸⧎⥨℞ś‚≻⪴⪸š≽⪰şŝ⪶⪺⋩⨓≿с⋅⊡⩦⇘⤥↘↘§;⤩∖∖✶𝔰⌢♯щш∣∥­σςς∼⩪≃≃⪞⪠⪝⪟≆⨤⥲←∖⨳⧤∣⌣⪪⪬⪬︀ь/⧄⌿𝕤♠♠∥⊓⊓︀⊔⊔︀⊏⊑⊏⊑⊐⊒⊐⊒□□▪▪→𝓈∖⌣⋆☆★ϵϕ¯⊂⫅⪽⊆⫃⫁⫋⊊⪿⥹⊂⊆⫅⊊⫋⫇⫕⫓≻⪸≽⪰⪺⪶⋩≿∑♪⊃¹²³⫆⪾⫘⊇⫄⟉⫗⥻⫂⫌⊋⫀⊃⊇⫆⊋⫌⫈⫔⫖⇙⤦↙↙⤪ß⌖τ⎴ťţт⃛⌕𝔱∴∴θϑϑ≈∼ ≈∼þ˜×⊠⨱⨰∭⤨⊤⌶⫱𝕥⫚⤩‴™▵▿◃⊴≜▹⊵◬≜⨺⨹⧍⨻⏢𝓉цћŧ≬↞↠⇑⥣ú↑ўŭûу⇅ű⥮⥾𝔲ù↿↾▀⌜⌜⌏◸ū¨ų𝕦↑↕↿↾⊎υϒυ⇈⌝⌝⌎ů◹𝓊⋰ũ▵▴⇈ü⦧⇕⫨⫩⊨⦜ϵϰ∅ϕϖ∝↕ϱς⊊︀⫋︀⊋︀⫌︀ϑ⊲⊳в⊢∨⊻≚⋮||𝔳⊲⊂⃒⊃⃒𝕧∝⊳𝓋⫋︀⊊︀⫌︀⊋︀⦚ŵ⩟∧≙℘𝔴𝕨℘≀≀𝓌⋂◯⋃▽𝔵⟺⟷ξ⟸⟵⟼⋻⨀𝕩⨁⨂⟹⟶𝓍⨆⨄△⋁⋀ýяŷы¥𝔶ї𝕪𝓎юÿźžзżℨζ𝔷ж⇝𝕫𝓏‍‌"];
});
// node_modules/sanitize-html/node_modules/htmlparser2/node_modules/domutils/node_modules/dom-serializer/node_modules/entities/dist/internal/decode-data-format.js
/**
* The exact 32-bit key for a name occurring at `nameStart` with `length`
* chars. Covers the first two and last two characters plus the length;
* middle characters are verified separately against the names blob.
*
* The hot decoder inlines this computation; tests assert both stay in sync
* by looking every entity up through the public API.
* @param text Text containing the name.
* @param nameStart Index of the name's first character.
* @param length Length of the name.
*/
function exactKey(text, nameStart, length) {
	return text.charCodeAt(nameStart) << 25 | text.charCodeAt(nameStart + 1) << 18 | text.charCodeAt(nameStart + length - 2) << 11 | CHAR_REMAP[text.charCodeAt(nameStart + length - 1)] << 5 | length;
}
/**
* The 10-bit (c0,c1) class index used by the probe front end. The function
* was chosen by exhaustive search over load-free mixers for minimal
* candidate-set collisions on the real entity set.
* @param c0 First char code of the candidate name.
* @param c1 Second char code.
*/
function pairIndex(c0, c1) {
	return (c0 * 3 << 3 ^ c1) & 1023;
}
/**
* First candidate bucket for a key in a table of `buckets` buckets.
* @param key Exact key.
* @param buckets Bucket count.
*/
function bucketOne(key, buckets) {
	return (Math.imul(key, BUCKET_HASH_1) >>> 16) * buckets >>> 16;
}
/**
* Second candidate bucket for a key.
* @param key Exact key.
* @param buckets Bucket count.
*/
function bucketTwo(key, buckets) {
	return (Math.imul(key, BUCKET_HASH_2) >>> 16) * buckets >>> 16;
}
/**
* Build the lookup structures from a serialized dataset.
* @param packed Serialized decode data, see `decode-data-format.ts`.
*/
function initDecodeData(packed) {
	const [data, values] = packed;
	const nameCount = data.charCodeAt(0) - 48 << 6 | data.charCodeAt(1) - 48;
	const suffixesLength = data.charCodeAt(2) - 48 << 6 | data.charCodeAt(3) - 48;
	const buckets = data.charCodeAt(4) - 48 << 6 | data.charCodeAt(5) - 48;
	const metaStart = 6 + suffixesLength;
	const choicesStart = metaStart + 2 * nameCount;
	const slotCount = 2 * buckets;
	const keys = new Int32Array(slotCount);
	const slotMidOff = new Uint16Array(slotCount);
	const slotValue = new Uint16Array(slotCount);
	const lengthBits = new Uint32Array(PAIR_TABLE_SIZE);
	const middleOffsets = /* @__PURE__ */ new Map();
	const middles = [];
	let name = "";
	let suffixOffset = 6;
	let valueOffset = 0;
	for (let index = 0; index < nameCount; index++) {
		const meta0 = data.charCodeAt(metaStart + 2 * index) - 35;
		const meta1 = data.charCodeAt(metaStart + 2 * index + 1) - 35;
		const prefixLength = meta0 & 31;
		const length = prefixLength + (meta1 & 31);
		const valueLength = (meta1 >> 5) + 1;
		name = name.slice(0, prefixLength) + data.slice(suffixOffset, suffixOffset + length - prefixLength);
		suffixOffset += length - prefixLength;
		const key = exactKey(name, 0, length);
		let slot = 2 * ((data.charCodeAt(choicesStart + Math.floor(index / 6)) - 48 & 1 << index % 6) === 0 ? bucketOne : bucketTwo)(key, buckets);
		if (keys[slot] !== 0) slot += 1;
		keys[slot] = key;
		if (length > 4) {
			const middle = name.slice(2, length - 2);
			const existing = middleOffsets.get(middle);
			if (existing === void 0) {
				middleOffsets.set(middle, middles.length);
				slotMidOff[slot] = middles.length;
				for (let middleIndex = 0; middleIndex < middle.length; middleIndex += 2) middles.push(middle.charCodeAt(middleIndex) | middle.charCodeAt(middleIndex + 1) << 16);
			} else slotMidOff[slot] = existing;
		}
		const pair = pairIndex(name.charCodeAt(0), name.charCodeAt(1));
		lengthBits[pair] |= length <= 16 ? 1 << length - 2 : 32768;
		if ((meta0 & 32) !== 0) lengthBits[pair] |= 1 << length - 2 + 16;
		slotValue[slot] = valueOffset << 2 | valueLength - 1 | (meta0 & 32) >> 4;
		valueOffset += valueLength;
	}
	return {
		keys,
		buckets,
		slotMidOff,
		slotValue,
		values,
		lengthBits,
		middles: new Uint32Array(middles)
	};
}
var BUCKET_HASH_1, BUCKET_HASH_2, PAIR_TABLE_SIZE, CHAR_REMAP;
var init_decode_data_format = __esmMin(() => {
	BUCKET_HASH_1 = 0x9e3779b1;
	BUCKET_HASH_2 = 0x85ebca6b;
	PAIR_TABLE_SIZE = 1024;
	CHAR_REMAP = (() => {
		const remap = /* @__PURE__ */ new Uint8Array(128);
		for (let code = 48; code <= 57; code++) remap[code] = code - 47;
		for (let code = 65; code <= 90; code++) remap[code] = code - 54;
		for (let code = 97; code <= 122; code++) remap[code] = code - 60;
		return remap;
	})();
});
// node_modules/sanitize-html/node_modules/htmlparser2/node_modules/domutils/node_modules/dom-serializer/node_modules/entities/dist/decode.js
/**
* Unsigned subtraction trick: (code - lo) >>> 0 wraps negatives to large
* values, so a single `<=` covers the entire [lo..hi] range check.
* @param code Code point to check.
*/
function isNumber(code) {
	return code - CHAR_ZERO >>> 0 <= 9;
}
function isAlphaNumeric(code) {
	return isNumber(code) || (code | TO_LOWER_BIT) - CHAR_LOWER_A >>> 0 <= 25;
}
/**
* Checks if the given character is a valid end character for an entity in an attribute.
*
* Attribute values that aren't terminated properly aren't parsed, and shouldn't lead to a parser error.
* See the example in https://html.spec.whatwg.org/multipage/parsing.html#named-character-reference-state
* @param code Code point to check.
*/
function isEntityInAttributeInvalidEnd(code) {
	return code === CHAR_EQUALS || isAlphaNumeric(code);
}
/**
* The replacement string for a packed `slotValue` entry. Most values need
* just one UTF-16 code unit.
* @param packed Replacement offset, legacy flag, and length from `htmlSlotValue`.
*/
function emitHtmlValue(packed) {
	const off = packed >> 2;
	return (packed & 1) === 0 ? htmlValues.charAt(off) : htmlValues.slice(off, off + (packed & 1) + 1);
}
/**
* Find the slot matching `text[start..start+length)`, or -1. A match proves
* every character of the span (exact key + middle comparison).
* @param text Input text.
* @param start Start of the span in `text`.
* @param length Length of the span.
*/
function findSlotHtml(text, start, length) {
	const c0 = text.charCodeAt(start);
	const c1 = text.charCodeAt(start + 1);
	const c2 = text.charCodeAt(start + length - 2);
	const c3 = text.charCodeAt(start + length - 1);
	if ((c0 | c1 | c2 | c3) > 127) return -1;
	const key = c0 << 25 | c1 << 18 | c2 << 11 | CHAR_REMAP[c3] << 5 | length;
	let slot = 2 * ((Math.imul(key, BUCKET_HASH_1) >>> 16) * htmlBuckets >>> 16);
	for (let attempt = 0;; attempt++) {
		if (htmlKeys[slot] === key && (length <= 4 || isMidMatchHtml(slot, text, start, length))) return slot;
		if (htmlKeys[slot + 1] === key && (length <= 4 || isMidMatchHtml(slot + 1, text, start, length))) return slot + 1;
		if (attempt === 1) return -1;
		slot = 2 * ((Math.imul(key, BUCKET_HASH_2) >>> 16) * htmlBuckets >>> 16);
	}
}
/**
* Compare the middle characters (positions 2..length-3) of the candidate at
* `slot` against the input. The key already proves the outer characters and
* the length. Names of length at most four are accepted by the caller.
* @param slot Slot of the candidate.
* @param text Input text.
* @param start Start of the span in `text`.
* @param length Length of the span.
*/
function isMidMatchHtml(slot, text, start, length) {
	let wordIndex = htmlSlotMidOff[slot];
	let index = start + 2;
	const end = start + length - 2;
	while (index + 1 < end) {
		if ((text.charCodeAt(index) | text.charCodeAt(index + 1) << 16) !== htmlMiddles[wordIndex++]) return false;
		index += 2;
	}
	return index === end || text.charCodeAt(index) === (htmlMiddles[wordIndex] & 65535);
}
/**
* Recover the consumed count before the next numeric parse can overwrite
* `longNumericConsumed`. This avoids allocating a tuple for each reference.
* @param packed Packed result of `parseNumericEntity`.
*/
function unpackConsumed(packed) {
	const consumed = packed >>> NUMERIC_CONSUMED_SHIFT;
	return consumed === NUMERIC_CONSUMED_OVERFLOW ? longNumericConsumed : consumed;
}
/**
* Parse a numeric entity starting right after the `#`. In legacy mode the
* terminating semicolon is optional. Returns the number of characters
* consumed (counting the `&` and `#`) packed with the code point (see
* the packing constants above), or 0 if there is no valid numeric entity at this
* position.
* @param input Input string.
* @param offset Index right after the `#`.
* @param isStrict Whether a terminating semicolon is required.
*/
function parseNumericEntity(input, offset, isStrict) {
	const inputLength = input.length;
	let index = offset;
	let codePoint = 0;
	let digitsStart;
	if ((input.charCodeAt(index) | TO_LOWER_BIT) === CHAR_LOWER_X) {
		index += 1;
		digitsStart = index;
		while (index < inputLength) {
			const char = input.charCodeAt(index);
			if (char >= 128) break;
			const digit = numericDigits[char];
			if (digit <= 15) {
				codePoint = codePoint * 16 + digit;
				index++;
			} else break;
		}
	} else {
		digitsStart = index;
		while (index < inputLength) {
			const char = input.charCodeAt(index);
			if (char >= 128) break;
			const digit = numericDigits[char];
			if (digit <= 9) {
				codePoint = codePoint * 10 + digit;
				index++;
			} else break;
		}
	}
	if (index === digitsStart) return 0;
	if (codePoint > 1114111) codePoint = 1114112;
	let consumed = index - offset + 2;
	if (index < inputLength && input.charCodeAt(index) === CHAR_SEMI) consumed += 1;
	else if (isStrict) return 0;
	if (consumed >= NUMERIC_CONSUMED_OVERFLOW) {
		longNumericConsumed = consumed;
		consumed = NUMERIC_CONSUMED_OVERFLOW;
	}
	return consumed << NUMERIC_CONSUMED_SHIFT | codePoint;
}
/**
* Find the longest legacy (semicolon-less) match for the name starting at
* `start`, using the per-class legacy length bits. Returns
* `slot << 3 | matchLength`, or -1 if there is no match. Only called after
* the exact probes failed (the miss path).
* @param input Input text.
* @param start Start of the name.
* @param maxLength Number of available run characters.
*/
function findLegacySlot(input, start, maxLength) {
	let legacy = htmlLengthBits[pairIndex(input.charCodeAt(start), input.charCodeAt(start + 1))] >>> 16 & 31;
	while (legacy !== 0) {
		const top = 31 - Math.clz32(legacy);
		legacy ^= 1 << top;
		if (top + 2 > maxLength) continue;
		const slot = findSlotHtml(input, start, top + 2);
		if (slot >= 0 && (htmlSlotValue[slot] & 2) !== 0) return slot << 3 | top + 2;
	}
	return -1;
}
/**
* Match a class containing long names without probing all its shorter lengths.
* The 32-character window bounds the scan even for invalid or unterminated runs.
* Returns `(slot << 6) | consumed`, excluding the `&`, or -1 on a miss.
* @param input Input containing the candidate name.
* @param start Start of the name.
* @param mode Decoding mode, including the rules for legacy matches.
*/
function findLongClassMatch(input, start, mode) {
	const length = input.slice(start, start + 32).indexOf(";");
	if (length - 2 >>> 0 <= 29) {
		const slot = findSlotHtml(input, start, length);
		if (slot >= 0) return slot << 6 | length + 1;
	}
	if (mode !== DecodingMode.Strict) {
		const packed = findLegacySlot(input, start, Math.min(31, input.length - start));
		if (packed >= 0) {
			const length = packed & 7;
			if (mode !== DecodingMode.Attribute || start + length >= input.length || !isEntityInAttributeInvalidEnd(input.charCodeAt(start + length))) return packed >> 3 << 6 | length;
		}
	}
	return -1;
}
/**
* The next `&` to resume from after emitting a replacement, given the index
* just past it. A leaf the decoders call after every emit: the common
* adjacent-entity case (`&amp;&lt;`) skips the `indexOf` C++ call.
* @param input Input text.
* @param last Index just past the entity that was emitted.
*/
function nextOffset(input, last) {
	if (last >= input.length) return -1;
	return input.charCodeAt(last) === CHAR_AMP ? last : input.indexOf("&", last);
}
/**
* Synchronous HTML decoder, shared by all three decoding modes.
* @param input String to decode.
* @param mode Decoding mode for named entities.
*/
function decodeHtmlText(input, mode) {
	const isLegacyAllowed = mode !== DecodingMode.Strict;
	let offset = input.indexOf("&");
	if (offset < 0) return input;
	const inputLength = input.length;
	let result = "";
	let last = 0;
	do {
		const start = offset + 1;
		if (start + 1 >= inputLength) break;
		const c0 = input.charCodeAt(start);
		if (c0 === CHAR_AMP) {
			offset = start;
			continue;
		}
		if (c0 === CHAR_NUM) {
			const packed = parseNumericEntity(input, start + 1, !isLegacyAllowed);
			const consumed = unpackConsumed(packed);
			if (consumed === 0) offset = input.indexOf("&", start);
			else {
				if (last !== offset) result += input.slice(last, offset);
				result += codePointToString(packed & NUMERIC_CODE_POINT_MASK);
				last = offset + consumed;
				offset = nextOffset(input, last);
			}
			continue;
		}
		const bits = htmlLengthBits[pairIndex(c0, input.charCodeAt(start + 1))];
		if ((bits & 32768) !== 0) {
			const packed = findLongClassMatch(input, start, mode);
			if (packed >= 0) {
				if (last !== offset) result += input.slice(last, offset);
				result += emitHtmlValue(htmlSlotValue[packed >> 6]);
				last = start + (packed & 63);
				offset = nextOffset(input, last);
			} else offset = input.indexOf("&", start);
			continue;
		}
		let probed = bits & 32767;
		let matched = -1;
		while (probed !== 0) {
			const low = probed & -probed;
			probed ^= low;
			const length = 33 - Math.clz32(low);
			const end = start + length;
			if (end > inputLength) break;
			const isTerminated = end < inputLength && input.charCodeAt(end) === CHAR_SEMI;
			if (!(isTerminated || isLegacyAllowed && (bits >>> length + 14 & 1) !== 0)) continue;
			const slot = findSlotHtml(input, start, length);
			if (slot < 0) continue;
			if (isTerminated) {
				matched = slot << 6 | 32 | length + 1;
				break;
			}
			if ((htmlSlotValue[slot] & 2) !== 0) matched = slot << 6 | length;
		}
		if (matched >= 0) {
			const length = matched & 31;
			if ((matched & 32) !== 0 || mode !== DecodingMode.Attribute || start + length >= inputLength || !isEntityInAttributeInvalidEnd(input.charCodeAt(start + length))) {
				if (last !== offset) result += input.slice(last, offset);
				result += emitHtmlValue(htmlSlotValue[matched >> 6]);
				last = start + length;
				offset = nextOffset(input, last);
				continue;
			}
		}
		offset = input.indexOf("&", start + 1);
	} while (offset >= 0);
	return result + input.slice(last);
}
/**
* Decodes an HTML string in an attribute.
* @param htmlAttribute The string to decode.
* @returns The decoded string.
*/
function decodeHTMLAttribute(htmlAttribute) {
	return decodeHtmlText(htmlAttribute, DecodingMode.Attribute);
}
var CHAR_AMP, CHAR_NUM, CHAR_SEMI, CHAR_EQUALS, CHAR_ZERO, CHAR_LOWER_A, CHAR_LOWER_X, CHAR_UPPER_A, TO_LOWER_BIT, DecodingMode, htmlDecode, htmlKeys, htmlBuckets, htmlSlotMidOff, htmlLengthBits, htmlMiddles, htmlSlotValue, htmlValues, NUMERIC_CONSUMED_SHIFT, NUMERIC_CODE_POINT_MASK, NUMERIC_CONSUMED_OVERFLOW, longNumericConsumed, numericDigits;
var init_decode = __esmMin(() => {
	init_decode_codepoint();
	init_decode_data_html();
	init_decode_data_format();
	CHAR_AMP = 38;
	CHAR_NUM = 35;
	CHAR_SEMI = 59;
	CHAR_EQUALS = 61;
	CHAR_ZERO = 48;
	CHAR_LOWER_A = 97;
	CHAR_LOWER_X = 120;
	CHAR_UPPER_A = 65;
	TO_LOWER_BIT = 32;
	(function(DecodingMode) {
		/** Entities in text nodes that can end with any character. */
		DecodingMode[DecodingMode["Legacy"] = 0] = "Legacy";
		/** Only allow entities terminated with a semicolon. */
		DecodingMode[DecodingMode["Strict"] = 1] = "Strict";
		/** Entities in attributes have limitations on ending characters. */
		DecodingMode[DecodingMode["Attribute"] = 2] = "Attribute";
	})(DecodingMode || (DecodingMode = {}));
	htmlDecode = /* #__PURE__ */ initDecodeData(htmlDecodeData);
	htmlKeys = /* #__PURE__ */ (() => htmlDecode.keys)();
	htmlBuckets = /* #__PURE__ */ (() => htmlDecode.buckets)();
	htmlSlotMidOff = /* #__PURE__ */ (() => htmlDecode.slotMidOff)();
	htmlLengthBits = /* #__PURE__ */ (() => htmlDecode.lengthBits)();
	htmlMiddles = /* #__PURE__ */ (() => htmlDecode.middles)();
	htmlSlotValue = /* #__PURE__ */ (() => htmlDecode.slotValue)();
	htmlValues = /* #__PURE__ */ (() => htmlDecode.values)();
	NUMERIC_CONSUMED_SHIFT = 21;
	NUMERIC_CODE_POINT_MASK = 2097151;
	NUMERIC_CONSUMED_OVERFLOW = 2047;
	longNumericConsumed = 0;
	numericDigits = /* #__PURE__ */ (() => {
		const digits = (/* @__PURE__ */ new Uint8Array(128)).fill(255);
		for (let digit = 0; digit < 10; digit++) digits[CHAR_ZERO + digit] = digit;
		for (let digit = 0; digit < 6; digit++) {
			digits[CHAR_UPPER_A + digit] = digit + 10;
			digits[CHAR_LOWER_A + digit] = digit + 10;
		}
		return digits;
	})();
});
// node_modules/sanitize-html/node_modules/htmlparser2/node_modules/domutils/node_modules/dom-serializer/node_modules/entities/dist/escape.js
/**
* Get the named reference for an XML special character or U+00A0.
* @param char Code unit matched by one of the escape regexes.
*/
function getEscape(char) {
	return char === 34 ? "&quot;" : char === 38 ? "&amp;" : char === 39 ? "&apos;" : char === 60 ? "&lt;" : char === 62 ? "&gt;" : "&nbsp;";
}
/**
* Whether `code` (a UTF-16 code unit) is escaped by {@link encodeXML}: a
* non-ASCII unit, or one of the five XML specials flagged in
* `XML_BITSET_VALUE` (which is only meaningful for code units 32-63).
* @param code Code unit to test.
*/
function isXmlEscapable(code) {
	return code >= 128 || code >= 32 && code < 64 && (0x500000c4 >>> code & 1) === 1;
}
/**
* Encodes all non-ASCII characters, as well as characters not valid in XML
* documents using XML entities.
*
* If a character has no equivalent entity, a numeric decimal reference
* (eg. `&#252;`) will be used.
* @param input Input string to encode.
*/
function encodeXML(input) {
	const { length } = input;
	let out;
	let last = 0;
	let index = 0;
	while (index < length) {
		const char = input.charCodeAt(index);
		if (!isXmlEscapable(char)) {
			const bound = Math.min(index + 32, length);
			let next = index + 1;
			while (next < bound && !isXmlEscapable(input.charCodeAt(next))) next++;
			if (next < bound) {
				index = next;
				continue;
			}
			if (next >= length) break;
			xmlEncodeRegex.lastIndex = next;
			if (!xmlEncodeRegex.test(input)) break;
			index = xmlEncodeRegex.lastIndex - 1;
			continue;
		}
		if (out === void 0) out = input.substring(0, index);
		else if (last !== index) out += input.substring(last, index);
		if (char < 64) {
			out += getEscape(char);
			last = index += 1;
			continue;
		}
		const cp = input.codePointAt(index);
		out += `&#${cp};`;
		if (cp !== char) index++;
		last = index += 1;
	}
	if (out === void 0) return input;
	if (last < length) out += input.substr(last);
	return out;
}
/**
* Escape `data` using `re`, mapping each matched character to its entity.
* Every match is one UTF-16 code unit, so its index is `lastIndex - 1`.
* @param re Global regex matching exactly the characters to escape
*   (`"`, `&`, `'`, `<`, `>`, `\u00A0` at most).
* @param data String to escape.
*/
function escapeWithRegex(re, data) {
	re.lastIndex = 0;
	if (!re.test(data)) return data;
	let out = "";
	let last = 0;
	do {
		const index = re.lastIndex - 1;
		if (last !== index) out += data.substring(last, index);
		const char = data.charCodeAt(index);
		out += getEscape(char);
		last = index + 1;
	} while (re.test(data));
	return out + data.substring(last);
}
/**
* Encodes all characters that have to be escaped in HTML attributes,
* following {@link https://html.spec.whatwg.org/multipage/parsing.html#escapingString}.
* @param data String to escape.
*/
function escapeAttribute(data) {
	return escapeWithRegex(attributeEscapeRegex, data);
}
/**
* Encodes all characters that have to be escaped in HTML text,
* following {@link https://html.spec.whatwg.org/multipage/parsing.html#escapingString}.
* @param data String to escape.
*/
function escapeText(data) {
	return escapeWithRegex(textEscapeRegex, data);
}
var xmlEncodeRegex, attributeEscapeRegex, textEscapeRegex;
var init_escape = __esmMin(() => {
	xmlEncodeRegex = /["&'<>\u0080-\uFFFF]/g;
	attributeEscapeRegex = /["&<>\u{A0}]/gu;
	textEscapeRegex = /[&<>\u{A0}]/gu;
});
// node_modules/sanitize-html/node_modules/htmlparser2/node_modules/domutils/node_modules/dom-serializer/node_modules/entities/dist/index.js
var init_dist$3 = __esmMin(() => {
	init_decode();
	init_escape();
});
// node_modules/sanitize-html/node_modules/htmlparser2/node_modules/domutils/node_modules/dom-serializer/dist/foreign-names.js
var elementNames, attributeNames;
var init_foreign_names = __esmMin(() => {
	elementNames = new Map("altGlyph altGlyphDef altGlyphItem animateColor animateMotion animateTransform clipPath feBlend feColorMatrix feComponentTransfer feComposite feConvolveMatrix feDiffuseLighting feDisplacementMap feDistantLight feDropShadow feFlood feFuncA feFuncB feFuncG feFuncR feGaussianBlur feImage feMerge feMergeNode feMorphology feOffset fePointLight feSpecularLighting feSpotLight feTile feTurbulence foreignObject glyphRef linearGradient radialGradient textPath".split(" ").map((name) => [name.toLowerCase(), name]));
	attributeNames = new Map("definitionURL attributeName attributeType baseFrequency baseProfile calcMode clipPathUnits diffuseConstant edgeMode filterUnits glyphRef gradientTransform gradientUnits kernelMatrix kernelUnitLength keyPoints keySplines keyTimes lengthAdjust limitingConeAngle markerHeight markerUnits markerWidth maskContentUnits maskUnits numOctaves pathLength patternContentUnits patternTransform patternUnits pointsAtX pointsAtY pointsAtZ preserveAlpha preserveAspectRatio primitiveUnits refX refY repeatCount repeatDur requiredExtensions requiredFeatures specularConstant specularExponent spreadMethod startOffset stdDeviation stitchTiles surfaceScale systemLanguage tableValues targetX targetY textLength viewBox viewTarget xChannelSelector yChannelSelector zoomAndPan".split(" ").map((name) => [name.toLowerCase(), name]));
});
// node_modules/sanitize-html/node_modules/htmlparser2/node_modules/domutils/node_modules/dom-serializer/dist/index.js
/**
* Renders a DOM node or an array of DOM nodes to a string.
*
* Can be thought of as the equivalent of the `outerHTML` of the passed
* node(s).
* @param node Node to be rendered.
* @param options Changes serialization behavior
*/
function render(node, options = {}) {
	let nodes = "length" in node ? node : [node];
	const first = nodes.length === 1 ? nodes[0] : void 0;
	if (first?.type === Root) nodes = first.children;
	if (nodes.length === 0) return "";
	const xmlMode = options.xmlMode ?? false;
	return renderChildren(nodes, options, xmlMode);
}
/**
* Render an array of child nodes (skips the single-node wrapping in `render`).
* @param nodes The child nodes to render.
* @param options The serialization options.
* @param mode The XML mode to use.
*/
function renderChildren(nodes, options, mode) {
	let output = "";
	let index = 0;
	let close = "";
	let stack;
	let htmlAnnotations;
	while (true) {
		siblings: while (index < nodes.length) {
			const node = nodes[index++];
			switch (node.type) {
				case Tag:
				case Script:
				case Style: {
					const element = node;
					let xmlMode = mode;
					if (typeof xmlMode === "string") {
						if (xmlMode === "foreign") element.name = elementNames.get(element.name) ?? element.name;
						const parent = element.parent;
						if (parent) {
							if (options.xmlMode === "foreign") {
								if (foreignModeIntegrationPoints.has(parent.name)) xmlMode = false;
							} else if (xmlMode === "foreign") switch (parent.name) {
								case "foreignObject":
								case "desc":
								case "title": xmlMode = false;
							}
							else if (mathIntegrationPoints.has(parent.name) && element.name !== "mglyph" && element.name !== "malignmark") xmlMode = false;
							else if (parent.name === "annotation-xml") {
								if (element.name === "svg") xmlMode = "foreign";
								else {
									let isHtml = htmlAnnotations?.get(parent);
									if (isHtml === void 0) {
										isHtml = hasHtmlEncoding(parent.attribs, options);
										if (parent.children.length > 1) {
											htmlAnnotations ??= /* @__PURE__ */ new Map();
											htmlAnnotations.set(parent, isHtml);
										}
									}
									if (isHtml) xmlMode = false;
								}
							}
						}
					}
					if (!xmlMode && foreignElements.has(element.name)) xmlMode = element.name === "math" && options.xmlMode !== "foreign" ? "math" : "foreign";
					const { name, children } = element;
					const isVoid = !xmlMode && voidElements.has(name);
					let tag = `<${name}${formatAttributes(element.attribs, options, xmlMode)}`;
					if (children.length === 0 && (xmlMode ? options.selfClosingTags !== false || xmlMode !== true && name === "br" : options.selfClosingTags && isVoid)) tag += xmlMode ? "/>" : " />";
					else {
						tag += ">";
						if (children.length === 1 && children[0].type === Text$1) {
							tag += renderText(children[0], options, xmlMode);
							if (!isVoid) tag += `</${name}>`;
						} else if (children.length > 0) {
							const end = isVoid ? "" : `</${name}>`;
							if (index < nodes.length) {
								stack = {
									nodes,
									index,
									mode,
									close,
									parent: stack
								};
								close = end;
							} else close = end + close;
							nodes = children;
							index = 0;
							mode = xmlMode;
						} else if (!isVoid) tag += `</${name}>`;
					}
					output += tag;
					continue siblings;
				}
				case Root:
					if (index < nodes.length) {
						stack = {
							nodes,
							index,
							mode,
							close,
							parent: stack
						};
						close = "";
					}
					nodes = node.children;
					index = 0;
					continue siblings;
				default: output += renderNode(node, options, mode);
			}
		}
		output += close;
		if (!stack) return output;
		({nodes, index, mode, close, parent: stack} = stack);
	}
}
function renderNode(node, options, xmlMode) {
	switch (node.type) {
		case Directive: return `<${node.data}>`;
		case Comment$1: return `<!--${node.data}-->`;
		case CDATA$1: return `<![CDATA[${node.children[0].data}]]>`;
		case Text$1: return renderText(node, options, xmlMode);
	}
}
function renderText(element, options, xmlMode) {
	const data = element.data || "";
	if ((options.encodeEntities ?? options.decodeEntities) !== false && !(!xmlMode && element.parent && unencodedElements.has(element.parent.name))) return (xmlMode || options.encodeEntities !== "utf8" ? encodeXML : escapeText)(data);
	return data;
}
function replaceQuotes(value) {
	return value.replaceAll("\"", "&quot;");
}
/**
* Whether the first `encoding` attribute, its name in any case, makes MathML
* `annotation-xml` an HTML integration point.
* @param attributes The attributes of the `annotation-xml` element.
* @param options Options of the render, which decide how the value is written.
*/
function hasHtmlEncoding(attributes, options) {
	for (const key in attributes) {
		if (!Object.hasOwn(attributes, key) || key.toLowerCase() !== "encoding") continue;
		let value = String(attributes[key]);
		if ((options.encodeEntities ?? options.decodeEntities) === false) value = decodeHTMLAttribute(value);
		return value === "text/html" || value === "application/xhtml+xml" || reHtmlEncoding.test(value);
	}
	return false;
}
/**
* Serialize an element's attribute map to a string.
*
* Returns a string with a leading space before each attribute, or an
* empty string if there are no attributes. This convention lets the
* caller unconditionally concatenate the result onto the tag name.
* @param attributes
* @param options
* @param xmlMode
*/
function formatAttributes(attributes, options, xmlMode) {
	if (!attributes) return "";
	const encode = (options.encodeEntities ?? options.decodeEntities) === false ? replaceQuotes : xmlMode || options.encodeEntities !== "utf8" ? encodeXML : escapeAttribute;
	const isForeign = typeof xmlMode === "string";
	const isShowEmpty = !!(options.emptyAttrs ?? xmlMode);
	let result = "";
	for (const key in attributes) {
		if (!Object.hasOwn(attributes, key)) continue;
		const value = attributes[key];
		const k = isForeign ? attributeNames.get(key) ?? key : key;
		result += !isShowEmpty && (value == null || value === "") ? ` ${k}` : ` ${k}="${encode(value == null ? "" : String(value))}"`;
	}
	return result;
}
var unencodedElements, voidElements, foreignElements, foreignModeIntegrationPoints, mathIntegrationPoints, reHtmlEncoding;
var init_dist$2 = __esmMin(() => {
	init_dist$5();
	init_dist$3();
	init_foreign_names();
	unencodedElements = new Set("style script xmp iframe noembed noframes plaintext".split(" "));
	voidElements = new Set("area base basefont br col command embed frame hr img input isindex keygen link meta param source track wbr".split(" "));
	foreignElements = /* @__PURE__ */ new Set(["svg", "math"]);
	foreignModeIntegrationPoints = new Set("mi mo mn ms mtext annotation-xml foreignObject desc title".split(" "));
	mathIntegrationPoints = /* @__PURE__ */ new Set([
		"mi",
		"mo",
		"mn",
		"ms",
		"mtext"
	]);
	reHtmlEncoding = /^(?:text\/html|application\/xhtml\+xml)$/i;
});
// node_modules/sanitize-html/node_modules/htmlparser2/node_modules/domutils/dist/stringify.js
/**
* @category Stringify
* @deprecated Use the `dom-serializer` module directly.
* @param node Node to get the outer HTML of.
* @param options Options for serialization.
* @returns `node`'s outer HTML.
*/
function getOuterHTML(node, options) {
	return render(node, options);
}
/**
* @category Stringify
* @deprecated Use the `dom-serializer` module directly.
* @param node Node to get the inner HTML of.
* @param options Options for serialization.
* @returns `node`'s inner HTML.
*/
function getInnerHTML(node, options) {
	return hasChildren(node) ? node.children.map((node) => getOuterHTML(node, options)).join("") : "";
}
/**
* Get a node's inner text. Same as `textContent`, but inserts newlines for `<br>` tags. Ignores comments.
*
* @category Stringify
* @deprecated Use `textContent` instead.
* @param node Node to get the inner text of.
* @returns `node`'s inner text.
*/
function getText(node) {
	return collectText(node, "getText");
}
/**
* Get a node's text content. Ignores comments.
*
* @category Stringify
* @param node Node to get the text content of.
* @returns `node`'s text content.
* @see {@link https://developer.mozilla.org/en-US/docs/Web/API/Node/textContent}
*/
function textContent(node) {
	return collectText(node, "textContent");
}
/**
* Get a node's inner text, ignoring `<script>` and `<style>` tags. Ignores comments.
*
* @category Stringify
* @param node Node to get the inner text of.
* @returns `node`'s inner text.
* @see {@link https://developer.mozilla.org/en-US/docs/Web/API/Node/innerText}
*/
function innerText(node) {
	if (Array.isArray(node)) return node.map(innerText).join("");
	return collectText(node.type === ElementType.Root ? node.children : node, "innerText");
}
/**
* Concatenates the text of `node` and its descendants.
*
* @param node Node or nodes to read; holes in sparse arrays are skipped.
* @param rule The text function whose rules apply to each node.
* @returns The text of `node`.
*/
function collectText(node, rule) {
	let nodes = Array.isArray(node) ? node : readNode(node, rule);
	if (typeof nodes === "string") return nodes;
	let end = nodes.length;
	if (end === 0) return "";
	let text = "";
	let parts = end > 1024 ? [] : void 0;
	const parents = [];
	const indices = [];
	const ends = [];
	let depth = 0;
	let index = 0;
	while (true) {
		if (index >= end) {
			if (depth === 0) return parts ? parts.join("") : text;
			nodes = parents[--depth];
			index = indices[depth];
			end = ends[depth];
			continue;
		}
		const current = nodes[index++];
		if (current === void 0) continue;
		const result = readNode(current, rule);
		if (typeof result === "string") {
			if (parts) {
				if (result.length > 0) parts.push(result);
			} else text += result;
		} else if (result.length > 0) {
			if (index < end) {
				parents[depth] = nodes;
				indices[depth] = index;
				ends[depth++] = end;
			}
			nodes = result;
			end = nodes.length;
			index = 0;
			if (!parts && end > 1024) parts = [text];
		}
	}
}
/**
* @param node Node to read.
* @param rule The text function whose rules apply.
* @returns The text of `node` itself, or the children its text is made of.
*/
function readNode(node, rule) {
	if (isText(node)) return node.data;
	if (rule === "getText") {
		if (isTag(node)) return node.name === "br" ? "\n" : node.children;
		return isCDATA(node) ? node.children : "";
	}
	if (rule === "textContent") return !isComment(node) && hasChildren(node) ? node.children : "";
	return (node.type === ElementType.Tag || isCDATA(node)) && hasChildren(node) ? node.children : "";
}
var init_stringify = __esmMin(() => {
	init_dist$2();
	init_dist$5();
	init_dist$4();
});
// node_modules/sanitize-html/node_modules/htmlparser2/node_modules/domutils/dist/feeds.js
/**
* Get the feed object from the root of a DOM tree.
*
* @category Feeds
* @param document The DOM to extract the feed from.
* @returns The feed.
*/
function getFeed(document) {
	const feedRoot = getOneElement(isValidFeed, document);
	if (!feedRoot) return null;
	const isAtom = feedRoot.name === "feed";
	const itemName = isAtom ? "entry" : "item";
	const items = [];
	const lists = [feedRoot.children];
	const indices = [0];
	while (lists.length > 0) {
		const top = lists.length - 1;
		if (indices[top] >= lists[top].length) {
			lists.pop();
			indices.pop();
			continue;
		}
		const node = lists[top][indices[top]++];
		if (isTag(node) && node.name === itemName) items.push(node);
		else if (hasChildren(node)) {
			lists.push(node.children);
			indices.push(0);
		}
	}
	if (isAtom) return getAtomFeed(feedRoot, items);
	return getRssFeed(feedRoot, items);
}
/**
* Parse an Atom feed.
*
* @param feedRoot The root of the feed.
* @param items The entries of the feed.
* @returns The parsed feed.
*/
function getAtomFeed(feedRoot, items) {
	const childs = feedRoot.children;
	const feed = {
		type: "atom",
		items: items.map((item) => {
			const { children } = item;
			const entry = { media: getMediaElements(children) };
			addConditionally(entry, "id", "id", children);
			addConditionally(entry, "title", "title", children);
			const href = getAtomLink(children);
			if (href) entry.link = href;
			const description = fetch("summary", children) || fetch("content", children);
			if (description) entry.description = description;
			const pubDate = fetch("published", children) || fetch("updated", children);
			if (pubDate) entry.pubDate = new Date(pubDate);
			return entry;
		})
	};
	addConditionally(feed, "id", "id", childs);
	addConditionally(feed, "title", "title", childs);
	const href = getAtomLink(childs);
	if (href) feed.link = href;
	addConditionally(feed, "description", "subtitle", childs);
	const updated = fetch("updated", childs);
	if (updated) feed.updated = new Date(updated);
	const author = getAtomFeedAuthorEmail(childs);
	if (author) feed.author = author;
	return feed;
}
/**
* Get the email of the feed's author: the first direct feed author with an
* email, else the first author with one inside the feed's other elements.
*
* In HTML mode, an element written self-closing, such as
* `<category term="x"/>`, stays open around the elements after it, so the
* feed's author can end up inside it. Authors of entries and of embedded
* feeds, and authors inside authors, are never used.
*
* @param nodes Children of the feed.
* @returns The email, if any.
*/
function getAtomFeedAuthorEmail(nodes) {
	for (const node of nodes) {
		if (!isTag(node) || node.name !== "author") continue;
		const email = getAuthorEmail(node);
		if (email) return email;
	}
	const stack = [];
	let children = nodes;
	let index = 0;
	while (true) {
		if (index === children.length) {
			const frame = stack.pop();
			if (!frame) return void 0;
			({children, index} = frame);
			continue;
		}
		const node = children[index++];
		if (isTag(node)) {
			const { name } = node;
			if (name === "entry" || name === "feed") continue;
			if (name === "author") {
				if (children !== nodes) {
					const email = getAuthorEmail(node);
					if (email) return email;
				}
				continue;
			}
		} else if (!hasChildren(node)) continue;
		const descendants = node.children;
		if (descendants.length === 0) continue;
		if (index < children.length) stack.push({
			children,
			index
		});
		children = descendants;
		index = 0;
	}
}
/**
* Get the email of an Atom author. In HTML mode, an element written
* self-closing before the email stays open, so the email can end up inside
* it; authors inside the author are skipped, also within the email's text.
*
* @param author The author element.
* @returns The email, or an empty string.
*/
function getAuthorEmail(author) {
	const stack = [author];
	let isInEmail = false;
	let text = "";
	for (let node = stack.pop(); node; node = stack.pop()) {
		if (isInEmail) {
			if (isText(node)) text += node.data;
		} else if (isTag(node) && node.name === "email") {
			isInEmail = true;
			stack.length = 0;
		}
		if (!hasChildren(node)) continue;
		const { children } = node;
		for (let index = children.length - 1; index >= 0; index--) {
			const child = children[index];
			if (!isTag(child) || child.name !== "author") stack.push(child);
		}
	}
	return trimCopy(text);
}
/**
* Parse a RSS feed.
*
* @param feedRoot The root of the feed.
* @param items The items of the feed.
* @returns The parsed feed.
*/
function getRssFeed(feedRoot, items) {
	const childs = getOneElement("channel", feedRoot.children)?.children ?? [];
	const feed = {
		type: feedRoot.name.substr(0, 3),
		id: "",
		items: items.map((item) => {
			const { children } = item;
			const entry = { media: getMediaElements(children) };
			addConditionally(entry, "id", "guid", children);
			addConditionally(entry, "title", "title", children);
			addConditionally(entry, "link", "link", children);
			addConditionally(entry, "description", "description", children);
			const pubDate = fetch("pubDate", children) || fetch("dc:date", children);
			if (pubDate) entry.pubDate = new Date(pubDate);
			return entry;
		})
	};
	addConditionally(feed, "title", "title", childs);
	addConditionally(feed, "link", "link", childs);
	addConditionally(feed, "description", "description", childs);
	const updated = fetch("lastBuildDate", childs);
	if (updated) feed.updated = new Date(updated);
	addConditionally(feed, "author", "managingEditor", childs, true);
	return feed;
}
/**
* Get all media elements of a feed item.
*
* @param where Nodes to search in.
* @returns Media elements.
*/
function getMediaElements(where) {
	return getElementsByTagName("media:content", where).map((element) => {
		const { attribs } = element;
		const media = {
			medium: attribs["medium"],
			isDefault: !!attribs["isDefault"]
		};
		for (const attrib of MEDIA_KEYS_STRING) {
			const value = attribs[attrib];
			if (value) media[attrib] = value;
		}
		for (const [attrib, parse] of MEDIA_NUMBERS) {
			const value = attribs[attrib];
			if (value) media[attrib] = parse(value, 10);
		}
		if (attribs["expression"]) media.expression = attribs["expression"];
		return media;
	});
}
/**
* Get one element by tag name.
*
* @param tagName Tag name to look for
* @param node Node to search in
* @returns The element or null
*/
function getOneElement(tagName, node) {
	return getElementsByTagName(tagName, node, true, 1)[0];
}
/**
* Get the page an Atom feed or entry points to: the first `alternate` link
* (a link without `rel` is `alternate`, and RFC 4287 also writes it as an
* IANA URI), else the first link.
*
* @param nodes Children of the feed or entry.
* @returns The link's `href`, if any.
*/
function getAtomLink(nodes) {
	let first;
	for (const node of nodes) {
		if (!isTag(node) || node.name !== "link") continue;
		const { rel: relation } = node.attribs;
		if (!relation || relation === "alternate" || relation === ATOM_ALTERNATE) return node.attribs["href"];
		first ??= node;
	}
	return first?.attribs["href"];
}
/**
* Get the text content of an element with a certain tag name.
*
* @param tagName Tag name to look for.
* @param where Node to search in.
* @param shouldRecurse Whether to recurse into child nodes.
* @returns The text content of the element.
*/
function fetch(tagName, where, shouldRecurse = false) {
	return trimCopy(textContent(getElementsByTagName(tagName, where, shouldRecurse, 1)));
}
/**
* Trim the text of a feed field.
*
* @param text The text to trim.
* @returns The trimmed text.
*/
function trimCopy(text) {
	const trimmed = text.trim();
	return trimmed.length === text.length ? trimmed : ` ${trimmed}`.slice(1);
}
/**
* Adds a property to an object if it has a value.
*
* @param object Object to be extended.
* @param property Property name.
* @param tagName Tag name that contains the conditionally added property.
* @param where Element to search for the property.
* @param shouldRecurse Whether to recurse into child nodes.
*/
function addConditionally(object, property, tagName, where, shouldRecurse = false) {
	const value = fetch(tagName, where, shouldRecurse);
	if (value) object[property] = value;
}
/**
* Checks if an element is a feed root node.
*
* @param value The name of the element to check.
* @returns Whether an element is a feed root node.
*/
function isValidFeed(value) {
	return [
		"rss",
		"feed",
		"rdf:RDF"
	].includes(value);
}
var MEDIA_KEYS_STRING, MEDIA_NUMBERS, ATOM_ALTERNATE;
var init_feeds = __esmMin(() => {
	init_dist$4();
	init_legacy();
	init_stringify();
	MEDIA_KEYS_STRING = [
		"url",
		"type",
		"lang"
	];
	MEDIA_NUMBERS = [
		["fileSize", Number.parseInt],
		["bitrate", Number.parseFloat],
		["framerate", Number.parseFloat],
		["samplingrate", Number.parseFloat],
		["channels", Number.parseInt],
		["duration", Number.parseFloat],
		["height", Number.parseInt],
		["width", Number.parseInt]
	];
	ATOM_ALTERNATE = "http://www.iana.org/assignments/relation/alternate";
});
// node_modules/sanitize-html/node_modules/htmlparser2/node_modules/domutils/dist/helpers.js
/**
* Given an array of nodes, remove any member that is contained by another
* member.
*
* @category Helpers
* @param nodes Nodes to filter.
* @returns Remaining nodes that aren't contained by other nodes.
*/
function removeSubsets(nodes) {
	if (nodes.length < 2) return nodes;
	const members = new Set(nodes);
	const known = /* @__PURE__ */ new Map();
	let kept = 0;
	for (const node of members) {
		let ancestor = node.parent;
		while (ancestor && !members.has(ancestor) && !known.has(ancestor)) ancestor = ancestor.parent;
		const isContained = ancestor !== null && (members.has(ancestor) || known.get(ancestor) === true);
		for (let walked = node.parent; walked && walked !== ancestor; walked = walked.parent) known.set(walked, isContained);
		if (!isContained) {
			if (nodes[kept] !== node) nodes[kept] = node;
			kept++;
		}
	}
	if (kept !== nodes.length) nodes.length = kept;
	return nodes;
}
/**
* Compare the position of one node against another node in any other document,
* returning a bitmask with the values from {@link DocumentPosition}.
*
* Document order:
* > There is an ordering, document order, defined on all the nodes in the
* > document corresponding to the order in which the first character of the
* > XML representation of each node occurs in the XML representation of the
* > document after expansion of general entities. Thus, the document element
* > node will be the first node. Element nodes occur before their children.
* > Thus, document order orders element nodes in order of the occurrence of
* > their start-tag in the XML (after expansion of entities). The attribute
* > nodes of an element occur after the element and before its children. The
* > relative order of attribute nodes is implementation-dependent.
*
* Source:
* https://www.w3.org/TR/DOM-Level-3-Core/glossary.html#dt-document-order
*
* @category Helpers
* @param nodeA The first node to use in the comparison
* @param nodeB The second node to use in the comparison
* @returns A bitmask describing the input nodes' relative position.
*
* See https://dom.spec.whatwg.org/#dom-node-comparedocumentposition for
* a description of these values.
*/
function compareDocumentPosition(nodeA, nodeB) {
	if (nodeA === nodeB) return 0;
	const aParents = [];
	const bParents = [];
	let current = hasChildren(nodeA) ? nodeA : nodeA.parent;
	while (current) {
		aParents.push(current);
		current = current.parent;
	}
	current = hasChildren(nodeB) ? nodeB : nodeB.parent;
	while (current) {
		bParents.push(current);
		current = current.parent;
	}
	let a = aParents.length - 1;
	let b = bParents.length - 1;
	while (a >= 0 && b >= 0 && aParents[a] === bParents[b]) {
		a--;
		b--;
	}
	if (a === aParents.length - 1) return DocumentPosition.DISCONNECTED;
	const sharedParent = aParents[a + 1];
	const siblings = sharedParent.children;
	const aSibling = a >= 0 ? aParents[a] : nodeA;
	const bSibling = b >= 0 ? bParents[b] : nodeB;
	if (siblings.indexOf(aSibling) > siblings.indexOf(bSibling)) {
		if (sharedParent === nodeB) return DocumentPosition.FOLLOWING | DocumentPosition.CONTAINED_BY;
		return DocumentPosition.FOLLOWING;
	}
	if (sharedParent === nodeA) return DocumentPosition.PRECEDING | DocumentPosition.CONTAINS;
	return DocumentPosition.PRECEDING;
}
/**
* Sort an array of nodes based on their relative position in the document,
* removing any duplicate nodes. If the array contains nodes that do not belong
* to the same document, sort order is unspecified.
*
* @category Helpers
* @param nodes Array of DOM nodes.
* @returns Collection of unique nodes, sorted in document order.
*/
function uniqueSort(nodes) {
	const lastIndex = /* @__PURE__ */ new Map();
	for (let index = 0; index < nodes.length; index++) if (index in nodes) lastIndex.set(nodes[index], index);
	nodes = nodes.filter((node, index) => lastIndex.get(node) === index);
	if (nodes.length >= 32) {
		const roots = [];
		climb: for (const node of nodes) {
			let child = node;
			while (true) {
				const { parent } = child;
				if (parent === null) {
					roots.push(child);
					continue climb;
				}
				const known = lastIndex.get(parent);
				if (known !== void 0) {
					if (typeof known === "number") lastIndex.set(parent, known < 0 ? known - 1 : parent);
					else if (known !== parent) lastIndex.set(parent, -2);
					continue climb;
				}
				lastIndex.set(parent, child);
				child = parent;
			}
		}
		const sorted = [];
		const rootOf = /* @__PURE__ */ new Map();
		const stack = [];
		const links = [];
		walk: for (const root of roots) {
			let node = root;
			let next = lastIndex.get(root);
			while (true) {
				while (typeof next === "object" && next !== null && next !== node) {
					node = next;
					next = lastIndex.get(node);
				}
				if (next === void 0 || next === null) break walk;
				let count = Number.POSITIVE_INFINITY;
				if (typeof next === "number" && next < 0) count = -next;
				else {
					if (roots.length > 1) {
						rootOf.set(node, root);
						lastIndex.set(node, sorted.length);
					}
					sorted.push(node);
					if (next !== node) count = 0;
				}
				if (count > 0 && hasChildren(node)) {
					const { children } = node;
					const start = stack.length;
					for (let index = 0; count > 0 && index < children.length; index++) {
						const child = children[index];
						const link = lastIndex.get(child);
						if (link !== void 0) {
							if (link === null || child.parent !== node) break walk;
							lastIndex.set(child, null);
							stack.push(child);
							links.push(link);
							count--;
						}
					}
					for (let a = start, b = stack.length - 1; a < b; a++, b--) {
						const child = stack[a];
						stack[a] = stack[b];
						stack[b] = child;
						const link = links[a];
						links[a] = links[b];
						links[b] = link;
					}
				}
				const found = stack.pop();
				if (found === void 0) continue walk;
				node = found;
				next = links.pop();
			}
		}
		if (sorted.length === nodes.length) {
			if (roots.length === 1) return sorted;
			nodes.sort((a, b) => rootOf.get(a) === rootOf.get(b) ? lastIndex.get(a) - lastIndex.get(b) : 0);
			return nodes;
		}
	}
	nodes.sort((a, b) => {
		const relative = compareDocumentPosition(a, b);
		if (relative & DocumentPosition.PRECEDING) return -1;
		if (relative & DocumentPosition.FOLLOWING) return 1;
		return 0;
	});
	return nodes;
}
var DocumentPosition;
var init_helpers = __esmMin(() => {
	init_dist$4();
	(function(DocumentPosition) {
		DocumentPosition[DocumentPosition["DISCONNECTED"] = 1] = "DISCONNECTED";
		DocumentPosition[DocumentPosition["PRECEDING"] = 2] = "PRECEDING";
		DocumentPosition[DocumentPosition["FOLLOWING"] = 4] = "FOLLOWING";
		DocumentPosition[DocumentPosition["CONTAINS"] = 8] = "CONTAINS";
		DocumentPosition[DocumentPosition["CONTAINED_BY"] = 16] = "CONTAINED_BY";
	})(DocumentPosition || (DocumentPosition = {}));
});
// node_modules/sanitize-html/node_modules/htmlparser2/node_modules/domutils/dist/manipulation.js
/**
* Remove an element from the dom
*
* @category Manipulation
* @param element The element to be removed.
*/
function removeElement(element) {
	if (element.prev) element.prev.next = element.next;
	if (element.next) element.next.prev = element.prev;
	if (element.parent) {
		const childs = element.parent.children;
		const childsIndex = childs.lastIndexOf(element);
		if (childsIndex !== -1) childs.splice(childsIndex, 1);
	}
	element.next = null;
	element.prev = null;
	element.parent = null;
}
/**
* Check whether `node` is `target` itself or one of its ancestors.
*
* The walk up from `target` stops at `node`'s parent, and after as many steps
* as `node` has descendants, so it is bounded by the smaller of the two.
* Ancestors are read from the `parent` links, so the check covers linked
* trees: a cycle through a child passed to a domhandler constructor, which
* has no `parent` link, is not detected.
*
* @param node The potential ancestor.
* @param target The node to start from.
* @returns Whether `node` is `target` or one of its ancestors.
*/
function isInclusiveAncestor(node, target) {
	if (!("children" in node)) return node === target;
	let list = node.children;
	let index = 0;
	let pending;
	for (let current = target; current !== null && current !== node.parent; current = current.parent) {
		if (current === node) return true;
		if (index === list.length) {
			const next = pending?.pop();
			if (next === void 0) return false;
			list = next;
			index = 0;
		}
		const descendant = list[index++];
		if ("children" in descendant && descendant.children.length > 0) {
			if (index === list.length) {
				list = descendant.children;
				index = 0;
			} else {
				pending ??= [];
				pending.push(descendant.children);
			}
		}
	}
	return false;
}
/**
* Replace an element in the dom
*
* @category Manipulation
* @param element The element to be replaced.
* @param replacement The element to be added
*/
function replaceElement(element, replacement) {
	if (isInclusiveAncestor(replacement, element)) return;
	removeElement(replacement);
	replacement.prev = element.prev;
	if (replacement.prev) replacement.prev.next = replacement;
	replacement.next = element.next;
	if (replacement.next) replacement.next.prev = replacement;
	replacement.parent = element.parent;
	if (replacement.parent) {
		const { children } = replacement.parent;
		const elementIndex = children.lastIndexOf(element);
		if (elementIndex === -1) return;
		children[elementIndex] = replacement;
		element.parent = null;
	}
	element.prev = null;
	element.next = null;
}
/**
* Append a child to an element.
*
* @category Manipulation
* @param parent The element to append to.
* @param child The element to be added as a child.
*/
function appendChild(parent, child) {
	if (isInclusiveAncestor(child, parent)) return;
	removeElement(child);
	child.next = null;
	child.parent = parent;
	parent.children.push(child);
	if (parent.children.length > 1) {
		const sibling = parent.children[parent.children.length - 2];
		sibling.next = child;
		child.prev = sibling;
	} else child.prev = null;
}
/**
* Append an element after another.
*
* @category Manipulation
* @param element The element to append after.
* @param next The element be added.
*/
function append(element, next) {
	if (isInclusiveAncestor(next, element)) return;
	removeElement(next);
	const { parent } = element;
	const currentNext = element.next;
	next.next = currentNext;
	next.prev = element;
	element.next = next;
	next.parent = parent;
	if (currentNext) {
		currentNext.prev = next;
		if (parent) {
			const childs = parent.children;
			childs.splice(childs.lastIndexOf(currentNext), 0, next);
		}
	} else if (parent) parent.children.push(next);
}
/**
* Prepend a child to an element.
*
* @category Manipulation
* @param parent The element to prepend before.
* @param child The element to be added as a child.
*/
function prependChild(parent, child) {
	if (isInclusiveAncestor(child, parent)) return;
	removeElement(child);
	child.parent = parent;
	child.prev = null;
	parent.children.unshift(child);
	if (parent.children.length === 1) child.next = null;
	else {
		const [, sibling] = parent.children;
		sibling.prev = child;
		child.next = sibling;
	}
}
/**
* Prepend an element before another.
*
* @category Manipulation
* @param element The element to prepend before.
* @param previous The element to be added.
*/
function prepend(element, previous) {
	if (isInclusiveAncestor(previous, element)) return;
	removeElement(previous);
	const { parent } = element;
	if (parent) {
		const childs = parent.children;
		childs.splice(childs.indexOf(element), 0, previous);
	}
	if (element.prev) element.prev.next = previous;
	previous.parent = parent;
	previous.prev = element.prev;
	previous.next = element;
	element.prev = previous;
}
__esmMin(() => {});
// node_modules/sanitize-html/node_modules/htmlparser2/node_modules/domutils/dist/index.js
var dist_exports$1 = /* @__PURE__ */ __exportAll({
	DocumentPosition: () => DocumentPosition,
	append: () => append,
	appendChild: () => appendChild,
	compareDocumentPosition: () => compareDocumentPosition,
	existsOne: () => existsOne,
	filter: () => filter,
	find: () => find,
	findAll: () => findAll,
	findOne: () => findOne,
	getAttributeValue: () => getAttributeValue,
	getChildren: () => getChildren,
	getElementById: () => getElementById,
	getElements: () => getElements,
	getElementsByClassName: () => getElementsByClassName,
	getElementsByTagName: () => getElementsByTagName,
	getElementsByTagType: () => getElementsByTagType,
	getFeed: () => getFeed,
	getInnerHTML: () => getInnerHTML,
	getName: () => getName,
	getOuterHTML: () => getOuterHTML,
	getParent: () => getParent,
	getSiblings: () => getSiblings,
	getText: () => getText,
	hasAttrib: () => hasAttrib,
	innerText: () => innerText,
	nextElementSibling: () => nextElementSibling,
	prepend: () => prepend,
	prependChild: () => prependChild,
	prevElementSibling: () => prevElementSibling,
	removeElement: () => removeElement,
	removeSubsets: () => removeSubsets,
	replaceElement: () => replaceElement,
	testElement: () => testElement,
	textContent: () => textContent,
	uniqueSort: () => uniqueSort
});
var init_dist$1 = __esmMin(() => {
	init_feeds();
	init_helpers();
	init_legacy();
	init_querying();
	init_stringify();
	init_traversal();
});
// node_modules/sanitize-html/node_modules/htmlparser2/dist/index.js
var dist_exports = /* @__PURE__ */ __exportAll({
	DefaultHandler: () => DomHandler,
	DomHandler: () => DomHandler,
	DomUtils: () => dist_exports$1,
	ElementType: () => dist_exports$2,
	Parser: () => Parser,
	QuoteType: () => QuoteType,
	Tokenizer: () => Tokenizer,
	createDocumentStream: () => createDocumentStream,
	getFeed: () => getFeed,
	parseDocument: () => parseDocument,
	parseFeed: () => parseFeed
});
/**
* Parses the data, returns the resulting document.
* @param data The data that should be parsed.
* @param options Optional options for the parser and DOM handler.
*/
function parseDocument(data, options) {
	const handler = new DomHandler(void 0, options);
	new Parser(handler, options).end(data);
	return handler.root;
}
/**
* Creates a parser instance, with an attached DOM handler.
* @param callback A callback that will be called once parsing has been completed, with the resulting document.
* @param options Optional options for the parser and DOM handler.
* @param elementCallback An optional callback that will be called every time a tag has been completed inside of the DOM.
*/
function createDocumentStream(callback, options, elementCallback) {
	const handler = new DomHandler((error) => callback(error, handler.root), options, elementCallback);
	return new Parser(handler, options);
}
/**
* Parse a feed.
* @param feed The feed that should be parsed, as a string.
* @param options Optionally, options for parsing. When using this, you should set `xmlMode` to `true`.
*/
function parseFeed(feed, options = parseFeedDefaultOptions) {
	return getFeed(parseDocument(feed, options).children);
}
var parseFeedDefaultOptions;
var init_dist = __esmMin(() => {
	init_Parser();
	init_dist$4();
	init_dist$5();
	init_Tokenizer();
	init_dist$1();
	parseFeedDefaultOptions = { xmlMode: true };
});
// node_modules/escape-string-regexp/index.js
var require_escape_string_regexp = /* @__PURE__ */ __commonJSMin(((exports, module) => {
	module.exports = (string) => {
		if (typeof string !== "string") throw new TypeError("Expected a string");
		return string.replace(/[|\\{}()[\]^$+*?.]/g, "\\$&").replace(/-/g, "\\x2d");
	};
}));
// node_modules/is-plain-object/dist/is-plain-object.js
var require_is_plain_object = /* @__PURE__ */ __commonJSMin(((exports) => {
	/*!
	* is-plain-object <https://github.com/jonschlinkert/is-plain-object>
	*
	* Copyright (c) 2014-2017, Jon Schlinkert.
	* Released under the MIT License.
	*/
	function isObject(o) {
		return Object.prototype.toString.call(o) === "[object Object]";
	}
	function isPlainObject(o) {
		var ctor, prot;
		if (isObject(o) === false) return false;
		ctor = o.constructor;
		if (ctor === void 0) return true;
		prot = ctor.prototype;
		if (isObject(prot) === false) return false;
		if (prot.hasOwnProperty("isPrototypeOf") === false) return false;
		return true;
	}
	exports.isPlainObject = isPlainObject;
}));
// node_modules/parse-srcset/src/parse-srcset.js
var require_parse_srcset = /* @__PURE__ */ __commonJSMin(((exports, module, this$2) => {
	var define;
	/**
	* Srcset Parser
	*
	* By Alex Bell |  MIT License
	*
	* JS Parser for the string value that appears in markup <img srcset="here">
	*
	* @returns Array [{url: _, d: _, w: _, h:_}, ...]
	*
	* Based super duper closely on the reference algorithm at:
	* https://html.spec.whatwg.org/multipage/embedded-content.html#parse-a-srcset-attribute
	*
	* Most comments are copied in directly from the spec
	* (except for comments in parens).
	*/
	(function(root, factory) {
		if (typeof define === "function" && define.amd) define([], factory);
		else if (typeof module === "object" && module.exports) module.exports = factory();
		else root.parseSrcset = factory();
	})(this$2, function() {
		return function(input) {
			function isSpace(c) {
				return c === " " || c === "	" || c === "\n" || c === "\f" || c === "\r";
			}
			function collectCharacters(regEx) {
				var chars, match = regEx.exec(input.substring(pos));
				if (match) {
					chars = match[0];
					pos += chars.length;
					return chars;
				}
			}
			var inputLength = input.length, regexLeadingSpaces = /^[ \t\n\r\u000c]+/, regexLeadingCommasOrSpaces = /^[, \t\n\r\u000c]+/, regexLeadingNotSpaces = /^[^ \t\n\r\u000c]+/, regexTrailingCommas = /[,]+$/, regexNonNegativeInteger = /^\d+$/, regexFloatingPoint = /^-?(?:[0-9]+|[0-9]*\.[0-9]+)(?:[eE][+-]?[0-9]+)?$/, url, descriptors, currentDescriptor, state, c, pos = 0, candidates = [];
			while (true) {
				collectCharacters(regexLeadingCommasOrSpaces);
				if (pos >= inputLength) return candidates;
				url = collectCharacters(regexLeadingNotSpaces);
				descriptors = [];
				if (url.slice(-1) === ",") {
					url = url.replace(regexTrailingCommas, "");
					parseDescriptors();
				} else tokenize();
			}
			/**
			* Tokenizes descriptor properties prior to parsing
			* Returns undefined.
			*/
			function tokenize() {
				collectCharacters(regexLeadingSpaces);
				currentDescriptor = "";
				state = "in descriptor";
				while (true) {
					c = input.charAt(pos);
					if (state === "in descriptor") {
						if (isSpace(c)) {
							if (currentDescriptor) {
								descriptors.push(currentDescriptor);
								currentDescriptor = "";
								state = "after descriptor";
							}
						} else if (c === ",") {
							pos += 1;
							if (currentDescriptor) descriptors.push(currentDescriptor);
							parseDescriptors();
							return;
						} else if (c === "(") {
							currentDescriptor = currentDescriptor + c;
							state = "in parens";
						} else if (c === "") {
							if (currentDescriptor) descriptors.push(currentDescriptor);
							parseDescriptors();
							return;
						} else currentDescriptor = currentDescriptor + c;
					} else if (state === "in parens") {
						if (c === ")") {
							currentDescriptor = currentDescriptor + c;
							state = "in descriptor";
						} else if (c === "") {
							descriptors.push(currentDescriptor);
							parseDescriptors();
							return;
						} else currentDescriptor = currentDescriptor + c;
					} else if (state === "after descriptor") {
						if (isSpace(c)) {} else if (c === "") {
							parseDescriptors();
							return;
						} else {
							state = "in descriptor";
							pos -= 1;
						}
					}
					pos += 1;
				}
			}
			/**
			* Adds descriptor properties to a candidate, pushes to the candidates array
			* @return undefined
			*/
			function parseDescriptors() {
				var pError = false, w, d, h, i, candidate = {}, desc, lastChar, value, intVal, floatVal;
				for (i = 0; i < descriptors.length; i++) {
					desc = descriptors[i];
					lastChar = desc[desc.length - 1];
					value = desc.substring(0, desc.length - 1);
					intVal = parseInt(value, 10);
					floatVal = parseFloat(value);
					if (regexNonNegativeInteger.test(value) && lastChar === "w") {
						if (w || d) pError = true;
						if (intVal === 0) pError = true;
						else w = intVal;
					} else if (regexFloatingPoint.test(value) && lastChar === "x") {
						if (w || d || h) pError = true;
						if (floatVal < 0) pError = true;
						else d = floatVal;
					} else if (regexNonNegativeInteger.test(value) && lastChar === "h") {
						if (h || d) pError = true;
						if (intVal === 0) pError = true;
						else h = intVal;
					} else pError = true;
				}
				if (!pError) {
					candidate.url = url;
					if (w) candidate.w = w;
					if (d) candidate.d = d;
					if (h) candidate.h = h;
					candidates.push(candidate);
				} else if (console && console.log) console.log("Invalid srcset descriptor found in '" + input + "' at '" + desc + "'.");
			}
		};
	});
}));
// node_modules/picocolors/picocolors.js
var require_picocolors = /* @__PURE__ */ __commonJSMin(((exports, module) => {
	var p = process || {};
	var argv = p.argv || [];
	var env = p.env || {};
	var isColorSupported = !(!!env.NO_COLOR || argv.includes("--no-color")) && (!!env.FORCE_COLOR || argv.includes("--color") || p.platform === "win32" || (p.stdout || {}).isTTY && env.TERM !== "dumb" || !!env.CI);
	var formatter = (open, close, replace = open) => (input) => {
		let string = "" + input, index = string.indexOf(close, open.length);
		return ~index ? open + replaceClose(string, close, replace, index) + close : open + string + close;
	};
	var replaceClose = (string, close, replace, index) => {
		let result = "", cursor = 0;
		do {
			result += string.substring(cursor, index) + replace;
			cursor = index + close.length;
			index = string.indexOf(close, cursor);
		} while (~index);
		return result + string.substring(cursor);
	};
	var createColors = (enabled = isColorSupported) => {
		let f = enabled ? formatter : () => String;
		return {
			isColorSupported: enabled,
			reset: f("\x1B[0m", "\x1B[0m"),
			bold: f("\x1B[1m", "\x1B[22m", "\x1B[22m\x1B[1m"),
			dim: f("\x1B[2m", "\x1B[22m", "\x1B[22m\x1B[2m"),
			italic: f("\x1B[3m", "\x1B[23m"),
			underline: f("\x1B[4m", "\x1B[24m"),
			inverse: f("\x1B[7m", "\x1B[27m"),
			hidden: f("\x1B[8m", "\x1B[28m"),
			strikethrough: f("\x1B[9m", "\x1B[29m"),
			black: f("\x1B[30m", "\x1B[39m"),
			red: f("\x1B[31m", "\x1B[39m"),
			green: f("\x1B[32m", "\x1B[39m"),
			yellow: f("\x1B[33m", "\x1B[39m"),
			blue: f("\x1B[34m", "\x1B[39m"),
			magenta: f("\x1B[35m", "\x1B[39m"),
			cyan: f("\x1B[36m", "\x1B[39m"),
			white: f("\x1B[37m", "\x1B[39m"),
			gray: f("\x1B[90m", "\x1B[39m"),
			bgBlack: f("\x1B[40m", "\x1B[49m"),
			bgRed: f("\x1B[41m", "\x1B[49m"),
			bgGreen: f("\x1B[42m", "\x1B[49m"),
			bgYellow: f("\x1B[43m", "\x1B[49m"),
			bgBlue: f("\x1B[44m", "\x1B[49m"),
			bgMagenta: f("\x1B[45m", "\x1B[49m"),
			bgCyan: f("\x1B[46m", "\x1B[49m"),
			bgWhite: f("\x1B[47m", "\x1B[49m"),
			blackBright: f("\x1B[90m", "\x1B[39m"),
			redBright: f("\x1B[91m", "\x1B[39m"),
			greenBright: f("\x1B[92m", "\x1B[39m"),
			yellowBright: f("\x1B[93m", "\x1B[39m"),
			blueBright: f("\x1B[94m", "\x1B[39m"),
			magentaBright: f("\x1B[95m", "\x1B[39m"),
			cyanBright: f("\x1B[96m", "\x1B[39m"),
			whiteBright: f("\x1B[97m", "\x1B[39m"),
			bgBlackBright: f("\x1B[100m", "\x1B[49m"),
			bgRedBright: f("\x1B[101m", "\x1B[49m"),
			bgGreenBright: f("\x1B[102m", "\x1B[49m"),
			bgYellowBright: f("\x1B[103m", "\x1B[49m"),
			bgBlueBright: f("\x1B[104m", "\x1B[49m"),
			bgMagentaBright: f("\x1B[105m", "\x1B[49m"),
			bgCyanBright: f("\x1B[106m", "\x1B[49m"),
			bgWhiteBright: f("\x1B[107m", "\x1B[49m")
		};
	};
	module.exports = createColors();
	module.exports.createColors = createColors;
}));
// node_modules/postcss/lib/tokenize.js
var require_tokenize = /* @__PURE__ */ __commonJSMin(((exports, module) => {
	var SINGLE_QUOTE = "'".charCodeAt(0);
	var DOUBLE_QUOTE = "\"".charCodeAt(0);
	var BACKSLASH = "\\".charCodeAt(0);
	var SLASH = "/".charCodeAt(0);
	var NEWLINE = "\n".charCodeAt(0);
	var SPACE = " ".charCodeAt(0);
	var FEED = "\f".charCodeAt(0);
	var TAB = "	".charCodeAt(0);
	var CR = "\r".charCodeAt(0);
	var OPEN_SQUARE = "[".charCodeAt(0);
	var CLOSE_SQUARE = "]".charCodeAt(0);
	var OPEN_PARENTHESES = "(".charCodeAt(0);
	var CLOSE_PARENTHESES = ")".charCodeAt(0);
	var OPEN_CURLY = "{".charCodeAt(0);
	var CLOSE_CURLY = "}".charCodeAt(0);
	var SEMICOLON = ";".charCodeAt(0);
	var ASTERISK = "*".charCodeAt(0);
	var COLON = ":".charCodeAt(0);
	var AT = "@".charCodeAt(0);
	var RE_AT_END = /[\t\n\f\r "#'()/;[\\\]{}]/g;
	var RE_WORD_END = /[\t\n\f\r !"#'():;@[\\\]{}]|\/(?=\*)/g;
	var RE_BAD_BRACKET = /.[\r\n"'(/\\]/;
	var RE_HEX_ESCAPE = /[\da-f]/i;
	var RE_URL_NAME = /(^|[\t\n\f\r "'(),/:;[\]{}])url$/i;
	var RE_QUOTED = /[\t\n\f\r ]*["']/y;
	module.exports = function tokenizer(input, options = {}) {
		let css = input.css.valueOf();
		let ignore = options.ignoreErrors;
		let code, content, escape, next, quote;
		let currentToken, escaped, escapePos;
		let length = css.length;
		let pos = 0;
		let returned = [];
		let lastBadParen = -1;
		function position() {
			return pos;
		}
		function unclosed(what) {
			throw input.error("Unclosed " + what, pos);
		}
		function endOfFile() {
			return returned.length === 0 && pos >= length;
		}
		function nextToken(opts) {
			if (returned.length) return returned.pop();
			if (pos >= length) return;
			let ignoreUnclosed = opts ? opts.ignoreUnclosed : false;
			code = css.charCodeAt(pos);
			switch (code) {
				case NEWLINE:
				case SPACE:
				case TAB:
				case CR:
				case FEED:
					next = pos;
					do {
						next += 1;
						code = css.charCodeAt(next);
					} while (code === SPACE || code === NEWLINE || code === TAB || code === CR || code === FEED);
					currentToken = ["space", css.slice(pos, next)];
					pos = next - 1;
					break;
				case OPEN_SQUARE:
				case CLOSE_SQUARE:
				case OPEN_CURLY:
				case CLOSE_CURLY:
				case COLON:
				case SEMICOLON:
				case CLOSE_PARENTHESES: {
					let controlChar = String.fromCharCode(code);
					currentToken = [
						controlChar,
						controlChar,
						pos
					];
					break;
				}
				case OPEN_PARENTHESES:
					RE_QUOTED.lastIndex = pos + 1;
					if (RE_URL_NAME.test(css.substring(pos - 4, pos)) && !RE_QUOTED.test(css)) {
						next = pos;
						do {
							escaped = false;
							next = css.indexOf(")", next + 1);
							if (next === -1) {
								if (ignore || ignoreUnclosed) {
									next = pos;
									break;
								} else unclosed("bracket");
							}
							escapePos = next;
							while (css.charCodeAt(escapePos - 1) === BACKSLASH) {
								escapePos -= 1;
								escaped = !escaped;
							}
						} while (escaped);
						currentToken = [
							"brackets",
							css.slice(pos, next + 1),
							pos,
							next
						];
						pos = next;
					} else if (pos <= lastBadParen) currentToken = [
						"(",
						"(",
						pos
					];
					else {
						next = css.indexOf(")", pos + 1);
						content = css.slice(pos, next + 1);
						if (next === -1 || RE_BAD_BRACKET.test(content)) {
							lastBadParen = next === -1 ? length : next;
							currentToken = [
								"(",
								"(",
								pos
							];
						} else {
							currentToken = [
								"brackets",
								content,
								pos,
								next
							];
							pos = next;
						}
					}
					break;
				case SINGLE_QUOTE:
				case DOUBLE_QUOTE:
					quote = code === SINGLE_QUOTE ? "'" : "\"";
					next = pos;
					do {
						escaped = false;
						next = css.indexOf(quote, next + 1);
						if (next === -1) {
							if (ignore || ignoreUnclosed) {
								next = pos + 1;
								break;
							} else unclosed("string");
						}
						escapePos = next;
						while (css.charCodeAt(escapePos - 1) === BACKSLASH) {
							escapePos -= 1;
							escaped = !escaped;
						}
					} while (escaped);
					currentToken = [
						"string",
						css.slice(pos, next + 1),
						pos,
						next
					];
					pos = next;
					break;
				case AT:
					RE_AT_END.lastIndex = pos + 1;
					RE_AT_END.test(css);
					if (RE_AT_END.lastIndex === 0) next = css.length - 1;
					else next = RE_AT_END.lastIndex - 2;
					currentToken = [
						"at-word",
						css.slice(pos, next + 1),
						pos,
						next
					];
					pos = next;
					break;
				case BACKSLASH:
					next = pos;
					escape = true;
					while (css.charCodeAt(next + 1) === BACKSLASH) {
						next += 1;
						escape = !escape;
					}
					code = css.charCodeAt(next + 1);
					if (escape && code !== SLASH && code !== SPACE && code !== NEWLINE && code !== TAB && code !== CR && code !== FEED) {
						next += 1;
						if (RE_HEX_ESCAPE.test(css.charAt(next))) {
							while (RE_HEX_ESCAPE.test(css.charAt(next + 1))) next += 1;
							if (css.charCodeAt(next + 1) === SPACE) next += 1;
						}
					}
					currentToken = [
						"word",
						css.slice(pos, next + 1),
						pos,
						next
					];
					pos = next;
					break;
				default: if (code === SLASH && css.charCodeAt(pos + 1) === ASTERISK) {
					next = css.indexOf("*/", pos + 2) + 1;
					if (next === 0) {
						if (ignore || ignoreUnclosed) next = css.length;
						else unclosed("comment");
					}
					currentToken = [
						"comment",
						css.slice(pos, next + 1),
						pos,
						next
					];
					pos = next;
				} else {
					RE_WORD_END.lastIndex = pos + 1;
					RE_WORD_END.test(css);
					if (RE_WORD_END.lastIndex === 0) next = css.length - 1;
					else next = RE_WORD_END.lastIndex - 2;
					currentToken = [
						"word",
						css.slice(pos, next + 1),
						pos,
						next
					];
					pos = next;
				}
			}
			pos++;
			return currentToken;
		}
		function back(token) {
			returned.push(token);
		}
		return {
			back,
			endOfFile,
			nextToken,
			position
		};
	};
}));
// node_modules/postcss/lib/terminal-highlight.js
var require_terminal_highlight = /* @__PURE__ */ __commonJSMin(((exports, module) => {
	var pico = require_picocolors();
	var tokenizer = require_tokenize();
	var Input;
	function registerInput(dependant) {
		Input = dependant;
	}
	var HIGHLIGHT_THEME = {
		";": pico.yellow,
		":": pico.yellow,
		"(": pico.cyan,
		")": pico.cyan,
		"[": pico.yellow,
		"]": pico.yellow,
		"{": pico.yellow,
		"}": pico.yellow,
		"at-word": pico.cyan,
		"brackets": pico.cyan,
		"call": pico.cyan,
		"class": pico.yellow,
		"comment": pico.gray,
		"hash": pico.magenta,
		"string": pico.green
	};
	function getTokenType([type, value], processor) {
		if (type === "word") {
			if (value[0] === ".") return "class";
			if (value[0] === "#") return "hash";
		}
		if (!processor.endOfFile()) {
			let next = processor.nextToken();
			processor.back(next);
			if (next[0] === "brackets" || next[0] === "(") return "call";
		}
		return type;
	}
	function terminalHighlight(css) {
		let processor = tokenizer(new Input(css), { ignoreErrors: true });
		let result = "";
		while (!processor.endOfFile()) {
			let token = processor.nextToken();
			let color = HIGHLIGHT_THEME[getTokenType(token, processor)];
			if (color) result += token[1].split(/\r?\n/).map((i) => color(i)).join("\n");
			else result += token[1];
		}
		return result;
	}
	terminalHighlight.registerInput = registerInput;
	module.exports = terminalHighlight;
}));
// node_modules/postcss/lib/css-syntax-error.js
var require_css_syntax_error = /* @__PURE__ */ __commonJSMin(((exports, module) => {
	var pico = require_picocolors();
	var terminalHighlight = require_terminal_highlight();
	var CssSyntaxError = class CssSyntaxError extends Error {
		constructor(message, line, column, source, file, plugin) {
			super(message);
			this.name = "CssSyntaxError";
			this.reason = message;
			if (file) this.file = file;
			if (source) this.source = source;
			if (plugin) this.plugin = plugin;
			if (typeof line !== "undefined" && typeof column !== "undefined") {
				if (typeof line === "number") {
					this.line = line;
					this.column = column;
				} else {
					this.line = line.line;
					this.column = line.column;
					this.endLine = column.line;
					this.endColumn = column.column;
				}
			}
			this.setMessage();
			if (Error.captureStackTrace) Error.captureStackTrace(this, CssSyntaxError);
		}
		setMessage() {
			this.message = this.plugin ? this.plugin + ": " : "";
			this.message += this.file ? this.file : "<css input>";
			if (typeof this.line !== "undefined") this.message += ":" + this.line + ":" + this.column;
			this.message += ": " + this.reason;
		}
		showSourceCode(color) {
			if (!this.source) return "";
			let css = this.source;
			if (color == null) color = pico.isColorSupported;
			let aside = (text) => text;
			let mark = (text) => text;
			let highlight = (text) => text;
			if (color) {
				let { bold, gray, red } = pico.createColors(true);
				mark = (text) => bold(red(text));
				aside = (text) => gray(text);
				if (terminalHighlight) highlight = (text) => terminalHighlight(text);
			}
			let lines = css.split(/\r?\n/);
			let start = Math.max(this.line - 3, 0);
			let end = Math.min(this.line + 2, lines.length);
			let maxWidth = String(end).length;
			return lines.slice(start, end).map((line, index) => {
				let number = start + 1 + index;
				let gutter = " " + (" " + number).slice(-maxWidth) + " | ";
				if (number === this.line) {
					if (line.length > 160) {
						let padding = 20;
						let endColumn = typeof this.endColumn === "number" ? this.endColumn : this.column;
						let subLineStart = Math.max(0, this.column - padding);
						let subLineEnd = Math.max(this.column + padding, endColumn + padding);
						let subLine = line.slice(subLineStart, subLineEnd);
						let spacing = aside(gutter.replace(/\d/g, " ")) + line.slice(subLineStart, this.column - 1).replace(/[^\t]/g, " ");
						return mark(">") + aside(gutter) + highlight(subLine) + "\n " + spacing + mark("^");
					}
					let spacing = aside(gutter.replace(/\d/g, " ")) + line.slice(0, this.column - 1).replace(/[^\t]/g, " ");
					return mark(">") + aside(gutter) + highlight(line) + "\n " + spacing + mark("^");
				}
				return " " + aside(gutter) + highlight(line);
			}).join("\n");
		}
		toString() {
			let code = this.showSourceCode();
			if (code) code = "\n\n" + code + "\n";
			return this.name + ": " + this.message + code;
		}
	};
	module.exports = CssSyntaxError;
	CssSyntaxError.default = CssSyntaxError;
}));
// node_modules/postcss/lib/stringifier.js
var require_stringifier = /* @__PURE__ */ __commonJSMin(((exports, module) => {
	var AT_NAME_END = /[\t\n\f\r "#'()/;[\\\]{}]/;
	var DEFAULT_RAW = {
		after: "\n",
		beforeClose: "\n",
		beforeComment: "\n",
		beforeDecl: "\n",
		beforeOpen: " ",
		beforeRule: "\n",
		colon: ": ",
		commentLeft: " ",
		commentRight: " ",
		emptyBody: "",
		indent: "    ",
		semicolon: false
	};
	function capitalize(str) {
		return str[0].toUpperCase() + str.slice(1);
	}
	function atruleStart(str, node) {
		let name = "@" + node.name;
		let params = node.params ? str.rawValue(node, "params") : "";
		let afterName = node.raws.afterName;
		if (typeof afterName === "undefined") afterName = params ? " " : "";
		else if (afterName === "" && params && !AT_NAME_END.test(params[0])) afterName = " ";
		return name + afterName + params;
	}
	function isCustomProperty(node) {
		if (!node.prop.startsWith("--")) return false;
		let before = node.raws.before;
		return typeof before === "undefined" || !/[^\s;]$/.test(before);
	}
	function pushBody(str, stack, node) {
		let nodes = node.nodes;
		let last = nodes.length - 1;
		while (last > 0) {
			if (nodes[last].type !== "comment") break;
			last -= 1;
		}
		let semicolon = str.raw(node, "semicolon");
		let isDocument = node.type === "document";
		for (let i = nodes.length - 1; i >= 0; i--) {
			let child = nodes[i];
			let childSemicolon = last !== i || semicolon;
			if (!childSemicolon && i < nodes.length - 1 && (child.type === "atrule" && !child.nodes || child.type === "decl" && isCustomProperty(child))) childSemicolon = true;
			stack.push({
				document: isDocument,
				node: child,
				semicolon: childSemicolon
			});
		}
	}
	function pushBlock(str, stack, node, start) {
		let between = str.raw(node, "between", "beforeOpen");
		str.builder(start + between + "{", node, "start");
		let hasNodes = node.nodes && node.nodes.length;
		let close = () => {
			let after = hasNodes ? str.raw(node, "after") : str.raw(node, "after", "emptyBody");
			if (after) str.builder(after);
			str.builder("}", node, "end");
			if (node.type === "rule" && node.raws.ownSemicolon) str.builder(node.raws.ownSemicolon, node, "end");
		};
		if (hasNodes) {
			stack.push(close);
			pushBody(str, stack, node);
		} else close();
	}
	var Stringifier = class Stringifier {
		constructor(builder) {
			this.builder = builder;
		}
		atrule(node, semicolon) {
			let start = atruleStart(this, node);
			if (node.nodes) this.block(node, start);
			else {
				let end = (node.raws.between || "") + (semicolon ? ";" : "");
				this.builder(start + end, node);
			}
		}
		beforeAfter(node, detect) {
			let value;
			if (node.type === "decl") value = this.raw(node, null, "beforeDecl");
			else if (node.type === "comment") value = this.raw(node, null, "beforeComment");
			else if (detect === "before") value = this.raw(node, null, "beforeRule");
			else value = this.raw(node, null, "beforeClose");
			let buf = node.parent;
			let depth = 0;
			while (buf && buf.type !== "root") {
				depth += 1;
				buf = buf.parent;
			}
			if (value.includes("\n")) {
				let indent = this.raw(node, null, "indent");
				if (indent.length) for (let step = 0; step < depth; step++) value += indent;
			}
			return value;
		}
		block(node, start) {
			let between = this.raw(node, "between", "beforeOpen");
			this.builder(start + between + "{", node, "start");
			let after;
			if (node.nodes && node.nodes.length) {
				this.body(node);
				after = this.raw(node, "after");
			} else after = this.raw(node, "after", "emptyBody");
			if (after) this.builder(after);
			this.builder("}", node, "end");
		}
		body(node) {
			let proto = Stringifier.prototype;
			let expandable = [
				"atrule",
				"block",
				"body",
				"rule",
				"stringify"
			].every((method) => this[method] === proto[method]);
			let stack = [];
			pushBody(this, stack, node);
			while (stack.length > 0) {
				let entry = stack.pop();
				if (typeof entry === "function") {
					entry();
					continue;
				}
				let child = entry.node;
				let before = this.raw(child, "before");
				if (before) this.builder(before);
				if (expandable && child.type === "rule") pushBlock(this, stack, child, this.rawValue(child, "selector"));
				else if (expandable && child.type === "atrule" && child.nodes) pushBlock(this, stack, child, atruleStart(this, child));
				else this.stringify(child, entry.semicolon);
			}
		}
		comment(node) {
			let left = this.raw(node, "left", "commentLeft");
			let right = this.raw(node, "right", "commentRight");
			this.builder("/*" + left + node.text + right + "*/", node);
		}
		decl(node, semicolon) {
			let raws = node.raws;
			let between = this.raw(node, "between", "colon");
			let string = node.prop + between + this.rawValue(node, "value");
			if (node.important) string += raws.important || " !important";
			if (semicolon) string += ";";
			this.builder(string, node);
		}
		document(node) {
			this.body(node);
		}
		raw(node, own, detect) {
			let value;
			if (!detect) detect = own;
			if (own) {
				value = node.raws[own];
				if (typeof value !== "undefined") return value;
			}
			let parent = node.parent;
			if (detect === "before") {
				if (!parent || parent.type === "root" && parent.first === node) return "";
				if (parent && parent.type === "document") return "";
			}
			if (!parent) return DEFAULT_RAW[detect];
			let root = node.root();
			let cache = root.rawCache || (root.rawCache = {});
			if (typeof cache[detect] !== "undefined") return cache[detect];
			if (detect === "before" || detect === "after") return this.beforeAfter(node, detect);
			else {
				let method = "raw" + capitalize(detect);
				if (this[method]) value = this[method](root, node);
				else root.walk((i) => {
					value = i.raws[own];
					if (typeof value !== "undefined") return false;
				});
			}
			if (typeof value === "undefined") value = DEFAULT_RAW[detect];
			cache[detect] = value;
			return value;
		}
		rawBeforeClose(root) {
			let value;
			root.walk((i) => {
				if (i.nodes && i.nodes.length > 0) {
					if (typeof i.raws.after !== "undefined") {
						value = i.raws.after;
						if (value.includes("\n")) value = value.replace(/[^\n]+$/, "");
						return false;
					}
				}
			});
			if (value) value = value.replace(/\S/g, "");
			return value;
		}
		rawBeforeComment(root, node) {
			let value;
			root.walkComments((i) => {
				if (typeof i.raws.before !== "undefined") {
					value = i.raws.before;
					if (value.includes("\n")) value = value.replace(/[^\n]+$/, "");
					return false;
				}
			});
			if (typeof value === "undefined") value = this.raw(node, null, "beforeDecl");
			else if (value) value = value.replace(/\S/g, "");
			return value;
		}
		rawBeforeDecl(root, node) {
			let value;
			root.walkDecls((i) => {
				if (typeof i.raws.before !== "undefined") {
					value = i.raws.before;
					if (value.includes("\n")) value = value.replace(/[^\n]+$/, "");
					return false;
				}
			});
			if (typeof value === "undefined") value = this.raw(node, null, "beforeRule");
			else if (value) value = value.replace(/\S/g, "");
			return value;
		}
		rawBeforeOpen(root) {
			let value;
			root.walk((i) => {
				if (i.type !== "decl") {
					value = i.raws.between;
					if (typeof value !== "undefined") return false;
				}
			});
			return value;
		}
		rawBeforeRule(root) {
			let value;
			root.walk((i) => {
				if (i.nodes && (i.parent !== root || root.first !== i)) {
					if (typeof i.raws.before !== "undefined") {
						value = i.raws.before;
						if (value.includes("\n")) value = value.replace(/[^\n]+$/, "");
						return false;
					}
				}
			});
			if (value) value = value.replace(/\S/g, "");
			return value;
		}
		rawColon(root) {
			let value;
			root.walkDecls((i) => {
				if (typeof i.raws.between !== "undefined") {
					value = i.raws.between.replace(/[^\s:]/g, "");
					return false;
				}
			});
			return value;
		}
		rawEmptyBody(root) {
			let value;
			root.walk((i) => {
				if (i.nodes && i.nodes.length === 0) {
					value = i.raws.after;
					if (typeof value !== "undefined") return false;
				}
			});
			return value;
		}
		rawIndent(root) {
			if (root.raws.indent) return root.raws.indent;
			let value;
			root.walk((i) => {
				let p = i.parent;
				if (p && p !== root && p.parent && p.parent === root) {
					if (typeof i.raws.before !== "undefined") {
						let parts = i.raws.before.split("\n");
						value = parts[parts.length - 1];
						value = value.replace(/\S/g, "");
						return false;
					}
				}
			});
			return value;
		}
		rawSemicolon(root) {
			let value;
			root.walk((i) => {
				if (i.nodes && i.nodes.length && i.last.type === "decl") {
					value = i.raws.semicolon;
					if (typeof value !== "undefined") return false;
				}
			});
			return value;
		}
		rawValue(node, prop) {
			let value = node[prop];
			let raw = node.raws[prop];
			if (raw && raw.value === value) return raw.raw;
			return value;
		}
		root(node) {
			if (!(node.parent && node.parent.type === "document") && node.source && node.source.input.hasBOM) this.builder("﻿", node, "start");
			this.body(node);
			if (node.raws.after) this.builder(node.raws.after);
		}
		rule(node) {
			this.block(node, this.rawValue(node, "selector"));
			if (node.raws.ownSemicolon) this.builder(node.raws.ownSemicolon, node, "end");
		}
		stringify(node, semicolon) {
			/* c8 ignore start */
			if (!this[node.type]) throw new Error("Unknown AST node type " + node.type + ". Maybe you need to change PostCSS stringifier.");
			/* c8 ignore stop */
			this[node.type](node, semicolon);
		}
	};
	module.exports = Stringifier;
	Stringifier.default = Stringifier;
}));
// node_modules/postcss/lib/stringify.js
var require_stringify = /* @__PURE__ */ __commonJSMin(((exports, module) => {
	var Stringifier = require_stringifier();
	var STYLE_TAG = /(<)(\/?style\b)/gi;
	var COMMENT_OPEN = /(<)(!--)/g;
	function escapeHTMLInCSS(str) {
		if (!str.includes("<")) return str;
		return str.replace(STYLE_TAG, "\\3c $2").replace(COMMENT_OPEN, "\\3c $2");
	}
	function cutEscaped(chunks, css, escaped) {
		let parts = [];
		let at = 0;
		let into = 0;
		for (let i = 0; i < chunks.length; i += 3) {
			let from = into;
			let end = at + chunks[i].length;
			while (at < end) if (css[at] === escaped[into]) {
				at += 1;
				into += 1;
			} else {
				at += 1;
				into += 4;
			}
			parts.push(escaped.slice(from, into));
		}
		return parts;
	}
	var SafeStringifier = class extends Stringifier {
		escapeHTML(print) {
			let builder = this.builder;
			let chunks, css;
			this.builder = (str, child, type) => {
				if (chunks) {
					css += str;
					chunks.push(str, child, type);
				} else if (str.includes("<")) {
					css = str;
					chunks = [
						str,
						child,
						type
					];
				} else builder(str, child, type);
			};
			print();
			this.builder = builder;
			if (!chunks) return;
			let escaped = escapeHTMLInCSS(css);
			if (escaped === css) for (let i = 0; i < chunks.length; i += 3) builder(chunks[i], chunks[i + 1], chunks[i + 2]);
			else {
				let parts = cutEscaped(chunks, css, escaped);
				for (let i = 0; i < chunks.length; i += 3) builder(parts[i / 3], chunks[i + 1], chunks[i + 2]);
			}
		}
		root(node) {
			if (node.parent && node.parent.type === "document") {
				this.escapeHTML(() => this.body(node));
				if (node.raws.after) this.builder(node.raws.after);
			} else this.escapeHTML(() => super.root(node));
		}
	};
	function stringify(node, builder) {
		let str = new SafeStringifier(builder);
		if (node.type === "root" || node.type === "document") str.stringify(node);
		else str.escapeHTML(() => str.stringify(node));
	}
	module.exports = stringify;
	stringify.default = stringify;
}));
// node_modules/postcss/lib/symbols.js
var require_symbols = /* @__PURE__ */ __commonJSMin(((exports, module) => {
	module.exports.isClean = Symbol("isClean");
	module.exports.my = Symbol("my");
}));
// node_modules/postcss/lib/node.js
var require_node = /* @__PURE__ */ __commonJSMin(((exports, module) => {
	var CssSyntaxError = require_css_syntax_error();
	var Stringifier = require_stringifier();
	var stringify = require_stringify();
	var { isClean, my } = require_symbols();
	function cloneNode(obj, parent) {
		let cloned = new obj.constructor();
		let stack = [[
			obj,
			cloned,
			parent
		]];
		while (stack.length > 0) {
			let [source, target, targetParent] = stack.pop();
			for (let i in source) {
				if (!Object.prototype.hasOwnProperty.call(source, i))
 /* c8 ignore next 2 */
				continue;
				if (i === "proxyCache") continue;
				let value = source[i];
				let type = typeof value;
				if (i === "parent" && type === "object") {
					if (targetParent) target[i] = targetParent;
				} else if (i === "source") target[i] = value;
				else if (Array.isArray(value)) {
					let children = [];
					target[i] = children;
					for (let j of value) {
						let childClone = new j.constructor();
						children.push(childClone);
						stack.push([
							j,
							childClone,
							target
						]);
					}
				} else {
					if (type === "object" && value !== null) {
						let valueClone = new value.constructor();
						stack.push([
							value,
							valueClone,
							void 0
						]);
						value = valueClone;
					}
					target[i] = value;
				}
			}
		}
		return cloned;
	}
	function sourceOffset(inputCSS, position) {
		if (position && typeof position.offset !== "undefined") return position.offset;
		let column = 1;
		let line = 1;
		let offset = 0;
		for (let i = 0; i < inputCSS.length; i++) {
			if (line === position.line && column === position.column) {
				offset = i;
				break;
			}
			if (inputCSS[i] === "\n") {
				column = 1;
				line += 1;
			} else column += 1;
		}
		return offset;
	}
	var Node = class Node {
		get proxyOf() {
			return this;
		}
		constructor(defaults = {}) {
			this.raws = {};
			this[isClean] = false;
			this[my] = true;
			for (let name of Object.keys(defaults)) {
				if (name === "__proto__") continue;
				if (name === "nodes") {
					this.nodes = [];
					for (let node of defaults[name]) if (typeof node.clone === "function" && node.parent) this.append(node.clone());
					else this.append(node);
				} else this[name] = defaults[name];
			}
		}
		addToError(error) {
			error.postcssNode = this;
			if (error.stack && this.source && /\n\s{4}at /.test(error.stack)) {
				let s = this.source;
				error.stack = error.stack.replace(/\n\s{4}at /, `$&${s.input.from}:${s.start.line}:${s.start.column}$&`);
			}
			return error;
		}
		after(add) {
			this.parent.insertAfter(this, add);
			return this;
		}
		assign(overrides = {}) {
			for (let name in overrides) this[name] = overrides[name];
			return this;
		}
		before(add) {
			this.parent.insertBefore(this, add);
			return this;
		}
		cleanRaws(keepBetween) {
			delete this.raws.before;
			delete this.raws.after;
			if (!keepBetween) delete this.raws.between;
		}
		clone(overrides = {}) {
			let cloned = cloneNode(this);
			for (let name in overrides) cloned[name] = overrides[name];
			return cloned;
		}
		cloneAfter(overrides = {}) {
			let cloned = this.clone(overrides);
			this.parent.insertAfter(this, cloned);
			return cloned;
		}
		cloneBefore(overrides = {}) {
			let cloned = this.clone(overrides);
			this.parent.insertBefore(this, cloned);
			return cloned;
		}
		error(message, opts = {}) {
			if (this.source) {
				let { end, start } = this.rangeBy(opts);
				return this.source.input.error(message, {
					column: start.column,
					line: start.line
				}, {
					column: end.column,
					line: end.line
				}, opts);
			}
			return new CssSyntaxError(message);
		}
		getProxyProcessor() {
			return {
				get(node, prop) {
					if (prop === "proxyOf") return node;
					else if (prop === "root") return () => node.root().toProxy();
					else return node[prop];
				},
				set(node, prop, value) {
					if (node[prop] === value) return true;
					node[prop] = value;
					if (prop === "prop" || prop === "value" || prop === "name" || prop === "params" || prop === "important" || 
					/* c8 ignore next */
					prop === "text") node.markDirty();
					return true;
				}
			};
		}
		/* c8 ignore next 3 */
		markClean() {
			this[isClean] = true;
		}
		markDirty() {
			if (this[isClean]) {
				this[isClean] = false;
				let next = this;
				while (next = next.parent) next[isClean] = false;
			}
		}
		next() {
			if (!this.parent) return void 0;
			let index = this.parent.index(this);
			return this.parent.nodes[index + 1];
		}
		positionBy(opts = {}) {
			let inputString = "document" in this.source.input ? this.source.input.document : this.source.input.css;
			let pos = {
				column: this.source.start.column,
				line: this.source.start.line,
				offset: sourceOffset(inputString, this.source.start)
			};
			if (opts.index) pos = this.positionInside(opts.index);
			else if (opts.word) {
				let index = inputString.slice(sourceOffset(inputString, this.source.start), this.rangeBy().end.offset).indexOf(opts.word);
				if (index !== -1) pos = this.positionInside(index);
			}
			return pos;
		}
		positionInside(index) {
			let column = this.source.start.column;
			let line = this.source.start.line;
			let inputString = "document" in this.source.input ? this.source.input.document : this.source.input.css;
			let offset = sourceOffset(inputString, this.source.start);
			let end = offset + index;
			for (let i = offset; i < end; i++) if (inputString[i] === "\n") {
				column = 1;
				line += 1;
			} else column += 1;
			return {
				column,
				line,
				offset: end
			};
		}
		prev() {
			if (!this.parent) return void 0;
			let index = this.parent.index(this);
			return this.parent.nodes[index - 1];
		}
		rangeBy(opts = {}) {
			let inputString = "document" in this.source.input ? this.source.input.document : this.source.input.css;
			let start = {
				column: this.source.start.column,
				line: this.source.start.line,
				offset: sourceOffset(inputString, this.source.start)
			};
			let end = this.source.end ? {
				column: this.source.end.column + 1,
				line: this.source.end.line,
				offset: typeof this.source.end.offset === "number" ? this.source.end.offset : sourceOffset(inputString, this.source.end) + 1
			} : {
				column: start.column + 1,
				line: start.line,
				offset: start.offset + 1
			};
			if (opts.word) {
				let index = inputString.slice(sourceOffset(inputString, this.source.start), end.offset).indexOf(opts.word);
				if (index !== -1) {
					start = this.positionInside(index);
					end = this.positionInside(index + opts.word.length);
				}
			} else {
				if (opts.start) start = {
					column: opts.start.column,
					line: opts.start.line,
					offset: sourceOffset(inputString, opts.start)
				};
				else if (typeof opts.index === "number") start = this.positionInside(opts.index);
				if (opts.end) end = {
					column: opts.end.column,
					line: opts.end.line,
					offset: sourceOffset(inputString, opts.end)
				};
				else if (typeof opts.endIndex === "number") end = this.positionInside(opts.endIndex);
				else if (typeof opts.index === "number") end = this.positionInside(opts.index + 1);
			}
			if (end.line < start.line || end.line === start.line && end.column <= start.column) end = {
				column: start.column + 1,
				line: start.line,
				offset: start.offset + 1
			};
			return {
				end,
				start
			};
		}
		raw(prop, defaultType) {
			return new Stringifier().raw(this, prop, defaultType);
		}
		remove() {
			if (this.parent) this.parent.removeChild(this);
			this.parent = void 0;
			return this;
		}
		replaceWith(...nodes) {
			if (this.parent) {
				let bookmark = this;
				let foundSelf = false;
				for (let node of nodes) if (node === this) foundSelf = true;
				else if (foundSelf) {
					this.parent.insertAfter(bookmark, node);
					bookmark = node;
				} else this.parent.insertBefore(bookmark, node);
				if (!foundSelf) this.remove();
			}
			return this;
		}
		root() {
			let result = this;
			while (result.parent && result.parent.type !== "document") result = result.parent;
			return result;
		}
		toJSON(_, inputs) {
			let emitInputs = inputs == null;
			inputs = inputs || /* @__PURE__ */ new Map();
			let holderOfRoot = [];
			let queue = [[
				this,
				holderOfRoot,
				0
			]];
			for (let step = 0; step < queue.length; step++) {
				let [node, holder, key] = queue[step];
				let fixed = {};
				holder[key] = fixed;
				for (let name in node) {
					if (!Object.prototype.hasOwnProperty.call(node, name))
 /* c8 ignore next 2 */
					continue;
					if (name === "parent" || name === "proxyCache") continue;
					let value = node[name];
					if (Array.isArray(value)) {
						let fixedArray = [];
						fixed[name] = fixedArray;
						for (let i = 0; i < value.length; i++) {
							let item = value[i];
							if (typeof item === "object" && item.toJSON) {
								if (item.toJSON === Node.prototype.toJSON) queue.push([
									item,
									fixedArray,
									i
								]);
								else fixedArray[i] = item.toJSON(null, inputs);
							} else fixedArray[i] = item;
						}
					} else if (typeof value === "object" && value.toJSON) {
						if (value.toJSON === Node.prototype.toJSON) queue.push([
							value,
							fixed,
							name
						]);
						else fixed[name] = value.toJSON(null, inputs);
					} else if (name === "source") {
						if (value == null) continue;
						let inputId = inputs.get(value.input);
						if (inputId == null) {
							inputId = inputs.size;
							inputs.set(value.input, inputId);
						}
						fixed[name] = {
							end: value.end,
							inputId,
							start: value.start
						};
					} else fixed[name] = value;
				}
			}
			let fixed = holderOfRoot[0];
			if (emitInputs) fixed.inputs = [...inputs.keys()].map((input) => input.toJSON());
			return fixed;
		}
		toProxy() {
			if (!this.proxyCache) this.proxyCache = new Proxy(this, this.getProxyProcessor());
			return this.proxyCache;
		}
		toString(stringifier = stringify) {
			if (stringifier.stringify) stringifier = stringifier.stringify;
			let result = "";
			stringifier(this, (i) => {
				result += i;
			});
			return result;
		}
		warn(result, text, opts = {}) {
			let data = { node: this };
			for (let i in opts) data[i] = opts[i];
			return result.warn(text, data);
		}
	};
	module.exports = Node;
	Node.default = Node;
}));
// node_modules/postcss/lib/comment.js
var require_comment = /* @__PURE__ */ __commonJSMin(((exports, module) => {
	var Node = require_node();
	var Comment = class extends Node {
		constructor(defaults) {
			super(defaults);
			this.type = "comment";
		}
	};
	module.exports = Comment;
	Comment.default = Comment;
}));
// node_modules/postcss/lib/declaration.js
var require_declaration = /* @__PURE__ */ __commonJSMin(((exports, module) => {
	var Node = require_node();
	var Declaration = class extends Node {
		get variable() {
			return this.prop.startsWith("--") || this.prop[0] === "$";
		}
		constructor(defaults) {
			if (defaults && typeof defaults.value !== "undefined" && typeof defaults.value !== "string") defaults = {
				...defaults,
				value: String(defaults.value)
			};
			super(defaults);
			this.type = "decl";
		}
	};
	module.exports = Declaration;
	Declaration.default = Declaration;
}));
// node_modules/postcss/lib/container.js
var require_container = /* @__PURE__ */ __commonJSMin(((exports, module) => {
	var Comment = require_comment();
	var Declaration = require_declaration();
	var Node = require_node();
	var { isClean, my } = require_symbols();
	var AtRule;
	var parse;
	var Root;
	var Rule;
	function cleanSource(nodes) {
		let stack = nodes.slice();
		while (stack.length > 0) {
			let node = stack.pop();
			delete node.source;
			if (node.nodes) {
				node.nodes = node.nodes.slice();
				for (let i of node.nodes) stack.push(i);
			}
		}
		return nodes.slice();
	}
	function markTreeDirty(node) {
		let stack = [node];
		while (stack.length > 0) {
			let next = stack.pop();
			next[isClean] = false;
			if (next.proxyOf.nodes) for (let i of next.proxyOf.nodes) stack.push(i);
		}
	}
	var Container = class Container extends Node {
		get first() {
			if (!this.proxyOf.nodes) return void 0;
			return this.proxyOf.nodes[0];
		}
		get last() {
			if (!this.proxyOf.nodes) return void 0;
			return this.proxyOf.nodes[this.proxyOf.nodes.length - 1];
		}
		append(...children) {
			for (let child of children) {
				let nodes = this.normalize(child, this.last);
				for (let node of nodes) this.proxyOf.nodes.push(node);
			}
			this.markDirty();
			return this;
		}
		cleanRaws(keepBetween) {
			let stack = [this];
			while (stack.length > 0) {
				let node = stack.pop();
				if (node !== this && node.cleanRaws !== Container.prototype.cleanRaws) {
					node.cleanRaws(keepBetween);
					continue;
				}
				Node.prototype.cleanRaws.call(node, keepBetween);
				if (node.nodes) for (let child of node.nodes) stack.push(child);
			}
		}
		each(callback) {
			if (!this.proxyOf.nodes) return void 0;
			let iterator = this.getIterator();
			let index, result;
			while (this.indexes[iterator] < this.proxyOf.nodes.length) {
				index = this.indexes[iterator];
				result = callback(this.proxyOf.nodes[index], index);
				if (result === false) break;
				this.indexes[iterator] += 1;
			}
			delete this.indexes[iterator];
			return result;
		}
		every(condition) {
			return this.nodes.every(condition);
		}
		getIterator() {
			if (!this.lastEach) this.lastEach = 0;
			if (!this.indexes) this.indexes = {};
			this.lastEach += 1;
			let iterator = this.lastEach;
			this.indexes[iterator] = 0;
			return iterator;
		}
		getProxyProcessor() {
			return {
				get(node, prop) {
					if (prop === "proxyOf") return node;
					else if (!node[prop]) return node[prop];
					else if (prop === "each" || typeof prop === "string" && prop.startsWith("walk")) return (...args) => {
						return node[prop](...args.map((i) => {
							if (typeof i === "function") return (child, index) => i(child.toProxy(), index);
							else return i;
						}));
					};
					else if (prop === "every" || prop === "some") return (cb) => {
						return node[prop]((child, ...other) => cb(child.toProxy(), ...other));
					};
					else if (prop === "root") return () => node.root().toProxy();
					else if (prop === "nodes") return node.nodes.map((i) => i.toProxy());
					else if (prop === "first" || prop === "last") return node[prop].toProxy();
					else return node[prop];
				},
				set(node, prop, value) {
					if (node[prop] === value) return true;
					node[prop] = value;
					if (prop === "name" || prop === "params" || prop === "selector") node.markDirty();
					return true;
				}
			};
		}
		index(child) {
			if (typeof child === "number") return child;
			if (child.proxyOf) child = child.proxyOf;
			return this.proxyOf.nodes.indexOf(child);
		}
		insertAfter(exist, add) {
			let existIndex = this.index(exist);
			let nodes = this.normalize(add, this.proxyOf.nodes[existIndex]).reverse();
			existIndex = this.index(exist);
			for (let node of nodes) this.proxyOf.nodes.splice(existIndex + 1, 0, node);
			let index;
			for (let id in this.indexes) {
				index = this.indexes[id];
				if (existIndex < index) this.indexes[id] = index + nodes.length;
			}
			this.markDirty();
			return this;
		}
		insertBefore(exist, add) {
			let existIndex = this.index(exist);
			let type = existIndex === 0 ? "prepend" : false;
			let nodes = this.normalize(add, this.proxyOf.nodes[existIndex], type).reverse();
			existIndex = this.index(exist);
			for (let node of nodes) this.proxyOf.nodes.splice(existIndex, 0, node);
			let index;
			for (let id in this.indexes) {
				index = this.indexes[id];
				if (existIndex <= index) this.indexes[id] = index + nodes.length;
			}
			this.markDirty();
			return this;
		}
		normalize(nodes, sample) {
			if (typeof nodes === "string") nodes = cleanSource(parse(nodes).nodes);
			else if (typeof nodes === "undefined") nodes = [];
			else if (Array.isArray(nodes)) {
				nodes = nodes.slice(0);
				for (let i of nodes) if (i.parent) i.parent.removeChild(i, "ignore");
			} else if (nodes.type === "root" && this.type !== "document") {
				nodes = nodes.nodes.slice(0);
				for (let i of nodes) if (i.parent) i.parent.removeChild(i, "ignore");
			} else if (nodes.type) nodes = [nodes];
			else if (nodes.prop) {
				if (typeof nodes.value === "undefined") throw new Error("Value field is missed in node creation");
				else if (typeof nodes.value !== "string") nodes.value = String(nodes.value);
				nodes = [new Declaration(nodes)];
			} else if (nodes.selector || nodes.selectors) nodes = [new Rule(nodes)];
			else if (nodes.name) nodes = [new AtRule(nodes)];
			else if (nodes.text) nodes = [new Comment(nodes)];
			else throw new Error("Unknown node type in node creation");
			return nodes.map((i) => {
				/* c8 ignore next */
				if (!i[my]) Container.rebuild(i);
				i = i.proxyOf;
				if (i.parent) i.parent.removeChild(i);
				if (i[isClean]) markTreeDirty(i);
				if (!i.raws) i.raws = {};
				if (typeof i.raws.before === "undefined") {
					if (sample && typeof sample.raws.before !== "undefined") i.raws.before = sample.raws.before.replace(/\S/g, "");
				}
				i.parent = this.proxyOf;
				return i;
			});
		}
		prepend(...children) {
			children = children.reverse();
			for (let child of children) {
				let nodes = this.normalize(child, this.first, "prepend").reverse();
				for (let node of nodes) this.proxyOf.nodes.unshift(node);
				for (let id in this.indexes) this.indexes[id] = this.indexes[id] + nodes.length;
			}
			this.markDirty();
			return this;
		}
		push(child) {
			child.parent = this;
			this.proxyOf.nodes.push(child);
			return this;
		}
		removeAll() {
			for (let node of this.proxyOf.nodes) node.parent = void 0;
			this.proxyOf.nodes = [];
			this.markDirty();
			return this;
		}
		removeChild(child) {
			child = this.index(child);
			this.proxyOf.nodes[child].parent = void 0;
			this.proxyOf.nodes.splice(child, 1);
			let index;
			for (let id in this.indexes) {
				index = this.indexes[id];
				if (index >= child) this.indexes[id] = index - 1;
			}
			this.markDirty();
			return this;
		}
		replaceValues(pattern, opts, callback) {
			if (!callback) {
				callback = opts;
				opts = {};
			}
			this.walkDecls((decl) => {
				if (opts.props && !opts.props.includes(decl.prop)) return;
				if (opts.fast && !decl.value.includes(opts.fast)) return;
				decl.value = decl.value.replace(pattern, callback);
			});
			this.markDirty();
			return this;
		}
		some(condition) {
			return this.nodes.some(condition);
		}
		walk(callback) {
			if (!this.proxyOf.nodes) return void 0;
			let stack = [{
				iterator: this.getIterator(),
				node: this.proxyOf
			}];
			while (stack.length > 0) {
				let { iterator, node } = stack[stack.length - 1];
				let index = node.indexes[iterator];
				if (index >= node.proxyOf.nodes.length) {
					delete node.indexes[iterator];
					stack.pop();
					let parent = stack[stack.length - 1];
					if (parent) parent.node.indexes[parent.iterator] += 1;
					continue;
				}
				let child = node.proxyOf.nodes[index];
				let result;
				try {
					result = callback(child, index);
				} catch (e) {
					throw child.addToError(e);
				}
				if (result === false) {
					for (let opened of stack) delete opened.node.indexes[opened.iterator];
					return false;
				}
				if (child.walk && child.proxyOf.nodes) stack.push({
					iterator: child.getIterator(),
					node: child
				});
				else node.indexes[iterator] += 1;
			}
		}
		walkAtRules(name, callback) {
			if (!callback) {
				callback = name;
				return this.walk((child, i) => {
					if (child.type === "atrule") return callback(child, i);
				});
			}
			if (name instanceof RegExp) return this.walk((child, i) => {
				if (child.type === "atrule" && name.test(child.name)) return callback(child, i);
			});
			return this.walk((child, i) => {
				if (child.type === "atrule" && child.name === name) return callback(child, i);
			});
		}
		walkComments(callback) {
			return this.walk((child, i) => {
				if (child.type === "comment") return callback(child, i);
			});
		}
		walkDecls(prop, callback) {
			if (!callback) {
				callback = prop;
				return this.walk((child, i) => {
					if (child.type === "decl") return callback(child, i);
				});
			}
			if (prop instanceof RegExp) return this.walk((child, i) => {
				if (child.type === "decl" && prop.test(child.prop)) return callback(child, i);
			});
			return this.walk((child, i) => {
				if (child.type === "decl" && child.prop === prop) return callback(child, i);
			});
		}
		walkRules(selector, callback) {
			if (!callback) {
				callback = selector;
				return this.walk((child, i) => {
					if (child.type === "rule") return callback(child, i);
				});
			}
			if (selector instanceof RegExp) return this.walk((child, i) => {
				if (child.type === "rule" && selector.test(child.selector)) return callback(child, i);
			});
			return this.walk((child, i) => {
				if (child.type === "rule" && child.selector === selector) return callback(child, i);
			});
		}
	};
	Container.registerParse = (dependant) => {
		parse = dependant;
	};
	Container.registerRule = (dependant) => {
		Rule = dependant;
	};
	Container.registerAtRule = (dependant) => {
		AtRule = dependant;
	};
	Container.registerRoot = (dependant) => {
		Root = dependant;
	};
	module.exports = Container;
	Container.default = Container;
	/* c8 ignore start */
	Container.rebuild = (node) => {
		let stack = [node];
		while (stack.length > 0) {
			let next = stack.pop();
			if (next.type === "atrule") Object.setPrototypeOf(next, AtRule.prototype);
			else if (next.type === "rule") Object.setPrototypeOf(next, Rule.prototype);
			else if (next.type === "decl") Object.setPrototypeOf(next, Declaration.prototype);
			else if (next.type === "comment") Object.setPrototypeOf(next, Comment.prototype);
			else if (next.type === "root") Object.setPrototypeOf(next, Root.prototype);
			next[my] = true;
			if (next.nodes) for (let child of next.nodes) stack.push(child);
		}
	};
}));
/* c8 ignore stop */
// node_modules/postcss/lib/at-rule.js
var require_at_rule = /* @__PURE__ */ __commonJSMin(((exports, module) => {
	var Container = require_container();
	var AtRule = class extends Container {
		constructor(defaults) {
			super(defaults);
			this.type = "atrule";
		}
		append(...children) {
			if (!this.proxyOf.nodes) this.nodes = [];
			return super.append(...children);
		}
		prepend(...children) {
			if (!this.proxyOf.nodes) this.nodes = [];
			return super.prepend(...children);
		}
	};
	module.exports = AtRule;
	AtRule.default = AtRule;
	Container.registerAtRule(AtRule);
}));
// node_modules/postcss/lib/document.js
var require_document = /* @__PURE__ */ __commonJSMin(((exports, module) => {
	var Container = require_container();
	var LazyResult;
	var Processor;
	var Document = class extends Container {
		constructor(defaults) {
			super({
				type: "document",
				...defaults
			});
			if (!this.nodes) this.nodes = [];
		}
		toResult(opts = {}) {
			return new LazyResult(new Processor(), this, opts).stringify();
		}
	};
	Document.registerLazyResult = (dependant) => {
		LazyResult = dependant;
	};
	Document.registerProcessor = (dependant) => {
		Processor = dependant;
	};
	module.exports = Document;
	Document.default = Document;
}));
// node_modules/nanoid/non-secure/index.cjs
var require_non_secure = /* @__PURE__ */ __commonJSMin(((exports, module) => {
	var urlAlphabet = "useandom-26T198340PX75pxJACKVERYMINDBUSHWOLF_GQZbfghjklqvwyzrict";
	var customAlphabet = (alphabet, defaultSize = 21) => {
		return (size = defaultSize) => {
			let id = "";
			let i = size | 0;
			while (i-- > 0) id += alphabet[Math.random() * alphabet.length | 0];
			return id;
		};
	};
	var nanoid = (size = 21) => {
		let id = "";
		let i = size | 0;
		while (i-- > 0) id += urlAlphabet[Math.random() * 64 | 0];
		return id;
	};
	module.exports = {
		nanoid,
		customAlphabet
	};
}));
// builtin:esm-external-require-path
var require_builtin_esm_external_require_path = /* @__PURE__ */ __commonJSMin(((exports, module) => {
	module.exports = m$2.default;
}));
// node_modules/source-map-js/lib/base64.js
var require_base64 = /* @__PURE__ */ __commonJSMin(((exports) => {
	var intToCharMap = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/".split("");
	/**
	* Encode an integer in the range of 0 to 63 to a single base 64 digit.
	*/
	exports.encode = function(number) {
		if (0 <= number && number < intToCharMap.length) return intToCharMap[number];
		throw new TypeError("Must be between 0 and 63: " + number);
	};
	/**
	* Decode a single base 64 character code digit to an integer. Returns -1 on
	* failure.
	*/
	exports.decode = function(charCode) {
		var bigA = 65;
		var bigZ = 90;
		var littleA = 97;
		var littleZ = 122;
		var zero = 48;
		var nine = 57;
		var plus = 43;
		var slash = 47;
		var littleOffset = 26;
		var numberOffset = 52;
		if (bigA <= charCode && charCode <= bigZ) return charCode - bigA;
		if (littleA <= charCode && charCode <= littleZ) return charCode - littleA + littleOffset;
		if (zero <= charCode && charCode <= nine) return charCode - zero + numberOffset;
		if (charCode == plus) return 62;
		if (charCode == slash) return 63;
		return -1;
	};
}));
// node_modules/source-map-js/lib/base64-vlq.js
var require_base64_vlq = /* @__PURE__ */ __commonJSMin(((exports) => {
	var base64 = require_base64();
	var VLQ_BASE_SHIFT = 5;
	var VLQ_BASE = 1 << VLQ_BASE_SHIFT;
	var VLQ_BASE_MASK = VLQ_BASE - 1;
	var VLQ_CONTINUATION_BIT = VLQ_BASE;
	/**
	* Converts from a two-complement value to a value where the sign bit is
	* placed in the least significant bit.  For example, as decimals:
	*   1 becomes 2 (10 binary), -1 becomes 3 (11 binary)
	*   2 becomes 4 (100 binary), -2 becomes 5 (101 binary)
	*
	* From 2^30 on, `<< 1` overflows into bit 31, but the low 32 bits are right,
	* and `encode` reads them as unsigned with `>>>=`.
	*/
	function toVLQSigned(aValue) {
		return aValue < 0 ? (-aValue << 1) + 1 : aValue << 1;
	}
	/**
	* Converts to a two-complement value from a value where the sign bit is
	* placed in the least significant bit.  For example, as decimals:
	*   2 (10 binary) becomes 1, 3 (11 binary) becomes -1
	*   4 (100 binary) becomes 2, 5 (101 binary) becomes -2
	*
	* For magnitudes from 2^30 on, aValue has bit 31 set, which makes it negative
	* as a 32-bit integer. `>>>` reads it as unsigned before removing the sign
	* bit.
	*/
	function fromVLQSigned(aValue) {
		var isNegative = (aValue & 1) === 1;
		var shifted = aValue >>> 1;
		return isNegative ? -shifted : shifted;
	}
	/**
	* Returns the base 64 VLQ encoded value.
	*/
	exports.encode = function base64VLQ_encode(aValue) {
		var encoded = "";
		var digit;
		var vlq = toVLQSigned(aValue);
		do {
			digit = vlq & VLQ_BASE_MASK;
			vlq >>>= VLQ_BASE_SHIFT;
			if (vlq > 0) digit |= VLQ_CONTINUATION_BIT;
			encoded += base64.encode(digit);
		} while (vlq > 0);
		return encoded;
	};
	/**
	* Decodes the next base 64 VLQ value from the given string and returns the
	* value and the rest of the string via the out parameter.
	*/
	exports.decode = function base64VLQ_decode(aStr, aIndex, aOutParam) {
		var strLen = aStr.length;
		var result = 0;
		var shift = 0;
		var continuation, digit;
		do {
			if (aIndex >= strLen) throw new Error("Expected more digits in base 64 VLQ value.");
			digit = base64.decode(aStr.charCodeAt(aIndex++));
			if (digit === -1) throw new Error("Invalid base64 digit: " + aStr.charAt(aIndex - 1));
			continuation = !!(digit & VLQ_CONTINUATION_BIT);
			digit &= VLQ_BASE_MASK;
			result = result + (digit << shift);
			shift += VLQ_BASE_SHIFT;
		} while (continuation);
		aOutParam.value = fromVLQSigned(result);
		aOutParam.rest = aIndex;
	};
}));
// node_modules/source-map-js/lib/util.js
var require_util = /* @__PURE__ */ __commonJSMin(((exports) => {
	/**
	* This is a helper function for getting values from parameter/options
	* objects.
	*
	* @param args The object we are extracting values from
	* @param name The name of the property we are getting.
	* @param defaultValue An optional value to return if the property is missing
	* from the object. If this is not specified and the property is missing, an
	* error will be thrown.
	*/
	function getArg(aArgs, aName, aDefaultValue) {
		if (aName in aArgs) return aArgs[aName];
		else if (arguments.length === 3) return aDefaultValue;
		else throw new Error("\"" + aName + "\" is a required argument.");
	}
	exports.getArg = getArg;
	var urlRegexp = /^(?:([\w+\-.]+):)?\/\/(?:(\w+:\w+)@)?([\w.-]*)(?::(\d+))?(.*)$/;
	var dataUrlRegexp = /^data:.+\,.+$/;
	function urlParse(aUrl) {
		var match = aUrl.match(urlRegexp);
		if (!match) return null;
		return {
			scheme: match[1],
			auth: match[2],
			host: match[3],
			port: match[4],
			path: match[5]
		};
	}
	exports.urlParse = urlParse;
	function urlGenerate(aParsedUrl) {
		var url = "";
		if (aParsedUrl.scheme) url += aParsedUrl.scheme + ":";
		url += "//";
		if (aParsedUrl.auth) url += aParsedUrl.auth + "@";
		if (aParsedUrl.host) url += aParsedUrl.host;
		if (aParsedUrl.port) url += ":" + aParsedUrl.port;
		if (aParsedUrl.path) url += aParsedUrl.path;
		return url;
	}
	exports.urlGenerate = urlGenerate;
	var MAX_CACHED_INPUTS = 32;
	/**
	* Takes some function `f(input) -> result` and returns a memoized version of
	* `f`.
	*
	* We keep at most `MAX_CACHED_INPUTS` memoized results of `f` alive. The
	* memoization is a dumb-simple, linear least-recently-used cache.
	*/
	function lruMemoize(f) {
		var cache = [];
		return function(input) {
			for (var i = 0; i < cache.length; i++) if (cache[i].input === input) {
				var temp = cache[0];
				cache[0] = cache[i];
				cache[i] = temp;
				return cache[0].result;
			}
			var result = f(input);
			cache.unshift({
				input,
				result
			});
			if (cache.length > MAX_CACHED_INPUTS) cache.pop();
			return result;
		};
	}
	/**
	* Normalizes a path, or the path portion of a URL:
	*
	* - Replaces consecutive slashes with one slash.
	* - Removes unnecessary '.' parts.
	* - Removes unnecessary '<dir>/..' parts.
	*
	* Based on code in the Node.js 'path' core module.
	*
	* @param aPath The path or url to normalize.
	*/
	var normalize = lruMemoize(function normalize(aPath) {
		var path = aPath;
		var url = urlParse(aPath);
		if (url) {
			if (!url.path) return aPath;
			path = url.path;
		}
		var isAbsolute = exports.isAbsolute(path);
		var parts = [];
		var start = 0;
		var i = 0;
		while (true) {
			start = i;
			i = path.indexOf("/", start);
			if (i === -1) {
				parts.push(path.slice(start));
				break;
			} else {
				parts.push(path.slice(start, i));
				while (i < path.length && path[i] === "/") i++;
			}
		}
		for (var part, up = 0, i = parts.length - 1; i >= 0; i--) {
			part = parts[i];
			if (part === ".") parts.splice(i, 1);
			else if (part === "..") up++;
			else if (up > 0) {
				if (part === "") {
					parts.splice(i + 1, up);
					up = 0;
				} else {
					parts.splice(i, 2);
					up--;
				}
			}
		}
		path = parts.join("/");
		if (path === "") path = isAbsolute ? "/" : ".";
		if (url) {
			url.path = path;
			return urlGenerate(url);
		}
		return path;
	});
	exports.normalize = normalize;
	/**
	* Joins two paths/URLs.
	*
	* @param aRoot The root path or URL.
	* @param aPath The path or URL to be joined with the root.
	*
	* - If aPath is a URL or a data URI, aPath is returned, unless aPath is a
	*   scheme-relative URL: Then the scheme of aRoot, if any, is prepended
	*   first.
	* - Otherwise aPath is a path. If aRoot is a URL, then its path portion
	*   is updated with the result and aRoot is returned. Otherwise the result
	*   is returned.
	*   - If aPath is absolute, the result is aPath.
	*   - Otherwise the two paths are joined with a slash.
	* - Joining for example 'http://' and 'www.example.com' is also supported.
	*/
	function join(aRoot, aPath) {
		if (aRoot === "") aRoot = ".";
		if (aPath === "") aPath = ".";
		var aPathUrl = urlParse(aPath);
		var aRootUrl = urlParse(aRoot);
		if (aRootUrl) aRoot = aRootUrl.path || "/";
		if (aPathUrl && !aPathUrl.scheme) {
			if (aRootUrl) aPathUrl.scheme = aRootUrl.scheme;
			return urlGenerate(aPathUrl);
		}
		if (aPathUrl || aPath.match(dataUrlRegexp)) return aPath;
		if (aRootUrl && !aRootUrl.host && !aRootUrl.path) {
			aRootUrl.host = aPath;
			return urlGenerate(aRootUrl);
		}
		var joined = aPath.charAt(0) === "/" ? aPath : normalize(aRoot.replace(/\/+$/, "") + "/" + aPath);
		if (aRootUrl) {
			aRootUrl.path = joined;
			return urlGenerate(aRootUrl);
		}
		return joined;
	}
	exports.join = join;
	exports.isAbsolute = function(aPath) {
		return aPath.charAt(0) === "/" || urlRegexp.test(aPath);
	};
	/**
	* Make a path relative to a URL or another path.
	*
	* @param aRoot The root path or URL.
	* @param aPath The path or URL to be made relative to aRoot.
	*/
	function relative(aRoot, aPath) {
		if (aRoot === "") aRoot = ".";
		aRoot = aRoot.replace(/\/$/, "");
		var level = 0;
		while (aPath.indexOf(aRoot + "/") !== 0) {
			var index = aRoot.lastIndexOf("/");
			if (index < 0) return aPath;
			aRoot = aRoot.slice(0, index);
			if (aRoot.match(/^([^\/]+:\/)?\/*$/)) return aPath;
			++level;
		}
		return Array(level + 1).join("../") + aPath.substr(aRoot.length + 1);
	}
	exports.relative = relative;
	var supportsNullProto = (function() {
		return !("__proto__" in Object.create(null));
	})();
	function identity(s) {
		return s;
	}
	/**
	* Because behavior goes wacky when you set `__proto__` on objects, we
	* have to prefix all the strings in our set with an arbitrary character.
	*
	* See https://github.com/mozilla/source-map/pull/31 and
	* https://github.com/mozilla/source-map/issues/30
	*
	* @param String aStr
	*/
	function toSetString(aStr) {
		if (isProtoString(aStr)) return "$" + aStr;
		return aStr;
	}
	exports.toSetString = supportsNullProto ? identity : toSetString;
	function fromSetString(aStr) {
		if (isProtoString(aStr)) return aStr.slice(1);
		return aStr;
	}
	exports.fromSetString = supportsNullProto ? identity : fromSetString;
	function isProtoString(s) {
		if (!s) return false;
		var length = s.length;
		if (length < 9) return false;
		if (s.charCodeAt(length - 1) !== 95 || s.charCodeAt(length - 2) !== 95 || s.charCodeAt(length - 3) !== 111 || s.charCodeAt(length - 4) !== 116 || s.charCodeAt(length - 5) !== 111 || s.charCodeAt(length - 6) !== 114 || s.charCodeAt(length - 7) !== 112 || s.charCodeAt(length - 8) !== 95 || s.charCodeAt(length - 9) !== 95) return false;
		for (var i = length - 10; i >= 0; i--) if (s.charCodeAt(i) !== 36) return false;
		return true;
	}
	/**
	* Comparator between two mappings where the original positions are compared.
	*
	* Optionally pass in `true` as `onlyCompareGenerated` to consider two
	* mappings with the same original source/line/column, but different generated
	* line and column the same. Useful when searching for a mapping with a
	* stubbed out mapping.
	*/
	function compareByOriginalPositions(mappingA, mappingB, onlyCompareOriginal) {
		var cmp = strcmp(mappingA.source, mappingB.source);
		if (cmp !== 0) return cmp;
		cmp = mappingA.originalLine - mappingB.originalLine;
		if (cmp !== 0) return cmp;
		cmp = mappingA.originalColumn - mappingB.originalColumn;
		if (cmp !== 0 || onlyCompareOriginal) return cmp;
		cmp = mappingA.generatedColumn - mappingB.generatedColumn;
		if (cmp !== 0) return cmp;
		cmp = mappingA.generatedLine - mappingB.generatedLine;
		if (cmp !== 0) return cmp;
		return strcmp(mappingA.name, mappingB.name);
	}
	exports.compareByOriginalPositions = compareByOriginalPositions;
	function compareByOriginalPositionsNoSource(mappingA, mappingB, onlyCompareOriginal) {
		var cmp = mappingA.originalLine - mappingB.originalLine;
		if (cmp !== 0) return cmp;
		cmp = mappingA.originalColumn - mappingB.originalColumn;
		if (cmp !== 0 || onlyCompareOriginal) return cmp;
		cmp = mappingA.generatedColumn - mappingB.generatedColumn;
		if (cmp !== 0) return cmp;
		cmp = mappingA.generatedLine - mappingB.generatedLine;
		if (cmp !== 0) return cmp;
		return strcmp(mappingA.name, mappingB.name);
	}
	exports.compareByOriginalPositionsNoSource = compareByOriginalPositionsNoSource;
	/**
	* Comparator between two mappings with deflated source and name indices where
	* the generated positions are compared.
	*
	* Optionally pass in `true` as `onlyCompareGenerated` to consider two
	* mappings with the same generated line and column, but different
	* source/name/original line and column the same. Useful when searching for a
	* mapping with a stubbed out mapping.
	*/
	function compareByGeneratedPositionsDeflated(mappingA, mappingB, onlyCompareGenerated) {
		var cmp = mappingA.generatedLine - mappingB.generatedLine;
		if (cmp !== 0) return cmp;
		cmp = mappingA.generatedColumn - mappingB.generatedColumn;
		if (cmp !== 0 || onlyCompareGenerated) return cmp;
		cmp = strcmp(mappingA.source, mappingB.source);
		if (cmp !== 0) return cmp;
		cmp = mappingA.originalLine - mappingB.originalLine;
		if (cmp !== 0) return cmp;
		cmp = mappingA.originalColumn - mappingB.originalColumn;
		if (cmp !== 0) return cmp;
		return strcmp(mappingA.name, mappingB.name);
	}
	exports.compareByGeneratedPositionsDeflated = compareByGeneratedPositionsDeflated;
	function compareByGeneratedPositionsDeflatedNoLine(mappingA, mappingB, onlyCompareGenerated) {
		var cmp = mappingA.generatedColumn - mappingB.generatedColumn;
		if (cmp !== 0 || onlyCompareGenerated) return cmp;
		cmp = strcmp(mappingA.source, mappingB.source);
		if (cmp !== 0) return cmp;
		cmp = mappingA.originalLine - mappingB.originalLine;
		if (cmp !== 0) return cmp;
		cmp = mappingA.originalColumn - mappingB.originalColumn;
		if (cmp !== 0) return cmp;
		return strcmp(mappingA.name, mappingB.name);
	}
	exports.compareByGeneratedPositionsDeflatedNoLine = compareByGeneratedPositionsDeflatedNoLine;
	function strcmp(aStr1, aStr2) {
		if (aStr1 === aStr2) return 0;
		if (aStr1 === null) return 1;
		if (aStr2 === null) return -1;
		if (aStr1 > aStr2) return 1;
		return -1;
	}
	/**
	* Comparator between two mappings with inflated source and name strings where
	* the generated positions are compared.
	*/
	function compareByGeneratedPositionsInflated(mappingA, mappingB) {
		var cmp = mappingA.generatedLine - mappingB.generatedLine;
		if (cmp !== 0) return cmp;
		cmp = mappingA.generatedColumn - mappingB.generatedColumn;
		if (cmp !== 0) return cmp;
		cmp = strcmp(mappingA.source, mappingB.source);
		if (cmp !== 0) return cmp;
		cmp = mappingA.originalLine - mappingB.originalLine;
		if (cmp !== 0) return cmp;
		cmp = mappingA.originalColumn - mappingB.originalColumn;
		if (cmp !== 0) return cmp;
		return strcmp(mappingA.name, mappingB.name);
	}
	exports.compareByGeneratedPositionsInflated = compareByGeneratedPositionsInflated;
	/**
	* Strip any JSON XSSI avoidance prefix from the string (as documented
	* in the source maps specification), and then parse the string as
	* JSON.
	*/
	function parseSourceMapInput(str) {
		return JSON.parse(str.replace(/^\)]}'[^\n]*\n/, ""));
	}
	exports.parseSourceMapInput = parseSourceMapInput;
	/**
	* Compute the URL of a source given the the source root, the source's
	* URL, and the source map's URL.
	*/
	function computeSourceURL(sourceRoot, sourceURL, sourceMapURL) {
		sourceURL = sourceURL || "";
		if (sourceRoot) {
			if (sourceRoot[sourceRoot.length - 1] !== "/" && sourceURL[0] !== "/") sourceRoot += "/";
			sourceURL = sourceRoot + sourceURL;
		}
		if (sourceMapURL) {
			var parsed = urlParse(sourceMapURL);
			if (!parsed) throw new Error("sourceMapURL could not be parsed");
			if (parsed.path) {
				var index = parsed.path.lastIndexOf("/");
				if (index >= 0) parsed.path = parsed.path.substring(0, index + 1);
			}
			sourceURL = join(urlGenerate(parsed), sourceURL);
		}
		return normalize(sourceURL);
	}
	exports.computeSourceURL = computeSourceURL;
}));
// node_modules/source-map-js/lib/array-set.js
var require_array_set = /* @__PURE__ */ __commonJSMin(((exports) => {
	var util = require_util();
	var has = Object.prototype.hasOwnProperty;
	var hasNativeMap = typeof Map !== "undefined";
	/**
	* A data structure which is a combination of an array and a set. Adding a new
	* member is O(1), testing for membership is O(1), and finding the index of an
	* element is O(1). Removing elements from the set is not supported. Only
	* strings are supported for membership.
	*/
	function ArraySet() {
		this._array = [];
		this._set = hasNativeMap ? /* @__PURE__ */ new Map() : Object.create(null);
	}
	/**
	* Static method for creating ArraySet instances from an existing array.
	*/
	ArraySet.fromArray = function ArraySet_fromArray(aArray, aAllowDuplicates) {
		var set = new ArraySet();
		for (var i = 0, len = aArray.length; i < len; i++) set.add(aArray[i], aAllowDuplicates);
		return set;
	};
	/**
	* Return how many unique items are in this ArraySet. If duplicates have been
	* added, than those do not count towards the size.
	*
	* @returns Number
	*/
	ArraySet.prototype.size = function ArraySet_size() {
		return hasNativeMap ? this._set.size : Object.getOwnPropertyNames(this._set).length;
	};
	/**
	* Add the given string to this set.
	*
	* @param String aStr
	*/
	ArraySet.prototype.add = function ArraySet_add(aStr, aAllowDuplicates) {
		var sStr = hasNativeMap ? aStr : util.toSetString(aStr);
		var isDuplicate = hasNativeMap ? this.has(aStr) : has.call(this._set, sStr);
		var idx = this._array.length;
		if (!isDuplicate || aAllowDuplicates) this._array.push(aStr);
		if (!isDuplicate) {
			if (hasNativeMap) this._set.set(aStr, idx);
			else this._set[sStr] = idx;
		}
	};
	/**
	* Is the given string a member of this set?
	*
	* @param String aStr
	*/
	ArraySet.prototype.has = function ArraySet_has(aStr) {
		if (hasNativeMap) return this._set.has(aStr);
		else {
			var sStr = util.toSetString(aStr);
			return has.call(this._set, sStr);
		}
	};
	/**
	* What is the index of the given string in the array?
	*
	* @param String aStr
	*/
	ArraySet.prototype.indexOf = function ArraySet_indexOf(aStr) {
		if (hasNativeMap) {
			var idx = this._set.get(aStr);
			if (idx >= 0) return idx;
		} else {
			var sStr = util.toSetString(aStr);
			if (has.call(this._set, sStr)) return this._set[sStr];
		}
		throw new Error("\"" + aStr + "\" is not in the set.");
	};
	/**
	* What is the element at the given index?
	*
	* @param Number aIdx
	*/
	ArraySet.prototype.at = function ArraySet_at(aIdx) {
		if (aIdx >= 0 && aIdx < this._array.length) return this._array[aIdx];
		throw new Error("No element indexed by " + aIdx);
	};
	/**
	* Returns the array representation of this set (which has the proper indices
	* indicated by indexOf). Note that this is a copy of the internal array used
	* for storing the members so that no one can mess with internal state.
	*/
	ArraySet.prototype.toArray = function ArraySet_toArray() {
		return this._array.slice();
	};
	exports.ArraySet = ArraySet;
}));
// node_modules/source-map-js/lib/mapping-list.js
var require_mapping_list = /* @__PURE__ */ __commonJSMin(((exports) => {
	var util = require_util();
	/**
	* Determine whether mappingB is after mappingA with respect to generated
	* position.
	*/
	function generatedPositionAfter(mappingA, mappingB) {
		var lineA = mappingA.generatedLine;
		var lineB = mappingB.generatedLine;
		var columnA = mappingA.generatedColumn;
		var columnB = mappingB.generatedColumn;
		return lineB > lineA || lineB == lineA && columnB >= columnA || util.compareByGeneratedPositionsInflated(mappingA, mappingB) <= 0;
	}
	/**
	* A data structure to provide a sorted view of accumulated mappings in a
	* performance conscious manner. It trades a neglibable overhead in general
	* case for a large speedup in case of mappings being added in order.
	*/
	function MappingList() {
		this._array = [];
		this._sorted = true;
		this._last = {
			generatedLine: -1,
			generatedColumn: 0
		};
	}
	/**
	* Iterate through internal items. This method takes the same arguments that
	* `Array.prototype.forEach` takes.
	*
	* NOTE: The order of the mappings is NOT guaranteed.
	*/
	MappingList.prototype.unsortedForEach = function MappingList_forEach(aCallback, aThisArg) {
		this._array.forEach(aCallback, aThisArg);
	};
	/**
	* Add the given source mapping.
	*
	* @param Object aMapping
	*/
	MappingList.prototype.add = function MappingList_add(aMapping) {
		if (generatedPositionAfter(this._last, aMapping)) {
			this._last = aMapping;
			this._array.push(aMapping);
		} else {
			this._sorted = false;
			this._array.push(aMapping);
		}
	};
	/**
	* Returns the flat, sorted array of mappings. The mappings are sorted by
	* generated position.
	*
	* WARNING: This method returns internal data without copying, for
	* performance. The return value must NOT be mutated, and should be treated as
	* an immutable borrow. If you want to take ownership, you must make your own
	* copy.
	*/
	MappingList.prototype.toArray = function MappingList_toArray() {
		if (!this._sorted) {
			this._array.sort(util.compareByGeneratedPositionsInflated);
			this._sorted = true;
		}
		return this._array;
	};
	exports.MappingList = MappingList;
}));
// node_modules/source-map-js/lib/source-map-generator.js
var require_source_map_generator = /* @__PURE__ */ __commonJSMin(((exports) => {
	var base64VLQ = require_base64_vlq();
	var util = require_util();
	var ArraySet = require_array_set().ArraySet;
	var MappingList = require_mapping_list().MappingList;
	/**
	* An instance of the SourceMapGenerator represents a source map which is
	* being built incrementally. You may pass an object with the following
	* properties:
	*
	*   - file: The filename of the generated source.
	*   - sourceRoot: A root for all relative URLs in this source map.
	*/
	function SourceMapGenerator(aArgs) {
		if (!aArgs) aArgs = {};
		this._file = util.getArg(aArgs, "file", null);
		this._sourceRoot = util.getArg(aArgs, "sourceRoot", null);
		this._skipValidation = util.getArg(aArgs, "skipValidation", false);
		this._ignoreInvalidMapping = util.getArg(aArgs, "ignoreInvalidMapping", false);
		this._sources = new ArraySet();
		this._names = new ArraySet();
		this._mappings = new MappingList();
		this._sourcesContents = null;
		this._ignoredSources = null;
		this._fromSourceMapContents = null;
	}
	SourceMapGenerator.prototype._version = 3;
	/**
	* Creates a new SourceMapGenerator based on a SourceMapConsumer
	*
	* @param aSourceMapConsumer The SourceMap.
	*/
	SourceMapGenerator.fromSourceMap = function SourceMapGenerator_fromSourceMap(aSourceMapConsumer, generatorOps) {
		var sourceRoot = aSourceMapConsumer.sourceRoot;
		var generator = new SourceMapGenerator(Object.assign(generatorOps || {}, {
			file: aSourceMapConsumer.file,
			sourceRoot
		}));
		aSourceMapConsumer.eachMapping(function(mapping) {
			var newMapping = { generated: {
				line: mapping.generatedLine,
				column: mapping.generatedColumn
			} };
			if (mapping.source != null) {
				newMapping.source = mapping.source;
				if (sourceRoot != null) newMapping.source = util.relative(sourceRoot, newMapping.source);
				newMapping.original = {
					line: mapping.originalLine,
					column: mapping.originalColumn
				};
				if (mapping.name != null) newMapping.name = mapping.name;
			}
			generator.addMapping(newMapping);
		});
		var isIgnored = [];
		(aSourceMapConsumer.ignoreList || []).forEach(function(index) {
			isIgnored[index] = true;
		});
		var contents = Object.create(null);
		aSourceMapConsumer.sources.forEach(function(sourceFile, index) {
			var sourceRelative = sourceFile;
			if (sourceRoot != null) sourceRelative = util.relative(sourceRoot, sourceFile);
			if (!generator._sources.has(sourceRelative)) generator._sources.add(sourceRelative);
			var content = aSourceMapConsumer.sourceContentFor(sourceFile, true);
			if (content != null) generator.setSourceContent(sourceFile, content);
			if (isIgnored[index]) generator._setIgnored(sourceRelative);
			if (sourceRoot != null) {
				var key = util.toSetString(sourceRelative);
				if (content != null || !Object.prototype.hasOwnProperty.call(contents, key)) contents[key] = content == null ? null : content;
			}
		});
		if (sourceRoot != null) generator._fromSourceMapContents = contents;
		return generator;
	};
	/**
	* Add a single mapping from original source line and column to the generated
	* source's line and column for this source map being created. The mapping
	* object should have the following properties:
	*
	*   - generated: An object with the generated line and column positions.
	*   - original: An object with the original line and column positions.
	*   - source: The original source file (relative to the sourceRoot).
	*   - name: An optional original token name for this mapping.
	*/
	SourceMapGenerator.prototype.addMapping = function SourceMapGenerator_addMapping(aArgs) {
		var generated = util.getArg(aArgs, "generated");
		var original = util.getArg(aArgs, "original", null);
		var source = util.getArg(aArgs, "source", null);
		var name = util.getArg(aArgs, "name", null);
		if (!this._skipValidation) {
			if (this._validateMapping(generated, original, source, name) === false) return;
		}
		if (source != null) {
			source = String(source);
			if (!this._sources.has(source)) this._sources.add(source);
		}
		if (name != null) {
			name = String(name);
			if (!this._names.has(name)) this._names.add(name);
		}
		this._mappings.add({
			generatedLine: generated.line,
			generatedColumn: generated.column,
			originalLine: original != null && original.line,
			originalColumn: original != null && original.column,
			source,
			name
		});
	};
	/**
	* Set the source content for a source file.
	*/
	SourceMapGenerator.prototype.setSourceContent = function SourceMapGenerator_setSourceContent(aSourceFile, aSourceContent) {
		this._fromSourceMapContents = null;
		var source = aSourceFile;
		if (this._sourceRoot != null) source = util.relative(this._sourceRoot, source);
		if (aSourceContent != null) {
			if (!this._sourcesContents) this._sourcesContents = Object.create(null);
			this._sourcesContents[util.toSetString(source)] = aSourceContent;
		} else if (this._sourcesContents) {
			delete this._sourcesContents[util.toSetString(source)];
			if (Object.keys(this._sourcesContents).length === 0) this._sourcesContents = null;
		}
	};
	/**
	* Mark a source as third-party code, for the `ignoreList` field. aSource is
	* the name as the generator stores it in `sources`, already relative to the
	* sourceRoot. Applying the sourceRoot again could turn it into another
	* source's name.
	*/
	SourceMapGenerator.prototype._setIgnored = function SourceMapGenerator_setIgnored(aSource) {
		if (!this._ignoredSources) this._ignoredSources = Object.create(null);
		this._ignoredSources[util.toSetString(aSource)] = true;
	};
	/**
	* Applies the mappings of a sub-source-map for a specific source file to the
	* source map being generated. Each mapping to the supplied source file is
	* rewritten using the supplied source map. Note: The resolution for the
	* resulting mappings is the minimium of this map and the supplied map.
	*
	* @param aSourceMapConsumer The source map to be applied.
	* @param aSourceFile Optional. The filename of the source file.
	*        If omitted, SourceMapConsumer's file property will be used.
	* @param aSourceMapPath Optional. The dirname of the path to the source map
	*        to be applied. If relative, it is relative to the SourceMapConsumer.
	*        This parameter is needed when the two source maps aren't in the same
	*        directory, and the source map to be applied contains relative source
	*        paths. If so, those relative source paths need to be rewritten
	*        relative to the SourceMapGenerator.
	*/
	SourceMapGenerator.prototype.applySourceMap = function SourceMapGenerator_applySourceMap(aSourceMapConsumer, aSourceFile, aSourceMapPath) {
		this._fromSourceMapContents = null;
		var sourceFile = aSourceFile;
		if (aSourceFile == null) {
			if (aSourceMapConsumer.file == null) throw new Error("SourceMapGenerator.prototype.applySourceMap requires either an explicit source file, or the source map's \"file\" property. Both were omitted.");
			sourceFile = aSourceMapConsumer.file;
		}
		var sourceRoot = this._sourceRoot;
		if (sourceRoot != null) sourceFile = util.relative(sourceRoot, sourceFile);
		var newSources = new ArraySet();
		var newNames = new ArraySet();
		this._mappings.unsortedForEach(function(mapping) {
			if (mapping.source === sourceFile && mapping.originalLine != null) {
				var original = aSourceMapConsumer.originalPositionFor({
					line: mapping.originalLine,
					column: mapping.originalColumn
				});
				if (original.source != null) {
					mapping.source = original.source;
					if (aSourceMapPath != null) mapping.source = util.join(aSourceMapPath, mapping.source);
					if (sourceRoot != null) mapping.source = util.relative(sourceRoot, mapping.source);
					mapping.originalLine = original.line;
					mapping.originalColumn = original.column;
					if (original.name != null) mapping.name = original.name;
				}
			}
			var source = mapping.source;
			if (source != null && !newSources.has(source)) newSources.add(source);
			var name = mapping.name;
			if (name != null && !newNames.has(name)) newNames.add(name);
		}, this);
		this._sources = newSources;
		this._names = newNames;
		aSourceMapConsumer.sources.forEach(function(sourceFile) {
			var content = aSourceMapConsumer.sourceContentFor(sourceFile, true);
			if (content != null) {
				if (aSourceMapPath != null) sourceFile = util.join(aSourceMapPath, sourceFile);
				if (sourceRoot != null) sourceFile = util.relative(sourceRoot, sourceFile);
				this.setSourceContent(sourceFile, content);
			}
		}, this);
	};
	/**
	* A mapping can have one of the three levels of data:
	*
	*   1. Just the generated position.
	*   2. The Generated position, original position, and original source.
	*   3. Generated and original position, original source, as well as a name
	*      token.
	*
	* To maintain consistency, we validate that any new mapping being added falls
	* in to one of these categories.
	*/
	SourceMapGenerator.prototype._validateMapping = function SourceMapGenerator_validateMapping(aGenerated, aOriginal, aSource, aName) {
		if (aOriginal && typeof aOriginal.line !== "number" && typeof aOriginal.column !== "number") {
			var message = "original.line and original.column are not numbers -- you probably meant to omit the original mapping entirely and only map the generated position. If so, pass null for the original mapping instead of an object with empty or null values.";
			if (this._ignoreInvalidMapping) {
				if (typeof console !== "undefined" && console.warn) console.warn(message);
				return false;
			} else throw new Error(message);
		}
		if (aGenerated && "line" in aGenerated && "column" in aGenerated && aGenerated.line > 0 && aGenerated.column >= 0 && !aOriginal && !aSource && !aName) return;
		else if (aGenerated && "line" in aGenerated && "column" in aGenerated && aOriginal && "line" in aOriginal && "column" in aOriginal && aGenerated.line > 0 && aGenerated.column >= 0 && aOriginal.line > 0 && aOriginal.column >= 0 && aSource) return;
		else {
			var message = "Invalid mapping: " + JSON.stringify({
				generated: aGenerated,
				source: aSource,
				original: aOriginal,
				name: aName
			});
			if (this._ignoreInvalidMapping) {
				if (typeof console !== "undefined" && console.warn) console.warn(message);
				return false;
			} else throw new Error(message);
		}
	};
	/**
	* Serialize the accumulated mappings in to the stream of base 64 VLQs
	* specified by the source map format.
	*/
	SourceMapGenerator.prototype._serializeMappings = function SourceMapGenerator_serializeMappings() {
		var previousGeneratedColumn = 0;
		var previousGeneratedLine = 1;
		var previousOriginalColumn = 0;
		var previousOriginalLine = 0;
		var previousName = 0;
		var previousSource = 0;
		var result = "";
		var next;
		var mapping;
		var nameIdx;
		var sourceIdx;
		var mappings = this._mappings.toArray();
		for (var i = 0, len = mappings.length; i < len; i++) {
			mapping = mappings[i];
			next = "";
			if (mapping.generatedLine !== previousGeneratedLine) {
				previousGeneratedColumn = 0;
				var lineDelta = mapping.generatedLine - previousGeneratedLine;
				next += lineDelta === 1 ? ";" : ";".repeat(lineDelta);
				previousGeneratedLine = mapping.generatedLine;
			} else if (i > 0) {
				if (!util.compareByGeneratedPositionsInflated(mapping, mappings[i - 1])) continue;
				next += ",";
			}
			next += base64VLQ.encode(mapping.generatedColumn - previousGeneratedColumn);
			previousGeneratedColumn = mapping.generatedColumn;
			if (mapping.source != null) {
				sourceIdx = this._sources.indexOf(mapping.source);
				next += base64VLQ.encode(sourceIdx - previousSource);
				previousSource = sourceIdx;
				next += base64VLQ.encode(mapping.originalLine - 1 - previousOriginalLine);
				previousOriginalLine = mapping.originalLine - 1;
				next += base64VLQ.encode(mapping.originalColumn - previousOriginalColumn);
				previousOriginalColumn = mapping.originalColumn;
				if (mapping.name != null) {
					nameIdx = this._names.indexOf(mapping.name);
					next += base64VLQ.encode(nameIdx - previousName);
					previousName = nameIdx;
				}
			}
			result += next;
		}
		return result;
	};
	SourceMapGenerator.prototype._generateSourcesContent = function SourceMapGenerator_generateSourcesContent(aSources, aSourceRoot) {
		return aSources.map(function(source) {
			if (!this._sourcesContents) return null;
			var exact = this._fromSourceMapContents;
			if (exact) {
				var exactKey = util.toSetString(source);
				if (Object.prototype.hasOwnProperty.call(exact, exactKey)) return exact[exactKey];
			}
			if (aSourceRoot != null) source = util.relative(aSourceRoot, source);
			var key = util.toSetString(source);
			return Object.prototype.hasOwnProperty.call(this._sourcesContents, key) ? this._sourcesContents[key] : null;
		}, this);
	};
	/**
	* The indices of the ignored sources in aSources, the generator's `sources`,
	* for the `ignoreList` field.
	*/
	SourceMapGenerator.prototype._generateIgnoreList = function SourceMapGenerator_generateIgnoreList(aSources) {
		var ignoreList = [];
		if (!this._ignoredSources) return ignoreList;
		for (var i = 0; i < aSources.length; i++) if (util.toSetString(aSources[i]) in this._ignoredSources) ignoreList.push(i);
		return ignoreList;
	};
	/**
	* Externalize the source map.
	*/
	SourceMapGenerator.prototype.toJSON = function SourceMapGenerator_toJSON() {
		var map = {
			version: this._version,
			sources: this._sources.toArray(),
			names: this._names.toArray(),
			mappings: this._serializeMappings()
		};
		if (this._file != null) map.file = this._file;
		if (this._sourceRoot != null) map.sourceRoot = this._sourceRoot;
		if (this._sourcesContents) map.sourcesContent = this._generateSourcesContent(map.sources, map.sourceRoot);
		if (this._ignoredSources) {
			var ignoreList = this._generateIgnoreList(map.sources);
			if (ignoreList.length > 0) map.ignoreList = ignoreList;
		}
		return map;
	};
	/**
	* Render the source map being generated to a string.
	*/
	SourceMapGenerator.prototype.toString = function SourceMapGenerator_toString() {
		return JSON.stringify(this.toJSON());
	};
	exports.SourceMapGenerator = SourceMapGenerator;
}));
// node_modules/source-map-js/lib/binary-search.js
var require_binary_search = /* @__PURE__ */ __commonJSMin(((exports) => {
	exports.GREATEST_LOWER_BOUND = 1;
	exports.LEAST_UPPER_BOUND = 2;
	/**
	* Recursive implementation of binary search.
	*
	* @param aLow Indices here and lower do not contain the needle.
	* @param aHigh Indices here and higher do not contain the needle.
	* @param aNeedle The element being searched for.
	* @param aHaystack The non-empty array being searched.
	* @param aCompare Function which takes two elements and returns -1, 0, or 1.
	* @param aBias Either 'binarySearch.GREATEST_LOWER_BOUND' or
	*     'binarySearch.LEAST_UPPER_BOUND'. Specifies whether to return the
	*     closest element that is smaller than or greater than the one we are
	*     searching for, respectively, if the exact element cannot be found.
	*/
	function recursiveSearch(aLow, aHigh, aNeedle, aHaystack, aCompare, aBias) {
		var mid = Math.floor((aHigh - aLow) / 2) + aLow;
		var cmp = aCompare(aNeedle, aHaystack[mid], true);
		if (cmp === 0) return mid;
		else if (cmp > 0) {
			if (aHigh - mid > 1) return recursiveSearch(mid, aHigh, aNeedle, aHaystack, aCompare, aBias);
			if (aBias == exports.LEAST_UPPER_BOUND) return aHigh < aHaystack.length ? aHigh : -1;
			else return mid;
		} else {
			if (mid - aLow > 1) return recursiveSearch(aLow, mid, aNeedle, aHaystack, aCompare, aBias);
			if (aBias == exports.LEAST_UPPER_BOUND) return mid;
			else return aLow < 0 ? -1 : aLow;
		}
	}
	/**
	* This is an implementation of binary search which will always try and return
	* the index of the closest element if there is no exact hit. This is because
	* mappings between original and generated line/col pairs are single points,
	* and there is an implicit region between each of them, so a miss just means
	* that you aren't on the very start of a region.
	*
	* @param aNeedle The element you are looking for.
	* @param aHaystack The array that is being searched.
	* @param aCompare A function which takes the needle and an element in the
	*     array and returns -1, 0, or 1 depending on whether the needle is less
	*     than, equal to, or greater than the element, respectively.
	* @param aBias Either 'binarySearch.GREATEST_LOWER_BOUND' or
	*     'binarySearch.LEAST_UPPER_BOUND'. Specifies whether to return the
	*     closest element that is smaller than or greater than the one we are
	*     searching for, respectively, if the exact element cannot be found.
	*     Defaults to 'binarySearch.GREATEST_LOWER_BOUND'.
	*/
	exports.search = function search(aNeedle, aHaystack, aCompare, aBias) {
		if (aHaystack.length === 0) return -1;
		var index = recursiveSearch(-1, aHaystack.length, aNeedle, aHaystack, aCompare, aBias || exports.GREATEST_LOWER_BOUND);
		if (index < 0) return -1;
		while (index - 1 >= 0) {
			if (aCompare(aHaystack[index], aHaystack[index - 1], true) !== 0) break;
			--index;
		}
		return index;
	};
}));
// node_modules/source-map-js/lib/quick-sort.js
var require_quick_sort = /* @__PURE__ */ __commonJSMin(((exports) => {
	/**
	* Swap the elements indexed by `x` and `y` in the array `ary`.
	*
	* @param {Array} ary
	*        The array.
	* @param {Number} x
	*        The index of the first item.
	* @param {Number} y
	*        The index of the second item.
	*/
	function swap(ary, x, y) {
		var temp = ary[x];
		ary[x] = ary[y];
		ary[y] = temp;
	}
	/**
	* Returns a random integer within the range `low .. high` inclusive.
	*
	* @param {Number} low
	*        The lower bound on the range.
	* @param {Number} high
	*        The upper bound on the range.
	*/
	function randomIntInRange(low, high) {
		return Math.round(low + Math.random() * (high - low));
	}
	/**
	* The Quick Sort algorithm.
	*
	* @param {Array} ary
	*        An array to sort.
	* @param {function} comparator
	*        Function to use to compare two items.
	* @param {Number} p
	*        Start index of the array
	* @param {Number} r
	*        End index of the array
	*/
	function doQuickSort0(ary, comparator, p, r) {
		if (p < r) {
			var pivotIndex = randomIntInRange(p, r);
			var i = p - 1;
			swap(ary, pivotIndex, r);
			var pivot = ary[r];
			for (var j = p; j < r; j++) if (comparator(ary[j], pivot, false) <= 0) {
				i += 1;
				swap(ary, i, j);
			}
			swap(ary, i + 1, j);
			var q = i + 1;
			doQuickSort0(ary, comparator, p, q - 1);
			doQuickSort0(ary, comparator, q + 1, r);
		}
	}
	function doQuickSort1(ary, comparator, p, r) {
		if (p < r) {
			var pivotIndex = randomIntInRange(p, r);
			var i = p - 1;
			swap(ary, pivotIndex, r);
			var pivot = ary[r];
			for (var j = p; j < r; j++) if (comparator(ary[j], pivot, false) <= 0) {
				i += 1;
				swap(ary, i, j);
			}
			swap(ary, i + 1, j);
			var q = i + 1;
			doQuickSort1(ary, comparator, p, q - 1);
			doQuickSort1(ary, comparator, q + 1, r);
		}
	}
	function doQuickSort2(ary, comparator, p, r) {
		if (p < r) {
			var pivotIndex = randomIntInRange(p, r);
			var i = p - 1;
			swap(ary, pivotIndex, r);
			var pivot = ary[r];
			for (var j = p; j < r; j++) if (comparator(ary[j], pivot, false) <= 0) {
				i += 1;
				swap(ary, i, j);
			}
			swap(ary, i + 1, j);
			var q = i + 1;
			doQuickSort2(ary, comparator, p, q - 1);
			doQuickSort2(ary, comparator, q + 1, r);
		}
	}
	function doQuickSort3(ary, comparator, p, r) {
		if (p < r) {
			var pivotIndex = randomIntInRange(p, r);
			var i = p - 1;
			swap(ary, pivotIndex, r);
			var pivot = ary[r];
			for (var j = p; j < r; j++) if (comparator(ary[j], pivot, false) <= 0) {
				i += 1;
				swap(ary, i, j);
			}
			swap(ary, i + 1, j);
			var q = i + 1;
			doQuickSort3(ary, comparator, p, q - 1);
			doQuickSort3(ary, comparator, q + 1, r);
		}
	}
	var sortCopies = [
		doQuickSort0,
		doQuickSort1,
		doQuickSort2,
		doQuickSort3
	];
	var nextSortCopy = 0;
	var sortCache = /* @__PURE__ */ new WeakMap();
	/**
	* Sort the given array in-place with the given comparator function.
	*
	* @param {Array} ary
	*        An array to sort.
	* @param {function} comparator
	*        Function to use to compare two items.
	* @param {Number} start
	*        Index to start sorting from; items before it are left untouched.
	*/
	exports.quickSort = function(ary, comparator, start = 0) {
		var doQuickSort = sortCache.get(comparator);
		if (doQuickSort === void 0) {
			doQuickSort = sortCopies[Math.min(nextSortCopy++, sortCopies.length - 1)];
			sortCache.set(comparator, doQuickSort);
		}
		doQuickSort(ary, comparator, start, ary.length - 1);
	};
}));
// node_modules/source-map-js/lib/source-map-consumer.js
var require_source_map_consumer = /* @__PURE__ */ __commonJSMin(((exports) => {
	var util = require_util();
	var binarySearch = require_binary_search();
	var ArraySet = require_array_set().ArraySet;
	var base64VLQ = require_base64_vlq();
	var quickSort = require_quick_sort().quickSort;
	var MAX_SECTION_OFFSET_LINE = 1e7;
	function SourceMapConsumer(aSourceMap, aSourceMapURL) {
		var sourceMap = aSourceMap;
		if (typeof aSourceMap === "string") sourceMap = util.parseSourceMapInput(aSourceMap);
		return sourceMap.sections != null ? new IndexedSourceMapConsumer(sourceMap, aSourceMapURL) : new BasicSourceMapConsumer(sourceMap, aSourceMapURL);
	}
	SourceMapConsumer.fromSourceMap = function(aSourceMap, aSourceMapURL) {
		return BasicSourceMapConsumer.fromSourceMap(aSourceMap, aSourceMapURL);
	};
	/**
	* The version of the source mapping spec that we are consuming.
	*/
	SourceMapConsumer.prototype._version = 3;
	SourceMapConsumer.prototype.__generatedMappings = null;
	Object.defineProperty(SourceMapConsumer.prototype, "_generatedMappings", {
		configurable: true,
		enumerable: true,
		get: function() {
			if (!this.__generatedMappings) this._parseMappings(this._mappings, this.sourceRoot);
			return this.__generatedMappings;
		}
	});
	SourceMapConsumer.prototype.__originalMappings = null;
	Object.defineProperty(SourceMapConsumer.prototype, "_originalMappings", {
		configurable: true,
		enumerable: true,
		get: function() {
			if (!this.__originalMappings) this._parseMappings(this._mappings, this.sourceRoot);
			return this.__originalMappings;
		}
	});
	SourceMapConsumer.prototype._charIsMappingSeparator = function SourceMapConsumer_charIsMappingSeparator(aStr, index) {
		var c = aStr.charAt(index);
		return c === ";" || c === ",";
	};
	/**
	* Parse the mappings in a string in to a data structure which we can easily
	* query (the ordered arrays in the `this.__generatedMappings` and
	* `this.__originalMappings` properties).
	*/
	SourceMapConsumer.prototype._parseMappings = function SourceMapConsumer_parseMappings(aStr, aSourceRoot) {
		throw new Error("Subclasses must implement _parseMappings");
	};
	SourceMapConsumer.GENERATED_ORDER = 1;
	SourceMapConsumer.ORIGINAL_ORDER = 2;
	SourceMapConsumer.GREATEST_LOWER_BOUND = 1;
	SourceMapConsumer.LEAST_UPPER_BOUND = 2;
	/**
	* Iterate over each mapping between an original source/line/column and a
	* generated line/column in this source map.
	*
	* @param Function aCallback
	*        The function that is called with each mapping.
	* @param Object aContext
	*        Optional. If specified, this object will be the value of `this` every
	*        time that `aCallback` is called.
	* @param aOrder
	*        Either `SourceMapConsumer.GENERATED_ORDER` or
	*        `SourceMapConsumer.ORIGINAL_ORDER`. Specifies whether you want to
	*        iterate over the mappings sorted by the generated file's line/column
	*        order or the original's source/line/column order, respectively. Defaults to
	*        `SourceMapConsumer.GENERATED_ORDER`.
	*/
	SourceMapConsumer.prototype.eachMapping = function SourceMapConsumer_eachMapping(aCallback, aContext, aOrder) {
		var context = aContext || null;
		var order = aOrder || SourceMapConsumer.GENERATED_ORDER;
		var mappings;
		switch (order) {
			case SourceMapConsumer.GENERATED_ORDER:
				mappings = this._generatedMappings;
				break;
			case SourceMapConsumer.ORIGINAL_ORDER:
				mappings = this._originalMappings;
				break;
			default: throw new Error("Unknown order of iteration.");
		}
		var sourceRoot = this.sourceRoot;
		var boundCallback = aCallback.bind(context);
		var names = this._names;
		var sources = this._sources;
		var sourceMapURL = this._sourceMapURL;
		for (var i = 0, n = mappings.length; i < n; i++) {
			var mapping = mappings[i];
			var source = mapping.source === null ? null : sources.at(mapping.source);
			if (source !== null) source = util.computeSourceURL(sourceRoot, source, sourceMapURL);
			boundCallback({
				source,
				generatedLine: mapping.generatedLine,
				generatedColumn: mapping.generatedColumn,
				originalLine: mapping.originalLine,
				originalColumn: mapping.originalColumn,
				name: mapping.name === null ? null : names.at(mapping.name)
			});
		}
	};
	/**
	* Returns all generated line and column information for the original source,
	* line, and column provided. If no column is provided, returns all mappings
	* corresponding to a either the line we are searching for or the next
	* closest line that has any mappings. Otherwise, returns all mappings
	* corresponding to the given line and either the column we are searching for
	* or the next closest column that has any offsets.
	*
	* The only argument is an object with the following properties:
	*
	*   - source: The filename of the original source.
	*   - line: The line number in the original source.  The line number is 1-based.
	*   - column: Optional. the column number in the original source.
	*    The column number is 0-based.
	*
	* and an array of objects is returned, each with the following properties:
	*
	*   - line: The line number in the generated source, or null.  The
	*    line number is 1-based.
	*   - column: The column number in the generated source, or null.
	*    The column number is 0-based.
	*/
	SourceMapConsumer.prototype.allGeneratedPositionsFor = function SourceMapConsumer_allGeneratedPositionsFor(aArgs) {
		var line = util.getArg(aArgs, "line");
		var needle = {
			source: util.getArg(aArgs, "source"),
			originalLine: line,
			originalColumn: util.getArg(aArgs, "column", 0)
		};
		needle.source = this._findSourceIndex(needle.source);
		if (needle.source < 0) return [];
		var mappings = [];
		var index = this._findMapping(needle, this._originalMappings, "originalLine", "originalColumn", util.compareByOriginalPositions, binarySearch.LEAST_UPPER_BOUND);
		if (index >= 0) {
			var mapping = this._originalMappings[index];
			if (aArgs.column === void 0) {
				var originalLine = mapping.originalLine;
				while (mapping && mapping.source === needle.source && mapping.originalLine === originalLine) {
					mappings.push({
						line: util.getArg(mapping, "generatedLine", null),
						column: util.getArg(mapping, "generatedColumn", null),
						lastColumn: util.getArg(mapping, "lastGeneratedColumn", null)
					});
					mapping = this._originalMappings[++index];
				}
			} else {
				var originalColumn = mapping.originalColumn;
				while (mapping && mapping.source === needle.source && mapping.originalLine === line && mapping.originalColumn == originalColumn) {
					mappings.push({
						line: util.getArg(mapping, "generatedLine", null),
						column: util.getArg(mapping, "generatedColumn", null),
						lastColumn: util.getArg(mapping, "lastGeneratedColumn", null)
					});
					mapping = this._originalMappings[++index];
				}
			}
		}
		return mappings;
	};
	exports.SourceMapConsumer = SourceMapConsumer;
	/**
	* A BasicSourceMapConsumer instance represents a parsed source map which we can
	* query for information about the original file positions by giving it a file
	* position in the generated source.
	*
	* The first parameter is the raw source map (either as a JSON string, or
	* already parsed to an object). According to the spec, source maps have the
	* following attributes:
	*
	*   - version: Which version of the source map spec this map is following.
	*   - sources: An array of URLs to the original source files.
	*   - names: An array of identifiers which can be referrenced by individual mappings.
	*   - sourceRoot: Optional. The URL root from which all sources are relative.
	*   - sourcesContent: Optional. An array of contents of the original source files.
	*   - mappings: A string of base64 VLQs which contain the actual mappings.
	*   - file: Optional. The generated file this source map is associated with.
	*   - ignoreList: Optional. Indices of the sources that are third-party code,
	*       which debuggers can skip. If it's missing, the deprecated
	*       x_google_ignoreList is read instead.
	*
	* Here is an example source map, taken from the source map spec[0]:
	*
	*     {
	*       version : 3,
	*       file: "out.js",
	*       sourceRoot : "",
	*       sources: ["foo.js", "bar.js"],
	*       names: ["src", "maps", "are", "fun"],
	*       mappings: "AA,AB;;ABCDE;"
	*     }
	*
	* The second parameter, if given, is a string whose value is the URL
	* at which the source map was found.  This URL is used to compute the
	* sources array.
	*
	* [0]: https://docs.google.com/document/d/1U1RGAehQwRypUTovF1KRlpiOFze0b-_2gc6fAH0KY0k/edit?pli=1#
	*/
	function BasicSourceMapConsumer(aSourceMap, aSourceMapURL) {
		var sourceMap = aSourceMap;
		if (typeof aSourceMap === "string") sourceMap = util.parseSourceMapInput(aSourceMap);
		var version = util.getArg(sourceMap, "version");
		var sources = util.getArg(sourceMap, "sources");
		var names = util.getArg(sourceMap, "names", []);
		var sourceRoot = util.getArg(sourceMap, "sourceRoot", null);
		var sourcesContent = util.getArg(sourceMap, "sourcesContent", null);
		var mappings = util.getArg(sourceMap, "mappings");
		var file = util.getArg(sourceMap, "file", null);
		if (version != this._version) throw new Error("Unsupported version: " + version);
		if (sourceRoot) sourceRoot = util.normalize(sourceRoot);
		sources = sources.map(String).map(util.normalize).map(function(source) {
			return sourceRoot && util.isAbsolute(sourceRoot) && util.isAbsolute(source) ? util.relative(sourceRoot, source) : source;
		});
		this._names = ArraySet.fromArray(names.map(String), true);
		this._sources = ArraySet.fromArray(sources, true);
		this._absoluteSources = this._sources.toArray().map(function(s) {
			return util.computeSourceURL(sourceRoot, s, aSourceMapURL);
		});
		this.sourceRoot = sourceRoot;
		this.sourcesContent = readSourcesContent(sourcesContent);
		this._mappings = mappings;
		this._sourceMapURL = aSourceMapURL;
		this.file = file;
		this.ignoreList = readIgnoreList(sourceMap, sources.length);
	}
	BasicSourceMapConsumer.prototype = Object.create(SourceMapConsumer.prototype);
	BasicSourceMapConsumer.prototype.consumer = SourceMapConsumer;
	/**
	* Utility function to find the index of a source.  Returns -1 if not
	* found.
	*/
	BasicSourceMapConsumer.prototype._findSourceIndex = function(aSource) {
		var relativeSource = aSource;
		if (this.sourceRoot != null) relativeSource = util.relative(this.sourceRoot, relativeSource);
		if (this._sources.has(relativeSource)) return this._sources.indexOf(relativeSource);
		var i = 0;
		for (; i < this._absoluteSources.length; ++i) if (this._absoluteSources[i] == aSource) return i;
		return -1;
	};
	/**
	* Create a BasicSourceMapConsumer from a SourceMapGenerator.
	*
	* @param SourceMapGenerator aSourceMap
	*        The source map that will be consumed.
	* @param String aSourceMapURL
	*        The URL at which the source map can be found (optional)
	* @returns BasicSourceMapConsumer
	*/
	BasicSourceMapConsumer.fromSourceMap = function SourceMapConsumer_fromSourceMap(aSourceMap, aSourceMapURL) {
		var smc = Object.create(BasicSourceMapConsumer.prototype);
		var names = smc._names = ArraySet.fromArray(aSourceMap._names.toArray(), true);
		var sources = smc._sources = ArraySet.fromArray(aSourceMap._sources.toArray(), true);
		smc.sourceRoot = aSourceMap._sourceRoot;
		smc.sourcesContent = readSourcesContent(aSourceMap._generateSourcesContent(smc._sources.toArray(), smc.sourceRoot));
		smc.file = aSourceMap._file;
		smc.ignoreList = typeof aSourceMap._generateIgnoreList === "function" ? aSourceMap._generateIgnoreList(smc._sources.toArray()) : [];
		smc._sourceMapURL = aSourceMapURL;
		smc._absoluteSources = smc._sources.toArray().map(function(s) {
			return util.computeSourceURL(smc.sourceRoot, s, aSourceMapURL);
		});
		var generatedMappings = aSourceMap._mappings.toArray().slice();
		var destGeneratedMappings = smc.__generatedMappings = [];
		var destOriginalMappings = smc.__originalMappings = [];
		for (var i = 0, length = generatedMappings.length; i < length; i++) {
			var srcMapping = generatedMappings[i];
			var destMapping = new Mapping();
			destMapping.generatedLine = srcMapping.generatedLine;
			destMapping.generatedColumn = srcMapping.generatedColumn;
			if (srcMapping.source) {
				destMapping.source = sources.indexOf(srcMapping.source);
				destMapping.originalLine = srcMapping.originalLine;
				destMapping.originalColumn = srcMapping.originalColumn;
				if (srcMapping.name) destMapping.name = names.indexOf(srcMapping.name);
				destOriginalMappings.push(destMapping);
			}
			destGeneratedMappings.push(destMapping);
		}
		quickSort(smc.__originalMappings, util.compareByOriginalPositions);
		return smc;
	};
	/**
	* The version of the source mapping spec that we are consuming.
	*/
	BasicSourceMapConsumer.prototype._version = 3;
	/**
	* The list of original sources.
	*/
	Object.defineProperty(BasicSourceMapConsumer.prototype, "sources", { get: function() {
		return this._absoluteSources.slice();
	} });
	/**
	* `sourcesContent` with each entry that isn't a string or null read as null,
	* as ECMA-426 does:
	* https://tc39.es/ecma426/#sec-GetOptionalListOfOptionalStrings
	* Copies the array only when it has such an entry, so that the consumer of a
	* valid map keeps the caller's array. Leaves undefined entries as they are.
	* Calls none of the array's methods: the caller may pass any array.
	*/
	function readSourcesContent(aSourcesContent) {
		if (!Array.isArray(aSourcesContent)) return aSourcesContent;
		var copy = null;
		for (var i = 0; i < aSourcesContent.length; i++) {
			var content = aSourcesContent[i];
			if (content != null && typeof content !== "string") {
				if (copy === null) {
					copy = new Array(aSourcesContent.length);
					for (var j = 0; j < aSourcesContent.length; j++) if (j in aSourcesContent) copy[j] = aSourcesContent[j];
				}
				copy[i] = null;
			}
		}
		return copy === null ? aSourcesContent : copy;
	}
	/**
	* Reads `ignoreList`, or `x_google_ignoreList` when there's no `ignoreList`,
	* as sorted indices into `sources`. Entries that aren't the index of a source
	* are left out, and so is a list that isn't an array: the spec makes them
	* optional errors (https://tc39.es/ecma426/#sec-DecodeSourceMapSources).
	*/
	function readIgnoreList(aSourceMap, aSourceCount) {
		var list = aSourceMap.ignoreList;
		if (list == null) list = aSourceMap.x_google_ignoreList;
		if (!Array.isArray(list)) return [];
		var indices = list.filter(function(index) {
			return isValidOffset(index) && index < aSourceCount;
		}).sort(function(a, b) {
			return a - b;
		});
		return indices.filter(function(index, i) {
			return i === 0 || index !== indices[i - 1];
		});
	}
	/**
	* Provide the JIT with a nice shape / hidden class.
	*/
	function Mapping() {
		this.generatedLine = 0;
		this.generatedColumn = 0;
		this.source = null;
		this.originalLine = null;
		this.originalColumn = null;
		this.name = null;
	}
	/**
	* Parse the mappings in a string in to a data structure which we can easily
	* query (the ordered arrays in the `this.__generatedMappings` and
	* `this.__originalMappings` properties).
	*/
	var compareGenerated = util.compareByGeneratedPositionsDeflatedNoLine;
	function sortGenerated(array, start) {
		let l = array.length;
		let n = array.length - start;
		if (n <= 1) return;
		else if (n == 2) {
			let a = array[start];
			let b = array[start + 1];
			if (compareGenerated(a, b) > 0) {
				array[start] = b;
				array[start + 1] = a;
			}
		} else if (n < 20) for (let i = start; i < l; i++) for (let j = i; j > start; j--) {
			let a = array[j - 1];
			let b = array[j];
			if (compareGenerated(a, b) <= 0) break;
			array[j - 1] = b;
			array[j] = a;
		}
		else quickSort(array, compareGenerated, start);
	}
	BasicSourceMapConsumer.prototype._parseMappings = function SourceMapConsumer_parseMappings(aStr, aSourceRoot) {
		var generatedLine = 1;
		var previousGeneratedColumn = 0;
		var previousOriginalLine = 0;
		var previousOriginalColumn = 0;
		var previousSource = 0;
		var previousName = 0;
		var length = aStr.length;
		var index = 0;
		var temp = {};
		var originalMappings = [];
		var generatedMappings = [], mapping, segment, end, value;
		let subarrayStart = 0;
		while (index < length) if (aStr.charAt(index) === ";") {
			generatedLine++;
			index++;
			previousGeneratedColumn = 0;
			sortGenerated(generatedMappings, subarrayStart);
			subarrayStart = generatedMappings.length;
		} else if (aStr.charAt(index) === ",") index++;
		else {
			mapping = new Mapping();
			mapping.generatedLine = generatedLine;
			for (end = index; end < length; end++) if (this._charIsMappingSeparator(aStr, end)) break;
			aStr.slice(index, end);
			segment = [];
			while (index < end) {
				base64VLQ.decode(aStr, index, temp);
				value = temp.value;
				index = temp.rest;
				segment.push(value);
			}
			if (segment.length === 2) throw new Error("Found a source, but no line and column");
			if (segment.length === 3) throw new Error("Found a source and line, but no column");
			mapping.generatedColumn = previousGeneratedColumn + segment[0];
			previousGeneratedColumn = mapping.generatedColumn;
			if (segment.length > 1) {
				mapping.source = previousSource + segment[1];
				previousSource += segment[1];
				mapping.originalLine = previousOriginalLine + segment[2];
				previousOriginalLine = mapping.originalLine;
				mapping.originalLine += 1;
				mapping.originalColumn = previousOriginalColumn + segment[3];
				previousOriginalColumn = mapping.originalColumn;
				if (previousOriginalLine < 0 || previousOriginalColumn < 0) {
					mapping.source = null;
					mapping.originalLine = null;
					mapping.originalColumn = null;
				}
				if (segment.length > 4) {
					mapping.name = previousName + segment[4];
					previousName += segment[4];
				}
			}
			if (mapping.generatedColumn < 0) continue;
			generatedMappings.push(mapping);
			if (typeof mapping.originalLine === "number") {
				let currentSource = mapping.source;
				while (originalMappings.length <= currentSource) originalMappings.push(null);
				if (originalMappings[currentSource] === null) originalMappings[currentSource] = [];
				originalMappings[currentSource].push(mapping);
			}
		}
		sortGenerated(generatedMappings, subarrayStart);
		this.__generatedMappings = generatedMappings;
		var sourceBuckets = [];
		for (var i = 0; i < originalMappings.length; i++) if (originalMappings[i] != null) {
			quickSort(originalMappings[i], util.compareByOriginalPositionsNoSource);
			sourceBuckets.push(originalMappings[i]);
		}
		var sortedOriginalMappings = [];
		for (var b = 0; b < sourceBuckets.length; b += 4096) sortedOriginalMappings = sortedOriginalMappings.concat(...sourceBuckets.slice(b, b + 4096));
		this.__originalMappings = sortedOriginalMappings;
	};
	/**
	* Find the mapping that best matches the hypothetical "needle" mapping that
	* we are searching for in the given "haystack" of mappings.
	*/
	BasicSourceMapConsumer.prototype._findMapping = function SourceMapConsumer_findMapping(aNeedle, aMappings, aLineName, aColumnName, aComparator, aBias) {
		if (aNeedle[aLineName] <= 0) throw new TypeError("Line must be greater than or equal to 1, got " + aNeedle[aLineName]);
		if (aNeedle[aColumnName] < 0) throw new TypeError("Column must be greater than or equal to 0, got " + aNeedle[aColumnName]);
		return binarySearch.search(aNeedle, aMappings, aComparator, aBias);
	};
	/**
	* Compute the last column for each generated mapping. The last column is
	* inclusive.
	*/
	BasicSourceMapConsumer.prototype.computeColumnSpans = function SourceMapConsumer_computeColumnSpans() {
		for (var index = 0; index < this._generatedMappings.length; ++index) {
			var mapping = this._generatedMappings[index];
			if (index + 1 < this._generatedMappings.length) {
				var nextMapping = this._generatedMappings[index + 1];
				if (mapping.generatedLine === nextMapping.generatedLine) {
					mapping.lastGeneratedColumn = nextMapping.generatedColumn - 1;
					continue;
				}
			}
			mapping.lastGeneratedColumn = 1e400;
		}
	};
	/**
	* Returns the original source, line, and column information for the generated
	* source's line and column positions provided. The only argument is an object
	* with the following properties:
	*
	*   - line: The line number in the generated source.  The line number
	*     is 1-based.
	*   - column: The column number in the generated source.  The column
	*     number is 0-based.
	*   - bias: Either 'SourceMapConsumer.GREATEST_LOWER_BOUND' or
	*     'SourceMapConsumer.LEAST_UPPER_BOUND'. Specifies whether to return the
	*     closest element that is smaller than or greater than the one we are
	*     searching for, respectively, if the exact element cannot be found.
	*     Defaults to 'SourceMapConsumer.GREATEST_LOWER_BOUND'.
	*
	* and an object is returned with the following properties:
	*
	*   - source: The original source file, or null.
	*   - line: The line number in the original source, or null.  The
	*     line number is 1-based.
	*   - column: The column number in the original source, or null.  The
	*     column number is 0-based.
	*   - name: The original identifier, or null.
	*/
	BasicSourceMapConsumer.prototype.originalPositionFor = function SourceMapConsumer_originalPositionFor(aArgs) {
		var needle = {
			generatedLine: util.getArg(aArgs, "line"),
			generatedColumn: util.getArg(aArgs, "column")
		};
		var index = this._findMapping(needle, this._generatedMappings, "generatedLine", "generatedColumn", util.compareByGeneratedPositionsDeflated, util.getArg(aArgs, "bias", SourceMapConsumer.GREATEST_LOWER_BOUND));
		if (index >= 0) {
			var mapping = this._generatedMappings[index];
			if (mapping.generatedLine === needle.generatedLine) {
				var source = util.getArg(mapping, "source", null);
				if (source !== null) {
					source = this._sources.at(source);
					source = util.computeSourceURL(this.sourceRoot, source, this._sourceMapURL);
				}
				var name = util.getArg(mapping, "name", null);
				if (name !== null) name = this._names.at(name);
				return {
					source,
					line: util.getArg(mapping, "originalLine", null),
					column: util.getArg(mapping, "originalColumn", null),
					name
				};
			}
		}
		return {
			source: null,
			line: null,
			column: null,
			name: null
		};
	};
	/**
	* Return true if we have the source content for every source in the source
	* map, false otherwise.
	*/
	BasicSourceMapConsumer.prototype.hasContentsOfAllSources = function BasicSourceMapConsumer_hasContentsOfAllSources() {
		if (!this.sourcesContent) return false;
		return this.sourcesContent.length >= this._sources.size() && !this.sourcesContent.some(function(sc) {
			return sc == null;
		});
	};
	/**
	* Returns the original source content. The only argument is the url of the
	* original source file. Returns null if no original source content is
	* available.
	*/
	BasicSourceMapConsumer.prototype.sourceContentFor = function SourceMapConsumer_sourceContentFor(aSource, nullOnMissing) {
		if (!this.sourcesContent) return null;
		var index = this._sourceContentIndex(aSource);
		if (index >= 0) return this.sourcesContent[index];
		if (nullOnMissing) return null;
		else {
			var relativeSource = aSource;
			if (this.sourceRoot != null) relativeSource = util.relative(this.sourceRoot, relativeSource);
			throw new Error("\"" + relativeSource + "\" is not in the SourceMap.");
		}
	};
	/**
	* The index in `sources` of the source that sourceContentFor() returns the
	* content of for aSource, or -1. Besides the names _findSourceIndex()
	* accepts, it accepts two more when the sourceRoot is a URL; see below.
	*/
	BasicSourceMapConsumer.prototype._sourceContentIndex = function(aSource) {
		var index = this._findSourceIndex(aSource);
		if (index >= 0) return index;
		var relativeSource = aSource;
		if (this.sourceRoot != null) relativeSource = util.relative(this.sourceRoot, relativeSource);
		var url;
		if (this.sourceRoot != null && (url = util.urlParse(this.sourceRoot))) {
			var fileUriAbsPath = relativeSource.replace(/^file:\/\//, "");
			if (url.scheme == "file" && this._sources.has(fileUriAbsPath)) return this._sources.indexOf(fileUriAbsPath);
			if ((!url.path || url.path == "/") && this._sources.has("/" + relativeSource)) return this._sources.indexOf("/" + relativeSource);
		}
		return -1;
	};
	/**
	* Returns the generated line and column information for the original source,
	* line, and column positions provided. The only argument is an object with
	* the following properties:
	*
	*   - source: The filename of the original source.
	*   - line: The line number in the original source.  The line number
	*     is 1-based.
	*   - column: The column number in the original source.  The column
	*     number is 0-based.
	*   - bias: Either 'SourceMapConsumer.GREATEST_LOWER_BOUND' or
	*     'SourceMapConsumer.LEAST_UPPER_BOUND'. Specifies whether to return the
	*     closest element that is smaller than or greater than the one we are
	*     searching for, respectively, if the exact element cannot be found.
	*     Defaults to 'SourceMapConsumer.GREATEST_LOWER_BOUND'.
	*
	* and an object is returned with the following properties:
	*
	*   - line: The line number in the generated source, or null.  The
	*     line number is 1-based.
	*   - column: The column number in the generated source, or null.
	*     The column number is 0-based.
	*/
	BasicSourceMapConsumer.prototype.generatedPositionFor = function SourceMapConsumer_generatedPositionFor(aArgs) {
		var source = util.getArg(aArgs, "source");
		source = this._findSourceIndex(source);
		if (source < 0) return {
			line: null,
			column: null,
			lastColumn: null
		};
		var needle = {
			source,
			originalLine: util.getArg(aArgs, "line"),
			originalColumn: util.getArg(aArgs, "column")
		};
		var index = this._findMapping(needle, this._originalMappings, "originalLine", "originalColumn", util.compareByOriginalPositions, util.getArg(aArgs, "bias", SourceMapConsumer.GREATEST_LOWER_BOUND));
		if (index >= 0) {
			var mapping = this._originalMappings[index];
			if (mapping.source === needle.source) return {
				line: util.getArg(mapping, "generatedLine", null),
				column: util.getArg(mapping, "generatedColumn", null),
				lastColumn: util.getArg(mapping, "lastGeneratedColumn", null)
			};
		}
		return {
			line: null,
			column: null,
			lastColumn: null
		};
	};
	exports.BasicSourceMapConsumer = BasicSourceMapConsumer;
	/**
	* An IndexedSourceMapConsumer instance represents a parsed source map which
	* we can query for information. It differs from BasicSourceMapConsumer in
	* that it takes "indexed" source maps (i.e. ones with a "sections" field) as
	* input.
	*
	* The first parameter is a raw source map (either as a JSON string, or already
	* parsed to an object). According to the spec for indexed source maps, they
	* have the following attributes:
	*
	*   - version: Which version of the source map spec this map is following.
	*   - file: Optional. The generated file this source map is associated with.
	*   - sections: A list of section definitions.
	*
	* Each value under the "sections" field has two fields:
	*   - offset: The offset into the original specified at which this section
	*       begins to apply, defined as an object with a "line" and "column"
	*       field.
	*   - map: A source map definition. This source map could also be indexed,
	*       but doesn't have to be.
	*
	* Older drafts of the spec allowed a "url" field, specifying a URL to retrieve
	* a source map from, instead of the "map" field. Loading section maps from
	* URLs is unsupported, so a section with a "url" and no "map" throws. A
	* section's "map" is used even if it also has a "url".
	*
	* Here's an example source map, taken from the source map spec[0], but
	* modified to omit a section which uses the "url" field.
	*
	*  {
	*    version : 3,
	*    file: "app.js",
	*    sections: [{
	*      offset: {line:100, column:10},
	*      map: {
	*        version : 3,
	*        file: "section.js",
	*        sources: ["foo.js", "bar.js"],
	*        names: ["src", "maps", "are", "fun"],
	*        mappings: "AAAA,E;;ABCDE;"
	*      }
	*    }],
	*  }
	*
	* The second parameter, if given, is a string whose value is the URL
	* at which the source map was found.  This URL is used to compute the
	* sources array.
	*
	* [0]: https://docs.google.com/document/d/1U1RGAehQwRypUTovF1KRlpiOFze0b-_2gc6fAH0KY0k/edit#heading=h.535es3xeprgt
	*/
	function IndexedSourceMapConsumer(aSourceMap, aSourceMapURL) {
		var sourceMap = aSourceMap;
		if (typeof aSourceMap === "string") sourceMap = util.parseSourceMapInput(aSourceMap);
		var version = util.getArg(sourceMap, "version");
		var sections = util.getArg(sourceMap, "sections");
		var file = util.getArg(sourceMap, "file", void 0);
		if (version != this._version) throw new Error("Unsupported version: " + version);
		this._sources = new ArraySet();
		this._names = new ArraySet();
		var lastOffset = {
			line: -1,
			column: 0
		};
		var maxOffsetLine = 0;
		var ignoreList = [];
		var sourceCount = 0;
		this._sections = sections.map(function(s) {
			if (s.url && s.map == null) throw new Error("Support for url field in sections not implemented.");
			var offset = util.getArg(s, "offset");
			var offsetLine = util.getArg(offset, "line");
			var offsetColumn = util.getArg(offset, "column");
			if (!isValidOffset(offsetLine) || !isValidOffset(offsetColumn)) throw new Error("Section offset line and column must be non-negative integers.");
			if (offsetLine > MAX_SECTION_OFFSET_LINE) throw new Error("Section offset line must not exceed " + MAX_SECTION_OFFSET_LINE + ".");
			if (offsetLine < lastOffset.line || offsetLine === lastOffset.line && offsetColumn < lastOffset.column) throw new Error("Section offsets must be ordered and non-overlapping.");
			lastOffset = offset;
			var consumer = new SourceMapConsumer(util.getArg(s, "map"), aSourceMapURL);
			var totalOffsetLine = offsetLine + (consumer._maxOffsetLine || 0);
			if (totalOffsetLine > MAX_SECTION_OFFSET_LINE) throw new Error("Section offset line must not exceed " + MAX_SECTION_OFFSET_LINE + ", including offsets of nested sections.");
			if (totalOffsetLine > maxOffsetLine) maxOffsetLine = totalOffsetLine;
			for (var i = 0; i < consumer.ignoreList.length; i++) ignoreList.push(sourceCount + consumer.ignoreList[i]);
			sourceCount += countSources(consumer);
			return {
				generatedOffset: {
					generatedLine: offsetLine + 1,
					generatedColumn: offsetColumn + 1
				},
				consumer
			};
		});
		this._maxOffsetLine = maxOffsetLine;
		this.ignoreList = ignoreList;
		this._sourceCount = sourceCount;
		if (file !== void 0) this.file = typeof file === "string" ? file : null;
	}
	/**
	* The length of `aConsumer.sources`, without building that array: for a
	* nested indexed map, that would copy every source at each level.
	*/
	function countSources(aConsumer) {
		return aConsumer instanceof IndexedSourceMapConsumer ? aConsumer._sourceCount : aConsumer._absoluteSources.length;
	}
	/**
	* Section offsets come from untrusted input and are used as line/column
	* numbers, so only accept non-negative safe integers (rejects NaN, Infinity,
	* strings, fractions, etc).
	*/
	function isValidOffset(aValue) {
		return typeof aValue === "number" && aValue >= 0 && aValue <= 0x1fffffffffffff && Math.floor(aValue) === aValue;
	}
	IndexedSourceMapConsumer.prototype = Object.create(SourceMapConsumer.prototype);
	IndexedSourceMapConsumer.prototype.constructor = SourceMapConsumer;
	/**
	* The version of the source mapping spec that we are consuming.
	*/
	IndexedSourceMapConsumer.prototype._version = 3;
	/**
	* The list of original sources.
	*/
	Object.defineProperty(IndexedSourceMapConsumer.prototype, "sources", { get: function() {
		var sources = [];
		for (var i = 0; i < this._sections.length; i++) {
			var sectionSources = this._sections[i].consumer.sources;
			for (var j = 0; j < sectionSources.length; j++) sources.push(sectionSources[j]);
		}
		return sources;
	} });
	/**
	* Returns the original source, line, and column information for the generated
	* source's line and column positions provided. The only argument is an object
	* with the following properties:
	*
	*   - line: The line number in the generated source.  The line number
	*     is 1-based.
	*   - column: The column number in the generated source.  The column
	*     number is 0-based.
	*
	* and an object is returned with the following properties:
	*
	*   - source: The original source file, or null.
	*   - line: The line number in the original source, or null.  The
	*     line number is 1-based.
	*   - column: The column number in the original source, or null.  The
	*     column number is 0-based.
	*   - name: The original identifier, or null.
	*/
	IndexedSourceMapConsumer.prototype.originalPositionFor = function IndexedSourceMapConsumer_originalPositionFor(aArgs) {
		var needle = {
			generatedLine: util.getArg(aArgs, "line"),
			generatedColumn: util.getArg(aArgs, "column")
		};
		var sectionIndex = binarySearch.search(needle, this._sections, function(needle, section) {
			var cmp = needle.generatedLine - section.generatedOffset.generatedLine;
			if (cmp) return cmp;
			return needle.generatedColumn - (section.generatedOffset.generatedColumn - 1);
		});
		var section = this._sections[sectionIndex];
		if (!section) return {
			source: null,
			line: null,
			column: null,
			name: null
		};
		return section.consumer.originalPositionFor({
			line: needle.generatedLine - (section.generatedOffset.generatedLine - 1),
			column: needle.generatedColumn - (section.generatedOffset.generatedLine === needle.generatedLine ? section.generatedOffset.generatedColumn - 1 : 0),
			bias: aArgs.bias
		});
	};
	/**
	* Return true if we have the source content for every source in the source
	* map, false otherwise.
	*/
	IndexedSourceMapConsumer.prototype.hasContentsOfAllSources = function IndexedSourceMapConsumer_hasContentsOfAllSources() {
		return this._sections.every(function(s) {
			return s.consumer.hasContentsOfAllSources();
		});
	};
	/**
	* Returns the original source content. The only argument is the url of the
	* original source file. Returns null if no original source content is
	* available.
	*/
	IndexedSourceMapConsumer.prototype.sourceContentFor = function IndexedSourceMapConsumer_sourceContentFor(aSource, nullOnMissing) {
		var error = null;
		for (var i = 0; i < this._sections.length; i++) {
			var section = this._sections[i];
			var content;
			try {
				content = section.consumer.sourceContentFor(aSource, true);
			} catch (e) {
				if (error === null) error = e;
				continue;
			}
			if (content || content === "") return content;
		}
		if (error === null) {
			if (nullOnMissing || hasSource(this, aSource)) return null;
			throw new Error("\"" + aSource + "\" is not in the SourceMap.");
		}
		if (hasSource(this, aSource)) return null;
		throw error;
	};
	/**
	* Whether aSource is one of aConsumer's sources, under any name its
	* sourceContentFor() accepts. Doesn't parse the mappings.
	*/
	function hasSource(aConsumer, aSource) {
		if (aConsumer instanceof IndexedSourceMapConsumer) return aConsumer._sections.some(function(section) {
			return hasSource(section.consumer, aSource);
		});
		try {
			return aConsumer._sourceContentIndex(aSource) >= 0;
		} catch (e) {
			return false;
		}
	}
	/**
	* Returns the index of a source in this._sources, which holds the URLs of
	* the sources that have mappings, or -1. Accepts any name a section
	* accepts: relative to the section's sourceRoot or a URL from `sources`.
	*/
	IndexedSourceMapConsumer.prototype._findSourceIndex = function(aSource) {
		this._generatedMappings;
		for (var i = 0; i < this._sections.length; i++) {
			var consumer = this._sections[i].consumer;
			var index = consumer._findSourceIndex(aSource);
			if (index === -1) continue;
			var url = util.computeSourceURL(consumer.sourceRoot, consumer._sources.at(index), this._sourceMapURL);
			if (this._sources.has(url)) return this._sources.indexOf(url);
		}
		return -1;
	};
	IndexedSourceMapConsumer.prototype._findMapping = BasicSourceMapConsumer.prototype._findMapping;
	IndexedSourceMapConsumer.prototype.generatedPositionFor = BasicSourceMapConsumer.prototype.generatedPositionFor;
	IndexedSourceMapConsumer.prototype.computeColumnSpans = BasicSourceMapConsumer.prototype.computeColumnSpans;
	/**
	* Parse the mappings in a string in to a data structure which we can easily
	* query (the ordered arrays in the `this.__generatedMappings` and
	* `this.__originalMappings` properties).
	*/
	IndexedSourceMapConsumer.prototype._parseMappings = function IndexedSourceMapConsumer_parseMappings(aStr, aSourceRoot) {
		this.__generatedMappings = [];
		this.__originalMappings = [];
		for (var i = 0; i < this._sections.length; i++) {
			var section = this._sections[i];
			var sectionMappings = section.consumer._generatedMappings;
			var sectionNameCount = section.consumer._names.toArray().length;
			for (var j = 0; j < sectionMappings.length; j++) {
				var mapping = sectionMappings[j];
				var source = null;
				if (mapping.source !== null) {
					source = util.computeSourceURL(section.consumer.sourceRoot, section.consumer._sources.at(mapping.source), this._sourceMapURL);
					this._sources.add(source);
					source = this._sources.indexOf(source);
				}
				var name = null;
				if (mapping.name !== null && mapping.name >= 0 && mapping.name < sectionNameCount) {
					name = section.consumer._names.at(mapping.name);
					this._names.add(name);
					name = this._names.indexOf(name);
				}
				var adjustedMapping = {
					source,
					generatedLine: mapping.generatedLine + (section.generatedOffset.generatedLine - 1),
					generatedColumn: mapping.generatedColumn + (mapping.generatedLine === 1 ? section.generatedOffset.generatedColumn - 1 : 0),
					originalLine: mapping.originalLine,
					originalColumn: mapping.originalColumn,
					name
				};
				this.__generatedMappings.push(adjustedMapping);
				if (typeof adjustedMapping.originalLine === "number") this.__originalMappings.push(adjustedMapping);
			}
		}
		quickSort(this.__generatedMappings, util.compareByGeneratedPositionsDeflated);
		quickSort(this.__originalMappings, util.compareByOriginalPositions);
	};
	exports.IndexedSourceMapConsumer = IndexedSourceMapConsumer;
}));
// node_modules/source-map-js/lib/source-node.js
var require_source_node = /* @__PURE__ */ __commonJSMin(((exports) => {
	var SourceMapGenerator = require_source_map_generator().SourceMapGenerator;
	var util = require_util();
	var REGEX_NEWLINE = /(\r?\n)/;
	var NEWLINE_CODE = 10;
	var isSourceNode = "$$$isSourceNode$$$";
	/**
	* SourceNodes provide a way to abstract over interpolating/concatenating
	* snippets of generated JavaScript source code while maintaining the line and
	* column information associated with the original source code.
	*
	* @param aLine The original line number.
	* @param aColumn The original column number.
	* @param aSource The original source's filename.
	* @param aChunks Optional. An array of strings which are snippets of
	*        generated JS, or other SourceNodes.
	* @param aName The original identifier.
	*/
	function SourceNode(aLine, aColumn, aSource, aChunks, aName) {
		this.children = [];
		this.sourceContents = {};
		this.line = aLine == null ? null : aLine;
		this.column = aColumn == null ? null : aColumn;
		this.source = aSource == null ? null : aSource;
		this.name = aName == null ? null : aName;
		this[isSourceNode] = true;
		if (aChunks != null) this.add(aChunks);
	}
	/**
	* Creates a SourceNode from generated code and a SourceMapConsumer.
	*
	* @param aGeneratedCode The generated code
	* @param aSourceMapConsumer The SourceMap for the generated code
	* @param aRelativePath Optional. The path that relative sources in the
	*        SourceMapConsumer should be relative to.
	*/
	SourceNode.fromStringWithSourceMap = function SourceNode_fromStringWithSourceMap(aGeneratedCode, aSourceMapConsumer, aRelativePath) {
		var node = new SourceNode();
		var remainingLines = aGeneratedCode.split(REGEX_NEWLINE);
		var remainingLinesIndex = 0;
		var shiftNextLine = function() {
			return getNextLine() + (getNextLine() || "");
			function getNextLine() {
				return remainingLinesIndex < remainingLines.length ? remainingLines[remainingLinesIndex++] : void 0;
			}
		};
		var lastGeneratedLine = 1, lastGeneratedColumn = 0;
		var lastMapping = null;
		aSourceMapConsumer.eachMapping(function(mapping) {
			if (lastMapping !== null) {
				if (lastGeneratedLine < mapping.generatedLine) {
					addMappingWithCode(lastMapping, shiftNextLine());
					lastGeneratedLine++;
					lastGeneratedColumn = 0;
				} else {
					var nextLine = remainingLines[remainingLinesIndex] || "";
					var code = nextLine.substr(0, mapping.generatedColumn - lastGeneratedColumn);
					remainingLines[remainingLinesIndex] = nextLine.substr(mapping.generatedColumn - lastGeneratedColumn);
					lastGeneratedColumn = mapping.generatedColumn;
					addMappingWithCode(lastMapping, code);
					lastMapping = mapping;
					return;
				}
			}
			while (lastGeneratedLine < mapping.generatedLine) {
				if (remainingLinesIndex >= remainingLines.length) {
					lastGeneratedLine = mapping.generatedLine;
					break;
				}
				node.add(shiftNextLine());
				lastGeneratedLine++;
			}
			if (lastGeneratedColumn < mapping.generatedColumn) {
				var nextLine = remainingLines[remainingLinesIndex] || "";
				node.add(nextLine.substr(0, mapping.generatedColumn));
				remainingLines[remainingLinesIndex] = nextLine.substr(mapping.generatedColumn);
				lastGeneratedColumn = mapping.generatedColumn;
			}
			lastMapping = mapping;
		}, this);
		if (remainingLinesIndex < remainingLines.length) {
			if (lastMapping) addMappingWithCode(lastMapping, shiftNextLine());
			node.add(remainingLines.splice(remainingLinesIndex).join(""));
		}
		aSourceMapConsumer.sources.forEach(function(sourceFile) {
			var content = aSourceMapConsumer.sourceContentFor(sourceFile, true);
			if (content != null) {
				if (aRelativePath != null) sourceFile = util.join(aRelativePath, sourceFile);
				node.setSourceContent(sourceFile, content);
			}
		});
		return node;
		function addMappingWithCode(mapping, code) {
			if (mapping === null || mapping.source === void 0) node.add(code);
			else {
				var source = aRelativePath && mapping.source !== null ? util.join(aRelativePath, mapping.source) : mapping.source;
				node.add(new SourceNode(mapping.originalLine, mapping.originalColumn, source, code, mapping.name));
			}
		}
	};
	/**
	* Add a chunk of generated JS to this source node.
	*
	* @param aChunk A string snippet of generated JS code, another instance of
	*        SourceNode, or an array where each member is one of those things.
	*/
	SourceNode.prototype.add = function SourceNode_add(aChunk) {
		if (Array.isArray(aChunk)) aChunk.forEach(function(chunk) {
			this.add(chunk);
		}, this);
		else if (aChunk[isSourceNode] || typeof aChunk === "string") {
			if (aChunk) this.children.push(aChunk);
		} else throw new TypeError("Expected a SourceNode, string, or an array of SourceNodes and strings. Got " + aChunk);
		return this;
	};
	/**
	* Add a chunk of generated JS to the beginning of this source node.
	*
	* @param aChunk A string snippet of generated JS code, another instance of
	*        SourceNode, or an array where each member is one of those things.
	*/
	SourceNode.prototype.prepend = function SourceNode_prepend(aChunk) {
		if (Array.isArray(aChunk)) for (var i = aChunk.length - 1; i >= 0; i--) this.prepend(aChunk[i]);
		else if (aChunk[isSourceNode] || typeof aChunk === "string") this.children.unshift(aChunk);
		else throw new TypeError("Expected a SourceNode, string, or an array of SourceNodes and strings. Got " + aChunk);
		return this;
	};
	/**
	* Walk over the tree of JS snippets in this node and its children. The
	* walking function is called once for each snippet of JS and is passed that
	* snippet and the its original associated source's line/column location.
	*
	* @param aFn The traversal function.
	*/
	SourceNode.prototype.walk = function SourceNode_walk(aFn) {
		var chunk;
		for (var i = 0, len = this.children.length; i < len; i++) {
			chunk = this.children[i];
			if (chunk[isSourceNode]) chunk.walk(aFn);
			else if (chunk !== "") aFn(chunk, {
				source: this.source,
				line: this.line,
				column: this.column,
				name: this.name
			});
		}
	};
	/**
	* Like `String.prototype.join` except for SourceNodes. Inserts `aStr` between
	* each of `this.children`.
	*
	* @param aSep The separator.
	*/
	SourceNode.prototype.join = function SourceNode_join(aSep) {
		var newChildren;
		var i;
		var len = this.children.length;
		if (len > 0) {
			newChildren = [];
			for (i = 0; i < len - 1; i++) {
				newChildren.push(this.children[i]);
				newChildren.push(aSep);
			}
			newChildren.push(this.children[i]);
			this.children = newChildren;
		}
		return this;
	};
	/**
	* Call String.prototype.replace on the very right-most source snippet. Useful
	* for trimming whitespace from the end of a source node, etc.
	*
	* @param aPattern The pattern to replace.
	* @param aReplacement The thing to replace the pattern with.
	*/
	SourceNode.prototype.replaceRight = function SourceNode_replaceRight(aPattern, aReplacement) {
		var lastChild = this.children[this.children.length - 1];
		if (lastChild && lastChild[isSourceNode]) lastChild.replaceRight(aPattern, aReplacement);
		else if (typeof lastChild === "string") this.children[this.children.length - 1] = lastChild.replace(aPattern, aReplacement);
		else this.children.push("".replace(aPattern, aReplacement));
		return this;
	};
	/**
	* Set the source content for a source file. This will be added to the SourceMapGenerator
	* in the sourcesContent field.
	*
	* @param aSourceFile The filename of the source file
	* @param aSourceContent The content of the source file
	*/
	SourceNode.prototype.setSourceContent = function SourceNode_setSourceContent(aSourceFile, aSourceContent) {
		this.sourceContents[util.toSetString(aSourceFile)] = aSourceContent;
	};
	/**
	* Walk over the tree of SourceNodes. The walking function is called for each
	* source file content and is passed the filename and source content.
	*
	* @param aFn The traversal function.
	*/
	SourceNode.prototype.walkSourceContents = function SourceNode_walkSourceContents(aFn) {
		for (var i = 0, len = this.children.length; i < len; i++) if (this.children[i][isSourceNode]) this.children[i].walkSourceContents(aFn);
		var sources = Object.keys(this.sourceContents);
		for (var i = 0, len = sources.length; i < len; i++) aFn(util.fromSetString(sources[i]), this.sourceContents[sources[i]]);
	};
	/**
	* Return the string representation of this source node. Walks over the tree
	* and concatenates all the various snippets together to one string.
	*/
	SourceNode.prototype.toString = function SourceNode_toString() {
		var str = "";
		this.walk(function(chunk) {
			str += chunk;
		});
		return str;
	};
	/**
	* Returns the string representation of this source node along with a source
	* map.
	*/
	SourceNode.prototype.toStringWithSourceMap = function SourceNode_toStringWithSourceMap(aArgs) {
		var generated = {
			code: "",
			line: 1,
			column: 0
		};
		var map = new SourceMapGenerator(aArgs);
		var sourceMappingActive = false;
		var lastOriginalSource = null;
		var lastOriginalLine = null;
		var lastOriginalColumn = null;
		var lastOriginalName = null;
		this.walk(function(chunk, original) {
			generated.code += chunk;
			if (original.source !== null && original.line !== null && original.column !== null) {
				if (lastOriginalSource !== original.source || lastOriginalLine !== original.line || lastOriginalColumn !== original.column || lastOriginalName !== original.name) map.addMapping({
					source: original.source,
					original: {
						line: original.line,
						column: original.column
					},
					generated: {
						line: generated.line,
						column: generated.column
					},
					name: original.name
				});
				lastOriginalSource = original.source;
				lastOriginalLine = original.line;
				lastOriginalColumn = original.column;
				lastOriginalName = original.name;
				sourceMappingActive = true;
			} else if (sourceMappingActive) {
				map.addMapping({ generated: {
					line: generated.line,
					column: generated.column
				} });
				lastOriginalSource = null;
				sourceMappingActive = false;
			}
			for (var idx = 0, length = chunk.length; idx < length; idx++) if (chunk.charCodeAt(idx) === NEWLINE_CODE) {
				generated.line++;
				generated.column = 0;
				if (idx + 1 === length) {
					lastOriginalSource = null;
					sourceMappingActive = false;
				} else if (sourceMappingActive) map.addMapping({
					source: original.source,
					original: {
						line: original.line,
						column: original.column
					},
					generated: {
						line: generated.line,
						column: generated.column
					},
					name: original.name
				});
			} else generated.column++;
		});
		this.walkSourceContents(function(sourceFile, sourceContent) {
			map.setSourceContent(sourceFile, sourceContent);
		});
		return {
			code: generated.code,
			map
		};
	};
	exports.SourceNode = SourceNode;
}));
// node_modules/source-map-js/source-map.js
var require_source_map = /* @__PURE__ */ __commonJSMin(((exports) => {
	exports.SourceMapGenerator = require_source_map_generator().SourceMapGenerator;
	exports.SourceMapConsumer = require_source_map_consumer().SourceMapConsumer;
	exports.SourceNode = require_source_node().SourceNode;
}));
// builtin:esm-external-require-url
var require_builtin_esm_external_require_url = /* @__PURE__ */ __commonJSMin(((exports, module) => {
	module.exports = m$1.default;
}));
// builtin:esm-external-require-fs
var require_builtin_esm_external_require_fs = /* @__PURE__ */ __commonJSMin(((exports, module) => {
	module.exports = m.default;
}));
// node_modules/postcss/lib/previous-map.js
var require_previous_map = /* @__PURE__ */ __commonJSMin(((exports, module) => {
	var { existsSync, readFileSync, realpathSync } = require_builtin_esm_external_require_fs();
	var { dirname, isAbsolute, join, relative, sep } = require_builtin_esm_external_require_path();
	var { SourceMapConsumer, SourceMapGenerator } = require_source_map();
	function realPath(path) {
		try {
			return realpathSync(path);
		} catch {
			return path;
		}
	}
	function fromBase64(str) {
		if (Buffer) return Buffer.from(str, "base64").toString();
		else
 /* c8 ignore next 2 */
		return window.atob(str);
	}
	var PreviousMap = class {
		constructor(css, opts) {
			if (opts.map === false) return;
			if (opts.unsafeMap) this.unsafeMap = true;
			this.loadAnnotation(css);
			this.inline = this.startWith(this.annotation, "data:");
			let prev = opts.map ? opts.map.prev : void 0;
			let text = this.loadMap(opts.from, prev);
			if (!this.mapFile && opts.from) this.mapFile = opts.from;
			if (this.mapFile) this.root = dirname(this.mapFile);
			if (text) this.text = text;
		}
		consumer() {
			if (!this.consumerCache) this.consumerCache = new SourceMapConsumer(this.json || this.text);
			return this.consumerCache;
		}
		decodeInline(text) {
			let baseCharsetUri = /^data:application\/json;charset=utf-?8;base64,/;
			let baseUri = /^data:application\/json;base64,/;
			let uriMatch = text.match(/^data:application\/json;charset=utf-?8,/) || text.match(/^data:application\/json,/);
			if (uriMatch) return decodeURIComponent(text.substr(uriMatch[0].length));
			let baseUriMatch = text.match(baseCharsetUri) || text.match(baseUri);
			if (baseUriMatch) return fromBase64(text.substr(baseUriMatch[0].length));
			let encoding = text.slice(22);
			encoding = encoding.slice(0, encoding.indexOf(","));
			throw new Error("Unsupported source map encoding " + encoding);
		}
		getAnnotationURL(sourceMapString) {
			return sourceMapString.replace(/^\/\*\s*# sourceMappingURL=/, "").trim();
		}
		isMap(map) {
			if (typeof map !== "object") return false;
			return typeof map.mappings === "string" || typeof map._mappings === "string" || Array.isArray(map.sections);
		}
		loadAnnotation(css) {
			let comments = css.match(/\/\*\s*# sourceMappingURL=/g);
			if (!comments) return;
			let start = css.lastIndexOf(comments.pop());
			let end = css.indexOf("*/", start);
			if (start > -1 && end > -1) this.annotation = this.getAnnotationURL(css.substring(start, end));
		}
		loadFile(path, cssFile, trusted) {
			if (!trusted && !this.unsafeMap) {
				if (!/\.map$/i.test(path)) return void 0;
				if (!cssFile) return void 0;
				let rel = relative(realPath(dirname(cssFile)), realPath(path));
				if (rel === ".." || rel.startsWith(".." + sep) || isAbsolute(rel)) return;
			}
			this.root = dirname(path);
			if (existsSync(path)) {
				this.mapFile = path;
				return readFileSync(path, "utf-8").toString().trim();
			}
		}
		loadMap(file, prev) {
			if (prev === false) return false;
			if (prev) {
				if (typeof prev === "string") return prev;
				else if (typeof prev === "function") {
					let prevPath = prev(file);
					if (prevPath) {
						let map = this.loadFile(prevPath, file, true);
						if (!map) throw new Error("Unable to load previous source map: " + prevPath.toString());
						return map;
					}
				} else if (prev instanceof SourceMapConsumer) return SourceMapGenerator.fromSourceMap(prev).toString();
				else if (prev instanceof SourceMapGenerator) return prev.toString();
				else if (this.isMap(prev)) return JSON.stringify(prev);
				else throw new Error("Unsupported previous source map format: " + prev.toString());
			} else if (this.inline) return this.decodeInline(this.annotation);
			else if (this.annotation) {
				let map = this.annotation;
				if (file) map = join(dirname(file), map);
				let unknown = this.loadFile(map, file, false);
				if (unknown) try {
					/* c8 ignore next 4 */
					this.json = JSON.parse(unknown.replace(/^\)]}'[^\n]*\n/, ""));
				} catch {
					return;
				}
				return unknown;
			}
		}
		startWith(string, start) {
			if (!string) return false;
			return string.substr(0, start.length) === start;
		}
		withContent() {
			return !!(this.consumer().sourcesContent && this.consumer().sourcesContent.length > 0);
		}
	};
	module.exports = PreviousMap;
	PreviousMap.default = PreviousMap;
}));
// node_modules/postcss/lib/input.js
var require_input = /* @__PURE__ */ __commonJSMin(((exports, module) => {
	var { nanoid } = require_non_secure();
	var { isAbsolute, resolve } = require_builtin_esm_external_require_path();
	var { SourceMapConsumer, SourceMapGenerator } = require_source_map();
	var { fileURLToPath, pathToFileURL } = require_builtin_esm_external_require_url();
	var CssSyntaxError = require_css_syntax_error();
	var PreviousMap = require_previous_map();
	var terminalHighlight = require_terminal_highlight();
	var lineToIndexCache = Symbol("lineToIndexCache");
	var sourceMapAvailable = Boolean(SourceMapConsumer && SourceMapGenerator);
	var pathAvailable = Boolean(resolve && isAbsolute);
	function getLineToIndex(input) {
		if (input[lineToIndexCache]) return input[lineToIndexCache];
		let lines = input.css.split("\n");
		let lineToIndex = new Array(lines.length);
		let prevIndex = 0;
		for (let i = 0, l = lines.length; i < l; i++) {
			lineToIndex[i] = prevIndex;
			prevIndex += lines[i].length + 1;
		}
		input[lineToIndexCache] = lineToIndex;
		return lineToIndex;
	}
	var Input = class {
		get from() {
			return this.file || this.id;
		}
		constructor(css, opts = {}) {
			if (css === null || typeof css === "undefined" || typeof css === "object" && !css.toString) throw new Error(`PostCSS received ${css} instead of CSS string`);
			this.css = css.toString();
			if (this.css[0] === "﻿" || this.css[0] === "￾") {
				this.hasBOM = true;
				this.css = this.css.slice(1);
			} else this.hasBOM = false;
			this.document = this.css;
			if (opts.document) this.document = opts.document.toString();
			if (opts.from) {
				if (!pathAvailable || /^\w+:\/\//.test(opts.from) || isAbsolute(opts.from)) this.file = opts.from;
				else this.file = resolve(opts.from);
			}
			if (pathAvailable && sourceMapAvailable) {
				let map = new PreviousMap(this.css, opts);
				if (map.text) {
					this.map = map;
					let file = map.consumer().file;
					if (!this.file && file) this.file = this.mapResolve(file);
				}
			}
			if (!this.file) this.id = "<input css " + nanoid(6) + ">";
			if (this.map) this.map.file = this.from;
		}
		error(message, line, column, opts = {}) {
			let endColumn, endLine, endOffset, offset, result;
			if (line && typeof line === "object") {
				let start = line;
				let end = column;
				if (typeof start.offset === "number") {
					offset = start.offset;
					let pos = this.fromOffset(offset);
					line = pos.line;
					column = pos.col;
				} else {
					line = start.line;
					column = start.column;
					offset = this.fromLineAndColumn(line, column);
				}
				if (typeof end.offset === "number") {
					endOffset = end.offset;
					let pos = this.fromOffset(endOffset);
					endLine = pos.line;
					endColumn = pos.col;
				} else {
					endLine = end.line;
					endColumn = end.column;
					endOffset = this.fromLineAndColumn(end.line, end.column);
				}
			} else if (!column) {
				offset = line;
				let pos = this.fromOffset(offset);
				line = pos.line;
				column = pos.col;
			} else offset = this.fromLineAndColumn(line, column);
			let origin = this.origin(line, column, endLine, endColumn);
			if (origin) result = new CssSyntaxError(message, origin.endLine === void 0 ? origin.line : {
				column: origin.column,
				line: origin.line
			}, origin.endLine === void 0 ? origin.column : {
				column: origin.endColumn,
				line: origin.endLine
			}, origin.source, origin.file, opts.plugin);
			else result = new CssSyntaxError(message, endLine === void 0 ? line : {
				column,
				line
			}, endLine === void 0 ? column : {
				column: endColumn,
				line: endLine
			}, this.css, this.file, opts.plugin);
			result.input = {
				column,
				endColumn,
				endLine,
				endOffset,
				line,
				offset,
				source: this.css
			};
			if (this.file) {
				if (pathToFileURL) result.input.url = pathToFileURL(this.file).toString();
				result.input.file = this.file;
			}
			return result;
		}
		fromLineAndColumn(line, column) {
			return getLineToIndex(this)[line - 1] + column - 1;
		}
		fromOffset(offset) {
			let lineToIndex = getLineToIndex(this);
			let lastLine = lineToIndex[lineToIndex.length - 1];
			let min = 0;
			if (offset >= lastLine) min = lineToIndex.length - 1;
			else {
				let max = lineToIndex.length - 2;
				let mid;
				while (min < max) {
					mid = min + (max - min >> 1);
					if (offset < lineToIndex[mid]) max = mid - 1;
					else if (offset >= lineToIndex[mid + 1]) min = mid + 1;
					else {
						min = mid;
						break;
					}
				}
			}
			return {
				col: offset - lineToIndex[min] + 1,
				line: min + 1
			};
		}
		mapResolve(file) {
			if (/^\w+:\/\//.test(file)) return file;
			return resolve(this.map.consumer().sourceRoot || this.map.root || ".", file);
		}
		origin(line, column, endLine, endColumn) {
			if (!this.map) return false;
			let consumer = this.map.consumer();
			let from = consumer.originalPositionFor({
				column: column - 1,
				line
			});
			if (!from.source) return false;
			let to;
			if (typeof endLine === "number") {
				let toPosition = consumer.originalPositionFor({
					column: endColumn - 1,
					line: endLine
				});
				if (toPosition.source) to = toPosition;
			}
			let fromUrl;
			if (isAbsolute(from.source)) fromUrl = pathToFileURL(from.source);
			else fromUrl = new URL(from.source, pathToFileURL(this.map.mapFile || resolve(".") + "/"));
			let result = {
				column: from.column + 1,
				endColumn: to && to.column + 1,
				endLine: to && to.line,
				line: from.line,
				url: fromUrl.toString()
			};
			if (fromUrl.protocol === "file:") {
				if (fileURLToPath) result.file = fileURLToPath(fromUrl);
				else
 /* c8 ignore next 2 */
				throw new Error(`file: protocol is not available in this PostCSS build`);
			}
			let source = consumer.sourceContentFor(from.source);
			if (source) result.source = source;
			return result;
		}
		toJSON() {
			let json = {};
			for (let name of [
				"hasBOM",
				"css",
				"file",
				"id"
			]) if (this[name] != null) json[name] = this[name];
			if (this.map) {
				json.map = { ...this.map };
				if (json.map.consumerCache) json.map.consumerCache = void 0;
			}
			return json;
		}
	};
	module.exports = Input;
	Input.default = Input;
	if (terminalHighlight && terminalHighlight.registerInput) terminalHighlight.registerInput(Input);
}));
// node_modules/postcss/lib/root.js
var require_root = /* @__PURE__ */ __commonJSMin(((exports, module) => {
	var Container = require_container();
	var LazyResult;
	var Processor;
	var Root = class extends Container {
		constructor(defaults) {
			super(defaults);
			this.type = "root";
			if (!this.nodes) this.nodes = [];
		}
		normalize(child, sample, type) {
			let keepBefore = /* @__PURE__ */ new Set();
			for (let node of Array.isArray(child) ? child : [child]) if (node && typeof node === "object" && !node.parent && node.raws && typeof node.raws.before !== "undefined") keepBefore.add(node.raws);
			let nodes = super.normalize(child);
			if (sample) {
				if (type === "prepend") {
					if (this.nodes.length > 1) sample.raws.before = this.nodes[1].raws.before;
					else delete sample.raws.before;
				} else if (this.first !== sample) {
					for (let node of nodes) if (!keepBefore.has(node.raws)) node.raws.before = sample.raws.before;
				}
			}
			return nodes;
		}
		removeChild(child, ignore) {
			let index = this.index(child);
			if (!ignore && index === 0 && this.nodes.length > 1) this.nodes[1].raws.before = this.nodes[index].raws.before;
			return super.removeChild(child);
		}
		toResult(opts = {}) {
			return new LazyResult(new Processor(), this, opts).stringify();
		}
	};
	Root.registerLazyResult = (dependant) => {
		LazyResult = dependant;
	};
	Root.registerProcessor = (dependant) => {
		Processor = dependant;
	};
	module.exports = Root;
	Root.default = Root;
	Container.registerRoot(Root);
}));
// node_modules/postcss/lib/list.js
var require_list = /* @__PURE__ */ __commonJSMin(((exports, module) => {
	var list = {
		comma(string) {
			return list.split(string, [","], true);
		},
		space(string) {
			return list.split(string, [
				" ",
				"\n",
				"	"
			]);
		},
		split(string, separators, last) {
			if (typeof string !== "string") return [];
			let array = [];
			let current = "";
			let split = false;
			let func = 0;
			let inQuote = false;
			let prevQuote = "";
			let escape = false;
			let inComment = false;
			for (let i = 0; i < string.length; i++) {
				let letter = string[i];
				if (inComment) {
					current += letter;
					if (letter === "*" && string[i + 1] === "/") {
						current += "/";
						i += 1;
						inComment = false;
					}
					continue;
				}
				if (escape) escape = false;
				else if (letter === "\\") escape = true;
				else if (inQuote) {
					if (letter === prevQuote) inQuote = false;
				} else if (letter === "\"" || letter === "'") {
					inQuote = true;
					prevQuote = letter;
				} else if (letter === "/" && string[i + 1] === "*") {
					current += "/*";
					i += 1;
					inComment = true;
					continue;
				} else if (letter === "(") func += 1;
				else if (letter === ")") {
					if (func > 0) func -= 1;
				} else if (func === 0) {
					if (separators.includes(letter)) split = true;
				}
				if (split) {
					let value = current.trim();
					if (last || value !== "") array.push(value);
					current = "";
					split = false;
				} else current += letter;
			}
			let value = current.trim();
			if (last || value !== "") array.push(value);
			return array;
		}
	};
	module.exports = list;
	list.default = list;
}));
// node_modules/postcss/lib/rule.js
var require_rule = /* @__PURE__ */ __commonJSMin(((exports, module) => {
	var Container = require_container();
	var list = require_list();
	var Rule = class extends Container {
		get selectors() {
			return list.comma(this.selector);
		}
		set selectors(values) {
			let match = this.selector ? this.selector.match(/,\s*/) : null;
			let sep = match ? match[0] : "," + this.raw("between", "beforeOpen");
			this.selector = values.join(sep);
		}
		constructor(defaults) {
			super(defaults);
			this.type = "rule";
			if (!this.nodes) this.nodes = [];
		}
	};
	module.exports = Rule;
	Rule.default = Rule;
	Container.registerRule(Rule);
}));
// node_modules/postcss/lib/fromJSON.js
var require_fromJSON = /* @__PURE__ */ __commonJSMin(((exports, module) => {
	var AtRule = require_at_rule();
	var Comment = require_comment();
	var Declaration = require_declaration();
	var Input = require_input();
	var PreviousMap = require_previous_map();
	var Root = require_root();
	var Rule = require_rule();
	function hydrateInputs(json, inputs) {
		if (!json.inputs) return inputs;
		return json.inputs.map((input) => {
			let inputHydrated = {
				...input,
				__proto__: Input.prototype
			};
			if (inputHydrated.map) inputHydrated.map = {
				...inputHydrated.map,
				__proto__: PreviousMap.prototype
			};
			return inputHydrated;
		});
	}
	function constructNode(json, inputs, children) {
		let defaults = { ...json };
		delete defaults.inputs;
		delete defaults.nodes;
		if (defaults.source) {
			let { inputId, ...source } = defaults.source;
			defaults.source = source;
			if (inputId != null) defaults.source.input = inputs[inputId];
		}
		let node;
		if (defaults.type === "root") node = new Root(defaults);
		else if (defaults.type === "decl") node = new Declaration(defaults);
		else if (defaults.type === "rule") node = new Rule(defaults);
		else if (defaults.type === "comment") node = new Comment(defaults);
		else if (defaults.type === "atrule") node = new AtRule(defaults);
		else throw new Error("Unknown node type: " + json.type);
		if (children) {
			node.nodes = children;
			for (let child of children) child.parent = node;
		}
		return node;
	}
	function fromJSON(json, inputs) {
		if (Array.isArray(json)) return json.map((n) => fromJSON(n));
		let result;
		let stack = [{
			childIndex: 0,
			children: [],
			inputs: hydrateInputs(json, inputs),
			json
		}];
		while (stack.length > 0) {
			let frame = stack[stack.length - 1];
			let jsonNodes = frame.json.nodes;
			if (jsonNodes && frame.childIndex < jsonNodes.length) {
				let childJson = jsonNodes[frame.childIndex];
				frame.childIndex += 1;
				stack.push({
					childIndex: 0,
					children: [],
					inputs: hydrateInputs(childJson, frame.inputs),
					json: childJson
				});
				continue;
			}
			stack.pop();
			let node = constructNode(frame.json, frame.inputs, jsonNodes ? frame.children : void 0);
			if (stack.length > 0) stack[stack.length - 1].children.push(node);
			else result = node;
		}
		return result;
	}
	module.exports = fromJSON;
	fromJSON.default = fromJSON;
}));
// node_modules/postcss/lib/map-generator.js
var require_map_generator = /* @__PURE__ */ __commonJSMin(((exports, module) => {
	var { dirname, relative, resolve, sep } = require_builtin_esm_external_require_path();
	var { SourceMapConsumer, SourceMapGenerator } = require_source_map();
	var { pathToFileURL } = require_builtin_esm_external_require_url();
	var Input = require_input();
	var sourceMapAvailable = Boolean(SourceMapConsumer && SourceMapGenerator);
	var pathAvailable = Boolean(dirname && resolve && relative && sep);
	var MapGenerator = class {
		constructor(stringify, root, opts, cssString) {
			this.stringify = stringify;
			this.mapOpts = opts.map || {};
			this.root = root;
			this.opts = opts;
			this.css = cssString;
			this.originalCSS = cssString;
			this.usesFileUrls = !this.mapOpts.from && this.mapOpts.absolute;
			this.memoizedFileURLs = /* @__PURE__ */ new Map();
			this.memoizedPaths = /* @__PURE__ */ new Map();
			this.memoizedURLs = /* @__PURE__ */ new Map();
		}
		addAnnotation() {
			let content;
			if (this.isInline()) content = "data:application/json;base64," + this.toBase64(this.map.toString());
			else if (typeof this.mapOpts.annotation === "string") content = this.mapOpts.annotation;
			else if (typeof this.mapOpts.annotation === "function") content = this.mapOpts.annotation(this.opts.to, this.root);
			else content = this.outputFile() + ".map";
			let eol = "\n";
			if (this.css.includes("\r\n")) eol = "\r\n";
			this.css += eol + "/*# sourceMappingURL=" + content + " */";
		}
		applyPrevMaps() {
			for (let prev of this.previous()) {
				let from = this.toUrl(this.path(prev.file));
				let root = prev.root || dirname(prev.file);
				let map;
				if (this.mapOpts.sourcesContent === false) {
					map = new SourceMapConsumer(prev.text);
					if (map.sourcesContent) map.sourcesContent = null;
				} else map = prev.consumer();
				this.map.applySourceMap(map, from, this.toUrl(this.path(root)));
			}
		}
		clearAnnotation() {
			if (this.mapOpts.annotation === false) return;
			if (this.root) {
				let node;
				for (let i = this.root.nodes.length - 1; i >= 0; i--) {
					node = this.root.nodes[i];
					if (node.type !== "comment") continue;
					if (node.text.startsWith("# sourceMappingURL=")) this.root.removeChild(i);
				}
			} else if (this.css) {
				let annotation = "/*# sourceMappingURL=";
				let css = "";
				let cursor = 0;
				let startIndex;
				while ((startIndex = this.css.indexOf(annotation, cursor)) !== -1) {
					let endIndex = this.css.indexOf("*/", startIndex + 21);
					if (endIndex === -1) break;
					if (endIndex + 2 === this.css.length || /[\t\n\f\r ]/.test(this.css[endIndex + 2])) while (startIndex > cursor && (this.css[startIndex - 1] === "\n" || this.css[startIndex - 1] === "\r")) startIndex--;
					css += this.css.slice(cursor, startIndex);
					cursor = endIndex + 2;
				}
				if (cursor > 0) this.css = css + this.css.slice(cursor);
			}
		}
		generate() {
			this.clearAnnotation();
			if (pathAvailable && sourceMapAvailable && this.isMap()) return this.generateMap();
			else {
				let result = "";
				this.stringify(this.root, (i) => {
					result += i;
				});
				return [result];
			}
		}
		generateMap() {
			if (this.root) this.generateString();
			else if (this.previous().length === 1) {
				let prev = this.previous()[0].consumer();
				prev.file = this.outputFile();
				this.map = SourceMapGenerator.fromSourceMap(prev, { ignoreInvalidMapping: true });
			} else {
				this.map = new SourceMapGenerator({
					file: this.outputFile(),
					ignoreInvalidMapping: true
				});
				this.map.addMapping({
					generated: {
						column: 0,
						line: 1
					},
					original: {
						column: 0,
						line: 1
					},
					source: this.opts.from ? this.toUrl(this.path(this.opts.from)) : "<no source>"
				});
			}
			if (this.isSourcesContent()) this.setSourcesContent();
			if (this.root && this.previous().length > 0) this.applyPrevMaps();
			if (this.isAnnotation()) this.addAnnotation();
			if (this.isInline()) return [this.css];
			else return [this.css, this.map];
		}
		generateString() {
			this.css = "";
			this.map = new SourceMapGenerator({
				file: this.outputFile(),
				ignoreInvalidMapping: true
			});
			let line = 1;
			let column = 1;
			let noSource = "<no source>";
			let mapping = {
				generated: {
					column: 0,
					line: 0
				},
				original: {
					column: 0,
					line: 0
				},
				source: ""
			};
			let last, lines;
			this.stringify(this.root, (str, node, type) => {
				this.css += str;
				if (node && type !== "end") {
					mapping.generated.line = line;
					mapping.generated.column = column - 1;
					if (node.source && node.source.start) {
						mapping.source = this.sourcePath(node);
						mapping.original.line = node.source.start.line;
						mapping.original.column = node.source.start.column - 1;
						this.map.addMapping(mapping);
					} else {
						mapping.source = noSource;
						mapping.original.line = 1;
						mapping.original.column = 0;
						this.map.addMapping(mapping);
					}
				}
				lines = str.match(/\n/g);
				if (lines) {
					line += lines.length;
					last = str.lastIndexOf("\n");
					column = str.length - last;
				} else column += str.length;
				if (node && type !== "start") {
					let p = node.parent || { raws: {} };
					if (!(node.type === "decl" || node.type === "atrule" && !node.nodes) || node !== p.last || p.raws.semicolon) {
						if (node.source && node.source.end) {
							mapping.source = this.sourcePath(node);
							mapping.original.line = node.source.end.line;
							mapping.original.column = node.source.end.column - 1;
							mapping.generated.line = line;
							mapping.generated.column = column - 2;
							this.map.addMapping(mapping);
						} else {
							mapping.source = noSource;
							mapping.original.line = 1;
							mapping.original.column = 0;
							mapping.generated.line = line;
							mapping.generated.column = column - 1;
							this.map.addMapping(mapping);
						}
					}
				}
			});
		}
		isAnnotation() {
			if (this.isInline()) return true;
			if (typeof this.mapOpts.annotation !== "undefined") return this.mapOpts.annotation;
			if (this.previous().length) return this.previous().some((i) => i.annotation);
			return true;
		}
		isInline() {
			if (typeof this.mapOpts.inline !== "undefined") return this.mapOpts.inline;
			let annotation = this.mapOpts.annotation;
			if (typeof annotation !== "undefined" && annotation !== true) return false;
			if (this.previous().length) return this.previous().some((i) => i.inline);
			return true;
		}
		isMap() {
			if (typeof this.opts.map !== "undefined") return !!this.opts.map;
			return this.previous().length > 0;
		}
		isSourcesContent() {
			if (typeof this.mapOpts.sourcesContent !== "undefined") return this.mapOpts.sourcesContent;
			if (this.previous().length) return this.previous().some((i) => i.withContent());
			return true;
		}
		outputFile() {
			if (this.opts.to) return this.path(this.opts.to);
			else if (this.opts.from) return this.path(this.opts.from);
			else return "to.css";
		}
		path(file) {
			if (this.mapOpts.absolute) return file;
			if (file.charCodeAt(0) === 60) return file;
			if (/^\w+:\/\//.test(file)) return file;
			let cached = this.memoizedPaths.get(file);
			if (cached) return cached;
			let from = this.opts.to ? dirname(this.opts.to) : ".";
			if (typeof this.mapOpts.annotation === "string") from = dirname(resolve(from, this.mapOpts.annotation));
			let path = relative(from, file);
			this.memoizedPaths.set(file, path);
			return path;
		}
		previous() {
			if (!this.previousMaps) {
				this.previousMaps = [];
				if (this.root) this.root.walk((node) => {
					if (node.source && node.source.input.map) {
						let map = node.source.input.map;
						if (!this.previousMaps.includes(map)) this.previousMaps.push(map);
					}
				});
				else {
					let input = new Input(this.originalCSS, this.opts);
					if (input.map) this.previousMaps.push(input.map);
				}
			}
			return this.previousMaps;
		}
		setSourcesContent() {
			let already = {};
			if (this.root) this.root.walk((node) => {
				if (node.source) {
					let from = node.source.input.from;
					if (from && !already[from]) {
						already[from] = true;
						let fromUrl = this.usesFileUrls ? this.toFileUrl(from) : this.toUrl(this.path(from));
						this.map.setSourceContent(fromUrl, node.source.input.css);
					}
				}
			});
			else if (this.css) {
				let from = this.opts.from ? this.toUrl(this.path(this.opts.from)) : "<no source>";
				this.map.setSourceContent(from, this.css);
			}
		}
		sourcePath(node) {
			if (this.mapOpts.from) return this.toUrl(this.mapOpts.from);
			else if (this.usesFileUrls) return this.toFileUrl(node.source.input.from);
			else return this.toUrl(this.path(node.source.input.from));
		}
		toBase64(str) {
			if (Buffer) return Buffer.from(str).toString("base64");
			else return window.btoa(unescape(encodeURIComponent(str)));
		}
		toFileUrl(path) {
			let cached = this.memoizedFileURLs.get(path);
			if (cached) return cached;
			if (pathToFileURL) {
				let fileURL = pathToFileURL(path).toString();
				this.memoizedFileURLs.set(path, fileURL);
				return fileURL;
			} else throw new Error("`map.absolute` option is not available in this PostCSS build");
		}
		toUrl(path) {
			let cached = this.memoizedURLs.get(path);
			if (cached) return cached;
			if (sep === "\\") path = path.replace(/\\/g, "/");
			let url = encodeURI(path).replace(/[#?]/g, encodeURIComponent);
			this.memoizedURLs.set(path, url);
			return url;
		}
	};
	module.exports = MapGenerator;
}));
// node_modules/postcss/lib/parser.js
var require_parser = /* @__PURE__ */ __commonJSMin(((exports, module) => {
	var AtRule = require_at_rule();
	var Comment = require_comment();
	var Declaration = require_declaration();
	var Root = require_root();
	var Rule = require_rule();
	var tokenizer = require_tokenize();
	var SAFE_COMMENT_NEIGHBOR = {
		empty: true,
		space: true
	};
	function findLastWithPosition(tokens) {
		for (let i = tokens.length - 1; i >= 0; i--) {
			let token = tokens[i];
			let pos = token[3] || token[2];
			if (pos) return pos;
		}
	}
	function tokensToString(tokens, from, to) {
		let result = "";
		for (let i = from; i < to; i++) result += tokens[i][1];
		return result;
	}
	var Parser = class {
		constructor(input) {
			this.input = input;
			this.root = new Root();
			this.current = this.root;
			this.spaces = "";
			this.semicolon = false;
			this.createTokenizer();
			this.root.source = {
				input,
				start: {
					column: 1,
					line: 1,
					offset: 0
				}
			};
		}
		atrule(token) {
			let node = new AtRule();
			node.name = token[1].slice(1);
			if (node.name === "") this.unnamedAtrule(node, token);
			this.init(node, token[2]);
			let type;
			let prev;
			let shift;
			let last = false;
			let open = false;
			let params = [];
			let brackets = [];
			while (!this.tokenizer.endOfFile()) {
				token = this.tokenizer.nextToken();
				type = token[0];
				if (type === "(" || type === "[") brackets.push(type === "(" ? ")" : "]");
				else if (type === "{" && brackets.length > 0) brackets.push("}");
				else if (type === brackets[brackets.length - 1]) brackets.pop();
				if (brackets.length === 0) {
					if (type === ";") {
						node.source.end = this.getPosition(token[2]);
						node.source.end.offset++;
						this.semicolon = true;
						break;
					} else if (type === "{") {
						open = true;
						break;
					} else if (type === "}") {
						if (params.length > 0) {
							shift = params.length - 1;
							prev = params[shift];
							while (prev && prev[0] === "space") prev = params[--shift];
							if (prev) {
								node.source.end = this.getPosition(prev[3] || prev[2]);
								node.source.end.offset++;
							}
						}
						this.end(token);
						break;
					} else params.push(token);
				} else params.push(token);
				if (this.tokenizer.endOfFile()) {
					last = true;
					break;
				}
			}
			node.raws.between = this.spacesAndCommentsFromEnd(params);
			if (params.length) {
				node.raws.afterName = this.spacesAndCommentsFromStart(params);
				this.raw(node, "params", params);
				if (last) {
					token = params[params.length - 1];
					node.source.end = this.getPosition(token[3] || token[2]);
					node.source.end.offset++;
					this.spaces = node.raws.between;
					node.raws.between = "";
				}
			} else {
				node.raws.afterName = "";
				node.params = "";
			}
			if (open) {
				node.nodes = [];
				this.current = node;
			}
		}
		checkMissedSemicolon(tokens) {
			let colon = this.colon(tokens);
			if (colon === false) return;
			let founded = 0;
			let token;
			for (let j = colon - 1; j >= 0; j--) {
				token = tokens[j];
				if (token[0] !== "space") {
					founded += 1;
					if (founded === 2) break;
				}
			}
			throw this.input.error("Missed semicolon", token[0] === "word" ? token[3] + 1 : token[2]);
		}
		colon(tokens) {
			let brackets = 0;
			let prev, token, type;
			for (let [i, element] of tokens.entries()) {
				token = element;
				type = token[0];
				if (type === "(") brackets += 1;
				if (type === ")") brackets -= 1;
				if (brackets === 0 && type === ":") {
					if (!prev) this.doubleColon(token);
					else if (prev[0] === "word" && prev[1] === "progid") continue;
					else return i;
				}
				prev = token;
			}
			return false;
		}
		comment(token) {
			let node = new Comment();
			this.init(node, token[2]);
			node.source.end = this.getPosition(token[3] || token[2]);
			node.source.end.offset++;
			let text = token[1].slice(2, -2);
			if (!text.trim()) {
				node.text = "";
				node.raws.left = text;
				node.raws.right = "";
			} else {
				let match = text.match(/^(\s*)([^]*\S)(\s*)$/);
				node.text = match[2];
				node.raws.left = match[1];
				node.raws.right = match[3];
			}
		}
		createTokenizer() {
			this.tokenizer = tokenizer(this.input);
		}
		decl(tokens, customProperty) {
			let node = new Declaration();
			this.init(node, tokens[0][2]);
			let last = tokens[tokens.length - 1];
			if (last[0] === ";") {
				this.semicolon = true;
				tokens.pop();
			}
			node.source.end = this.getPosition(last[3] || last[2] || findLastWithPosition(tokens));
			node.source.end.offset++;
			let start = 0;
			while (tokens[start][0] !== "word") {
				if (start === tokens.length - 1) this.unknownWord([tokens[start]]);
				start++;
			}
			node.raws.before += tokensToString(tokens, 0, start);
			node.source.start = this.getPosition(tokens[start][2]);
			let propStart = start;
			while (start < tokens.length) {
				let type = tokens[start][0];
				if (type === ":" || type === "space" || type === "comment") break;
				start++;
			}
			node.prop = tokensToString(tokens, propStart, start);
			let betweenStart = start;
			let token;
			while (start < tokens.length) {
				token = tokens[start];
				start++;
				if (token[0] === ":") break;
				if (token[0] === "word" && /\w/.test(token[1])) this.unknownWord([token]);
			}
			node.raws.between = tokensToString(tokens, betweenStart, start);
			if (node.prop[0] === "_" || node.prop[0] === "*") {
				node.raws.before += node.prop[0];
				node.prop = node.prop.slice(1);
			}
			let firstSpacesStart = start;
			while (start < tokens.length) {
				let next = tokens[start][0];
				if (next !== "space" && next !== "comment") break;
				start++;
			}
			let firstSpaces = tokens.slice(firstSpacesStart, start);
			tokens = tokens.slice(start);
			this.precheckMissedSemicolon(tokens);
			for (let i = tokens.length - 1; i >= 0; i--) {
				token = tokens[i];
				if (token[1].toLowerCase() === "!important") {
					node.important = true;
					let string = this.stringFrom(tokens, i);
					string = this.spacesFromEnd(tokens) + string;
					if (string !== " !important") node.raws.important = string;
					break;
				} else if (token[1].toLowerCase() === "important") {
					let cache = tokens.slice(0);
					let str = "";
					let bang = false;
					for (let j = i; j > 0; j--) {
						let type = cache[j][0];
						if (bang && type !== "space") break;
						let value = cache.pop()[1];
						str = value + str;
						let trimmed = value.trim();
						if (trimmed.length > 0) bang = trimmed[0] === "!";
					}
					if (bang) {
						node.important = true;
						node.raws.important = str;
						tokens = cache;
					}
				}
				if (token[0] !== "space" && token[0] !== "comment") break;
			}
			if (tokens.some((i) => i[0] !== "space" && i[0] !== "comment")) {
				node.raws.between += firstSpaces.map((i) => i[1]).join("");
				firstSpaces = [];
			}
			this.raw(node, "value", firstSpaces.concat(tokens), customProperty);
			if (node.value.includes(":") && !customProperty) this.checkMissedSemicolon(tokens);
		}
		doubleColon(token) {
			throw this.input.error("Double colon", { offset: token[2] }, { offset: token[2] + token[1].length });
		}
		emptyRule(token) {
			let node = new Rule();
			this.init(node, token[2]);
			node.selector = "";
			node.raws.between = "";
			this.current = node;
		}
		end(token) {
			if (this.current.nodes && this.current.nodes.length) this.current.raws.semicolon = this.semicolon;
			this.semicolon = false;
			this.current.raws.after = (this.current.raws.after || "") + this.spaces;
			this.spaces = "";
			if (this.current.parent) {
				this.current.source.end = this.getPosition(token[2]);
				this.current.source.end.offset++;
				this.current = this.current.parent;
			} else this.unexpectedClose(token);
		}
		endFile() {
			if (this.current.parent) this.unclosedBlock();
			if (this.current.nodes && this.current.nodes.length) this.current.raws.semicolon = this.semicolon;
			this.current.raws.after = (this.current.raws.after || "") + this.spaces;
			this.root.source.end = this.getPosition(this.tokenizer.position());
		}
		freeSemicolon(token) {
			this.spaces += token[1];
			if (this.current.nodes) {
				let prev = this.current.nodes[this.current.nodes.length - 1];
				if (prev && prev.type === "rule" && !prev.raws.ownSemicolon) {
					prev.raws.ownSemicolon = this.spaces;
					this.spaces = "";
					prev.source.end = this.getPosition(token[2]);
					prev.source.end.offset++;
				}
			}
		}
		getPosition(offset) {
			let pos = this.input.fromOffset(offset);
			return {
				column: pos.col,
				line: pos.line,
				offset
			};
		}
		init(node, offset) {
			this.current.push(node);
			node.source = {
				input: this.input,
				start: this.getPosition(offset)
			};
			node.raws.before = this.spaces;
			this.spaces = "";
			if (node.type !== "comment") this.semicolon = false;
		}
		other(start) {
			let end = false;
			let type = null;
			let colon = false;
			let bracket = null;
			let brackets = [];
			let customProperty = start[1].startsWith("--");
			let tokens = [];
			let token = start;
			while (token) {
				type = token[0];
				tokens.push(token);
				if (type === "(" || type === "[") {
					if (!bracket) bracket = token;
					brackets.push(type === "(" ? ")" : "]");
				} else if (customProperty && colon && type === "{") {
					if (!bracket) bracket = token;
					brackets.push("}");
				} else if (brackets.length === 0) {
					if (type === ";") {
						if (colon) {
							this.decl(tokens, customProperty);
							return;
						} else break;
					} else if (type === "{") {
						this.rule(tokens);
						return;
					} else if (type === "}") {
						this.tokenizer.back(tokens.pop());
						end = true;
						break;
					} else if (type === ":") colon = true;
				} else if (type === brackets[brackets.length - 1]) {
					brackets.pop();
					if (brackets.length === 0) bracket = null;
				}
				token = this.tokenizer.nextToken();
			}
			if (this.tokenizer.endOfFile()) end = true;
			if (brackets.length > 0) this.unclosedBracket(bracket);
			if (end && colon) {
				if (!customProperty) while (tokens.length) {
					token = tokens[tokens.length - 1][0];
					if (token !== "space" && token !== "comment") break;
					this.tokenizer.back(tokens.pop());
				}
				this.decl(tokens, customProperty);
			} else this.unknownWord(tokens);
		}
		parse() {
			let token;
			while (!this.tokenizer.endOfFile()) {
				token = this.tokenizer.nextToken();
				switch (token[0]) {
					case "space":
						this.spaces += token[1];
						break;
					case ";":
						this.freeSemicolon(token);
						break;
					case "}":
						this.end(token);
						break;
					case "comment":
						this.comment(token);
						break;
					case "at-word":
						this.atrule(token);
						break;
					case "{":
						this.emptyRule(token);
						break;
					default: this.other(token);
				}
			}
			this.endFile();
		}
		precheckMissedSemicolon() {}
		raw(node, prop, tokens, customProperty) {
			let token, type;
			let length = tokens.length;
			let value = "";
			let last = "";
			let clean = true;
			let next, prev;
			for (let i = 0; i < length; i += 1) {
				token = tokens[i];
				type = token[0];
				if (type === "space" && i === length - 1 && !customProperty) clean = false;
				else if (type === "comment") {
					prev = tokens[i - 1] ? tokens[i - 1][0] : "empty";
					next = tokens[i + 1] ? tokens[i + 1][0] : "empty";
					if (!SAFE_COMMENT_NEIGHBOR[prev] && !SAFE_COMMENT_NEIGHBOR[next]) {
						if (last === ",") clean = false;
						else {
							value += token[1];
							last = token[1].slice(-1);
						}
					} else clean = false;
				} else {
					value += token[1];
					last = token[1].slice(-1);
				}
			}
			if (!clean) {
				let raw = tokens.reduce((all, i) => all + i[1], "");
				node.raws[prop] = {
					raw,
					value
				};
			}
			node[prop] = value;
		}
		rule(tokens) {
			tokens.pop();
			let node = new Rule();
			this.init(node, tokens[0][2]);
			node.raws.between = this.spacesAndCommentsFromEnd(tokens);
			this.raw(node, "selector", tokens);
			this.current = node;
		}
		spacesAndCommentsFromEnd(tokens) {
			let lastTokenType;
			let spaces = "";
			while (tokens.length) {
				lastTokenType = tokens[tokens.length - 1][0];
				if (lastTokenType !== "space" && lastTokenType !== "comment") break;
				spaces = tokens.pop()[1] + spaces;
			}
			return spaces;
		}
		spacesAndCommentsFromStart(tokens) {
			let next;
			let spaces = "";
			while (tokens.length) {
				next = tokens[0][0];
				if (next !== "space" && next !== "comment") break;
				spaces += tokens.shift()[1];
			}
			return spaces;
		}
		spacesFromEnd(tokens) {
			let lastTokenType;
			let spaces = "";
			while (tokens.length) {
				lastTokenType = tokens[tokens.length - 1][0];
				if (lastTokenType !== "space") break;
				spaces = tokens.pop()[1] + spaces;
			}
			return spaces;
		}
		stringFrom(tokens, from) {
			let result = "";
			for (let i = from; i < tokens.length; i++) result += tokens[i][1];
			tokens.splice(from, tokens.length - from);
			return result;
		}
		unclosedBlock() {
			let pos = this.current.source.start;
			throw this.input.error("Unclosed block", pos.line, pos.column);
		}
		unclosedBracket(bracket) {
			throw this.input.error("Unclosed bracket", { offset: bracket[2] }, { offset: bracket[2] + 1 });
		}
		unexpectedClose(token) {
			throw this.input.error("Unexpected }", { offset: token[2] }, { offset: token[2] + 1 });
		}
		unknownWord(tokens) {
			throw this.input.error("Unknown word " + tokens[0][1], { offset: tokens[0][2] }, { offset: tokens[0][2] + tokens[0][1].length });
		}
		unnamedAtrule(node, token) {
			throw this.input.error("At-rule without name", { offset: token[2] }, { offset: token[2] + token[1].length });
		}
	};
	module.exports = Parser;
}));
// node_modules/postcss/lib/parse.js
var require_parse = /* @__PURE__ */ __commonJSMin(((exports, module) => {
	var Container = require_container();
	var Input = require_input();
	var Parser = require_parser();
	function parse(css, opts) {
		let parser = new Parser(new Input(css, opts));
		try {
			parser.parse();
		} catch (e) {
			throw e;
		}
		return parser.root;
	}
	module.exports = parse;
	parse.default = parse;
	Container.registerParse(parse);
}));
// node_modules/postcss/lib/warning.js
var require_warning = /* @__PURE__ */ __commonJSMin(((exports, module) => {
	var Container = require_container();
	var { my } = require_symbols();
	var Warning = class {
		constructor(text, opts = {}) {
			this.type = "warning";
			this.text = text;
			if (opts.node && opts.node.source) {
				if (!opts.node[my]) Container.rebuild(opts.node);
				let range = opts.node.rangeBy(opts);
				this.line = range.start.line;
				this.column = range.start.column;
				this.endLine = range.end.line;
				this.endColumn = range.end.column;
			}
			for (let opt in opts) this[opt] = opts[opt];
		}
		toString() {
			if (this.node) return this.node.error(this.text, {
				index: this.index,
				plugin: this.plugin,
				start: this.start,
				word: this.word
			}).message;
			if (this.plugin) return this.plugin + ": " + this.text;
			return this.text;
		}
	};
	module.exports = Warning;
	Warning.default = Warning;
}));
// node_modules/postcss/lib/result.js
var require_result = /* @__PURE__ */ __commonJSMin(((exports, module) => {
	var Warning = require_warning();
	var Result = class {
		get content() {
			return this.css;
		}
		constructor(processor, root, opts) {
			this.processor = processor;
			this.messages = [];
			this.root = root;
			this.opts = opts;
			this.css = "";
			this.map = void 0;
		}
		toString() {
			return this.css;
		}
		warn(text, opts = {}) {
			if (!opts.plugin) {
				if (this.lastPlugin && this.lastPlugin.postcssPlugin) opts.plugin = this.lastPlugin.postcssPlugin;
			}
			let warning = new Warning(text, opts);
			this.messages.push(warning);
			return warning;
		}
		warnings() {
			return this.messages.filter((i) => i.type === "warning");
		}
	};
	module.exports = Result;
	Result.default = Result;
}));
// node_modules/postcss/lib/warn-once.js
var require_warn_once = /* @__PURE__ */ __commonJSMin(((exports, module) => {
	var printed = {};
	module.exports = function warnOnce(message) {
		if (printed[message]) return;
		printed[message] = true;
		if (typeof console !== "undefined" && console.warn) console.warn(message);
	};
}));
// node_modules/postcss/lib/lazy-result.js
var require_lazy_result = /* @__PURE__ */ __commonJSMin(((exports, module) => {
	var Container = require_container();
	var Document = require_document();
	var MapGenerator = require_map_generator();
	var parse = require_parse();
	var Result = require_result();
	var Root = require_root();
	var stringify = require_stringify();
	var { isClean, my } = require_symbols();
	require_warn_once();
	var TYPE_TO_CLASS_NAME = {
		atrule: "AtRule",
		comment: "Comment",
		decl: "Declaration",
		document: "Document",
		root: "Root",
		rule: "Rule"
	};
	var PLUGIN_PROPS = {
		AtRule: true,
		AtRuleExit: true,
		Comment: true,
		CommentExit: true,
		Declaration: true,
		DeclarationExit: true,
		Document: true,
		DocumentExit: true,
		Once: true,
		OnceExit: true,
		postcssPlugin: true,
		prepare: true,
		Root: true,
		RootExit: true,
		Rule: true,
		RuleExit: true
	};
	var NOT_VISITORS = {
		Once: true,
		postcssPlugin: true,
		prepare: true
	};
	var CHILDREN = 0;
	function isPromise(obj) {
		return typeof obj === "object" && typeof obj.then === "function";
	}
	function getEvents(node) {
		let key = false;
		let type = TYPE_TO_CLASS_NAME[node.type];
		if (node.type === "decl") key = node.prop.toLowerCase();
		else if (node.type === "atrule") key = node.name.toLowerCase();
		if (key && node.append) return [
			type,
			type + "-" + key,
			CHILDREN,
			type + "Exit",
			type + "Exit-" + key
		];
		else if (key) return [
			type,
			type + "-" + key,
			type + "Exit",
			type + "Exit-" + key
		];
		else if (node.append) return [
			type,
			CHILDREN,
			type + "Exit"
		];
		else return [type, type + "Exit"];
	}
	function toStack(node) {
		let events;
		if (node.type === "document") events = [
			"Document",
			CHILDREN,
			"DocumentExit"
		];
		else if (node.type === "root") events = [
			"Root",
			CHILDREN,
			"RootExit"
		];
		else events = getEvents(node);
		return {
			eventIndex: 0,
			events,
			iterator: 0,
			node,
			visitorIndex: 0,
			visitors: []
		};
	}
	function cleanMarks(node) {
		let stack = [node];
		while (stack.length > 0) {
			let next = stack.pop();
			next[isClean] = false;
			if (next.nodes) for (let i of next.nodes) stack.push(i);
		}
		return node;
	}
	var postcss = {};
	var LazyResult = class LazyResult {
		get content() {
			return this.stringify().content;
		}
		get css() {
			return this.stringify().css;
		}
		get map() {
			return this.stringify().map;
		}
		get messages() {
			return this.sync().messages;
		}
		get opts() {
			return this.result.opts;
		}
		get processor() {
			return this.result.processor;
		}
		get root() {
			return this.sync().root;
		}
		get [Symbol.toStringTag]() {
			return "LazyResult";
		}
		constructor(processor, css, opts) {
			this.stringified = false;
			this.processed = false;
			let root;
			if (typeof css === "object" && css !== null && (css.type === "root" || css.type === "document")) root = cleanMarks(css);
			else if (css instanceof LazyResult || css instanceof Result) {
				root = cleanMarks(css.root);
				if (css.map) {
					if (typeof opts.map === "undefined") opts.map = {};
					if (!opts.map.inline) opts.map.inline = false;
					opts.map.prev = css.map;
				}
			} else {
				let parser = parse;
				if (opts.syntax) parser = opts.syntax.parse;
				if (opts.parser) parser = opts.parser;
				if (parser.parse) parser = parser.parse;
				try {
					root = parser(css, opts);
				} catch (error) {
					this.processed = true;
					this.error = error;
				}
				if (root && !root[my])
 /* c8 ignore next 2 */
				Container.rebuild(root);
			}
			this.result = new Result(processor, root, opts);
			this.helpers = {
				...postcss,
				postcss,
				result: this.result
			};
			this.plugins = this.processor.plugins.map((plugin) => {
				if (typeof plugin === "object" && plugin.prepare) return {
					...plugin,
					...plugin.prepare(this.result)
				};
				else return plugin;
			});
		}
		async() {
			if (this.error) return Promise.reject(this.error);
			if (this.processed) return Promise.resolve(this.result);
			if (!this.processing) this.processing = this.runAsync();
			return this.processing;
		}
		catch(onRejected) {
			return this.async().catch(onRejected);
		}
		finally(onFinally) {
			return this.async().finally(onFinally);
		}
		getAsyncError() {
			throw new Error("Use process(css).then(cb) to work with async plugins");
		}
		handleError(error, node) {
			let plugin = this.result.lastPlugin;
			try {
				if (node) node.addToError(error);
				this.error = error;
				if (error.name === "CssSyntaxError" && !error.plugin) {
					error.plugin = plugin.postcssPlugin;
					error.setMessage();
				} else if (plugin.postcssVersion) {}
			} catch (err) {
				/* c8 ignore next 3 */
				if (console && console.error) console.error(err);
			}
			return error;
		}
		prepareVisitors() {
			this.listeners = {};
			let add = (plugin, type, cb) => {
				if (!this.listeners[type]) this.listeners[type] = [];
				this.listeners[type].push([plugin, cb]);
			};
			for (let plugin of this.plugins) if (typeof plugin === "object") for (let event in plugin) {
				if (!PLUGIN_PROPS[event] && /^[A-Z]/.test(event)) throw new Error(`Unknown event ${event} in ${plugin.postcssPlugin}. Try to update PostCSS (${this.processor.version} now).`);
				if (!NOT_VISITORS[event]) {
					if (typeof plugin[event] === "object") for (let filter in plugin[event]) if (filter === "*") add(plugin, event, plugin[event][filter]);
					else add(plugin, event + "-" + filter.toLowerCase(), plugin[event][filter]);
					else if (typeof plugin[event] === "function") add(plugin, event, plugin[event]);
				}
			}
			this.hasListener = Object.keys(this.listeners).length > 0;
		}
		async runAsync() {
			this.plugin = 0;
			for (let i = 0; i < this.plugins.length; i++) {
				let plugin = this.plugins[i];
				let promise = this.runOnRoot(plugin);
				if (isPromise(promise)) try {
					await promise;
				} catch (error) {
					throw this.handleError(error);
				}
			}
			this.prepareVisitors();
			if (this.hasListener) {
				let root = this.result.root;
				while (!root[isClean]) {
					root[isClean] = true;
					let stack = [toStack(root)];
					while (stack.length > 0) {
						let promise = this.visitTick(stack);
						if (isPromise(promise)) try {
							await promise;
						} catch (e) {
							let node = stack[stack.length - 1].node;
							throw this.handleError(e, node);
						}
					}
				}
				if (this.listeners.OnceExit) for (let [plugin, visitor] of this.listeners.OnceExit) {
					this.result.lastPlugin = plugin;
					try {
						if (root.type === "document") {
							let roots = root.nodes.map((subRoot) => visitor(subRoot, this.helpers));
							await Promise.all(roots);
						} else await visitor(root, this.helpers);
					} catch (e) {
						throw this.handleError(e);
					}
				}
			}
			this.processed = true;
			return this.stringify();
		}
		runOnRoot(plugin) {
			this.result.lastPlugin = plugin;
			try {
				if (typeof plugin === "object" && plugin.Once) {
					if (this.result.root.type === "document") {
						let roots = this.result.root.nodes.map((root) => plugin.Once(root, this.helpers));
						if (isPromise(roots[0])) return Promise.all(roots);
						return roots;
					}
					return plugin.Once(this.result.root, this.helpers);
				} else if (typeof plugin === "function") return plugin(this.result.root, this.result);
			} catch (error) {
				throw this.handleError(error);
			}
		}
		stringify() {
			if (this.error) throw this.error;
			if (this.stringified) return this.result;
			this.stringified = true;
			this.sync();
			let opts = this.result.opts;
			let str = stringify;
			if (opts.syntax) str = opts.syntax.stringify;
			if (opts.stringifier) str = opts.stringifier;
			if (str.stringify) str = str.stringify;
			let rootSource = this.result.root.source;
			if (opts.map === void 0 && !(rootSource && rootSource.input && rootSource.input.map)) {
				let result = "";
				str(this.result.root, (i) => {
					result += i;
				});
				this.result.css = result;
				return this.result;
			}
			let data = new MapGenerator(str, this.result.root, this.result.opts).generate();
			this.result.css = data[0];
			this.result.map = data[1];
			return this.result;
		}
		sync() {
			if (this.error) throw this.error;
			if (this.processed) return this.result;
			this.processed = true;
			if (this.processing) throw this.getAsyncError();
			for (let plugin of this.plugins) if (isPromise(this.runOnRoot(plugin))) throw this.getAsyncError();
			this.prepareVisitors();
			if (this.hasListener) {
				let root = this.result.root;
				while (!root[isClean]) {
					root[isClean] = true;
					this.walkSync(root);
				}
				if (this.listeners.OnceExit) {
					if (root.type === "document") for (let subRoot of root.nodes) this.visitSync(this.listeners.OnceExit, subRoot);
					else this.visitSync(this.listeners.OnceExit, root);
				}
			}
			return this.result;
		}
		then(onFulfilled, onRejected) {
			return this.async().then(onFulfilled, onRejected);
		}
		toString() {
			return this.css;
		}
		visitSync(visitors, node) {
			for (let [plugin, visitor] of visitors) {
				this.result.lastPlugin = plugin;
				let promise;
				try {
					promise = visitor(node, this.helpers);
				} catch (e) {
					throw this.handleError(e, node.proxyOf);
				}
				if (node.type !== "root" && node.type !== "document" && !node.parent) return true;
				if (isPromise(promise)) throw this.getAsyncError();
			}
		}
		visitTick(stack) {
			let visit = stack[stack.length - 1];
			let { node, visitors } = visit;
			if (node.type !== "root" && node.type !== "document" && !node.parent) {
				stack.pop();
				return;
			}
			if (visitors.length > 0 && visit.visitorIndex < visitors.length) {
				let [plugin, visitor] = visitors[visit.visitorIndex];
				visit.visitorIndex += 1;
				if (visit.visitorIndex === visitors.length) {
					visit.visitors = [];
					visit.visitorIndex = 0;
				}
				this.result.lastPlugin = plugin;
				try {
					return visitor(node.toProxy(), this.helpers);
				} catch (e) {
					throw this.handleError(e, node);
				}
			}
			if (visit.iterator !== 0) {
				let iterator = visit.iterator;
				if (visit.descending) {
					visit.descending = false;
					node.indexes[iterator] += 1;
				}
				let child;
				while (child = node.nodes[node.indexes[iterator]]) {
					if (!child[isClean]) {
						child[isClean] = true;
						visit.descending = true;
						stack.push(toStack(child));
						return;
					}
					node.indexes[iterator] += 1;
				}
				visit.iterator = 0;
				delete node.indexes[iterator];
			}
			let events = visit.events;
			while (visit.eventIndex < events.length) {
				let event = events[visit.eventIndex];
				visit.eventIndex += 1;
				if (event === CHILDREN) {
					if (node.nodes && node.nodes.length) {
						node[isClean] = true;
						visit.iterator = node.getIterator();
					}
					return;
				} else if (this.listeners[event]) {
					visit.visitors = this.listeners[event];
					return;
				}
			}
			stack.pop();
		}
		walkSync(node) {
			node[isClean] = true;
			let stack = [{
				eventIndex: 0,
				events: getEvents(node),
				iterator: 0,
				node
			}];
			while (stack.length > 0) {
				let visit = stack[stack.length - 1];
				let visitNode = visit.node;
				if (visit.iterator !== 0) {
					let iterator = visit.iterator;
					if (visit.descending) {
						visit.descending = false;
						visitNode.indexes[iterator] += 1;
					}
					let child;
					let descended = false;
					while (child = visitNode.nodes[visitNode.indexes[iterator]]) {
						if (!child[isClean]) {
							child[isClean] = true;
							visit.descending = true;
							stack.push({
								eventIndex: 0,
								events: getEvents(child),
								iterator: 0,
								node: child
							});
							descended = true;
							break;
						}
						visitNode.indexes[iterator] += 1;
					}
					if (descended) continue;
					visit.iterator = 0;
					delete visitNode.indexes[iterator];
				}
				if (visit.eventIndex < visit.events.length) {
					let event = visit.events[visit.eventIndex];
					visit.eventIndex += 1;
					if (event === CHILDREN) {
						if (visitNode.nodes && visitNode.nodes.length) visit.iterator = visitNode.getIterator();
					} else {
						let visitors = this.listeners[event];
						if (visitors) {
							if (this.visitSync(visitors, visitNode.toProxy())) stack.pop();
						}
					}
					continue;
				}
				stack.pop();
			}
		}
		warnings() {
			return this.sync().warnings();
		}
	};
	LazyResult.registerPostcss = (dependant) => {
		postcss = dependant;
	};
	module.exports = LazyResult;
	LazyResult.default = LazyResult;
	Root.registerLazyResult(LazyResult);
	Document.registerLazyResult(LazyResult);
}));
// node_modules/postcss/lib/no-work-result.js
var require_no_work_result = /* @__PURE__ */ __commonJSMin(((exports, module) => {
	var MapGenerator = require_map_generator();
	var parse = require_parse();
	var Result = require_result();
	var stringify = require_stringify();
	require_warn_once();
	var NoWorkResult = class {
		get content() {
			return this.result.css;
		}
		get css() {
			return this.result.css;
		}
		get map() {
			return this.result.map;
		}
		get messages() {
			return [];
		}
		get opts() {
			return this.result.opts;
		}
		get processor() {
			return this.result.processor;
		}
		get root() {
			if (this._root) return this._root;
			let root;
			let parser = parse;
			try {
				root = parser(this._css, this._opts);
			} catch (error) {
				this.error = error;
			}
			if (this.error) throw this.error;
			else {
				this._root = root;
				return root;
			}
		}
		get [Symbol.toStringTag]() {
			return "NoWorkResult";
		}
		constructor(processor, css, opts) {
			css = css.toString();
			this.stringified = false;
			this._processor = processor;
			this._css = css;
			this._opts = opts;
			this._map = void 0;
			let str = stringify;
			this.result = new Result(this._processor, void 0, this._opts);
			this.result.css = css;
			let self = this;
			Object.defineProperty(this.result, "root", { get() {
				return self.root;
			} });
			let map = new MapGenerator(str, void 0, this._opts, css);
			if (map.isMap()) {
				let [generatedCSS, generatedMap] = map.generate();
				if (generatedCSS) this.result.css = generatedCSS;
				if (generatedMap) this.result.map = generatedMap;
			} else {
				map.clearAnnotation();
				this.result.css = map.css;
			}
		}
		async() {
			if (this.error) return Promise.reject(this.error);
			return Promise.resolve(this.result);
		}
		catch(onRejected) {
			return this.async().catch(onRejected);
		}
		finally(onFinally) {
			return this.async().finally(onFinally);
		}
		sync() {
			if (this.error) throw this.error;
			return this.result;
		}
		then(onFulfilled, onRejected) {
			return this.async().then(onFulfilled, onRejected);
		}
		toString() {
			return this._css;
		}
		warnings() {
			return [];
		}
	};
	module.exports = NoWorkResult;
	NoWorkResult.default = NoWorkResult;
}));
// node_modules/postcss/lib/processor.js
var require_processor = /* @__PURE__ */ __commonJSMin(((exports, module) => {
	var Document = require_document();
	var LazyResult = require_lazy_result();
	var NoWorkResult = require_no_work_result();
	var Root = require_root();
	var Processor = class {
		constructor(plugins = []) {
			this.version = "8.5.34";
			this.plugins = this.normalize(plugins);
		}
		normalize(plugins) {
			let normalized = [];
			for (let i of plugins) {
				if (i.postcss === true) i = i();
				else if (i.postcss) i = i.postcss;
				if (typeof i === "object" && Array.isArray(i.plugins)) normalized = normalized.concat(i.plugins);
				else if (typeof i === "object" && i.postcssPlugin) normalized.push(i);
				else if (typeof i === "function") normalized.push(i);
				else if (typeof i === "object" && (i.parse || i.stringify)) {} else throw new Error(i + " is not a PostCSS plugin");
			}
			return normalized;
		}
		process(css, opts = {}) {
			if (!this.plugins.length && !opts.parser && !opts.stringifier && !opts.syntax) return new NoWorkResult(this, css, opts);
			else return new LazyResult(this, css, opts);
		}
		use(plugin) {
			this.plugins = this.plugins.concat(this.normalize([plugin]));
			return this;
		}
	};
	module.exports = Processor;
	Processor.default = Processor;
	Root.registerProcessor(Processor);
	Document.registerProcessor(Processor);
}));
// node_modules/postcss/lib/postcss.js
var require_postcss = /* @__PURE__ */ __commonJSMin(((exports, module) => {
	var AtRule = require_at_rule();
	var Comment = require_comment();
	var Container = require_container();
	var CssSyntaxError = require_css_syntax_error();
	var Declaration = require_declaration();
	var Document = require_document();
	var fromJSON = require_fromJSON();
	var Input = require_input();
	var LazyResult = require_lazy_result();
	var list = require_list();
	var Node = require_node();
	var parse = require_parse();
	var Processor = require_processor();
	var Result = require_result();
	var Root = require_root();
	var Rule = require_rule();
	var stringify = require_stringify();
	var Warning = require_warning();
	function postcss(...plugins) {
		if (plugins.length === 1 && Array.isArray(plugins[0])) plugins = plugins[0];
		return new Processor(plugins);
	}
	postcss.plugin = function plugin(name, initializer) {
		let warningPrinted = false;
		function creator(...args) {
			if (console && console.warn && !warningPrinted) {
				warningPrinted = true;
				console.warn(name + ": postcss.plugin was deprecated. Migration guide:\nhttps://evilmartians.com/chronicles/postcss-8-plugin-migration");
				if (process.env.LANG && process.env.LANG.startsWith("zh"))
 /* c8 ignore next 7 */
				console.warn(name + ": 里面 postcss.plugin 被弃用. 迁移指南:\nhttps://www.w3ctech.com/topic/2226");
			}
			let transformer = initializer(...args);
			transformer.postcssPlugin = name;
			transformer.postcssVersion = new Processor().version;
			return transformer;
		}
		let cache;
		Object.defineProperty(creator, "postcss", { get() {
			if (!cache) cache = creator();
			return cache;
		} });
		creator.process = function(css, processOpts, pluginOpts) {
			return postcss([creator(pluginOpts)]).process(css, processOpts);
		};
		return creator;
	};
	postcss.stringify = stringify;
	postcss.parse = parse;
	postcss.fromJSON = fromJSON;
	postcss.list = list;
	postcss.comment = (defaults) => new Comment(defaults);
	postcss.atRule = (defaults) => new AtRule(defaults);
	postcss.decl = (defaults) => new Declaration(defaults);
	postcss.rule = (defaults) => new Rule(defaults);
	postcss.root = (defaults) => new Root(defaults);
	postcss.document = (defaults) => new Document(defaults);
	postcss.CssSyntaxError = CssSyntaxError;
	postcss.Declaration = Declaration;
	postcss.Container = Container;
	postcss.Processor = Processor;
	postcss.Document = Document;
	postcss.Comment = Comment;
	postcss.Warning = Warning;
	postcss.AtRule = AtRule;
	postcss.Result = Result;
	postcss.Input = Input;
	postcss.Rule = Rule;
	postcss.Root = Root;
	postcss.Node = Node;
	LazyResult.registerPostcss(postcss);
	module.exports = postcss;
	postcss.default = postcss;
}));
// node_modules/dayjs/dayjs.min.js
var require_dayjs_min = /* @__PURE__ */ __commonJSMin(((exports, module, this$1) => {
	var define;
	(function(t, e) {
		"object" == typeof exports && "undefined" != typeof module ? module.exports = e() : "function" == typeof define && define.amd ? define(e) : (t = "undefined" != typeof globalThis ? globalThis : t || self).dayjs = e();
	})(this$1, (function() {
		"use strict";
		var t = 1e3, e = 6e4, n = 36e5, r = "millisecond", i = "second", s = "minute", u = "hour", a = "day", o = "week", c = "month", f = "quarter", h = "year", d = "date", l = "Invalid Date", $ = /^(\d{4})[-/]?(\d{1,2})?[-/]?(\d{0,2})[Tt\s]*(\d{1,2})?:?(\d{1,2})?:?(\d{1,2})?[.:]?(\d+)?$/, y = /\[([^\]]+)]|YYYY|YY|M{1,4}|D{1,2}|d{1,4}|H{1,2}|h{1,2}|a|A|m{1,2}|s{1,2}|Z{1,2}|SSS/g, M = {
			name: "en",
			weekdays: "Sunday_Monday_Tuesday_Wednesday_Thursday_Friday_Saturday".split("_"),
			months: "January_February_March_April_May_June_July_August_September_October_November_December".split("_"),
			ordinal: function(t) {
				var e = [
					"th",
					"st",
					"nd",
					"rd"
				], n = t % 100;
				return "[" + t + (e[(n - 20) % 10] || e[n] || e[0]) + "]";
			}
		}, m = function(t, e, n) {
			var r = String(t);
			return !r || r.length >= e ? t : "" + Array(e + 1 - r.length).join(n) + t;
		}, v = {
			s: m,
			z: function(t) {
				var e = -t.utcOffset(), n = Math.abs(e), r = Math.floor(n / 60), i = n % 60;
				return (e <= 0 ? "+" : "-") + m(r, 2, "0") + ":" + m(i, 2, "0");
			},
			m: function t(e, n) {
				if (e.date() < n.date()) return -t(n, e);
				var r = 12 * (n.year() - e.year()) + (n.month() - e.month()), i = e.clone().add(r, c), s = n - i < 0, u = e.clone().add(r + (s ? -1 : 1), c);
				return +(-(r + (n - i) / (s ? i - u : u - i)) || 0);
			},
			a: function(t) {
				return t < 0 ? Math.ceil(t) || 0 : Math.floor(t);
			},
			p: function(t) {
				return {
					M: c,
					y: h,
					w: o,
					d: a,
					D: d,
					h: u,
					m: s,
					s: i,
					ms: r,
					Q: f
				}[t] || String(t || "").toLowerCase().replace(/s$/, "");
			},
			u: function(t) {
				return void 0 === t;
			}
		}, g = "en", D = {};
		D[g] = M;
		var p = "$isDayjsObject", S = function(t) {
			return t instanceof _ || !(!t || !t[p]);
		}, w = function t(e, n, r) {
			var i;
			if (!e) return g;
			if ("string" == typeof e) {
				var s = e.toLowerCase();
				D[s] && (i = s), n && (D[s] = n, i = s);
				var u = e.split("-");
				if (!i && u.length > 1) return t(u[0]);
			} else {
				var a = e.name;
				D[a] = e, i = a;
			}
			return !r && i && (g = i), i || !r && g;
		}, O = function(t, e) {
			if (S(t)) return t.clone();
			var n = "object" == typeof e ? e : {};
			return n.date = t, n.args = arguments, new _(n);
		}, b = v;
		b.l = w, b.i = S, b.w = function(t, e) {
			return O(t, {
				locale: e.$L,
				utc: e.$u,
				x: e.$x,
				$offset: e.$offset
			});
		};
		var _ = function() {
			function M(t) {
				this.$L = w(t.locale, null, !0), this.parse(t), this.$x = this.$x || t.x || {}, this[p] = !0;
			}
			var m = M.prototype;
			return m.parse = function(t) {
				this.$d = function(t) {
					var e = t.date, n = t.utc;
					if (null === e) return /* @__PURE__ */ new Date(NaN);
					if (b.u(e)) return /* @__PURE__ */ new Date();
					if (e instanceof Date) return new Date(e);
					if ("string" == typeof e && !/Z$/i.test(e)) {
						var r = e.match($);
						if (r) {
							var i = r[2] - 1 || 0, s = (r[7] || "0").substring(0, 3);
							return n ? new Date(Date.UTC(r[1], i, r[3] || 1, r[4] || 0, r[5] || 0, r[6] || 0, s)) : new Date(r[1], i, r[3] || 1, r[4] || 0, r[5] || 0, r[6] || 0, s);
						}
					}
					return new Date(e);
				}(t), this.init();
			}, m.init = function() {
				var t = this.$d;
				this.$y = t.getFullYear(), this.$M = t.getMonth(), this.$D = t.getDate(), this.$W = t.getDay(), this.$H = t.getHours(), this.$m = t.getMinutes(), this.$s = t.getSeconds(), this.$ms = t.getMilliseconds();
			}, m.$utils = function() {
				return b;
			}, m.isValid = function() {
				return !(this.$d.toString() === l);
			}, m.isSame = function(t, e) {
				var n = O(t);
				return this.startOf(e) <= n && n <= this.endOf(e);
			}, m.isAfter = function(t, e) {
				return O(t) < this.startOf(e);
			}, m.isBefore = function(t, e) {
				return this.endOf(e) < O(t);
			}, m.$g = function(t, e, n) {
				return b.u(t) ? this[e] : this.set(n, t);
			}, m.unix = function() {
				return Math.floor(this.valueOf() / 1e3);
			}, m.valueOf = function() {
				return this.$d.getTime();
			}, m.startOf = function(t, e) {
				var n = this, r = !!b.u(e) || e, f = b.p(t), l = function(t, e) {
					var i = b.w(n.$u ? Date.UTC(n.$y, e, t) : new Date(n.$y, e, t), n);
					return r ? i : i.endOf(a);
				}, $ = function(t, e) {
					return b.w(n.toDate()[t].apply(n.toDate("s"), (r ? [
						0,
						0,
						0,
						0
					] : [
						23,
						59,
						59,
						999
					]).slice(e)), n);
				}, y = this.$W, M = this.$M, m = this.$D, v = "set" + (this.$u ? "UTC" : "");
				switch (f) {
					case h: return r ? l(1, 0) : l(31, 11);
					case c: return r ? l(1, M) : l(0, M + 1);
					case o:
						var g = this.$locale().weekStart || 0, D = (y < g ? y + 7 : y) - g;
						return l(r ? m - D : m + (6 - D), M);
					case a:
					case d: return $(v + "Hours", 0);
					case u: return $(v + "Minutes", 1);
					case s: return $(v + "Seconds", 2);
					case i: return $(v + "Milliseconds", 3);
					default: return this.clone();
				}
			}, m.endOf = function(t) {
				return this.startOf(t, !1);
			}, m.$set = function(t, e) {
				var n, o = b.p(t), f = "set" + (this.$u ? "UTC" : ""), l = (n = {}, n[a] = f + "Date", n[d] = f + "Date", n[c] = f + "Month", n[h] = f + "FullYear", n[u] = f + "Hours", n[s] = f + "Minutes", n[i] = f + "Seconds", n[r] = f + "Milliseconds", n)[o], $ = o === a ? this.$D + (e - this.$W) : e;
				if (o === c || o === h) {
					var y = this.clone().set(d, 1);
					y.$d[l]($), y.init(), this.$d = y.set(d, Math.min(this.$D, y.daysInMonth())).$d;
				} else l && this.$d[l]($);
				return this.init(), this;
			}, m.set = function(t, e) {
				return this.clone().$set(t, e);
			}, m.get = function(t) {
				return this[b.p(t)]();
			}, m.add = function(r, f) {
				var d, l = this;
				r = Number(r);
				var $ = b.p(f), y = function(t) {
					var e = O(l);
					return b.w(e.date(e.date() + Math.round(t * r)), l);
				};
				if ($ === c) return this.set(c, this.$M + r);
				if ($ === h) return this.set(h, this.$y + r);
				if ($ === a) return y(1);
				if ($ === o) return y(7);
				var M = (d = {}, d[s] = e, d[u] = n, d[i] = t, d)[$] || 1, m = this.$d.getTime() + r * M;
				return b.w(m, this);
			}, m.subtract = function(t, e) {
				return this.add(-1 * t, e);
			}, m.format = function(t) {
				var e = this, n = this.$locale();
				if (!this.isValid()) return n.invalidDate || l;
				var r = t || "YYYY-MM-DDTHH:mm:ssZ", i = b.z(this), s = this.$H, u = this.$m, a = this.$M, o = n.weekdays, c = n.months, f = n.meridiem, h = function(t, n, i, s) {
					return t && (t[n] || t(e, r)) || i[n].slice(0, s);
				}, d = function(t) {
					return b.s(s % 12 || 12, t, "0");
				}, $ = f || function(t, e, n) {
					var r = t < 12 ? "AM" : "PM";
					return n ? r.toLowerCase() : r;
				};
				return r.replace(y, (function(t, r) {
					return r || function(t) {
						switch (t) {
							case "YY": return String(e.$y).slice(-2);
							case "YYYY": return b.s(e.$y, 4, "0");
							case "M": return a + 1;
							case "MM": return b.s(a + 1, 2, "0");
							case "MMM": return h(n.monthsShort, a, c, 3);
							case "MMMM": return h(c, a);
							case "D": return e.$D;
							case "DD": return b.s(e.$D, 2, "0");
							case "d": return String(e.$W);
							case "dd": return h(n.weekdaysMin, e.$W, o, 2);
							case "ddd": return h(n.weekdaysShort, e.$W, o, 3);
							case "dddd": return o[e.$W];
							case "H": return String(s);
							case "HH": return b.s(s, 2, "0");
							case "h": return d(1);
							case "hh": return d(2);
							case "a": return $(s, u, !0);
							case "A": return $(s, u, !1);
							case "m": return String(u);
							case "mm": return b.s(u, 2, "0");
							case "s": return String(e.$s);
							case "ss": return b.s(e.$s, 2, "0");
							case "SSS": return b.s(e.$ms, 3, "0");
							case "Z": return i;
						}
						return null;
					}(t) || i.replace(":", "");
				}));
			}, m.utcOffset = function() {
				return 15 * -Math.round(this.$d.getTimezoneOffset() / 15);
			}, m.diff = function(r, d, l) {
				var $, y = this, M = b.p(d), m = O(r), v = (m.utcOffset() - this.utcOffset()) * e, g = this - m, D = function() {
					return b.m(y, m);
				};
				switch (M) {
					case h:
						$ = D() / 12;
						break;
					case c:
						$ = D();
						break;
					case f:
						$ = D() / 3;
						break;
					case o:
						$ = (g - v) / 6048e5;
						break;
					case a:
						$ = (g - v) / 864e5;
						break;
					case u:
						$ = g / n;
						break;
					case s:
						$ = g / e;
						break;
					case i:
						$ = g / t;
						break;
					default: $ = g;
				}
				return l ? $ : b.a($);
			}, m.daysInMonth = function() {
				return this.endOf(c).$D;
			}, m.$locale = function() {
				return D[this.$L];
			}, m.locale = function(t, e) {
				if (!t) return this.$L;
				var n = this.clone(), r = w(t, e, !0);
				return r && (n.$L = r), n;
			}, m.clone = function() {
				return b.w(this.$d, this);
			}, m.toDate = function() {
				return new Date(this.valueOf());
			}, m.toJSON = function() {
				return this.isValid() ? this.toISOString() : null;
			}, m.toISOString = function() {
				return this.$d.toISOString();
			}, m.toString = function() {
				return this.$d.toUTCString();
			}, M;
		}(), Y = _.prototype;
		return O.prototype = Y, [
			["$ms", r],
			["$s", i],
			["$m", s],
			["$H", u],
			["$W", a],
			["$M", c],
			["$y", h],
			["$D", d]
		].forEach((function(t) {
			Y[t[1]] = function(e) {
				return this.$g(e, t[0], t[1]);
			};
		})), O.extend = function(t, e) {
			return t.$i || (t(e, _, O), t.$i = !0), O;
		}, O.locale = w, O.isDayjs = S, O.unix = function(t) {
			return O(1e3 * t);
		}, O.en = D[g], O.Ls = D, O.p = {}, O;
	}));
}));
// node_modules/launder/index.js
var require_launder = /* @__PURE__ */ __commonJSMin(((exports, module) => {
	var dayjs = require_dayjs_min();
	function cleanHref(href) {
		href = href.replace(/[\x00-\x20]+/g, "");
		while (true) {
			const firstIndex = href.indexOf("<!--");
			if (firstIndex === -1) break;
			const lastIndex = href.indexOf("-->", firstIndex + 4);
			if (lastIndex === -1) break;
			href = href.substring(0, firstIndex) + href.substring(lastIndex + 3);
		}
		return href;
	}
	function naughtyHref(href, options) {
		options = options || {};
		const allowedSchemes = options.allowedSchemes || [
			"http",
			"https",
			"ftp",
			"mailto",
			"tel",
			"sms"
		];
		const allowProtocolRelative = options.allowProtocolRelative !== false;
		if (typeof href !== "string") return false;
		href = cleanHref(href);
		const matches = href.match(/^([a-zA-Z][a-zA-Z0-9.\-+]*):/);
		if (!matches) {
			if (href.match(/^[/\\]{2}/)) return !allowProtocolRelative;
			return false;
		}
		const scheme = matches[1].toLowerCase();
		return allowedSchemes.indexOf(scheme) === -1;
	}
	module.exports = function(options) {
		const self = {};
		self.options = options || {};
		self.filterTag = self.options.filterTag || function(tag) {
			tag = tag.trim();
			return tag.toLowerCase();
		};
		self.string = function(s, def) {
			if (typeof s !== "string") {
				if (typeof s === "number" || typeof s === "boolean") s += "";
				else s = "";
			}
			s = s.trim();
			if (def !== void 0) {
				if (s === "") s = def;
			}
			return s;
		};
		self.strings = function(strings) {
			if (!Array.isArray(strings)) return [];
			return strings.map(function(s) {
				return self.string(s);
			});
		};
		self.integer = function(i, def, min, max) {
			if (def === void 0) def = 0;
			if (typeof i === "number") i = Math.floor(i);
			else try {
				i = parseInt(i, 10);
				if (isNaN(i)) i = def;
			} catch (e) {
				i = def;
			}
			if (typeof min === "number" && i < min) i = min;
			if (typeof max === "number" && i > max) i = max;
			return i;
		};
		self.padInteger = function(i, places) {
			let s = i + "";
			while (s.length < places) s = "0" + s;
			return s;
		};
		self.float = function(i, def, min, max) {
			if (def === void 0) def = 0;
			if (!(typeof i === "number")) try {
				i = parseFloat(i, 10);
				if (isNaN(i)) i = def;
			} catch (e) {
				i = def;
			}
			if (typeof min === "number" && i < min) i = min;
			if (typeof max === "number" && i > max) i = max;
			return i;
		};
		self.naughtyHref = naughtyHref;
		self.url = function(s, def, httpsFix) {
			s = self.string(s, def);
			if (s === def) return s;
			s = cleanHref(s);
			if (naughtyHref(s)) return def;
			s = fixUrl(s);
			if (s === null) return def;
			return s;
			function fixUrl(href) {
				if (href.match(/^(((https?|ftp):\/\/)|((mailto|tel|sms):)|#|([^/.]+)?\/|[^/.]+$)/)) return href;
				else if (href.match(/^[^/.]+\.[^/.]+/)) return (httpsFix ? "https://" : "http://") + href;
				else return null;
			}
		};
		self.select = function(s, choices, def) {
			s = self.string(s);
			if (!choices || !choices.length) return def;
			let choice;
			if (typeof choices[0] === "object") {
				choice = choices.find(function(choice) {
					if (choice.value === null || choice.value === void 0) return false;
					return choice.value.toString() === s;
				});
				if (choice != null) return choice.value;
				return def;
			}
			choice = choices.find(function(choice) {
				if (choice === null || choice === void 0) return false;
				return choice.toString() === s;
			});
			if (choice !== void 0) return choice;
			return def;
		};
		self.boolean = function(b, def) {
			if (b === true) return true;
			if (b === false) return false;
			b = self.string(b, def);
			if (b === def) {
				if (b === void 0) return false;
				return b;
			}
			b = b.toLowerCase().charAt(0);
			if (b === "" || b === "n" || b === "0" || b === "f") return false;
			if (b === "t" || b === "y" || b === "1") return true;
			return false;
		};
		self.addBooleanFilterToCriteria = function(options, name, criteria, def) {
			if (def === void 0) def = null;
			let value = typeof options === "object" && options !== null ? options[name] : options;
			value = value === void 0 ? def : value;
			value = self.booleanOrNull(value);
			if (value === null) {} else if (!value) criteria[name] = { $ne: true };
			else criteria[name] = true;
		};
		self.booleanOrNull = function(b, def) {
			if (b === true) return b;
			if (b === false) return b;
			if (b === null) return b;
			b = self.string(b, def);
			if (b === def) {
				if (def === void 0) return null;
				return b;
			}
			if (b === "null") return null;
			b = b.toLowerCase().charAt(0);
			if (b === "" || b === "n" || b === "0" || b === "f") return false;
			if (b === "t" || b === "y" || b === "1") return true;
			if (b === "a") return null;
			return def;
		};
		self.date = function(date, def, now) {
			let components;
			function returnDefault() {
				if (def === void 0) def = dayjs().format("YYYY-MM-DD");
				return def;
			}
			if (typeof date === "string") {
				if (date.match(/\//)) {
					components = date.split("/");
					if (components.length === 2) return (now || /* @__PURE__ */ new Date()).getFullYear() + "-" + self.padInteger(components[0], 2) + "-" + self.padInteger(components[1], 2);
					else if (components.length === 3) {
						if (components[2] < 100) {
							const d = now || /* @__PURE__ */ new Date();
							const nowYear = d.getFullYear() % 100;
							const nowCentury = d.getFullYear() - nowYear;
							let theirYear = parseInt(components[2]) + nowCentury;
							if (theirYear - d.getFullYear() > 50) theirYear -= 100;
							components[2] = theirYear;
						}
						return self.padInteger(components[2], 4) + "-" + self.padInteger(components[0], 2) + "-" + self.padInteger(components[1], 2);
					} else return returnDefault();
				} else if (date.match(/-/)) {
					components = date.split("-");
					if (components.length === 2) return (now || /* @__PURE__ */ new Date()).getFullYear() + "-" + self.padInteger(components[0], 2) + "-" + self.padInteger(components[1], 2);
					else if (components.length === 3) return self.padInteger(components[0], 4) + "-" + self.padInteger(components[1], 2) + "-" + self.padInteger(components[2], 2);
					else return returnDefault();
				}
			}
			try {
				if (date === null) return returnDefault();
				date = now || new Date(date);
				if (isNaN(date.getTime())) return returnDefault();
				return date.getFullYear() + "-" + self.padInteger(date.getMonth() + 1, 2) + "-" + self.padInteger(date.getDate(), 2);
			} catch (e) {
				return returnDefault();
			}
		};
		self.formatDate = function(date) {
			return dayjs(date).format("YYYY-MM-DD");
		};
		self.time = function(time, def) {
			time = self.string(time).toLowerCase();
			time = time.trim();
			const components = time.match(/^(\d+)([:|.](\d+))?([:|.](\d+))?\s*(am|pm|AM|PM|a|p|A|M)?$/);
			if (components) {
				let hours = parseInt(components[1], 10);
				const minutes = components[3] !== void 0 ? parseInt(components[3], 10) : 0;
				const seconds = components[5] !== void 0 ? parseInt(components[5], 10) : 0;
				let ampm = components[6] ? components[6].toLowerCase() : components[6];
				ampm = ampm && ampm.charAt(0);
				if (hours === 12 && ampm === "a") hours -= 12;
				else if (hours === 12 && ampm === "p") {} else if (ampm === "p") hours += 12;
				if (hours === 24 || hours === "24") hours = 0;
				return self.padInteger(hours, 2) + ":" + self.padInteger(minutes, 2) + ":" + self.padInteger(seconds, 2);
			} else {
				if (def !== void 0) return def;
				return dayjs().format("HH:mm");
			}
		};
		self.formatTime = function(date) {
			return dayjs(date).format("HH:mm:ss");
		};
		self.tags = function(tags, filter) {
			if (typeof tags === "string") tags = tags.split(/,\s*/);
			if (!Array.isArray(tags)) return [];
			return tags.map((tag) => self.string(tag)).map(filter || self.filterTag).filter((tag) => tag.length > 0);
		};
		self.idRegExp = self.options.idRegExp || /^[A-Za-z0-9_]+$/;
		self.id = function(s, def) {
			const id = self.string(s, def);
			if (id === def) return id;
			if (!id.match(self.idRegExp)) return def;
			return id;
		};
		self.ids = function(ids) {
			if (!Array.isArray(ids)) return [];
			return ids.filter(function(id) {
				return self.id(id) !== void 0;
			});
		};
		return self;
	};
	module.exports.naughtyHref = naughtyHref;
}));
// node_modules/emdash/src/utils/sanitize.ts
var import_sanitize_html = /* @__PURE__ */ __toESM((/* @__PURE__ */ __commonJSMin(((exports, module) => {
	var htmlparser = (init_dist(), __toCommonJS(dist_exports));
	var escapeStringRegexp = require_escape_string_regexp();
	var { isPlainObject } = require_is_plain_object();
	var parseSrcset = require_parse_srcset();
	var { parse: postcssParse } = require_postcss();
	var { naughtyHref: launderNaughtyHref } = require_launder();
	var mediaTags = [
		"img",
		"audio",
		"video",
		"picture",
		"svg",
		"object",
		"map",
		"iframe",
		"embed"
	];
	var vulnerableTags = ["script", "style"];
	var svgAnimationTags = [
		"animate",
		"animatecolor",
		"animatemotion",
		"animatetransform",
		"set"
	];
	var alwaysUrlAttributes = ["href"];
	var severities = [
		"debug",
		"info",
		"warn",
		"error"
	];
	function loggerFor(options) {
		const source = options && options.logger || console;
		const logger = {};
		for (const severity of severities) logger[severity] = typeof source[severity] === "function" ? (...args) => source[severity](...args) : (...args) => console[severity](...args);
		return logger;
	}
	function each(obj, cb) {
		if (obj) Object.keys(obj).forEach(function(key) {
			cb(obj[key], key);
		});
	}
	function has(obj, key) {
		return {}.hasOwnProperty.call(obj, key);
	}
	function mergeClasses(specific, wildcard) {
		if (!Array.isArray(specific) || !Array.isArray(wildcard)) return wildcard;
		return specific.concat(wildcard);
	}
	function mergeStyles(specific, wildcard) {
		const merged = Object.create(null);
		for (const rules of [specific, wildcard]) for (const prop of Object.keys(rules)) merged[prop] = has(merged, prop) ? merged[prop].concat(rules[prop]) : rules[prop];
		return merged;
	}
	function filter(a, cb) {
		const n = [];
		each(a, function(v) {
			if (cb(v)) n.push(v);
		});
		return n;
	}
	function isEmptyObject(obj) {
		for (const key in obj) if (has(obj, key)) return false;
		return true;
	}
	function stringifySrcset(parsedSrcset) {
		return parsedSrcset.map(function(part) {
			if (!part.url) throw new Error("URL missing");
			return part.url + (part.w ? ` ${part.w}w` : "") + (part.h ? ` ${part.h}h` : "") + (part.d ? ` ${part.d}x` : "");
		}).join(", ");
	}
	module.exports = sanitizeHtml;
	var VALID_HTML_ATTRIBUTE_NAME = /^[^\0\t\n\f\r /<=>]+$/;
	var MAX_IFRAME_FALLBACK_DEPTH = 8;
	function sanitizeHtml(html, options, _fallback) {
		if (html == null) return "";
		const baseDepth = _fallback && _fallback.depth || 0;
		const iframeFallbackDepth = _fallback && _fallback.iframeFallbackDepth || 0;
		if (typeof html === "number") html = html.toString();
		let result = "";
		let tempResult = "";
		function Frame(tag, attribs) {
			const that = this;
			this.tag = tag;
			this.attribs = attribs || {};
			this.tagPosition = result.length;
			this.text = "";
			this.openingTagLength = 0;
			this.mediaChildren = [];
			this.updateParentNodeText = function() {
				if (stack.length) {
					const parentFrame = stack[stack.length - 1];
					parentFrame.text += that.text;
				}
			};
			this.updateParentNodeMediaChildren = function() {
				if (stack.length && mediaTags.includes(this.tag)) stack[stack.length - 1].mediaChildren.push(this.tag);
			};
		}
		options = Object.assign({}, sanitizeHtml.defaults, options);
		options.parser = Object.assign({}, htmlParserDefaults, options.parser);
		if (typeof html === "string" && !options.parser.xmlMode) html = html.replaceAll("<![CDATA[", "<!&#91;CDATA[");
		const logger = loggerFor(options);
		const tagAllowed = function(name) {
			return options.allowedTags === false || (options.allowedTags || []).indexOf(name) > -1;
		};
		vulnerableTags.forEach(function(tag) {
			if (tagAllowed(tag) && !options.allowVulnerableTags) logger.warn(`Your \`allowedTags\` option includes \`${tag}\`, which is inherently vulnerable to XSS attacks. Please remove it from \`allowedTags\`, or, to disable this warning, add the \`allowVulnerableTags\` option and ensure you are accounting for this risk.`);
		});
		const nonTextTagsArray = options.nonTextTags || [
			"script",
			"style",
			"textarea",
			"option",
			"xmp"
		];
		let allowedAttributesMap;
		let allowedAttributesGlobMap;
		if (options.allowedAttributes) {
			allowedAttributesMap = {};
			allowedAttributesGlobMap = {};
			each(options.allowedAttributes, function(attributes, tag) {
				allowedAttributesMap[tag] = [];
				const globRegex = [];
				attributes.forEach(function(obj) {
					if (typeof obj === "string" && obj.indexOf("*") >= 0) globRegex.push(escapeStringRegexp(obj).replace(/\\\*/g, ".*"));
					else allowedAttributesMap[tag].push(obj);
				});
				if (globRegex.length) allowedAttributesGlobMap[tag] = new RegExp("^(" + globRegex.join("|") + ")$");
			});
		}
		const allowedClassesMap = {};
		const allowedClassesGlobMap = {};
		const allowedClassesRegexMap = {};
		each(options.allowedClasses, function(classes, tag) {
			if (allowedAttributesMap) {
				if (!has(allowedAttributesMap, tag)) allowedAttributesMap[tag] = [];
				allowedAttributesMap[tag].push("class");
			}
			allowedClassesMap[tag] = classes;
			if (Array.isArray(classes)) {
				const globRegex = [];
				allowedClassesMap[tag] = [];
				allowedClassesRegexMap[tag] = [];
				classes.forEach(function(obj) {
					if (typeof obj === "string" && obj.indexOf("*") >= 0) globRegex.push(escapeStringRegexp(obj).replace(/\\\*/g, ".*"));
					else if (obj instanceof RegExp) allowedClassesRegexMap[tag].push(obj);
					else allowedClassesMap[tag].push(obj);
				});
				if (globRegex.length) allowedClassesGlobMap[tag] = new RegExp("^(" + globRegex.join("|") + ")$");
			}
		});
		const transformTagsMap = {};
		let transformTagsAll;
		each(options.transformTags, function(transform, tag) {
			let transFun;
			if (typeof transform === "function") transFun = transform;
			else if (typeof transform === "string") transFun = sanitizeHtml.simpleTransform(transform);
			if (tag === "*") transformTagsAll = transFun;
			else transformTagsMap[tag] = transFun;
		});
		let depth;
		let stack;
		let skipMap;
		let transformMap;
		let skipText;
		let skipTextDepth;
		let rawTextEnd;
		let skipRawText;
		let addedText = false;
		initializeState();
		const parser = new htmlparser.Parser({
			onopentag: function(name, attribs) {
				if (options.onOpenTag) options.onOpenTag(name, attribs);
				updateRawTextRegion();
				if (options.enforceHtmlBoundary && name === "html") initializeState();
				if (skipRawText) return;
				if (skipText) {
					skipTextDepth++;
					return;
				}
				const frame = new Frame(name, attribs);
				stack.push(frame);
				let skip = false;
				const hasText = !!frame.text;
				let transformedTag;
				if (has(transformTagsMap, name)) {
					transformedTag = transformTagsMap[name](name, attribs);
					frame.attribs = attribs = transformedTag.attribs;
					if (transformedTag.text !== void 0) frame.innerText = transformedTag.text;
					if (name !== transformedTag.tagName) {
						frame.name = name = transformedTag.tagName;
						transformMap[depth] = transformedTag.tagName;
					}
				}
				if (transformTagsAll) {
					transformedTag = transformTagsAll(name, attribs);
					frame.attribs = attribs = transformedTag.attribs;
					if (name !== transformedTag.tagName) {
						frame.name = name = transformedTag.tagName;
						transformMap[depth] = transformedTag.tagName;
					}
				}
				if (!tagAllowed(name) || animatesUrlAttribute(name, attribs) || options.disallowedTagsMode === "recursiveEscape" && !isEmptyObject(skipMap) || options.nestingLimit != null && depth >= options.nestingLimit) {
					skip = true;
					skipMap[depth] = true;
					if (options.disallowedTagsMode === "discard" || options.disallowedTagsMode === "completelyDiscard") {
						if (nonTextTagsArray.indexOf(name) !== -1) {
							skipText = true;
							skipTextDepth = 1;
							if (frame.tag.toLowerCase() === "noscript") rawTextEnd = findRawTextEnd("noscript", parser.endIndex + 1);
						}
					}
				}
				depth++;
				if (skip) {
					if (options.disallowedTagsMode === "discard" || options.disallowedTagsMode === "completelyDiscard") {
						if (frame.innerText && !hasText) {
							const escaped = escapeHtml(frame.innerText);
							if (options.textFilter) result += options.textFilter(escaped, name);
							else result += escaped;
							addedText = true;
						}
						return;
					}
					tempResult = result;
					result = "";
				}
				result += "<" + name;
				if (name === "script") {
					if (options.allowedScriptHostnames || options.allowedScriptDomains) frame.innerText = "";
				}
				if (skip && (options.disallowedTagsMode === "escape" || options.disallowedTagsMode === "recursiveEscape") && options.preserveEscapedAttributes) each(attribs, function(value, a) {
					result += " " + a + "=\"" + escapeHtml(value || "", true) + "\"";
				});
				else if (!allowedAttributesMap || has(allowedAttributesMap, name) || allowedAttributesMap["*"]) each(attribs, function(value, a) {
					if (!VALID_HTML_ATTRIBUTE_NAME.test(a)) {
						delete frame.attribs[a];
						return;
					}
					if (value === "" && !options.allowedEmptyAttributes.includes(a) && (options.nonBooleanAttributes.includes(a) || options.nonBooleanAttributes.includes("*"))) {
						delete frame.attribs[a];
						return;
					}
					let passedAllowedAttributesMapCheck = false;
					if (!allowedAttributesMap || has(allowedAttributesMap, name) && allowedAttributesMap[name].indexOf(a) !== -1 || allowedAttributesMap["*"] && allowedAttributesMap["*"].indexOf(a) !== -1 || has(allowedAttributesGlobMap, name) && allowedAttributesGlobMap[name].test(a) || allowedAttributesGlobMap["*"] && allowedAttributesGlobMap["*"].test(a)) passedAllowedAttributesMapCheck = true;
					else if (allowedAttributesMap && allowedAttributesMap[name]) {
						for (const o of allowedAttributesMap[name]) if (isPlainObject(o) && o.name && o.name === a) {
							passedAllowedAttributesMapCheck = true;
							let newValue = "";
							if (o.multiple === true) {
								const splitStrArray = value.split(" ");
								for (const s of splitStrArray) if (o.values.indexOf(s) !== -1) {
									if (newValue === "") newValue = s;
									else newValue += " " + s;
								}
							} else if (o.values.indexOf(value) >= 0) newValue = value;
							value = newValue;
						}
					}
					if (passedAllowedAttributesMapCheck) {
						if (options.allowedSchemesAppliedToAttributes.indexOf(a) !== -1) {
							if (naughtyHref(name, value)) {
								delete frame.attribs[a];
								return;
							}
						}
						if (name === "meta" && a.toLowerCase() === "content" && isRefresh(attribs) && naughtyRefresh(value)) {
							delete frame.attribs[a];
							return;
						}
						if (name === "script" && a === "src") {
							let allowed = true;
							try {
								const parsed = parseUrl(value);
								if (options.allowedScriptHostnames || options.allowedScriptDomains) {
									const allowedHostname = (options.allowedScriptHostnames || []).find(function(hostname) {
										return hostname === parsed.url.hostname;
									});
									const allowedDomain = (options.allowedScriptDomains || []).find(function(domain) {
										return parsed.url.hostname === domain || parsed.url.hostname.endsWith(`.${domain}`);
									});
									allowed = allowedHostname || allowedDomain;
								}
							} catch (e) {
								allowed = false;
							}
							if (!allowed) {
								delete frame.attribs[a];
								return;
							}
						}
						if (name === "iframe" && a === "src") {
							let allowed = true;
							try {
								const parsed = parseUrl(value);
								if (parsed.isRelativeUrl) allowed = has(options, "allowIframeRelativeUrls") ? options.allowIframeRelativeUrls : !options.allowedIframeHostnames && !options.allowedIframeDomains;
								else if (options.allowedIframeHostnames || options.allowedIframeDomains) {
									const allowedHostname = (options.allowedIframeHostnames || []).find(function(hostname) {
										return hostname === parsed.url.hostname;
									});
									const allowedDomain = (options.allowedIframeDomains || []).find(function(domain) {
										return parsed.url.hostname === domain || parsed.url.hostname.endsWith(`.${domain}`);
									});
									allowed = allowedHostname || allowedDomain;
								}
							} catch (e) {
								allowed = false;
							}
							if (!allowed) {
								delete frame.attribs[a];
								return;
							}
						}
						if (a === "srcset" || a === "imagesrcset") try {
							let parsed = parseSrcset(value);
							parsed.forEach(function(value) {
								if (naughtyHref(name, value.url)) value.evil = true;
							});
							parsed = filter(parsed, function(v) {
								return !v.evil;
							});
							if (!parsed.length) {
								delete frame.attribs[a];
								return;
							} else {
								value = stringifySrcset(filter(parsed, function(v) {
									return !v.evil;
								}));
								frame.attribs[a] = value;
							}
						} catch (e) {
							delete frame.attribs[a];
							return;
						}
						if (a === "class") {
							const allowedSpecificClasses = allowedClassesMap[name];
							const allowedWildcardClasses = allowedClassesMap["*"];
							const allowedSpecificClassesGlob = allowedClassesGlobMap[name];
							const allowedSpecificClassesRegex = allowedClassesRegexMap[name];
							const allowedWildcardClassesRegex = allowedClassesRegexMap["*"];
							const allowedClassesGlobs = [allowedSpecificClassesGlob, allowedClassesGlobMap["*"]].concat(allowedSpecificClassesRegex, allowedWildcardClassesRegex).filter(function(t) {
								return t;
							});
							if (allowedSpecificClasses && allowedWildcardClasses) value = filterClasses(value, mergeClasses(allowedSpecificClasses, allowedWildcardClasses), allowedClassesGlobs);
							else value = filterClasses(value, allowedSpecificClasses || allowedWildcardClasses, allowedClassesGlobs);
							if (!value.length) {
								delete frame.attribs[a];
								return;
							}
						}
						if (a === "style") {
							if (options.parseStyleAttributes) try {
								value = stringifyStyleAttributes(filterCss(postcssParse(name + " {" + value + "}", { map: false }), options.allowedStyles));
								if (value.length === 0) {
									delete frame.attribs[a];
									return;
								}
							} catch (e) {
								if (typeof window !== "undefined") logger.warn(`Failed to parse "${name} {${value}}". If you are running this in a browser, we recommend disabling style parsing with the parseStyleAttributes option, since it only works in a node environment due to a postcss dependency. More info: https://github.com/apostrophecms/sanitize-html/issues/547`);
								delete frame.attribs[a];
								return;
							}
							else if (options.allowedStyles) throw new Error("allowedStyles option cannot be used together with parseStyleAttributes: false.");
						}
						result += " " + a;
						if (value && value.length) result += "=\"" + escapeHtml(value, true) + "\"";
						else if (options.allowedEmptyAttributes.includes(a)) result += "=\"\"";
					} else delete frame.attribs[a];
				});
				if (options.selfClosing.indexOf(name) !== -1) result += " />";
				else {
					result += ">";
					if (frame.innerText && !hasText) {
						const escaped = escapeHtml(frame.innerText);
						if (options.textFilter) result += options.textFilter(escaped, name);
						else result += escaped;
						addedText = true;
					}
				}
				if (skip) {
					result = tempResult + escapeHtml(result);
					tempResult = "";
				}
				frame.openingTagLength = result.length - frame.tagPosition;
			},
			ontext: function(text) {
				updateRawTextRegion();
				if (skipText || skipRawText) return;
				const lastFrame = stack[stack.length - 1];
				let tag;
				if (lastFrame) {
					tag = lastFrame.tag;
					text = lastFrame.innerText !== void 0 ? lastFrame.innerText : text;
				}
				if (options.disallowedTagsMode === "completelyDiscard" && !tagAllowed(tag)) text = "";
				else if (tag && tagAllowed(tag) && (options.disallowedTagsMode === "discard" || options.disallowedTagsMode === "completelyDiscard") && tag === "script") result += text;
				else if (tag && tagAllowed(tag) && (options.disallowedTagsMode === "discard" || options.disallowedTagsMode === "completelyDiscard") && tag === "style") result += stack.some((frame) => [frame.tag, frame.name].some((name) => name === "svg" || name === "math")) ? text.replace(/</g, "\\3c ") : text;
				else if (tag && tagAllowed(tag) && (options.disallowedTagsMode === "discard" || options.disallowedTagsMode === "completelyDiscard") && (tag === "textarea" || tag === "xmp")) {
					if (tag === "xmp") result += text.replace(/</g, "&lt;").replace(/>/g, "&gt;");
					else result += escapeHtml(text, false);
				} else if (tag === "iframe" && !tagAllowed(tag) && options.disallowedTagsMode === "discard" && iframeFallbackDepth < MAX_IFRAME_FALLBACK_DEPTH) result += sanitizeHtml(text, options, {
					depth,
					iframeFallbackDepth: iframeFallbackDepth + 1
				});
				else if (!addedText) {
					const escaped = escapeHtml(text, false);
					if (options.textFilter) result += options.textFilter(escaped, tag);
					else result += escaped;
				}
				if (stack.length) {
					const frame = stack[stack.length - 1];
					frame.text += text;
				}
			},
			onclosetag: function(name, isImplied) {
				if (options.onCloseTag) options.onCloseTag(name, isImplied);
				updateRawTextRegion();
				if (skipRawText) {
					const lastFrame = stack[stack.length - 1];
					if (!lastFrame || lastFrame.tag !== name) return;
				} else if (skipText) {
					skipTextDepth--;
					if (!skipTextDepth) {
						skipText = false;
						if (rawTextEnd !== null) skipRawText = true;
					} else return;
				}
				const frame = stack.pop();
				if (!frame) return;
				if (frame.tag !== name) {
					stack.push(frame);
					return;
				}
				skipText = options.enforceHtmlBoundary ? name === "html" : false;
				depth--;
				const skip = skipMap[depth];
				if (skip) {
					delete skipMap[depth];
					if (options.disallowedTagsMode === "discard" || options.disallowedTagsMode === "completelyDiscard") {
						frame.updateParentNodeText();
						return;
					}
					tempResult = result;
					result = "";
				}
				if (transformMap[depth]) {
					name = transformMap[depth];
					delete transformMap[depth];
				}
				if (options.exclusiveFilter) {
					const filterResult = options.exclusiveFilter(frame);
					if (filterResult === "excludeTag") {
						if (skip) {
							result = tempResult;
							tempResult = "";
						}
						result = result.substring(0, frame.tagPosition) + result.substring(frame.tagPosition + frame.openingTagLength);
						return;
					} else if (filterResult) {
						result = result.substring(0, frame.tagPosition);
						return;
					}
				}
				frame.updateParentNodeMediaChildren();
				frame.updateParentNodeText();
				if (options.selfClosing.indexOf(name) !== -1 || isImplied && !tagAllowed(name) && ["escape", "recursiveEscape"].indexOf(options.disallowedTagsMode) >= 0) {
					if (skip) {
						result = tempResult;
						tempResult = "";
					}
					return;
				}
				result += "</" + name + ">";
				if (skip) {
					result = tempResult + escapeHtml(result);
					tempResult = "";
				}
				addedText = false;
			}
		}, options.parser);
		parser.write(html);
		parser.end();
		if (options.disallowedTagsMode === "escape" || options.disallowedTagsMode === "recursiveEscape") {
			const lastParsedIndex = parser.endIndex;
			if (lastParsedIndex != null && lastParsedIndex >= 0 && lastParsedIndex < html.length) {
				const unparsed = html.substring(lastParsedIndex);
				result += escapeHtml(unparsed);
			} else if ((lastParsedIndex == null || lastParsedIndex < 0) && html.length > 0 && result === "") result = escapeHtml(html);
		}
		return result;
		function initializeState() {
			result = "";
			depth = baseDepth;
			stack = [];
			skipMap = {};
			transformMap = {};
			skipText = false;
			skipTextDepth = 0;
			rawTextEnd = null;
			skipRawText = false;
		}
		function updateRawTextRegion() {
			if (rawTextEnd !== null && parser.startIndex >= rawTextEnd) {
				rawTextEnd = null;
				skipRawText = false;
			}
		}
		function findRawTextEnd(tagName, from) {
			const re = new RegExp("</" + tagName + "[\\t\\n\\f\\r />]", "ig");
			re.lastIndex = from;
			const match = re.exec(html);
			return match ? match.index : 1e400;
		}
		function escapeHtml(s, quote) {
			if (typeof s !== "string") s = s + "";
			if (options.parser.decodeEntities) {
				s = s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
				if (quote) s = s.replace(/"/g, "&quot;");
			}
			s = s.replace(/&(?![a-zA-Z0-9#]+;)/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
			if (quote) s = s.replace(/"/g, "&quot;");
			return s;
		}
		function naughtyHref(name, href) {
			return launderNaughtyHref(href, {
				allowedSchemes: has(options.allowedSchemesByTag, name) ? options.allowedSchemesByTag[name] : options.allowedSchemes || [],
				allowProtocolRelative: options.allowProtocolRelative
			});
		}
		function isRefresh(attribs) {
			return Object.keys(attribs).some(function(a) {
				return a.toLowerCase() === "http-equiv" && String(attribs[a]).trim().toLowerCase() === "refresh";
			});
		}
		function naughtyRefresh(content) {
			const input = String(content);
			const isWhitespace = function(c) {
				return c === " " || c === "	" || c === "\n" || c === "\f" || c === "\r";
			};
			let position = 0;
			const skipWhitespace = function() {
				while (position < input.length && isWhitespace(input[position])) position++;
			};
			const lowerAt = function(i) {
				return (input[i] || "").toLowerCase();
			};
			skipWhitespace();
			const timeStart = position;
			while (position < input.length && /[0-9.]/.test(input[position])) position++;
			if (position === timeStart) return true;
			if (position < input.length) {
				const c = input[position];
				if (c !== ";" && c !== "," && !isWhitespace(c)) return true;
				skipWhitespace();
				if (input[position] === ";" || input[position] === ",") position++;
				skipWhitespace();
			}
			if (position >= input.length) return false;
			let url = input.slice(position);
			let quoted = true;
			if (lowerAt(position) === "u") {
				quoted = false;
				if (lowerAt(position + 1) === "r" && lowerAt(position + 2) === "l") {
					position += 3;
					skipWhitespace();
					if (input[position] === "=") {
						position++;
						skipWhitespace();
						quoted = true;
					}
				}
			}
			if (quoted) {
				const quote = input[position];
				if (quote === "\"" || quote === "'") position++;
				url = input.slice(position);
				if (quote === "\"" || quote === "'") {
					const end = url.indexOf(quote);
					if (end !== -1) url = url.slice(0, end);
				}
			}
			return naughtyHref("meta", url);
		}
		function animatesUrlAttribute(name, attribs) {
			if (!nameParts(name).some((part) => svgAnimationTags.includes(part))) return false;
			const schemeCheckedAttributes = options.allowedSchemesAppliedToAttributes || [];
			return Object.keys(attribs || {}).some(function(attributeName) {
				if (!nameParts(attributeName).includes("attributename")) return false;
				const target = (attribs[attributeName] || "").trim().toLowerCase();
				return schemeCheckedAttributes.includes(target) || nameParts(target).some((part) => alwaysUrlAttributes.includes(part) || schemeCheckedAttributes.includes(part));
			});
		}
		function nameParts(name) {
			return name.toLowerCase().split(":").map((part) => part.trim());
		}
		function parseUrl(value) {
			value = value.replace(/^(\w+:)?\s*[\\/]\s*[\\/]/, "$1//");
			if (value.startsWith("relative:")) throw new Error("relative: exploit attempt");
			let base = "relative://relative-site";
			for (let i = 0; i < 100; i++) base += `/${i}`;
			const parsed = new URL(value, base);
			return {
				isRelativeUrl: parsed && parsed.hostname === "relative-site" && parsed.protocol === "relative:",
				url: parsed
			};
		}
		/**
		* Filters user input css properties by allowlisted regex attributes.
		* Modifies the abstractSyntaxTree object.
		*
		* @param {object} abstractSyntaxTree  - Object representation of CSS attributes.
		* @property {array[Declaration]} abstractSyntaxTree.nodes[0] -
		* Each object contains prop and value key, i.e { prop: 'color', value: 'red' }.
		* @param {object} allowedStyles       - Keys are properties (i.e color),
		* value is list of permitted regex rules (i.e /green/i).
		* @return {object}                    - The modified tree.
		*/
		function filterCss(abstractSyntaxTree, allowedStyles) {
			if (!allowedStyles) return abstractSyntaxTree;
			const astRules = abstractSyntaxTree.nodes[0];
			let selectedRule;
			if (allowedStyles[astRules.selector] && allowedStyles["*"]) selectedRule = mergeStyles(allowedStyles[astRules.selector], allowedStyles["*"]);
			else selectedRule = allowedStyles[astRules.selector] || allowedStyles["*"];
			if (selectedRule) abstractSyntaxTree.nodes[0].nodes = astRules.nodes.reduce(filterDeclarations(selectedRule), []);
			return abstractSyntaxTree;
		}
		/**
		* Extracts the style attributes from an AbstractSyntaxTree and formats those
		* values in the inline style attribute format.
		*
		* @param  {AbstractSyntaxTree} filteredAST
		* @return {string}             - Example:
		* "color:yellow;text-align:center !important;font-family:helvetica;"
		*/
		function stringifyStyleAttributes(filteredAST) {
			return filteredAST.nodes[0].nodes.reduce(function(extractedAttributes, attrObject) {
				extractedAttributes.push(`${attrObject.prop}:${attrObject.value}${attrObject.important ? " !important" : ""}`);
				return extractedAttributes;
			}, []).join(";");
		}
		/**
		* Filters the existing attributes for the given property. Discards any attributes
		* which don't match the allowlist.
		*
		* @param  {object} selectedRule - Example: { color: red, font-family: helvetica }
		* @param  {array} allowedDeclarationsList - List of declarations
		* which pass the allowlist.
		* @param  {object} attributeObject - Object representing the current css property.
		* @property {string} attributeObject.type - Typically 'declaration'.
		* @property {string} attributeObject.prop - The CSS property, i.e 'color'.
		* @property {string} attributeObject.value - The corresponding value to
		* the css property, i.e 'red'.
		* @return {function} - When used in Array.reduce,
		* will return an array of Declaration objects
		*/
		function filterDeclarations(selectedRule) {
			return function(allowedDeclarationsList, attributeObject) {
				if (has(selectedRule, attributeObject.prop)) {
					if (selectedRule[attributeObject.prop].some(function(regularExpression) {
						return regularExpression.test(attributeObject.value);
					})) allowedDeclarationsList.push(attributeObject);
				}
				return allowedDeclarationsList;
			};
		}
		function filterClasses(classes, allowed, allowedGlobs) {
			if (!allowed) return classes;
			classes = classes.split(/\s+/);
			return classes.filter(function(clss) {
				return allowed.indexOf(clss) !== -1 || allowedGlobs.some(function(glob) {
					return glob.test(clss);
				});
			}).join(" ");
		}
	}
	var htmlParserDefaults = { decodeEntities: true };
	sanitizeHtml.defaults = {
		allowedTags: [
			"address",
			"article",
			"aside",
			"footer",
			"header",
			"h1",
			"h2",
			"h3",
			"h4",
			"h5",
			"h6",
			"hgroup",
			"main",
			"nav",
			"section",
			"blockquote",
			"dd",
			"div",
			"dl",
			"dt",
			"figcaption",
			"figure",
			"hr",
			"li",
			"menu",
			"ol",
			"p",
			"pre",
			"ul",
			"a",
			"abbr",
			"b",
			"bdi",
			"bdo",
			"br",
			"cite",
			"code",
			"data",
			"dfn",
			"em",
			"i",
			"kbd",
			"mark",
			"q",
			"rb",
			"rp",
			"rt",
			"rtc",
			"ruby",
			"s",
			"samp",
			"small",
			"span",
			"strong",
			"sub",
			"sup",
			"time",
			"u",
			"var",
			"wbr",
			"caption",
			"col",
			"colgroup",
			"table",
			"tbody",
			"td",
			"tfoot",
			"th",
			"thead",
			"tr"
		],
		nonBooleanAttributes: [
			"abbr",
			"accept",
			"accept-charset",
			"accesskey",
			"action",
			"allow",
			"alt",
			"as",
			"autocapitalize",
			"autocomplete",
			"blocking",
			"charset",
			"cite",
			"class",
			"color",
			"cols",
			"colspan",
			"content",
			"contenteditable",
			"coords",
			"crossorigin",
			"data",
			"datetime",
			"decoding",
			"dir",
			"dirname",
			"download",
			"draggable",
			"enctype",
			"enterkeyhint",
			"fetchpriority",
			"for",
			"form",
			"formaction",
			"formenctype",
			"formmethod",
			"formtarget",
			"headers",
			"height",
			"hidden",
			"high",
			"href",
			"hreflang",
			"http-equiv",
			"id",
			"imagesizes",
			"imagesrcset",
			"inputmode",
			"integrity",
			"is",
			"itemid",
			"itemprop",
			"itemref",
			"itemtype",
			"kind",
			"label",
			"lang",
			"list",
			"loading",
			"low",
			"max",
			"maxlength",
			"media",
			"method",
			"min",
			"minlength",
			"name",
			"nonce",
			"optimum",
			"pattern",
			"ping",
			"placeholder",
			"popover",
			"popovertarget",
			"popovertargetaction",
			"poster",
			"preload",
			"referrerpolicy",
			"rel",
			"rows",
			"rowspan",
			"sandbox",
			"scope",
			"shape",
			"size",
			"sizes",
			"slot",
			"span",
			"spellcheck",
			"src",
			"srcdoc",
			"srclang",
			"srcset",
			"start",
			"step",
			"style",
			"tabindex",
			"target",
			"title",
			"translate",
			"type",
			"usemap",
			"value",
			"width",
			"wrap",
			"onauxclick",
			"onafterprint",
			"onbeforematch",
			"onbeforeprint",
			"onbeforeunload",
			"onbeforetoggle",
			"onblur",
			"oncancel",
			"oncanplay",
			"oncanplaythrough",
			"onchange",
			"onclick",
			"onclose",
			"oncontextlost",
			"oncontextmenu",
			"oncontextrestored",
			"oncopy",
			"oncuechange",
			"oncut",
			"ondblclick",
			"ondrag",
			"ondragend",
			"ondragenter",
			"ondragleave",
			"ondragover",
			"ondragstart",
			"ondrop",
			"ondurationchange",
			"onemptied",
			"onended",
			"onerror",
			"onfocus",
			"onformdata",
			"onhashchange",
			"oninput",
			"oninvalid",
			"onkeydown",
			"onkeypress",
			"onkeyup",
			"onlanguagechange",
			"onload",
			"onloadeddata",
			"onloadedmetadata",
			"onloadstart",
			"onmessage",
			"onmessageerror",
			"onmousedown",
			"onmouseenter",
			"onmouseleave",
			"onmousemove",
			"onmouseout",
			"onmouseover",
			"onmouseup",
			"onoffline",
			"ononline",
			"onpagehide",
			"onpageshow",
			"onpaste",
			"onpause",
			"onplay",
			"onplaying",
			"onpopstate",
			"onprogress",
			"onratechange",
			"onreset",
			"onresize",
			"onrejectionhandled",
			"onscroll",
			"onscrollend",
			"onsecuritypolicyviolation",
			"onseeked",
			"onseeking",
			"onselect",
			"onslotchange",
			"onstalled",
			"onstorage",
			"onsubmit",
			"onsuspend",
			"ontimeupdate",
			"ontoggle",
			"onunhandledrejection",
			"onunload",
			"onvolumechange",
			"onwaiting",
			"onwheel"
		],
		disallowedTagsMode: "discard",
		allowedAttributes: {
			a: [
				"href",
				"name",
				"target"
			],
			img: [
				"src",
				"srcset",
				"alt",
				"title",
				"width",
				"height",
				"loading"
			]
		},
		allowedEmptyAttributes: ["alt"],
		selfClosing: [
			"img",
			"br",
			"hr",
			"area",
			"base",
			"basefont",
			"input",
			"link",
			"meta",
			"col"
		],
		allowedSchemes: [
			"http",
			"https",
			"ftp",
			"mailto",
			"tel"
		],
		allowedSchemesByTag: {},
		allowedSchemesAppliedToAttributes: [
			"href",
			"src",
			"cite",
			"action",
			"formaction",
			"data",
			"xlink:href",
			"poster",
			"background",
			"ping",
			"longdesc",
			"usemap",
			"codebase",
			"classid",
			"archive",
			"profile",
			"manifest",
			"itemid",
			"dynsrc",
			"lowsrc"
		],
		allowProtocolRelative: true,
		enforceHtmlBoundary: false,
		parseStyleAttributes: true,
		preserveEscapedAttributes: false
	};
	sanitizeHtml.simpleTransform = function(newTagName, newAttribs, merge) {
		merge = merge === void 0 ? true : merge;
		newAttribs = newAttribs || {};
		return function(tagName, attribs) {
			let attrib;
			if (merge) for (attrib in newAttribs) attribs[attrib] = newAttribs[attrib];
			else attribs = newAttribs;
			return {
				tagName: newTagName,
				attribs
			};
		};
	};
})))(), 1);
/**
* Sanitize HTML content to prevent XSS attacks.
*
* Allows standard formatting tags, images, iframes (from specific providers),
* and basic attributes. The admin's inline HTML block preview uses the same
* allowlist.
*/
function sanitizeContent(html) {
	return (0, import_sanitize_html.default)(html, {
		allowedTags: [...SITE_HTML_ALLOWED_TAGS],
		allowedAttributes: Object.fromEntries(Object.entries(SITE_HTML_ALLOWED_ATTRIBUTES).map(([tag, names]) => [tag, [...names]])),
		allowedSchemes: [...SITE_HTML_ALLOWED_SCHEMES],
		allowedIframeHostnames: [...SITE_HTML_IFRAME_HOSTS]
	});
}
// node_modules/emdash/src/components/Embed.astro
createAstro("https://apps.tudonofree.com");
var $$Embed = createComponent(($$result, $$props, $$slots) => {
	const Astro = $$result.createAstro($$props, $$slots);
	Astro.self = $$Embed;
	const { node } = Astro.props;
	if (!node?.url) return null;
	const { url: rawUrl, provider, html, caption } = node;
	const url = sanitizeHref(rawUrl);
	const YOUTUBE_HOSTS = /* @__PURE__ */ new Set([
		"youtube.com",
		"www.youtube.com",
		"m.youtube.com"
	]);
	const VIMEO_HOSTS = /* @__PURE__ */ new Set(["vimeo.com", "www.vimeo.com"]);
	const YOUTUBE_ID_PATTERN = /^[a-zA-Z0-9_-]{11}$/;
	const YOUTUBE_SHORT_PATH_PATTERN = /^\/([a-zA-Z0-9_-]{11})\/?$/;
	const YOUTUBE_EMBED_PATH_PATTERN = /^\/embed\/([a-zA-Z0-9_-]{11})\/?$/;
	const VIMEO_PATH_PATTERN = /^\/(\d+)(?:\/|$)/;
	const IFRAME_PATTERN = /<iframe\b([^>]*)>[\s\S]*?<\/iframe>/gi;
	const ATTRIBUTE_VALUE_PATTERN = /="[^"]*"/g;
	const SRC_ATTRIBUTE_PATTERN = /\ssrc(?=[\s/]|$)/i;
	const TAG_PATTERN = /<[^>]*>/g;
	const MEDIA_TAG_PATTERN = /<(?:img|iframe)\b/i;
	function getYouTubeId(input) {
		if (!input) return null;
		const id = input.hostname === "youtu.be" ? input.pathname.match(YOUTUBE_SHORT_PATH_PATTERN)?.[1] : YOUTUBE_HOSTS.has(input.hostname) ? input.pathname === "/watch" ? input.searchParams.get("v") : input.pathname.match(YOUTUBE_EMBED_PATH_PATTERN)?.[1] : null;
		return id && YOUTUBE_ID_PATTERN.test(id) ? id : null;
	}
	function getVimeoId(input) {
		if (!input || !VIMEO_HOSTS.has(input.hostname)) return null;
		return input.pathname.match(VIMEO_PATH_PATTERN)?.[1] || null;
	}
	const parsedUrl = URL.canParse(url) ? new URL(url) : null;
	const videoUrl = parsedUrl?.protocol === "https:" || parsedUrl?.protocol === "http:" ? parsedUrl : null;
	const youtubeId = getYouTubeId(videoUrl);
	const vimeoId = getVimeoId(videoUrl);
	const isSelfHostedVideo = provider === "video";
	const isSelfHostedAudio = provider === "audio";
	const sanitizedHtml = html ? sanitizeContent(html) : "";
	const embedHtml = sanitizedHtml.replace(IFRAME_PATTERN, (iframe, attributes) => SRC_ATTRIBUTE_PATTERN.test(attributes.replace(ATTRIBUTE_VALUE_PATTERN, "")) ? iframe : "");
	const hasEmbedHtml = embedHtml.replace(TAG_PATTERN, "").trim() !== "" || MEDIA_TAG_PATTERN.test(embedHtml);
	const showLink = !hasEmbedHtml || embedHtml !== sanitizedHtml;
	return renderTemplate`${maybeRenderHead($$result)}<figure class="emdash-embed" data-astro-cid-n4v2ghzc>${isSelfHostedVideo ? renderTemplate`<div class="emdash-embed-video" data-astro-cid-n4v2ghzc><video controls preload="metadata" data-astro-cid-n4v2ghzc><source${addAttribute(url, "src")} data-astro-cid-n4v2ghzc>Your browser does not support the video element.</video></div>` : isSelfHostedAudio ? renderTemplate`<div class="emdash-embed-audio" data-astro-cid-n4v2ghzc><audio controls preload="metadata" data-astro-cid-n4v2ghzc><source${addAttribute(url, "src")} data-astro-cid-n4v2ghzc>Your browser does not support the audio element.</audio></div>` : youtubeId ? renderTemplate`<div class="emdash-embed-video" data-astro-cid-n4v2ghzc><iframe${addAttribute(`https://www.youtube.com/embed/${youtubeId}`, "src")} title="YouTube video" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" allowfullscreen data-astro-cid-n4v2ghzc></iframe></div>` : vimeoId ? renderTemplate`<div class="emdash-embed-video" data-astro-cid-n4v2ghzc><iframe${addAttribute(`https://player.vimeo.com/video/${vimeoId}`, "src")} title="Vimeo video" allow="autoplay; fullscreen; picture-in-picture" allowfullscreen data-astro-cid-n4v2ghzc></iframe></div>` : renderTemplate`${renderComponent($$result, "Fragment", Fragment, {}, { "default": ($$result) => renderTemplate`${hasEmbedHtml && renderTemplate`<div class="emdash-embed-html" data-astro-cid-n4v2ghzc>${unescapeHTML(embedHtml)}</div>`}${showLink && renderTemplate`<a${addAttribute(url, "href")} target="_blank" rel="noopener noreferrer" data-astro-cid-n4v2ghzc>${url}</a>`}` })}`}${caption && renderTemplate`<figcaption data-astro-cid-n4v2ghzc>${caption}</figcaption>`}</figure>`;
}, "/Users/mac/Documents/Projects/lifestyle/mkt/tudonofree/site/node_modules/emdash/src/components/Embed.astro", void 0);
// node_modules/emdash/src/components/Gallery.astro
createAstro("https://apps.tudonofree.com");
var $$Gallery = createComponent(async ($$result, $$props, $$slots) => {
	const Astro = $$result.createAstro($$props, $$slots);
	Astro.self = $$Gallery;
	function generateSrcset(getSrc, maxWidth, aspectRatio, originalWidth) {
		return responsiveWidths(maxWidth, originalWidth).map((w) => {
			return `${getSrc({
				width: w,
				height: aspectRatio ? Math.round(w / aspectRatio) : void 0
			})} ${w}w`;
		}).join(", ");
	}
	const { node, placeholder = true, sizes: sizesOverride } = Astro.props;
	const images = sanitizeGalleryImages(node?.images);
	const columns = galleryColumns(node?.columns);
	const cellSizes = sizesOverride ?? gallerySizes(columns);
	if (!images.length) return null;
	const resolvedImages = await Promise.all(images.map(async (image) => {
		const { asset, alt = "", width, height } = image;
		const aspectRatio = width && height ? width / height : void 0;
		const objectPosition = focalPointToObjectPosition(image.focalX, image.focalY);
		let src = "";
		let srcset;
		let sizes;
		let astroImageSrc = "";
		const providerId = asset.provider;
		if (providerId && providerId !== "local") {
			const provider = await getMediaProvider(providerId);
			if (provider) try {
				const mediaValue = {
					provider: providerId,
					id: asset._ref,
					width,
					height,
					alt
				};
				const result = provider.getEmbed(mediaValue, {
					width,
					height
				});
				const embed = result instanceof Promise ? await result : result;
				if (embed.type === "image") {
					src = embed.src;
					if (embed.getSrc) {
						const maxWidth = width || 1200;
						srcset = generateSrcset(embed.getSrc, maxWidth, aspectRatio, width);
						sizes = cellSizes;
					}
				}
			} catch (error) {
				console.warn(`Failed to get embed for image ${asset._ref}:`, error);
			}
		}
		if (!src) {
			src = buildRenderMediaUrl(Astro.locals.emdash?.getPublicMediaUrl, {
				url: asset.url,
				id: asset._ref
			});
			if (width && height) {
				const absoluteSrc = optimizableMediaUrl(src, mediaOrigin(Astro));
				if (absoluteSrc && await canOptimizeImage(getImage, {
					src: absoluteSrc,
					width,
					height
				})) astroImageSrc = absoluteSrc;
			}
		}
		const dominantColor = cssColor(image.dominantColor);
		let placeholderStyle = "";
		if (placeholder && image.blurhash) {
			const { blurhashToImageCssString } = await import("./dist_DVoqMU4r.mjs");
			placeholderStyle = blurhashToImageCssString(image.blurhash);
		} else if (placeholder && dominantColor) placeholderStyle = `background-color: ${dominantColor};`;
		return {
			key: image._key,
			alt,
			caption: image.caption,
			width,
			height,
			src,
			srcset,
			sizes,
			astroImageSrc,
			placeholderStyle,
			objectPosition
		};
	}));
	return renderTemplate`${maybeRenderHead($$result)}<div class="emdash-gallery"${addAttribute(`--columns: ${columns}`, "style")} data-astro-cid-d6nmylgu>${resolvedImages.map((image) => renderTemplate`<figure class="emdash-gallery-item"${addAttribute(image.placeholderStyle || void 0, "style")} data-astro-cid-d6nmylgu>${image.astroImageSrc ? renderTemplate`${renderComponent($$result, "AstroImage", $$ResponsiveImage, {
		"src": image.astroImageSrc,
		"alt": image.alt,
		"width": image.width,
		"height": image.height,
		"layout": "constrained",
		"sizes": cellSizes,
		"style": image.objectPosition ? `object-position: ${image.objectPosition};` : void 0,
		"data-astro-cid-d6nmylgu": true
	})}` : renderTemplate`<img${addAttribute(image.src, "src")}${addAttribute(image.srcset, "srcset")}${addAttribute(image.sizes, "sizes")}${addAttribute(image.alt, "alt")}${addAttribute(image.width, "width")}${addAttribute(image.height, "height")} loading="lazy" decoding="async"${addAttribute(image.objectPosition ? `object-position: ${image.objectPosition};` : void 0, "style")} data-astro-cid-d6nmylgu>`}${image.caption && renderTemplate`<figcaption data-astro-cid-d6nmylgu>${image.caption}</figcaption>`}</figure>`)}</div>`;
}, "/Users/mac/Documents/Projects/lifestyle/mkt/tudonofree/site/node_modules/emdash/src/components/Gallery.astro", void 0);
// node_modules/emdash/src/components/Columns.astro
createAstro("https://apps.tudonofree.com");
var $$Columns = createComponent(($$result, $$props, $$slots) => {
	const Astro = $$result.createAstro($$props, $$slots);
	Astro.self = $$Columns;
	const { node } = Astro.props;
	const columns = node?.columns ?? [];
	if (!columns.length) return null;
	return renderTemplate`${maybeRenderHead($$result)}<div class="emdash-columns"${addAttribute(`--column-count: ${columns.length}`, "style")} data-astro-cid-sjaxkm7w>${columns.map((column) => {
		const width = cssLength(column.width);
		return renderTemplate`<div class="emdash-column"${addAttribute(width ? `flex-basis: ${width}` : void 0, "style")} data-astro-cid-sjaxkm7w>${renderComponent($$result, "PortableText", $$PortableText, {
			"value": column.content,
			"data-astro-cid-sjaxkm7w": true
		})}</div>`;
	})}</div>`;
}, "/Users/mac/Documents/Projects/lifestyle/mkt/tudonofree/site/node_modules/emdash/src/components/Columns.astro", void 0);
// node_modules/emdash/src/components/Break.astro
createAstro("https://apps.tudonofree.com");
var $$Break = createComponent(($$result, $$props, $$slots) => {
	const Astro = $$result.createAstro($$props, $$slots);
	Astro.self = $$Break;
	const { node } = Astro.props;
	const style = node?.style || "line";
	return renderTemplate`${style === "dots" ? renderTemplate`${maybeRenderHead($$result)}<div class="emdash-break emdash-break-dots" data-astro-cid-gvovdxls>• • •</div>` : style === "space" ? renderTemplate`<div class="emdash-break emdash-break-space" data-astro-cid-gvovdxls></div>` : renderTemplate`<hr class="emdash-break emdash-break-line" data-astro-cid-gvovdxls>`}`;
}, "/Users/mac/Documents/Projects/lifestyle/mkt/tudonofree/site/node_modules/emdash/src/components/Break.astro", void 0);
// node_modules/emdash/src/components/HtmlBlockFrame.astro
createAstro("https://apps.tudonofree.com");
var $$HtmlBlockFrame = createComponent(($$result, $$props, $$slots) => {
	const Astro = $$result.createAstro($$props, $$slots);
	Astro.self = $$HtmlBlockFrame;
	const MARKUP_RE = /[&"<>]/g;
	const ENTITIES = {
		"&": "&amp;",
		"\"": "&quot;",
		"<": "&lt;",
		">": "&gt;"
	};
	const title = "Embedded HTML";
	const frame = `<iframe class="emdash-html-block" data-emdash-html-block srcdoc="${buildHtmlBlockFrame({
		...Astro.props,
		title
	}).replace(MARKUP_RE, (char) => ENTITIES[char] ?? char)}" sandbox="${HTML_BLOCK_FRAME_SANDBOX}" title="${title}"></iframe>`;
	return renderTemplate`${renderComponent($$result, "Fragment", Fragment, {}, { "default": ($$result) => renderTemplate`${unescapeHTML(frame)}` })}${renderScript($$result, "/Users/mac/Documents/Projects/lifestyle/mkt/tudonofree/site/node_modules/emdash/src/components/HtmlBlockFrame.astro?astro&type=script&index=0&lang.ts")}`;
}, "/Users/mac/Documents/Projects/lifestyle/mkt/tudonofree/site/node_modules/emdash/src/components/HtmlBlockFrame.astro", void 0);
// node_modules/emdash/src/components/HtmlBlock.astro
createAstro("https://apps.tudonofree.com");
var $$HtmlBlock = createComponent(($$result, $$props, $$slots) => {
	const Astro = $$result.createAstro($$props, $$slots);
	Astro.self = $$HtmlBlock;
	const { node } = Astro.props;
	const { html, css = "", js = "", isolated } = htmlBlockFields(node ?? {});
	if (isolated ? !html.trim() && !css.trim() && !js.trim() : !html) return null;
	return renderTemplate`${isolated ? renderTemplate`${renderComponent($$result, "HtmlBlockFrame", $$HtmlBlockFrame, {
		"html": html,
		"css": css,
		"js": js,
		"data-astro-cid-7hlqo6bn": true
	})}` : renderTemplate`${maybeRenderHead($$result)}<div class="emdash-html-block" data-astro-cid-7hlqo6bn>${unescapeHTML(sanitizeContent(html))}</div>`}`;
}, "/Users/mac/Documents/Projects/lifestyle/mkt/tudonofree/site/node_modules/emdash/src/components/HtmlBlock.astro", void 0);
// node_modules/emdash/src/components/Iframe.astro
createAstro("https://apps.tudonofree.com");
var $$Iframe = createComponent(($$result, $$props, $$slots) => {
	const Astro = $$result.createAstro($$props, $$slots);
	Astro.self = $$Iframe;
	const SANDBOX = [
		"allow-scripts",
		"allow-same-origin",
		"allow-forms",
		"allow-popups",
		"allow-popups-to-escape-sandbox",
		"allow-presentation"
	];
	const ALLOWED_FEATURES = /* @__PURE__ */ new Set([
		"accelerometer",
		"autoplay",
		"clipboard-write",
		"encrypted-media",
		"fullscreen",
		"gyroscope",
		"picture-in-picture",
		"web-share"
	]);
	const isString = (value) => typeof value === "string";
	const dimension = (value) => typeof value === "number" && Number.isInteger(value) && value >= 1 && value <= 1e4 ? value : void 0;
	const FIELDS = /* @__PURE__ */ new Map([
		["_type", () => true],
		["_key", () => true],
		["src", isString],
		["title", isString],
		["width", (value) => dimension(value) !== void 0],
		["height", (value) => dimension(value) !== void 0],
		["allow", isString],
		["allowFullscreen", (value) => typeof value === "boolean"]
	]);
	const WHITESPACE_RE = /\s+/;
	const MARKUP_RE = /[&"<>]/g;
	const ENTITIES = {
		"&": "&amp;",
		"\"": "&quot;",
		"<": "&lt;",
		">": "&gt;"
	};
	function httpsUrl(value) {
		try {
			const url = new URL(typeof value === "string" ? value : "");
			return url.protocol === "https:" ? url : void 0;
		} catch {
			return;
		}
	}
	const { node } = Astro.props;
	const src = node && Object.entries(node).every(([key, value]) => value === void 0 || (FIELDS.get(key)?.(value) ?? false)) ? httpsUrl(node.src) : void 0;
	if (!src) return null;
	const width = dimension(node.width);
	const height = dimension(node.height);
	const size = width && height ? `aspect-ratio: ${width} / ${height}` : height ? `height: ${height}px` : void 0;
	const ownHosts = /* @__PURE__ */ new Set([Astro.url.host, Astro.site?.host]);
	const sandbox = SANDBOX.filter((token) => token !== "allow-same-origin" || !ownHosts.has(src.host)).join(" ");
	const allow = (typeof node.allow === "string" ? node.allow : "").split(";").map((directive) => directive.trim().split(WHITESPACE_RE)).filter(([feature = "", ...origins]) => ALLOWED_FEATURES.has(feature) && !origins.includes("'none'")).map(([feature]) => feature).join("; ");
	const escape = (value) => value.replace(MARKUP_RE, (char) => ENTITIES[char] ?? char);
	const frame = `<iframe ${[
		`src="${escape(src.href)}"`,
		`title="${escape(node.title || "Embedded content")}"`,
		"loading=\"lazy\"",
		"referrerpolicy=\"strict-origin-when-cross-origin\"",
		`sandbox="${sandbox}"`,
		allow && `allow="${allow}"`,
		node.allowFullscreen === true && "allowfullscreen"
	].filter(Boolean).join(" ")}></iframe>`;
	return renderTemplate`${maybeRenderHead($$result)}<div class="emdash-iframe"${addAttribute(size, "style")} data-astro-cid-fhxykd76>${renderComponent($$result, "Fragment", Fragment, {}, { "default": ($$result) => renderTemplate`${unescapeHTML(frame)}` })}</div>`;
}, "/Users/mac/Documents/Projects/lifestyle/mkt/tudonofree/site/node_modules/emdash/src/components/Iframe.astro", void 0);
// node_modules/emdash/src/content/converters/video.ts
/**
* The editor's video block, with the admin editor's rules for its shape and
* its ProseMirror attributes.
*/
/**
* Whether a block is the editor's own video block. A `video` block with other
* fields, or values of other types, belongs to a plugin.
*/
function isPortableTextVideoBlock(block) {
	return isVideoBlock(block);
}
// node_modules/emdash/src/components/Video.astro
createAstro("https://apps.tudonofree.com");
var $$Video = createComponent(async ($$result, $$props, $$slots) => {
	const Astro = $$result.createAstro($$props, $$slots);
	Astro.self = $$Video;
	const { node } = Astro.props;
	const asset = isPortableTextVideoBlock(node) ? node.asset : void 0;
	if (!asset) return null;
	const { caption, width, height } = node;
	const providerId = asset.provider && asset.provider !== "local" ? asset.provider : void 0;
	let embed;
	if (providerId) try {
		const result = await (await getMediaProvider(providerId))?.getEmbed({
			provider: providerId,
			id: asset._ref,
			width,
			height
		}, {
			width,
			height
		});
		if (result?.type === "video" && (result.src || result.sources?.length)) embed = result;
	} catch (error) {
		console.warn(`Failed to get embed for video ${asset._ref}:`, error);
	}
	else {
		const src = buildRenderMediaUrl(Astro.locals.emdash?.getPublicMediaUrl, { url: asset.url });
		if (src) embed = {
			type: "video",
			src,
			width,
			height,
			controls: true,
			preload: "metadata"
		};
	}
	if (!embed) return null;
	const url = (value) => value?.replaceAll("<", "%3C").replaceAll(">", "%3E");
	return renderTemplate`${maybeRenderHead($$result)}<figure class="emdash-video" data-astro-cid-ymu5gvpn><video${addAttribute(embed.sources?.length ? void 0 : url(embed.src), "src")}${addAttribute(url(embed.poster), "poster")}${addAttribute(embed.width ?? width, "width")}${addAttribute(embed.height ?? height, "height")}${addAttribute(embed.controls ?? true, "controls")}${addAttribute(embed.autoplay, "autoplay")}${addAttribute(embed.muted, "muted")}${addAttribute(embed.loop, "loop")}${addAttribute(embed.playsinline ?? true, "playsinline")}${addAttribute(embed.preload ?? "metadata", "preload")}${addAttribute(embed.crossorigin, "crossorigin")} data-astro-cid-ymu5gvpn>${embed.src && embed.sources?.length ? renderTemplate`<source${addAttribute(url(embed.src), "src")} data-astro-cid-ymu5gvpn>` : null}${embed.sources?.map((source) => renderTemplate`<source${addAttribute(url(source.src), "src")}${addAttribute(source.type, "type")} data-astro-cid-ymu5gvpn>`)}</video>${caption && renderTemplate`<figcaption data-astro-cid-ymu5gvpn>${caption}</figcaption>`}</figure>`;
}, "/Users/mac/Documents/Projects/lifestyle/mkt/tudonofree/site/node_modules/emdash/src/components/Video.astro", void 0);
// node_modules/emdash/src/components/marks/Link.astro
createAstro("https://apps.tudonofree.com");
var $$Link = createComponent(($$result, $$props, $$slots) => {
	const Astro = $$result.createAstro($$props, $$slots);
	Astro.self = $$Link;
	const { node } = Astro.props;
	const href = sanitizeHref(node?.markDef?.href);
	const blank = !href.startsWith("#") && node?.markDef?.blank;
	const rawTitle = node?.markDef?.title;
	const title = typeof rawTitle === "string" && rawTitle.trim() ? rawTitle : void 0;
	return renderTemplate`${maybeRenderHead($$result)}<a${addAttribute(href, "href")}${addAttribute(blank ? "_blank" : void 0, "target")}${addAttribute(blank ? "noopener noreferrer" : void 0, "rel")}${addAttribute(title, "title")}>${renderSlot($$result, $$slots["default"])}</a>`;
}, "/Users/mac/Documents/Projects/lifestyle/mkt/tudonofree/site/node_modules/emdash/src/components/marks/Link.astro", void 0);
// node_modules/emdash/src/components/marks/StrikeThrough.astro
var $$StrikeThrough = createComponent(($$result, $$props, $$slots) => {
	return renderTemplate`${maybeRenderHead($$result)}<s>${renderSlot($$result, $$slots["default"])}</s>`;
}, "/Users/mac/Documents/Projects/lifestyle/mkt/tudonofree/site/node_modules/emdash/src/components/marks/StrikeThrough.astro", void 0);
// node_modules/emdash/src/components/marks/Subscript.astro
var $$Subscript = createComponent(($$result, $$props, $$slots) => {
	return renderTemplate`${maybeRenderHead($$result)}<sub>${renderSlot($$result, $$slots["default"])}</sub>`;
}, "/Users/mac/Documents/Projects/lifestyle/mkt/tudonofree/site/node_modules/emdash/src/components/marks/Subscript.astro", void 0);
// node_modules/emdash/src/components/marks.ts
/**
* Shared mark component map for Portable Text rendering.
*
* Used by both the top-level `emdashComponents` config and individual block
* components (e.g. Table) that render nested inline content through the PT
* pipeline.
*/
var emdashMarkComponents = {
	superscript: createComponent(($$result, $$props, $$slots) => {
		return renderTemplate`${maybeRenderHead($$result)}<sup>${renderSlot($$result, $$slots["default"])}</sup>`;
	}, "/Users/mac/Documents/Projects/lifestyle/mkt/tudonofree/site/node_modules/emdash/src/components/marks/Superscript.astro", void 0),
	subscript: $$Subscript,
	underline: createComponent(($$result, $$props, $$slots) => {
		return renderTemplate`${maybeRenderHead($$result)}<u>${renderSlot($$result, $$slots["default"])}</u>`;
	}, "/Users/mac/Documents/Projects/lifestyle/mkt/tudonofree/site/node_modules/emdash/src/components/marks/Underline.astro", void 0),
	"strike-through": $$StrikeThrough,
	link: $$Link
};
// node_modules/emdash/src/components/Table.astro
createAstro("https://apps.tudonofree.com");
var $$Table = createComponent(($$result, $$props, $$slots) => {
	const Astro = $$result.createAstro($$props, $$slots);
	Astro.self = $$Table;
	const markComponents = { mark: emdashMarkComponents };
	const { node } = Astro.props;
	let generatedKey = 0;
	const normalized = normalizePortableTextTable(node, {
		path: "render:table",
		createKey: () => `render-table-${generatedKey++}`
	});
	const table = normalized.ok ? normalized.table : normalized.renderFallback;
	const resolveCellMarkDefs = table ? createPortableTextTableCellMarkResolver(table) : void 0;
	const rawRows = table ? void 0 : getRawRows(normalized.raw);
	const placedRows = table ? placeCells(table) : [];
	const visualWidth = normalized.ok ? normalized.width : table ? getVisualWidth(placedRows) : getRawWidth(rawRows ?? []);
	const columnWidths = table ? getPortableTextTableColumnWidths(table) : void 0;
	const minimumWidth = columnWidths ? columnWidths.reduce((total, columnWidth) => total + columnWidth, 0) : visualWidth * 96;
	const hasHeaderRow = table?.hasHeaderRow === true && table.rows[0]?.cells.length > 0 && table.rows[0].cells.every((cell) => cell.isHeader === true && (cell.rowspan ?? 1) === 1);
	const headerRow = hasHeaderRow ? placedRows[0] : void 0;
	const bodyRows = hasHeaderRow ? placedRows.slice(1) : placedRows;
	function placeCells(value) {
		const occupied = Array.from({ length: value.rows.length }, () => /* @__PURE__ */ new Set());
		return value.rows.map((row, rowIndex) => {
			let column = 0;
			return row.cells.map((cell) => {
				while (occupied[rowIndex]?.has(column)) column++;
				const start = column;
				const colspan = cell.colspan ?? 1;
				const rowspan = cell.rowspan ?? 1;
				for (let rowOffset = 0; rowOffset < rowspan; rowOffset++) for (let columnOffset = 0; columnOffset < colspan; columnOffset++) occupied[rowIndex + rowOffset]?.add(start + columnOffset);
				column += colspan;
				return {
					cell,
					column: start
				};
			});
		});
	}
	function getVisualWidth(rows) {
		let result = 1;
		for (const row of rows) for (const { cell, column } of row) result = Math.max(result, column + (cell.colspan ?? 1));
		return result;
	}
	function getRawRows(value) {
		return isRecord(value) && Array.isArray(value.rows) ? value.rows : [];
	}
	function getRawCells(value) {
		return isRecord(value) && Array.isArray(value.cells) ? value.cells : [];
	}
	function getRawWidth(rows) {
		let rawWidth = 1;
		for (const row of rows) rawWidth = Math.max(rawWidth, getRawCells(row).length);
		return rawWidth;
	}
	function recoverRawCellText(value, depth = 0) {
		if (depth > 32) return "";
		if (typeof value === "string") return value;
		if (Array.isArray(value)) return value.map((entry) => recoverRawCellText(entry, depth + 1)).join("");
		if (!isRecord(value)) return "";
		if (typeof value.text === "string") return value.text;
		if (typeof value.content === "string") return value.content;
		return recoverRawCellText(Array.isArray(value.content) ? value.content : Array.isArray(value.children) ? value.children : [], depth + 1);
	}
	function isRecord(value) {
		return typeof value === "object" && value !== null && !Array.isArray(value);
	}
	function cellToBlock(cell) {
		return [{
			_type: "block",
			_key: cell._key,
			style: "normal",
			children: cell.content,
			markDefs: resolveCellMarkDefs?.(cell) ?? []
		}];
	}
	function cellAttributes(cell, scope) {
		return {
			scope,
			colspan: (cell.colspan ?? 1) > 1 ? cell.colspan : void 0,
			rowspan: (cell.rowspan ?? 1) > 1 ? cell.rowspan : void 0,
			style: cell.textAlign ? `text-align: ${cell.textAlign};` : void 0
		};
	}
	return renderTemplate`${maybeRenderHead($$result)}<div class="emdash-table-wrapper" data-astro-cid-7uypp5bz><table class="emdash-table"${addAttribute(`min-width: ${minimumWidth}px;`, "style")} data-astro-cid-7uypp5bz>${table ? renderTemplate`${renderComponent($$result, "Fragment", Fragment, {}, { "default": ($$result) => renderTemplate`${columnWidths && renderTemplate`<colgroup data-astro-cid-7uypp5bz>${columnWidths.map((columnWidth) => renderTemplate`<col${addAttribute(`width: ${columnWidth}px;`, "style")} data-astro-cid-7uypp5bz>`)}</colgroup>`}${headerRow && renderTemplate`<thead data-astro-cid-7uypp5bz><tr data-astro-cid-7uypp5bz>${headerRow.map(({ cell }) => renderTemplate`<th${spreadAttributes(cellAttributes(cell, "col"))} data-astro-cid-7uypp5bz>${renderComponent($$result, "PortableText", $$PortableText$1, {
		"value": cellToBlock(cell),
		"components": markComponents,
		"data-astro-cid-7uypp5bz": true
	})}</th>`)}</tr></thead>`}<tbody data-astro-cid-7uypp5bz>${bodyRows.map((row) => renderTemplate`<tr data-astro-cid-7uypp5bz>${row.map(({ cell, column }) => {
		const CellTag = cell.isHeader ? "th" : "td";
		const scope = cell.isHeader && column === 0 && (cell.rowspan ?? 1) === 1 ? "row" : void 0;
		return renderTemplate`${renderComponent($$result, "CellTag", CellTag, {
			...cellAttributes(cell, scope),
			"data-astro-cid-7uypp5bz": true
		}, { "default": ($$result) => renderTemplate`${renderComponent($$result, "PortableText", $$PortableText$1, {
			"value": cellToBlock(cell),
			"components": markComponents,
			"data-astro-cid-7uypp5bz": true
		})}` })}`;
	})}</tr>`)}</tbody>` })}` : renderTemplate`<tbody data-astro-cid-7uypp5bz>${rawRows?.map((row) => renderTemplate`<tr data-astro-cid-7uypp5bz>${getRawCells(row).map((cell) => renderTemplate`<td data-astro-cid-7uypp5bz>${recoverRawCellText(cell)}</td>`)}</tr>`)}</tbody>`}</table></div>`;
}, "/Users/mac/Documents/Projects/lifestyle/mkt/tudonofree/site/node_modules/emdash/src/components/Table.astro", void 0);
// node_modules/emdash/src/components/Button.astro
createAstro("https://apps.tudonofree.com");
var $$Button = createComponent(($$result, $$props, $$slots) => {
	const Astro = $$result.createAstro($$props, $$slots);
	Astro.self = $$Button;
	const { node } = Astro.props;
	const { text, url: rawUrl, style = "default" } = node ?? {};
	const url = rawUrl ? sanitizeHref(rawUrl) : void 0;
	return renderTemplate`${url ? renderTemplate`${maybeRenderHead($$result)}<a${addAttribute(url, "href")}${addAttribute(["emdash-button", `emdash-button--${style}`], "class:list")} data-astro-cid-i644adhy>${text}</a>` : renderTemplate`<span${addAttribute(["emdash-button", `emdash-button--${style}`], "class:list")} data-astro-cid-i644adhy>${text}</span>`}`;
}, "/Users/mac/Documents/Projects/lifestyle/mkt/tudonofree/site/node_modules/emdash/src/components/Button.astro", void 0);
// node_modules/emdash/src/components/Buttons.astro
createAstro("https://apps.tudonofree.com");
var $$Buttons = createComponent(($$result, $$props, $$slots) => {
	const Astro = $$result.createAstro($$props, $$slots);
	Astro.self = $$Buttons;
	const { node } = Astro.props;
	const { buttons = [], layout = "horizontal" } = node ?? {};
	return renderTemplate`${maybeRenderHead($$result)}<div${addAttribute(["emdash-buttons", `emdash-buttons--${layout}`], "class:list")} data-astro-cid-pxkpowas>${buttons.map((button) => renderTemplate`${renderComponent($$result, "Button", $$Button, {
		"node": button,
		"data-astro-cid-pxkpowas": true
	})}`)}</div>`;
}, "/Users/mac/Documents/Projects/lifestyle/mkt/tudonofree/site/node_modules/emdash/src/components/Buttons.astro", void 0);
// node_modules/emdash/src/components/Cover.astro
createAstro("https://apps.tudonofree.com");
var $$Cover = createComponent(($$result, $$props, $$slots) => {
	const Astro = $$result.createAstro($$props, $$slots);
	Astro.self = $$Cover;
	const { node } = Astro.props;
	const { backgroundImage, backgroundVideo, content = [], alignment = "center" } = node ?? {};
	const overlayColor = cssColor(node?.overlayColor);
	const overlayOpacity = cssOpacity(node?.overlayOpacity) ?? .5;
	const minHeight = cssLength(node?.minHeight) ?? "300px";
	const hasBackground = backgroundImage || backgroundVideo;
	const overlayStyle = overlayColor ? `background-color: ${overlayColor}; opacity: ${overlayOpacity};` : `background-color: rgba(0, 0, 0, ${overlayOpacity});`;
	return renderTemplate`${maybeRenderHead($$result)}<div${addAttribute(["emdash-cover", `emdash-cover--align-${alignment}`], "class:list")}${addAttribute(`min-height: ${minHeight};`, "style")} data-astro-cid-g6rigryn>${backgroundImage && !backgroundVideo && renderTemplate`<img${addAttribute(backgroundImage, "src")} alt="" class="emdash-cover__background" loading="lazy" data-astro-cid-g6rigryn>`}${backgroundVideo && renderTemplate`<video class="emdash-cover__background emdash-cover__video" autoplay muted loop playsinline data-astro-cid-g6rigryn><source${addAttribute(backgroundVideo, "src")} data-astro-cid-g6rigryn></video>`}${hasBackground && renderTemplate`<div class="emdash-cover__overlay"${addAttribute(overlayStyle, "style")} data-astro-cid-g6rigryn></div>`}<div class="emdash-cover__content" data-astro-cid-g6rigryn>${renderComponent($$result, "PortableText", $$PortableText, {
		"value": content,
		"data-astro-cid-g6rigryn": true
	})}</div></div>`;
}, "/Users/mac/Documents/Projects/lifestyle/mkt/tudonofree/site/node_modules/emdash/src/components/Cover.astro", void 0);
// node_modules/emdash/src/components/File.astro
createAstro("https://apps.tudonofree.com");
var $$File = createComponent(($$result, $$props, $$slots) => {
	const Astro = $$result.createAstro($$props, $$slots);
	Astro.self = $$File;
	const { node } = Astro.props;
	const { url: rawUrl, filename, showDownloadButton = true } = node ?? {};
	const url = sanitizeHref(rawUrl);
	const displayName = filename || url?.split("/").pop()?.split("?")[0] || "Download";
	return renderTemplate`${maybeRenderHead($$result)}<div class="emdash-file" data-astro-cid-dsnn5jk3><a${addAttribute(url, "href")} class="emdash-file__link"${addAttribute(filename, "download")} data-astro-cid-dsnn5jk3><svg class="emdash-file__icon" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" data-astro-cid-dsnn5jk3><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" data-astro-cid-dsnn5jk3></path><polyline points="14 2 14 8 20 8" data-astro-cid-dsnn5jk3></polyline></svg><span class="emdash-file__name" data-astro-cid-dsnn5jk3>${displayName}</span></a>${showDownloadButton && renderTemplate`<a${addAttribute(url, "href")} class="emdash-file__download"${addAttribute(filename, "download")} aria-label="Download file" data-astro-cid-dsnn5jk3><svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" data-astro-cid-dsnn5jk3><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" data-astro-cid-dsnn5jk3></path><polyline points="7 10 12 15 17 10" data-astro-cid-dsnn5jk3></polyline><line x1="12" y1="15" x2="12" y2="3" data-astro-cid-dsnn5jk3></line></svg></a>`}</div>`;
}, "/Users/mac/Documents/Projects/lifestyle/mkt/tudonofree/site/node_modules/emdash/src/components/File.astro", void 0);
// node_modules/emdash/src/components/Pullquote.astro
createAstro("https://apps.tudonofree.com");
var $$Pullquote = createComponent(($$result, $$props, $$slots) => {
	const Astro = $$result.createAstro($$props, $$slots);
	Astro.self = $$Pullquote;
	const { node } = Astro.props;
	const { text, citation } = node ?? {};
	return renderTemplate`${maybeRenderHead($$result)}<figure class="emdash-pullquote" data-astro-cid-mtrxdgkr><blockquote class="emdash-pullquote__text" data-astro-cid-mtrxdgkr>${text}</blockquote>${citation && renderTemplate`<figcaption class="emdash-pullquote__citation" data-astro-cid-mtrxdgkr>&mdash; ${citation}</figcaption>`}</figure>`;
}, "/Users/mac/Documents/Projects/lifestyle/mkt/tudonofree/site/node_modules/emdash/src/components/Pullquote.astro", void 0);
// node_modules/emdash/src/components/BlockquoteGroup.astro
createAstro("https://apps.tudonofree.com");
var $$BlockquoteGroup = createComponent(($$result, $$props, $$slots) => {
	const Astro = $$result.createAstro($$props, $$slots);
	Astro.self = $$BlockquoteGroup;
	const { node } = Astro.props;
	const paragraphs = (node?.blocks ?? []).map((block) => ({
		...block,
		style: "normal"
	}));
	return renderTemplate`${maybeRenderHead($$result)}<blockquote>${renderComponent($$result, "PortableText", $$PortableText$1, {
		"value": paragraphs,
		"components": {
			block: $$Block,
			mark: emdashMarkComponents
		}
	})}</blockquote>`;
}, "/Users/mac/Documents/Projects/lifestyle/mkt/tudonofree/site/node_modules/emdash/src/components/BlockquoteGroup.astro", void 0);
// node_modules/emdash/src/components/OrderedList.astro
createAstro("https://apps.tudonofree.com");
var $$OrderedList = createComponent(($$result, $$props, $$slots) => {
	const Astro = $$result.createAstro($$props, $$slots);
	Astro.self = $$OrderedList;
	const { node, index: _index, isInline: _isInline, ...attrs } = Astro.props;
	const start = normalizeListStart(node.start) ?? 1;
	return renderTemplate`${maybeRenderHead($$result)}<ol${spreadAttributes(attrs)}${addAttribute(start === 1 ? void 0 : start, "start")}>${renderSlot($$result, $$slots["default"])}</ol>`;
}, "/Users/mac/Documents/Projects/lifestyle/mkt/tudonofree/site/node_modules/emdash/src/components/OrderedList.astro", void 0);
// node_modules/emdash/src/page/metadata.ts
/** Schemes safe for use in link href attributes */
var SAFE_HREF_RE = /^(https?|at):\/\//i;
var HTML_ESCAPE_MAP = {
	"&": "&amp;",
	"<": "&lt;",
	">": "&gt;",
	"\"": "&quot;",
	"'": "&#39;"
};
var HTML_ESCAPE_RE = /[&<>"']/g;
/** Escape a string for safe use in an HTML attribute value */
function escapeHtmlAttr(value) {
	return value.replace(HTML_ESCAPE_RE, (ch) => HTML_ESCAPE_MAP[ch] ?? ch);
}
/** Validate that a URL uses a safe scheme (http, https, at) */
function isSafeHref(url) {
	return SAFE_HREF_RE.test(url);
}
var JSONLD_LT_RE = /</g;
var JSONLD_GT_RE = />/g;
var JSONLD_U2028_RE = /\u2028/g;
var JSONLD_U2029_RE = /\u2029/g;
/**
* Safely serialize a value for embedding in a <script type="application/ld+json"> tag.
*
* Plain JSON.stringify is not sufficient because:
* - "<\/script>" in a nested string breaks out of the script tag
* - "<!--" can open an HTML comment
* - U+2028/U+2029 are line terminators in some JS engines
*/
function safeJsonLdSerialize(value) {
	return JSON.stringify(value).replace(JSONLD_LT_RE, "\\u003c").replace(JSONLD_GT_RE, "\\u003e").replace(JSONLD_U2028_RE, "\\u2028").replace(JSONLD_U2029_RE, "\\u2029");
}
async function createSha256CspHash(value) {
	const digest = await crypto.subtle.digest("SHA-256", new TextEncoder().encode(value));
	const bytes = new Uint8Array(digest);
	let binary = "";
	for (const byte of bytes) binary += String.fromCharCode(byte);
	return `sha256-${btoa(binary)}`;
}
/**
* Register JSON-LD hashes with Astro's CSP runtime when CSP is enabled.
*
* The getter stays lazy because Astro warns when `Astro.csp` is accessed on a
* project that has not enabled its built-in CSP support.
*/
async function registerJsonLdCspHashes(enabled, getCsp, scripts) {
	if (!enabled || scripts.length === 0) return;
	const csp = getCsp();
	if (!csp) return;
	await Promise.all(scripts.map(async ({ json }) => {
		csp.insertScriptHash(await createSha256CspHash(json));
	}));
}
/**
* Resolve a flat list of contributions into deduplicated metadata.
* First contribution wins for any given dedupe key.
*/
function resolvePageMetadata(contributions) {
	const result = {
		meta: [],
		properties: [],
		links: [],
		jsonld: []
	};
	const seenMeta = /* @__PURE__ */ new Set();
	const seenProperties = /* @__PURE__ */ new Set();
	const seenLinks = /* @__PURE__ */ new Set();
	const seenJsonLd = /* @__PURE__ */ new Set();
	for (const c of contributions) switch (c.kind) {
		case "meta": {
			const dedupeKey = c.key ?? c.name;
			if (seenMeta.has(dedupeKey)) continue;
			seenMeta.add(dedupeKey);
			result.meta.push({
				name: c.name,
				content: c.content
			});
			break;
		}
		case "property": {
			const dedupeKey = c.key ?? c.property;
			if (seenProperties.has(dedupeKey)) continue;
			seenProperties.add(dedupeKey);
			result.properties.push({
				property: c.property,
				content: c.content
			});
			break;
		}
		case "link":
			if (!isSafeHref(c.href)) {
				if (Object.assign({
					"ASSETS_PREFIX": void 0,
					"BASE_URL": "/",
					"DEV": false,
					"MODE": "production",
					"PROD": true,
					"SITE": "https://apps.tudonofree.com",
					"SSR": true
				}, { _: "/Users/mac/Documents/Projects/lifestyle/mkt/tudonofree/site/node_modules/.bin/astro" })?.DEV) console.warn(`[page:metadata] Rejected link contribution with unsafe href scheme: ${c.href}`);
				continue;
			}
			if (c.rel === "canonical") {
				if (seenLinks.has("canonical")) continue;
				seenLinks.add("canonical");
			} else {
				const dedupeKey = c.key ?? c.hreflang ?? c.href;
				if (seenLinks.has(dedupeKey)) continue;
				seenLinks.add(dedupeKey);
			}
			result.links.push({
				rel: c.rel,
				href: c.href,
				...c.hreflang && { hreflang: c.hreflang }
			});
			break;
		case "jsonld":
			if (c.id) {
				if (seenJsonLd.has(c.id)) continue;
				seenJsonLd.add(c.id);
			}
			result.jsonld.push({
				id: c.id,
				json: safeJsonLdSerialize(c.graph)
			});
	}
	return result;
}
/** Render resolved metadata to an HTML string for embedding in <head> */
function renderPageMetadata(metadata, options = {}) {
	const parts = [];
	const includeJsonLd = options.includeJsonLd ?? true;
	for (const m of metadata.meta) parts.push(`<meta name="${escapeHtmlAttr(m.name)}" content="${escapeHtmlAttr(m.content)}">`);
	for (const p of metadata.properties) parts.push(`<meta property="${escapeHtmlAttr(p.property)}" content="${escapeHtmlAttr(p.content)}">`);
	for (const l of metadata.links) {
		let tag = `<link rel="${escapeHtmlAttr(l.rel)}" href="${escapeHtmlAttr(l.href)}"`;
		if (l.hreflang) tag += ` hreflang="${escapeHtmlAttr(l.hreflang)}"`;
		tag += ">";
		parts.push(tag);
	}
	if (includeJsonLd) for (const j of metadata.jsonld) parts.push(`<script type="application/ld+json">${j.json}<\/script>`);
	return parts.join("\n");
}
// node_modules/emdash/src/page/fragments.ts
/** Escape sequences that would break out of a script tag */
var SCRIPT_CLOSE_RE = /<\//g;
/**
* Filter contributions to a specific placement and deduplicate.
* - Contributions with the same `key + placement` are deduped (first wins).
* - External scripts with the same `src + placement` are deduped.
*/
function resolveFragments(contributions, placement) {
	const filtered = contributions.filter((c) => c.placement === placement);
	const seen = /* @__PURE__ */ new Set();
	const result = [];
	for (const c of filtered) {
		if (c.key) {
			const dedupeKey = `key:${c.key}`;
			if (seen.has(dedupeKey)) continue;
			seen.add(dedupeKey);
		} else if (c.kind === "external-script") {
			const dedupeKey = `src:${c.src}`;
			if (seen.has(dedupeKey)) continue;
			seen.add(dedupeKey);
		}
		result.push(c);
	}
	return result;
}
var EVENT_HANDLER_RE = /^on/i;
function renderAttributes(attrs) {
	return Object.entries(attrs).filter(([k]) => !EVENT_HANDLER_RE.test(k)).map(([k, v]) => ` ${escapeHtmlAttr(k)}="${escapeHtmlAttr(v)}"`).join("");
}
/** Render a single fragment contribution to HTML */
function renderFragment(c) {
	switch (c.kind) {
		case "external-script": {
			let tag = `<script src="${escapeHtmlAttr(c.src)}"`;
			if (c.async) tag += " async";
			if (c.defer) tag += " defer";
			if (c.attributes) tag += renderAttributes(c.attributes);
			tag += "><\/script>";
			return tag;
		}
		case "inline-script": {
			let tag = "<script";
			if (c.attributes) tag += renderAttributes(c.attributes);
			tag += `>${c.code.replace(SCRIPT_CLOSE_RE, "<\\/")}<\/script>`;
			return tag;
		}
		case "html": return c.html;
	}
}
/** Render a list of fragment contributions to an HTML string */
function renderFragments(contributions, placement) {
	return resolveFragments(contributions, placement).map(renderFragment).join("\n");
}
// node_modules/emdash/src/components/JsonLdScript.astro
createAstro("https://apps.tudonofree.com");
var $$JsonLdScript = createComponent(($$result, $$props, $$slots) => {
	const Astro = $$result.createAstro($$props, $$slots);
	Astro.self = $$JsonLdScript;
	const { json } = Astro.props;
	return renderTemplate`<script type="application/ld+json">${unescapeHTML(json)}<\/script>`;
}, "/Users/mac/Documents/Projects/lifestyle/mkt/tudonofree/site/node_modules/emdash/src/components/JsonLdScript.astro", void 0);
// node_modules/emdash/src/seo/media-url.ts
/**
* Resolve a stored SEO image reference to a URL.
*
* The CMS SEO panel stores `seo_image` in one of these shapes:
* - an absolute URL (`https://...`) — returned as-is;
* - a root-relative path that already includes the media API prefix
*   (`/_emdash/api/media/file/01KS....webp`) — prefixed with `siteUrl`;
* - a bare media id (`01KS...`) — expanded to the media API path, then
*   prefixed with `siteUrl`.
*
* Shared by the SEO meta builder (`og:image`) and the sitemap route
* (`<image:image>`) so both resolve image references identically.
*/
var TRAILING_SLASH_RE$1 = /\/$/;
var ABSOLUTE_URL_RE$1 = /^https?:\/\//i;
function buildSeoImageUrl(imageRef, siteUrl) {
	if (ABSOLUTE_URL_RE$1.test(imageRef)) return imageRef;
	if (imageRef.startsWith("//")) return imageRef;
	if (imageRef.startsWith("/")) return siteUrl ? `${siteUrl.replace(TRAILING_SLASH_RE$1, "")}${imageRef}` : imageRef;
	const mediaPath = `/_emdash/api/media/file/${imageRef}`;
	return siteUrl ? `${siteUrl.replace(TRAILING_SLASH_RE$1, "")}${mediaPath}` : mediaPath;
}
/**
* Resolve a stored SEO canonical value to a URL.
*
* The SEO panel accepts absolute URLs, root-relative paths, and bare
* relative paths. Relative paths are joined with `siteUrl` (adding a
* leading slash when missing, so we never produce
* `https://example.composts/x`). Without a `siteUrl` the value is
* returned as-is. Absolute output matters here: the resolved value feeds
* `<link rel="canonical">` and `og:url`, both of which search engines and
* scrapers expect fully qualified.
*/
function resolveSeoCanonicalUrl(canonical, siteUrl) {
	if (!siteUrl || ABSOLUTE_URL_RE$1.test(canonical) || canonical.startsWith("//")) return canonical;
	const path = canonical.startsWith("/") ? canonical : `/${canonical}`;
	return `${siteUrl.replace(TRAILING_SLASH_RE$1, "")}${path}`;
}
// node_modules/emdash/src/page/jsonld.ts
/**
* Remove null/undefined values from a JSON-LD object recursively.
* JSON-LD validators prefer absent keys over null values.
*/
function cleanJsonLd(obj) {
	const cleaned = {};
	for (const [key, value] of Object.entries(obj)) if (value !== void 0 && value !== null) {
		if (typeof value === "object" && !Array.isArray(value)) cleaned[key] = cleanJsonLd(value);
		else cleaned[key] = value;
	}
	return cleaned;
}
/**
* Site origin to use for JSON-LD node identifiers.
*
* `page.siteUrl` wins over `page.url` so IDs stay stable when a theme
* overrides the public origin. Falls back to the raw canonical or URL only
* when neither parses as a URL.
*/
function siteOrigin(page) {
	if (page.siteUrl) try {
		return new URL(page.siteUrl).origin;
	} catch {
		return page.siteUrl;
	}
	try {
		return new URL(page.url).origin;
	} catch {
		return page.canonical || page.url;
	}
}
/**
* Build a BlogPosting JSON-LD graph from page context.
* Used for article-type content pages.
*
* @param page - Page context for the current request.
* @param defaultOgImage - Optional site-wide fallback image URL, used when
*   the page has no own OG image. Matches the fallback applied to `og:image`
*   in `generateBaseSeoContributions`.
*/
function buildBlogPostingJsonLd(page, defaultOgImage) {
	if (page.pageType !== "article" || !page.canonical) return null;
	const ogTitle = page.seo?.ogTitle ?? page.pageTitle ?? page.title;
	const description = page.seo?.ogDescription || page.description;
	const ogImage = page.seo?.ogImage || page.image || defaultOgImage || null;
	const publishedTime = page.articleMeta?.publishedTime;
	const modifiedTime = page.articleMeta?.modifiedTime;
	const author = page.articleMeta?.author;
	const siteName = page.siteName;
	return cleanJsonLd({
		"@context": "https://schema.org",
		"@type": "BlogPosting",
		"@id": `${page.canonical}#article`,
		headline: ogTitle,
		description,
		image: ogImage || void 0,
		url: page.canonical,
		datePublished: publishedTime || void 0,
		dateModified: modifiedTime || publishedTime || void 0,
		author: author ? {
			"@type": "Person",
			name: author
		} : void 0,
		publisher: siteName ? {
			"@type": "Organization",
			"@id": `${siteOrigin(page)}/#organization`,
			name: siteName
		} : void 0,
		mainEntityOfPage: {
			"@type": "WebPage",
			"@id": page.canonical
		}
	});
}
/**
* Build a WebSite JSON-LD graph from page context.
* Used for non-article pages (homepage, listing pages, etc.)
*/
function buildWebSiteJsonLd(page) {
	const siteName = page.siteName;
	if (!siteName) return null;
	const siteUrl = siteOrigin(page);
	return cleanJsonLd({
		"@context": "https://schema.org",
		"@type": "WebSite",
		"@id": `${siteUrl}/#website`,
		name: siteName,
		url: siteUrl
	});
}
// node_modules/emdash/src/page/seo-contributions.ts
/**
* Generate base metadata contributions from a page context's SEO data.
*
* @param page - Page context produced by the runtime for the current request.
* @param defaultOgImage - Optional site-wide fallback OG image URL, used when
*   the page has no own OG image (i.e., neither `seo.ogImage` nor `image`).
*   Sourced from `SiteSettings.seo.defaultOgImage` by `EmDashHead`.
*
* Returns an empty array if no SEO-relevant data is present.
*/
function generateBaseSeoContributions(page, defaultOgImage) {
	const contributions = [];
	const description = page.description;
	const ogTitle = page.seo?.ogTitle ?? page.pageTitle ?? page.title;
	const ogDescription = page.seo?.ogDescription || description;
	const ogImage = page.seo?.ogImage || page.image || defaultOgImage || null;
	const robots = page.seo?.robots;
	const canonical = page.canonical;
	const siteName = page.siteName;
	if (description) contributions.push({
		kind: "meta",
		name: "description",
		content: description
	});
	if (robots) contributions.push({
		kind: "meta",
		name: "robots",
		content: robots
	});
	if (canonical) contributions.push({
		kind: "link",
		rel: "canonical",
		href: canonical
	});
	contributions.push({
		kind: "property",
		property: "og:type",
		content: page.pageType === "article" ? "article" : "website"
	});
	if (ogTitle) contributions.push({
		kind: "property",
		property: "og:title",
		content: ogTitle
	});
	if (ogDescription) contributions.push({
		kind: "property",
		property: "og:description",
		content: ogDescription
	});
	if (ogImage) contributions.push({
		kind: "property",
		property: "og:image",
		content: ogImage
	});
	if (canonical) contributions.push({
		kind: "property",
		property: "og:url",
		content: canonical
	});
	if (siteName) contributions.push({
		kind: "property",
		property: "og:site_name",
		content: siteName
	});
	contributions.push({
		kind: "meta",
		name: "twitter:card",
		content: ogImage ? "summary_large_image" : "summary"
	});
	if (ogTitle) contributions.push({
		kind: "meta",
		name: "twitter:title",
		content: ogTitle
	});
	if (ogDescription) contributions.push({
		kind: "meta",
		name: "twitter:description",
		content: ogDescription
	});
	if (ogImage) contributions.push({
		kind: "meta",
		name: "twitter:image",
		content: ogImage
	});
	if (page.pageType === "article" && page.articleMeta) {
		const { publishedTime, modifiedTime, author } = page.articleMeta;
		if (publishedTime) contributions.push({
			kind: "property",
			property: "article:published_time",
			content: publishedTime
		});
		if (modifiedTime) contributions.push({
			kind: "property",
			property: "article:modified_time",
			content: modifiedTime
		});
		if (author) contributions.push({
			kind: "property",
			property: "article:author",
			content: author
		});
	}
	if (page.pageType === "article") {
		const blogPosting = buildBlogPostingJsonLd(page, defaultOgImage ?? null);
		if (blogPosting) contributions.push({
			kind: "jsonld",
			id: "primary",
			graph: blogPosting
		});
	} else if (siteName) {
		const webSite = buildWebSiteJsonLd(page);
		if (webSite) contributions.push({
			kind: "jsonld",
			id: "primary",
			graph: webSite
		});
	}
	return contributions;
}
/**
* Resolve the page context for rendering: overlay the entry's SEO panel
* values when they were primed for this request.
*
* Used by `<EmDashHead>`, `<EmDashBodyStart>`, and `<EmDashBodyEnd>` so
* head tags, JSON-LD, and every plugin hook — head and body fragments
* alike — see the same overlaid context. Returns the context unchanged
* for non-content pages or when nothing was primed. The peek is a
* request-cache read; site settings are only consulted when a panel
* exists (and are request-cached themselves), so this adds no queries.
*/
async function resolveSeoPanelPage(page, siteUrl) {
	if (!page.content) return page;
	const seo = await peekSeoPanel(page.content.collection, page.content.id);
	if (!seo) return page;
	return applySeoPanelToPageContext(page, seo, { siteUrl: siteUrl || page.siteUrl || (await getSiteSettings()).url || (URL.canParse(page.url) ? new URL(page.url).origin : "") });
}
/**
* Overlay a content entry's SEO panel data onto the page context.
*
* `<EmDashHead>` applies this overlay before anything consumes the context:
* editor-set panel values override whatever the template passed in, and
* because the overlaid context feeds plugin hooks, the base contributions,
* and the JSON-LD builders alike, structured data and head tags always
* agree. Plugins still override the rendered output via first-wins dedup.
*
* The `<title>` element itself stays the template's responsibility —
* head components can't replace it — so `seo.title` feeds
* `og:title` / `twitter:title` / the JSON-LD headline only. Templates that
* want the panel title in `<title>` keep using `getSeoMeta()`.
*
* Unset panel fields fall back to the template-provided values, so pages
* without SEO data are unaffected.
*/
function applySeoPanelToPageContext(page, seo, options = {}) {
	const siteUrl = options.siteUrl ?? void 0;
	const image = seo.image ? buildSeoImageUrl(seo.image, siteUrl) : null;
	const canonical = seo.canonical ? resolveSeoCanonicalUrl(seo.canonical, siteUrl) : null;
	return {
		...page,
		description: seo.description || page.description,
		canonical: canonical || page.canonical,
		image: image || page.image,
		seo: {
			...page.seo,
			ogTitle: seo.title || page.seo?.ogTitle,
			ogDescription: seo.description || page.seo?.ogDescription,
			ogImage: image || page.seo?.ogImage,
			robots: seo.noIndex ? "noindex, nofollow" : page.seo?.robots
		}
	};
}
/**
* Generate site-level SEO metadata contributions from SiteSettings.seo.
*
* These tags apply to every page (search engine ownership verification),
* so they're sourced from site settings rather than per-page context.
* Returns an empty array when no relevant settings are configured.
*/
function generateSiteSeoContributions(seoSettings) {
	const contributions = [];
	if (!seoSettings) return contributions;
	if (seoSettings.googleVerification) contributions.push({
		kind: "meta",
		name: "google-site-verification",
		content: seoSettings.googleVerification
	});
	if (seoSettings.bingVerification) contributions.push({
		kind: "meta",
		name: "msvalidate.01",
		content: seoSettings.bingVerification
	});
	return contributions;
}
// node_modules/emdash/src/page/site-identity.ts
/**
* Build the `<head>` HTML for site identity tags. Returns an empty string
* when no identity fields are configured.
*/
function renderSiteIdentity(input) {
	if (!input) return "";
	const parts = [];
	const favicon = input.favicon;
	if (favicon?.url) {
		let tag = `<link rel="icon" href="${escapeHtmlAttr(favicon.url)}"`;
		if (favicon.contentType) tag += ` type="${escapeHtmlAttr(favicon.contentType)}"`;
		tag += ">";
		parts.push(tag);
	}
	return parts.join("\n");
}
// node_modules/emdash/src/page/index.ts
/**
* Get the page runtime from Astro locals. Returns undefined when
* EmDash is not initialized (components render nothing in that case).
*/
function getPageRuntime(locals) {
	const emdash = locals.emdash;
	if (emdash && typeof emdash === "object" && "collectPageMetadata" in emdash && "collectPageFragments" in emdash) return emdash;
}
// node_modules/emdash/src/page/absolute-url.ts
var HTTP_URL_RE = /^https?:\/\//i;
/**
* Protocol-relative URLs (`//cdn.example.com/x.png`) are dropped outright.
* They have no legitimate use in `og:image` (scrapers want a full URL) and
* are a well-known SSRF vector when reflected through server-side
* fetchers. Anything starting with `//` returns `null`.
*/
var PROTOCOL_RELATIVE_RE = /^\/\//;
/**
* URL schemes we pass through unchanged because they are legitimately
* useful as OG image values. `data:image/*` is sometimes used for inline
* social cards (rare, but legal). Everything else with a scheme
* (`mailto:`, `tel:`, `file:`, `blob:`, custom protocols) would be garbage
* in an `og:image`; we return `null` so the caller can decide whether to
* fall back or drop the tag.
*/
var PASSTHROUGH_SCHEME_RE = /^data:image\//i;
/**
* Detects URLs that have a scheme other than http/https (and other than
* the data:image/ form we pass through). Used to short-circuit garbage
* input rather than treating it as a relative path.
*/
var OTHER_SCHEME_RE = /^[a-z][a-z0-9+.-]*:/i;
/**
* Any ASCII whitespace or C0/C1 control character anywhere in the URL is
* an injection signal — legitimate media URLs never contain them. Without
* this guard, an input like `"  https://attacker/x"` would slip past the
* scheme regexes (which are anchored at offset 0) and get joined as a
* relative path with the site origin, producing
* `https://site.example/  https://attacker/x` — confusing but not
* exploitable, plus more pathological shapes like leading newlines that
* could inject across header boundaries downstream.
*/
var WHITESPACE_OR_CONTROL_RE = /[\s\u0000-\u001f\u007f-\u009f]/;
var TRAILING_SLASH_RE = /\/$/;
/**
* `URL.origin` returns the literal string `"null"` (not the `null` value)
* for opaque origins like `data:`, `blob:`, and `about:blank`. Treating
* that as a valid origin would produce `null/og.png` in the output.
*/
function isUsableOrigin(origin) {
	return origin !== "null" && origin !== "";
}
/**
* Resolve the public origin to use when absolutizing a media URL.
*
* Precedence:
*  1. The configured `SiteSettings.url` (admin-controlled, canonical).
*  2. `PublicPageContext.siteUrl` (set by themes that override the origin,
*     e.g. when running behind a reverse proxy).
*  3. The origin parsed from `page.url`, which is the live request URL.
*
* Only `http:` and `https:` candidates count — anything else (e.g. `file:`,
* `data:`, `blob:`) would yield an unusable origin and is skipped. Returns
* `null` if no candidate parses to a usable HTTP(S) origin; callers should
* treat that as "leave the URL relative" rather than throw.
*/
function resolveSiteOrigin(configuredSiteUrl, page) {
	const candidates = [
		configuredSiteUrl,
		page.siteUrl,
		page.url
	];
	for (const candidate of candidates) {
		if (!candidate || typeof candidate !== "string") continue;
		try {
			const parsed = new URL(candidate);
			if (parsed.protocol !== "http:" && parsed.protocol !== "https:") continue;
			if (!isUsableOrigin(parsed.origin)) continue;
			return parsed.origin;
		} catch {}
	}
	return null;
}
/**
* Absolutize a media URL using the best available site origin.
*
* - Returns `null` for missing/empty input.
* - Passes through already-absolute `http(s):` URLs unchanged.
* - Passes through `data:image/*` URLs unchanged (rare but legal as OG
*   image content).
* - Returns `null` for protocol-relative URLs (`//cdn.com/x`): no
*   legitimate `og:image` use case, and a known SSRF vector when reflected
*   through server-side fetchers.
* - Returns `null` for any other scheme (`mailto:`, `blob:`, `file:`,
*   custom protocols): emitting those into `og:image` is worse than
*   omitting the tag.
* - Returns the original (relative) URL when no origin can be resolved —
*   preferable to dropping `og:image` outright because scrapers that follow
*   relative URLs are better off than ones that get nothing.
*
* @param url - The (possibly relative) media URL, e.g. `/_emdash/api/media/file/abc.jpg`.
* @param configuredSiteUrl - `SiteSettings.url` value (admin-controlled).
* @param page - The page context providing `siteUrl` and `url` fallbacks.
*/
function absolutizeMediaUrl(url, configuredSiteUrl, page) {
	if (!url) return null;
	if (WHITESPACE_OR_CONTROL_RE.test(url)) return null;
	if (HTTP_URL_RE.test(url)) return url;
	if (PASSTHROUGH_SCHEME_RE.test(url)) return url;
	if (PROTOCOL_RELATIVE_RE.test(url)) return null;
	if (OTHER_SCHEME_RE.test(url)) return null;
	const origin = resolveSiteOrigin(configuredSiteUrl, page);
	if (!origin) return url;
	const safePath = url.startsWith("/") ? url : `/${url}`;
	return `${origin.replace(TRAILING_SLASH_RE, "")}${safePath}`;
}
// node_modules/emdash/src/content/known-fields.ts
/**
* Reconcile an entry's keys with the fields its collection currently declares.
*
* A draft revision stores the whole `data` as JSON, so deleting a field leaves the old
* value inside the revision. Every content-write surface needs the same two rules to keep
* that from stranding the entry, so they live here rather than in one caller.
*/
/** Keys EmDash reserves (`_slug` and the like). No field declares them. */
function isReservedKey(key) {
	return key.startsWith("_");
}
/**
* The entry data without the keys the collection has no field for.
*
* Reserved keys are kept.
*/
function keepKnownFields(data, knownFieldSlugs) {
	const result = {};
	for (const [key, value] of Object.entries(data)) if (isReservedKey(key) || knownFieldSlugs.has(key)) result[key] = value;
	return result;
}
/**
* Incoming keys with no matching field that the entry already stores.
*
* Dropping these lets a read-then-write save succeed after the field was deleted. A key the
* entry has never stored is not returned, so a genuinely unknown field is still reported.
*/
function staleStoredKeys(data, stored, knownFieldSlugs) {
	return Object.keys(data).filter((key) => !isReservedKey(key) && !knownFieldSlugs.has(key) && Object.hasOwn(stored, key));
}
// node_modules/emdash/src/datetime-normalization.ts
var DatetimeNormalizationError = class extends Error {
	code;
	value;
	timezone;
	constructor(code, value, timezone) {
		const detail = code === "ambiguous" ? "occurs more than once because of a daylight-saving transition" : code === "nonexistent" ? "does not exist because of a daylight-saving transition" : code === "invalid_timezone" ? `uses an invalid site timezone (${timezone})` : code === "offset_required" ? "must include Z or an explicit UTC offset" : "is not a valid ISO 8601 datetime";
		super(`Datetime ${JSON.stringify(value)} ${detail}`);
		this.code = code;
		this.value = value;
		this.timezone = timezone;
		this.name = "DatetimeNormalizationError";
	}
};
function isRecord$2(value) {
	return typeof value === "object" && value !== null && !Array.isArray(value);
}
var NAIVE_DATETIME_PATTERN = /^(\d{4})-(\d{2})-(\d{2})(?:[T ](\d{2}):(\d{2})(?::(\d{2})(?:\.(\d{1,3}))?)?)?$/;
var EXPLICIT_OFFSET_PATTERN = /(?:Z|[+-]\d{2}:?\d{2})$/i;
var EXPLICIT_DATETIME_SCHEMA = datetime({ offset: true }).or(datetime({
	offset: true,
	precision: -1
}));
var OFFSET_SAMPLE_RANGE_MS = 1728e5;
var OFFSET_SAMPLE_STEP_MS = 216e5;
function parseNaiveDatetime(value) {
	const match = NAIVE_DATETIME_PATTERN.exec(value);
	if (!match) return null;
	const parts = {
		year: Number(match[1]),
		month: Number(match[2]),
		day: Number(match[3]),
		hour: Number(match[4] ?? 0),
		minute: Number(match[5] ?? 0),
		second: Number(match[6] ?? 0),
		millisecond: Number((match[7] ?? "0").padEnd(3, "0"))
	};
	const check = new Date(Date.UTC(parts.year, parts.month - 1, parts.day, parts.hour, parts.minute, parts.second, parts.millisecond));
	if (check.getUTCFullYear() !== parts.year || check.getUTCMonth() + 1 !== parts.month || check.getUTCDate() !== parts.day || check.getUTCHours() !== parts.hour || check.getUTCMinutes() !== parts.minute || check.getUTCSeconds() !== parts.second || check.getUTCMilliseconds() !== parts.millisecond) return null;
	return parts;
}
function zonedFormatter(timezone, value) {
	try {
		return new Intl.DateTimeFormat("en-US-u-ca-iso8601-nu-latn", {
			timeZone: timezone,
			year: "numeric",
			month: "2-digit",
			day: "2-digit",
			hour: "2-digit",
			minute: "2-digit",
			second: "2-digit",
			hourCycle: "h23"
		});
	} catch {
		throw new DatetimeNormalizationError("invalid_timezone", value, timezone);
	}
}
function zonedParts(formatter, epochMs) {
	const values = {};
	for (const part of formatter.formatToParts(new Date(epochMs))) if (part.type !== "literal") values[part.type] = Number(part.value);
	return {
		year: values.year ?? 0,
		month: values.month ?? 0,
		day: values.day ?? 0,
		hour: values.hour ?? 0,
		minute: values.minute ?? 0,
		second: values.second ?? 0
	};
}
function timezoneOffsetMs(formatter, epochMs) {
	const wholeSecond = Math.floor(epochMs / 1e3) * 1e3;
	const parts = zonedParts(formatter, wholeSecond);
	return Date.UTC(parts.year, parts.month - 1, parts.day, parts.hour, parts.minute, parts.second) - wholeSecond;
}
function sameLocalDatetime(formatter, epochMs, expected) {
	const actual = zonedParts(formatter, epochMs);
	return actual.year === expected.year && actual.month === expected.month && actual.day === expected.day && actual.hour === expected.hour && actual.minute === expected.minute && actual.second === expected.second && new Date(epochMs).getUTCMilliseconds() === expected.millisecond;
}
function resolveNaiveDatetime(value, timezone, parts) {
	const formatter = zonedFormatter(timezone, value);
	const localEpoch = Date.UTC(parts.year, parts.month - 1, parts.day, parts.hour, parts.minute, parts.second, parts.millisecond);
	const offsets = /* @__PURE__ */ new Set();
	for (let sample = localEpoch - OFFSET_SAMPLE_RANGE_MS; sample <= localEpoch + OFFSET_SAMPLE_RANGE_MS; sample += OFFSET_SAMPLE_STEP_MS) offsets.add(timezoneOffsetMs(formatter, sample));
	const candidates = /* @__PURE__ */ new Set();
	for (const offset of offsets) {
		const candidate = localEpoch - offset;
		if (sameLocalDatetime(formatter, candidate, parts)) candidates.add(candidate);
	}
	if (candidates.size === 0) throw new DatetimeNormalizationError("nonexistent", value, timezone);
	if (candidates.size > 1) throw new DatetimeNormalizationError("ambiguous", value, timezone);
	const candidate = candidates.values().next().value;
	if (candidate === void 0) throw new DatetimeNormalizationError("nonexistent", value, timezone);
	return new Date(candidate).toISOString();
}
function normalizeDatetime(value, timezone) {
	if (value instanceof Date) {
		if (Number.isNaN(value.getTime())) throw new DatetimeNormalizationError("invalid", value, timezone);
		return {
			value: value.toISOString(),
			kind: "offset"
		};
	}
	if (typeof value !== "string") throw new DatetimeNormalizationError("invalid", value, timezone);
	if (value.startsWith("\"") && value.endsWith("\"")) try {
		const unquoted = JSON.parse(value);
		if (typeof unquoted === "string") {
			const normalized = normalizeDatetime(unquoted, timezone);
			return {
				value: normalized.value,
				kind: normalized.kind === "naive" ? "naive" : "offset"
			};
		}
	} catch {
		throw new DatetimeNormalizationError("invalid", value, timezone);
	}
	const naive = parseNaiveDatetime(value);
	if (naive) return {
		value: resolveNaiveDatetime(value, timezone, naive),
		kind: "naive"
	};
	if (!EXPLICIT_OFFSET_PATTERN.test(value)) throw new DatetimeNormalizationError("invalid", value, timezone);
	if (!EXPLICIT_DATETIME_SCHEMA.safeParse(value).success) throw new DatetimeNormalizationError("invalid", value, timezone);
	const parsed = new Date(value);
	if (Number.isNaN(parsed.getTime())) throw new DatetimeNormalizationError("invalid", value, timezone);
	const normalized = parsed.toISOString();
	return {
		value: normalized,
		kind: value === normalized ? "canonical" : "offset"
	};
}
function normalizeExplicitDatetime(value) {
	const normalized = normalizeDatetime(value, "UTC");
	if (normalized.kind === "naive") throw new DatetimeNormalizationError("offset_required", value, "UTC");
	return normalized.value;
}
function normalizeContentDatetimes(data, fields, timezone) {
	let value = data;
	let changedCount = 0;
	let naiveCount = 0;
	const write = (slug, next) => {
		if (value === data) value = { ...data };
		value[slug] = next;
	};
	for (const field of fields) {
		const current = data[field.slug];
		if (current === null || current === void 0 || current === "") continue;
		if (field.type === "datetime") {
			const normalized = normalizeDatetime(current, timezone);
			if (normalized.kind === "naive") naiveCount++;
			if (!Object.is(normalized.value, current)) {
				changedCount++;
				write(field.slug, normalized.value);
			}
			continue;
		}
		if (!Array.isArray(current) || !field.datetimeSubFields?.length) continue;
		let rows = current;
		for (const [index, row] of current.entries()) {
			if (!isRecord$2(row)) continue;
			let nextRow = row;
			for (const subField of field.datetimeSubFields) {
				const nested = nextRow[subField];
				if (nested === null || nested === void 0 || nested === "") continue;
				const normalized = normalizeDatetime(nested, timezone);
				if (normalized.kind === "naive") naiveCount++;
				if (!Object.is(normalized.value, nested)) {
					changedCount++;
					if (nextRow === row) nextRow = { ...nextRow };
					nextRow[subField] = normalized.value;
				}
			}
			if (nextRow !== row) {
				if (rows === current) rows = [...current];
				rows[index] = nextRow;
			}
		}
		if (rows !== current) write(field.slug, rows);
	}
	return {
		value,
		changedCount,
		naiveCount
	};
}
// node_modules/emdash/src/search/match.ts
/**
* FTS5 match-expression builder for structured (non-user-syntax) queries.
*
* Unlike `escapeQuery` in `query.ts` (which powers the public search API and
* deliberately passes through FTS5 operators like AND/OR/NOT), this builder
* treats the input as plain words: every term is double-quoted with interior
* quotes escaped, so the result can never produce an FTS5 syntax error. Used
* by the admin content-list filter, where the input is a filter box, not a
* search-syntax field.
*/
var WHITESPACE_RE = /\s+/;
var DOUBLE_QUOTE_RE = /"/g;
var GLOB_SPECIAL_RE = /[[\]*?]/g;
/**
* Build a prefix-matching FTS5 MATCH expression from free-form input.
*
* `hello wor` becomes `"hello"* "wor"*` — implicit AND with per-term prefix
* matching. Returns `""` when the input contains no usable terms; callers
* must fall back to their non-FTS path in that case.
*/
function buildFtsPrefixMatch(input) {
	const terms = input.trim().split(WHITESPACE_RE).map((term) => term.replace(DOUBLE_QUOTE_RE, "\"\"")).filter((term) => term.length > 0);
	if (terms.length === 0) return "";
	return terms.map((term) => `"${term}"*`).join(" ");
}
/**
* Build a GLOB prefix pattern from free-form input, treating GLOB
* metacharacters (`* ? [ ]`) literally by wrapping each in a character
* class (GLOB has no ESCAPE clause).
*
* GLOB (unlike default LIKE) is case-sensitive, so with a lowercased
* pattern it matches slugs (lowercase by construction) while staying
* servable by the ordinary BINARY-collated slug index — SQLite's GLOB
* optimization turns a `prefix*` pattern into an index range scan.
*/
function buildSlugGlobPrefix(input) {
	return `${input.trim().toLowerCase().replace(GLOB_SPECIAL_RE, (c) => `[${c}]`)}*`;
}
// node_modules/emdash/src/database/content-datetime.ts
function repeaterSubFieldsOfType(validation, type) {
	if (!validation) return [];
	let parsed;
	try {
		parsed = JSON.parse(validation);
	} catch {
		return [];
	}
	if (typeof parsed !== "object" || parsed === null || !("subFields" in parsed)) return [];
	const subFields = parsed.subFields;
	if (!Array.isArray(subFields)) return [];
	return subFields.filter((field) => typeof field === "object" && field !== null && "type" in field && field.type === type && "slug" in field && typeof field.slug === "string").map((field) => field.slug);
}
var ContentDatetimeNormalizer = class {
	db;
	contexts;
	constructor(db, contexts) {
		this.db = db;
		this.contexts = contexts;
	}
	context(collection) {
		if (this.contexts) {
			let context = this.contexts.get(collection);
			if (!context) {
				context = this.loadContext(collection);
				this.contexts.set(collection, context);
			}
			return context;
		}
		return requestCached(`datetimeContext:${collection}`, () => this.loadContext(collection));
	}
	async loadContext(collection) {
		const [rows, timezoneRow] = await Promise.all([this.db.selectFrom("_emdash_fields as field").innerJoin("_emdash_collections as collection", "collection.id", "field.collection_id").select([
			"field.slug",
			"field.type",
			"field.validation"
		]).where("collection.slug", "=", collection).execute(), this.db.selectFrom("options").select("value").where("name", "=", "site:timezone").executeTakeFirst()]);
		let timezone = "UTC";
		if (timezoneRow) try {
			const configured = JSON.parse(timezoneRow.value);
			if (typeof configured === "string" && configured) timezone = configured;
		} catch {}
		const fields = [];
		const urlFields = [];
		const mediaFields = [];
		for (const row of rows) if (row.type === "datetime") fields.push({
			slug: row.slug,
			type: "datetime"
		});
		else if (row.type === "url") urlFields.push({ slug: row.slug });
		else if (row.type === "image" || row.type === "file") mediaFields.push({ slug: row.slug });
		else if (row.type === "repeater") {
			fields.push({
				slug: row.slug,
				type: "repeater",
				datetimeSubFields: repeaterSubFieldsOfType(row.validation, "datetime")
			});
			const urlSubFields = repeaterSubFieldsOfType(row.validation, "url");
			if (urlSubFields.length > 0) urlFields.push({
				slug: row.slug,
				urlSubFields
			});
			const mediaSubFields = repeaterSubFieldsOfType(row.validation, "image");
			if (mediaSubFields.length > 0) mediaFields.push({
				slug: row.slug,
				mediaSubFields
			});
		}
		const writableFieldSlugs = new Set(rows.filter((field) => !isStoragelessFieldRow(field)).map((field) => field.slug));
		return {
			timezone,
			fields,
			urlFields,
			mediaFields,
			writableFieldSlugs
		};
	}
	async writableFieldSlugs(collection) {
		return (await this.context(collection)).writableFieldSlugs;
	}
	/**
	* Normalizes datetimes in incoming field values and rejects `url` values
	* with unsafe schemes, control characters, or off-site path forms, and
	* `image` and `file` values whose URLs have unsafe schemes or control
	* characters. Values already stored are not checked, so restoring or
	* syncing existing data goes through {@link normalizeData} instead.
	*/
	async normalizeInput(collection, data) {
		const context = await this.context(collection);
		assertSafeUrlFields(data, context.urlFields);
		assertSafeMediaFields(data, context.mediaFields);
		return this.normalizeWithContext(context, [data])[0] ?? data;
	}
	async normalizeData(collection, data) {
		const [normalized] = await this.normalizeDataMany(collection, [data]);
		return normalized ?? data;
	}
	async normalizeDataMany(collection, items) {
		return this.normalizeWithContext(await this.context(collection), items);
	}
	normalizeWithContext(context, items) {
		try {
			return items.map((data) => normalizeContentDatetimes(data, context.fields, context.timezone).value);
		} catch (error) {
			if (error instanceof DatetimeNormalizationError) throw new EmDashValidationError(error.message);
			throw error;
		}
	}
	async normalizeValue(collection, value) {
		const context = await this.context(collection);
		try {
			return normalizeDatetime(value, context.timezone).value;
		} catch (error) {
			if (error instanceof DatetimeNormalizationError) throw new EmDashValidationError(error.message);
			throw error;
		}
	}
};
function isRecord$1(value) {
	return typeof value === "object" && value !== null && !Array.isArray(value);
}
function repeaterRows(value) {
	let rows = value;
	if (typeof rows === "string" && rows.startsWith("[")) try {
		rows = JSON.parse(rows);
	} catch {
		return;
	}
	return Array.isArray(rows) ? rows : void 0;
}
function assertSafeUrl(path, value) {
	if (value !== void 0 && value !== null && !isSafeUrlFieldWriteValue(value)) throw new EmDashValidationError(`Field "${path}" must use http, https, mailto, or tel, or be a safe relative path or fragment`, { path });
}
function assertSafeUrlFields(data, urlFields) {
	for (const field of urlFields) {
		const value = data[field.slug];
		if (!field.urlSubFields) {
			assertSafeUrl(field.slug, value);
			continue;
		}
		const rows = repeaterRows(value);
		if (!rows) continue;
		for (const [index, row] of rows.entries()) {
			if (!isRecord$1(row)) continue;
			for (const subField of field.urlSubFields) assertSafeUrl(`${field.slug}.${index}.${subField}`, row[subField]);
		}
	}
}
var MEDIA_URL_KEYS = [
	"src",
	"url",
	"previewUrl"
];
function assertSafeMedia(path, value, allowDarkVariant = true) {
	let media = value;
	if (typeof media === "string" && media.trimStart().startsWith("[")) throw unsafeMediaUrlError(path);
	if (typeof media === "string" && media.startsWith("{")) try {
		media = JSON.parse(media);
	} catch {}
	if (typeof media === "string") {
		assertSafeMediaUrl(path, media);
		return;
	}
	if (!isRecord$1(media)) return;
	for (const key of MEDIA_URL_KEYS) assertSafeMediaUrl(`${path}.${key}`, media[key]);
	if (allowDarkVariant) assertSafeMedia(`${path}.darkVariant`, media.darkVariant, false);
}
function assertSafeMediaUrl(path, value) {
	if (value === void 0 || value === null) return;
	if (typeof value !== "string" || !isSafeMediaUrl(value)) throw unsafeMediaUrlError(path);
}
function unsafeMediaUrlError(path) {
	return new EmDashValidationError(`Field "${path}" must be text that uses http or https, or a relative path`, { path });
}
function assertSafeMediaFields(data, mediaFields) {
	for (const field of mediaFields) {
		const value = data[field.slug];
		if (!field.mediaSubFields) {
			assertSafeMedia(field.slug, value);
			continue;
		}
		const rows = repeaterRows(value);
		if (!rows) continue;
		for (const [index, row] of rows.entries()) {
			if (!isRecord$1(row)) continue;
			for (const subField of field.mediaSubFields) assertSafeMedia(`${field.slug}.${index}.${subField}`, row[subField]);
		}
	}
}
// node_modules/emdash/src/database/repositories/revision.ts
var monotonic = monotonicFactory();
function createRevisionId() {
	return monotonic();
}
/**
* The id of an entry's starting revision. Every save of the entry derives the same id, so
* overlapping first saves write the row once. Its time is just before the entry was created,
* so it sorts before every other revision of the entry.
*/
function startingRevisionId(collection, entryId, createdAt) {
	const created = ULID_REGEX.test(entryId) ? decodeTime(entryId) : Date.parse(createdAt);
	const time = Number.isFinite(created) ? Math.max(created - 1, 0) : 0;
	let hash = 14695981039346656037n;
	let suffix = "";
	for (const char of `${collection}/${entryId}`) hash = BigInt.asUintN(64, (hash ^ BigInt(char.codePointAt(0))) * 1099511628211n);
	for (let i = 0; i < 16; i++) {
		hash = BigInt.asUintN(64, (hash ^ BigInt(i)) * 1099511628211n);
		suffix += B32_CHARACTERS[Number(hash >> 59n)];
	}
	return encodeTime(time, 10) + suffix;
}
var EDITOR_SETS_PAGE = 100;
function normalizeRevisionLimit(value) {
	const numeric = Number(value);
	if (!Number.isFinite(numeric)) return 50;
	return Math.max(1, Math.min(Math.trunc(numeric), 100));
}
/**
* Revision repository for version history
*
* Each revision stores a JSON snapshot of the content at a point in time.
* Used when collection has `supports: ["revisions"]` enabled.
*/
var RevisionRepository = class {
	db;
	datetimes;
	constructor(db, datetimeContexts) {
		this.db = db;
		this.datetimes = new ContentDatetimeNormalizer(db, datetimeContexts);
	}
	/**
	* Create a new revision
	*/
	async create(input) {
		const id = createRevisionId();
		const data = input.kind === "recovery" ? input.data : await this.datetimes.normalizeData(input.collection, input.data);
		const row = {
			id,
			collection: input.collection,
			entry_id: input.entryId,
			data: JSON.stringify(data),
			author_id: input.authorId ?? null,
			kind: input.kind ?? null,
			edited_by: input.editedBy?.length ? JSON.stringify(input.editedBy) : null
		};
		await this.db.insertInto("revisions").values(row).execute();
		const revision = await this.findById(id);
		if (!revision) throw new Error("Failed to create revision");
		await this.queuePruning(input.collection, input.entryId, id);
		return revision;
	}
	/**
	* Write a revision under a given id unless one with that id already exists.
	*/
	async createIfMissing(input) {
		const data = await this.datetimes.normalizeData(input.collection, input.data);
		await this.db.insertInto("revisions").values({
			id: input.id,
			collection: input.collection,
			entry_id: input.entryId,
			data: JSON.stringify(data),
			author_id: input.authorId ?? null
		}).onConflict((conflict) => conflict.column("id").doNothing()).execute();
	}
	async queuePruning(collection, entryId, revisionId) {
		try {
			await this.db.insertInto("_emdash_revision_prune_queue").values({
				collection,
				entry_id: entryId,
				revision_id: revisionId
			}).onConflict((conflict) => conflict.columns(["collection", "entry_id"]).doUpdateSet({ revision_id: revisionId })).execute();
		} catch (error) {
			console.error(`[revisions] Failed to queue revision pruning for ${collection}/${entryId}:`, error);
		}
	}
	/**
	* Find revision by ID
	*/
	async findById(id) {
		const row = await this.findRow(id);
		return row ? this.normalizeRow(row) : null;
	}
	/** Find a draft revision a save builds on, with what kind of save wrote it and who edited it. */
	async findDraftBase(id) {
		const row = await this.findRow(id);
		if (!row) return null;
		return {
			...await this.normalizeRow(row),
			kind: parseRevisionKind(row.kind),
			editedBy: parseEditedBy(row.edited_by)
		};
	}
	findRow(id) {
		return this.db.selectFrom("revisions").selectAll().where("id", "=", id).executeTakeFirst();
	}
	/** Shallow-merge `patch` into a stored revision's data. */
	async mergeData(id, patch) {
		const row = await this.db.selectFrom("revisions").select("data").where("id", "=", id).executeTakeFirst();
		if (!row) return;
		const data = {
			...JSON.parse(row.data),
			...patch
		};
		await this.db.updateTable("revisions").set({ data: JSON.stringify(data) }).where("id", "=", id).execute();
	}
	/**
	* Get all revisions for an entry (newest first)
	*
	* Orders by monotonic ULID (descending). The monotonic factory
	* guarantees strictly increasing IDs even within the same millisecond.
	*/
	async findByEntry(collection, entryId, options = {}) {
		let query = this.db.selectFrom("revisions").leftJoin("users", "users.id", "revisions.author_id").selectAll("revisions").select(["users.id as author_user_id", "users.name as author_name"]).where("revisions.collection", "=", collection).where("revisions.entry_id", "=", entryId).orderBy("revisions.id", "desc");
		if (options.limit) query = query.limit(options.limit);
		const rows = await query.execute();
		const data = await this.normalizeRows(collection, rows);
		const editorIds = rows.map((row) => parseEditedBy(row.edited_by));
		const editors = await this.findAuthors(editorIds.flatMap((ids) => ids ?? []));
		return rows.map((row, index) => {
			const normalized = data[index];
			if (!normalized) throw new Error("Failed to normalize revision data");
			const ids = editorIds[index];
			return {
				...this.rowToRevision(row, normalized),
				author: row.author_user_id ? {
					id: row.author_user_id,
					name: row.author_name?.trim() || null
				} : null,
				editedBy: ids ? ids.map((id) => editors.get(id) ?? null) : null
			};
		});
	}
	/**
	* Everyone the entry's revisions newer than `sinceId` credit, newest first and once each, or
	* everyone its revisions credit when `sinceId` is `null`. A revision credits its editors, or its
	* author when none are recorded; one that records no one credits no one. An entry is `null` for
	* an account that no longer exists. Revisions that credit the same people are read as one set,
	* {@link EDITOR_SETS_PAGE} sets per query.
	*/
	async findEditorsSince(collection, entryId, sinceId) {
		const ids = /* @__PURE__ */ new Set();
		let before = null;
		for (;;) {
			let query = this.db.selectFrom("revisions").select((eb) => [
				"author_id",
				"edited_by",
				eb.fn.max("id").as("newest")
			]).where("collection", "=", collection).where("entry_id", "=", entryId).groupBy(["author_id", "edited_by"]).orderBy("newest", "desc").limit(EDITOR_SETS_PAGE);
			if (sinceId) query = query.where("id", ">", sinceId);
			if (before) query = query.having((eb) => eb(eb.fn.max("id"), "<", before));
			const rows = await query.execute();
			for (const row of rows) for (const id of parseEditedBy(row.edited_by) ?? (row.author_id ? [row.author_id] : [])) ids.add(id);
			const last = rows.at(-1);
			if (rows.length < EDITOR_SETS_PAGE || !last) break;
			before = last.newest;
		}
		const authors = await this.findAuthors([...ids]);
		return Array.from(ids, (id) => authors.get(id) ?? null);
	}
	/** The accounts among `userIds` that still exist, keyed by ID. */
	async findAuthors(userIds) {
		const authors = /* @__PURE__ */ new Map();
		for (const batch of chunks([...new Set(userIds)], 50)) {
			const users = await this.db.selectFrom("users").select(["id", "name"]).where("id", "in", batch).execute();
			for (const user of users) authors.set(user.id, {
				id: user.id,
				name: user.name?.trim() || null
			});
		}
		return authors;
	}
	async findByIds(collection, ids) {
		const revisions = [];
		for (const batch of chunks([...new Set(ids)], 50)) {
			const rows = await this.db.selectFrom("revisions").selectAll().where("collection", "=", collection).where("id", "in", batch).execute();
			const data = await this.datetimes.normalizeDataMany(collection, rows.map((row) => JSON.parse(row.data)));
			for (const [index, row] of rows.entries()) {
				const normalized = data[index];
				if (!normalized) throw new Error("Failed to normalize revision data");
				revisions.push(this.rowToRevision(row, normalized));
			}
		}
		return revisions;
	}
	/** Read revisions only when the owning content row is visible in the same statement snapshot. */
	async findVisibleByEntry(collection, entryId, options = {}) {
		validateIdentifier(collection, "collection");
		const tableName = `ec_${collection}`;
		const limit = normalizeRevisionLimit(options.limit);
		const result = await sql`
			SELECT revisions.* FROM revisions
			WHERE revisions.collection = ${collection}
			AND revisions.entry_id = ${entryId}
			AND EXISTS (
				SELECT 1 FROM ${sql.ref(tableName)} AS content
				WHERE content.id = ${entryId}
				AND content.deleted_at IS NULL
			)
			ORDER BY revisions.id DESC
			LIMIT ${limit}
		`.execute(this.db);
		const data = await this.normalizeRows(collection, result.rows);
		return result.rows.map((row, index) => {
			const normalized = data[index];
			if (!normalized) throw new Error("Failed to normalize revision data");
			return this.rowToRevision(row, normalized);
		});
	}
	/** Read one revision only when its owning content row is visible in the same statement snapshot. */
	async findVisibleById(collection, entryId, revisionId) {
		validateIdentifier(collection, "collection");
		const tableName = `ec_${collection}`;
		const row = (await sql`
			SELECT revisions.* FROM revisions
			WHERE revisions.id = ${revisionId}
			AND revisions.collection = ${collection}
			AND revisions.entry_id = ${entryId}
			AND EXISTS (
				SELECT 1 FROM ${sql.ref(tableName)} AS content
				WHERE content.id = ${entryId}
				AND content.deleted_at IS NULL
			)
			LIMIT 1
		`.execute(this.db)).rows[0];
		return row ? this.normalizeRow(row) : null;
	}
	/**
	* Get the most recent revision for an entry
	*/
	async findLatest(collection, entryId) {
		const row = await this.db.selectFrom("revisions").selectAll().where("collection", "=", collection).where("entry_id", "=", entryId).orderBy("id", "desc").limit(1).executeTakeFirst();
		return row ? this.normalizeRow(row) : null;
	}
	/**
	* Count revisions for an entry
	*/
	async countByEntry(collection, entryId) {
		const result = await this.db.selectFrom("revisions").select((eb) => eb.fn.count("id").as("count")).where("collection", "=", collection).where("entry_id", "=", entryId).executeTakeFirst();
		return Number(result?.count || 0);
	}
	/**
	* Delete all revisions for an entry (use when entry is deleted)
	*/
	async deleteByEntry(collection, entryId) {
		const result = await this.db.deleteFrom("revisions").where("collection", "=", collection).where("entry_id", "=", entryId).executeTakeFirst();
		try {
			await this.db.deleteFrom("_emdash_revision_prune_queue").where("collection", "=", collection).where("entry_id", "=", entryId).execute();
		} catch (error) {
			console.error(`[revisions] Failed to clear queued revision pruning for ${collection}/${entryId}:`, error);
		}
		return Number(result.numDeletedRows ?? 0);
	}
	/**
	* Delete old revisions, keeping the most recent N
	*/
	async pruneOldRevisions(collection, entryId, keepCount, throughRevisionId) {
		validateIdentifier(collection, "collection");
		const tableName = `ec_${collection}`;
		let keepQuery = this.db.selectFrom("revisions").select("id").where("collection", "=", collection).where("entry_id", "=", entryId).orderBy("created_at", "desc").orderBy("id", "desc").limit(keepCount);
		if (throughRevisionId) keepQuery = keepQuery.where("id", "<=", throughRevisionId);
		const keepIds = (await keepQuery.execute()).map((r) => r.id);
		if (keepIds.length === 0) return 0;
		const revisionBoundary = throughRevisionId ? sql`AND id <= ${throughRevisionId}` : sql``;
		const result = await sql`
			DELETE FROM revisions
			WHERE collection = ${collection}
			AND entry_id = ${entryId}
			${revisionBoundary}
			AND id NOT IN (${sql.join(keepIds.map((id) => sql`${id}`))})
			AND NOT EXISTS (
				SELECT 1 FROM ${sql.ref(tableName)} AS content
				WHERE content.live_revision_id = revisions.id
				OR content.draft_revision_id = revisions.id
			)
		`.execute(this.db);
		return Number(result.numAffectedRows ?? 0);
	}
	async pruneQueuedEntry(collection, entryId, queuedRevisionId, keepCount) {
		const pruned = await this.pruneOldRevisions(collection, entryId, keepCount, queuedRevisionId);
		await this.db.deleteFrom("_emdash_revision_prune_queue").where("collection", "=", collection).where("entry_id", "=", entryId).where("revision_id", "=", queuedRevisionId).execute();
		return pruned;
	}
	/**
	* With `autosaveOnly`, deletes the revision only while it is still an autosave, so one marked
	* kept after the caller decided to replace it survives.
	*/
	async deleteIfUnreferenced(collection, entryId, revisionId, options = {}) {
		validateIdentifier(collection, "collection");
		const tableName = `ec_${collection}`;
		return ((await sql`
			DELETE FROM revisions
			WHERE id = ${revisionId}
			AND collection = ${collection}
			AND entry_id = ${entryId}
			${options.autosaveOnly ? sql`AND kind = 'autosave'` : sql``}
			AND NOT EXISTS (
				SELECT 1 FROM ${sql.ref(tableName)} AS content
				WHERE content.live_revision_id = revisions.id
				OR content.draft_revision_id = revisions.id
			)
		`.execute(this.db)).numAffectedRows ?? 0n) > 0n;
	}
	/**
	* Convert database row to Revision object
	*/
	async normalizeRow(row) {
		const [data] = await this.normalizeRows(row.collection, [row]);
		return this.rowToRevision(row, data ?? {});
	}
	/** Recovery revisions keep their data as sent; restoring one validates it. */
	async normalizeRows(collection, rows) {
		const data = rows.map((row) => JSON.parse(row.data));
		const kept = rows.flatMap((row, index) => row.kind === "recovery" ? [] : [index]);
		const normalized = await this.datetimes.normalizeDataMany(collection, kept.map((index) => data[index]));
		for (const [position, index] of kept.entries()) data[index] = normalized[position];
		return data;
	}
	rowToRevision(row, data) {
		return {
			id: row.id,
			collection: row.collection,
			entryId: row.entry_id,
			data,
			authorId: row.author_id,
			createdAt: row.created_at
		};
	}
};
function parseRevisionKind(value) {
	return value === "autosave" || value === "recovery" ? value : null;
}
function parseEditedBy(value) {
	if (value === null) return null;
	let parsed;
	try {
		parsed = JSON.parse(value);
	} catch {
		return null;
	}
	return Array.isArray(parsed) && parsed.length > 0 && parsed.every((id) => typeof id === "string") ? parsed : null;
}
// node_modules/emdash/src/database/repositories/content.ts
var ULID_PATTERN = /^[0-9A-Z]{26}$/;
var SQLSTATE_PATTERN = /^[0-9A-Z]{5}$/;
var MAX_DRAFT_STAGE_ATTEMPTS = 32;
var D1_PATTERN_MAX_BYTES = 50;
var MAX_INDEXED_FIELD_FILTERS = 20;
var MAX_IN_FILTER_VALUES = 50;
var MAX_FILTER_STRING_LENGTH = 2048;
function readyToPublishCondition(now) {
	return sql`scheduled_at IS NOT NULL AND scheduled_at <= ${now} AND deleted_at IS NULL`;
}
function assertRevisionPrecondition(item, expected) {
	if (expected && (item.version !== expected.version || item.updatedAt !== expected.updatedAt)) throw new ContentMutationConflictError();
}
/** The values outside a room's document that an update writes. */
function outsideValuesWritten(input) {
	const outside = [];
	if (input.authorId !== void 0) outside.push("author");
	if (input.publishedAt !== void 0) outside.push("publishedAt");
	return outside;
}
function nullableColumnMatch(column, value) {
	validateIdentifier(column, "content column");
	return value === null ? sql`${sql.ref(column)} IS NULL` : sql`${sql.ref(column)} = ${value}`;
}
function sameStoredValue(left, right) {
	return Object.is(serializeValue(left), serializeValue(right));
}
function matchesPublication(observed, existing, revisionData, revisionId, slug, publishedAt, updatedAt) {
	if (observed.version !== existing.version + 1 || observed.status !== "published" || observed.slug !== slug || observed.liveRevisionId !== revisionId || observed.draftRevisionId !== null || observed.scheduledAt !== null || observed.publishedAt !== publishedAt || observed.updatedAt !== updatedAt) return false;
	return Object.entries(revisionData).every(([key, value]) => SYSTEM_COLUMNS.has(key) || key.startsWith("_") || sameStoredValue(observed.data[key], value));
}
function matchesLifecyclePublication(observed, existing, liveRevisionId, publishedAt, updatedAt) {
	if (observed.version !== existing.version + 1 || observed.status !== "published" || observed.slug !== existing.slug || observed.liveRevisionId !== liveRevisionId || observed.draftRevisionId !== null || observed.scheduledAt !== null || observed.publishedAt !== publishedAt || observed.updatedAt !== updatedAt) return false;
	return Object.entries(existing.data).every(([key, value]) => sameStoredValue(observed.data[key], value));
}
function matchesPublicationFence(observed, existing) {
	return observed.version === existing.version && observed.status === existing.status && observed.liveRevisionId === existing.liveRevisionId && observed.draftRevisionId === existing.draftRevisionId && observed.scheduledAt === existing.scheduledAt;
}
function isConfirmedStatementFailure(error) {
	if (typeof error !== "object" || error === null || !("code" in error)) return false;
	const code = error.code;
	return typeof code === "string" && (code === "ERR_SQLITE_ERROR" || code.startsWith("SQLITE_") || SQLSTATE_PATTERN.test(code));
}
function encodeNullableOrderCursor(field, value, id) {
	return encodeCursor(JSON.stringify({
		version: 1,
		field,
		value
	}), id);
}
/**
* `acceptPlain` also accepts the plain `{ orderValue, id }` cursor that
* built-in and collection sort fields were paged with before, which wrote a
* NULL as "".
*/
function decodeNullableOrderCursor(cursor, field, { acceptPlain = false } = {}) {
	const { orderValue, id } = decodeCursor(cursor);
	let payload;
	try {
		payload = JSON.parse(orderValue);
	} catch {
		payload = void 0;
	}
	if (payload === null || typeof payload !== "object") {
		if (acceptPlain) return {
			value: orderValue === "" ? null : orderValue,
			id
		};
		throw new InvalidCursorError(cursor);
	}
	const candidate = payload;
	const validValue = candidate.value === null || typeof candidate.value === "string" || typeof candidate.value === "number";
	if (candidate.version !== 1 || candidate.field !== field || !validValue) throw new InvalidCursorError(cursor);
	return {
		value: candidate.value,
		id
	};
}
/**
* Keyset condition for the rows after (`value`, `cursorId`) in a sort by the
* nullable `column`, then `id`. The ORDER BY keeps each dialect's own NULL
* position, lowest on SQLite and highest on Postgres, so the condition follows
* it.
*/
function nullableOrderCondition(db, column, direction, value, cursorId) {
	const sort = sql.ref(column);
	const id = sql.ref("id");
	const cmp = direction === "ASC" ? sql.raw(">") : sql.raw("<");
	const nullsFirst = direction === "ASC" !== isPostgres(db);
	if (value === null) return nullsFirst ? sql`(${sort} IS NOT NULL OR ${id} ${cmp} ${cursorId})` : sql`(${sort} IS NULL AND ${id} ${cmp} ${cursorId})`;
	const past = sql`(${sort}, ${id}) ${cmp} (${value}, ${cursorId})`;
	return nullsFirst ? past : sql`(${past} OR ${sort} IS NULL)`;
}
/**
* Whitelist mapping a public date-filter field to its physical column. Keeping
* this separate from `mapOrderField` makes the filterable set explicit and
* prevents filtering on arbitrary columns.
*/
var DATE_FILTER_COLUMNS = {
	createdAt: "created_at",
	updatedAt: "updated_at",
	publishedAt: "published_at"
};
/**
* Built-in sort fields → their physical columns. A closed set that blocks
* sorting by arbitrary columns; per-collection fields are allowed
* separately via `mapOrderField`'s `sortableExtras`.
*/
var ORDER_FIELD_COLUMNS = {
	createdAt: "created_at",
	updatedAt: "updated_at",
	publishedAt: "published_at",
	scheduledAt: "scheduled_at",
	deletedAt: "deleted_at",
	title: "title",
	name: "name",
	slug: "slug",
	status: "status",
	locale: "locale"
};
/**
* Order columns every row has a value for. Their cursors keep the plain
* `{ orderValue, id }` shape; a cursor for any other order column records a
* NULL explicitly.
*/
var NON_NULL_ORDER_COLUMNS = /* @__PURE__ */ new Set([
	"created_at",
	"updated_at",
	"status",
	"locale"
]);
/**
* System columns that exist in every ec_* table
*/
var SYSTEM_COLUMNS = /* @__PURE__ */ new Set([
	"id",
	"slug",
	"status",
	"author_id",
	"primary_byline_id",
	"created_at",
	"updated_at",
	"published_at",
	"scheduled_at",
	"deleted_at",
	"version",
	"live_revision_id",
	"draft_revision_id",
	"locale",
	"translation_group"
]);
/**
* Get the table name for a collection type
*/
function getTableName(type) {
	validateIdentifier(type, "collection type");
	return `ec_${type}`;
}
function assertPageOffset(offset, cursor) {
	if (offset === void 0) return;
	if (cursor !== void 0) throw new EmDashValidationError("cursor and offset cannot be used together");
	if (!Number.isSafeInteger(offset) || offset < 0) throw new EmDashValidationError("offset must be a non-negative integer");
}
/**
* Serialize a value for database storage
* Objects/arrays are JSON-stringified
* Booleans are converted to 0/1 for SQLite
*/
function serializeValue(value) {
	if (value === null || value === void 0) return null;
	if (typeof value === "boolean") return value ? 1 : 0;
	if (typeof value === "object") return JSON.stringify(value);
	return value;
}
function writableContentData(data) {
	const writable = {};
	for (const [key, value] of Object.entries(data)) {
		if (SYSTEM_COLUMNS.has(key)) continue;
		validateIdentifier(key, "content field name");
		writable[key] = value;
	}
	return writable;
}
/**
* Deserialize a value from database storage
* Attempts to parse JSON strings that look like objects/arrays
*/
function deserializeValue(value) {
	if (typeof value === "string") {
		if (value.startsWith("{") || value.startsWith("[")) try {
			return JSON.parse(value);
		} catch {
			return value;
		}
	}
	return value;
}
/** Pattern for escaping special regex characters */
var REGEX_ESCAPE_PATTERN = /[.*+?^${}()|[\]\\]/g;
/**
* Escape special regex characters in a string for use in `new RegExp()`
*/
function escapeRegExp(s) {
	return s.replace(REGEX_ESCAPE_PATTERN, "\\$&");
}
/**
* Repository for content CRUD operations
*
* Content is stored in per-collection tables (ec_posts, ec_pages, etc.)
* Each field becomes a real column in the table.
*/
var ContentRepository = class {
	db;
	datetimeContexts;
	datetimes;
	constructor(db, datetimeContexts) {
		this.db = db;
		this.datetimeContexts = datetimeContexts;
		this.datetimes = new ContentDatetimeNormalizer(db, datetimeContexts);
	}
	async assertAliasAwareSlugAvailable(type, slug, locale, excludeId) {
		if (!slug || !locale || getLocaleCandidates(locale).length <= 1) return;
		const tableName = getTableName(type);
		if ((await sql`
			SELECT id FROM ${sql.ref(tableName)}
			WHERE slug = ${slug}
			AND ${localeMatches("locale", locale)}
			${excludeId === void 0 ? sql`` : sql`AND id <> ${excludeId}
				AND coalesce((SELECT existing_row.slug FROM ${sql.ref(tableName)} AS existing_row WHERE existing_row.id = ${excludeId}), '') <> ${slug}`}
			LIMIT 1
		`.execute(this.db)).rows.length > 0) throw new ContentSlugConflictError();
	}
	/**
	* Create a new content item
	*/
	async create(input) {
		const id = input.id ?? ulid$1();
		const now = (/* @__PURE__ */ new Date()).toISOString();
		const { type, slug, data: inputData, status = "draft", authorId, primaryBylineId, locale, translationOf, inheritFields = [], publishedAt, createdAt } = input;
		const data = await this.datetimes.normalizeInput(type, inputData);
		const normalizedCreatedAt = createdAt ? await this.datetimes.normalizeValue(type, createdAt) : now;
		const normalizedPublishedAt = publishedAt ? await this.datetimes.normalizeValue(type, publishedAt) : null;
		if (!type) throw new EmDashValidationError("Content type is required");
		const tableName = getTableName(type);
		if (translationOf && getLocaleCandidates(locale ?? "en").length > 1) {
			if ((await sql`
				SELECT sibling.id FROM ${sql.ref(tableName)} AS sibling
				INNER JOIN ${sql.ref(tableName)} AS source
					ON coalesce(source.translation_group, source.id) = sibling.translation_group
				WHERE source.id = ${translationOf} AND source.deleted_at IS NULL
					AND sibling.deleted_at IS NULL AND ${localeMatches("sibling.locale", locale ?? "en")}
				LIMIT 1
			`.execute(this.db)).rows.length > 0) throw new ContentMutationConflictError(`Translation already exists in locale "${locale ?? "en"}" for this content item`);
		}
		await this.assertAliasAwareSlugAvailable(type, slug, locale);
		const columns = [
			"id",
			"slug",
			"status",
			"author_id",
			"primary_byline_id",
			"created_at",
			"updated_at",
			"published_at",
			"version",
			"locale",
			"translation_group"
		];
		const values = [
			id,
			slug || null,
			status,
			authorId || null,
			primaryBylineId ?? null,
			normalizedCreatedAt,
			now,
			normalizedPublishedAt,
			1,
			locale || "en",
			id
		];
		const inherited = new Set(inheritFields);
		for (const field of inherited) {
			validateIdentifier(field, "inherited content field name");
			if (!SYSTEM_COLUMNS.has(field) && !Object.hasOwn(data, field)) {
				columns.push(field);
				values.push(null);
			}
		}
		if (data && typeof data === "object") {
			for (const [key, value] of Object.entries(data)) if (!SYSTEM_COLUMNS.has(key)) {
				validateIdentifier(key, "content field name");
				columns.push(key);
				values.push(serializeValue(value));
			}
		}
		const columnRefs = columns.map((c) => sql.ref(c));
		const valuePlaceholders = values.map((value, index) => {
			const column = columns[index];
			if (translationOf && column === "translation_group") return sql`COALESCE(${sql.ref("translation_source.translation_group")}, ${sql.ref("translation_source.id")})`;
			if (translationOf && inherited.has(column)) return sql.ref(`translation_source.${column}`);
			return value === null ? sql`NULL` : sql`${value}`;
		});
		if (translationOf) await sql`
				INSERT INTO ${sql.ref(tableName)} (${sql.join(columnRefs, sql`, `)})
				SELECT ${sql.join(valuePlaceholders, sql`, `)}
				FROM ${sql.ref(tableName)} AS translation_source
				WHERE translation_source.id = ${translationOf}
					AND translation_source.deleted_at IS NULL
			`.execute(this.db);
		else await sql`
				INSERT INTO ${sql.ref(tableName)} (${sql.join(columnRefs, sql`, `)})
				VALUES (${sql.join(valuePlaceholders, sql`, `)})
			`.execute(this.db);
		invalidateCollectionCache(type);
		const item = await this.findById(type, id);
		if (!item) {
			if (translationOf) throw new EmDashValidationError("Translation source content not found");
			throw new Error("Failed to create content");
		}
		return item;
	}
	/**
	* Generate a unique slug for a content item within a collection.
	*
	* Checks the collection table for existing slugs that match `baseSlug`
	* (optionally scoped to a locale) and appends a numeric suffix (`-1`,
	* `-2`, etc.) on collision to guarantee uniqueness.
	*
	* Returns null when slug normalization cannot produce a value.
	*/
	async generateUniqueSlug(type, text, locale) {
		const baseSlug = slugify(text);
		if (!baseSlug) return null;
		const tableName = getTableName(type);
		if ((locale ? await sql`
					SELECT slug FROM ${sql.ref(tableName)}
					WHERE slug = ${baseSlug}
					AND ${localeMatches("locale", locale)}
					LIMIT 1
				`.execute(this.db) : await sql`
					SELECT slug FROM ${sql.ref(tableName)}
					WHERE slug = ${baseSlug}
					LIMIT 1
				`.execute(this.db)).rows.length === 0) return baseSlug;
		const prefix = `${baseSlug}-`;
		const candidates = locale ? await sql`
					SELECT slug FROM ${sql.ref(tableName)}
					WHERE (slug = ${baseSlug} OR substr(slug, 1, length(${prefix})) = ${prefix})
					AND ${localeMatches("locale", locale)}
				`.execute(this.db) : await sql`
					SELECT slug FROM ${sql.ref(tableName)}
					WHERE slug = ${baseSlug} OR substr(slug, 1, length(${prefix})) = ${prefix}
				`.execute(this.db);
		let maxSuffix = 0;
		const suffixPattern = new RegExp(`^${escapeRegExp(baseSlug)}-(\\d+)$`);
		for (const row of candidates.rows) {
			const match = suffixPattern.exec(row.slug);
			if (match) {
				const n = parseInt(match[1], 10);
				if (n > maxSuffix) maxSuffix = n;
			}
		}
		return `${baseSlug}-${maxSuffix + 1}`;
	}
	/**
	* Duplicate a content item
	* Creates a new draft copy with "(Copy)" appended to the title.
	* A slug is auto-generated from the new title by the handler layer.
	*/
	async duplicate(type, id, authorId) {
		const original = await this.findById(type, id);
		if (!original) throw new EmDashValidationError("Content item not found");
		const newData = { ...original.data };
		if (typeof newData.title === "string") newData.title = `${newData.title} (Copy)`;
		else if (typeof newData.name === "string") newData.name = `${newData.name} (Copy)`;
		const slugSource = typeof newData.title === "string" ? newData.title : typeof newData.name === "string" ? newData.name : null;
		const slug = slugSource ? await this.generateUniqueSlug(type, slugSource, original.locale ?? void 0) : null;
		return this.create({
			type,
			slug,
			data: newData,
			status: "draft",
			authorId: authorId || original.authorId || void 0,
			locale: original.locale ?? void 0
		});
	}
	/**
	* Find content by ID
	*/
	async findById(type, id) {
		const tableName = getTableName(type);
		const row = (await sql`
			SELECT * FROM ${sql.ref(tableName)}
			WHERE id = ${id}
			AND deleted_at IS NULL
		`.execute(this.db)).rows[0];
		if (!row) return null;
		return this.mapRow(type, row);
	}
	async findManyByIds(type, ids, options = {}) {
		const items = /* @__PURE__ */ new Map();
		if (ids.length === 0) return items;
		const tableName = getTableName(type);
		const deletedFilter = options.includeTrashed ? sql`` : sql`AND deleted_at IS NULL`;
		for (const batch of chunks([...new Set(ids)], 50)) {
			const result = await sql`
				SELECT * FROM ${sql.ref(tableName)}
				WHERE id IN (${sql.join(batch)}) ${deletedFilter}
			`.execute(this.db);
			for (const row of result.rows) {
				const item = this.mapRow(type, row);
				items.set(item.id, item);
			}
		}
		return items;
	}
	async findManyBySlugsInLocale(type, slugs, locale, options = {}) {
		const items = /* @__PURE__ */ new Map();
		if (slugs.length === 0) return items;
		const tableName = getTableName(type);
		const deletedFilter = options.includeTrashed ? sql`` : sql`AND deleted_at IS NULL`;
		const statusFilter = options.publishedOnly ? sql`AND status = ${"published"}` : sql``;
		for (const batch of chunks([...new Set(slugs)], 50)) {
			const result = await sql`
				SELECT * FROM ${sql.ref(tableName)}
				WHERE slug IN (${sql.join(batch)}) AND ${localeMatches("locale", locale)} ${deletedFilter} ${statusFilter}
				ORDER BY ${localeOrder("locale", locale)}, id ASC
			`.execute(this.db);
			for (const row of result.rows) {
				const item = this.mapRow(type, row);
				if (item.slug !== null && !items.has(item.slug)) items.set(item.slug, item);
			}
		}
		return items;
	}
	/**
	* Find content by id, including trashed (soft-deleted) items.
	* Used by restore endpoint for ownership checks.
	*
	* `deletedAt` rides along because the row is already in hand: a caller that
	* has to know whether the row is trashed before touching anything else would
	* otherwise pay a second read for a column this row already carries.
	*/
	async findByIdIncludingTrashed(type, id) {
		const tableName = getTableName(type);
		const row = (await sql`
			SELECT * FROM ${sql.ref(tableName)}
			WHERE id = ${id}
		`.execute(this.db)).rows[0];
		if (!row) return null;
		return {
			...this.mapRow(type, row),
			deletedAt: typeof row.deleted_at === "string" ? row.deleted_at : null
		};
	}
	/**
	* Find content by ID or slug. Tries ID first if it looks like a ULID,
	* otherwise tries slug. Falls back to the other if the first lookup misses.
	*/
	async findByIdOrSlug(type, identifier, locale) {
		return this._findByIdOrSlug(type, identifier, false, locale);
	}
	/**
	* Find content by ID or slug, including trashed (soft-deleted) items.
	* Used by restore/permanent-delete endpoints.
	*/
	async findByIdOrSlugIncludingTrashed(type, identifier, locale) {
		return this._findByIdOrSlug(type, identifier, true, locale);
	}
	async isTrashed(type, id) {
		const tableName = getTableName(type);
		return await this.db.selectFrom(tableName).select("id").where("id", "=", id).where("deleted_at", "is not", null).executeTakeFirst() !== void 0;
	}
	async _findByIdOrSlug(type, identifier, includeTrashed, locale) {
		const looksLikeUlid = ULID_PATTERN.test(identifier);
		const findById = includeTrashed ? (t, id) => this.findByIdIncludingTrashed(t, id) : (t, id) => this.findById(t, id);
		const findBySlug = includeTrashed ? (t, s) => this.findBySlugIncludingTrashed(t, s, locale) : (t, s) => this.findBySlug(t, s, locale);
		try {
			if (looksLikeUlid) {
				const byId = await findById(type, identifier);
				if (byId) return byId;
				return await findBySlug(type, identifier);
			}
			const bySlug = await findBySlug(type, identifier);
			if (bySlug) return bySlug;
			return await findById(type, identifier);
		} catch (error) {
			if (isMissingTableError(error)) return null;
			throw error;
		}
	}
	/**
	* Find content by slug. Without a locale, a slug stored in several locales
	* resolves to the default locale's row, then the lowest locale code.
	*/
	async findBySlug(type, slug, locale) {
		const tableName = getTableName(type);
		const row = (locale ? await sql`
					SELECT * FROM ${sql.ref(tableName)}
					WHERE slug = ${slug}
					AND ${localeMatches("locale", locale)}
					AND deleted_at IS NULL
					ORDER BY ${localeOrder("locale", locale)}, id ASC
				`.execute(this.db) : await sql`
					SELECT * FROM ${sql.ref(tableName)}
					WHERE slug = ${slug}
					AND deleted_at IS NULL
					ORDER BY ${defaultLocaleFirst("locale")}, locale ASC, id ASC
					LIMIT 1
				`.execute(this.db)).rows[0];
		if (!row) return null;
		return this.mapRow(type, row);
	}
	/** Locales of every row with `slug`, and whether each row is trashed. */
	async findSlugLocales(type, slug) {
		const tableName = getTableName(type);
		return (await sql`
			SELECT locale, deleted_at FROM ${sql.ref(tableName)}
			WHERE slug = ${slug}
		`.execute(this.db)).rows.map((row) => ({
			locale: row.locale,
			trashed: row.deleted_at !== null
		}));
	}
	/**
	* Find content by slug, including trashed (soft-deleted) items.
	* Used by restore/permanent-delete endpoints, so without a locale a trashed
	* row is preferred over a live one.
	*/
	async findBySlugIncludingTrashed(type, slug, locale) {
		const tableName = getTableName(type);
		const row = (locale ? await sql`
					SELECT * FROM ${sql.ref(tableName)}
					WHERE slug = ${slug}
					AND ${localeMatches("locale", locale)}
					ORDER BY ${localeOrder("locale", locale)}, id ASC
				`.execute(this.db) : await sql`
					SELECT * FROM ${sql.ref(tableName)}
					WHERE slug = ${slug}
					ORDER BY CASE WHEN deleted_at IS NULL THEN 1 ELSE 0 END,
						${defaultLocaleFirst("locale")}, locale ASC, id ASC
					LIMIT 1
				`.execute(this.db)).rows[0];
		if (!row) return null;
		return this.mapRow(type, row);
	}
	/**
	* Find many content items with filtering and pagination
	*/
	async findMany(type, options = {}) {
		const tableName = getTableName(type);
		const limit = Math.max(1, Math.min(options.limit || 50, 100));
		assertPageOffset(options.offset, options.cursor);
		const orderField = options.orderBy?.field || "createdAt";
		const orderDirection = options.orderBy?.direction || "desc";
		const resolvedOrderField = await this.resolveOrderField(type, orderField, options.sortableExtras);
		const dbField = resolvedOrderField.column;
		const nullableOrder = resolvedOrderField.indexedCustomField || !NON_NULL_ORDER_COLUMNS.has(dbField);
		const resolvedFieldFilters = await this.resolveFieldFilters(type, options.where?.fieldFilters);
		const safeOrderDirection = orderDirection.toLowerCase() === "asc" ? "ASC" : "DESC";
		let query = this.db.selectFrom(tableName).selectAll().where("deleted_at", "is", null);
		if (options.where?.status) query = query.where("status", "=", options.where.status);
		if (options.where?.authorId) query = query.where("author_id", "=", options.where.authorId);
		if (options.where?.locale) query = query.where(localeMatches("locale", options.where.locale));
		query = this.applySearchFilter(query, options.where, type);
		query = this.applyDateFilter(query, options.where);
		query = this.applyBylineFilter(query, options.where, type);
		query = this.applyFieldFilters(query, resolvedFieldFilters);
		if (options.cursor) {
			if (resolvedOrderField.indexedCustomField) {
				const { value, id: cursorId } = decodeNullableOrderCursor(options.cursor, orderField);
				const isPresent = sql`${sql.ref(dbField)} IS NOT NULL`;
				const falseLiteral = sql`FALSE`;
				const trueLiteral = sql`TRUE`;
				if (safeOrderDirection === "ASC" && value === null) query = query.where(sql`(
						(${isPresent}) > ${falseLiteral}
						OR ((${isPresent}) = ${falseLiteral} AND ${sql.ref("id")} > ${cursorId})
					)`);
				else if (safeOrderDirection === "DESC" && value === null) query = query.where(sql`
						(${isPresent}) = ${falseLiteral} AND ${sql.ref("id")} < ${cursorId}
					`);
				else if (safeOrderDirection === "ASC") query = query.where(sql`
						(${isPresent}, ${sql.ref(dbField)}, ${sql.ref("id")})
							> (${trueLiteral}, ${value}, ${cursorId})
					`);
				else query = query.where(sql`
						(${isPresent}, ${sql.ref(dbField)}, ${sql.ref("id")})
							< (${trueLiteral}, ${value}, ${cursorId})
					`);
			} else if (nullableOrder) {
				const { value, id: cursorId } = decodeNullableOrderCursor(options.cursor, orderField, { acceptPlain: true });
				query = query.where(nullableOrderCondition(this.db, dbField, safeOrderDirection, value, cursorId));
			} else {
				const { orderValue, id: cursorId } = decodeCursor(options.cursor);
				if (safeOrderDirection === "DESC") query = query.where((eb) => eb.or([eb(dbField, "<", orderValue), eb.and([eb(dbField, "=", orderValue), eb("id", "<", cursorId)])]));
				else query = query.where((eb) => eb.or([eb(dbField, ">", orderValue), eb.and([eb(dbField, "=", orderValue), eb("id", ">", cursorId)])]));
			}
		}
		const indexedOrderFilter = resolvedOrderField.indexedCustomField ? resolvedFieldFilters.find((filter) => filter.column === dbField) : void 0;
		if (resolvedOrderField.indexedCustomField && !indexedOrderFilter) query = query.orderBy(sql`${sql.ref(dbField)} IS NOT NULL`, safeOrderDirection === "ASC" ? "asc" : "desc");
		if (indexedOrderFilter?.kind !== "null") query = query.orderBy(dbField, safeOrderDirection === "ASC" ? "asc" : "desc");
		query = query.orderBy("id", safeOrderDirection === "ASC" ? "asc" : "desc");
		query = options.offset === void 0 ? query.limit(limit + 1) : query.limit(limit).offset(options.offset);
		const [rowsResult, countResult] = await Promise.allSettled([query.execute(), this.countWithResolvedFilters(type, options.where, resolvedFieldFilters)]);
		if (rowsResult.status === "rejected") throw rowsResult.reason;
		if (countResult.status === "rejected") throw countResult.reason;
		const rows = rowsResult.value;
		const total = countResult.value;
		const hasMore = rows.length > limit;
		const items = rows.slice(0, limit);
		const mappedResult = {
			items: items.map((row) => this.mapRow(type, row)),
			total
		};
		if (hasMore && items.length > 0) {
			const lastRow = items.at(-1);
			const lastOrderValue = lastRow[dbField];
			if (nullableOrder) {
				if (lastOrderValue !== null && typeof lastOrderValue !== "string" && typeof lastOrderValue !== "number") throw new EmDashValidationError(`Invalid value for order field: ${orderField}`);
				mappedResult.nextCursor = encodeNullableOrderCursor(orderField, lastOrderValue, String(lastRow.id));
			} else mappedResult.nextCursor = encodeCursor(typeof lastOrderValue === "string" || typeof lastOrderValue === "number" ? String(lastOrderValue) : "", String(lastRow.id));
		}
		return mappedResult;
	}
	/**
	* Update content
	*/
	async update(type, id, input, expectedRevision) {
		const tableName = getTableName(type);
		const now = (/* @__PURE__ */ new Date()).toISOString();
		await this.assertAliasAwareSlugAvailable(type, input.slug, input.locale, id);
		const updates = {};
		if (input.status !== void 0) updates.status = input.status;
		if (input.slug !== void 0) updates.slug = input.slug;
		if (input.publishedAt !== void 0) updates.published_at = input.publishedAt === null ? null : await this.datetimes.normalizeValue(type, input.publishedAt);
		if (input.scheduledAt !== void 0) updates.scheduled_at = input.scheduledAt === null ? null : await this.datetimes.normalizeValue(type, input.scheduledAt);
		if (input.authorId !== void 0) updates.author_id = input.authorId;
		if (input.primaryBylineId !== void 0) updates.primary_byline_id = input.primaryBylineId;
		if (input.data !== void 0 && typeof input.data === "object") {
			const data = await this.datetimes.normalizeInput(type, writableContentData(input.data));
			for (const [key, value] of Object.entries(data)) updates[key] = serializeValue(value);
		}
		const hasColumnWrites = Object.keys(updates).length > 0;
		if (hasColumnWrites) updates.updated_at = now;
		if (input.draftRevisionId === null) updates.draft_revision_id = null;
		updates.version = sql`version + 1`;
		let query = this.db.updateTable(tableName).set(updates).where("id", "=", id).where("deleted_at", "is", null);
		if (expectedRevision) query = query.where(sql`version = ${expectedRevision.version}`).where(sql`updated_at = ${expectedRevision.updatedAt}`);
		const result = await query.executeTakeFirst();
		if (expectedRevision && result.numUpdatedRows === 0n) throw new ContentMutationConflictError();
		if (hasColumnWrites) invalidateCollectionCache(type);
		if (result.numUpdatedRows > 0n) notifyRoom({
			collection: type,
			id
		}, outsideValuesWritten(input));
		const updated = await this.findById(type, id);
		if (!updated) throw new Error("Content not found");
		return updated;
	}
	async restoreRevision(type, id, revisionData, authorId) {
		const tableName = getTableName(type);
		const existing = await this.findById(type, id);
		if (!existing) throw new EmDashValidationError("Content item not found");
		const normalizedSnapshot = await this.datetimes.normalizeData(type, revisionData);
		const { _slug } = normalizedSnapshot;
		const snapshotFields = {};
		for (const [key, value] of Object.entries(normalizedSnapshot)) if (!key.startsWith("_")) snapshotFields[key] = value;
		const fieldData = writableContentData(snapshotFields);
		const revisionId = createRevisionId();
		const now = (/* @__PURE__ */ new Date()).toISOString();
		const assignments = [];
		if (typeof _slug === "string") assignments.push(sql`slug = ${_slug}`);
		for (const [field, value] of Object.entries(fieldData)) {
			validateIdentifier(field, "content field name");
			assignments.push(sql`${sql.ref(field)} = ${serializeValue(value)}`);
		}
		assignments.push(sql`draft_revision_id = ${revisionId}`, sql`updated_at = ${now}`, sql`version = version + 1`);
		const buildQueries = () => {
			return [
				sql`
				INSERT INTO revisions (id, collection, entry_id, data, author_id)
				VALUES (${revisionId}, ${type}, ${id}, ${JSON.stringify(normalizedSnapshot)}, ${authorId})
				RETURNING id
			`,
				sql`
				UPDATE ${sql.ref(tableName)}
				SET ${sql.join(assignments, sql`, `)}
				WHERE id = ${id}
				AND deleted_at IS NULL
				AND version = ${existing.version}
				AND updated_at = ${existing.updatedAt}
				AND status = ${existing.status}
				AND ${nullableColumnMatch("live_revision_id", existing.liveRevisionId)}
				AND ${nullableColumnMatch("draft_revision_id", existing.draftRevisionId)}
				AND ${nullableColumnMatch("scheduled_at", existing.scheduledAt)}
				RETURNING id
			`,
				sql`
				DELETE FROM revisions
				WHERE id = ${revisionId}
				AND NOT EXISTS (
					SELECT 1 FROM ${sql.ref(tableName)}
					WHERE id = ${id}
					AND draft_revision_id = ${revisionId}
					AND version = ${existing.version + 1}
				)
			`,
				sql`
				UPDATE ${sql.ref(tableName)}
				SET draft_revision_id = ${existing.draftRevisionId}
				WHERE id = ${id}
				AND draft_revision_id = ${revisionId}
				AND version = ${existing.version + 1}
				RETURNING id
			`
			];
		};
		const batched = await executeAtomicBatchIfSupported(this.db, buildQueries());
		if (batched) {
			if (batched[0]?.rows.length !== 1 || batched[1]?.rows.length !== 1 || batched[3]?.rows.length !== 1) throw new ContentMutationConflictError();
		} else await withTransaction(this.db, async (trx) => {
			const [audit, update, removeUnappliedAudit, releaseMarker] = buildQueries();
			if ((await audit.execute(trx)).rows.length !== 1) throw new ContentMutationConflictError();
			const updateResult = await update.execute(trx);
			await removeUnappliedAudit.execute(trx);
			const releaseResult = await releaseMarker.execute(trx);
			if (updateResult.rows.length !== 1 || releaseResult.rows.length !== 1) throw new ContentMutationConflictError();
		});
		invalidateCollectionCache(type);
		notifyRoom({
			collection: type,
			id
		});
		const item = await this.findById(type, id);
		if (!item) throw new Error("Content not found");
		await new RevisionRepository(this.db, this.datetimeContexts).queuePruning(type, id, revisionId);
		return {
			item,
			revisionId
		};
	}
	async restoreDraftRevision(type, id, revisionData, authorId) {
		const tableName = getTableName(type);
		const existing = await this.findById(type, id);
		if (!existing) return null;
		const normalizedSnapshot = await this.datetimes.normalizeData(type, revisionData);
		const revisionId = createRevisionId();
		const buildQueries = () => {
			return [
				sql`
				INSERT INTO revisions (id, collection, entry_id, data, author_id)
				VALUES (${revisionId}, ${type}, ${id}, ${JSON.stringify(normalizedSnapshot)}, ${authorId})
				RETURNING id
			`,
				sql`
				UPDATE ${sql.ref(tableName)}
				SET draft_revision_id = ${revisionId},
					version = version + 1
				WHERE id = ${id}
				AND deleted_at IS NULL
				AND version = ${existing.version}
				AND updated_at = ${existing.updatedAt}
				AND status = ${existing.status}
				AND ${nullableColumnMatch("live_revision_id", existing.liveRevisionId)}
				AND ${nullableColumnMatch("draft_revision_id", existing.draftRevisionId)}
				AND ${nullableColumnMatch("scheduled_at", existing.scheduledAt)}
				RETURNING id
			`,
				sql`
				DELETE FROM revisions
				WHERE id = ${revisionId}
				AND NOT EXISTS (
					SELECT 1 FROM ${sql.ref(tableName)}
					WHERE id = ${id}
					AND draft_revision_id = ${revisionId}
					AND version = ${existing.version + 1}
				)
			`
			];
		};
		const batched = await executeAtomicBatchIfSupported(this.db, buildQueries());
		if (batched) {
			if (batched[0]?.rows.length !== 1 || batched[1]?.rows.length !== 1) throw new ContentMutationConflictError();
		} else await withTransaction(this.db, async (trx) => {
			const [audit, stage, removeUnstagedAudit] = buildQueries();
			if ((await audit.execute(trx)).rows.length !== 1) throw new ContentMutationConflictError();
			const stageResult = await stage.execute(trx);
			await removeUnstagedAudit.execute(trx);
			if (stageResult.rows.length !== 1) throw new ContentMutationConflictError();
		});
		invalidateCollectionCache(type);
		notifyRoom({
			collection: type,
			id
		});
		await new RevisionRepository(this.db, this.datetimeContexts).queuePruning(type, id, revisionId);
		return revisionId;
	}
	/**
	* Update plugin-authored fields without letting content columns diverge
	* from the revision pointers that publication promotes.
	*/
	async updateDraftAware(type, id, input) {
		const data = input.data ? await this.datetimes.normalizeInput(type, writableContentData(input.data)) : {};
		const stagedSlug = typeof input.slug === "string" ? input.slug : void 0;
		if (!(Object.keys(data).length > 0 || stagedSlug !== void 0)) return this.update(type, id, {
			...input,
			data
		});
		const collectionRows = await this.db.selectFrom("_emdash_collections as collection").leftJoin("_emdash_fields as field", "field.collection_id", "collection.id").select(["collection.supports", "field.slug as fieldSlug"]).where("collection.slug", "=", type).execute();
		const supportsRaw = collectionRows[0]?.supports;
		const supports = supportsRaw ? JSON.parse(supportsRaw) : [];
		if (!Array.isArray(supports) || !supports.includes("revisions")) return this.update(type, id, {
			...input,
			data,
			draftRevisionId: null
		});
		const fieldSlugs = new Set(collectionRows.map((row) => row.fieldSlug).filter((slug) => Boolean(slug)));
		const revisionRepo = new RevisionRepository(this.db, this.datetimeContexts);
		let existing = await this.findById(type, id);
		let incoming = data;
		if (existing) {
			let stored = existing.data ?? {};
			if (existing.draftRevisionId) {
				const draft = await revisionRepo.findById(existing.draftRevisionId);
				if (draft?.data) stored = {
					...stored,
					...draft.data
				};
			}
			const stale = staleStoredKeys(data, stored, fieldSlugs);
			if (stale.length > 0) {
				incoming = { ...data };
				for (const key of stale) delete incoming[key];
			}
		}
		for (const field of Object.keys(incoming)) if (!fieldSlugs.has(field)) throw new EmDashValidationError(`Unknown field '${field}' in collection '${type}'`);
		for (let attempt = 0; existing && attempt < MAX_DRAFT_STAGE_ATTEMPTS; attempt++) {
			let baseData = existing.data;
			if (existing.draftRevisionId) {
				const draft = await revisionRepo.findById(existing.draftRevisionId);
				if (draft) baseData = draft.data;
			}
			const mergedData = keepKnownFields({
				...baseData,
				...incoming
			}, fieldSlugs);
			if (stagedSlug !== void 0) mergedData._slug = stagedSlug;
			await this.keepStartingRevision(revisionRepo, type, existing);
			const revision = await revisionRepo.create({
				collection: type,
				entryId: id,
				data: mergedData,
				...input.revisionAuthorId ? { authorId: input.revisionAuthorId } : {}
			});
			let staged;
			try {
				staged = await this.replaceDraftRevisionForUpdate(type, id, revision.id, existing, input);
			} catch (error) {
				await this.deleteUnstagedRevision(revisionRepo, type, id, revision.id);
				throw error;
			}
			if (staged) {
				const updated = await this.findById(type, id);
				if (!updated) throw new Error("Content not found");
				const draftData = {};
				for (const [key, value] of Object.entries(mergedData)) if (!key.startsWith("_")) draftData[key] = value;
				return {
					...updated,
					data: {
						...updated.data,
						...draftData
					}
				};
			}
			await this.deleteUnstagedRevision(revisionRepo, type, id, revision.id);
			existing = await this.findById(type, id);
		}
		if (!existing) throw new Error("Content not found");
		throw new ContentMutationConflictError();
	}
	/**
	* Keep an entry's starting content as a revision before any other revision of it is written.
	* Until then only the columns hold it, and publishing a later draft overwrites them. A save
	* writes it ahead of its own draft, and publishing an entry with no live or draft revision
	* publishes it. Neither removes it, so a save that finds any revision already there can skip
	* writing it. Returns its id while it is the entry's newest revision and holds the stored
	* content, otherwise null.
	*/
	async keepStartingRevision(revisionRepo, type, existing, extraData) {
		if (existing.draftRevisionId || existing.liveRevisionId) return null;
		const id = startingRevisionId(type, existing.id, existing.createdAt);
		const latest = await revisionRepo.findLatest(type, existing.id);
		if (latest) return latest.id === id && Object.entries(existing.data).every(([key, value]) => sameStoredValue(latest.data[key], value)) ? id : null;
		await revisionRepo.createIfMissing({
			id,
			collection: type,
			entryId: existing.id,
			data: {
				...existing.data,
				...await extraData?.()
			},
			authorId: existing.authorId ?? void 0
		});
		return id;
	}
	async deleteUnstagedRevision(revisionRepo, type, id, revisionId) {
		try {
			await revisionRepo.deleteIfUnreferenced(type, id, revisionId);
		} catch (error) {
			console.error(`[content] Failed to clean up unstaged revision ${revisionId}:`, error);
		}
	}
	async replaceDraftRevisionForUpdate(type, id, revisionId, expected, input) {
		const tableName = getTableName(type);
		const assignments = [sql`draft_revision_id = ${revisionId}`];
		let liveMetadataChanged = false;
		if (input.status !== void 0) {
			assignments.push(sql`status = ${input.status}`);
			liveMetadataChanged = true;
		}
		if (input.slug === null) {
			assignments.push(sql`slug = NULL`);
			liveMetadataChanged = true;
		}
		if (input.publishedAt !== void 0) {
			const publishedAt = input.publishedAt === null ? null : await this.datetimes.normalizeValue(type, input.publishedAt);
			assignments.push(sql`published_at = ${publishedAt}`);
			liveMetadataChanged = true;
		}
		if (input.scheduledAt !== void 0) {
			const scheduledAt = input.scheduledAt === null ? null : await this.datetimes.normalizeValue(type, input.scheduledAt);
			assignments.push(sql`scheduled_at = ${scheduledAt}`);
			liveMetadataChanged = true;
		}
		if (input.authorId !== void 0) {
			assignments.push(sql`author_id = ${input.authorId}`);
			liveMetadataChanged = true;
		}
		if (input.primaryBylineId !== void 0) {
			assignments.push(sql`primary_byline_id = ${input.primaryBylineId}`);
			liveMetadataChanged = true;
		}
		if (liveMetadataChanged) assignments.push(sql`updated_at = ${(/* @__PURE__ */ new Date()).toISOString()}`);
		assignments.push(sql`version = version + 1`);
		const changed = ((await sql`
			UPDATE ${sql.ref(tableName)}
			SET ${sql.join(assignments, sql`, `)}
			WHERE id = ${id}
			AND deleted_at IS NULL
			AND version = ${expected.version}
			AND ${nullableColumnMatch("live_revision_id", expected.liveRevisionId)}
			AND ${nullableColumnMatch("draft_revision_id", expected.draftRevisionId)}
			AND EXISTS (
				SELECT 1 FROM revisions
				WHERE revisions.id = ${revisionId}
				AND revisions.collection = ${type}
				AND revisions.entry_id = ${id}
			)
		`.execute(this.db)).numAffectedRows ?? 0n) > 0n;
		if (changed && liveMetadataChanged) invalidateCollectionCache(type);
		if (changed) notifyRoom({
			collection: type,
			id
		}, outsideValuesWritten(input));
		return changed;
	}
	/**
	* Copy non-translatable field values to every other entry in the
	* translation group, trashed entries included.
	*
	* Only the fields present in `data` are copied. With `previous`, `data` is
	* the entry's complete new state and only the fields whose value differs
	* from `previous` are copied, an absent field as null. An entry that already
	* holds every copied value is left untouched, so its `updated_at` does not
	* move.
	*
	* On collections with revisions a changed entry also gets a new live
	* revision, because republishing and unpublishing read that revision rather
	* than the columns. A pending draft takes a value only where it still holds
	* the entry's previous value, so an unpublished edit to the field survives.
	*/
	async syncNonTranslatableFields(type, sourceId, translationGroup, data, options = {}) {
		const tableName = getTableName(type);
		const collectionRows = await this.db.selectFrom("_emdash_collections as collection").leftJoin("_emdash_fields as field", (join) => join.onRef("field.collection_id", "=", "collection.id").on("field.translatable", "=", 0)).select(["collection.supports", "field.slug as fieldSlug"]).where("collection.slug", "=", type).execute();
		const { previous } = options;
		const values = {};
		for (const { fieldSlug } of collectionRows) {
			if (!fieldSlug) continue;
			if (previous) {
				if (!sameStoredValue(previous[fieldSlug], data[fieldSlug])) values[fieldSlug] = data[fieldSlug] ?? null;
			} else if (fieldSlug in data) values[fieldSlug] = data[fieldSlug];
		}
		if (Object.keys(values).length === 0) return;
		const normalizedValues = await this.datetimes.normalizeData(type, values);
		const supportsRaw = collectionRows[0]?.supports;
		const supports = supportsRaw ? JSON.parse(supportsRaw) : [];
		const usesRevisions = Array.isArray(supports) && supports.includes("revisions");
		const siblings = await sql`
			SELECT * FROM ${sql.ref(tableName)}
			WHERE translation_group = ${translationGroup}
			AND id != ${sourceId}
		`.execute(this.db);
		let changed = false;
		for (const row of siblings.rows) if (await this.syncSiblingValues(type, this.mapRow(type, row), normalizedValues, usesRevisions)) changed = true;
		if (changed) invalidateCollectionCache(type);
	}
	async syncSiblingValues(type, initial, values, usesRevisions) {
		const tableName = getTableName(type);
		const revisionRepo = new RevisionRepository(this.db, this.datetimeContexts);
		let sibling = initial;
		for (let attempt = 0; sibling && attempt < MAX_DRAFT_STAGE_ATTEMPTS; attempt++) {
			const current = sibling;
			const changed = {};
			for (const [field, value] of Object.entries(values)) if (!sameStoredValue(current.data[field], value)) changed[field] = value;
			if (Object.keys(changed).length === 0) return false;
			const assignments = [];
			for (const [field, value] of Object.entries(changed)) {
				validateIdentifier(field, "content field name");
				assignments.push(sql`${sql.ref(field)} = ${serializeValue(value)}`);
			}
			const createdRevisionIds = [];
			const cleanUp = async () => {
				for (const revisionId of createdRevisionIds) await this.deleteUnstagedRevision(revisionRepo, type, current.id, revisionId);
			};
			let synced;
			try {
				const live = usesRevisions && current.liveRevisionId ? await revisionRepo.findById(current.liveRevisionId) : null;
				if (live) {
					const revision = await revisionRepo.create({
						collection: type,
						entryId: current.id,
						data: {
							...live.data,
							...changed
						}
					});
					createdRevisionIds.push(revision.id);
					assignments.push(sql`live_revision_id = ${revision.id}`);
				}
				const draft = usesRevisions && current.draftRevisionId ? await revisionRepo.findById(current.draftRevisionId) : null;
				const carried = {};
				for (const [field, value] of Object.entries(changed)) if (draft && sameStoredValue(draft.data[field], current.data[field])) carried[field] = value;
				if (draft && Object.keys(carried).length > 0) {
					const revision = await revisionRepo.create({
						collection: type,
						entryId: current.id,
						data: {
							...draft.data,
							...carried
						}
					});
					createdRevisionIds.push(revision.id);
					assignments.push(sql`draft_revision_id = ${revision.id}`);
				}
				assignments.push(sql`updated_at = ${(/* @__PURE__ */ new Date()).toISOString()}`, sql`version = version + 1`);
				synced = ((await sql`
					UPDATE ${sql.ref(tableName)}
					SET ${sql.join(assignments, sql`, `)}
					WHERE id = ${current.id}
					AND version = ${current.version}
					AND ${nullableColumnMatch("live_revision_id", current.liveRevisionId)}
					AND ${nullableColumnMatch("draft_revision_id", current.draftRevisionId)}
				`.execute(this.db)).numAffectedRows ?? 0n) > 0n;
			} catch (error) {
				await cleanUp();
				throw error;
			}
			if (synced) {
				notifyRoom({
					collection: type,
					id: current.id
				});
				return true;
			}
			await cleanUp();
			sibling = await this.findByIdIncludingTrashed(type, current.id);
		}
		if (!sibling) return false;
		throw new ContentMutationConflictError();
	}
	/**
	* Delete content (soft delete - moves to trash)
	*/
	async delete(type, id) {
		const tableName = getTableName(type);
		const now = (/* @__PURE__ */ new Date()).toISOString();
		const changed = ((await sql`
			UPDATE ${sql.ref(tableName)}
			SET deleted_at = ${now}
			WHERE id = ${id}
			AND deleted_at IS NULL
		`.execute(this.db)).numAffectedRows ?? 0n) > 0n;
		if (changed) {
			invalidateCollectionCache(type);
			notifyRoom({
				collection: type,
				id
			});
		}
		return changed;
	}
	/**
	* Restore content from trash
	*
	* The entry comes back as a draft with no schedule. The live version is not
	* copied into a draft revision: collections without revisions save to the
	* columns, and a draft revision would hide those saves.
	*/
	async restore(type, id, expectedRevision) {
		const tableName = getTableName(type);
		const existing = await this.findByIdOrSlugIncludingTrashed(type, id);
		if (!existing) return null;
		assertRevisionPrecondition(existing, expectedRevision);
		const now = (/* @__PURE__ */ new Date()).toISOString();
		const restored = (await sql`
			UPDATE ${sql.ref(tableName)}
			SET deleted_at = NULL,
				live_revision_id = NULL,
				status = 'draft',
				scheduled_at = NULL,
				updated_at = ${now},
				version = ${existing.version + 1}
			WHERE id = ${existing.id}
			AND deleted_at IS NOT NULL
			AND version = ${existing.version}
			AND updated_at = ${existing.updatedAt}
			RETURNING *
		`.execute(this.db)).rows[0];
		if (!restored) throw new ContentMutationConflictError("Content changed while restoring");
		invalidateCollectionCache(type);
		notifyRoom({
			collection: type,
			id: existing.id
		});
		return this.mapRow(type, restored);
	}
	/**
	* Permanently delete content (cannot be undone)
	*/
	/**
	* Permanently delete a soft-deleted content row.
	*
	* Returns `true` only when a soft-deleted (trashed) row was removed.
	* Returns `false` when no row exists OR when the row exists but is live —
	* the caller is responsible for distinguishing these cases (typically via
	* a follow-up `findByIdOrSlugIncludingTrashed` to surface NOT_FOUND vs
	* NOT_TRASHED). The `AND deleted_at IS NOT NULL` clause is the safety net
	* that prevents permanent delete from bypassing the trash workflow.
	*/
	async permanentDelete(type, id) {
		const tableName = getTableName(type);
		const changed = ((await sql`
			DELETE FROM ${sql.ref(tableName)}
			WHERE id = ${id}
			AND deleted_at IS NOT NULL
		`.execute(this.db)).numAffectedRows ?? 0n) > 0n;
		if (changed) {
			invalidateCollectionCache(type);
			notifyRoom({
				collection: type,
				id
			});
		}
		return changed;
	}
	/**
	* Find trashed content items
	*/
	async findTrashed(type, options = {}) {
		const tableName = getTableName(type);
		const limit = Math.max(1, Math.min(options.limit || 50, 100));
		assertPageOffset(options.offset, options.cursor);
		const orderField = options.orderBy?.field || "deletedAt";
		const orderDirection = options.orderBy?.direction || "desc";
		const dbField = this.mapOrderField(orderField);
		const safeOrderDirection = orderDirection.toLowerCase() === "asc" ? "ASC" : "DESC";
		let query = this.db.selectFrom(tableName).selectAll().where("deleted_at", "is not", null);
		if (options.where?.locale) query = query.where(localeMatches("locale", options.where.locale));
		if (options.cursor) {
			const { orderValue, id: cursorId } = decodeCursor(options.cursor);
			if (safeOrderDirection === "DESC") query = query.where((eb) => eb.or([eb(dbField, "<", orderValue), eb.and([eb(dbField, "=", orderValue), eb("id", "<", cursorId)])]));
			else query = query.where((eb) => eb.or([eb(dbField, ">", orderValue), eb.and([eb(dbField, "=", orderValue), eb("id", ">", cursorId)])]));
		}
		query = query.orderBy(dbField, safeOrderDirection === "ASC" ? "asc" : "desc").orderBy("id", safeOrderDirection === "ASC" ? "asc" : "desc");
		query = options.offset === void 0 ? query.limit(limit + 1) : query.limit(limit).offset(options.offset);
		const rows = await query.execute();
		const hasMore = rows.length > limit;
		const items = rows.slice(0, limit);
		const mappedResult = { items: items.map((row) => {
			const record = row;
			return {
				...this.mapRow(type, record),
				deletedAt: typeof record.deleted_at === "string" ? record.deleted_at : ""
			};
		}) };
		if (hasMore && items.length > 0) {
			const lastRow = items.at(-1);
			const lastOrderValue = lastRow[dbField];
			mappedResult.nextCursor = encodeCursor(typeof lastOrderValue === "string" || typeof lastOrderValue === "number" ? String(lastOrderValue) : "", String(lastRow.id));
		}
		return mappedResult;
	}
	/**
	* Count trashed content items
	*/
	async countTrashed(type, options = {}) {
		const tableName = getTableName(type);
		let query = this.db.selectFrom(tableName).select((eb) => eb.fn.count("id").as("count")).where("deleted_at", "is not", null);
		if (options.locale) query = query.where(localeMatches("locale", options.locale));
		const result = await query.executeTakeFirst();
		return Number(result?.count || 0);
	}
	/**
	* Apply the optional `q` filter.
	*
	* When the handler sets `useFts` (collection has a healthy FTS5 index
	* covering the display columns; SQLite only), the filter is served from
	* the index: a token-prefix MATCH against `_emdash_fts_<slug>` OR'd with
	* an index-served `slug GLOB 'term*'` prefix (the slug is not in the FTS
	* index). Patterns exceeding D1's 50-byte limit use a literal slug prefix
	* comparison instead. Short patterns keep both sides index-backed, avoiding
	* a full-table scan. The trade-off is search semantics: token-prefix
	* matching instead of arbitrary substring.
	*
	* Fallback (Postgres, search disabled, or no usable terms): literal case-
	* insensitive substring matching across the handler-resolved `searchColumns`
	* (OR'd). `lower()` is applied on both sides for SQLite/Postgres parity.
	*/
	applySearchFilter(query, where, type) {
		const term = where?.q?.trim();
		const columns = where?.searchColumns;
		if (!term || !columns || columns.length === 0) return query;
		if (where.useFts) {
			const match = buildFtsPrefixMatch(term);
			if (match) {
				validateIdentifier(type, "collection slug");
				const ftsTable = `_emdash_fts_${type}`;
				const slugPrefix = term.toLowerCase();
				const slugPattern = buildSlugGlobPrefix(term);
				const slugFilter = new TextEncoder().encode(slugPattern).byteLength <= D1_PATTERN_MAX_BYTES ? sql`slug GLOB ${slugPattern}` : sql`substr(slug, 1, length(${slugPrefix})) = ${slugPrefix}`;
				return query.where((eb) => eb.or([sql`id IN (SELECT id FROM ${sql.ref(ftsTable)} WHERE ${sql.ref(ftsTable)} MATCH ${match})`, slugFilter]));
			}
		}
		return query.where((eb) => eb.or(columns.map((col) => {
			validateIdentifier(col, "search column");
			return eb(textPosition(this.db, sql`lower(CAST(${sql.ref(col)} AS TEXT))`, sql`lower(${term})`), ">", 0);
		})));
	}
	/**
	* Apply the optional inclusive date-range filter. The field is mapped
	* through `DATE_FILTER_COLUMNS` (a closed whitelist), and bounds compare
	* lexicographically against the stored ISO 8601 timestamps. A `publishedAt`
	* range naturally excludes never-published rows (their column is NULL).
	*/
	applyDateFilter(query, where) {
		const filter = where?.dateFilter;
		if (!filter) return query;
		const column = DATE_FILTER_COLUMNS[filter.field];
		if (!column) throw new EmDashValidationError(`Invalid date filter field: ${filter.field}`);
		const { from, to } = filter;
		if (!from && !to) return query;
		let next = query;
		if (from) next = next.where((eb) => eb(column, ">=", from));
		if (to) next = next.where((eb) => eb(column, "<=", to));
		return next;
	}
	/**
	* Apply the optional byline filter as a correlated (NOT) EXISTS against
	* `_emdash_content_bylines`.
	*
	* Correlating from the content table preserves the outer sort index so
	* `LIMIT` can short-circuit. `mode: "none"` tests the junction rather than
	* `primary_byline_id` because the two are written in the same call but
	* are not atomically consistent, so the junction is authoritative.
	*
	* Whether a credit *renders* is locale-scoped; whether one *exists* is
	* not. Both are needed: the first decides what the filter matches, the
	* second decides whether the author fallback applies at all.
	*/
	applyBylineFilter(query, where, type) {
		const filter = where?.bylineFilter;
		if (!filter) return query;
		const tableName = getTableName(type);
		const idColumn = `${tableName}.id`;
		const authorColumn = `${tableName}.author_id`;
		const localeColumn = `${tableName}.locale`;
		const creditRenders = (eb, bylineIds) => {
			let sub = eb.selectFrom("_emdash_content_bylines as cb").innerJoin("_emdash_bylines as b", "b.translation_group", "cb.byline_id").select("cb.id").where("cb.collection_slug", "=", type).whereRef("cb.content_id", "=", idColumn);
			sub = filter.locale ? sub.where(localeMatches("b.locale", filter.locale)) : sub.where(sql`${canonicalLocaleColumn("b.locale")} = ${canonicalLocaleColumn(localeColumn)}`);
			if (bylineIds) sub = sub.where("cb.byline_id", "in", bylineIds);
			return eb.exists(sub);
		};
		const hasExplicitCredit = (eb) => eb.exists(eb.selectFrom("_emdash_content_bylines as cb").select("cb.id").where("cb.collection_slug", "=", type).whereRef("cb.content_id", "=", idColumn));
		const authorHasByline = (eb, bylineIds) => {
			let sub = eb.selectFrom("_emdash_bylines as b").select("b.id").whereRef("b.user_id", "=", authorColumn);
			sub = filter.locale ? sub.where(localeMatches("b.locale", filter.locale)) : sub.where(sql`${canonicalLocaleColumn("b.locale")} = ${canonicalLocaleColumn(localeColumn)}`);
			if (bylineIds) sub = sub.where("b.translation_group", "in", bylineIds);
			return eb.exists(sub);
		};
		if (filter.mode === "none") return query.where((eb) => {
			const uncredited = eb.not(creditRenders(eb));
			return filter.includeInferred ? eb.and([uncredited, eb.or([hasExplicitCredit(eb), eb.not(authorHasByline(eb))])]) : uncredited;
		});
		const bylineIds = filter.bylineIds ?? [];
		if (bylineIds.length === 0) return query.where(() => sql`1 = 0`);
		return query.where((eb) => {
			if (!filter.includeInferred) return creditRenders(eb, bylineIds);
			return eb.or([creditRenders(eb, bylineIds), eb.and([eb.not(hasExplicitCredit(eb)), authorHasByline(eb, bylineIds)])]);
		});
	}
	/**
	* Count content items
	*/
	async count(type, where) {
		const resolvedFieldFilters = await this.resolveFieldFilters(type, where?.fieldFilters);
		return this.countWithResolvedFilters(type, where, resolvedFieldFilters);
	}
	async countWithResolvedFilters(type, where, resolvedFieldFilters) {
		const tableName = getTableName(type);
		let query = this.db.selectFrom(tableName).select((eb) => eb.fn.count("id").as("count")).where("deleted_at", "is", null);
		if (where?.status) query = query.where("status", "=", where.status);
		if (where?.authorId) query = query.where("author_id", "=", where.authorId);
		if (where?.locale) query = query.where(localeMatches("locale", where.locale));
		query = this.applySearchFilter(query, where, type);
		query = this.applyDateFilter(query, where);
		query = this.applyBylineFilter(query, where, type);
		query = this.applyFieldFilters(query, resolvedFieldFilters);
		const result = await query.executeTakeFirst();
		return Number(result?.count || 0);
	}
	/**
	* Distinct, non-null `author_id` values across the collection's live
	* (non-trashed) content. Used to populate the admin author filter with
	* only the users who have actually authored entries, rather than the
	* full user directory (which requires admin privileges to read).
	*/
	async findDistinctAuthorIds(type) {
		const tableName = getTableName(type);
		return (await this.db.selectFrom(tableName).select("author_id").distinct().where("deleted_at", "is", null).where("author_id", "is not", null).execute()).map((row) => row.author_id).filter((id) => id !== null);
	}
	async getStats(type, now = /* @__PURE__ */ new Date()) {
		const tableName = getTableName(type);
		const nowIso = now.toISOString();
		const result = await this.db.selectFrom(tableName).select((eb) => [
			eb.fn.count("id").as("total"),
			eb.fn.sum(eb.case().when("status", "=", "published").then(1).else(0).end()).as("published"),
			eb.fn.sum(eb.case().when("status", "=", "draft").then(1).else(0).end()).as("draft"),
			sql`SUM(CASE WHEN scheduled_at IS NOT NULL THEN 1 ELSE 0 END)`.as("scheduled"),
			sql`SUM(CASE WHEN scheduled_at IS NOT NULL AND scheduled_at <= ${nowIso} THEN 1 ELSE 0 END)`.as("overdue_scheduled")
		]).where("deleted_at", "is", null).executeTakeFirst();
		return {
			total: Number(result?.total || 0),
			published: Number(result?.published || 0),
			draft: Number(result?.draft || 0),
			scheduled: Number(result?.scheduled || 0),
			overdueScheduled: Number(result?.overdue_scheduled || 0)
		};
	}
	/**
	* Schedule content for future publishing
	*
	* Sets status to 'scheduled' and stores the scheduled publish time.
	* The content will be auto-published when the scheduled time is reached.
	*/
	async schedule(type, id, scheduledAt, currentTime = /* @__PURE__ */ new Date(), expectedRevision) {
		const tableName = getTableName(type);
		const now = currentTime.toISOString();
		const normalizedScheduledAt = await this.datetimes.normalizeValue(type, scheduledAt);
		if (new Date(normalizedScheduledAt) <= currentTime) throw new EmDashValidationError("Scheduled date must be in the future");
		const existing = await this.findById(type, id);
		if (!existing) throw new EmDashValidationError("Content item not found");
		assertRevisionPrecondition(existing, expectedRevision);
		const newStatus = existing.status === "published" ? "published" : "scheduled";
		if (((await sql`
			UPDATE ${sql.ref(tableName)}
			SET status = ${newStatus},
				scheduled_at = ${normalizedScheduledAt},
				updated_at = ${now}
			WHERE id = ${id}
			AND deleted_at IS NULL
			AND version = ${existing.version}
			AND updated_at = ${existing.updatedAt}
			AND status = ${existing.status}
			AND ${nullableColumnMatch("scheduled_at", existing.scheduledAt)}
		`.execute(this.db)).numAffectedRows ?? 0n) === 0n) throw new ContentMutationConflictError("Content changed while scheduling");
		invalidateCollectionCache(type);
		notifyRoom({
			collection: type,
			id
		});
		const updated = await this.findById(type, id);
		if (!updated) throw new Error("Content not found");
		return updated;
	}
	/**
	* Unschedule content
	*
	* Clears the scheduled time. Published posts stay published;
	* draft/scheduled posts revert to 'draft'.
	*/
	async unschedule(type, id, expectedRevision) {
		const tableName = getTableName(type);
		const now = (/* @__PURE__ */ new Date()).toISOString();
		const existing = await this.findById(type, id);
		if (!existing) throw new EmDashValidationError("Content item not found");
		assertRevisionPrecondition(existing, expectedRevision);
		const newStatus = existing.status === "published" ? "published" : "draft";
		const result = await sql`
			UPDATE ${sql.ref(tableName)}
			SET status = ${newStatus},
				scheduled_at = NULL,
				updated_at = ${now}
			WHERE id = ${id}
			AND scheduled_at IS NOT NULL
			AND deleted_at IS NULL
			AND version = ${existing.version}
			AND updated_at = ${existing.updatedAt}
			AND status = ${existing.status}
			AND ${nullableColumnMatch("scheduled_at", existing.scheduledAt)}
		`.execute(this.db);
		if (existing.scheduledAt !== null && (result.numAffectedRows ?? 0n) === 0n) throw new ContentMutationConflictError("Content changed while unscheduling");
		invalidateCollectionCache(type);
		if ((result.numAffectedRows ?? 0n) > 0n) notifyRoom({
			collection: type,
			id
		});
		const updated = await this.findById(type, id);
		if (!updated) throw new Error("Content not found");
		return updated;
	}
	/**
	* Find content that is ready to be published
	*
	* Returns all content where scheduled_at <= now, regardless of status.
	* This covers both draft-scheduled posts (status='scheduled') and
	* published posts with scheduled draft changes (status='published').
	*
	* `limit` (optional) caps how many due rows are returned, oldest-due first.
	* The scheduled-publishing sweep passes a limit so a large backlog can't
	* fan out unbounded publish/webhook work in a single tick (and blow a Worker
	* invocation's CPU/subrequest budget); the remainder drains on later ticks.
	*/
	async findReadyToPublish(type, limit, currentTime = /* @__PURE__ */ new Date(), after) {
		const tableName = getTableName(type);
		const now = currentTime.toISOString();
		const limitClause = typeof limit === "number" && Number.isInteger(limit) && limit > 0 ? sql`LIMIT ${limit}` : sql``;
		const afterClause = after ? sql`AND (scheduled_at > ${after.scheduledAt} OR (scheduled_at = ${after.scheduledAt} AND id > ${after.id}))` : sql``;
		return (await sql`
			SELECT * FROM ${sql.ref(tableName)}
			WHERE ${readyToPublishCondition(now)}
			${afterClause}
			ORDER BY scheduled_at ASC, id ASC
			${limitClause}
		`.execute(this.db)).rows.map((row) => this.mapRow(type, row));
	}
	async findTranslationIds(type, translationGroup) {
		const tableName = getTableName(type);
		return (await sql`
			SELECT id FROM ${sql.ref(tableName)}
			WHERE translation_group = ${translationGroup}
			AND deleted_at IS NULL
		`.execute(this.db)).rows.map((row) => row.id);
	}
	async findTranslationIdsForGroups(type, translationGroups) {
		const ids = /* @__PURE__ */ new Map();
		if (translationGroups.length === 0) return ids;
		const tableName = getTableName(type);
		for (const batch of chunks([...new Set(translationGroups)], 50)) {
			const result = await sql`
				SELECT id, translation_group FROM ${sql.ref(tableName)}
				WHERE translation_group IN (${sql.join(batch)}) AND deleted_at IS NULL
			`.execute(this.db);
			for (const row of result.rows) {
				const group = ids.get(row.translation_group) ?? [];
				group.push(row.id);
				ids.set(row.translation_group, group);
			}
		}
		return ids;
	}
	/**
	* Find all translations in a translation group
	*/
	async findTranslations(type, translationGroup) {
		const tableName = getTableName(type);
		return (await sql`
			SELECT * FROM ${sql.ref(tableName)}
			WHERE translation_group = ${translationGroup}
			AND deleted_at IS NULL
			ORDER BY locale ASC
		`.execute(this.db)).rows.map((row) => this.mapRow(type, row));
	}
	/**
	* Whether any row still shares `translationGroup`, trashed rows included.
	* Group-keyed satellite data (term assignments, reference edges) is owned by
	* the group, not by a single locale row, so a purge may only cascade to it
	* once nothing is left to own it — and a trashed sibling is still restorable.
	*/
	async hasTranslationsIncludingTrashed(type, translationGroup, options = {}) {
		const tableName = getTableName(type);
		const exclusion = options.excludeId ? sql`AND id != ${options.excludeId}` : sql``;
		return (await sql`
			SELECT id FROM ${sql.ref(tableName)}
			WHERE translation_group = ${translationGroup}
			${exclusion}
			LIMIT 1
		`.execute(this.db)).rows.length > 0;
	}
	/**
	* Batch variant of {@link findTranslations}: every (non-deleted) locale
	* variant for any of `translationGroups`, in one `WHERE translation_group IN
	* (...)` query chunked at `SQL_BATCH_SIZE` for D1's bind-parameter limit.
	* Lets callers resolve many edge groups without an N+1 per group. The caller
	* groups the flat result by `translationGroup` itself.
	*
	* `translation_group` leads the sort so the ordering follows
	* `idx_{table}_del_tg_locale` past its `deleted_at` equality; callers group by
	* `translationGroup`, so the per-group locale order they rely on is preserved.
	*
	* `publishedOnly` restricts the result to `status = 'published'` — reference
	* reads pass this for callers without `content:read_drafts` so draft/scheduled
	* entries never leak through an edge traversal.
	*
	* A reference edge stores only a collection slug (no SQL FK), so the table may
	* have been dropped since the edge was written. That is a tolerated dangling
	* state, not an error: a missing table resolves to no rows, mirroring how the
	* content read handlers treat `isMissingTableError`.
	*/
	async findTranslationsForGroups(type, translationGroups, options = {}) {
		if (translationGroups.length === 0) return [];
		const tableName = getTableName(type);
		const publishedFilter = options.publishedOnly ? sql`AND status = 'published'` : sql``;
		const items = [];
		try {
			for (const chunk of chunks(translationGroups, 50)) {
				const result = await sql`
					SELECT * FROM ${sql.ref(tableName)}
					WHERE translation_group IN (${sql.join(chunk)})
					AND deleted_at IS NULL
					${publishedFilter}
					ORDER BY translation_group ASC, locale ASC
				`.execute(this.db);
				for (const row of result.rows) items.push(this.mapRow(type, row));
			}
		} catch (error) {
			if (isMissingTableError(error)) return [];
			throw error;
		}
		return items;
	}
	/**
	* Batch variant of {@link findByIdOrSlug}: resolve many identifiers (each an
	* id OR a slug) within `type` in a constant number of queries — one `WHERE id
	* IN (...)` and one `WHERE slug IN (...)`, each chunked at `SQL_BATCH_SIZE`.
	* Returns a map from the input identifier to its resolved item; identifiers
	* that match nothing are absent. Used on write paths that accept a list of
	* references, so a single request doesn't fan out to an N+1 of point lookups.
	*
	* Resolution mirrors {@link findByIdOrSlug}: a ULID-shaped identifier prefers
	* the id match and falls back to slug; anything else prefers the slug match
	* and falls back to id. Slug matches collapse to one variant the same way
	* {@link findBySlug} does without a locale.
	*/
	async findManyByIdOrSlug(type, identifiers) {
		const resolved = /* @__PURE__ */ new Map();
		const unique = [...new Set(identifiers)];
		if (unique.length === 0) return resolved;
		const tableName = getTableName(type);
		const byId = /* @__PURE__ */ new Map();
		const bySlug = /* @__PURE__ */ new Map();
		try {
			for (const chunk of chunks(unique, 50)) {
				const idRows = await sql`
					SELECT * FROM ${sql.ref(tableName)}
					WHERE id IN (${sql.join(chunk)})
					AND deleted_at IS NULL
				`.execute(this.db);
				for (const row of idRows.rows) {
					const item = this.mapRow(type, row);
					byId.set(item.id, item);
				}
				const slugRows = await sql`
					SELECT * FROM ${sql.ref(tableName)}
					WHERE slug IN (${sql.join(chunk)})
					AND deleted_at IS NULL
					ORDER BY ${defaultLocaleFirst("locale")}, locale ASC, id ASC
				`.execute(this.db);
				for (const row of slugRows.rows) {
					const item = this.mapRow(type, row);
					if (item.slug != null && !bySlug.has(item.slug)) bySlug.set(item.slug, item);
				}
			}
		} catch (error) {
			if (isMissingTableError(error)) return resolved;
			throw error;
		}
		for (const identifier of unique) {
			const item = ULID_PATTERN.test(identifier) ? byId.get(identifier) ?? bySlug.get(identifier) : bySlug.get(identifier) ?? byId.get(identifier);
			if (item) resolved.set(identifier, item);
		}
		return resolved;
	}
	/**
	* Publish the current draft
	*
	* Promotes draft_revision_id to live_revision_id and clears draft pointer.
	* Syncs the draft revision's data into the content table columns so the
	* content table always reflects the published version.
	* If no draft revision exists, creates one from current data and publishes it.
	* When `promoteRevision` is false, publishes the current content-table data
	* by changing lifecycle metadata only.
	*
	* `publishedAt` (optional) overrides the publication timestamp. If omitted,
	* the existing `published_at` is preserved (idempotent re-publish keeps the
	* original date) and falls back to the current time on first publish. Pass
	* an explicit value to backdate a publish (e.g. when migrating content from
	* another CMS).
	*
	* `requireDue` gates the final update on the row still being due.
	* `expectedScheduledAt` additionally fences changes made after a sweep
	* selected the row but before publication preparation began.
	*/
	async publish(type, id, publishedAt, requireDue = false, expectedScheduledAt, promoteRevision = true, requireSlug = true, expectedRevision, currentTime = /* @__PURE__ */ new Date()) {
		const tableName = getTableName(type);
		const now = currentTime.toISOString();
		const existing = await this.findById(type, id);
		if (!existing) throw new EmDashValidationError("Content item not found");
		assertRevisionPrecondition(existing, expectedRevision);
		const requestedPublishedAt = publishedAt ? await this.datetimes.normalizeValue(type, publishedAt) : void 0;
		const currentPublishedAt = existing.publishedAt ? await this.datetimes.normalizeValue(type, existing.publishedAt) : null;
		if (requireDue && expectedScheduledAt !== void 0 && existing.scheduledAt !== expectedScheduledAt) throw new ScheduledNotDueError();
		if (!promoteRevision && requireSlug && !existing.slug?.trim()) throw new EmDashValidationError("Cannot publish routable content without a slug");
		if (!promoteRevision) {
			const revisionRepo = new RevisionRepository(this.db, this.datetimeContexts);
			let provisionalRevisionId = null;
			try {
				let liveRevisionId = existing.liveRevisionId;
				if (!liveRevisionId) {
					const revision = await revisionRepo.create({
						collection: type,
						entryId: id,
						data: existing.data
					});
					liveRevisionId = revision.id;
					provisionalRevisionId = revision.id;
				}
				const intendedPublishedAt = requestedPublishedAt ?? currentPublishedAt ?? now;
				const duePredicate = requireDue ? sql`AND scheduled_at IS NOT NULL AND scheduled_at <= ${now}` : sql``;
				let published = false;
				try {
					published = ((await sql`
						UPDATE ${sql.ref(tableName)}
						SET live_revision_id = ${liveRevisionId},
							draft_revision_id = NULL,
							status = 'published',
							scheduled_at = NULL,
							published_at = ${intendedPublishedAt},
							updated_at = ${now},
							version = version + 1
						WHERE id = ${id}
						AND deleted_at IS NULL
						AND version = ${existing.version}
						AND updated_at = ${existing.updatedAt}
						AND status = ${existing.status}
						AND ${nullableColumnMatch("live_revision_id", existing.liveRevisionId)}
						AND ${nullableColumnMatch("draft_revision_id", existing.draftRevisionId)}
						AND ${nullableColumnMatch("scheduled_at", existing.scheduledAt)}
						${duePredicate}
					`.execute(this.db)).numAffectedRows ?? 0n) > 0n;
				} catch (error) {
					if (isConfirmedStatementFailure(error)) throw error;
					let observed;
					try {
						observed = await this.findById(type, id);
					} catch (reconciliationError) {
						throw new Error("Unable to confirm whether content publication completed", { cause: reconciliationError });
					}
					if (!observed) throw new Error("Unable to confirm whether content publication completed", { cause: error });
					published = matchesLifecyclePublication(observed, existing, liveRevisionId, intendedPublishedAt, now);
					if (!published && matchesPublicationFence(observed, existing)) throw error;
					if (!published) throw new Error("Unable to confirm whether content publication completed", { cause: error });
				}
				if (!published) throw requireDue ? new ScheduledNotDueError() : new ContentMutationConflictError();
				invalidateCollectionCache(type);
				notifyRoom({
					collection: type,
					id
				}, ["publishedAt"]);
				const updated = await this.findById(type, id);
				if (!updated) throw new Error("Content not found");
				return updated;
			} catch (error) {
				if (provisionalRevisionId) try {
					await revisionRepo.deleteIfUnreferenced(type, id, provisionalRevisionId);
				} catch (cleanupError) {
					console.error(`[content] Failed to clean up provisional revision ${provisionalRevisionId}:`, cleanupError);
				}
				throw error;
			}
		}
		const revisionRepo = new RevisionRepository(this.db, this.datetimeContexts);
		let provisionalRevisionId = null;
		try {
			let revisionToPublish = existing.draftRevisionId || existing.liveRevisionId || await this.keepStartingRevision(revisionRepo, type, existing);
			if (!revisionToPublish) {
				const revision = await revisionRepo.create({
					collection: type,
					entryId: id,
					data: existing.data
				});
				revisionToPublish = revision.id;
				provisionalRevisionId = revision.id;
			}
			const revision = await revisionRepo.findById(revisionToPublish);
			if (!revision || revision.collection !== type || revision.entryId !== id) throw new EmDashValidationError("Revision does not belong to the specified content item");
			const writableFieldSlugs = await this.datetimes.writableFieldSlugs(type);
			const revisionData = keepKnownFields(revision.data, writableFieldSlugs);
			const stagedSlug = typeof revision.data._slug === "string" ? revision.data._slug : null;
			const intendedSlug = stagedSlug ?? existing.slug;
			if (requireSlug && !intendedSlug?.trim()) throw new EmDashValidationError("Cannot publish routable content without a slug");
			const intendedPublishedAt = requestedPublishedAt ?? currentPublishedAt ?? now;
			if (stagedSlug !== null && stagedSlug !== existing.slug && existing.locale !== null) {
				const conflict = await this.findBySlugIncludingTrashed(type, stagedSlug, existing.locale);
				if (conflict && conflict.id !== id) throw new EmDashValidationError(`Cannot publish: slug '${stagedSlug}' is already used by another entry in this collection (id: ${conflict.id}). Choose a different slug.`, { code: "SLUG_CONFLICT" });
			}
			const assignments = [];
			if (stagedSlug !== null) assignments.push(sql`slug = ${stagedSlug}`);
			for (const [key, value] of Object.entries(revisionData)) {
				if (SYSTEM_COLUMNS.has(key) || key.startsWith("_")) continue;
				validateIdentifier(key, "content field name");
				assignments.push(sql`${sql.ref(key)} = ${serializeValue(value)}`);
			}
			assignments.push(sql`live_revision_id = ${revisionToPublish}`, sql`draft_revision_id = NULL`, sql`status = 'published'`, sql`scheduled_at = NULL`, sql`published_at = ${intendedPublishedAt}`, sql`updated_at = ${now}`, sql`version = version + 1`);
			const duePredicate = requireDue ? sql`AND scheduled_at IS NOT NULL AND scheduled_at <= ${now}` : sql``;
			let promoted = false;
			try {
				promoted = ((await sql`
					UPDATE ${sql.ref(tableName)}
					SET ${sql.join(assignments, sql`, `)}
					WHERE id = ${id}
					AND deleted_at IS NULL
					AND version = ${existing.version}
					AND updated_at = ${existing.updatedAt}
					AND status = ${existing.status}
					AND ${nullableColumnMatch("live_revision_id", existing.liveRevisionId)}
					AND ${nullableColumnMatch("draft_revision_id", existing.draftRevisionId)}
					AND ${nullableColumnMatch("scheduled_at", existing.scheduledAt)}
					${duePredicate}
					AND EXISTS (
						SELECT 1 FROM revisions
						WHERE revisions.id = ${revisionToPublish}
						AND revisions.collection = ${type}
						AND revisions.entry_id = ${id}
					)
				`.execute(this.db)).numAffectedRows ?? 0n) > 0n;
			} catch (error) {
				if (isConfirmedStatementFailure(error)) throw error;
				let observed;
				try {
					observed = await this.findById(type, id);
				} catch (reconciliationError) {
					throw new Error("Unable to confirm whether content publication completed", { cause: reconciliationError });
				}
				if (!observed) throw new Error("Unable to confirm whether content publication completed", { cause: error });
				promoted = matchesPublication(observed, existing, revisionData, revisionToPublish, intendedSlug, intendedPublishedAt, now);
				if (!promoted && matchesPublicationFence(observed, existing)) throw error;
				if (!promoted) throw new Error("Unable to confirm whether content publication completed", { cause: error });
			}
			if (!promoted) throw requireDue ? new ScheduledNotDueError() : new ContentMutationConflictError();
			invalidateCollectionCache(type);
			notifyRoom({
				collection: type,
				id
			}, ["publishedAt"]);
			const updated = await this.findById(type, id);
			if (!updated) throw new Error("Content not found");
			return updated;
		} catch (error) {
			if (provisionalRevisionId) try {
				await revisionRepo.deleteIfUnreferenced(type, id, provisionalRevisionId);
			} catch (cleanupError) {
				console.error(`[content] Failed to clean up provisional revision ${provisionalRevisionId}:`, cleanupError);
			}
			throw error;
		}
	}
	/**
	* Unpublish content
	*
	* Removes live pointer and cancels any pending schedule, but preserves the
	* draft and publication date. If no draft exists and `draftFromLive` is set,
	* creates one from the live version so the content isn't lost. Collections
	* without revisions save to the columns, and a draft revision would hide
	* those saves.
	*/
	async unpublish(type, id, expectedRevision, draftFromLive = true) {
		const tableName = getTableName(type);
		const now = (/* @__PURE__ */ new Date()).toISOString();
		const existing = await this.findById(type, id);
		if (!existing) throw new EmDashValidationError("Content item not found");
		assertRevisionPrecondition(existing, expectedRevision);
		if (existing.status === "draft" && !existing.liveRevisionId && !existing.scheduledAt) return existing;
		const revisionRepo = new RevisionRepository(this.db, this.datetimeContexts);
		let provisionalRevisionId = null;
		try {
			let draftRevisionId = existing.draftRevisionId;
			if (draftFromLive && !draftRevisionId && existing.liveRevisionId) {
				const liveRevision = await revisionRepo.findById(existing.liveRevisionId);
				if (liveRevision) {
					const draft = await revisionRepo.create({
						collection: type,
						entryId: id,
						data: liveRevision.data
					});
					draftRevisionId = draft.id;
					provisionalRevisionId = draft.id;
				}
			}
			if (((await sql`
				UPDATE ${sql.ref(tableName)}
				SET live_revision_id = NULL,
					draft_revision_id = ${draftRevisionId},
					status = 'draft',
					scheduled_at = NULL,
					updated_at = ${now},
					version = version + 1
				WHERE id = ${id}
				AND deleted_at IS NULL
				AND version = ${existing.version}
				AND updated_at = ${existing.updatedAt}
				AND status = ${existing.status}
				AND ${nullableColumnMatch("live_revision_id", existing.liveRevisionId)}
				AND ${nullableColumnMatch("draft_revision_id", existing.draftRevisionId)}
				AND ${nullableColumnMatch("scheduled_at", existing.scheduledAt)}
			`.execute(this.db)).numAffectedRows ?? 0n) === 0n) throw new ContentMutationConflictError();
			invalidateCollectionCache(type);
			notifyRoom({
				collection: type,
				id
			});
			const updated = await this.findById(type, id);
			if (!updated) throw new Error("Content not found");
			return updated;
		} catch (error) {
			if (provisionalRevisionId) try {
				await revisionRepo.deleteIfUnreferenced(type, id, provisionalRevisionId);
			} catch (cleanupError) {
				console.error(`[content] Failed to clean up provisional revision ${provisionalRevisionId}:`, cleanupError);
			}
			throw error;
		}
	}
	/**
	* Set the draft revision pointer for a content item.
	*
	* Used by seed/import paths that stage a new revision's data before
	* promoting it to live via `publish()`.
	*
	* Validates that the content item exists and is not soft-deleted, that
	* the revision exists, and that the revision belongs to the same
	* collection and entry. Without these checks, a caller could leave the
	* content row pointing at a missing or unrelated revision.
	*/
	async setDraftRevision(type, id, revisionId) {
		const existing = await this.findById(type, id);
		if (!existing) throw new EmDashValidationError("Content item not found");
		const revision = await new RevisionRepository(this.db, this.datetimeContexts).findById(revisionId);
		if (!revision) throw new EmDashValidationError("Revision not found");
		if (revision.collection !== type || revision.entryId !== id) throw new EmDashValidationError("Revision does not belong to the specified content item");
		if (!await this.replaceDraftRevision(type, id, revisionId, existing)) throw new ContentMutationConflictError();
	}
	async replaceDraftRevision(type, id, revisionId, expected) {
		return await this.stageDraftRevision(type, id, revisionId, expected) !== null;
	}
	/**
	* `replaceDraftRevision`, returning the `version` and `updatedAt` the entry has after the
	* update, or null when the entry no longer matches `expected`. Scheduling moves `updatedAt`
	* without bumping `version`, so the entry's `_rev` can't be derived from `expected`.
	*/
	async stageDraftRevision(type, id, revisionId, expected) {
		const tableName = getTableName(type);
		const row = (await sql`
			UPDATE ${sql.ref(tableName)}
			SET draft_revision_id = ${revisionId},
				version = version + 1
			WHERE id = ${id}
			AND deleted_at IS NULL
			AND version = ${expected.version}
			AND ${nullableColumnMatch("live_revision_id", expected.liveRevisionId)}
			AND ${nullableColumnMatch("draft_revision_id", expected.draftRevisionId)}
			AND EXISTS (
				SELECT 1 FROM revisions
				WHERE revisions.id = ${revisionId}
				AND revisions.collection = ${type}
				AND revisions.entry_id = ${id}
			)
			RETURNING version, updated_at
		`.execute(this.db)).rows[0];
		if (!row) return null;
		notifyRoom({
			collection: type,
			id
		});
		return {
			version: row.version,
			updatedAt: row.updated_at
		};
	}
	/**
	* Marks the entry's draft revision kept if it is an autosave and the entry still has
	* `expected`'s `version` and `updatedAt`, in one statement. Changes neither. Resolves to
	* whether a revision was marked.
	*/
	async markDraftRevisionKept(type, id, expected) {
		const tableName = getTableName(type);
		return (await sql`
			UPDATE revisions
			SET kind = NULL
			WHERE kind = 'autosave'
			AND id = (
				SELECT draft_revision_id FROM ${sql.ref(tableName)}
				WHERE id = ${id}
				AND deleted_at IS NULL
				AND version = ${expected.version}
				AND updated_at = ${expected.updatedAt}
			)
			RETURNING id
		`.execute(this.db)).rows.length > 0;
	}
	/**
	* Discard pending draft changes
	*
	* Clears draft_revision_id. The content table columns already hold the
	* published version, so no data sync is needed.
	*/
	async discardDraft(type, id, expectedRevision) {
		const tableName = getTableName(type);
		const existing = await this.findById(type, id);
		if (!existing) throw new EmDashValidationError("Content item not found");
		assertRevisionPrecondition(existing, expectedRevision);
		if (!existing.draftRevisionId) return existing;
		if (((await sql`
			UPDATE ${sql.ref(tableName)}
			SET draft_revision_id = NULL,
				version = version + 1
			WHERE id = ${id}
			AND deleted_at IS NULL
			AND version = ${existing.version}
			AND updated_at = ${existing.updatedAt}
			AND status = ${existing.status}
			AND ${nullableColumnMatch("live_revision_id", existing.liveRevisionId)}
			AND ${nullableColumnMatch("draft_revision_id", existing.draftRevisionId)}
			AND ${nullableColumnMatch("scheduled_at", existing.scheduledAt)}
		`.execute(this.db)).numAffectedRows ?? 0n) === 0n) throw new ContentMutationConflictError();
		notifyRoom({
			collection: type,
			id
		});
		const updated = await this.findById(type, id);
		if (!updated) throw new Error("Content not found");
		return updated;
	}
	/**
	* Count content items with a pending schedule.
	* Includes both draft-scheduled (status='scheduled') and published
	* posts with scheduled draft changes (status='published', scheduled_at set).
	*/
	async countScheduled(type) {
		const tableName = getTableName(type);
		const result = await sql`
			SELECT COUNT(id) as count FROM ${sql.ref(tableName)}
			WHERE scheduled_at IS NOT NULL
			AND deleted_at IS NULL
		`.execute(this.db);
		return Number(result.rows[0]?.count || 0);
	}
	/**
	* Map database row to ContentItem
	* Extracts system columns and puts content fields in data
	* Excludes null values from data to match input semantics
	*/
	mapRow(type, row) {
		const data = {};
		for (const [key, value] of Object.entries(row)) if (!SYSTEM_COLUMNS.has(key) && value !== null) data[key] = deserializeValue(value);
		return {
			id: row.id,
			type,
			slug: row.slug,
			status: row.status,
			data,
			authorId: row.author_id,
			primaryBylineId: row.primary_byline_id ?? null,
			createdAt: row.created_at,
			updatedAt: row.updated_at,
			publishedAt: row.published_at,
			scheduledAt: row.scheduled_at,
			liveRevisionId: row.live_revision_id ?? null,
			draftRevisionId: row.draft_revision_id ?? null,
			version: typeof row.version === "number" ? row.version : 1,
			locale: row.locale ?? null,
			translationGroup: row.translation_group ?? null
		};
	}
	normalizeFilterScalar(field, type, value) {
		if (type === "number" || type === "integer") {
			if (typeof value !== "number" || !Number.isFinite(value)) throw new EmDashValidationError(`Filter for field "${field}" must use a finite number`);
			if (type === "integer" && !Number.isInteger(value)) throw new EmDashValidationError(`Filter for field "${field}" must use an integer`);
			return value;
		}
		if (type === "boolean") {
			if (typeof value !== "boolean") throw new EmDashValidationError(`Filter for field "${field}" must use a boolean`);
			return value ? 1 : 0;
		}
		if (typeof value !== "string") throw new EmDashValidationError(`Filter for field "${field}" must use a string`);
		if (value.length > MAX_FILTER_STRING_LENGTH) throw new EmDashValidationError(`Filter value for field "${field}" exceeds ${MAX_FILTER_STRING_LENGTH} characters`);
		if (type === "datetime") try {
			return normalizeExplicitDatetime(value);
		} catch {
			throw new EmDashValidationError(`Filter for datetime field "${field}" must use an ISO 8601 datetime with Z or an explicit offset`);
		}
		return value;
	}
	normalizeFieldFilter(field, type, value) {
		if (value === null) return {
			column: field,
			kind: "null"
		};
		if (typeof value !== "object") return {
			column: field,
			kind: "exact",
			value: this.normalizeFilterScalar(field, type, value)
		};
		if (Array.isArray(value)) throw new EmDashValidationError(`Invalid filter for field "${field}"`);
		const record = value;
		const keys = Object.keys(record);
		if (keys.length === 1 && keys[0] === "in") {
			if (!Array.isArray(record.in) || record.in.length === 0) throw new EmDashValidationError(`IN filter for field "${field}" must not be empty`);
			if (record.in.length > MAX_IN_FILTER_VALUES) throw new EmDashValidationError(`IN filter for field "${field}" exceeds ${MAX_IN_FILTER_VALUES} values`);
			return {
				column: field,
				kind: "in",
				values: record.in.map((entry) => this.normalizeFilterScalar(field, type, entry))
			};
		}
		const rangeKeys = /* @__PURE__ */ new Set([
			"gt",
			"gte",
			"lt",
			"lte"
		]);
		if (keys.length === 0 || keys.some((key) => !rangeKeys.has(key))) throw new EmDashValidationError(`Invalid filter operator for field "${field}"`);
		if (type === "boolean") throw new EmDashValidationError(`Boolean field "${field}" does not support range filters`);
		const bounds = {};
		for (const key of keys) {
			if (record[key] === void 0) continue;
			bounds[key] = this.normalizeFilterScalar(field, type, record[key]);
		}
		if (Object.keys(bounds).length === 0) throw new EmDashValidationError(`Range filter for field "${field}" has no bounds`);
		return {
			column: field,
			kind: "range",
			bounds
		};
	}
	async collectionExists(type) {
		return await this.db.selectFrom("_emdash_collections").where("slug", "=", type).select("id").executeTakeFirst() !== void 0;
	}
	async resolveFieldFilters(type, filters) {
		const resolvedFilters = filters ?? {};
		const fields = Object.keys(resolvedFilters);
		if (fields.length === 0) return [];
		if (fields.length > MAX_INDEXED_FIELD_FILTERS) {
			if (!await this.collectionExists(type)) return [];
			throw new EmDashValidationError(`Content list queries support at most ${MAX_INDEXED_FIELD_FILTERS} indexed field filters`);
		}
		const rows = await this.db.selectFrom("_emdash_fields as field").innerJoin("_emdash_collections as collection", "collection.id", "field.collection_id").where("collection.slug", "=", type).where("field.slug", "in", fields).where("field.indexed", "=", 1).select([
			"field.slug",
			"field.type",
			"field.validation"
		]).execute();
		const metadata = new Map(rows.filter((row) => !isStoragelessFieldRow(row)).map((row) => [row.slug, row.type]));
		if (metadata.size === 0 && !await this.collectionExists(type)) return [];
		for (const field of fields) try {
			validateIdentifier(field, "content filter field");
		} catch {
			throw new EmDashValidationError(`Invalid content filter field: ${field}`);
		}
		const normalized = fields.map((field) => {
			const fieldType = metadata.get(field);
			if (!fieldType || !isIndexableFieldType(fieldType)) throw new EmDashValidationError(`Cannot filter by field "${field}". Custom fields must be indexed before filtering.`);
			return this.normalizeFieldFilter(field, fieldType, resolvedFilters[field]);
		});
		if (normalized.reduce((total, filter) => {
			if (filter.kind === "null") return total;
			if (filter.kind === "exact") return total + 1;
			if (filter.kind === "in") return total + filter.values.length;
			return total + Object.keys(filter.bounds).length;
		}, 0) > 50) throw new EmDashValidationError(`Indexed field filters have a total operand budget of 50`);
		return normalized;
	}
	applyFieldFilters(query, filters) {
		let next = query;
		for (const filter of filters) {
			const column = sql.ref(filter.column);
			const isPresent = sql`${column} IS NOT NULL`;
			if (filter.kind === "null") {
				next = next.where(() => sql`(${isPresent}) = FALSE AND ${column} IS NULL`);
				continue;
			}
			if (filter.kind === "exact") {
				next = next.where(() => sql`(${isPresent}) = TRUE AND ${column} = ${filter.value}`);
				continue;
			}
			if (filter.kind === "in") {
				const values = sql.join(filter.values.map((value) => sql`${value}`), sql`, `);
				next = next.where(() => sql`(${isPresent}) = TRUE AND ${column} IN (${values})`);
				continue;
			}
			next = next.where(() => sql`(${isPresent}) = TRUE`);
			if (filter.bounds.gt !== void 0) next = next.where(() => sql`${column} > ${filter.bounds.gt}`);
			if (filter.bounds.gte !== void 0) next = next.where(() => sql`${column} >= ${filter.bounds.gte}`);
			if (filter.bounds.lt !== void 0) next = next.where(() => sql`${column} < ${filter.bounds.lt}`);
			if (filter.bounds.lte !== void 0) next = next.where(() => sql`${column} <= ${filter.bounds.lte}`);
		}
		return next;
	}
	/**
	* Map order field names to database columns.
	* Only allows known fields to prevent column enumeration via crafted orderBy values.
	*/
	mapOrderField(field, sortableExtras = []) {
		const mapped = ORDER_FIELD_COLUMNS[field];
		if (mapped) return mapped;
		if (sortableExtras.includes(field)) {
			validateIdentifier(field, "order field");
			return field;
		}
		throw new EmDashValidationError(`Invalid order field: ${field}`);
	}
	async resolveOrderField(type, field, sortableExtras = []) {
		try {
			return {
				column: this.mapOrderField(field, sortableExtras),
				indexedCustomField: false
			};
		} catch (error) {
			if (!(error instanceof EmDashValidationError)) throw error;
		}
		const customField = await this.db.selectFrom("_emdash_collections as collection").leftJoin("_emdash_fields as field", (join) => join.onRef("field.collection_id", "=", "collection.id").on("field.slug", "=", field).on("field.indexed", "=", 1)).where("collection.slug", "=", type).select(["collection.id as collectionId", "field.slug as fieldSlug"]).executeTakeFirst();
		if (!customField) throw new ContentCollectionNotFoundError(type);
		if (!customField.fieldSlug) throw new EmDashValidationError(`Invalid order field: ${field}. Custom fields must be indexed before sorting.`);
		validateIdentifier(customField.fieldSlug, "content order field");
		return {
			column: customField.fieldSlug,
			indexedCustomField: true
		};
	}
};
// node_modules/emdash/src/astro/dev-typegen.ts
var DEV_TYPEGEN_REFRESH_GLOBAL = "__emdashDevTypegenRefresh";
function refreshDevTypes() {
	if (typeof Object.assign({
		"ASSETS_PREFIX": void 0,
		"BASE_URL": "/",
		"DEV": false,
		"MODE": "production",
		"PROD": true,
		"SITE": "https://apps.tudonofree.com",
		"SSR": true
	}, { _: "/Users/mac/Documents/Projects/lifestyle/mkt/tudonofree/site/node_modules/.bin/astro" }) === "undefined" || !Object.assign({
		"ASSETS_PREFIX": void 0,
		"BASE_URL": "/",
		"DEV": false,
		"MODE": "production",
		"PROD": true,
		"SITE": "https://apps.tudonofree.com",
		"SSR": true
	}, { _: "/Users/mac/Documents/Projects/lifestyle/mkt/tudonofree/site/node_modules/.bin/astro" }).DEV) return;
	try {
		const fn = Reflect.get(globalThis, DEV_TYPEGEN_REFRESH_GLOBAL);
		if (typeof fn === "function") fn();
	} catch (error) {
		console.error("[emdash] dev typegen refresh failed:", error);
	}
}
// node_modules/emdash/src/database/repositories/editorial-threads.ts
/**
* Threads and comments are ordered by `(created_at, id)`. Monotonic IDs keep
* rows that one process writes in the same millisecond in the order it wrote
* them. Rows from different processes or isolates have no such order. The
* factory lives on `globalThis` because Vite can load this module more than
* once, and each copy would start its own sequence.
*/
var ULID_KEY = Symbol.for("emdash:editorial-thread-ulid");
function ulid() {
	const store = globalThis;
	store[ULID_KEY] ??= monotonicFactory();
	return store[ULID_KEY]();
}
function parseAnchor(raw) {
	return JSON.parse(raw);
}
function toHead(row) {
	return {
		id: row.id,
		collection: row.collection,
		entryId: row.entry_id,
		anchor: parseAnchor(row.anchor),
		anchorState: row.anchor_state === "orphaned" ? "orphaned" : "attached",
		status: row.status === "resolved" ? "resolved" : "open",
		createdBy: row.created_by,
		resolvedBy: row.resolved_by,
		resolvedAt: row.resolved_at,
		createdAt: row.created_at,
		updatedAt: row.updated_at
	};
}
function person(id, name, avatarUrl) {
	if (!id || name === void 0) return null;
	return {
		id,
		name: name ?? null,
		avatarUrl: avatarUrl ?? null
	};
}
/**
* Editorial threads and their comments. Threads belong to one per-locale entry
* row and never touch the entry itself.
*/
var EditorialThreadRepository = class {
	db;
	constructor(db) {
		this.db = db;
	}
	/**
	* One page of an entry's threads, oldest first, each with its comments in
	* order. Threads, comments and the people on them come from one query.
	*/
	async listForEntry(collection, entryId, options) {
		let page = this.db.selectFrom("_emdash_editorial_threads").selectAll().where("collection", "=", collection).where("entry_id", "=", entryId);
		if (options.status) page = page.where("status", "=", options.status);
		if (options.cursor) {
			const { orderValue, id } = decodeCursor(options.cursor);
			page = page.where((eb) => eb.or([eb("created_at", ">", orderValue), eb.and([eb("created_at", "=", orderValue), eb("id", ">", id)])]));
		}
		const pageQuery = page.orderBy("created_at", "asc").orderBy("id", "asc").limit(options.limit + 1);
		const items = await this.withComments(pageQuery);
		if (items.length <= options.limit) return { items };
		items.length = options.limit;
		const last = items.at(-1);
		return {
			items,
			nextCursor: encodeCursor(last.createdAt, last.id)
		};
	}
	/** Thread with comments, or `null` when it doesn't exist. */
	async getThread(id) {
		const [thread] = await this.withComments(this.db.selectFrom("_emdash_editorial_threads").selectAll().where("id", "=", id));
		return thread ?? null;
	}
	/**
	* Joins each thread from `threadQuery` to its comments and the people on
	* them in one query, keeping `threadQuery`'s order.
	*/
	async withComments(threadQuery) {
		const rows = await this.db.selectFrom(threadQuery.as("t")).leftJoin("_emdash_editorial_comments as c", "c.thread_id", "t.id").leftJoin("users as ca", "ca.id", "c.author_id").leftJoin("users as ru", "ru.id", "t.resolved_by").select([
			"t.id",
			"t.collection",
			"t.entry_id",
			"t.anchor",
			"t.anchor_state",
			"t.status",
			"t.created_by",
			"t.resolved_by",
			"t.resolved_at",
			"t.created_at",
			"t.updated_at",
			"c.id as comment_id",
			"c.author_id as comment_author_id",
			"c.body as comment_body",
			"c.created_at as comment_created_at",
			"c.edited_at as comment_edited_at",
			"c.deleted_at as comment_deleted_at",
			"ca.id as comment_author_found",
			"ca.name as comment_author_name",
			"ca.avatar_url as comment_author_avatar",
			"ru.id as resolver_found",
			"ru.name as resolver_name",
			"ru.avatar_url as resolver_avatar"
		]).orderBy("t.created_at", "asc").orderBy("t.id", "asc").orderBy("c.created_at", "asc").orderBy("c.id", "asc").execute();
		const threads = /* @__PURE__ */ new Map();
		for (const row of rows) {
			let thread = threads.get(row.id);
			if (!thread) {
				thread = {
					...toHead(row),
					resolvedBy: row.resolver_found ? person(row.resolver_found, row.resolver_name, row.resolver_avatar) : null,
					comments: []
				};
				threads.set(row.id, thread);
			}
			if (row.comment_id) thread.comments.push({
				id: row.comment_id,
				threadId: row.id,
				author: row.comment_author_found ? person(row.comment_author_found, row.comment_author_name, row.comment_author_avatar) : null,
				body: row.comment_body ?? "",
				createdAt: row.comment_created_at ?? row.created_at,
				editedAt: row.comment_edited_at ?? null,
				deletedAt: row.comment_deleted_at ?? null
			});
		}
		return [...threads.values()];
	}
	async findThread(id) {
		const row = await this.db.selectFrom("_emdash_editorial_threads").selectAll().where("id", "=", id).executeTakeFirst();
		return row ? toHead(row) : null;
	}
	async findComment(id) {
		const row = await this.db.selectFrom("_emdash_editorial_comments").select([
			"id",
			"thread_id",
			"author_id",
			"body",
			"deleted_at"
		]).where("id", "=", id).executeTakeFirst();
		if (!row) return null;
		return {
			id: row.id,
			threadId: row.thread_id,
			authorId: row.author_id,
			body: row.body,
			deletedAt: row.deleted_at
		};
	}
	/** IDs of everyone who has written a live comment on the thread. */
	async listCommentAuthors(threadId) {
		return (await this.db.selectFrom("_emdash_editorial_comments").select("author_id").distinct().where("thread_id", "=", threadId).where("deleted_at", "is", null).where("author_id", "is not", null).execute()).flatMap((row) => row.author_id ? [row.author_id] : []);
	}
	/**
	* Creates a thread together with its first comment. Call it inside
	* `withTransaction`, so both rows commit together where the database has
	* transactions. On D1 they go in one batch.
	*/
	async createThread(input) {
		const threadId = ulid();
		const commentId = ulid();
		const insertThread = this.db.insertInto("_emdash_editorial_threads").values({
			id: threadId,
			collection: input.collection,
			entry_id: input.entryId,
			anchor: JSON.stringify(input.anchor),
			anchor_state: "attached",
			status: "open",
			created_by: input.createdBy,
			resolved_by: null,
			resolved_at: null,
			created_at: input.now,
			updated_at: input.now
		});
		const insertComment = this.db.insertInto("_emdash_editorial_comments").values({
			id: commentId,
			thread_id: threadId,
			author_id: input.createdBy,
			body: input.body,
			created_at: input.now,
			edited_at: null,
			deleted_at: null
		});
		if (!await executeAtomicBatchIfSupported(this.db, [insertThread, insertComment])) {
			await insertThread.execute();
			await insertComment.execute();
		}
		return {
			threadId,
			commentId
		};
	}
	/**
	* Adds a reply, reopening the thread if it was resolved. Call it inside
	* `withTransaction`, so the reply and the reopening commit together where
	* the database has transactions. On D1 they go in one batch.
	* Returns the reply's ID, or `null` when the thread no longer exists.
	*/
	async addComment(input) {
		const id = ulid();
		const insert = this.db.insertInto("_emdash_editorial_comments").columns([
			"id",
			"thread_id",
			"author_id",
			"body",
			"created_at",
			"edited_at",
			"deleted_at"
		]).expression((eb) => eb.selectFrom("_emdash_editorial_threads").select([
			eb.val(id).as("id"),
			eb.val(input.threadId).as("thread_id"),
			eb.val(input.authorId).as("author_id"),
			eb.val(input.body).as("body"),
			eb.val(input.now).as("created_at"),
			sql`NULL`.as("edited_at"),
			sql`NULL`.as("deleted_at")
		]).where("id", "=", input.threadId)).returning("id");
		const reopen = this.db.updateTable("_emdash_editorial_threads").set({
			status: "open",
			resolved_by: null,
			resolved_at: null,
			updated_at: input.now
		}).where("id", "=", input.threadId).where(({ exists, selectFrom }) => exists(selectFrom("_emdash_editorial_comments").select("id").where("id", "=", id)));
		const batched = await executeAtomicBatchIfSupported(this.db, [insert, reopen]);
		if (batched) return batched[0]?.rows.length === 1 ? id : null;
		if (!await this.lockThread(input.threadId)) return null;
		if ((await insert.execute()).length === 0) return null;
		await reopen.execute();
		return id;
	}
	/** Returns whether a live comment on the thread was edited. */
	async editComment(input) {
		if (!await this.lockThread(input.threadId)) return false;
		const edited = await this.db.updateTable("_emdash_editorial_comments").set({
			body: input.body,
			edited_at: input.now
		}).where("id", "=", input.commentId).where("thread_id", "=", input.threadId).where("deleted_at", "is", null).executeTakeFirst();
		if (Number(edited.numUpdatedRows) === 0) return false;
		await this.touch(input.threadId, input.now);
		return true;
	}
	/**
	* Clears the comment's body and marks it deleted. When no live comment
	* remains, the thread goes too. Returns whether the thread was deleted.
	* Call it inside `withTransaction`. On D1 the writes go in one batch.
	*/
	async deleteComment(input) {
		const tombstone = this.db.updateTable("_emdash_editorial_comments").set({
			body: "",
			deleted_at: input.now
		}).where("id", "=", input.commentId).where("thread_id", "=", input.threadId).where("deleted_at", "is", null).returning("id");
		const deleteThread = this.db.deleteFrom("_emdash_editorial_threads").where("id", "=", input.threadId).where(({ exists, not, selectFrom }) => not(exists(selectFrom("_emdash_editorial_comments").select("id").where("thread_id", "=", input.threadId).where("deleted_at", "is", null)))).returning("id");
		const deleteOrphans = this.db.deleteFrom("_emdash_editorial_comments").where("thread_id", "=", input.threadId).where(({ exists, not, selectFrom }) => not(exists(selectFrom("_emdash_editorial_threads").select("id").where("id", "=", input.threadId))));
		const touch = this.db.updateTable("_emdash_editorial_threads").set({ updated_at: input.now }).where("id", "=", input.threadId).where(({ exists, selectFrom }) => exists(selectFrom("_emdash_editorial_comments").select("id").where("id", "=", input.commentId).where("deleted_at", "=", input.now)));
		const batched = await executeAtomicBatchIfSupported(this.db, [
			tombstone,
			deleteThread,
			deleteOrphans,
			touch
		]);
		if (batched) return batched[0]?.rows.length === 1 && batched[1]?.rows.length === 1;
		await this.lockThread(input.threadId);
		if ((await tombstone.execute()).length === 0) return false;
		if ((await deleteThread.execute()).length > 0) {
			await deleteOrphans.execute();
			return true;
		}
		await touch.execute();
		return false;
	}
	async setStatus(input) {
		const resolved = input.status === "resolved";
		await this.db.updateTable("_emdash_editorial_threads").set({
			status: input.status,
			resolved_by: resolved ? input.userId : null,
			resolved_at: resolved ? input.now : null,
			updated_at: input.now
		}).where("id", "=", input.threadId).execute();
	}
	/** The stored anchors of those of `threadIds` that are on the entry. */
	async findAnchors(collection, entryId, threadIds) {
		const anchors = /* @__PURE__ */ new Map();
		for (const batch of chunks([...new Set(threadIds)], 50)) {
			const rows = await this.db.selectFrom("_emdash_editorial_threads").select(["id", "anchor"]).where("collection", "=", collection).where("entry_id", "=", entryId).where("id", "in", batch).execute();
			for (const row of rows) anchors.set(row.id, parseAnchor(row.anchor));
		}
		return anchors;
	}
	/**
	* Stores new anchors for threads on one entry, while the entry is out of
	* the trash and still has `expected`'s `version` and `updatedAt`. Updates
	* naming a thread on another entry are ignored. Returns how many threads
	* changed. Throws `ContentMutationConflictError` once the entry no longer
	* matches. On D1 the check and every write run as one atomic batch; call it
	* inside `withTransaction` so that elsewhere a conflict rolls back the
	* anchors already stored.
	*/
	async updateAnchors(input) {
		validateIdentifier(input.collection, "collection type");
		const currentEntry = sql`
			SELECT 1 AS current FROM ${sql.ref(`ec_${input.collection}`)}
			WHERE id = ${input.entryId}
			AND deleted_at IS NULL
			AND version = ${input.expected.version}
			AND updated_at = ${input.expected.updatedAt}
		`;
		const writes = input.updates.map((update) => this.db.updateTable("_emdash_editorial_threads").set({
			anchor: JSON.stringify(update.anchor),
			anchor_state: update.anchorState,
			updated_at: input.now
		}).where("id", "=", update.threadId).where("collection", "=", input.collection).where("entry_id", "=", input.entryId).where(sql`EXISTS (${currentEntry})`).returning("id"));
		const batched = await executeAtomicBatchIfSupported(this.db, [currentEntry, ...writes]);
		if (batched) {
			if (batched[0]?.rows.length !== 1) throw new ContentMutationConflictError();
			return batched.slice(1).reduce((total, result) => total + result.rows.length, 0);
		}
		if (isPostgres(this.db)) {
			if ((await sql`${currentEntry} FOR UPDATE`.execute(this.db)).rows.length === 0) throw new ContentMutationConflictError();
		}
		let updated = 0;
		for (const write of writes) {
			const changed = (await write.execute()).length;
			if (changed === 0) {
				if ((await currentEntry.execute(this.db)).rows.length === 0) throw new ContentMutationConflictError();
			}
			updated += changed;
		}
		return updated;
	}
	async deleteThread(threadId) {
		await this.lockThread(threadId);
		await this.db.deleteFrom("_emdash_editorial_comments").where("thread_id", "=", threadId).execute();
		await this.db.deleteFrom("_emdash_editorial_threads").where("id", "=", threadId).execute();
	}
	/**
	* Deletes the thread only while every live comment on it is by `authorId`.
	* Checking in the delete itself keeps a reply that lands meanwhile.
	* Returns whether the thread was deleted. Call it inside `withTransaction`.
	*/
	async deleteThreadIfOnlyAuthor(threadId, authorId) {
		await this.lockThread(threadId);
		const deleted = await this.db.deleteFrom("_emdash_editorial_threads").where("id", "=", threadId).where(({ exists, not, selectFrom }) => not(exists(selectFrom("_emdash_editorial_comments").select("id").where("thread_id", "=", threadId).where("deleted_at", "is", null).where((inner) => inner.or([inner("author_id", "is", null), inner("author_id", "!=", authorId)]))))).executeTakeFirst();
		if (Number(deleted.numDeletedRows ?? 0) === 0) return false;
		await this.db.deleteFrom("_emdash_editorial_comments").where("thread_id", "=", threadId).execute();
		return true;
	}
	async deleteForEntry(collection, entryId) {
		await this.deleteWhere(collection, entryId);
	}
	async deleteForCollection(collection) {
		await this.deleteWhere(collection);
	}
	async deleteWhere(collection, entryId) {
		let locked = this.db.updateTable("_emdash_editorial_threads").set((eb) => ({ updated_at: eb.ref("updated_at") })).where("collection", "=", collection);
		if (entryId !== void 0) locked = locked.where("entry_id", "=", entryId);
		await locked.execute();
		await this.db.deleteFrom("_emdash_editorial_comments").where((eb) => {
			let threads = eb.selectFrom("_emdash_editorial_threads").select("id").where("collection", "=", collection);
			if (entryId !== void 0) threads = threads.where("entry_id", "=", entryId);
			return eb("thread_id", "in", threads);
		}).execute();
		let threads = this.db.deleteFrom("_emdash_editorial_threads").where("collection", "=", collection);
		if (entryId !== void 0) threads = threads.where("entry_id", "=", entryId);
		await threads.execute();
	}
	/**
	* Takes the thread row's write lock, so concurrent transactions changing
	* one thread's comments run one after another and each sees the comments
	* the last one committed. SQLite already allows one writer at a time.
	* Returns whether the thread exists.
	*/
	async lockThread(threadId) {
		const locked = await this.db.updateTable("_emdash_editorial_threads").set((eb) => ({ updated_at: eb.ref("updated_at") })).where("id", "=", threadId).executeTakeFirst();
		return Number(locked.numUpdatedRows) > 0;
	}
	async touch(threadId, now) {
		await this.db.updateTable("_emdash_editorial_threads").set({ updated_at: now }).where("id", "=", threadId).execute();
	}
};
// node_modules/emdash/src/database/collection-cleanup.ts
/**
* Delete records in shared tables that belong to a given collection's entries.
*
* These tables are keyed by collection slug rather than by a foreign key to the
* content table, so dropping `ec_<slug>` or deleting the collection row does not
* remove them. The caller must run this before the collection identity
* disappears, otherwise the rows become orphans that nothing else sweeps.
*/
async function deleteSharedCollectionRecords(db, collectionSlug) {
	await db.deleteFrom("revisions").where("collection", "=", collectionSlug).execute();
	await db.deleteFrom("_emdash_revision_prune_queue").where("collection", "=", collectionSlug).execute();
	await db.deleteFrom("_emdash_seo").where("collection", "=", collectionSlug).execute();
	await db.deleteFrom("_emdash_comments").where("collection", "=", collectionSlug).execute();
	await db.deleteFrom("_emdash_content_bylines").where("collection_slug", "=", collectionSlug).execute();
	await db.deleteFrom("content_taxonomies").where("collection", "=", collectionSlug).execute();
	await db.deleteFrom("_emdash_entry_locks").where("collection", "=", collectionSlug).execute();
	await new EditorialThreadRepository(db).deleteForCollection(collectionSlug);
}
// node_modules/emdash/src/search/types.ts
/**
* Search Types
*
* Type definitions for the EmDash search system.
*/
/**
* Search configuration for a collection
*/
var SEARCH_TOKENIZERS = [
	"porter unicode61",
	"unicode61",
	"trigram"
];
// node_modules/emdash/src/search/fts-manager.ts
var DEFAULT_SEARCH_TOKENIZER = "porter unicode61";
function isSearchTokenizer(value) {
	return SEARCH_TOKENIZERS.some((tokenizer) => tokenizer === value);
}
function resolveSearchTokenizer(tokenize) {
	if (tokenize === void 0) return DEFAULT_SEARCH_TOKENIZER;
	if (!isSearchTokenizer(tokenize)) throw new Error(`Unsupported FTS5 tokenizer: "${String(tokenize)}"`);
	return tokenize;
}
function parseSearchConfig(searchConfig, titleField) {
	try {
		const parsed = JSON.parse(searchConfig);
		if (typeof parsed !== "object" || parsed === null || !("enabled" in parsed) || typeof parsed.enabled !== "boolean") return null;
		const config = { enabled: parsed.enabled };
		if (titleField) config.titleField = titleField;
		if ("weights" in parsed && typeof parsed.weights === "object" && parsed.weights !== null) {
			const weights = {};
			for (const [k, v] of Object.entries(parsed.weights)) if (typeof v === "number") weights[k] = v;
			config.weights = weights;
		}
		if ("tokenize" in parsed) {
			if (!isSearchTokenizer(parsed.tokenize)) return null;
			config.tokenize = parsed.tokenize;
		}
		return config;
	} catch {
		return null;
	}
}
/**
* FTS5 Manager
*
* Handles creation, deletion, and management of FTS5 virtual tables
* for full-text search on content collections.
*/
var FTSManager = class {
	db;
	constructor(db) {
		this.db = db;
	}
	/**
	* Validate a collection slug and its searchable field names.
	* Must be called before any raw SQL interpolation.
	*/
	validateInputs(collectionSlug, searchableFields) {
		validateIdentifier(collectionSlug, "collection slug");
		if (searchableFields) for (const field of searchableFields) validateIdentifier(field, "searchable field name");
	}
	/**
	* Get the FTS table name for a collection
	* Uses _emdash_ prefix to clearly mark as internal/system table
	*/
	getFtsTableName(collectionSlug) {
		validateIdentifier(collectionSlug, "collection slug");
		return `_emdash_fts_${collectionSlug}`;
	}
	/**
	* Get the content table name for a collection
	*/
	getContentTableName(collectionSlug) {
		validateIdentifier(collectionSlug, "collection slug");
		return `ec_${collectionSlug}`;
	}
	/**
	* Check if an FTS table exists for a collection
	*/
	async ftsTableExists(collectionSlug) {
		const ftsTable = this.getFtsTableName(collectionSlug);
		return tableExists(this.db, ftsTable);
	}
	/**
	* Create an FTS5 virtual table for a collection.
	* FTS5 is SQLite-only; on other dialects this is a no-op.
	*
	* @param collectionSlug - The collection slug
	* @param searchableFields - Array of field names to index
	* @param weights - Optional field weights for ranking
	* @param tokenize - Optional FTS5 tokenizer configuration
	*/
	async createFtsTable(collectionSlug, searchableFields, _weights, tokenize) {
		const tokenizer = resolveSearchTokenizer(tokenize);
		if (!isSqlite(this.db)) return;
		this.validateInputs(collectionSlug, searchableFields);
		const ftsTable = this.getFtsTableName(collectionSlug);
		const columns = [
			"id UNINDEXED",
			"locale UNINDEXED",
			...searchableFields
		].join(", ");
		await sql.raw(`
			CREATE VIRTUAL TABLE IF NOT EXISTS "${ftsTable}" USING fts5(
				${columns},
				tokenize='${tokenizer}'
			)
		`).execute(this.db).catch((error) => {
			throw normalizeSearchError(error);
		});
		await this.createTriggers(collectionSlug, searchableFields);
	}
	/**
	* SQL expression producing the indexed value for one searchable field.
	*
	* Portable Text fields are stored as JSON; indexing the raw JSON pollutes
	* the index with structural tokens (`_type`, style values like `normal`,
	* `_key` ULIDs) and makes snippets show JSON fragments. Extract the prose
	* instead: every JSON string under a `text`, `alt`, `caption`, or `code`
	* key (span text, image alt/caption, code blocks). This is a superset of
	* `extractPlainText` in text-extraction.ts, which walks only known block
	* shapes — the SQL variant takes those keys at any depth, so search and
	* the extractPlainText consumers (vectorize/ai-search) can see different
	* text for the same document. Only JSON documents
	* (arrays/objects) are extracted; legacy rows holding a bare string or a
	* JSON scalar (`Some title`, `2024`) are indexed as-is. Extraction must
	* live in SQL because the sync triggers cannot call into JS.
	*
	* `ref` must be a validated column reference (`NEW.x`, `OLD.x`, `"x"`).
	*/
	searchValueExpr(ref, fieldType) {
		if (fieldType !== "portableText") return ref;
		return `CASE WHEN ${ref} IS NULL THEN NULL WHEN json_valid(${ref}) AND json_type(${ref}) IN ('array', 'object') THEN (SELECT group_concat(j.value, ' ') FROM json_tree(${ref}) AS j WHERE j.key IN ('text', 'alt', 'caption', 'code') AND j.type = 'text') ELSE ${ref} END`;
	}
	/**
	* Field type per slug for a collection, for choosing the indexed-value
	* expression. Fields missing from the schema fall back to raw indexing.
	*/
	async getFieldTypes(collectionSlug) {
		const collection = await this.db.selectFrom("_emdash_collections").select("id").where("slug", "=", collectionSlug).executeTakeFirst();
		if (!collection) return /* @__PURE__ */ new Map();
		const rows = await this.db.selectFrom("_emdash_fields").select(["slug", "type"]).where("collection_id", "=", collection.id).execute();
		return new Map(rows.map((r) => [r.slug, r.type]));
	}
	/**
	* Create triggers to keep FTS table in sync with content table.
	*
	* The insert and update triggers only add rows to the FTS index when
	* `deleted_at IS NULL`. This keeps soft-deleted content out of the
	* search index and ensures the FTS row count matches the non-deleted
	* content count (which `verifyAndRepairIndex` relies on).
	*
	* The FTS table stores its own values (no `content=` option), so removal
	* is a plain `DELETE FROM fts WHERE rowid = OLD.rowid` — a harmless no-op
	* for rows that were never indexed (soft-deleted content). The
	* external-content `'delete'`-command choreography and its corruption
	* modes (migration 039) do not apply to self-contained tables.
	*
	* `INSERT OR REPLACE` keeps the insert path idempotent: re-running a
	* populate (search repair runs per isolate, so two isolates can race) converges
	* on one index row per content row instead of failing on the rowid
	* constraint.
	*
	* The trigger SQL emitted here MUST stay in lock-step with migration
	* `064_fts_plain_text.ts`. If this changes again, add a new migration
	* rather than editing shipped ones — migrations are forward-only.
	*/
	async createTriggers(collectionSlug, searchableFields) {
		this.validateInputs(collectionSlug, searchableFields);
		if (searchableFields.length === 0) throw new Error(`Cannot create FTS triggers for collection "${collectionSlug}": no searchable fields. Mark at least one field as searchable before enabling search.`);
		const ftsTable = this.getFtsTableName(collectionSlug);
		const contentTable = this.getContentTableName(collectionSlug);
		const fieldTypes = await this.getFieldTypes(collectionSlug);
		const fieldList = searchableFields.join(", ");
		const newValueList = searchableFields.map((f) => this.searchValueExpr(`NEW.${f}`, fieldTypes.get(f))).join(", ");
		await sql.raw(`
			CREATE TRIGGER IF NOT EXISTS "${ftsTable}_insert"
			AFTER INSERT ON "${contentTable}"
			WHEN NEW.deleted_at IS NULL
			BEGIN
				INSERT OR REPLACE INTO "${ftsTable}"(rowid, id, locale, ${fieldList})
				VALUES (NEW.rowid, NEW.id, NEW.locale, ${newValueList});
			END
		`).execute(this.db);
		const changedCondition = [
			"deleted_at",
			"locale",
			...searchableFields
		].map((f) => `OLD.${f} IS NOT NEW.${f}`).join(" OR ");
		await sql.raw(`
			CREATE TRIGGER IF NOT EXISTS "${ftsTable}_update"
			AFTER UPDATE ON "${contentTable}"
			WHEN ${changedCondition}
			BEGIN
				DELETE FROM "${ftsTable}" WHERE rowid = OLD.rowid;
				INSERT INTO "${ftsTable}"(rowid, id, locale, ${fieldList})
				SELECT NEW.rowid, NEW.id, NEW.locale, ${newValueList}
				WHERE NEW.deleted_at IS NULL;
			END
		`).execute(this.db);
		await sql.raw(`
			CREATE TRIGGER IF NOT EXISTS "${ftsTable}_delete"
			AFTER DELETE ON "${contentTable}"
			BEGIN
				DELETE FROM "${ftsTable}" WHERE rowid = OLD.rowid;
			END
		`).execute(this.db);
	}
	/**
	* Drop triggers for a collection
	*/
	async dropTriggers(collectionSlug) {
		this.validateInputs(collectionSlug);
		const ftsTable = this.getFtsTableName(collectionSlug);
		await sql.raw(`DROP TRIGGER IF EXISTS "${ftsTable}_insert"`).execute(this.db);
		await sql.raw(`DROP TRIGGER IF EXISTS "${ftsTable}_update"`).execute(this.db);
		await sql.raw(`DROP TRIGGER IF EXISTS "${ftsTable}_delete"`).execute(this.db);
	}
	/**
	* Drop the FTS table and triggers for a collection
	*/
	async dropFtsTable(collectionSlug) {
		if (!isSqlite(this.db)) return;
		this.validateInputs(collectionSlug);
		const ftsTable = this.getFtsTableName(collectionSlug);
		try {
			await this.dropTriggers(collectionSlug);
			await sql.raw(`DROP TABLE IF EXISTS "${ftsTable}"`).execute(this.db);
		} catch (error) {
			throw normalizeSearchError(error);
		}
	}
	/**
	* Rebuild the FTS index for a collection
	*
	* This is useful after bulk imports or if the index gets out of sync.
	*/
	async rebuildIndex(collectionSlug, searchableFields, weights, tokenize) {
		resolveSearchTokenizer(tokenize);
		if (!isSqlite(this.db)) return;
		await this.dropFtsTable(collectionSlug);
		await this.createFtsTable(collectionSlug, searchableFields, weights, tokenize);
		await this.populateFromContent(collectionSlug, searchableFields);
	}
	/**
	* Populate the FTS table from existing content.
	*
	* `INSERT OR REPLACE` so a concurrent double-populate (search repair runs
	* per isolate) converges instead of failing on the rowid constraint.
	*/
	async populateFromContent(collectionSlug, searchableFields) {
		if (!isSqlite(this.db)) return;
		this.validateInputs(collectionSlug, searchableFields);
		const ftsTable = this.getFtsTableName(collectionSlug);
		const contentTable = this.getContentTableName(collectionSlug);
		const fieldTypes = await this.getFieldTypes(collectionSlug);
		const fieldList = searchableFields.join(", ");
		const valueList = searchableFields.map((f) => this.searchValueExpr(`"${contentTable}"."${f}"`, fieldTypes.get(f))).join(", ");
		await sql.raw(`
			INSERT OR REPLACE INTO "${ftsTable}"(rowid, id, locale, ${fieldList})
			SELECT rowid, id, locale, ${valueList} FROM "${contentTable}"
			WHERE deleted_at IS NULL
		`).execute(this.db);
	}
	/**
	* Index up to `limit` content rows with `rowid > afterRowid`, in rowid
	* order, so a large collection can be populated across several requests.
	* Returns the last rowid covered, or null when no rows remain. Returns
	* null on dialects without FTS5.
	*/
	async populateRange(collectionSlug, searchableFields, afterRowid, limit) {
		if (!isSqlite(this.db)) return null;
		this.validateInputs(collectionSlug, searchableFields);
		const ftsTable = this.getFtsTableName(collectionSlug);
		const contentTable = this.getContentTableName(collectionSlug);
		const last = (await sql`
			SELECT MAX(rowid) AS last FROM (
				SELECT rowid FROM ${sql.ref(contentTable)}
				WHERE rowid > ${afterRowid}
				ORDER BY rowid
				LIMIT ${limit}
			)
		`.execute(this.db)).rows[0]?.last ?? null;
		if (last === null) return null;
		const fieldTypes = await this.getFieldTypes(collectionSlug);
		const fieldList = searchableFields.join(", ");
		const valueList = searchableFields.map((f) => this.searchValueExpr(`"${contentTable}"."${f}"`, fieldTypes.get(f))).join(", ");
		await sql`
			INSERT OR REPLACE INTO ${sql.ref(ftsTable)}(rowid, id, locale, ${sql.raw(fieldList)})
			SELECT rowid, id, locale, ${sql.raw(valueList)} FROM ${sql.ref(contentTable)}
			WHERE deleted_at IS NULL AND rowid > ${afterRowid} AND rowid <= ${last}
		`.execute(this.db);
		return Number(last);
	}
	/**
	* Get the search configuration for a collection
	*/
	async getSearchConfig(collectionSlug) {
		const result = await this.db.selectFrom("_emdash_collections").select(["search_config", "title_field"]).where("slug", "=", collectionSlug).executeTakeFirst();
		if (!result?.search_config) return null;
		return parseSearchConfig(result.search_config, result.title_field);
	}
	/**
	* Load all metadata needed to search the requested collections in one round trip.
	* Omitted or empty slugs select all search-enabled collections.
	*/
	async getSearchMetadata(collectionSlugs) {
		if (!isSqlite(this.db)) return /* @__PURE__ */ new Map();
		let query = this.db.selectFrom("_emdash_collections as c").select([
			sql`CASE WHEN 0 THEN bm25(NULL) END`.as("fts5_capability"),
			"c.slug",
			"c.search_config",
			"c.title_field",
			"c.url_pattern",
			sql`(
					SELECT json_group_array(name ORDER BY cid)
					FROM pragma_table_info(${"_emdash_fts_"} || c.slug)
					WHERE cid >= 2
				)`.as("searchable_fields"),
			sql`EXISTS (
					SELECT 1 FROM _emdash_fields WHERE collection_id = c.id AND slug = 'title'
				)`.as("has_title")
		]).where("c.search_config", "is not", null).where(sql`EXISTS (
				SELECT 1 FROM sqlite_master
				WHERE type = 'table' AND name = ${"_emdash_fts_"} || c.slug
			)`);
		if (collectionSlugs?.length) query = query.where("c.slug", "in", sql`(SELECT value FROM json_each(${JSON.stringify(collectionSlugs)}))`);
		const metadata = /* @__PURE__ */ new Map();
		const rows = await query.execute().catch((error) => {
			throw normalizeSearchError(error);
		});
		for (const row of rows) {
			const config = row.search_config ? parseSearchConfig(row.search_config, row.title_field) : null;
			if (!config?.enabled) continue;
			const searchableFields = JSON.parse(row.searchable_fields);
			if (!Array.isArray(searchableFields) || !searchableFields.every((field) => typeof field === "string")) throw new Error("Invalid FTS field metadata");
			metadata.set(row.slug, {
				urlPattern: row.url_pattern,
				config,
				searchableFields,
				hasTitle: Boolean(row.has_title)
			});
		}
		return metadata;
	}
	/**
	* Update the search configuration for a collection
	*/
	async setSearchConfig(collectionSlug, config) {
		if (config.tokenize !== void 0) resolveSearchTokenizer(config.tokenize);
		await this.db.updateTable("_emdash_collections").set({ search_config: JSON.stringify(config) }).where("slug", "=", collectionSlug).execute();
	}
	/**
	* Get searchable fields for a collection. Fields that store no column (bound
	* reference fields) are left out: the index triggers read each field's column.
	*/
	async getSearchableFields(collectionSlug) {
		const collection = await this.db.selectFrom("_emdash_collections").select("id").where("slug", "=", collectionSlug).executeTakeFirst();
		if (!collection) return [];
		return (await this.db.selectFrom("_emdash_fields").select([
			"slug",
			"type",
			"validation"
		]).where("collection_id", "=", collection.id).where("searchable", "=", 1).execute()).filter((f) => !isStoragelessFieldRow(f)).map((f) => f.slug);
	}
	/**
	* Whether a collection has a user-defined `title` field.
	*
	* `title` is not a system column on `ec_*` tables -- it exists only when a
	* collection defines a field with slug `title`. Search and suggestion SQL
	* that selects `c.title` must check this first; otherwise collections
	* without a title field raise "no such column: c.title".
	*/
	async hasTitleColumn(collectionSlug) {
		return (await this.getCollectionsWithTitleColumn([collectionSlug])).has(collectionSlug);
	}
	/**
	* Bulk variant of `hasTitleColumn()`: which of the given collections have
	* a user-defined `title` field. One query instead of one `hasTitleColumn`
	* round-trip pair per collection -- callers that check this once per
	* collection in a loop (multi-collection search, suggestions) should use
	* this instead (AGENTS.md: "one query beats two").
	*/
	async getCollectionsWithTitleColumn(collectionSlugs) {
		if (collectionSlugs.length === 0) return /* @__PURE__ */ new Set();
		const rows = await this.db.selectFrom("_emdash_fields as f").innerJoin("_emdash_collections as c", "c.id", "f.collection_id").select(["c.slug as collection_slug"]).where("f.slug", "=", "title").execute();
		const withTitle = new Set(rows.map((r) => r.collection_slug));
		return new Set(collectionSlugs.filter((slug) => withTitle.has(slug)));
	}
	/**
	* Enable search for a collection.
	*
	* Uses rebuildIndex to ensure a clean state -- drop any existing FTS
	* table/triggers, recreate them, and populate from content. This avoids
	* duplicate rows when triggers have already populated the index (e.g.
	* during seeding where content is inserted before search is enabled).
	*/
	async enableSearch(collectionSlug, options) {
		if (options?.tokenize !== void 0) resolveSearchTokenizer(options.tokenize);
		if (!isSqlite(this.db)) throw new Error("Full-text search is only available with SQLite databases");
		const searchableFields = await this.getSearchableFields(collectionSlug);
		if (searchableFields.length === 0) throw new Error(`No searchable fields defined for collection "${collectionSlug}". Mark at least one field as searchable before enabling search.`);
		const existing = await this.getSearchConfig(collectionSlug);
		const weights = options?.weights ?? existing?.weights;
		const tokenize = options?.tokenize ?? existing?.tokenize;
		await this.rebuildIndex(collectionSlug, searchableFields, weights, tokenize);
		await this.setSearchConfig(collectionSlug, {
			enabled: true,
			weights,
			tokenize
		});
	}
	/**
	* Disable search for a collection
	*
	* Drops the FTS table and triggers.
	*/
	async disableSearch(collectionSlug) {
		if (!isSqlite(this.db)) return;
		await this.dropFtsTable(collectionSlug);
		const existing = await this.getSearchConfig(collectionSlug);
		await this.setSearchConfig(collectionSlug, {
			enabled: false,
			weights: existing?.weights,
			tokenize: existing?.tokenize
		});
	}
	/**
	* Get index statistics for a collection
	*/
	async getIndexStats(collectionSlug) {
		if (!isSqlite(this.db)) return null;
		this.validateInputs(collectionSlug);
		const ftsDocsizeTable = `${this.getFtsTableName(collectionSlug)}_docsize`;
		if (!await this.ftsTableExists(collectionSlug)) return null;
		return { indexed: (await sql`
			SELECT COUNT(*) as count FROM "${sql.raw(ftsDocsizeTable)}"
		`.execute(this.db)).rows[0]?.count ?? 0 };
	}
	/**
	* Verify FTS index integrity and rebuild if drift is detected.
	*
	* Rebuilds missing or empty indexes and, by default, indexes whose row
	* counts differ from the content table. Request-path callers must disable
	* checkRowCounts: counting content and FTS rows scans entire tables on D1.
	*
	* Returns true if the index was rebuilt, false if it was healthy.
	*/
	async verifyAndRepairIndex(collectionSlug, options = {}) {
		if (!isSqlite(this.db)) return false;
		this.validateInputs(collectionSlug);
		const ftsDocsizeTable = `${this.getFtsTableName(collectionSlug)}_docsize`;
		const contentTable = this.getContentTableName(collectionSlug);
		const fields = await this.getSearchableFields(collectionSlug);
		const config = await this.getSearchConfig(collectionSlug);
		if (!await this.ftsTableExists(collectionSlug)) {
			if (!config?.enabled || fields.length === 0) return false;
			console.warn(`FTS index for "${collectionSlug}" is missing. Rebuilding.`);
			await this.rebuildIndex(collectionSlug, fields, config.weights, config.tokenize);
			return true;
		}
		if (options.checkRowCounts === false) {
			if ((await sql`
				SELECT EXISTS (
					SELECT 1 FROM ${sql.ref(contentTable)} WHERE deleted_at IS NULL
				) AS ${sql.ref("needsRepair")}
				WHERE NOT EXISTS (SELECT 1 FROM ${sql.ref(ftsDocsizeTable)})
			`.execute(this.db)).rows[0]?.needsRepair && fields.length > 0) {
				await this.rebuildIndex(collectionSlug, fields, config?.weights, config?.tokenize);
				return true;
			}
			return false;
		}
		const contentCount = await sql`
			SELECT COUNT(*) as count FROM ${sql.ref(contentTable)}
			WHERE deleted_at IS NULL
		`.execute(this.db);
		const ftsCount = await sql`
			SELECT COUNT(*) as count FROM "${sql.raw(ftsDocsizeTable)}"
		`.execute(this.db);
		const contentRows = contentCount.rows[0]?.count ?? 0;
		const ftsRows = ftsCount.rows[0]?.count ?? 0;
		if (contentRows !== ftsRows) {
			console.warn(`FTS index for "${collectionSlug}" has ${ftsRows} rows but content table has ${contentRows}. Rebuilding.`);
			if (fields.length > 0) await this.rebuildIndex(collectionSlug, fields, config?.weights, config?.tokenize);
			return true;
		}
		return false;
	}
	/**
	* Verify and repair FTS indexes for all search-enabled collections.
	*
	* Set checkRowCounts to false on request paths to repair only missing
	* or empty indexes without counting content or FTS rows.
	*/
	async verifyAndRepairAll(options = {}) {
		if (!isSqlite(this.db)) return 0;
		const enabled = (await this.db.selectFrom("_emdash_collections as c").select([
			"c.slug",
			"c.search_config",
			"c.title_field",
			sql`EXISTS (
					SELECT 1 FROM sqlite_master
					WHERE type = 'table' AND name = ${"_emdash_fts_"} || c.slug
				)`.as("has_index")
		]).where("c.search_config", "is not", null).execute()).filter((row) => row.search_config && parseSearchConfig(row.search_config, row.title_field)?.enabled);
		const healthy = /* @__PURE__ */ new Set();
		for (const batch of chunks(enabled.filter((row) => row.has_index), 40)) try {
			const probes = batch.map(({ slug }, index) => {
				const content = sql.ref(this.getContentTableName(slug));
				const docsize = sql.ref(`${this.getFtsTableName(slug)}_docsize`);
				return (options.checkRowCounts === false ? sql`NOT EXISTS (SELECT 1 FROM ${docsize}) AND EXISTS (
							SELECT 1 FROM ${content} WHERE deleted_at IS NULL
						)` : sql`(SELECT COUNT(*) FROM ${content} WHERE deleted_at IS NULL)
							!= (SELECT COUNT(*) FROM ${docsize})`).as(`probe_${index}`);
			});
			const row = (await sql`SELECT ${sql.join(probes)}`.execute(this.db)).rows[0];
			if (row) {
				for (const [index, collection] of batch.entries()) if (row[`probe_${index}`] === 0) healthy.add(collection.slug);
			}
		} catch {}
		let repaired = 0;
		for (const { slug } of enabled) {
			if (healthy.has(slug)) continue;
			try {
				if (await this.verifyAndRepairIndex(slug, options)) repaired++;
			} catch (error) {
				console.error(`Failed to verify/repair FTS index for "${slug}":`, error);
			}
		}
		return repaired;
	}
};
// node_modules/emdash/src/media/usage/collection-deletion.ts
var ACTIVATION_KEY = "incremental_capture";
var VIRTUAL_DIALECT_ID = "virtual:emdash/dialect";
var MediaUsageCollectionDeletionRepository = class {
	db;
	constructor(db) {
		this.db = db;
	}
	async createTombstone(input) {
		assertIdentity(input);
		const now = timestampOffset(this.db, 0);
		await this.db.insertInto("_emdash_media_usage_collection_deletions").values({
			collection_id: input.collectionId,
			collection_slug: input.collectionSlug,
			force_delete: input.forceDelete ? 1 : 0,
			state: "pending",
			phase: "fence",
			next_attempt_at: now,
			updated_at: now
		}).onConflict((conflict) => conflict.column("collection_id").doNothing()).execute();
		const row = await this.db.selectFrom("_emdash_media_usage_collection_deletions").selectAll().where("collection_id", "=", input.collectionId).executeTakeFirstOrThrow();
		if (row.collection_slug !== input.collectionSlug || Boolean(row.force_delete) !== input.forceDelete) throw new Error("Collection deletion tombstone identity conflicts with existing work");
		return rowToRecord(row);
	}
	async claim(input) {
		if (!input.collectionId || !isPhase(input.phase)) throw new Error("Collection deletion claim requires an exact identity and phase");
		if (!Number.isSafeInteger(input.leaseDurationSeconds) || input.leaseDurationSeconds < 1) throw new Error("Collection deletion lease duration must be a positive whole number");
		const leaseToken = ulid$1();
		const row = await this.db.updateTable("_emdash_media_usage_collection_deletions").set({
			state: "leased",
			lease_token: leaseToken,
			lease_expires_at: timestampOffset(this.db, input.leaseDurationSeconds),
			updated_at: timestampOffset(this.db, 0)
		}).where("collection_id", "=", input.collectionId).where("phase", "=", input.phase).where((eb) => eb.or([eb.and([eb("state", "in", ["pending", "retry"]), timestampIsDue(this.db, "next_attempt_at")]), eb.and([eb("state", "=", "leased"), timestampIsDue(this.db, "lease_expires_at")])])).returningAll().executeTakeFirst();
		if (!row) return null;
		return {
			...rowToRecord(row),
			leaseToken
		};
	}
	async findBySlug(collectionSlug) {
		validateIdentifier(collectionSlug, "collection slug");
		try {
			const row = await this.db.selectFrom("_emdash_media_usage_collection_deletions").selectAll().where("collection_slug", "=", collectionSlug).executeTakeFirst();
			return row ? rowToRecord(row) : null;
		} catch (error) {
			if (isMissingTableError(error)) return null;
			throw error;
		}
	}
	async findDue(limit) {
		if (!Number.isSafeInteger(limit) || limit < 1 || limit > 100) throw new Error("Collection deletion candidate limit must be from 1 to 100");
		const nextAttemptIsDue = timestampIsDue(this.db, "next_attempt_at");
		const leaseIsDue = timestampIsDue(this.db, "lease_expires_at");
		return (await sql`
			WITH pending_candidates AS (
				SELECT * FROM _emdash_media_usage_collection_deletions
				WHERE state = 'pending' AND ${nextAttemptIsDue}
				ORDER BY next_attempt_at, updated_at, collection_id
				LIMIT ${limit}
			), retry_candidates AS (
				SELECT * FROM _emdash_media_usage_collection_deletions
				WHERE state = 'retry' AND ${nextAttemptIsDue}
				ORDER BY next_attempt_at, updated_at, collection_id
				LIMIT ${limit}
			), leased_candidates AS (
				SELECT * FROM _emdash_media_usage_collection_deletions
				WHERE state = 'leased' AND ${leaseIsDue}
				ORDER BY lease_expires_at, updated_at, collection_id
				LIMIT ${limit}
			), candidates AS (
				SELECT * FROM pending_candidates
				UNION ALL SELECT * FROM retry_candidates
				UNION ALL SELECT * FROM leased_candidates
			)
			SELECT * FROM candidates
			ORDER BY CASE WHEN state = 'leased' THEN lease_expires_at ELSE next_attempt_at END,
				updated_at,
				collection_id
			LIMIT ${limit}
		`.execute(this.db)).rows.map(rowToRecord);
	}
	async hasNonterminal() {
		return await this.db.selectFrom("_emdash_media_usage_collection_deletions").select("collection_id").where("state", "in", [
			"pending",
			"retry",
			"leased"
		]).limit(1).executeTakeFirst() !== void 0;
	}
	async findOperatorPage(options) {
		const state = options.state ?? "failed";
		if (!isState(state)) throw new Error("Invalid collection deletion state");
		const limit = options.limit ?? 50;
		if (!Number.isSafeInteger(limit) || limit < 1 || limit > 100) throw new Error("Collection deletion operator limit must be from 1 to 100");
		const cursor = options.cursor ? decodeCursor(options.cursor) : null;
		let query = this.db.selectFrom("_emdash_media_usage_collection_deletions").selectAll().where("state", "=", state);
		if (cursor) query = query.where((eb) => eb.or([eb("updated_at", "<", cursor.orderValue), eb.and([eb("updated_at", "=", cursor.orderValue), eb("collection_id", "<", cursor.id)])]));
		const rows = await query.orderBy("updated_at", "desc").orderBy("collection_id", "desc").limit(limit + 1).execute();
		const items = rows.slice(0, limit).map(rowToOperatorItem);
		const result = { items };
		if (rows.length > limit && items.length > 0) {
			const last = items.at(-1);
			result.nextCursor = encodeCursor(last.updatedAt, last.collectionId);
		}
		return result;
	}
	async retryOperatorDeletion(input) {
		if (!input.collectionId) throw new Error("Collection deletion retry requires an ID");
		const observed = await this.db.selectFrom("_emdash_media_usage_collection_deletions").selectAll().where("collection_id", "=", input.collectionId).executeTakeFirst();
		if (!observed) return { outcome: "not_found" };
		if (observed.state === "leased" && observed.lease_expires_at) {
			const live = await this.db.selectFrom("_emdash_media_usage_collection_deletions").select("lease_expires_at").where("collection_id", "=", input.collectionId).where("state", "=", "leased").where(liveLease(this.db)).executeTakeFirst();
			if (live?.lease_expires_at) return {
				outcome: "lease_active",
				leaseExpiresAt: live.lease_expires_at
			};
		}
		const now = timestampOffset(this.db, 0);
		const reopened = await this.db.updateTable("_emdash_media_usage_collection_deletions").set({
			state: "pending",
			attempt_count: 0,
			next_attempt_at: now,
			lease_token: null,
			lease_expires_at: null,
			last_error_code: null,
			updated_at: now
		}).where("collection_id", "=", input.collectionId).where((eb) => eb.or([eb("state", "in", ["failed", "retry"]), eb.and([eb("state", "=", "leased"), timestampIsDue(this.db, "lease_expires_at")])])).returningAll().executeTakeFirst();
		if (reopened) return {
			outcome: "pending",
			changed: true,
			item: rowToOperatorItem(reopened)
		};
		return { outcome: "conflict" };
	}
	async checkpoint(input) {
		const result = await this.db.updateTable("_emdash_media_usage_collection_deletions").set({
			phase: input.toPhase,
			attempt_count: 0,
			last_error_code: null,
			updated_at: timestampOffset(this.db, 0)
		}).where("collection_id", "=", input.collectionId).where("state", "=", "leased").where("phase", "=", input.fromPhase).where("lease_token", "=", input.leaseToken).where(liveLease(this.db)).executeTakeFirst();
		return Number(result.numUpdatedRows ?? 0) === 1;
	}
	async release(input) {
		const now = timestampOffset(this.db, 0);
		const result = await this.db.updateTable("_emdash_media_usage_collection_deletions").set({
			state: "pending",
			next_attempt_at: now,
			lease_token: null,
			lease_expires_at: null,
			attempt_count: 0,
			last_error_code: null,
			updated_at: now
		}).where("collection_id", "=", input.collectionId).where("state", "=", "leased").where("lease_token", "=", input.leaseToken).where(liveLease(this.db)).executeTakeFirst();
		return Number(result.numUpdatedRows ?? 0) === 1;
	}
	async cancelFence(input) {
		const result = await this.db.deleteFrom("_emdash_media_usage_collection_deletions").where("collection_id", "=", input.collectionId).where("state", "=", "leased").where("phase", "=", "fence").where("lease_token", "=", input.leaseToken).where(liveLease(this.db)).executeTakeFirst();
		return Number(result.numDeletedRows ?? 0) === 1;
	}
	async recordFailure(input) {
		const result = await this.db.updateTable("_emdash_media_usage_collection_deletions").set({
			state: input.terminal ? "failed" : "retry",
			attempt_count: sql`attempt_count + 1`,
			next_attempt_at: timestampOffset(this.db, input.retryDelaySeconds),
			lease_token: null,
			lease_expires_at: null,
			last_error_code: input.errorCode,
			updated_at: timestampOffset(this.db, 0)
		}).where("collection_id", "=", input.collectionId).where("state", "=", "leased").where("lease_token", "=", input.leaseToken).where(liveLease(this.db)).executeTakeFirst();
		return Number(result.numUpdatedRows ?? 0) === 1;
	}
	async deleteRegistryAndCheckpoint(input) {
		return withTransaction(this.db, async (trx) => {
			await trx.deleteFrom("_emdash_collections").where("id", "=", input.collectionId).where("slug", "=", input.collectionSlug).where((eb) => eb.exists(eb.selectFrom("_emdash_media_usage_collection_deletions as deletion").select("deletion.collection_id").where("deletion.collection_id", "=", input.collectionId).where("deletion.collection_slug", "=", input.collectionSlug).where("deletion.state", "=", "leased").where("deletion.phase", "=", "registry").where("deletion.lease_token", "=", input.leaseToken).where(liveLease(trx, "deletion.lease_expires_at")))).execute();
			const checkpoint = await trx.updateTable("_emdash_media_usage_collection_deletions").set({
				phase: "table",
				updated_at: timestampOffset(trx, 0)
			}).where("collection_id", "=", input.collectionId).where("collection_slug", "=", input.collectionSlug).where("state", "=", "leased").where("phase", "=", "registry").where("lease_token", "=", input.leaseToken).where(liveLease(trx)).executeTakeFirst();
			return Number(checkpoint.numUpdatedRows ?? 0) === 1;
		});
	}
};
async function deleteActivatedMediaUsageCollection(db, input, options = {}) {
	const frontPhaseLimit = options.frontPhaseLimit ?? 3;
	if (!Number.isSafeInteger(frontPhaseLimit) || frontPhaseLimit < 1 || frontPhaseLimit > 3) throw new Error("Collection deletion front-phase limit must be from 1 to 3");
	validateIdentifier(input.collectionSlug, "collection slug");
	const repository = new MediaUsageCollectionDeletionRepository(db);
	let deletion = await repository.findBySlug(input.collectionSlug);
	if (deletion && input.collectionId && deletion.collectionId !== input.collectionId) throw new Error("Collection deletion tombstone identity conflict");
	if (!deletion) {
		let activation;
		try {
			activation = await db.selectFrom("_emdash_media_usage_activation").select("state").where("task_key", "=", ACTIVATION_KEY).executeTakeFirst();
		} catch (error) {
			if (!isMissingTableError(error)) throw error;
		}
		if (!activation || activation.state === "expanded") return "inactive";
		if (activation.state !== "active") throw new Error("Media usage activation must be active before collection deletion");
		if (!input.collectionId) return "not_found";
		await assertActivatedCollectionDeletionReady(db, {
			collectionId: input.collectionId,
			collectionSlug: input.collectionSlug
		});
		deletion = await repository.createTombstone({
			collectionId: input.collectionId,
			collectionSlug: input.collectionSlug,
			forceDelete: input.forceDelete
		});
	}
	if (deletion.phase !== "fence" && deletion.phase !== "registry" && deletion.phase !== "table") return "deleted";
	const claim = options.claimed ?? await repository.claim({
		collectionId: deletion.collectionId,
		phase: deletion.phase,
		leaseDurationSeconds: 300
	});
	if (!claim) return "in_progress";
	if (claim.collectionId !== deletion.collectionId || claim.phase !== deletion.phase) throw new Error("Collection deletion claim identity conflict");
	let phase = claim.phase;
	let processedFrontPhases = 0;
	const lease = {
		collectionId: claim.collectionId,
		leaseToken: claim.leaseToken
	};
	if (phase === "fence") {
		const captureState = await findCollectionCaptureState(db, claim);
		if (captureState !== "active" && captureState !== "deleting") throw new Error("Activated collection deletion requires a fenced capture lifecycle");
		if (!await verifyMediaUsageCaptureTriggers(db, claim)) throw new Error("Activated collection deletion requires the exact capture trigger set");
		if (captureState === "active") {
			const result = await executeCollectionDeletionGuard(db, {
				action: "fence",
				collectionId: claim.collectionId,
				collectionSlug: claim.collectionSlug,
				leaseToken: claim.leaseToken,
				forceDelete: claim.forceDelete
			});
			if (result.outcome === "has_content") {
				if (!await repository.cancelFence(lease)) throw new Error("Collection deletion lost its fence while preserving content");
				return "has_content";
			}
			if (result.outcome !== "fenced") throw new Error("Collection deletion lost its fence");
		}
		if (!await repository.checkpoint({
			...lease,
			fromPhase: "fence",
			toPhase: "registry"
		})) throw new Error("Collection deletion lost its fence checkpoint");
		phase = "registry";
		processedFrontPhases++;
		if (processedFrontPhases >= frontPhaseLimit) {
			if (!await repository.release(lease)) throw new Error("Collection deletion lost its handoff");
			return "advanced";
		}
	}
	if (phase === "registry") {
		if (!await repository.deleteRegistryAndCheckpoint({
			...lease,
			collectionSlug: claim.collectionSlug
		})) throw new Error("Collection deletion lost its registry checkpoint");
		phase = "table";
		processedFrontPhases++;
		if (processedFrontPhases >= frontPhaseLimit) {
			if (!await repository.release(lease)) throw new Error("Collection deletion lost its handoff");
			return "advanced";
		}
	}
	if (phase === "table") {
		if ((await executeCollectionDeletionGuard(db, {
			action: "drop",
			collectionId: claim.collectionId,
			collectionSlug: claim.collectionSlug,
			leaseToken: claim.leaseToken
		})).outcome !== "dropped") throw new Error("Collection deletion lost its table fence");
		await deleteSharedCollectionRecords(db, claim.collectionSlug);
		if (!await repository.checkpoint({
			...lease,
			fromPhase: "table",
			toPhase: "work"
		})) throw new Error("Collection deletion lost its table checkpoint");
	}
	if (!await repository.release(lease)) throw new Error("Collection deletion lost its cleanup handoff");
	return "deleted";
}
async function isMediaUsageCollectionSlugDeleting(db, collectionSlug) {
	validateIdentifier(collectionSlug, "collection slug");
	try {
		return await db.selectFrom("_emdash_media_usage_collection_deletions").select("collection_id").where("collection_slug", "=", collectionSlug).executeTakeFirst() !== void 0;
	} catch (error) {
		if (isMissingTableError(error)) return false;
		throw error;
	}
}
async function assertActivatedCollectionDeletionReady(db, identity) {
	if (await findCollectionCaptureState(db, identity) !== "active") throw new Error("Activated collection deletion requires an active capture lifecycle");
	if (!await verifyMediaUsageCaptureTriggers(db, identity)) throw new Error("Activated collection deletion requires the exact capture trigger set");
}
async function findCollectionCaptureState(db, identity) {
	return (await db.selectFrom("_emdash_media_usage_index_status").select("capture_state").where("adapter_id", "=", "content-media").where("scope_type", "=", "collection").where("scope_key", "=", identity.collectionSlug).where("collection_id", "=", identity.collectionId).executeTakeFirst())?.capture_state ?? null;
}
async function executeCollectionDeletionGuard(db, input) {
	const executeAdapterGuard = await loadAdapterCollectionDeletionGuard();
	if (executeAdapterGuard) {
		const { default: config } = await import("./config_B5ihrfuq.mjs");
		return executeAdapterGuard(config.database?.config, input);
	}
	return executeLocalCollectionDeletionGuard(db, input);
}
async function loadAdapterCollectionDeletionGuard() {
	try {
		return (await import("./dialect_8OgC1vP-.mjs")).executeCollectionDeletionGuard;
	} catch (error) {
		if (isVirtualDialectUnavailableError(error)) return void 0;
		throw error;
	}
}
function isVirtualDialectUnavailableError(error) {
	if (!(error instanceof Error) || !("code" in error)) return false;
	if (error.code === "ERR_MODULE_NOT_FOUND") return error.message.includes(VIRTUAL_DIALECT_ID);
	return error.code === "ERR_UNSUPPORTED_ESM_URL_SCHEME" && error.message.includes("Received protocol 'virtual:'");
}
async function executeLocalCollectionDeletionGuard(db, input) {
	assertGuardInput(input);
	return db.transaction().execute(async (trx) => {
		if (!await lockLiveTombstone(trx, input)) return { outcome: "stale" };
		if (input.action === "fence") return fenceCollection(trx, input);
		await new FTSManager(trx).dropFtsTable(input.collectionSlug);
		await sql`DROP TABLE IF EXISTS ${sql.ref(`ec_${input.collectionSlug}`)}`.execute(trx);
		return { outcome: "dropped" };
	});
}
async function fenceCollection(trx, input) {
	const tableName = `ec_${input.collectionSlug}`;
	validateIdentifier(tableName, "content table");
	if (isPostgres(trx)) await sql`LOCK TABLE ${sql.ref(tableName)} IN SHARE ROW EXCLUSIVE MODE`.execute(trx);
	if (!input.forceDelete) {
		if ((await sql`
			SELECT 1 AS present FROM ${sql.ref(tableName)}
			WHERE deleted_at IS NULL
			LIMIT 1
		`.execute(trx)).rows.length > 0) return { outcome: "has_content" };
	}
	const result = await trx.updateTable("_emdash_media_usage_index_status as status").set({
		capture_state: "deleting",
		updated_at: timestampOffset(trx, 0)
	}).where("status.adapter_id", "=", "content-media").where("status.scope_type", "=", "collection").where("status.scope_key", "=", input.collectionSlug).where("status.collection_id", "=", input.collectionId).where("status.capture_state", "=", "active").where((eb) => eb.exists(eb.selectFrom("_emdash_collections as collection").select("collection.id").where("collection.id", "=", input.collectionId).where("collection.slug", "=", input.collectionSlug))).executeTakeFirst();
	return Number(result.numUpdatedRows ?? 0) === 1 ? { outcome: "fenced" } : { outcome: "stale" };
}
async function lockLiveTombstone(trx, input) {
	const phase = input.action === "fence" ? "fence" : "table";
	if (isPostgres(trx)) return await trx.selectFrom("_emdash_media_usage_collection_deletions").select("collection_id").where("collection_id", "=", input.collectionId).where("collection_slug", "=", input.collectionSlug).where("state", "=", "leased").where("phase", "=", phase).where("lease_token", "=", input.leaseToken).where(liveLease(trx)).forUpdate().executeTakeFirst() !== void 0;
	const locked = await trx.updateTable("_emdash_media_usage_collection_deletions").set({ updated_at: sql`updated_at` }).where("collection_id", "=", input.collectionId).where("collection_slug", "=", input.collectionSlug).where("state", "=", "leased").where("phase", "=", phase).where("lease_token", "=", input.leaseToken).where(liveLease(trx)).executeTakeFirst();
	return Number(locked.numUpdatedRows ?? 0) === 1;
}
function assertIdentity(input) {
	if (!input.collectionId) throw new Error("Collection deletion requires a collection ID");
	validateIdentifier(input.collectionSlug, "collection slug");
}
function assertGuardInput(input) {
	assertIdentity(input);
	if (!input.leaseToken) throw new Error("Collection deletion requires a lease token");
}
function liveLease(db, column = "lease_expires_at") {
	const leaseExpiresAt = sql.ref(column);
	return isPostgres(db) ? sql`${leaseExpiresAt}::timestamptz > clock_timestamp()` : sql`${leaseExpiresAt} > strftime('%Y-%m-%dT%H:%M:%fZ', 'now')`;
}
function timestampIsDue(db, column) {
	return isPostgres(db) ? sql`${sql.ref(column)} <= to_char(
			statement_timestamp() AT TIME ZONE 'UTC',
			'YYYY-MM-DD"T"HH24:MI:SS.MS"Z"'
		)` : sql`${sql.ref(column)} <= strftime('%Y-%m-%dT%H:%M:%fZ', 'now')`;
}
function timestampOffset(db, offsetSeconds) {
	if (isPostgres(db)) return sql`to_char(
			(clock_timestamp() AT TIME ZONE 'UTC') + (${offsetSeconds} * INTERVAL '1 second'),
			'YYYY-MM-DD"T"HH24:MI:SS.MS"Z"'
		)`;
	return sql`strftime(
		'%Y-%m-%dT%H:%M:%fZ',
		'now',
		${`${offsetSeconds >= 0 ? "+" : ""}${offsetSeconds} seconds`}
	)`;
}
function collectionDeletionCurrentTimestamp(db) {
	return timestampOffset(db, 0);
}
function rowToRecord(row) {
	if (!isState(row.state) || !isPhase(row.phase)) throw new Error("Invalid media usage collection deletion lifecycle");
	return {
		collectionId: row.collection_id,
		collectionSlug: row.collection_slug,
		forceDelete: Boolean(row.force_delete),
		state: row.state,
		phase: row.phase,
		workCursor: row.work_cursor,
		sourceKey: row.source_key,
		occurrenceCursor: row.occurrence_cursor,
		attemptCount: row.attempt_count,
		nextAttemptAt: row.next_attempt_at,
		leaseToken: row.lease_token,
		leaseExpiresAt: row.lease_expires_at,
		lastErrorCode: row.last_error_code,
		createdAt: row.created_at,
		updatedAt: row.updated_at
	};
}
function rowToOperatorItem(row) {
	const deletion = rowToRecord(row);
	return {
		collectionId: deletion.collectionId,
		collectionSlug: deletion.collectionSlug,
		state: deletion.state,
		phase: deletion.phase,
		attemptCount: deletion.attemptCount,
		nextAttemptAt: deletion.nextAttemptAt,
		leaseExpiresAt: deletion.leaseExpiresAt,
		lastErrorCode: deletion.lastErrorCode,
		updatedAt: deletion.updatedAt
	};
}
function isState(value) {
	return value === "pending" || value === "retry" || value === "leased" || value === "failed";
}
function isPhase(value) {
	return value === "fence" || value === "registry" || value === "table" || value === "work" || value === "sources" || value === "status" || value === "finalize";
}
// node_modules/emdash/src/media/usage/schema-invalidation.ts
var CONTENT_MEDIA_USAGE_ADAPTER_ID = "content-media";
var CONTENT_MEDIA_USAGE_COLLECTION_SCOPE = "collection";
async function markContentMediaUsageCollectionStale(db, collectionSlug, lastErrorCode) {
	validateIdentifier(collectionSlug, "collection slug");
	const repo = new MediaUsageRepository(db);
	const identity = {
		adapterId: CONTENT_MEDIA_USAGE_ADAPTER_ID,
		scopeType: CONTENT_MEDIA_USAGE_COLLECTION_SCOPE,
		scopeKey: collectionSlug
	};
	const existing = await repo.findIndexStatus(identity);
	await repo.upsertIndexStatus({
		...identity,
		status: "stale",
		schemaVersion: existing?.schemaVersion ?? 2,
		startedAt: existing?.startedAt ?? null,
		completedAt: existing?.completedAt ?? null,
		cursor: existing?.cursor ?? null,
		indexedSourceCount: existing?.indexedSourceCount ?? 0,
		failedSourceCount: existing?.failedSourceCount ?? 0,
		lastErrorCode
	});
}
async function invalidateContentMediaUsageSchemaChange(db, collectionSlug) {
	validateIdentifier(collectionSlug, "collection slug");
	if (!await tableExists(db, "_emdash_media_usage_activation")) return false;
	if ((await db.selectFrom("_emdash_media_usage_activation").select("state").where("task_key", "=", "incremental_capture").executeTakeFirst())?.state !== "active") return false;
	if (!await new MediaUsageRepository(db).invalidateIndexStatusForSchemaChange(collectionSlug)) throw new Error(`Cannot invalidate media usage coverage for collection ${collectionSlug}`);
	return true;
}
async function markContentMediaUsageCollectionStaleSafely(db, collectionSlug, lastErrorCode) {
	try {
		await markContentMediaUsageCollectionStale(db, collectionSlug, lastErrorCode);
		return true;
	} catch (error) {
		console.error(`[media-usage] Failed to mark ${collectionSlug} stale:`, error);
		return false;
	}
}
// node_modules/emdash/src/media/usage/content-lock.ts
var CONTENT_USAGE_COLLECTION_LOCKS_KEY = Symbol.for("emdash.mediaUsage.collectionLocks.v2");
var CONTENT_USAGE_LOCK_POLL_MS = 5;
var CONTENT_USAGE_LOCK_DEADLINE_MS = 6e4;
var CONTENT_USAGE_LOCK_MAX_WAIT_MS = 75e3;
function withContentUsageCollectionLock(collectionSlug, fn) {
	return withPolledContentUsageLock(getLocks(CONTENT_USAGE_COLLECTION_LOCKS_KEY), collectionSlug, fn);
}
async function withPolledContentUsageLock(locks, key, fn) {
	const waitStartedAt = Date.now();
	for (;;) {
		const held = locks.get(key);
		if (!held || Date.now() - held.startedAt > CONTENT_USAGE_LOCK_DEADLINE_MS) break;
		if (Date.now() - waitStartedAt > CONTENT_USAGE_LOCK_MAX_WAIT_MS) throw new Error("Timed out waiting for media usage lock");
		await new Promise((resolve) => setTimeout(resolve, CONTENT_USAGE_LOCK_POLL_MS));
	}
	const claim = { startedAt: Date.now() };
	locks.set(key, claim);
	try {
		return await fn();
	} finally {
		if (locks.get(key) === claim) locks.delete(key);
	}
}
function getLocks(symbol) {
	const global = globalThis;
	const existing = global[symbol];
	if (existing instanceof Map) return existing;
	const locks = /* @__PURE__ */ new Map();
	global[symbol] = locks;
	return locks;
}
Object.freeze({
	maxOccurrenceMutationUnitsPerClaim: 500,
	maxProjectionMutationBytesPerVariant: 2e6,
	maxProjectionMutationBytesPerClaim: 4e6,
	maxOccurrenceMutationUnitsPerBatch: 5e4,
	maxProjectionMutationBytesPerBatch: 16e6
});
var ZERO_RESULT = {
	success: true,
	refreshedSourceCount: 0,
	deletedSourceCount: 0,
	failedSourceCount: 0
};
async function deleteContentMediaUsageCollection(db, collectionSlug) {
	validateIdentifier(collectionSlug, "collection slug");
	return withContentUsageCollectionLock(collectionSlug, () => deleteContentMediaUsageCollectionUnlocked(db, collectionSlug));
}
async function deleteContentMediaUsageCollectionUnlocked(db, collectionSlug) {
	try {
		const repo = new MediaUsageRepository(db);
		const deletedSourceCount = await repo.deleteCollectionSources(collectionSlug);
		await repo.deleteIndexStatus({
			adapterId: CONTENT_MEDIA_USAGE_ADAPTER_ID,
			scopeType: CONTENT_MEDIA_USAGE_COLLECTION_SCOPE,
			scopeKey: collectionSlug
		});
		return {
			...ZERO_RESULT,
			deletedSourceCount
		};
	} catch (error) {
		console.error(`[media-usage] Failed to delete usage for collection ${collectionSlug}:`, error);
		try {
			await new MediaUsageRepository(db).deleteIndexStatus({
				adapterId: CONTENT_MEDIA_USAGE_ADAPTER_ID,
				scopeType: CONTENT_MEDIA_USAGE_COLLECTION_SCOPE,
				scopeKey: collectionSlug
			});
		} catch (statusError) {
			console.error(`[media-usage] Failed to clear usage status for deleted collection ${collectionSlug}:`, statusError);
		}
		return {
			success: false,
			refreshedSourceCount: 0,
			deletedSourceCount: 0,
			failedSourceCount: 0,
			errorCode: "CONTENT_USAGE_DELETE_ERROR"
		};
	}
}
// node_modules/emdash/src/media/usage/collection-deletion-processor.ts
var MEDIA_USAGE_COLLECTION_DELETION_LIMITS = Object.freeze({
	candidatesPerTick: 4,
	rowsPerBatch: 50,
	leaseDurationSeconds: 300,
	maxAttempts: 5,
	retryBaseSeconds: 30,
	retryMaxSeconds: 900
});
/**
* Advance the given collection's deletion by one step. Returns `idle` when the
* deletion can't be claimed now: another request holds its lease, it is
* waiting out a retry, or it failed.
*/
async function processMediaUsageCollectionDeletion(db, deletion) {
	const repository = new MediaUsageCollectionDeletionRepository(db);
	const claim = await repository.claim({
		collectionId: deletion.collectionId,
		phase: deletion.phase,
		leaseDurationSeconds: MEDIA_USAGE_COLLECTION_DELETION_LIMITS.leaseDurationSeconds
	});
	if (!claim) return "idle";
	return runClaimedDeletion(db, repository, claim);
}
async function runClaimedDeletion(db, repository, claim) {
	try {
		const processed = await processClaimedDeletion(db, claim);
		if (!processed.finalized && !processed.released && !await repository.release(claim)) return "claim_lost";
		return processed.finalized ? "finalized" : "progress";
	} catch (error) {
		const terminal = claim.attemptCount + 1 >= MEDIA_USAGE_COLLECTION_DELETION_LIMITS.maxAttempts;
		if (!await repository.recordFailure({
			collectionId: claim.collectionId,
			leaseToken: claim.leaseToken,
			errorCode: "MEDIA_USAGE_COLLECTION_DELETION_FAILED",
			terminal,
			retryDelaySeconds: retryDelaySeconds(claim.attemptCount)
		})) return "claim_lost";
		console.error("[media-usage:collection-deletion] Processing failed:", error);
		return terminal ? "failed" : "retry";
	}
}
async function processClaimedDeletion(db, claim) {
	if (claim.phase === "fence" || claim.phase === "registry" || claim.phase === "table") {
		await deleteActivatedMediaUsageCollection(db, {
			collectionId: claim.collectionId,
			collectionSlug: claim.collectionSlug,
			forceDelete: claim.forceDelete
		}, {
			frontPhaseLimit: 1,
			claimed: claim
		});
		return {
			finalized: false,
			released: true
		};
	}
	if (claim.phase === "work") await processWorkBatch(db, claim);
	if (claim.phase === "sources") await processSourceBatch(db, claim);
	if (claim.phase === "status") await processStatus(db, claim);
	if (claim.phase === "finalize") {
		await finalizeDeletion(db, claim);
		return {
			finalized: true,
			released: true
		};
	}
	return {
		finalized: false,
		released: false
	};
}
async function processWorkBatch(db, claim) {
	await withTransaction(db, async (trx) => {
		const rows = await trx.selectFrom("_emdash_media_usage_work").select("content_id").where("collection_id", "=", claim.collectionId).$if(claim.workCursor !== null, (query) => query.where("content_id", ">", claim.workCursor)).orderBy("content_id", "asc").limit(MEDIA_USAGE_COLLECTION_DELETION_LIMITS.rowsPerBatch + 1).execute();
		const batch = rows.slice(0, MEDIA_USAGE_COLLECTION_DELETION_LIMITS.rowsPerBatch);
		if (batch.length > 0) await trx.deleteFrom("_emdash_media_usage_work").where("collection_id", "=", claim.collectionId).where("content_id", "in", batch.map((row) => row.content_id)).where(liveLeaseGuard(trx, claim)).execute();
		await updateDeletion(trx, claim, {
			phase: rows.length > MEDIA_USAGE_COLLECTION_DELETION_LIMITS.rowsPerBatch ? "work" : "sources",
			work_cursor: rows.length > MEDIA_USAGE_COLLECTION_DELETION_LIMITS.rowsPerBatch ? batch.at(-1).content_id : null
		});
	});
	return false;
}
async function processSourceBatch(db, claim) {
	await withTransaction(db, async (trx) => {
		let sourceKey = claim.sourceKey;
		if (!sourceKey) {
			const source = await trx.selectFrom("_emdash_media_usage_sources").select("source_key").where("source_type", "=", "content").where("collection_id", "=", claim.collectionId).orderBy("source_key", "asc").limit(1).executeTakeFirst();
			if (!source) {
				await updateDeletion(trx, claim, {
					phase: "status",
					source_key: null,
					occurrence_cursor: null
				});
				return;
			}
			sourceKey = source.source_key;
			await updateDeletion(trx, claim, {
				source_key: sourceKey,
				occurrence_cursor: null
			});
		}
		const occurrences = await trx.selectFrom("_emdash_media_usage").select("id").where("source_key", "=", sourceKey).$if(claim.occurrenceCursor !== null, (query) => query.where("id", ">", claim.occurrenceCursor)).orderBy("id", "asc").limit(MEDIA_USAGE_COLLECTION_DELETION_LIMITS.rowsPerBatch + 1).execute();
		const batch = occurrences.slice(0, MEDIA_USAGE_COLLECTION_DELETION_LIMITS.rowsPerBatch);
		if (batch.length > 0) await trx.deleteFrom("_emdash_media_usage").where("source_key", "=", sourceKey).where("id", "in", batch.map((row) => row.id)).where(liveLeaseGuard(trx, claim)).execute();
		if (occurrences.length > MEDIA_USAGE_COLLECTION_DELETION_LIMITS.rowsPerBatch) {
			await updateDeletion(trx, claim, {
				source_key: sourceKey,
				occurrence_cursor: batch.at(-1).id
			});
			return;
		}
		await trx.deleteFrom("_emdash_media_usage_sources").where("source_key", "=", sourceKey).where("source_type", "=", "content").where("collection_id", "=", claim.collectionId).where(liveLeaseGuard(trx, claim)).execute();
		await updateDeletion(trx, claim, {
			source_key: null,
			occurrence_cursor: null
		});
	});
	return false;
}
async function processStatus(db, claim) {
	await withTransaction(db, async (trx) => {
		if (await exactCleanupRowsRemain(trx, claim, false)) throw new Error("Collection deletion cleanup is incomplete");
		await trx.deleteFrom("_emdash_media_usage_reconciliations").where("collection_id", "=", claim.collectionId).where("collection_slug", "=", claim.collectionSlug).where(liveLeaseGuard(trx, claim)).execute();
		await trx.deleteFrom("_emdash_media_usage_index_status").where("adapter_id", "=", "content-media").where("scope_type", "=", "collection").where("scope_key", "=", claim.collectionSlug).where("collection_id", "=", claim.collectionId).where(liveLeaseGuard(trx, claim)).execute();
		await updateDeletion(trx, claim, { phase: "finalize" });
	});
	return false;
}
async function finalizeDeletion(db, claim) {
	if (await tableExists(db, `ec_${claim.collectionSlug}`)) throw new Error("Collection table still exists during deletion finalization");
	if (await exactCleanupRowsRemain(db, claim)) throw new Error("Collection deletion is incomplete");
	if (await db.selectFrom("_emdash_collections").select("id").where("id", "=", claim.collectionId).where("slug", "=", claim.collectionSlug).executeTakeFirst()) throw new Error("Collection registry identity still exists");
	const result = await db.deleteFrom("_emdash_media_usage_collection_deletions").where("collection_id", "=", claim.collectionId).where("collection_slug", "=", claim.collectionSlug).where("state", "=", "leased").where("phase", "=", "finalize").where("lease_token", "=", claim.leaseToken).where(liveLeaseGuard(db, claim)).executeTakeFirst();
	if (Number(result.numDeletedRows ?? 0) !== 1) throw new Error("Collection deletion lost finalization");
	return true;
}
async function exactCleanupRowsRemain(db, claim, includeStatus = true) {
	const row = (await sql`
		SELECT
			EXISTS (
				SELECT 1 FROM _emdash_media_usage_work
				WHERE collection_id = ${claim.collectionId}
			) AS work_present,
			EXISTS (
				SELECT 1 FROM _emdash_media_usage_sources
				WHERE source_type = 'content' AND collection_id = ${claim.collectionId}
			) AS source_present,
			EXISTS (
				SELECT 1 FROM _emdash_media_usage_index_status
				WHERE adapter_id = 'content-media'
					AND scope_type = 'collection'
					AND scope_key = ${claim.collectionSlug}
					AND collection_id = ${claim.collectionId}
			) AS status_present
	`.execute(db)).rows[0];
	return Boolean(row?.work_present) || Boolean(row?.source_present) || includeStatus && Boolean(row?.status_present);
}
async function updateDeletion(db, claim, values) {
	const result = await db.updateTable("_emdash_media_usage_collection_deletions").set({
		...values,
		attempt_count: 0,
		last_error_code: null,
		updated_at: collectionDeletionCurrentTimestamp(db)
	}).where("collection_id", "=", claim.collectionId).where("state", "=", "leased").where("lease_token", "=", claim.leaseToken).where(liveLeaseGuard(db, claim)).executeTakeFirst();
	if (Number(result.numUpdatedRows ?? 0) !== 1) throw new Error("Collection deletion lease was lost");
}
function liveLeaseGuard(db, claim) {
	return isPostgres(db) ? sql`EXISTS (
			SELECT 1 FROM _emdash_media_usage_collection_deletions AS deletion
			WHERE deletion.collection_id = ${claim.collectionId}
				AND deletion.state = 'leased'
				AND deletion.lease_token = ${claim.leaseToken}
				AND deletion.lease_expires_at::timestamptz > clock_timestamp()
		)` : sql`EXISTS (
			SELECT 1 FROM _emdash_media_usage_collection_deletions AS deletion
			WHERE deletion.collection_id = ${claim.collectionId}
				AND deletion.state = 'leased'
				AND deletion.lease_token = ${claim.leaseToken}
				AND deletion.lease_expires_at > strftime('%Y-%m-%dT%H:%M:%fZ', 'now')
		)`;
}
function retryDelaySeconds(attemptCount) {
	return Math.min(MEDIA_USAGE_COLLECTION_DELETION_LIMITS.retryMaxSeconds, MEDIA_USAGE_COLLECTION_DELETION_LIMITS.retryBaseSeconds * 2 ** attemptCount);
}
// node_modules/emdash/src/media/usage/maintenance-engine.ts
var MEDIA_USAGE_MAINTENANCE_LIMITS = Object.freeze({
	eventQueryCeiling: 900,
	maxStepQueries: 150
});
/**
* Finish the pending deletion of a collection slug within this request, so the
* slug can be registered again. A call stops after about one maintenance step's
* queries, so a create request never waits on a large cleanup.
*
* - `pending`: it can't finish now, because another request holds its lease,
*   it is waiting out a retry, or this call's query window ran out. Progress
*   is checkpointed, so a later call continues where this one stopped.
* - `failed`: it ran out of attempts and stays until an operator retries it
*   by the deleted collection's ID.
*/
async function finishMediaUsageCollectionDeletion(db, collectionSlug) {
	const repository = new MediaUsageCollectionDeletionRepository(db);
	const metrics = getRequestContext()?.metrics;
	const firstQuery = metrics?.dbCount ?? 0;
	for (;;) {
		const deletion = await repository.findBySlug(collectionSlug);
		if (!deletion) return { state: "finished" };
		if (deletion.state === "failed") return {
			state: "failed",
			collectionId: deletion.collectionId
		};
		if (metrics && (metrics.dbCount - firstQuery >= MEDIA_USAGE_MAINTENANCE_LIMITS.maxStepQueries || !canStartMediaUsageMaintenanceStep(metrics))) return { state: "pending" };
		const outcome = await processMediaUsageCollectionDeletion(db, deletion);
		if (outcome === "failed") return {
			state: "failed",
			collectionId: deletion.collectionId
		};
		if (outcome !== "progress" && outcome !== "finalized") return { state: "pending" };
	}
}
function canStartMediaUsageMaintenanceStep(metrics) {
	return metrics.dbCount + MEDIA_USAGE_MAINTENANCE_LIMITS.maxStepQueries <= MEDIA_USAGE_MAINTENANCE_LIMITS.eventQueryCeiling;
}
// node_modules/emdash/src/transfer/format/columns.ts
function f(property, codec = "text") {
	return {
		class: "field",
		property,
		codec
	};
}
function principal(property) {
	return {
		class: "principal",
		property,
		codec: "text"
	};
}
var EXCLUDED = { class: "excluded" };
var DERIVED = { class: "derived" };
var PORTABLE_TABLE_LIST = [
	{
		table: "_emdash_block_types",
		kind: "block_type",
		columns: {
			id: f("id"),
			slug: f("slug"),
			label: f("label"),
			description: f("description"),
			icon: f("icon"),
			category: f("category"),
			current_version: f("currentVersion", "integer"),
			source: f("source"),
			created_at: f("createdAt"),
			updated_at: f("updatedAt")
		}
	},
	{
		table: "_emdash_block_type_versions",
		kind: "block_type_version",
		columns: {
			id: f("id"),
			block_type_id: f("blockTypeId"),
			version: f("version", "integer"),
			fields: f("fields", "json"),
			fingerprint: DERIVED,
			created_at: f("createdAt"),
			updated_at: f("updatedAt")
		}
	},
	{
		table: "_emdash_collections",
		kind: "collection",
		columns: {
			id: f("id"),
			slug: f("slug"),
			label: f("label"),
			label_singular: f("labelSingular"),
			description: f("description"),
			icon: f("icon"),
			supports: f("supports", "json"),
			source: f("source"),
			created_at: f("createdAt"),
			updated_at: f("updatedAt"),
			search_config: f("searchConfig", "json"),
			has_seo: f("hasSeo", "boolean"),
			url_pattern: f("urlPattern"),
			comments_enabled: f("commentsEnabled", "boolean"),
			comments_moderation: f("commentsModeration"),
			comments_closed_after_days: f("commentsClosedAfterDays", "integer"),
			comments_auto_approve_users: f("commentsAutoApproveUsers", "boolean"),
			hidden: f("hidden", "boolean"),
			sort_order: f("sortOrder", "integer"),
			admin_config: f("adminConfig", "json"),
			title_field: f("titleField"),
			date_field: f("dateField"),
			routable: f("routable", "boolean"),
			edit_locking: f("editLocking", "boolean"),
			nav_group: f("navGroup")
		}
	},
	{
		table: "_emdash_fields",
		kind: "field",
		columns: {
			id: f("id"),
			collection_id: f("collectionId"),
			slug: f("slug"),
			label: f("label"),
			type: f("type"),
			column_type: f("columnType"),
			required: f("required", "boolean"),
			unique: f("unique", "boolean"),
			default_value: f("defaultValue", "json"),
			validation: f("validation", "json"),
			widget: f("widget"),
			options: f("options", "json"),
			sort_order: f("sortOrder", "integer"),
			created_at: f("createdAt"),
			searchable: f("searchable", "boolean"),
			translatable: f("translatable", "boolean"),
			indexed: f("indexed", "boolean")
		}
	},
	{
		table: "_emdash_taxonomy_defs",
		kind: "taxonomy_def",
		columns: {
			id: f("id"),
			name: f("name"),
			label: f("label"),
			label_singular: f("labelSingular"),
			hierarchical: f("hierarchical", "boolean"),
			collections: f("collections", "json"),
			created_at: f("createdAt"),
			locale: f("locale"),
			translation_group: f("translationGroup")
		}
	},
	{
		table: "_emdash_relations",
		kind: "relation",
		columns: {
			id: f("id"),
			slug: f("slug"),
			parent_collection: f("parentCollection"),
			child_collection: f("childCollection"),
			parent_label: f("parentLabel"),
			child_label: f("childLabel"),
			parent_label_singular: f("parentLabelSingular"),
			child_label_singular: f("childLabelSingular"),
			max_children_per_parent: f("maxChildrenPerParent", "integer"),
			max_parents_per_child: f("maxParentsPerChild", "integer"),
			created_at: f("createdAt"),
			updated_at: f("updatedAt")
		}
	},
	{
		table: "_emdash_byline_fields",
		kind: "byline_field",
		columns: {
			id: f("id"),
			slug: f("slug"),
			label: f("label"),
			type: f("type"),
			required: f("required", "boolean"),
			translatable: f("translatable", "boolean"),
			validation: f("validation", "json"),
			sort_order: f("sortOrder", "integer"),
			created_at: f("createdAt"),
			updated_at: f("updatedAt")
		}
	},
	{
		table: "media_folders",
		kind: "media_folder",
		columns: {
			id: f("id"),
			name: f("name"),
			name_key: f("nameKey")
		}
	},
	{
		table: "media",
		kind: "media",
		columns: {
			id: f("id"),
			filename: f("filename"),
			mime_type: f("mimeType"),
			size: f("size", "integer"),
			width: f("width", "integer"),
			height: f("height", "integer"),
			focal_x: f("focalX", "real"),
			focal_y: f("focalY", "real"),
			alt: f("alt"),
			caption: f("caption"),
			storage_key: { class: "targetLocal" },
			content_hash: DERIVED,
			status: DERIVED,
			blurhash: f("blurhash"),
			dominant_color: f("dominantColor"),
			created_at: f("createdAt"),
			author_id: principal("authorPrincipal"),
			folder_id: f("folderId")
		}
	},
	{
		table: "taxonomies",
		kind: "term",
		columns: {
			id: f("id"),
			name: f("name"),
			slug: f("slug"),
			label: f("label"),
			parent_id: f("parentId"),
			data: f("data", "json"),
			locale: f("locale"),
			translation_group: f("translationGroup"),
			sort_order: f("sortOrder", "integer")
		}
	},
	{
		table: "_emdash_bylines",
		kind: "byline",
		columns: {
			id: f("id"),
			slug: f("slug"),
			display_name: f("displayName"),
			bio: f("bio"),
			avatar_media_id: f("avatarMediaId"),
			website_url: f("websiteUrl"),
			user_id: principal("userPrincipal"),
			is_guest: f("isGuest", "boolean"),
			created_at: f("createdAt"),
			updated_at: f("updatedAt"),
			locale: f("locale"),
			translation_group: f("translationGroup")
		}
	},
	{
		table: "_emdash_byline_field_values",
		kind: "byline_field_value",
		columns: {
			byline_id: f("bylineId"),
			field_id: f("fieldId"),
			value: f("value", "json"),
			created_at: f("createdAt"),
			updated_at: f("updatedAt")
		}
	},
	{
		table: "_emdash_byline_field_group_values",
		kind: "byline_field_group_value",
		columns: {
			translation_group: f("bylineGroup"),
			field_id: f("fieldId"),
			value: f("value", "json"),
			created_at: f("createdAt"),
			updated_at: f("updatedAt")
		}
	},
	{
		table: "revisions",
		kind: "revision",
		columns: {
			id: f("id"),
			collection: f("collection"),
			entry_id: f("entryId"),
			data: f("data", "json"),
			author_id: principal("authorPrincipal"),
			created_at: f("createdAt"),
			kind: EXCLUDED,
			edited_by: EXCLUDED
		}
	},
	{
		table: "content_taxonomies",
		kind: "content_term",
		columns: {
			collection: f("collection"),
			entry_id: f("entryGroup"),
			taxonomy_id: f("termGroup"),
			status: EXCLUDED,
			scheduled_at: EXCLUDED,
			deleted_at: EXCLUDED,
			locale: EXCLUDED,
			published_at: EXCLUDED,
			created_at: EXCLUDED
		}
	},
	{
		table: "_emdash_content_bylines",
		kind: "content_byline",
		columns: {
			id: f("id"),
			collection_slug: f("collection"),
			content_id: f("entryId"),
			byline_id: f("bylineGroup"),
			sort_order: f("sortOrder", "integer"),
			role_label: f("roleLabel"),
			created_at: f("createdAt")
		}
	},
	{
		table: "_emdash_content_references",
		kind: "content_reference",
		columns: {
			id: f("id"),
			relation_id: f("relationId"),
			parent_group: f("parentGroup"),
			child_group: f("childGroup"),
			sort_order: f("sortOrder", "integer"),
			created_at: f("createdAt")
		}
	},
	{
		table: "_emdash_seo",
		kind: "seo",
		columns: {
			collection: f("collection"),
			content_id: f("entryId"),
			seo_title: f("seoTitle"),
			seo_description: f("seoDescription"),
			seo_image: {
				class: "mediaRef",
				property: "seoImage",
				codec: "text"
			},
			seo_canonical: f("seoCanonical"),
			seo_no_index: f("seoNoIndex", "boolean"),
			created_at: f("createdAt"),
			updated_at: f("updatedAt")
		}
	},
	{
		table: "_emdash_menus",
		kind: "menu",
		columns: {
			id: f("id"),
			name: f("name"),
			label: f("label"),
			created_at: f("createdAt"),
			updated_at: f("updatedAt"),
			locale: f("locale"),
			translation_group: f("translationGroup")
		}
	},
	{
		table: "_emdash_menu_items",
		kind: "menu_item",
		columns: {
			id: f("id"),
			menu_id: f("menuId"),
			parent_id: f("parentId"),
			sort_order: f("sortOrder", "integer"),
			type: f("type"),
			reference_collection: f("referenceCollection"),
			reference_id: f("referenceGroup"),
			custom_url: f("customUrl"),
			label: f("label"),
			title_attr: f("titleAttr"),
			target: f("target"),
			css_classes: f("cssClasses"),
			created_at: f("createdAt"),
			locale: f("locale"),
			translation_group: f("translationGroup")
		}
	},
	{
		table: "_emdash_widget_areas",
		kind: "widget_area",
		columns: {
			id: f("id"),
			name: f("name"),
			label: f("label"),
			description: f("description"),
			created_at: f("createdAt")
		}
	},
	{
		table: "_emdash_widgets",
		kind: "widget",
		columns: {
			id: f("id"),
			area_id: f("areaId"),
			sort_order: f("sortOrder", "integer"),
			type: f("type"),
			title: f("title"),
			content: f("content", "json"),
			menu_name: f("menuName"),
			component_id: f("componentId"),
			component_props: f("componentProps", "json"),
			created_at: f("createdAt")
		}
	},
	{
		table: "_emdash_sections",
		kind: "section",
		columns: {
			id: f("id"),
			slug: f("slug"),
			title: f("title"),
			description: f("description"),
			keywords: f("keywords", "json"),
			content: f("content", "json"),
			preview_media_id: f("previewMediaId"),
			source: f("source"),
			theme_id: f("themeId"),
			created_at: f("createdAt"),
			updated_at: f("updatedAt")
		}
	},
	{
		table: "_emdash_redirects",
		kind: "redirect",
		columns: {
			id: f("id"),
			source: f("source"),
			destination: f("destination"),
			type: f("type", "integer"),
			is_pattern: f("isPattern", "boolean"),
			enabled: f("enabled", "boolean"),
			hits: EXCLUDED,
			last_hit_at: EXCLUDED,
			group_name: f("groupName"),
			auto: f("auto", "boolean"),
			created_at: f("createdAt"),
			updated_at: f("updatedAt"),
			config_revision: DERIVED,
			source_guard: DERIVED,
			write_generation: DERIVED
		}
	},
	{
		table: "_emdash_comments",
		kind: "comment",
		columns: {
			id: f("id"),
			collection: f("collection"),
			content_id: f("entryId"),
			parent_id: f("parentId"),
			author_name: f("authorName"),
			author_email: f("authorEmail"),
			author_user_id: principal("authorPrincipal"),
			body: f("body"),
			status: f("status"),
			ip_hash: EXCLUDED,
			user_agent: EXCLUDED,
			moderation_metadata: f("moderationMetadata", "json"),
			created_at: f("createdAt"),
			updated_at: f("updatedAt")
		}
	},
	{
		table: "_emdash_comment_reactions",
		kind: "comment_reaction",
		columns: {
			id: f("id"),
			comment_id: f("commentId"),
			reaction: f("reaction"),
			voter_hash: { class: "randomized" },
			created_at: f("createdAt")
		}
	},
	{
		table: "options",
		kind: "setting",
		columns: {
			name: f("id"),
			value: f("value", "json"),
			revision: DERIVED
		}
	}
];
var PORTABLE_TABLES = Object.freeze(PORTABLE_TABLE_LIST);
Object.freeze({
	id: f("id"),
	slug: f("slug"),
	status: f("status"),
	author_id: principal("authorPrincipal"),
	primary_byline_id: f("primaryBylineGroup"),
	created_at: f("createdAt"),
	updated_at: f("updatedAt"),
	published_at: f("publishedAt"),
	scheduled_at: f("scheduledAt"),
	deleted_at: f("deletedAt"),
	version: f("version", "integer"),
	live_revision_id: f("liveRevisionId"),
	draft_revision_id: f("draftRevisionId"),
	locale: f("locale"),
	translation_group: f("translationGroup")
});
Object.freeze({
	users: "auth",
	credentials: "auth",
	auth_tokens: "auth",
	oauth_accounts: "auth",
	allowed_domains: "auth",
	auth_challenges: "auth",
	_emdash_api_tokens: "auth",
	_emdash_oauth_tokens: "auth",
	_emdash_oauth_clients: "auth",
	_emdash_authorization_codes: "auth",
	_emdash_device_codes: "auth",
	_emdash_rate_limits: "runtime",
	_emdash_entry_locks: "runtime",
	_emdash_rooms: "runtime",
	_emdash_room_updates: "runtime",
	_emdash_editorial_threads: "editorial",
	_emdash_editorial_comments: "editorial",
	_emdash_cron_tasks: "runtime",
	_emdash_redirect_write_lock: "runtime",
	_emdash_redirect_state: "derived",
	_emdash_redirect_artifacts: "derived",
	_emdash_redirect_generation_artifacts: "derived",
	_emdash_404_log: "runtime",
	_emdash_revision_prune_queue: "runtime",
	_emdash_media_upload_attempts: "runtime",
	_emdash_media_usage: "derived",
	_emdash_media_usage_sources: "derived",
	_emdash_media_usage_cleanup: "runtime",
	_emdash_media_usage_cleanup_fence: "runtime",
	_emdash_media_usage_generation_writes: "runtime",
	_emdash_media_usage_index_status: "derived",
	_emdash_media_usage_activation: "runtime",
	_emdash_media_usage_work: "runtime",
	_emdash_media_usage_collection_deletions: "runtime",
	_emdash_media_usage_reconciliations: "runtime",
	_emdash_taxonomy_def_groups: "derived",
	audit_logs: "audit",
	_emdash_migrations: "migrations",
	_emdash_migrations_lock: "migrations",
	_plugin_storage: "plugin",
	_plugin_state: "plugin",
	_plugin_indexes: "plugin"
});
Object.freeze([
	"_emdash_fts_",
	"_emdash_transfer_",
	"_plugin_",
	"sqlite_"
]);
var PORTABLE_BY_TABLE = new Map(PORTABLE_TABLES.map((spec) => [spec.table, spec]));
new Map(PORTABLE_TABLES.map((spec) => [spec.kind, spec]));
function getPortableTableSpec(table) {
	return PORTABLE_BY_TABLE.get(table);
}
// node_modules/emdash/src/transfer/format/limits.ts
/**
* Hard limits for site packages and transfer operations.
*
* Package limits are part of the format contract: an exporter must never
* produce a package that exceeds them and a reader must reject one that does
* before doing expensive work. Operation limits bound one `advance` step so it
* fits a Workers request on D1.
*/
var MiB = 1048576;
var TRANSFER_LIMITS = Object.freeze({
	/** Maximum `manifest.json` size in bytes. */
	manifestBytes: 8 * MiB,
	/**
	* Maximum bytes in one NDJSON line, excluding the newline. Kept under D1's
	* 2 MB row/statement ceiling so every record can be written in one row.
	*/
	recordLineBytes: 19e5,
	/** Maximum bytes in one record or index chunk file. */
	chunkBytes: 4 * MiB,
	/** Maximum records (or index entries) in one chunk file. */
	chunkRecords: 1e3,
	/** Maximum records across every kind. */
	totalRecords: 5e6,
	/** Maximum container nesting of any JSON value (root = 1). */
	jsonDepth: 64,
	/** Maximum files (record chunks + media blobs) listed by the index. */
	totalFiles: 1e6,
	/** Maximum index chunk files listed by the manifest. */
	indexChunks: 1e3,
	/** Default per-blob ceiling; the target's `maxUploadSize` overrides it. */
	defaultMaxBlobBytes: 50 * MiB,
	/** Maximum length of a portable id (including synthetic composite ids). */
	idLength: 1024,
	/** Maximum length of short strings: slugs, names, labels, locales, mime types. */
	shortString: 4096,
	/** Operation step: stop starting work once this many queries ran in the request. */
	stepQueryCeiling: 900,
	/** Operation step: queries a unit of work may use; checked before starting it. */
	stepQueries: 150,
	/**
	* Operation step: queries kept back from the ceiling for the writes that
	* end a step once no more units start (a checkpoint and the lease
	* release, or the read and write that record a failed step).
	*/
	stepClosingQueries: 2,
	/** Operation step: media bytes copied per step (a larger single blob gets its own step). */
	stepBytes: 32 * MiB,
	/** D1 bound parameters per statement. */
	d1BindParameters: 100,
	/** Operation lease duration. */
	leaseSeconds: 300,
	/** Uploading / analyzing / planned imports expire after this long. */
	pendingImportTtlSeconds: 86400,
	/** Completed exports expire (and their staging is collected) after this long. */
	exportTtlSeconds: 604800,
	/**
	* MCP approval grant lifetime: a pending grant expires this long after it
	* is requested, and an approved one this long after it is approved.
	*/
	approvalTtlSeconds: 900,
	/** Export attempts before failing with TRANSFER_EXPORT_CONCURRENT_WRITES. */
	exportFenceAttempts: 3,
	/** Maximum mismatches kept in a verification failure detail. */
	verificationMismatches: 50,
	/** Maximum warnings or blockers kept in a plan (the rest are summarized by count). */
	planIssues: 500
});
/**
* Rows per multi-row INSERT so a statement stays within D1's bound-parameter
* limit. Returns 0 when a single row needs more parameters than the limit;
* callers then insert core columns first and set the rest with batched
* UPDATEs.
*/
function rowsPerInsert(columnCount) {
	if (!Number.isInteger(columnCount) || columnCount < 1) throw new RangeError(`Invalid column count ${columnCount}`);
	return Math.floor(TRANSFER_LIMITS.d1BindParameters / columnCount);
}
// node_modules/emdash/src/transfer/format/canonical.ts
/**
* Canonical JSON serialization for site packages.
*
* Rules (normative for formatVersion "1"):
* - object keys are sorted by UTF-16 code unit order ({@link compareUtf16});
* - no insignificant whitespace;
* - strings and numbers are encoded exactly as `JSON.stringify` encodes them;
* - object properties whose value is `undefined` are omitted;
* - `undefined` inside an array, non-finite numbers, and any value that is not
*   a plain object, array, string, finite number, boolean, or `null` are
*   rejected;
* - nesting depth is at most {@link TRANSFER_LIMITS.jsonDepth} containers
*   (the root object or array is depth 1).
*
* The manifest, every NDJSON line, the plan, the receipt, and logical digests
* all use this one implementation.
*/
var CanonicalJsonError = class extends Error {
	path;
	constructor(message, path) {
		super(`${message} at ${path}`);
		this.name = "CanonicalJsonError";
		this.path = path;
	}
};
function compareUtf16(a, b) {
	if (a === b) return 0;
	return a < b ? -1 : 1;
}
function canonicalJson(value, options = {}) {
	const maxDepth = options.maxDepth ?? TRANSFER_LIMITS.jsonDepth;
	const parts = [];
	write(value, parts, 0, maxDepth, "$");
	return parts.join("");
}
function write(value, out, depth, maxDepth, path) {
	if (value === null) {
		out.push("null");
		return;
	}
	switch (typeof value) {
		case "string":
			out.push(JSON.stringify(value));
			return;
		case "number":
			if (!Number.isFinite(value)) throw new CanonicalJsonError("Non-finite number", path);
			out.push(JSON.stringify(value));
			return;
		case "boolean":
			out.push(value ? "true" : "false");
			return;
		case "object": break;
		default: throw new CanonicalJsonError(`Unsupported ${typeof value} value`, path);
	}
	if (depth + 1 > maxDepth) throw new CanonicalJsonError(`Nesting deeper than ${maxDepth}`, path);
	if (Array.isArray(value)) {
		out.push("[");
		for (let index = 0; index < value.length; index++) {
			if (index > 0) out.push(",");
			const item = value[index];
			if (item === void 0) throw new CanonicalJsonError("Undefined array item", `${path}[${index}]`);
			write(item, out, depth + 1, maxDepth, `${path}[${index}]`);
		}
		out.push("]");
		return;
	}
	const prototype = Object.getPrototypeOf(value);
	if (prototype !== Object.prototype && prototype !== null) throw new CanonicalJsonError("Non-plain object", path);
	const present = Object.entries(value).filter(([, item]) => item !== void 0).toSorted(([a], [b]) => compareUtf16(a, b));
	out.push("{");
	present.forEach(([key, item], index) => {
		if (index > 0) out.push(",");
		out.push(JSON.stringify(key), ":");
		write(item, out, depth + 1, maxDepth, `${path}.${key}`);
	});
	out.push("}");
}
// node_modules/emdash/src/transfer/format/digest.ts
/**
* SHA-256 hashing and the digests that identify packages, plans, receipts,
* and verified target state.
*
* Digest rules (formatVersion "1"):
* - `packageDigest = "sha256:" + hex(sha256(utf8(canonicalJson(manifest))))`
* - `planDigest = "sha256:" + hex(sha256(utf8(canonicalJson(plan))))` over the
*   complete {@link SiteImportPlan} including its `decisions`, `packageDigest`
*   and `target.siteId`, so a plan cannot be replayed against another package
*   or target.
* - `receiptDigest` covers the receipt with its `receiptDigest` property
*   removed.
* - A record's hash is the hex SHA-256 of its canonical JSON (the NDJSON line
*   without its newline).
* - A chunk's logical hash is
*   `hex(sha256(utf8(canonicalJson([[id, recordSha256], …]))))` over the
*   records of one package record chunk, in chunk order, each record in its
*   predicted target form (after declared transformations).
* - `logicalDigest = "sha256:" + hex(sha256(utf8(canonicalJson(chunks))))`
*   where `chunks` is `[[kind, seq, chunkLogicalSha256], …]` for every record
*   chunk in package order (kinds in `RECORD_KINDS` order, then `seq`).
*   `principal` chunks are excluded because principals are never written to
*   a target. The two-level shape lets verification run in bounded steps and
*   persist one hash per chunk instead of an in-progress hash state.
*/
var SHA256_HEX_PATTERN = /^[0-9a-f]{64}$/;
function isSha256Hex(value) {
	return typeof value === "string" && SHA256_HEX_PATTERN.test(value);
}
function toSha256Digest(hex) {
	if (!isSha256Hex(hex)) throw new TypeError("Expected a lowercase hex SHA-256");
	return `sha256:${hex}`;
}
function isDigestStreamConstructor(value) {
	return typeof value === "function";
}
function isNodeCreateHash(value) {
	return typeof value === "function";
}
function getDigestStream() {
	const candidate = typeof globalThis.crypto === "object" ? Reflect.get(globalThis.crypto, "DigestStream") : void 0;
	return isDigestStreamConstructor(candidate) ? candidate : void 0;
}
function isNodeRuntime() {
	const processLike = Reflect.get(globalThis, "process");
	if (typeof processLike !== "object" || processLike === null) return false;
	const versions = Reflect.get(processLike, "versions");
	return typeof versions === "object" && versions !== null && typeof Reflect.get(versions, "node") === "string";
}
var nodeCreateHash;
function loadNodeCreateHash() {
	nodeCreateHash ??= (async () => {
		if (!isNodeRuntime()) return null;
		try {
			const nodeCrypto = await import("node:crypto");
			return isNodeCreateHash(nodeCrypto.createHash) ? nodeCrypto.createHash : null;
		} catch {
			return null;
		}
	})();
	return nodeCreateHash;
}
async function preferredBackend() {
	if (getDigestStream()) return "digest-stream";
	if (await loadNodeCreateHash()) return "node";
	return "oslo";
}
var DigestStreamHasher = class {
	backend = "digest-stream";
	#stream;
	#writer;
	#failure;
	constructor(DigestStream) {
		this.#stream = new DigestStream("SHA-256");
		this.#writer = this.#stream.getWriter();
	}
	update(chunk) {
		this.#writer.write(chunk.slice()).catch((error) => {
			this.#failure ??= error;
		});
	}
	async digest() {
		await this.#writer.close();
		if (this.#failure !== void 0) throw this.#failure;
		return encodeHexLowerCase(new Uint8Array(await this.#stream.digest));
	}
};
var NodeHasher = class {
	backend = "node";
	#hash;
	constructor(createHash) {
		this.#hash = createHash("sha256");
	}
	update(chunk) {
		this.#hash.update(chunk);
	}
	async digest() {
		return this.#hash.digest("hex");
	}
};
var OsloHasher = class {
	backend = "oslo";
	#hash = new SHA256();
	update(chunk) {
		this.#hash.update(chunk);
	}
	async digest() {
		return encodeHexLowerCase(this.#hash.digest());
	}
};
async function createSha256(options = {}) {
	switch (options.backend ?? await preferredBackend()) {
		case "digest-stream": {
			const DigestStream = getDigestStream();
			if (!DigestStream) throw new Error("crypto.DigestStream is not available");
			return new DigestStreamHasher(DigestStream);
		}
		case "node": {
			const createHash = await loadNodeCreateHash();
			if (!createHash) throw new Error("node:crypto is not available");
			return new NodeHasher(createHash);
		}
		case "oslo": return new OsloHasher();
	}
}
var encoder = new TextEncoder();
async function sha256Hex(data) {
	const bytes = typeof data === "string" ? encoder.encode(data) : data;
	const hasher = await createSha256();
	hasher.update(bytes);
	return hasher.digest();
}
/** `"sha256:" + hex(sha256(utf8(canonicalJson(value))))`. */
async function canonicalDigest(value) {
	return toSha256Digest(await sha256Hex(canonicalJson(value)));
}
// node_modules/emdash/src/transfer/format/column-codec.ts
var SAFE_INTEGER_TEXT = /^-?\d+$/;
function dialectOf(source) {
	return typeof source === "string" ? source : detectDialect(source);
}
function tryParseJson(text) {
	try {
		return {
			ok: true,
			value: JSON.parse(text)
		};
	} catch {
		return { ok: false };
	}
}
function invalid(codec, reason) {
	return new TransferError("TRANSFER_RECORD_INVALID", "Value cannot be stored in its column", { detail: {
		codec,
		reason
	} });
}
/** Decode one raw column value. Returns `undefined` for SQL `NULL`. */
function decodeColumn(source, codec, raw) {
	if (raw === null || raw === void 0) return void 0;
	const dialect = dialectOf(source);
	switch (codec) {
		case "text": return raw;
		case "boolean":
			if (typeof raw === "number") return raw !== 0;
			if (typeof raw === "bigint") return raw !== 0n;
			if (typeof raw === "string" && SAFE_INTEGER_TEXT.test(raw)) return Number(raw) !== 0;
			if (typeof raw === "boolean") return raw;
			return raw;
		case "integer":
			if (typeof raw === "bigint") return Number.isSafeInteger(Number(raw)) ? Number(raw) : String(raw);
			if (typeof raw === "string" && SAFE_INTEGER_TEXT.test(raw)) {
				const value = Number(raw);
				return Number.isSafeInteger(value) ? value : raw;
			}
			return raw;
		case "real":
			if (typeof raw === "string" && dialect === "postgres") return Number(raw);
			return raw;
		case "json":
			if (typeof raw !== "string") return raw;
			return decodeJsonText(raw);
		case "nativeJson":
			if (dialect === "postgres") return raw;
			if (typeof raw !== "string") return raw;
			return decodeJsonText(raw);
	}
}
function decodeJsonText(text) {
	const parsed = tryParseJson(text);
	if (!parsed.ok) return text;
	return parsed.value === null ? void 0 : parsed.value;
}
/**
* Encode one record value for a column. Returns `null` for an absent value,
* or JSON `null` when `notNull` is set for a JSON column.
*/
function encodeColumn(source, codec, value, options = {}) {
	if (value === void 0 || value === null) return options.notNull && (codec === "json" || codec === "nativeJson") ? "null" : null;
	const dialect = dialectOf(source);
	switch (codec) {
		case "text":
			if (typeof value !== "string") throw invalid(codec, "expected a string");
			return value;
		case "boolean":
			if (typeof value !== "boolean") throw invalid(codec, "expected a boolean");
			return value ? 1 : 0;
		case "integer":
			if (typeof value === "number") {
				if (!Number.isSafeInteger(value)) throw invalid(codec, "expected an integer");
				return value;
			}
			if (typeof value === "string" && dialect === "sqlite") return value;
			throw invalid(codec, "expected an integer");
		case "real":
			if (typeof value === "number") {
				if (!Number.isFinite(value)) throw invalid(codec, "expected a finite number");
				return value;
			}
			if (typeof value === "string" && dialect === "sqlite") return value;
			throw invalid(codec, "expected a number");
		case "json": return encodeJsonText(value);
		case "nativeJson":
			if (dialect === "postgres") return JSON.stringify(value);
			if (typeof value === "number") return value;
			return encodeJsonText(value);
	}
}
function encodeJsonText(value) {
	const text = JSON.stringify(value);
	if (text === void 0) throw invalid("json", "value is not JSON");
	return text;
}
// node_modules/emdash/src/transfer/import/rows.ts
/** Codecs of the columns a record carries (`field`, `principal`, `mediaRef`). */
function recordCodecs(columns) {
	const codecs = {};
	for (const [column, spec] of Object.entries(columns)) if ("property" in spec) codecs[column] = spec.codec;
	return codecs;
}
/**
* The row for `record` over every column the record carries. `record` must
* already be in target form: placeholders resolved and principals mapped.
*/
function encodeRecord(db, columns, record, location) {
	const row = {};
	for (const [column, spec] of Object.entries(columns)) {
		if (!("property" in spec)) continue;
		row[column] = encodeValue(db, spec.codec, Object.hasOwn(record, spec.property) ? record[spec.property] : void 0, {
			...location,
			column
		});
	}
	return row;
}
/** `encodeColumn`, with the record and column named in a failure. */
function encodeValue(db, codec, value, location, options = {}) {
	try {
		return encodeColumn(db, codec, value, options);
	} catch (error) {
		if (!isTransferError(error)) throw error;
		throw new TransferError(error.code, "Record value does not fit its target column", {
			detail: {
				...location,
				...error.detail
			},
			cause: error
		});
	}
}
function comparable(db, codec, raw, options) {
	const value = decodeColumn(db, codec, options.encoded && codec === "nativeJson" && isPostgres(db) && typeof raw === "string" ? JSON.parse(raw) : raw);
	if (value === void 0) return void 0;
	if (options.float4 && codec === "real" && typeof value === "number") return canonicalJson(Math.fround(value));
	return canonicalJson(value);
}
/**
* The first column (in `codecs` order) where the stored row differs from the
* row the importer encoded, or null when they are equal over those columns.
* Postgres returns `json` columns parsed, so an encoded `nativeJson` value is
* parsed before it is compared.
*/
function firstDifference(db, codecs, encoded, stored, options) {
	for (const [column, codec] of Object.entries(codecs)) if (comparable(db, codec, encoded[column], {
		...options,
		encoded: true
	}) !== comparable(db, codec, stored[column], {
		...options,
		encoded: false
	})) return column;
	return null;
}
// node_modules/emdash/src/transfer/import/sql.ts
/**
* Parameter-bounded multi-row statements over tables named at runtime.
*
* Table and column names come from the column registry or from validated
* collection and field slugs; every value is a bound parameter. Each
* statement binds at most `TRANSFER_LIMITS.d1BindParameters` values.
*/
var TABLE_NAME = /^_?[a-z][a-z0-9_]*$/;
function tableRef(table) {
	if (!TABLE_NAME.test(table)) throw new Error(`Invalid table name ${table}`);
	return sql.ref(table);
}
function columnRef(column) {
	validateIdentifier(column, "column");
	return sql.ref(column);
}
/**
* Insert `rows` (all with exactly `columns`) in statements of at most
* `rowsPerInsert(columns.length)` rows. Returns the number of rows the
* statements inserted or updated.
*/
async function insertRows(db, table, columns, rows, conflict = { type: "nothing" }) {
	const perStatement = rowsPerInsert(columns.length);
	if (perStatement === 0) throw new Error(`Too many columns for one insert into ${table}`);
	const columnList = sql.join(columns.map(columnRef));
	const onConflict = conflict.type === "nothing" ? sql`ON CONFLICT DO NOTHING` : sql`ON CONFLICT (${sql.join(conflict.target.map(columnRef))}) DO UPDATE SET ${sql.join(conflict.update.map((column) => sql`${columnRef(column)} = excluded.${columnRef(column)}`))}`;
	let written = 0;
	for (const batch of chunks([...rows], perStatement)) {
		const values = sql.join(batch.map((row) => sql`(${sql.join(columns.map((column) => row[column] ?? null))})`));
		const result = await sql`INSERT INTO ${tableRef(table)} (${columnList}) VALUES ${values} ${onConflict}`.execute(db);
		written += Number(result.numAffectedRows ?? 0n);
	}
	return written;
}
// node_modules/emdash/src/schema/slug.ts
/**
* The collection and field slug rule.
*/
/** Lowercase letter first, then lowercase letters, digits, and underscores. */
var SCHEMA_SLUG_PATTERN = /^[a-z][a-z0-9_]*$/;
// node_modules/emdash/src/schema/registry.ts
var EC_PREFIX_PATTERN = /^ec_/;
var SINGLE_QUOTE_PATTERN = /'/g;
var UNDERSCORE_PATTERN = /_/g;
var WORD_BOUNDARY_PATTERN = /\b\w/g;
var FIELD_ID_PATTERN = /^[0-9A-Z]{26}$/;
/** Valid column types for runtime validation */
var COLUMN_TYPES = /* @__PURE__ */ new Set([
	"TEXT",
	"REAL",
	"INTEGER",
	"JSON"
]);
var COLUMN_TYPE_TO_DATA_TYPE = {
	TEXT: "text",
	REAL: "real",
	INTEGER: "integer",
	JSON: "json"
};
var TEXT_ALIAS_FIELD_TYPES = /* @__PURE__ */ new Set([
	"string",
	"text",
	"slug"
]);
var SYSTEM_DATE_FIELDS = /* @__PURE__ */ new Set([
	"publishedAt",
	"createdAt",
	"updatedAt"
]);
/** Field types usable as a `titleField` — plain text that reads well as a title. */
var TITLE_FIELD_TYPES = /* @__PURE__ */ new Set([
	"string",
	"text",
	"slug"
]);
/** Valid collection source prefixes/values */
var VALID_SOURCES = /* @__PURE__ */ new Set([
	"manual",
	"discovered",
	"seed"
]);
function isCollectionSource(value) {
	return VALID_SOURCES.has(value) || value.startsWith("template:") || value.startsWith("import:");
}
function isFieldType(value) {
	return value in FIELD_TYPE_TO_COLUMN;
}
function isColumnType(value) {
	return COLUMN_TYPES.has(value);
}
var REPEATER_SUB_FIELD_TYPE_SET = new Set(REPEATER_SUB_FIELD_TYPES);
function findUnsupportedRepeaterSubFieldType(validation) {
	if (!validation || typeof validation !== "object") return void 0;
	const subFields = "subFields" in validation ? validation.subFields : void 0;
	if (!Array.isArray(subFields)) return void 0;
	for (const [index, subField] of subFields.entries()) {
		if (!subField || typeof subField !== "object") continue;
		const type = "type" in subField ? subField.type : void 0;
		if (typeof type === "string" && !REPEATER_SUB_FIELD_TYPE_SET.has(type)) return {
			type,
			path: `validation.subFields[${index}].type`
		};
	}
}
var VALID_COLLECTION_SUPPORTS = /* @__PURE__ */ new Set([
	"drafts",
	"revisions",
	"preview",
	"scheduling",
	"no-scheduling",
	"search",
	"seo"
]);
var SEED_FIELD_INSERT_BATCH_SIZE = 6;
/**
* Collection ordering shared by every list read: explicit `sort_order`
* first (ascending), then alphabetically by slug.
*/
var collectionOrder = sql`coalesce(sort_order, ${sql.lit(0x7fffffff)})`;
function assertIndexableField(field, indexed, slug) {
	if (!indexed) return;
	if (!isIndexableFieldType(field.type)) throw new SchemaError(`Field "${slug}" cannot be indexed because type "${field.type}" is not a scalar query type`, "FIELD_NOT_INDEXABLE");
	if (isStoragelessField(field)) throw new SchemaError(`Field "${slug}" cannot be indexed because it stores no column to index`, "FIELD_NOT_INDEXABLE");
}
/** A field record's `validation`, which the package carries as any JSON value. */
function importFieldValidation(value) {
	if (typeof value !== "object" || value === null || Array.isArray(value)) return void 0;
	return value;
}
function isCollectionSupport(value) {
	return typeof value === "string" && VALID_COLLECTION_SUPPORTS.has(value);
}
/**
* Parse a collection's `supports` column (stored as a JSON array of
* CollectionSupport keys). Unknown/invalid entries are filtered out so the
* runtime value matches the declared `CollectionSupport[]` type.
*
* Throws on malformed JSON so corruption surfaces loudly; returns an empty
* array only for explicitly null/empty values or non-array JSON.
*/
function parseSupports(raw) {
	if (!raw) return [];
	const parsed = JSON.parse(raw);
	if (!Array.isArray(parsed)) return [];
	return parsed.filter(isCollectionSupport);
}
function isRecord(value) {
	return typeof value === "object" && value !== null && !Array.isArray(value);
}
function parseCollectionAdmin(raw) {
	if (!raw) return void 0;
	const parsed = JSON.parse(raw);
	if (!isRecord(parsed)) return void 0;
	const listColumns = parsed.listColumns;
	return {
		listColumns: Array.isArray(listColumns) ? listColumns.filter((value) => typeof value === "string") : void 0,
		quickCreate: typeof parsed.quickCreate === "boolean" ? parsed.quickCreate : void 0
	};
}
async function buildSeedCollectionCaptureFingerprint(input, fields) {
	const supports = input.supports ?? ["drafts", "revisions"];
	const hasSeo = input.hasSeo ?? supports.includes("seo") ?? false;
	let maxSortOrder = -1;
	const definitions = fields.map((field) => {
		const sortOrder = field.sortOrder ?? maxSortOrder + 1;
		maxSortOrder = Math.max(maxSortOrder, sortOrder);
		return {
			slug: field.slug,
			label: field.label,
			type: field.type,
			required: field.required ?? false,
			unique: field.unique ?? false,
			defaultValue: field.defaultValue === void 0 ? null : JSON.stringify(field.defaultValue),
			validation: field.validation ? JSON.stringify(field.validation) : null,
			widget: field.widget ?? null,
			options: field.options ? JSON.stringify(field.options) : null,
			sortOrder,
			searchable: field.searchable ?? false,
			translatable: field.translatable ?? true
		};
	});
	const payload = JSON.stringify(canonicalizeFingerprintValue({
		version: 1,
		collection: {
			slug: input.slug,
			label: input.label,
			labelSingular: input.labelSingular ?? null,
			description: input.description ?? null,
			icon: input.icon ?? null,
			admin: input.admin ?? null,
			supports,
			hasSeo,
			hidden: input.hidden ?? false,
			sortOrder: input.sortOrder ?? null,
			...input.group ? { group: input.group } : {},
			commentsEnabled: input.commentsEnabled ?? false,
			...input.editLocking === false ? { editLocking: false } : {},
			urlPattern: input.urlPattern ?? null,
			routable: input.routable ?? true
		},
		fields: definitions
	}));
	const digest = await crypto.subtle.digest("SHA-256", new TextEncoder().encode(payload));
	return `media-usage-seed:v1:sha256:${Array.from(new Uint8Array(digest), (byte) => byte.toString(16).padStart(2, "0")).join("")}`;
}
function canonicalizeFingerprintValue(value) {
	if (value === void 0) return { __emdashUndefined: true };
	if (Array.isArray(value)) return value.map(canonicalizeFingerprintValue);
	if (typeof value !== "object" || value === null) return value;
	const canonical = {};
	for (const [key, entry] of Object.entries(value).toSorted(([a], [b]) => a.localeCompare(b))) canonical[key] = canonicalizeFingerprintValue(entry);
	return canonical;
}
/**
* Media-usage capture fingerprint for an imported collection, so an
* interrupted import resumes only the capture lifecycle it started.
*/
async function importCaptureFingerprint(record, fields) {
	return `media-usage-import:v1:${await canonicalDigest({
		collection: record,
		fields
	})}`;
}
/** Search stays disabled until the import's rebuild stage builds the index. */
function importSearchConfig(config) {
	if (config === void 0) return null;
	if (isRecord(config) && config.enabled === true) return JSON.stringify({
		...config,
		enabled: false
	});
	return JSON.stringify(config);
}
/**
* Error thrown when a schema operation fails
*/
var SchemaError = class extends Error {
	code;
	details;
	constructor(message, code, details) {
		super(message);
		this.code = code;
		this.details = details;
		this.name = "SchemaError";
	}
};
function collectionBeingDeletedError(slug) {
	return new SchemaError(`Collection "${slug}" is being deleted. Try again shortly.`, "COLLECTION_EXISTS");
}
/**
* Schema Registry
*
* Manages collection and field definitions stored in D1.
* Handles runtime DDL operations (CREATE TABLE, ALTER TABLE).
*/
var SchemaRegistry = class {
	db;
	constructor(db) {
		this.db = db;
	}
	/**
	* Notify the dev typegen hook that the schema has changed.
	*/
	notifyTypegen() {
		refreshDevTypes();
	}
	/** A deleted collection's slug stays taken until its media usage cleanup finalizes. */
	async finishPendingDeletion(slug) {
		const deletion = await finishMediaUsageCollectionDeletion(this.db, slug);
		if (deletion.state === "failed") throw new SchemaError(`Deleting the previous collection "${slug}" failed. Retry it by sending {"collectionId":"${deletion.collectionId}"} to POST /_emdash/api/admin/media-usage/collection-deletions/retry, then create the collection again.`, "COLLECTION_EXISTS", { deletedCollectionId: deletion.collectionId });
		if (deletion.state === "pending") throw collectionBeingDeletedError(slug);
	}
	/**
	* List all collections
	*/
	async listCollections() {
		return (await this.db.selectFrom("_emdash_collections").selectAll().orderBy(collectionOrder, "asc").orderBy("slug", "asc").execute()).map(this.mapCollectionRow);
	}
	/**
	* Get a collection by slug
	*/
	async getCollection(slug) {
		const row = await this.db.selectFrom("_emdash_collections").where("slug", "=", slug).selectAll().executeTakeFirst();
		return row ? this.mapCollectionRow(row) : null;
	}
	/**
	* Get a collection with all its fields
	*/
	async getCollectionWithFields(slug) {
		const collection = await this.getCollection(slug);
		if (!collection) return null;
		const fields = await this.listFields(collection.id);
		return {
			...collection,
			fields
		};
	}
	/**
	* List every collection together with its fields in O(1) query shapes
	* — one for collections, then one batched query for the fields of every
	* returned collection — instead of the N+1 pattern of `listCollections`
	* + per-collection `listFields`. The fields query is chunked at
	* `SQL_BATCH_SIZE` to stay under D1's bound-parameter limit, so on
	* sites with more than `SQL_BATCH_SIZE` collections the field fetch
	* becomes `ceil(collectionCount / SQL_BATCH_SIZE)` queries — still
	* a constant factor, not N+1. Typical sites have well under
	* `SQL_BATCH_SIZE` collections, so this is two queries in practice.
	*
	* Used by the manifest build, which previously paid N+1 round-trips on
	* every admin request. Each round-trip costs ~80–150ms against the D1
	* primary on a busy link, so a 10-collection site spent ~1 s rebuilding
	* a manifest that is now built fresh per admin request (no cache).
	*/
	async listCollectionsWithFields() {
		const collectionRows = await this.db.selectFrom("_emdash_collections").selectAll().orderBy(collectionOrder, "asc").orderBy("slug", "asc").execute();
		if (collectionRows.length === 0) return [];
		const fieldsByCollection = /* @__PURE__ */ new Map();
		for (const idChunk of chunks(collectionRows.map((c) => c.id), 50)) {
			const fieldRows = await this.db.selectFrom("_emdash_fields").where("collection_id", "in", idChunk).selectAll().orderBy("collection_id", "asc").orderBy("sort_order", "asc").orderBy("created_at", "asc").execute();
			for (const row of fieldRows) {
				const list = fieldsByCollection.get(row.collection_id) ?? [];
				list.push(this.mapFieldRow(row));
				fieldsByCollection.set(row.collection_id, list);
			}
		}
		return collectionRows.map((c) => ({
			...this.mapCollectionRow(c),
			fields: fieldsByCollection.get(c.id) ?? []
		}));
	}
	/**
	* Validate `titleField`/`dateField` against the collection's fields:
	* `titleField` must be a text-like field; `dateField` must be a `datetime`
	* field or a system timestamp (`publishedAt`, `createdAt`, or `updatedAt`).
	* Only truthy values are checked (undefined = unchanged, null/"" = cleared).
	*/
	async validateTitleDateFields(collectionId, collectionSlug, input, db = this.db) {
		const customDateField = input.dateField && !SYSTEM_DATE_FIELDS.has(input.dateField) ? input.dateField : void 0;
		const slugs = [input.titleField, customDateField].filter((slug) => !!slug);
		if (slugs.length === 0) return;
		const rows = await db.selectFrom("_emdash_fields").where("collection_id", "=", collectionId).where("slug", "in", slugs).select(["slug", "type"]).execute();
		const typeBySlug = new Map(rows.map((row) => [row.slug, row.type]));
		if (input.titleField) {
			const type = typeBySlug.get(input.titleField);
			if (type === void 0) throw new SchemaError(`titleField "${input.titleField}" is not a field on "${collectionSlug}"`, "INVALID_TITLE_FIELD");
			if (!TITLE_FIELD_TYPES.has(type)) throw new SchemaError(`titleField "${input.titleField}" must be a text field (got "${type}")`, "INVALID_TITLE_FIELD");
		}
		if (input.dateField && !SYSTEM_DATE_FIELDS.has(input.dateField)) {
			const type = typeBySlug.get(input.dateField);
			if (type === void 0) throw new SchemaError(`dateField "${input.dateField}" is not a field on "${collectionSlug}"`, "INVALID_DATE_FIELD");
			if (type !== "datetime") throw new SchemaError(`dateField "${input.dateField}" must be a datetime field (got "${type}")`, "INVALID_DATE_FIELD");
		}
	}
	/**
	* Create a new collection
	*/
	async createCollection(input) {
		this.validateSlug(input.slug, "collection");
		this.validateUrlPattern(input.urlPattern);
		if (RESERVED_COLLECTION_SLUGS.includes(input.slug)) throw new SchemaError(`Collection slug "${input.slug}" is reserved`, "RESERVED_SLUG");
		await this.finishPendingDeletion(input.slug);
		const existing = await this.getCollection(input.slug);
		if (await isMediaUsageCollectionSlugDeleting(this.db, input.slug)) throw collectionBeingDeletedError(input.slug);
		if (existing && !await canResumeMediaUsageCollectionCapture(this.db, {
			collectionId: existing.id,
			collectionSlug: existing.slug
		})) throw new SchemaError(`Collection "${input.slug}" already exists`, "COLLECTION_EXISTS");
		const proposedId = existing?.id ?? ulid$1();
		const tableName = this.getTableName(input.slug);
		if (!existing && await tableExists(this.db, tableName) && !await findResumableMediaUsageCollectionCaptureId(this.db, { collectionSlug: input.slug })) throw new SchemaError(`Collection table "${tableName}" exists but is not registered`, "COLLECTION_TABLE_ORPHANED");
		const supports = input.supports ?? ["drafts", "revisions"];
		const hasSeo = input.hasSeo ?? supports.includes("seo") ?? false;
		await withTransaction(this.db, async (trx) => {
			const capture = await prepareMediaUsageCollectionCapture(trx, {
				collectionId: proposedId,
				collectionSlug: input.slug,
				registeredCollectionId: existing?.id
			});
			const values = {
				id: capture.collectionId,
				slug: input.slug,
				label: input.label,
				label_singular: input.labelSingular ?? null,
				description: input.description ?? null,
				icon: input.icon ?? null,
				admin_config: input.admin ? JSON.stringify(input.admin) : null,
				supports: JSON.stringify(supports),
				source: input.source ?? "manual",
				has_seo: hasSeo ? 1 : 0,
				routable: input.routable === false ? 0 : 1,
				hidden: input.hidden ? 1 : 0,
				sort_order: input.sortOrder ?? null,
				nav_group: input.group?.trim() || null,
				comments_enabled: input.commentsEnabled ? 1 : 0,
				edit_locking: input.editLocking === false ? 0 : 1,
				url_pattern: input.urlPattern ?? null
			};
			if (capture.captureRequired) {
				await this.createContentTable(input.slug, trx, [], { ifNotExists: capture.resuming });
				await installPreparedMediaUsageCollectionCapture(trx, {
					collectionId: capture.collectionId,
					collectionSlug: input.slug
				});
				await markMediaUsageCollectionCaptureReady(trx, {
					collectionId: capture.collectionId,
					collectionSlug: input.slug
				});
				if (!capture.registrationExists) await trx.insertInto("_emdash_collections").values(values).execute();
				await finalizeMediaUsageCollectionCapture(trx, {
					collectionId: capture.collectionId,
					collectionSlug: input.slug
				});
				return;
			}
			await trx.insertInto("_emdash_collections").values(values).execute();
			await this.createContentTable(input.slug, trx);
		});
		const collection = await this.getCollection(input.slug);
		if (!collection) throw new SchemaError("Failed to create collection", "CREATE_FAILED");
		resetRegisteredCollectionsCache();
		this.notifyTypegen();
		return collection;
	}
	/**
	* Create a seed-owned collection and all of its fields in bulk.
	*
	* Fresh seeds can define dozens of fields. Creating them through
	* `createField` performs multiple reads, one ALTER TABLE, and one media
	* usage invalidation per field, which can exhaust D1's per-request query
	* budget. This path validates the full schema before mutating it, creates
	* the complete content table in one statement, and inserts field metadata
	* in parameter-safe batches.
	*/
	async createSeedCollection(input, fields) {
		this.validateSlug(input.slug, "collection");
		this.validateUrlPattern(input.urlPattern);
		if (RESERVED_COLLECTION_SLUGS.includes(input.slug)) throw new SchemaError(`Collection slug "${input.slug}" is reserved`, "RESERVED_SLUG");
		const fieldSlugs = /* @__PURE__ */ new Set();
		const normalizedFields = [];
		for (const field of fields) {
			this.validateSlug(field.slug, "field");
			assertIndexableField(field, field.indexed, field.slug);
			if (RESERVED_FIELD_SLUGS.includes(field.slug)) throw new SchemaError(`Field slug "${field.slug}" is reserved`, "RESERVED_SLUG");
			if (fieldSlugs.has(field.slug)) throw new SchemaError(`Field "${field.slug}" already exists in collection "${input.slug}"`, "FIELD_EXISTS");
			fieldSlugs.add(field.slug);
			normalizedFields.push(field.type === "blocks" ? {
				...field,
				validation: await this.normalizeBlocksFieldValidation(input.slug, field, void 0, this.db, false)
			} : { ...field });
		}
		const supports = input.supports ?? ["drafts", "revisions"];
		const hasSeo = input.hasSeo ?? supports.includes("seo") ?? false;
		const creationFingerprint = await buildSeedCollectionCaptureFingerprint(input, normalizedFields);
		await this.finishPendingDeletion(input.slug);
		const existing = await this.getCollection(input.slug);
		if (await isMediaUsageCollectionSlugDeleting(this.db, input.slug)) throw collectionBeingDeletedError(input.slug);
		if (existing && !await canResumeMediaUsageCollectionCapture(this.db, {
			collectionId: existing.id,
			collectionSlug: existing.slug,
			creationFingerprint
		})) throw new SchemaError(`Collection "${input.slug}" already exists`, "COLLECTION_EXISTS");
		const proposedCollectionId = existing?.id ?? ulid$1();
		let maxSortOrder = -1;
		const fieldRows = normalizedFields.map((field) => {
			const sortOrder = field.sortOrder ?? maxSortOrder + 1;
			maxSortOrder = Math.max(maxSortOrder, sortOrder);
			return {
				id: ulid$1(),
				collection_id: proposedCollectionId,
				slug: field.slug,
				label: field.label,
				type: field.type,
				column_type: FIELD_TYPE_TO_COLUMN[field.type],
				required: field.required ? 1 : 0,
				unique: field.unique ? 1 : 0,
				default_value: field.defaultValue !== void 0 ? JSON.stringify(field.defaultValue) : null,
				validation: field.validation ? JSON.stringify(field.validation) : null,
				widget: field.widget ?? null,
				options: field.options ? JSON.stringify(field.options) : null,
				sort_order: sortOrder,
				searchable: field.searchable ? 1 : 0,
				indexed: field.indexed ? 1 : 0,
				translatable: field.translatable === false ? 0 : 1
			};
		});
		let schemaMutated = false;
		try {
			await withTransaction(this.db, async (trx) => {
				const capture = await prepareMediaUsageCollectionCapture(trx, {
					collectionId: proposedCollectionId,
					collectionSlug: input.slug,
					creationFingerprint,
					registeredCollectionId: existing?.id
				});
				const collectionValues = {
					id: capture.collectionId,
					slug: input.slug,
					label: input.label,
					label_singular: input.labelSingular ?? null,
					description: input.description ?? null,
					icon: input.icon ?? null,
					admin_config: input.admin ? JSON.stringify(input.admin) : null,
					supports: JSON.stringify(supports),
					source: "seed",
					has_seo: hasSeo ? 1 : 0,
					routable: input.routable === false ? 0 : 1,
					hidden: input.hidden ? 1 : 0,
					sort_order: input.sortOrder ?? null,
					nav_group: input.group?.trim() || null,
					comments_enabled: input.commentsEnabled ? 1 : 0,
					edit_locking: input.editLocking === false ? 0 : 1,
					url_pattern: input.urlPattern ?? null
				};
				const rows = fieldRows.map((row) => ({
					...row,
					collection_id: capture.collectionId
				}));
				if (capture.captureRequired) {
					await this.createContentTable(input.slug, trx, normalizedFields, { ifNotExists: capture.resuming });
					await installPreparedMediaUsageCollectionCapture(trx, {
						collectionId: capture.collectionId,
						collectionSlug: input.slug
					});
					await markMediaUsageCollectionCaptureReady(trx, {
						collectionId: capture.collectionId,
						collectionSlug: input.slug
					});
					if (!capture.registrationExists) {
						await trx.insertInto("_emdash_collections").values(collectionValues).execute();
						schemaMutated = true;
					}
				} else {
					await trx.insertInto("_emdash_collections").values(collectionValues).execute();
					schemaMutated = true;
					await this.createContentTable(input.slug, trx, normalizedFields);
				}
				for (const fieldBatch of chunks(rows, SEED_FIELD_INSERT_BATCH_SIZE)) {
					let insert = trx.insertInto("_emdash_fields").values(fieldBatch);
					if (capture.resuming) insert = insert.onConflict((conflict) => conflict.columns(["collection_id", "slug"]).doNothing());
					await insert.execute();
				}
				let indexedRows = rows;
				if (capture.resuming) indexedRows = await this.assertSeedFieldDefinitions(capture.collectionId, normalizedFields, trx);
				for (const field of indexedRows) if (field.indexed === 1) await this.createFieldIndex(input.slug, field.id, field.slug, trx);
				if (capture.captureRequired) await finalizeMediaUsageCollectionCapture(trx, {
					collectionId: capture.collectionId,
					collectionSlug: input.slug
				});
			});
			await markContentMediaUsageCollectionStaleSafely(this.db, input.slug, "CONTENT_USAGE_STALE");
		} catch (error) {
			if (schemaMutated) await markContentMediaUsageCollectionStaleSafely(this.db, input.slug, "CONTENT_USAGE_STALE");
			throw error;
		} finally {
			if (schemaMutated) resetRegisteredCollectionsCache();
		}
		this.notifyTypegen();
	}
	/**
	* Write a site-package collection and its fields with their exact ids and
	* every column (see `CollectionImporter` in `transfer/schema-importer.ts`).
	*
	* Every statement is idempotent and none runs in a transaction, so a call
	* interrupted after any statement (D1 has no transactions) can be repeated
	* until it completes. Rows are inserted with `ON CONFLICT DO NOTHING` and
	* then read back; a stored row that differs from the record throws
	* `IMPORT_MISMATCH`.
	*/
	async importCollection(record, fieldRecords, _options) {
		this.validateSlug(record.slug, "collection");
		if (RESERVED_COLLECTION_SLUGS.includes(record.slug)) throw new SchemaError(`Collection slug "${record.slug}" is reserved`, "RESERVED_SLUG");
		const fields = this.importFieldInputs(record, fieldRecords);
		const conflicting = await this.db.selectFrom("_emdash_collections").select(["id", "slug"]).where((eb) => eb.or([eb("id", "=", record.id), eb("slug", "=", record.slug)])).execute();
		if (conflicting.some((row) => row.id !== record.id || row.slug !== record.slug)) throw new SchemaError(`Collection "${record.slug}" already exists`, "COLLECTION_EXISTS");
		const registered = conflicting.length > 0;
		if (await isMediaUsageCollectionSlugDeleting(this.db, record.slug)) throw new SchemaError(`Collection "${record.slug}" is being deleted`, "COLLECTION_EXISTS");
		const identity = {
			collectionId: record.id,
			collectionSlug: record.slug
		};
		const lifecycle = await this.db.selectFrom("_emdash_media_usage_index_status").select(["collection_id", "capture_state"]).where("adapter_id", "=", "content-media").where("scope_type", "=", "collection").where("scope_key", "=", record.slug).executeTakeFirst();
		const captureFinalized = lifecycle?.collection_id === record.id && lifecycle.capture_state === "active";
		let captureRequired = captureFinalized;
		if (!captureFinalized) captureRequired = (await prepareMediaUsageCollectionCapture(this.db, {
			...identity,
			creationFingerprint: await importCaptureFingerprint(record, fieldRecords),
			registeredCollectionId: registered ? record.id : void 0
		})).captureRequired;
		await this.createContentTable(record.slug, this.db, fields, { ifNotExists: true });
		if (captureRequired && !captureFinalized) {
			await installPreparedMediaUsageCollectionCapture(this.db, identity);
			await markMediaUsageCollectionCaptureReady(this.db, identity);
		}
		const collectionSpec = getPortableTableSpec("_emdash_collections");
		const fieldSpec = getPortableTableSpec("_emdash_fields");
		if (!collectionSpec || !fieldSpec) throw new SchemaError("Missing transfer column registry", "IMPORT_MISMATCH");
		const collectionRow = {
			...encodeRecord(this.db, collectionSpec.columns, record, {
				kind: "collection",
				id: record.id
			}),
			search_config: importSearchConfig(record.searchConfig)
		};
		const insertedCollection = {
			...collectionRow,
			title_field: null,
			date_field: null
		};
		const collectionCreated = await insertRows(this.db, "_emdash_collections", Object.keys(insertedCollection), [insertedCollection]) > 0;
		const fieldRows = fieldRecords.map((field) => encodeRecord(this.db, fieldSpec.columns, field, {
			kind: "field",
			id: field.id
		}));
		const fieldsCreated = await insertRows(this.db, "_emdash_fields", Object.keys(recordCodecs(fieldSpec.columns)), fieldRows);
		const float4 = isPostgres(this.db);
		const storedFields = await this.db.selectFrom("_emdash_fields").selectAll().where("collection_id", "=", record.id).execute();
		const fieldCodecs = recordCodecs(fieldSpec.columns);
		const storedById = new Map(storedFields.map((row) => [row.id, row]));
		if (storedFields.length !== fieldRows.length) throw new SchemaError(`Imported fields of "${record.slug}" do not match`, "IMPORT_MISMATCH");
		fieldRecords.forEach((field, index) => {
			const row = fieldRows[index];
			const stored = storedById.get(field.id);
			if (!row || !stored || firstDifference(this.db, fieldCodecs, row, stored, { float4 }) !== null) throw new SchemaError(`Imported field "${field.slug}" does not match`, "IMPORT_MISMATCH", { fieldId: field.id });
		});
		for (const field of fieldRecords) if (field.indexed) await this.createFieldIndex(record.slug, field.id, field.slug);
		if (captureRequired && !captureFinalized) await finalizeMediaUsageCollectionCapture(this.db, identity);
		await this.db.updateTable("_emdash_collections").set({
			title_field: record.titleField ?? null,
			date_field: record.dateField ?? null
		}).where("id", "=", record.id).execute();
		const storedCollection = await this.db.selectFrom("_emdash_collections").selectAll().where("id", "=", record.id).executeTakeFirst();
		const expectedCollection = {
			...collectionRow,
			title_field: record.titleField ?? null,
			date_field: record.dateField ?? null
		};
		if (!storedCollection || firstDifference(this.db, recordCodecs(collectionSpec.columns), expectedCollection, storedCollection, { float4 }) !== null) throw new SchemaError(`Imported collection "${record.slug}" does not match`, "IMPORT_MISMATCH");
		resetRegisteredCollectionsCache();
		this.notifyTypegen();
		return {
			collectionCreated,
			fieldsCreated
		};
	}
	importFieldInputs(record, fieldRecords) {
		const slugs = /* @__PURE__ */ new Set();
		return fieldRecords.map((field) => {
			if (field.collectionId !== record.id) throw new SchemaError(`Field "${field.slug}" does not belong to "${record.slug}"`, "IMPORT_MISMATCH");
			this.validateSlug(field.slug, "field");
			if (RESERVED_FIELD_SLUGS.includes(field.slug)) throw new SchemaError(`Field slug "${field.slug}" is reserved`, "RESERVED_SLUG");
			if (slugs.has(field.slug)) throw new SchemaError(`Field "${field.slug}" already exists in collection "${record.slug}"`, "FIELD_EXISTS");
			slugs.add(field.slug);
			if (!isFieldType(field.type) || FIELD_TYPE_TO_COLUMN[field.type] !== field.columnType) throw new SchemaError(`Field "${field.slug}" has an unsupported type or column type`, "INVALID_FIELD_TYPE");
			const validation = importFieldValidation(field.validation);
			assertIndexableField({
				type: field.type,
				validation
			}, field.indexed, field.slug);
			if (field.indexed) this.getFieldIndexName(field.id);
			return {
				slug: field.slug,
				label: field.label,
				type: field.type,
				required: field.required,
				defaultValue: field.defaultValue,
				validation
			};
		});
	}
	async assertSeedFieldDefinitions(collectionId, fields, db) {
		const stored = await db.selectFrom("_emdash_fields").selectAll().where("collection_id", "=", collectionId).execute();
		if (stored.length !== fields.length) throw new SchemaError("Interrupted seed collection fields do not match", "CREATE_FAILED");
		let maxSortOrder = -1;
		for (const field of fields) {
			const sortOrder = field.sortOrder ?? maxSortOrder + 1;
			maxSortOrder = Math.max(maxSortOrder, sortOrder);
			const row = stored.find((candidate) => candidate.slug === field.slug);
			if (!row || row.label !== field.label || row.type !== field.type || row.column_type !== FIELD_TYPE_TO_COLUMN[field.type] || row.required !== (field.required ? 1 : 0) || row.unique !== (field.unique ? 1 : 0) || row.default_value !== (field.defaultValue !== void 0 ? JSON.stringify(field.defaultValue) : null) || row.validation !== (field.validation ? JSON.stringify(field.validation) : null) || row.widget !== (field.widget ?? null) || row.options !== (field.options ? JSON.stringify(field.options) : null) || row.sort_order !== sortOrder || row.searchable !== (field.searchable ? 1 : 0) || row.indexed !== (field.indexed ? 1 : 0) || row.translatable !== (field.translatable === false ? 0 : 1)) throw new SchemaError("Interrupted seed collection fields do not match", "CREATE_FAILED");
		}
		return stored;
	}
	/**
	* Update a collection
	*/
	async updateCollection(slug, input) {
		let titleFieldChanged = false;
		const updated = await withTransaction(this.db, async (trx) => {
			const existingRow = await trx.selectFrom("_emdash_collections").where("slug", "=", slug).selectAll().executeTakeFirst();
			if (!existingRow) throw new SchemaError(`Collection "${slug}" not found`, "COLLECTION_NOT_FOUND");
			if (input.urlPattern !== existingRow.url_pattern) this.validateUrlPattern(input.urlPattern);
			const existing = this.mapCollectionRow(existingRow);
			await this.validateTitleDateFields(existing.id, slug, {
				titleField: input.titleField,
				dateField: input.dateField
			}, trx);
			const updates = {};
			if (input.label !== void 0) updates.label = input.label;
			if (input.labelSingular !== void 0) updates.label_singular = input.labelSingular;
			if (input.description !== void 0) updates.description = input.description;
			if (input.icon !== void 0) updates.icon = input.icon || null;
			if (input.admin !== void 0) updates.admin_config = JSON.stringify(input.admin);
			if (input.supports !== void 0) updates.supports = JSON.stringify(input.supports);
			if (input.urlPattern !== void 0) updates.url_pattern = input.urlPattern;
			if (input.routable !== void 0) updates.routable = input.routable ? 1 : 0;
			if (input.hasSeo !== void 0) updates.has_seo = input.hasSeo ? 1 : 0;
			else if (input.supports !== void 0) updates.has_seo = input.supports.includes("seo") ? 1 : 0;
			if (input.hidden !== void 0) updates.hidden = input.hidden ? 1 : 0;
			if (input.sortOrder !== void 0) updates.sort_order = input.sortOrder;
			if (input.group !== void 0) updates.nav_group = input.group?.trim() || null;
			if (input.titleField !== void 0) updates.title_field = input.titleField || null;
			if (input.dateField !== void 0) updates.date_field = input.dateField || null;
			if (input.commentsEnabled !== void 0) updates.comments_enabled = input.commentsEnabled ? 1 : 0;
			if (input.commentsModeration !== void 0) updates.comments_moderation = input.commentsModeration;
			if (input.commentsClosedAfterDays !== void 0) updates.comments_closed_after_days = input.commentsClosedAfterDays;
			if (input.commentsAutoApproveUsers !== void 0) updates.comments_auto_approve_users = input.commentsAutoApproveUsers ? 1 : 0;
			if (input.editLocking !== void 0) updates.edit_locking = input.editLocking ? 1 : 0;
			updates.updated_at = (/* @__PURE__ */ new Date()).toISOString();
			await trx.updateTable("_emdash_collections").set(updates).where("id", "=", existing.id).execute();
			const row = await trx.selectFrom("_emdash_collections").where("slug", "=", slug).selectAll().executeTakeFirst();
			if (!row) throw new SchemaError("Failed to update collection", "UPDATE_FAILED");
			titleFieldChanged = row.title_field !== existingRow.title_field;
			if (input.supports !== void 0) {
				if (existing.supports.includes("search") !== parseSupports(row.supports).includes("search")) await this.syncSearchState(slug, trx);
			}
			return this.mapCollectionRow(row);
		});
		if (titleFieldChanged) invalidateCollectionCache(slug);
		this.notifyTypegen();
		return updated;
	}
	/**
	* The content guard {@link deleteCollection} refuses on, on its own.
	*
	* A caller that has to cascade before deleting — relations, whose edges point
	* at rows the drop is about to take — needs to know the delete is acceptable
	* before it changes anything, since the cascade cannot be rolled back on D1.
	*/
	async assertCollectionDeletable(slug, options) {
		if (options?.force) return;
		if (await this.getCollection(slug) && await this.collectionHasContent(slug)) throw new SchemaError(`Collection "${slug}" has content. Use force: true to delete.`, "COLLECTION_HAS_CONTENT");
	}
	/**
	* Delete a collection
	*/
	async deleteCollection(slug, options) {
		await this.assertCollectionDeletable(slug, options);
		const existing = await this.getCollection(slug);
		const activated = await deleteActivatedMediaUsageCollection(this.db, {
			collectionId: existing?.id,
			collectionSlug: slug,
			forceDelete: options?.force === true
		});
		if (activated === "has_content") throw new SchemaError(`Collection "${slug}" has content. Use force: true to delete.`, "COLLECTION_HAS_CONTENT");
		if (activated === "in_progress") throw new SchemaError(`Collection "${slug}" deletion is already in progress`, "CONFLICT");
		if (activated === "deleted") return;
		if (!existing) throw new SchemaError(`Collection "${slug}" not found`, "COLLECTION_NOT_FOUND");
		let contentTableDropped = false;
		try {
			await withTransaction(this.db, async (trx) => {
				await new FTSManager(trx).dropFtsTable(slug);
				const tableName = this.getTableName(slug);
				await sql`DROP TABLE IF EXISTS ${sql.ref(tableName)}`.execute(trx);
				contentTableDropped = true;
				await deleteSharedCollectionRecords(trx, slug);
				await trx.deleteFrom("_emdash_collections").where("id", "=", existing.id).execute();
			});
			await deleteContentMediaUsageCollection(this.db, slug);
		} catch (error) {
			if (contentTableDropped && !await tableExists(this.db, this.getTableName(slug))) await deleteContentMediaUsageCollection(this.db, slug);
			throw error;
		} finally {
			if (contentTableDropped) resetRegisteredCollectionsCache();
		}
		this.notifyTypegen();
	}
	/**
	* List fields for a collection
	*/
	async listFields(collectionId) {
		return (await this.db.selectFrom("_emdash_fields").where("collection_id", "=", collectionId).selectAll().orderBy("sort_order", "asc").orderBy("created_at", "asc").execute()).map(this.mapFieldRow);
	}
	/**
	* Get a field by slug within a collection
	*/
	async getField(collectionSlug, fieldSlug) {
		const collection = await this.getCollection(collectionSlug);
		if (!collection) return null;
		const row = await this.db.selectFrom("_emdash_fields").where("collection_id", "=", collection.id).where("slug", "=", fieldSlug).selectAll().executeTakeFirst();
		return row ? this.mapFieldRow(row) : null;
	}
	/**
	* Create a new field
	*/
	async createField(collectionSlug, input) {
		const collection = await this.getCollection(collectionSlug);
		if (!collection) throw new SchemaError(`Collection "${collectionSlug}" not found`, "COLLECTION_NOT_FOUND");
		this.validateSlug(input.slug, "field");
		if (RESERVED_FIELD_SLUGS.includes(input.slug)) throw new SchemaError(`Field slug "${input.slug}" is reserved`, "RESERVED_SLUG");
		if (await this.getField(collectionSlug, input.slug)) throw new SchemaError(`Field "${input.slug}" already exists in collection "${collectionSlug}"`, "FIELD_EXISTS");
		const id = ulid$1();
		const validation = input.type === "blocks" ? await this.normalizeBlocksFieldValidation(collectionSlug, input, void 0, this.db) : input.validation;
		const columnType = FIELD_TYPE_TO_COLUMN[input.type];
		assertIndexableField(input, input.indexed, input.slug);
		const maxSort = await this.db.selectFrom("_emdash_fields").where("collection_id", "=", collection.id).select((eb) => eb.fn.max("sort_order").as("max")).executeTakeFirst();
		const sortOrder = input.sortOrder ?? (maxSort?.max ?? -1) + 1;
		const activeCoverageInvalidated = await invalidateContentMediaUsageSchemaChange(this.db, collectionSlug);
		let schemaMutated = false;
		let fieldStorageReady = false;
		try {
			const created = await withTransaction(this.db, async (trx) => {
				await trx.insertInto("_emdash_fields").values({
					id,
					collection_id: collection.id,
					slug: input.slug,
					label: input.label,
					type: input.type,
					column_type: columnType,
					required: input.required ? 1 : 0,
					unique: input.unique ? 1 : 0,
					default_value: input.defaultValue !== void 0 ? JSON.stringify(input.defaultValue) : null,
					validation: validation ? JSON.stringify(validation) : null,
					widget: input.widget ?? null,
					options: input.options ? JSON.stringify(input.options) : null,
					sort_order: sortOrder,
					searchable: input.searchable ? 1 : 0,
					indexed: input.indexed ? 1 : 0,
					translatable: input.translatable === false ? 0 : 1
				}).execute();
				schemaMutated = true;
				if (!isStoragelessField(input)) await this.addColumn(collectionSlug, input.slug, input.type, {
					required: input.required,
					defaultValue: input.defaultValue
				}, trx);
				fieldStorageReady = true;
				if (input.indexed) await this.createFieldIndex(collectionSlug, id, input.slug, trx);
				const fieldRow = await trx.selectFrom("_emdash_fields").where("collection_id", "=", collection.id).where("slug", "=", input.slug).selectAll().executeTakeFirst();
				if (!fieldRow) throw new SchemaError("Failed to create field", "CREATE_FAILED");
				const field = this.mapFieldRow(fieldRow);
				if (input.searchable) await this.syncSearchState(collectionSlug, trx);
				return field;
			});
			if (activeCoverageInvalidated) await invalidateContentMediaUsageSchemaChange(this.db, collectionSlug);
			else await markContentMediaUsageCollectionStaleSafely(this.db, collectionSlug, "CONTENT_USAGE_STALE");
			this.notifyTypegen();
			return created;
		} catch (error) {
			if (schemaMutated) {
				if (!fieldStorageReady) await this.db.deleteFrom("_emdash_fields").where("id", "=", id).execute();
				if (activeCoverageInvalidated) await invalidateContentMediaUsageSchemaChange(this.db, collectionSlug);
				else await markContentMediaUsageCollectionStaleSafely(this.db, collectionSlug, "CONTENT_USAGE_STALE");
			}
			throw error;
		}
	}
	/**
	* Update a field
	*/
	async updateField(collectionSlug, fieldSlug, input) {
		let activeCoverageInvalidated = false;
		let schemaMutated = false;
		try {
			const updatedField = await withTransaction(this.db, async (trx) => {
				const collectionRow = await trx.selectFrom("_emdash_collections").where("slug", "=", collectionSlug).select([
					"id",
					"title_field",
					"date_field"
				]).executeTakeFirst();
				const fieldRow = collectionRow ? await trx.selectFrom("_emdash_fields").where("collection_id", "=", collectionRow.id).where("slug", "=", fieldSlug).selectAll().executeTakeFirst() : void 0;
				if (!fieldRow) throw new SchemaError(`Field "${fieldSlug}" not found in collection "${collectionSlug}"`, "FIELD_NOT_FOUND");
				const field = this.mapFieldRow(fieldRow);
				if (field.unsupportedType) throw new SchemaError(`Field "${fieldSlug}" in collection "${collectionSlug}" uses unsupported field type "${field.unsupportedType.type}" at "${field.unsupportedType.path}"`, "UNSUPPORTED_FIELD_TYPE");
				const updates = {};
				let nextType = field.type;
				const nextValidation = field.type === "blocks" ? await this.normalizeBlocksFieldValidation(collectionSlug, {
					...input,
					slug: field.slug,
					label: input.label ?? field.label,
					type: field.type
				}, field, trx) : input.validation !== void 0 ? input.validation : field.validation;
				if (input.type !== void 0 && input.type !== field.type) {
					if (isStoragelessField(field) !== isStoragelessField({
						type: input.type,
						validation: nextValidation
					})) throw new SchemaError(`Cannot change field "${fieldSlug}" in collection "${collectionSlug}" between storage-less and column-backed types ("${field.type}" -> "${input.type}").`, "FIELD_TYPE_COLUMN_CHANGE");
					const newColumnType = FIELD_TYPE_TO_COLUMN[input.type];
					if (newColumnType !== field.columnType) throw new SchemaError(`Cannot change field "${fieldSlug}" in collection "${collectionSlug}" from type "${field.type}" to "${input.type}": the underlying column type would change from ${field.columnType} to ${newColumnType}, which requires a manual content migration.`, "FIELD_TYPE_COLUMN_CHANGE");
					if (!TEXT_ALIAS_FIELD_TYPES.has(field.type) || !TEXT_ALIAS_FIELD_TYPES.has(input.type)) throw new SchemaError(`Cannot change field "${fieldSlug}" in collection "${collectionSlug}" from type "${field.type}" to "${input.type}" without a manual content migration.`, "FIELD_TYPE_CHANGE_REQUIRES_MIGRATION");
					if (collectionRow?.title_field === fieldSlug && !TITLE_FIELD_TYPES.has(input.type)) throw new SchemaError(`titleField "${fieldSlug}" must stay a text field, not "${input.type}"`, "INVALID_TITLE_FIELD");
					if (collectionRow?.date_field === fieldSlug && input.type !== "datetime") throw new SchemaError(`dateField "${fieldSlug}" must stay a datetime field, not "${input.type}"`, "INVALID_DATE_FIELD");
					nextType = input.type;
					updates.type = input.type;
					updates.column_type = newColumnType;
				}
				if (input.required !== void 0 && input.required !== field.required) throw new SchemaError(`Changing required for field "${fieldSlug}" requires a manual content migration.`, "FIELD_UPDATE_REQUIRES_MIGRATION");
				if (input.unique !== void 0 && input.unique !== field.unique) throw new SchemaError(`Changing unique for field "${fieldSlug}" requires a manual content migration.`, "FIELD_UPDATE_REQUIRES_MIGRATION");
				if (input.translatable === false && field.translatable) throw new SchemaError(`Changing field "${fieldSlug}" to non-translatable requires a manual content migration.`, "FIELD_UPDATE_REQUIRES_MIGRATION");
				if (input.label !== void 0) updates.label = input.label;
				if (input.required !== void 0) updates.required = input.required ? 1 : 0;
				if (input.unique !== void 0) updates.unique = input.unique ? 1 : 0;
				if (input.searchable !== void 0) updates.searchable = input.searchable ? 1 : 0;
				const indexedChanged = input.indexed !== void 0 && input.indexed !== field.indexed;
				if (indexedChanged) updates.indexed = input.indexed ? 1 : 0;
				if (input.translatable !== void 0) updates.translatable = input.translatable ? 1 : 0;
				if (input.defaultValue !== void 0) updates.default_value = JSON.stringify(input.defaultValue);
				if (input.validation !== void 0 || field.type === "blocks") updates.validation = nextValidation ? JSON.stringify(nextValidation) : null;
				if (input.widget !== void 0) updates.widget = input.widget;
				if (input.options !== void 0) updates.options = JSON.stringify(input.options);
				if (input.sortOrder !== void 0) updates.sort_order = input.sortOrder;
				assertIndexableField({
					type: nextType,
					validation: nextValidation
				}, input.indexed ?? field.indexed, fieldSlug);
				if (Object.keys(updates).length === 0) return field;
				activeCoverageInvalidated = await invalidateContentMediaUsageSchemaChange(trx, collectionSlug);
				if (Object.keys(updates).length > 0) {
					await trx.updateTable("_emdash_fields").set(updates).where("id", "=", field.id).execute();
					schemaMutated = true;
				}
				if (indexedChanged) {
					if (input.indexed) await this.createFieldIndex(collectionSlug, field.id, fieldSlug, trx);
					else await this.dropFieldIndex(field.id, trx);
					schemaMutated = true;
				}
				const updatedRow = await trx.selectFrom("_emdash_fields").where("collection_id", "=", field.collectionId).where("slug", "=", fieldSlug).selectAll().executeTakeFirst();
				if (!updatedRow) throw new SchemaError("Failed to update field", "UPDATE_FAILED");
				const updated = this.mapFieldRow(updatedRow);
				if (schemaMutated && input.searchable !== void 0 && input.searchable !== field.searchable) await this.syncSearchState(collectionSlug, trx);
				return updated;
			});
			if (schemaMutated) {
				if (activeCoverageInvalidated) await invalidateContentMediaUsageSchemaChange(this.db, collectionSlug);
				else await markContentMediaUsageCollectionStaleSafely(this.db, collectionSlug, "CONTENT_USAGE_STALE");
			}
			this.notifyTypegen();
			return updatedField;
		} catch (error) {
			if (schemaMutated) {
				if (activeCoverageInvalidated) await invalidateContentMediaUsageSchemaChange(this.db, collectionSlug);
				else await markContentMediaUsageCollectionStaleSafely(this.db, collectionSlug, "CONTENT_USAGE_STALE");
			}
			throw error;
		}
	}
	/**
	* Synchronize an existing FTS index with the collection's current state.
	*
	* Only rebuilds or disables — never first-time enables. First-time FTS
	* enablement is handled by the seed's explicit enableSearch call (which
	* is try-caught) or the admin UI toggle.
	*
	* - FTS active + still has search support and searchable fields → rebuild
	* - FTS active + lost search support or no searchable fields    → disable
	* - FTS not active                                              → no-op
	*
	* Pass `db` when calling from within a transaction so FTS operations
	* participate in the same transaction and are rolled back on failure.
	*/
	async syncSearchState(collectionSlug, db) {
		const conn = db ?? this.db;
		const ftsManager = new FTSManager(conn);
		const row = await conn.selectFrom("_emdash_collections").where("slug", "=", collectionSlug).select("supports").executeTakeFirst();
		if (!row) return;
		const wantsSearch = parseSupports(row.supports).includes("search");
		const searchableFields = await ftsManager.getSearchableFields(collectionSlug);
		const config = await ftsManager.getSearchConfig(collectionSlug);
		const ftsActive = config?.enabled === true;
		if (wantsSearch && searchableFields.length > 0 && ftsActive) await ftsManager.rebuildIndex(collectionSlug, searchableFields, config?.weights, config?.tokenize);
		else if (ftsActive && (!wantsSearch || searchableFields.length === 0)) await ftsManager.disableSearch(collectionSlug);
	}
	/**
	* Delete a field
	*/
	async deleteField(collectionSlug, fieldSlug) {
		const field = await this.getField(collectionSlug, fieldSlug);
		if (!field) throw new SchemaError(`Field "${fieldSlug}" not found in collection "${collectionSlug}"`, "FIELD_NOT_FOUND");
		const activeCoverageInvalidated = await invalidateContentMediaUsageSchemaChange(this.db, collectionSlug);
		const collection = await this.getCollection(collectionSlug);
		const clearTitle = collection?.titleField === fieldSlug;
		const clearDate = collection?.dateField === fieldSlug;
		let schemaMutated = false;
		try {
			await withTransaction(this.db, async (trx) => {
				await trx.deleteFrom("_emdash_fields").where("id", "=", field.id).execute();
				schemaMutated = true;
				if (clearTitle || clearDate) await trx.updateTable("_emdash_collections").set({
					...clearTitle ? { title_field: null } : {},
					...clearDate ? { date_field: null } : {},
					updated_at: (/* @__PURE__ */ new Date()).toISOString()
				}).where("slug", "=", collectionSlug).execute();
				if (field.searchable) await this.syncSearchState(collectionSlug, trx);
				if (field.indexed) await this.dropFieldIndex(field.id, trx);
				if (await columnExists(trx, this.getTableName(collectionSlug), this.getColumnName(fieldSlug))) await this.dropColumn(collectionSlug, fieldSlug, trx);
			});
			if (activeCoverageInvalidated) await invalidateContentMediaUsageSchemaChange(this.db, collectionSlug);
			else await markContentMediaUsageCollectionStaleSafely(this.db, collectionSlug, "CONTENT_USAGE_STALE");
		} catch (error) {
			if (schemaMutated) {
				if (activeCoverageInvalidated) await invalidateContentMediaUsageSchemaChange(this.db, collectionSlug);
				else await markContentMediaUsageCollectionStaleSafely(this.db, collectionSlug, "CONTENT_USAGE_STALE");
			}
			throw error;
		}
		this.notifyTypegen();
	}
	/**
	* Reorder collections in the admin sidebar.
	*
	* `slugs` is the full desired order: every listed collection gets its
	* index as `sort_order`, and any collection left out has its explicit
	* position cleared, dropping it back to the alphabetical tail. Unknown or
	* duplicate slugs throw before anything is written.
	*/
	async reorderCollections(slugs) {
		const known = new Set((await this.listCollections()).map((collection) => collection.slug));
		const unknown = slugs.filter((slug) => !known.has(slug));
		if (unknown.length > 0) throw new SchemaError(`Unknown collection${unknown.length > 1 ? "s" : ""}: ${unknown.join(", ")}`, "COLLECTION_NOT_FOUND", { slugs: unknown });
		const duplicates = slugs.filter((slug, index) => slugs.indexOf(slug) !== index);
		if (duplicates.length > 0) throw new SchemaError(`Duplicate collection${duplicates.length > 1 ? "s" : ""}: ${[...new Set(duplicates)].join(", ")}`, "DUPLICATE_SLUG", { slugs: [...new Set(duplicates)] });
		const now = (/* @__PURE__ */ new Date()).toISOString();
		const ordered = new Set(slugs);
		await withTransaction(this.db, async (trx) => {
			for (const [index, slug] of slugs.entries()) await trx.updateTable("_emdash_collections").set({
				sort_order: index,
				updated_at: now
			}).where("slug", "=", slug).execute();
			const cleared = [...known].filter((slug) => !ordered.has(slug));
			for (const slugChunk of chunks(cleared, 50)) await trx.updateTable("_emdash_collections").set({
				sort_order: null,
				updated_at: now
			}).where("slug", "in", slugChunk).execute();
		});
		this.notifyTypegen();
	}
	/**
	* Reorder fields
	*/
	async reorderFields(collectionSlug, fieldSlugs) {
		const collection = await this.getCollection(collectionSlug);
		if (!collection) throw new SchemaError(`Collection "${collectionSlug}" not found`, "COLLECTION_NOT_FOUND");
		for (let i = 0; i < fieldSlugs.length; i++) await this.db.updateTable("_emdash_fields").set({ sort_order: i }).where("collection_id", "=", collection.id).where("slug", "=", fieldSlugs[i]).execute();
		this.notifyTypegen();
	}
	/**
	* Create a content table for a collection
	*/
	async createContentTable(slug, db, fields = [], options = {}) {
		const conn = db ?? this.db;
		const tableName = this.getTableName(slug);
		let table = conn.schema.createTable(tableName).addColumn("id", "text", (col) => col.primaryKey()).addColumn("slug", "text").addColumn("status", "text", (col) => col.defaultTo("draft")).addColumn("author_id", "text").addColumn("primary_byline_id", "text").addColumn("created_at", "text", (col) => col.defaultTo(currentTimestamp(conn))).addColumn("updated_at", "text", (col) => col.defaultTo(currentTimestamp(conn))).addColumn("published_at", "text").addColumn("scheduled_at", "text").addColumn("deleted_at", "text").addColumn("version", "integer", (col) => col.defaultTo(1)).addColumn("live_revision_id", "text", (col) => col.references("revisions.id")).addColumn("draft_revision_id", "text", (col) => col.references("revisions.id")).addColumn("locale", "text", (col) => col.notNull().defaultTo("en")).addColumn("translation_group", "text");
		if (options.ifNotExists) table = table.ifNotExists();
		for (const field of fields) {
			if (isStoragelessField(field)) continue;
			const columnName = this.getColumnName(field.slug);
			const columnType = COLUMN_TYPE_TO_DATA_TYPE[FIELD_TYPE_TO_COLUMN[field.type]];
			table = table.addColumn(columnName, columnType, (column) => {
				if (field.type === "blocks") return column.notNull().defaultTo("[]");
				if (!field.required) return column;
				const defaultValue = field.defaultValue !== void 0 ? this.formatDefaultValue(field.defaultValue, field.type) : this.getEmptyDefault(field.type);
				return column.notNull().defaultTo(sql.raw(defaultValue));
			});
		}
		await table.addUniqueConstraint(`${tableName}_slug_locale_unique`, ["slug", "locale"]).execute();
		const createIndex = options.ifNotExists ? sql`CREATE INDEX IF NOT EXISTS` : sql`CREATE INDEX`;
		const createUniqueIndex = options.ifNotExists ? sql`CREATE UNIQUE INDEX IF NOT EXISTS` : sql`CREATE UNIQUE INDEX`;
		await sql`
			${createIndex} ${sql.ref(`idx_${tableName}_slug`)}
			ON ${sql.ref(tableName)} (slug)
		`.execute(conn);
		await sql`
			${createIndex} ${sql.ref(`idx_${tableName}_del_sched`)}
			ON ${sql.ref(tableName)} (deleted_at, scheduled_at)
			WHERE scheduled_at IS NOT NULL
		`.execute(conn);
		await sql`
			${createIndex} ${sql.ref(`idx_${tableName}_live_revision`)}
			ON ${sql.ref(tableName)} (live_revision_id)
		`.execute(conn);
		await sql`
			${createIndex} ${sql.ref(`idx_${tableName}_draft_revision`)}
			ON ${sql.ref(tableName)} (draft_revision_id)
		`.execute(conn);
		await sql`
			${createIndex} ${sql.ref(`idx_${tableName}_author`)}
			ON ${sql.ref(tableName)} (author_id)
		`.execute(conn);
		await sql`
			${createIndex} ${sql.ref(`idx_${tableName}_primary_byline`)}
			ON ${sql.ref(tableName)} (primary_byline_id)
		`.execute(conn);
		await sql`
			${createIndex} ${sql.ref(`idx_${tableName}_locale`)}
			ON ${sql.ref(tableName)} (locale)
		`.execute(conn);
		await sql`
			${createIndex} ${sql.ref(`idx_${tableName}_tg_locale`)}
			ON ${sql.ref(tableName)} (translation_group, locale)
		`.execute(conn);
		await sql`
			${createIndex} ${sql.ref(`idx_${tableName}_del_tg_locale`)}
			ON ${sql.ref(tableName)} (deleted_at, translation_group, locale)
		`.execute(conn);
		await sql`
			${createUniqueIndex} ${sql.ref(`uidx_${tableName}_active_tg_locale`)}
			ON ${sql.ref(tableName)} (translation_group, lower(locale))
			WHERE deleted_at IS NULL AND translation_group IS NOT NULL
		`.execute(conn);
		await sql`
			${createIndex} ${sql.ref(`idx_${tableName}_deleted_updated_id`)}
			ON ${sql.ref(tableName)} (deleted_at, updated_at DESC, id DESC)
		`.execute(conn);
		await sql`
			${createIndex} ${sql.ref(`idx_${tableName}_deleted_status`)}
			ON ${sql.ref(tableName)} (deleted_at, status)
		`.execute(conn);
		await sql`
			${createIndex} ${sql.ref(`idx_${tableName}_deleted_created_id`)}
			ON ${sql.ref(tableName)} (deleted_at, created_at DESC, id DESC)
		`.execute(conn);
		await sql`
			${createIndex} ${sql.ref(`idx_${tableName}_deleted_published_id`)}
			ON ${sql.ref(tableName)} (deleted_at, published_at DESC, id DESC)
		`.execute(conn);
		await sql`
			${createIndex} ${sql.ref(`idx_${tableName}_loc_upd`)}
			ON ${sql.ref(tableName)} (deleted_at, locale, updated_at DESC, id DESC)
		`.execute(conn);
		await sql`
			${createIndex} ${sql.ref(`idx_${tableName}_loc_crt`)}
			ON ${sql.ref(tableName)} (deleted_at, locale, created_at DESC, id DESC)
		`.execute(conn);
	}
	getFieldIndexName(fieldId) {
		if (!FIELD_ID_PATTERN.test(fieldId)) throw new SchemaError(`Invalid field id "${fieldId}"`, "INVALID_FIELD_ID");
		return `idx_cf_${fieldId.toLowerCase()}`;
	}
	getLocaleFieldIndexName(fieldId) {
		return `${this.getFieldIndexName(fieldId)}_loc`;
	}
	async createFieldIndex(collectionSlug, fieldId, fieldSlug, db) {
		const conn = db ?? this.db;
		const tableName = this.getTableName(collectionSlug);
		const columnName = this.getColumnName(fieldSlug);
		const indexName = this.getFieldIndexName(fieldId);
		const localeIndexName = this.getLocaleFieldIndexName(fieldId);
		await sql`
			CREATE INDEX IF NOT EXISTS ${sql.ref(indexName)}
			ON ${sql.ref(tableName)} (
				(${sql.ref(columnName)} IS NOT NULL),
				${sql.ref(columnName)},
				id
			)
			WHERE deleted_at IS NULL
		`.execute(conn);
		await sql`
			CREATE INDEX IF NOT EXISTS ${sql.ref(localeIndexName)}
			ON ${sql.ref(tableName)} (
				locale,
				(${sql.ref(columnName)} IS NOT NULL),
				${sql.ref(columnName)},
				id
			)
			WHERE deleted_at IS NULL
		`.execute(conn);
	}
	async dropFieldIndex(fieldId, db) {
		const conn = db ?? this.db;
		await sql`DROP INDEX IF EXISTS ${sql.ref(this.getFieldIndexName(fieldId))}`.execute(conn);
		await sql`DROP INDEX IF EXISTS ${sql.ref(this.getLocaleFieldIndexName(fieldId))}`.execute(conn);
	}
	/**
	* Add a column to a content table
	*/
	async addColumn(collectionSlug, fieldSlug, fieldType, options, db) {
		const conn = db ?? this.db;
		const tableName = this.getTableName(collectionSlug);
		const columnType = FIELD_TYPE_TO_COLUMN[fieldType];
		const columnName = this.getColumnName(fieldSlug);
		if (fieldType === "blocks") await sql`
				ALTER TABLE ${sql.ref(tableName)}
				ADD COLUMN ${sql.ref(columnName)} ${sql.raw(columnType)} NOT NULL DEFAULT '[]'
			`.execute(conn);
		else if (options?.required && options?.defaultValue !== void 0) {
			const defaultVal = this.formatDefaultValue(options.defaultValue, fieldType);
			await sql`
				ALTER TABLE ${sql.ref(tableName)}
				ADD COLUMN ${sql.ref(columnName)} ${sql.raw(columnType)} NOT NULL DEFAULT ${sql.raw(defaultVal)}
			`.execute(conn);
		} else if (options?.required) {
			const defaultVal = this.getEmptyDefault(fieldType);
			await sql`
				ALTER TABLE ${sql.ref(tableName)}
				ADD COLUMN ${sql.ref(columnName)} ${sql.raw(columnType)} NOT NULL DEFAULT ${sql.raw(defaultVal)}
			`.execute(conn);
		} else await sql`
				ALTER TABLE ${sql.ref(tableName)}
				ADD COLUMN ${sql.ref(columnName)} ${sql.raw(columnType)}
			`.execute(conn);
	}
	/**
	* Drop a column from a content table
	*/
	async dropColumn(collectionSlug, fieldSlug, db) {
		const tableName = this.getTableName(collectionSlug);
		const columnName = this.getColumnName(fieldSlug);
		await sql`
			ALTER TABLE ${sql.ref(tableName)}
			DROP COLUMN ${sql.ref(columnName)}
		`.execute(db ?? this.db);
	}
	/**
	* Check if a collection has any content
	*/
	async collectionHasContent(slug, db = this.db) {
		const tableName = this.getTableName(slug);
		try {
			return ((await sql`
				SELECT COUNT(*) as count FROM ${sql.ref(tableName)}
				WHERE deleted_at IS NULL
			`.execute(db)).rows[0]?.count ?? 0) > 0;
		} catch {
			return false;
		}
	}
	async normalizeBlocksFieldValidation(collectionSlug, input, existing, db, checkContent = true) {
		if (input.required) throw new SchemaError("Blocks fields cannot be required", "VALIDATION_ERROR", { path: "required" });
		if (input.unique) throw new SchemaError("Blocks fields cannot be unique", "VALIDATION_ERROR", { path: "unique" });
		if (input.indexed) throw new SchemaError("Blocks fields cannot be indexed", "FIELD_NOT_INDEXABLE", { path: "indexed" });
		if (input.searchable) throw new SchemaError("Blocks fields cannot be searchable", "VALIDATION_ERROR", { path: "searchable" });
		if (input.widget !== void 0) throw new SchemaError("Blocks fields cannot use custom widgets", "VALIDATION_ERROR", { path: "widget" });
		if (input.options !== void 0) throw new SchemaError("Blocks fields do not accept widget options", "VALIDATION_ERROR", { path: "options" });
		if (input.defaultValue !== void 0 && (!Array.isArray(input.defaultValue) || input.defaultValue.length > 0)) throw new SchemaError("Blocks field defaults must be an empty array", "VALIDATION_ERROR", { path: "defaultValue" });
		const requested = input.validation ?? existing?.validation ?? {};
		const allowedTypes = requested.allowedTypes ?? [];
		if (!Array.isArray(allowedTypes) || allowedTypes.some((slug) => typeof slug !== "string")) throw new SchemaError("allowedTypes must be an array of block type slugs", "VALIDATION_ERROR", { path: "validation.allowedTypes" });
		if (new Set(allowedTypes).size !== allowedTypes.length) throw new SchemaError("allowedTypes must not contain duplicates", "VALIDATION_ERROR", { path: "validation.allowedTypes" });
		const previousAllowed = existing?.validation?.allowedTypes ?? [];
		const previousRetired = existing?.validation?.retiredTypes ?? [];
		const requestedRetired = existing ? previousRetired : requested.retiredTypes ?? [];
		if (!Array.isArray(requestedRetired) || requestedRetired.some((slug) => typeof slug !== "string")) throw new SchemaError("retiredTypes must be an array of block type slugs", "VALIDATION_ERROR", { path: "validation.retiredTypes" });
		const retiredTypes = [.../* @__PURE__ */ new Set([...requestedRetired, ...previousAllowed.filter((slug) => !allowedTypes.includes(slug))])].filter((slug) => !allowedTypes.includes(slug));
		const minItems = requested.minItems ?? 0;
		const maxItems = requested.maxItems ?? 100;
		if (!Number.isInteger(minItems) || minItems < 0) throw new SchemaError("minItems must be a non-negative integer", "VALIDATION_ERROR", { path: "validation.minItems" });
		if (!Number.isInteger(maxItems) || maxItems < 1 || maxItems > 100) throw new SchemaError(`maxItems must be an integer between 1 and 100`, "VALIDATION_ERROR", { path: "validation.maxItems" });
		if (minItems > maxItems) throw new SchemaError("minItems cannot exceed maxItems", "VALIDATION_ERROR", { path: "validation.minItems" });
		const previousMin = existing?.validation?.minItems ?? 0;
		if (checkContent && minItems > previousMin && minItems > 0 && await this.collectionHasContent(collectionSlug, db)) throw new SchemaError("Raising minItems on a populated collection requires a content migration", "FIELD_UPDATE_REQUIRES_MIGRATION", { path: "validation.minItems" });
		const referenced = [.../* @__PURE__ */ new Set([...allowedTypes, ...retiredTypes])];
		if (referenced.length > 0) {
			const types = await db.selectFrom("_emdash_block_types").select([
				"id",
				"slug",
				"current_version"
			]).where("slug", "in", referenced).execute();
			const bySlug = new Map(types.map((type) => [type.slug, type]));
			for (const slug of referenced) if (!bySlug.has(slug)) throw new SchemaError(`Block type "${slug}" not found`, "BLOCK_TYPE_NOT_FOUND", { slug });
			const allowedRows = allowedTypes.map((slug) => bySlug.get(slug));
			if (allowedRows.length > 0) {
				const activeVersions = await db.selectFrom("_emdash_block_type_versions").select(["block_type_id", "version"]).where("block_type_id", "in", allowedRows.map((type) => type.id)).execute();
				for (const type of allowedRows) if (!activeVersions.some((version) => version.block_type_id === type.id && version.version === type.current_version)) throw new SchemaError(`Block type "${type.slug}" has no active version ${type.current_version}`, "BLOCK_TYPE_VERSION_CONFLICT", {
					slug: type.slug,
					version: type.current_version
				});
			}
		}
		return {
			allowedTypes,
			retiredTypes,
			minItems,
			maxItems
		};
	}
	/**
	* Get table name for a collection
	*/
	getTableName(slug) {
		validateIdentifier(slug, "collection slug");
		return `ec_${slug}`;
	}
	/**
	* Get column name for a field
	*/
	getColumnName(slug) {
		validateIdentifier(slug, "field slug");
		return slug;
	}
	/**
	* Validate a slug
	*/
	validateSlug(slug, type) {
		if (!slug || typeof slug !== "string") throw new SchemaError(`${type} slug is required`, "INVALID_SLUG");
		if (!SCHEMA_SLUG_PATTERN.test(slug)) throw new SchemaError(`${type} slug must start with a letter and contain only lowercase letters, numbers, and underscores`, "INVALID_SLUG");
		if (slug.length > 63) throw new SchemaError(`${type} slug must be 63 characters or less`, "INVALID_SLUG");
	}
	validateUrlPattern(urlPattern) {
		if (!urlPattern) return;
		try {
			compileUrlPattern(urlPattern);
		} catch (error) {
			throw new SchemaError(error instanceof Error ? error.message : "Invalid URL pattern", "INVALID_URL_PATTERN");
		}
	}
	/**
	* Format a default value for SQL.
	*
	* SQLite `ALTER TABLE ADD COLUMN ... DEFAULT` requires a literal constant
	* expression — parameterized values cannot be used here. We manually escape
	* single quotes and coerce types to ensure the output is safe.
	*
	* INTEGER/REAL values are coerced through `Number()` which can only produce
	* digits, `.`, `-`, `e`, `Infinity`, or `NaN` — all safe in SQL.
	* TEXT/JSON values have single quotes escaped via SQL standard doubling (`''`).
	*/
	formatDefaultValue(value, fieldType) {
		if (value === null || value === void 0) return "NULL";
		const columnType = FIELD_TYPE_TO_COLUMN[fieldType];
		if (columnType === "JSON") return `'${JSON.stringify(value).replace(SINGLE_QUOTE_PATTERN, "''")}'`;
		if (columnType === "INTEGER") {
			if (typeof value === "boolean") return value ? "1" : "0";
			const num = Number(value);
			if (!Number.isFinite(num)) return "0";
			return String(Math.trunc(num));
		}
		if (columnType === "REAL") {
			const num = Number(value);
			if (!Number.isFinite(num)) return "0";
			return String(num);
		}
		let text;
		if (typeof value === "string") text = value;
		else if (typeof value === "number" || typeof value === "boolean") text = String(value);
		else if (typeof value === "object" && value !== null) text = JSON.stringify(value);
		else text = "";
		return `'${text.replace(SINGLE_QUOTE_PATTERN, "''")}'`;
	}
	/**
	* Get empty default for a field type
	*/
	getEmptyDefault(fieldType) {
		if (fieldType === "blocks") return "'[]'";
		switch (FIELD_TYPE_TO_COLUMN[fieldType]) {
			case "INTEGER": return "0";
			case "REAL": return "0.0";
			case "JSON": return "'null'";
			default: return "''";
		}
	}
	/**
	* Map a collection row to a Collection object
	*/
	mapCollectionRow = (row) => {
		const moderation = row.comments_moderation;
		return {
			id: row.id,
			slug: row.slug,
			label: row.label,
			labelSingular: row.label_singular ?? void 0,
			description: row.description ?? void 0,
			icon: row.icon ?? void 0,
			admin: parseCollectionAdmin(row.admin_config),
			supports: parseSupports(row.supports),
			source: row.source && isCollectionSource(row.source) ? row.source : void 0,
			hasSeo: row.has_seo === 1,
			titleField: row.title_field ?? void 0,
			dateField: row.date_field ?? void 0,
			urlPattern: row.url_pattern ?? void 0,
			routable: row.routable !== 0,
			hidden: row.hidden === 1,
			sortOrder: row.sort_order ?? void 0,
			group: row.nav_group ?? void 0,
			commentsEnabled: row.comments_enabled === 1,
			commentsModeration: moderation === "all" || moderation === "first_time" || moderation === "none" ? moderation : "first_time",
			commentsClosedAfterDays: row.comments_closed_after_days ?? 90,
			commentsAutoApproveUsers: row.comments_auto_approve_users === 1,
			editLocking: row.edit_locking !== 0,
			createdAt: row.created_at,
			updatedAt: row.updated_at
		};
	};
	/**
	* Map a field row to a Field object
	*/
	mapFieldRow = (row) => {
		const validation = row.validation ? JSON.parse(row.validation) : void 0;
		const unsupportedType = isFieldType(row.type) ? row.type === "repeater" ? findUnsupportedRepeaterSubFieldType(validation) : void 0 : {
			type: row.type,
			path: "type"
		};
		return {
			id: row.id,
			collectionId: row.collection_id,
			slug: row.slug,
			label: row.label,
			type: isFieldType(row.type) ? row.type : "string",
			unsupportedType,
			columnType: isColumnType(row.column_type) ? row.column_type : "TEXT",
			required: row.required === 1,
			unique: row.unique === 1,
			defaultValue: row.default_value ? JSON.parse(row.default_value) : void 0,
			validation,
			widget: row.widget ?? void 0,
			options: row.options ? JSON.parse(row.options) : void 0,
			sortOrder: row.sort_order,
			searchable: row.searchable === 1,
			indexed: row.indexed === 1,
			translatable: row.translatable !== 0,
			createdAt: row.created_at
		};
	};
	/**
	* Discover orphaned content tables
	*
	* Finds ec_* tables that exist in the database but don't have a
	* corresponding entry in _emdash_collections.
	*/
	async discoverOrphanedTables() {
		const allTables = await listTablesLike(this.db, "ec_%");
		const registered = await this.listCollections();
		const registeredSlugs = new Set(registered.map((c) => c.slug));
		const orphans = [];
		for (const tableName of allTables) {
			const slug = tableName.replace(EC_PREFIX_PATTERN, "");
			if (!registeredSlugs.has(slug)) try {
				const countResult = await sql`
						SELECT COUNT(*) as count FROM ${sql.ref(tableName)}
						WHERE deleted_at IS NULL
					`.execute(this.db);
				orphans.push({
					slug,
					tableName,
					rowCount: countResult.rows[0]?.count ?? 0
				});
			} catch {
				orphans.push({
					slug,
					tableName,
					rowCount: 0
				});
			}
		}
		return orphans;
	}
	/**
	* Register an orphaned table as a collection
	*
	* Creates a _emdash_collections entry for an existing ec_* table.
	*/
	async registerOrphanedTable(slug, options) {
		const tableName = this.getTableName(slug);
		if (await isMediaUsageCollectionSlugDeleting(this.db, slug)) throw new SchemaError(`Collection "${slug}" is already registered`, "COLLECTION_EXISTS");
		if (!await tableExists(this.db, tableName)) throw new SchemaError(`Table "${tableName}" does not exist`, "TABLE_NOT_FOUND");
		const existing = await this.getCollection(slug);
		if (await isMediaUsageCollectionSlugDeleting(this.db, slug)) throw new SchemaError(`Collection "${slug}" is already registered`, "COLLECTION_EXISTS");
		if (existing && !await canResumeMediaUsageCollectionCapture(this.db, {
			collectionId: existing.id,
			collectionSlug: existing.slug
		})) throw new SchemaError(`Collection "${slug}" is already registered`, "COLLECTION_EXISTS");
		const proposedId = existing?.id ?? ulid$1();
		const label = options?.label || this.slugToLabel(slug);
		let collectionRegistered = false;
		try {
			const capture = await prepareMediaUsageCollectionCapture(this.db, {
				collectionId: proposedId,
				collectionSlug: slug,
				registeredCollectionId: existing?.id
			});
			if (capture.captureRequired) {
				await installPreparedMediaUsageCollectionCapture(this.db, {
					collectionId: capture.collectionId,
					collectionSlug: slug
				});
				await markMediaUsageCollectionCaptureReady(this.db, {
					collectionId: capture.collectionId,
					collectionSlug: slug
				});
			}
			if (!capture.registrationExists) {
				await this.db.insertInto("_emdash_collections").values({
					id: capture.collectionId,
					slug,
					label,
					label_singular: options?.labelSingular ?? null,
					description: options?.description ?? null,
					icon: null,
					supports: JSON.stringify([]),
					source: "discovered",
					has_seo: 0,
					url_pattern: null
				}).execute();
				collectionRegistered = true;
			}
			if (capture.captureRequired) await finalizeMediaUsageCollectionCapture(this.db, {
				collectionId: capture.collectionId,
				collectionSlug: slug
			});
			const collection = await this.getCollection(slug);
			if (!collection) throw new SchemaError("Failed to register orphaned table", "REGISTER_FAILED");
			await markContentMediaUsageCollectionStaleSafely(this.db, slug, "CONTENT_USAGE_STALE");
			this.notifyTypegen();
			return collection;
		} catch (error) {
			if (collectionRegistered) await markContentMediaUsageCollectionStaleSafely(this.db, slug, "CONTENT_USAGE_STALE");
			throw error;
		}
	}
	/**
	* Convert slug to human-readable label
	*/
	slugToLabel(slug) {
		return slug.replace(UNDERSCORE_PATTERN, " ").replace(WORD_BOUNDARY_PATTERN, (c) => c.toUpperCase());
	}
};
// node_modules/emdash/src/schema/query.ts
/**
* Get collection metadata with an explicit db handle.
*
* @internal Use `getCollectionInfo()` in templates. This variant is for
* routes that already have a database handle.
*/
async function getCollectionInfoWithDb(db, slug) {
	return new SchemaRegistry(db).getCollection(slug);
}
// node_modules/emdash/src/seo/hreflang.ts
var ABSOLUTE_URL_RE = /^https?:\/\//i;
/**
* IDs of variants flagged `noindex` in the SEO panel. Entries without
* an `_emdash_seo` row are indexable by default (same as the sitemap).
* The id list is bounded by the number of configured locales, so no
* chunking is needed.
*/
async function findNoindexIds(db, collection, ids) {
	if (ids.length === 0) return /* @__PURE__ */ new Set();
	const rows = await db.selectFrom("_emdash_seo").select("content_id").where("collection", "=", collection).where("content_id", "in", ids).where("seo_no_index", "=", 1).execute();
	return new Set(rows.map((r) => r.content_id));
}
/**
* Resolve hreflang alternates for a content entry.
*
* @example
* ```astro
* ---
* import { getHreflangAlternates } from "emdash";
*
* const alternates = await getHreflangAlternates("posts", entry.data.id, {
*   siteUrl: Astro.url.origin,
* });
* ---
* <head>
*   {alternates.map((a) => <link rel="alternate" hreflang={a.hreflang} href={a.href} />)}
* </head>
* ```
*/
async function getHreflangAlternates(collection, entryId, options = {}) {
	if (!isI18nEnabled()) return [];
	const key = `hreflang:${collection}:${entryId}:${options.siteUrl ?? ""}:${options.trailingSlash ?? "ignore"}`;
	return requestCached(key, async () => {
		const { getDb } = await import("./loader_Bqk0U43c.mjs");
		return getHreflangAlternatesWithDb(await getDb(), collection, entryId, options);
	});
}
/**
* Resolve hreflang alternates with an explicit db handle.
*
* @internal Use `getHreflangAlternates()` in templates. This variant is
* for routes/components that already have a database handle.
*/
async function getHreflangAlternatesWithDb(db, collection, entryId, options = {}) {
	if (!isI18nEnabled()) return [];
	let siteUrl = options.siteUrl;
	if (!siteUrl) siteUrl = (await getSiteSettingsWithDb(db)).url;
	if (!siteUrl || !ABSOLUTE_URL_RE.test(siteUrl) || !URL.canParse(siteUrl)) return [];
	siteUrl = withBasePath(siteUrl, "/");
	const repo = new ContentRepository(db);
	const item = await repo.findByIdOrSlug(collection, entryId);
	if (!item) return [];
	const group = item.translationGroup || item.id;
	let variants = await repo.findTranslations(collection, group);
	if (variants.length === 0) variants = [item];
	let published = variants.filter((v) => v.status === "published");
	if (published.length === 0) return [];
	const noindexIds = await findNoindexIds(db, collection, published.map((v) => v.id));
	if (noindexIds.has(item.id)) return [];
	published = published.filter((v) => !noindexIds.has(v.id));
	const urlPattern = (await getCollectionInfoWithDb(db, collection))?.urlPattern ?? null;
	const resolved = [];
	for (const variant of published) {
		const locale = variant.locale || "en";
		const path = await resolveLocalizedContentRoutePath({
			pattern: urlPattern,
			collection,
			slug: variant.slug || variant.id,
			id: variant.id,
			date: variant.publishedAt,
			locale,
			trailingSlash: options.trailingSlash
		});
		if (path === null) continue;
		resolved.push({
			locale,
			href: `${siteUrl}${path}`
		});
	}
	if (resolved.length === 0) return [];
	resolved.sort((a, b) => a.locale.localeCompare(b.locale));
	const alternates = resolved.map((r) => ({
		hreflang: r.locale,
		href: r.href
	}));
	const defaultLocale = getI18nConfig()?.defaultLocale;
	const xDefault = resolved.find((r) => r.locale === defaultLocale) ?? resolved[0];
	if (xDefault) alternates.push({
		hreflang: "x-default",
		href: xDefault.href
	});
	return alternates;
}
// node_modules/emdash/src/components/EmDashHead.astro
createAstro("https://apps.tudonofree.com");
var $$EmDashHead = createComponent(async ($$result, $$props, $$slots) => {
	const Astro = $$result.createAstro($$props, $$slots);
	Astro.self = $$EmDashHead;
	const { page } = Astro.props;
	const runtime = getPageRuntime(Astro.locals);
	let metadataHtml = "";
	let siteIdentityHtml = "";
	let fragmentsHtml = "";
	let jsonLdScripts = [];
	if (runtime) {
		const siteSettings = await getSiteSettings();
		const siteUrl = page.siteUrl || siteSettings.url || (URL.canParse(page.url) ? new URL(page.url).origin : "");
		const resolvedPage = await resolveSeoPanelPage(page, siteUrl);
		const [pluginContributions, fragments] = await Promise.all([runtime.collectPageMetadata(resolvedPage), runtime.collectPageFragments(resolvedPage)]);
		const baseContributions = generateBaseSeoContributions(resolvedPage, absolutizeMediaUrl(siteSettings.seo?.defaultOgImage?.url, siteSettings.url, resolvedPage));
		let hreflangContributions = [];
		if (page.content && isI18nEnabled()) hreflangContributions = (await getHreflangAlternates(page.content.collection, page.content.id, {
			siteUrl,
			trailingSlash: config_default?.trailingSlash
		})).map((a) => ({
			kind: "link",
			rel: "alternate",
			href: a.href,
			hreflang: a.hreflang
		}));
		const siteContributions = generateSiteSeoContributions(siteSettings.seo);
		const resolved = resolvePageMetadata([
			...siteSettings.staging ? [{
				kind: "meta",
				name: "robots",
				content: "noindex, nofollow"
			}] : [],
			...pluginContributions,
			...siteContributions,
			...baseContributions,
			...hreflangContributions
		]);
		jsonLdScripts = resolved.jsonld;
		metadataHtml = renderPageMetadata(resolved, { includeJsonLd: false });
		siteIdentityHtml = renderSiteIdentity({ favicon: siteSettings.favicon });
		fragmentsHtml = renderFragments(fragments, "head");
	} else {
		const resolved = resolvePageMetadata(generateBaseSeoContributions(page));
		jsonLdScripts = resolved.jsonld;
		metadataHtml = renderPageMetadata(resolved, { includeJsonLd: false });
	}
	await registerJsonLdCspHashes(config_default.astroCspEnabled === true, () => Astro.csp, jsonLdScripts);
	return renderTemplate`${renderComponent($$result, "Fragment", Fragment, {}, { "default": async ($$result) => renderTemplate`${unescapeHTML(metadataHtml)}` })}${jsonLdScripts.map(({ json }) => renderTemplate`${renderComponent($$result, "JsonLdScript", $$JsonLdScript, { "json": json })}`)}${renderComponent($$result, "Fragment", Fragment, {}, { "default": async ($$result) => renderTemplate`${unescapeHTML(siteIdentityHtml)}` })}${renderComponent($$result, "Fragment", Fragment, {}, { "default": async ($$result) => renderTemplate`${unescapeHTML(fragmentsHtml)}` })}`;
}, "/Users/mac/Documents/Projects/lifestyle/mkt/tudonofree/site/node_modules/emdash/src/components/EmDashHead.astro", void 0);
// node_modules/emdash/src/components/EmDashBodyStart.astro
createAstro("https://apps.tudonofree.com");
var $$EmDashBodyStart = createComponent(async ($$result, $$props, $$slots) => {
	const Astro = $$result.createAstro($$props, $$slots);
	Astro.self = $$EmDashBodyStart;
	const { page } = Astro.props;
	const runtime = getPageRuntime(Astro.locals);
	let html = "";
	if (runtime) html = renderFragments(await runtime.collectPageFragments(await resolveSeoPanelPage(page)), "body:start");
	return renderTemplate`${renderComponent($$result, "Fragment", Fragment, {}, { "default": async ($$result) => renderTemplate`${unescapeHTML(html)}` })}`;
}, "/Users/mac/Documents/Projects/lifestyle/mkt/tudonofree/site/node_modules/emdash/src/components/EmDashBodyStart.astro", void 0);
// node_modules/emdash/src/components/EmDashBodyEnd.astro
createAstro("https://apps.tudonofree.com");
var $$EmDashBodyEnd = createComponent(async ($$result, $$props, $$slots) => {
	const Astro = $$result.createAstro($$props, $$slots);
	Astro.self = $$EmDashBodyEnd;
	const { page } = Astro.props;
	const runtime = getPageRuntime(Astro.locals);
	let html = "";
	if (runtime) html = renderFragments(await runtime.collectPageFragments(await resolveSeoPanelPage(page)), "body:end");
	return renderTemplate`${renderComponent($$result, "Fragment", Fragment, {}, { "default": async ($$result) => renderTemplate`${unescapeHTML(html)}` })}`;
}, "/Users/mac/Documents/Projects/lifestyle/mkt/tudonofree/site/node_modules/emdash/src/components/EmDashBodyEnd.astro", void 0);
// node_modules/emdash/src/components/index.ts
/**
* Pre-configured components for EmDash Portable Text content
*
* Includes renderers for:
* - Block styles: paragraph, h1..h6, blockquote — with `textAlign` honoured
*   as a WordPress-style `has-text-align-{value}` class (#1201)
* - Block types: image, code, embed, gallery, columns, break, htmlBlock, iframe,
*   video, table, button, buttons, cover, file, pullquote
* - Marks: superscript, subscript, underline, strike-through, link
*/
var emdashComponents = {
	block: $$Block,
	list: { number: $$OrderedList },
	type: {
		blockquoteGroup: $$BlockquoteGroup,
		image: $$Image,
		code: $$Code,
		embed: $$Embed,
		gallery: $$Gallery,
		columns: $$Columns,
		break: $$Break,
		htmlBlock: $$HtmlBlock,
		iframe: $$Iframe,
		video: $$Video,
		table: $$Table,
		button: $$Button,
		buttons: $$Buttons,
		cover: $$Cover,
		file: $$File,
		pullquote: $$Pullquote
	},
	mark: emdashMarkComponents
};
export { $$PortableText as t };
