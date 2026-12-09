globalThis.process ??= {};
globalThis.process.env ??= {};
import { F as unknown, M as string, T as object, k as record, w as number } from "./schemas_DgbRFmg0.mjs";
import { t as slugify } from "./slugify_DopFUXMd.mjs";
import { o as ulid } from "./browser_BD95xKNi.mjs";
import "./portable-text-table_C153N6cB.mjs";
import { i as Node, r as Mark, t as Extension } from "./dist_DlUKIsdh.mjs";
import { t as gutenbergToPortableText } from "./dist_B1iZ_-nS.mjs";
// node_modules/emdash/dist/index.mjs
var mediaSchema = object({
	id: string(),
	src: string().optional(),
	alt: string().optional(),
	caption: string().optional(),
	width: number().optional(),
	height: number().optional(),
	filename: string().optional(),
	mimeType: string().optional(),
	blurhash: string().optional(),
	dominantColor: string().optional(),
	focalX: number().optional(),
	focalY: number().optional(),
	provider: string().optional(),
	previewUrl: string().optional(),
	meta: record(string(), unknown()).optional()
});
mediaSchema.extend({ darkVariant: mediaSchema.optional() });
object({
	_type: string(),
	_key: string()
}).loose();
var PORTABLE_TEXT_BLOCK_NODE = "emdashPortableTextBlock";
var PORTABLE_TEXT_BLOCK_ATTR = "emdashPortableTextBlock";
var PORTABLE_TEXT_KEY_ATTR = "emdashPortableTextKey";
var PORTABLE_TEXT_SPAN_MARK = "emdashPortableTextSpan";
function isRecord(value) {
	return typeof value === "object" && value !== null && !Array.isArray(value);
}
function portableTextBlockFromAttrs(attrs) {
	const block = attrs?.[PORTABLE_TEXT_BLOCK_ATTR];
	if (!isRecord(block) || typeof block._type !== "string" || typeof block._key !== "string") return;
	return {
		...block,
		_type: block._type,
		_key: block._key
	};
}
Extension.create({
	name: "emdashPortableTextIdentity",
	addGlobalAttributes() {
		const hiddenAttribute = {
			default: null,
			rendered: false
		};
		return [{
			types: [
				"paragraph",
				"heading",
				"blockquote",
				"codeBlock",
				"htmlBlock",
				"iframeBlock",
				"image",
				"videoBlock",
				"horizontalRule",
				"gallery",
				PORTABLE_TEXT_BLOCK_NODE
			],
			attributes: { [PORTABLE_TEXT_KEY_ATTR]: hiddenAttribute }
		}];
	}
}), Mark.create({
	name: PORTABLE_TEXT_SPAN_MARK,
	inclusive: false,
	spanning: false,
	addAttributes() {
		return {
			key: {
				default: null,
				rendered: false
			},
			markDefs: {
				default: [],
				rendered: false
			}
		};
	},
	parseHTML() {
		return [];
	},
	renderHTML() {
		return ["span", 0];
	}
}), Node.create({
	name: PORTABLE_TEXT_BLOCK_NODE,
	group: "block",
	atom: true,
	selectable: true,
	draggable: true,
	addAttributes() {
		return { [PORTABLE_TEXT_BLOCK_ATTR]: {
			default: null,
			rendered: false
		} };
	},
	parseHTML() {
		return [{ tag: "div[data-emdash-portable-text-block]" }];
	},
	renderHTML({ node }) {
		const blockType = portableTextBlockFromAttrs(node.attrs)?._type ?? "unknown";
		return [
			"div",
			{
				"data-emdash-portable-text-block": blockType,
				contenteditable: "false"
			},
			`[Unknown block type: ${blockType}]`
		];
	}
});
/**
* Error thrown when attempting to use sandboxing on an unsupported platform.
*/
var SandboxNotAvailableError = class extends Error {
	constructor() {
		super("Plugin sandboxing is not available. Configure a sandbox runner: use @emdash-cms/cloudflare/sandbox on Cloudflare, or @emdash-cms/sandbox-workerd/sandbox on Node.js (requires workerd). Without sandboxing, use trusted plugins (from config) instead.");
		this.name = "SandboxNotAvailableError";
	}
};
/**
* No-op sandbox runner for platforms without isolation support.
*
* - `isAvailable()` returns false
* - `load()` throws SandboxNotAvailableError
* - `terminateAll()` is a no-op
*
* This is the default runner when no platform adapter is configured.
*/
var NoopSandboxRunner = class {
	/**
	* Always returns false - sandboxing is not available.
	*/
	isAvailable() {
		return false;
	}
	/**
	* Always returns false - no sandbox runtime to be healthy.
	*/
	isHealthy() {
		return false;
	}
	/**
	* Always throws - can't load sandboxed plugins without isolation.
	*/
	async load(_manifest, _code) {
		throw new SandboxNotAvailableError();
	}
	/**
	* No-op - sandboxing not available, email callback is irrelevant.
	*/
	setEmailSend() {}
	/**
	* No-op - nothing to terminate.
	*/
	async terminateAll() {}
};
/**
* Create a no-op sandbox runner.
* This is used as the default when no platform adapter is configured.
*/
function createNoopSandboxRunner(_options) {
	return new NoopSandboxRunner();
}
/**
* Import reusable blocks (wp_block post type) from WXR as sections
*
* @param posts - All posts from WXR (will filter to wp_block)
* @param db - Database connection
* @returns Import result with counts
*/
async function importReusableBlocksAsSections(posts, db) {
	const result = {
		sectionsCreated: 0,
		sectionsSkipped: 0,
		errors: []
	};
	const reusableBlocks = posts.filter((post) => post.postType === "wp_block");
	if (reusableBlocks.length === 0) return result;
	for (const block of reusableBlocks) try {
		const slug = block.postName || slugify(block.title || `block-${block.id || Date.now()}`);
		if (await db.selectFrom("_emdash_sections").select("id").where("slug", "=", slug).executeTakeFirst()) {
			result.sectionsSkipped++;
			continue;
		}
		const content = block.content ? gutenbergToPortableText(block.content) : [];
		const id = ulid();
		const now = (/* @__PURE__ */ new Date()).toISOString();
		await db.insertInto("_emdash_sections").values({
			id,
			slug,
			title: block.title || "Untitled Block",
			description: null,
			keywords: null,
			content: JSON.stringify(content),
			preview_media_id: null,
			source: "import",
			theme_id: null,
			created_at: now,
			updated_at: now
		}).execute();
		result.sectionsCreated++;
	} catch (error) {
		result.errors.push({
			title: block.title || "Untitled Block",
			error: error instanceof Error ? error.message : String(error)
		});
	}
	return result;
}
export { importReusableBlocksAsSections as n, createNoopSandboxRunner as t };
