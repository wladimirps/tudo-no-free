globalThis.process ??= {};
globalThis.process.env ??= {};
// node_modules/@emdash-cms/admin/dist/locales-BLTJFG7P.js
/**
* All locales that have (or should have) a PO catalog.
* First entry is the source/default locale.
*/
var LOCALES = [
	{
		code: "en",
		label: "English",
		enabled: true
	},
	{
		code: "ar",
		label: "العربية",
		enabled: true,
		dir: "rtl",
		dateLocale: () => import("./ar_PmkZkdaj.mjs").then((m) => m.ar)
	},
	{
		code: "eu",
		label: "Euskara",
		enabled: true,
		dateLocale: () => import("./eu_DSM9fA6D.mjs").then((m) => m.eu)
	},
	{
		code: "bn",
		label: "বাংলা",
		enabled: true,
		dateLocale: () => import("./bn_CuNYPc70.mjs").then((m) => m.bn)
	},
	{
		code: "ca",
		label: "Català",
		enabled: true,
		dateLocale: () => import("./ca_CaN01f6E.mjs").then((m) => m.ca)
	},
	{
		code: "zh-CN",
		label: "简体中文",
		enabled: true,
		dateLocale: () => import("./zh-CN_BdNYZx35.mjs").then((m) => m.zhCN)
	},
	{
		code: "zh-TW",
		label: "繁體中文",
		enabled: true,
		dateLocale: () => import("./zh-TW_i4Eu91a-.mjs").then((m) => m.zhTW)
	},
	{
		code: "hr",
		label: "Hrvatski",
		enabled: true,
		dateLocale: () => import("./hr_aSsGYVc0.mjs").then((m) => m.hr)
	},
	{
		code: "cs",
		label: "Čeština",
		enabled: true,
		dateLocale: () => import("./cs_Z2CThjgE.mjs").then((m) => m.cs)
	},
	{
		code: "da",
		label: "Dansk",
		enabled: true,
		dateLocale: () => import("./da_CgurNDdG.mjs").then((m) => m.da)
	},
	{
		code: "nl",
		label: "Nederlands",
		enabled: true,
		dateLocale: () => import("./nl_DXwSvnyg.mjs").then((m) => m.nl)
	},
	{
		code: "en-GB",
		label: "English (UK)",
		enabled: true,
		dateLocale: () => import("./en-GB_Ar0KXdKF.mjs").then((m) => m.enGB)
	},
	{
		code: "fa",
		label: "فارسی",
		enabled: true,
		dir: "rtl",
		dateLocale: () => import("./fa-IR_BNgQtQ6P.mjs").then((m) => m.faIR)
	},
	{
		code: "fr",
		label: "Français",
		enabled: true,
		dateLocale: () => import("./fr_DaAa6aMS.mjs").then((m) => m.fr)
	},
	{
		code: "ka",
		label: "ქართული",
		enabled: true,
		dateLocale: () => import("./ka_BCuhwuRT.mjs").then((m) => m.ka)
	},
	{
		code: "de",
		label: "Deutsch",
		enabled: true,
		dateLocale: () => import("./de_Cub9IR1Z.mjs").then((m) => m.de)
	},
	{
		code: "el",
		label: "Ελληνικά",
		enabled: false,
		dateLocale: () => import("./el_c0D9Onkv.mjs").then((m) => m.el)
	},
	{
		code: "he",
		label: "עברית",
		enabled: true,
		dir: "rtl",
		dateLocale: () => import("./he_BLRQtF0a.mjs").then((m) => m.he)
	},
	{
		code: "hi",
		label: "हिन्दी",
		enabled: true,
		dateLocale: () => import("./hi_Bia-lxz8.mjs").then((m) => m.hi)
	},
	{
		code: "hu",
		label: "Magyar",
		enabled: true,
		dateLocale: () => import("./hu_DF_wlvQr.mjs").then((m) => m.hu)
	},
	{
		code: "id",
		label: "Bahasa Indonesia",
		enabled: true,
		dateLocale: () => import("./id_CJeGCtKS.mjs").then((m) => m.id)
	},
	{
		code: "it",
		label: "Italiano",
		enabled: true,
		dateLocale: () => import("./it_YjiTEJxV.mjs").then((m) => m.it)
	},
	{
		code: "ja",
		label: "日本語",
		enabled: true,
		dateLocale: () => import("./ja_BXen-I2o.mjs").then((m) => m.ja)
	},
	{
		code: "ko",
		label: "한국어",
		enabled: false,
		dateLocale: () => import("./ko_DSi2n9uX.mjs").then((m) => m.ko)
	},
	{
		code: "lt",
		label: "Lietuvių",
		enabled: true,
		dateLocale: () => import("./lt_BVL5YvBJ.mjs").then((m) => m.lt)
	},
	{
		code: "nb",
		label: "Norsk bokmål",
		enabled: true,
		dateLocale: () => import("./nb_C8p5ydMk.mjs").then((m) => m.nb)
	},
	{
		code: "pl",
		label: "Polski",
		enabled: true,
		dateLocale: () => import("./pl_D32DaAmM.mjs").then((m) => m.pl)
	},
	{
		code: "pt-BR",
		label: "Português (Brasil)",
		enabled: true,
		dateLocale: () => import("./pt-BR_839PV45P.mjs").then((m) => m.ptBR)
	},
	{
		code: "pt-PT",
		label: "Português (Portugal)",
		enabled: true,
		dateLocale: () => import("./pt_DWJLFYfg.mjs").then((m) => m.pt)
	},
	{
		code: "ru",
		label: "Русский",
		enabled: true,
		dateLocale: () => import("./ru_CLZoxDzu.mjs").then((m) => m.ru)
	},
	{
		code: "sr-Latn",
		label: "Srpski",
		enabled: true,
		dateLocale: () => import("./sr-Latn_BiJS2cb1.mjs").then((m) => m.srLatn)
	},
	{
		code: "es-419",
		label: "Español (Latinoamérica)",
		enabled: true,
		dateLocale: () => import("./es_BGE5GhaC.mjs").then((m) => m.es)
	},
	{
		code: "es-ES",
		label: "Español (España)",
		enabled: true,
		dateLocale: () => import("./es_BGE5GhaC.mjs").then((m) => m.es)
	},
	{
		code: "sv",
		label: "Svenska",
		enabled: true,
		dateLocale: () => import("./sv_DLO2tCT2.mjs").then((m) => m.sv)
	},
	{
		code: "th",
		label: "ไทย",
		enabled: true,
		dateLocale: () => import("./th_CX8yX7UH.mjs").then((m) => m.th)
	},
	{
		code: "tr",
		label: "Türkçe",
		enabled: true,
		dateLocale: () => import("./tr_B4aSRhTX.mjs").then((m) => m.tr)
	},
	{
		code: "uk",
		label: "Українська",
		enabled: true,
		dateLocale: () => import("./uk_CjmD7qBL.mjs").then((m) => m.uk)
	},
	{
		code: "vi",
		label: "Tiếng Việt",
		enabled: true,
		dateLocale: () => import("./vi_CG-ZEmSw.mjs").then((m) => m.vi)
	},
	{
		code: "pseudo",
		label: "Pseudo",
		enabled: false
	}
];
/** The source locale (first entry). */
var SOURCE_LOCALE = LOCALES[0];
LOCALES.map((l) => l.code);
LOCALES.slice(1);
/** Locales enabled in the admin UI. */
var ENABLED_LOCALES = LOCALES.filter((l) => l.enabled);
// node_modules/@emdash-cms/admin/dist/locales/config.js
/**
* Locale configuration for the admin UI runtime.
*
* Locale definitions are in `./locales.ts` -- the single source of truth
* shared by this file, lingui.config.ts and lunaria.config.ts.
*/
function isValidLocale(code) {
	try {
		return new Intl.Locale(code).baseName !== "";
	} catch {
		return false;
	}
}
function isAllowedLocale(code) {
	return true;
}
/** Available locales at runtime, validated against BCP 47. */
var SUPPORTED_LOCALES = [...ENABLED_LOCALES.filter((l) => isValidLocale(l.code) && isAllowedLocale(l.code)), ...[]];
var SUPPORTED_LOCALE_CODES = new Set(SUPPORTED_LOCALES.map((l) => l.code));
var DEFAULT_LOCALE = SOURCE_LOCALE.code;
/** Maps base language codes to supported locales (e.g. "pt" -> "pt-BR"). */
var BASE_LANGUAGE_MAP = /* @__PURE__ */ new Map();
/** Maps script codes to supported locales (e.g. "zh-Hant" -> "zh-TW", "zh-Hans" -> "zh-CN"). */
var SCRIPT_LANGUAGE_MAP = /* @__PURE__ */ new Map();
for (const l of SUPPORTED_LOCALES) {
	const base = l.code.split("-")[0].toLowerCase();
	if (!BASE_LANGUAGE_MAP.has(base)) BASE_LANGUAGE_MAP.set(base, l.code);
	const maximized = new Intl.Locale(l.code).maximize();
	if (maximized.script) {
		const scriptKey = `${maximized.language}-${maximized.script}`.toLowerCase();
		if (!SCRIPT_LANGUAGE_MAP.has(scriptKey)) SCRIPT_LANGUAGE_MAP.set(scriptKey, l.code);
	}
}
/**
* Find the best matching supported locale for a BCP 47 tag.
* Canonicalizes via Intl.Locale so case differences (e.g. "pt-br" vs "pt-BR")
* don't prevent matching. Supports script codes (zh-Hant -> zh-TW, zh-Hans -> zh-CN)
* and falls back to base language (pt-PT -> pt-BR).
*/
function matchLocale(tag) {
	const trimmed = tag.trim();
	if (!trimmed) return void 0;
	let canonical;
	try {
		canonical = new Intl.Locale(trimmed).baseName;
	} catch {
		return;
	}
	if (SUPPORTED_LOCALE_CODES.has(canonical)) return canonical;
	const locale = new Intl.Locale(trimmed);
	if (locale.script) {
		const scriptKey = `${locale.language}-${locale.script}`.toLowerCase();
		const scriptMatch = SCRIPT_LANGUAGE_MAP.get(scriptKey);
		if (scriptMatch) return scriptMatch;
	}
	const base = canonical.split("-")[0].toLowerCase();
	return BASE_LANGUAGE_MAP.get(base);
}
new Map(SUPPORTED_LOCALES.map((l) => [l.code.toLowerCase(), l.label]));
var LOCALE_DIRS = new Map(SUPPORTED_LOCALES.map((l) => [l.code, l.dir]));
/** Get the text direction for a locale code. Defaults to "ltr" if not specified. */
function getLocaleDir(code) {
	return LOCALE_DIRS.get(code) ?? "ltr";
}
var LOCALE_COOKIE_RE = /(?:^|;\s*)emdash-locale=([^;]+)/;
/**
* Resolve the admin locale from a Request.
* Priority: emdash-locale cookie -> Accept-Language -> DEFAULT_LOCALE.
*/
function resolveLocale(request) {
	const cookieLocale = (request.headers.get("cookie") ?? "").match(LOCALE_COOKIE_RE)?.[1]?.trim() ?? "";
	if (SUPPORTED_LOCALE_CODES.has(cookieLocale)) return cookieLocale;
	const acceptLang = request.headers.get("accept-language") ?? "";
	for (const entry of acceptLang.split(",")) {
		const matched = matchLocale(entry.split(";")[0].trim());
		if (matched) return matched;
	}
	return DEFAULT_LOCALE;
}
// node_modules/@emdash-cms/admin/dist/loadMessages-Bnozh36S.js
var LOCALE_LOADERS = /* @__PURE__ */ Object.assign({
	"./ar/messages.mjs": () => import("./messages-DTzEOHBD_CjJYaMGy.mjs"),
	"./bn/messages.mjs": () => import("./messages-CxeISZgT_BuQfNfE0.mjs"),
	"./ca/messages.mjs": () => import("./messages-9KBiXn1E_Y7NsOMtG.mjs"),
	"./cs/messages.mjs": () => import("./messages-PsFAZ8m8_OuG1YIrs.mjs"),
	"./da/messages.mjs": () => import("./messages-B_qnJkbn_C-7_YP8h.mjs"),
	"./de/messages.mjs": () => import("./messages-DT8Rnk9H_DzjZByrG.mjs"),
	"./el/messages.mjs": () => import("./messages-HyQ4dNv-_BGVtc8ZR.mjs"),
	"./en/messages.mjs": () => import("./messages-B6LFMDFd_C5N6ChGT.mjs"),
	"./en-GB/messages.mjs": () => import("./messages-CB5R4So-_CwV_ZWL6.mjs"),
	"./es-419/messages.mjs": () => import("./messages-Ohn8BAKV_Bx0q14WJ.mjs"),
	"./es-ES/messages.mjs": () => import("./messages-BUqsWvNm_zJdC-MoJ.mjs"),
	"./eu/messages.mjs": () => import("./messages-tbIqcI3F_DoGggU7q.mjs"),
	"./fa/messages.mjs": () => import("./messages-KJX_m6L9_D_Hk6JmO.mjs"),
	"./fr/messages.mjs": () => import("./messages-os6soWZA_nT6VNEHS.mjs"),
	"./he/messages.mjs": () => import("./messages-CVPZqV8c_B4lckvgR.mjs"),
	"./hi/messages.mjs": () => import("./messages-66ay7qbd_7mCjdSQ-.mjs"),
	"./hr/messages.mjs": () => import("./messages-DMyPE-a5_B9M3kulJ.mjs"),
	"./hu/messages.mjs": () => import("./messages-Q4cGRVt3_DR55LR7X.mjs"),
	"./id/messages.mjs": () => import("./messages-BUK3DiuR_BNWU0Adt.mjs"),
	"./it/messages.mjs": () => import("./messages-CYP2-VFS_BuymAkT9.mjs"),
	"./ja/messages.mjs": () => import("./messages-C2Wk47Jq_BykJBtuh.mjs"),
	"./ka/messages.mjs": () => import("./messages-CHEsyvAM_BFwl8-rX.mjs"),
	"./ko/messages.mjs": () => import("./messages-DSyg134o_BxazSJZG.mjs"),
	"./lt/messages.mjs": () => import("./messages-DCSG1tHW_TWduhcTZ.mjs"),
	"./nb/messages.mjs": () => import("./messages-C8D-VGbS_CfnZoTlD.mjs"),
	"./nl/messages.mjs": () => import("./messages-_W6CrK23_C8SOm_sf.mjs"),
	"./pl/messages.mjs": () => import("./messages-DtZPSOjk_BI6Ffpq0.mjs"),
	"./pseudo/messages.mjs": () => import("./messages-BsEmEyqS_DN4r2Gsy.mjs"),
	"./pt-BR/messages.mjs": () => import("./messages-CaBsdmfe_BFTFNUwa.mjs"),
	"./pt-PT/messages.mjs": () => import("./messages-BQDgO3Fs_C97gesCe.mjs"),
	"./ru/messages.mjs": () => import("./messages-Dkus5SgH_CqKf3sjf.mjs"),
	"./sr-Latn/messages.mjs": () => import("./messages-CqLI49Fl_Cwu0M7pL.mjs"),
	"./sv/messages.mjs": () => import("./messages-DWBoey_W_fFAsU3sz.mjs"),
	"./th/messages.mjs": () => import("./messages-XlIwIUpJ_CPsGV5IH.mjs"),
	"./tr/messages.mjs": () => import("./messages-D8kIl40j_D6_yX6cq.mjs"),
	"./uk/messages.mjs": () => import("./messages-_0RbI6pW_OvlYrXVN.mjs"),
	"./vi/messages.mjs": () => import("./messages-t9Jc70lL_RLS-CQCx.mjs"),
	"./zh-CN/messages.mjs": () => import("./messages-cTm1DIhG_OD5OWbVl.mjs"),
	"./zh-TW/messages.mjs": () => import("./messages-D2QCxchm_5zJQQe7u.mjs")
});
async function loadMessages(locale) {
	const key = `./${locale}/messages.mjs`;
	const fallbackKey = `./${DEFAULT_LOCALE}/messages.mjs`;
	const loader = LOCALE_LOADERS[key] ?? LOCALE_LOADERS[fallbackKey];
	if (!loader) throw new Error(`No locale catalog found for "${locale}" or "${DEFAULT_LOCALE}". Run \`pnpm locale:compile\` to generate catalogs.`);
	const { messages } = await loader();
	return messages;
}
export { resolveLocale as a, matchLocale as i, DEFAULT_LOCALE as n, getLocaleDir as r, loadMessages as t };
