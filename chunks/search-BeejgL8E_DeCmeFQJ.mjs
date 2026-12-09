globalThis.process ??= {};
globalThis.process.env ??= {};
import { d as isSqlite } from "./dialect-helpers-4AEEkN4w_JmGahHDj.mjs";
import { t as apiError } from "./error-DrLQblU6_CK_nxkYI.mjs";
// node_modules/emdash/dist/search-BeejgL8E.mjs
function requireSearchSupport(db) {
	if (isSqlite(db)) return null;
	return apiError("SEARCH_UNAVAILABLE", "Built-in search is unavailable on PostgreSQL, including Hyperdrive. Search requires SQLite, D1, or libSQL with FTS5 support.", 503);
}
export { requireSearchSupport as t };
