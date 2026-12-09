globalThis.process ??= {};
globalThis.process.env ??= {};
import { A as tableExists, D as isPostgres, F as after, I as getRequestContext, M as validateIdentifier, _ as InvalidCursorError, b as encodeCursor, j as textPosition, y as decodeCursor } from "./query_DB-puBcY.mjs";
import { t as sql } from "./dist_BVTj6gZf.mjs";
import { o as ulid } from "./browser_BD95xKNi.mjs";
import { m as chunks, n as peekRequestCache, o as cachedQuery, r as requestCached } from "./request-cache_Dk5cst0n.mjs";
import { t as withTransaction } from "./transaction_DmO_h2mR.mjs";
import { g as singleFlightCached, h as invalidateSingleFlightCache, m as createSingleFlightCache, u as getDb } from "./loader_DMCXCQAF.mjs";
// node_modules/emdash/src/plugins/conditional-storage.ts
var MAX_KEY_LENGTH = 1024;
var MAX_REVISION_LENGTH = 128;
var MAX_VALUE_BYTES = 1048576;
function assertStorageKey(key, maxLength = MAX_KEY_LENGTH) {
	if (typeof key !== "string" || key.length === 0 || key.length > maxLength) throw new TypeError(`Storage key must be a nonempty string of at most ${maxLength} characters`);
}
function assertStorageRevision(revision) {
	if (typeof revision !== "string" || revision.length === 0 || revision.length > MAX_REVISION_LENGTH) throw new TypeError("Storage revision must be a nonempty string of at most 128 characters");
}
function serializeConditionalValue(value) {
	const serialized = JSON.stringify(value);
	if (serialized === void 0) throw new TypeError("Storage value must be JSON serializable");
	if (new TextEncoder().encode(serialized).byteLength > MAX_VALUE_BYTES) throw new TypeError("Conditional storage value must not exceed 1 MiB of JSON");
	return serialized;
}
// node_modules/emdash/src/database/repositories/options.ts
function escapeLike$1(value) {
	return value.replaceAll("\\", "\\\\").replaceAll("%", "\\%").replaceAll("_", "\\_");
}
/**
* Options repository for key-value settings storage
*
* Used for site settings, plugin configuration, and other arbitrary key-value data.
* Values are stored as JSON for flexibility.
*/
var OptionsRepository = class {
	db;
	constructor(db) {
		this.db = db;
	}
	/**
	* Get an option value
	*/
	async get(name) {
		const row = await this.db.selectFrom("options").select("value").where("name", "=", name).executeTakeFirst();
		if (!row) return null;
		return JSON.parse(row.value);
	}
	/**
	* Get an option value with a default
	*/
	async getOrDefault(name, defaultValue) {
		return await this.get(name) ?? defaultValue;
	}
	/**
	* Set an option value (creates or updates)
	*/
	async set(name, value) {
		await this.setVersioned(name, value);
	}
	async setVersioned(name, value) {
		const revision = crypto.randomUUID();
		const row = {
			name,
			value: JSON.stringify(value),
			revision
		};
		await this.db.insertInto("options").values(row).onConflict((oc) => oc.column("name").doUpdateSet({
			value: row.value,
			revision: row.revision
		})).execute();
		return revision;
	}
	/**
	* Set an option value only if no row with that name exists. Atomic at the
	* database level via INSERT ... ON CONFLICT DO NOTHING, so concurrent
	* callers can't race past the check.
	*
	* Returns true when the row was inserted, false when a row already
	* existed (regardless of its value — even an empty string or null).
	*/
	async setIfAbsent(name, value) {
		const row = {
			name,
			value: JSON.stringify(value),
			revision: crypto.randomUUID()
		};
		return ((await this.db.insertInto("options").values(row).onConflict((oc) => oc.column("name").doNothing()).executeTakeFirst()).numInsertedOrUpdatedRows ?? 0n) > 0n;
	}
	async getVersioned(name) {
		assertStorageKey(name, 2048);
		const row = await this.db.selectFrom("options").select(["value", "revision"]).where("name", "=", name).executeTakeFirst();
		if (!row) return null;
		return {
			value: JSON.parse(row.value),
			revision: row.revision
		};
	}
	async compareAndSet(name, expectedRevision, value) {
		assertStorageKey(name, 2048);
		if (expectedRevision !== null) assertStorageRevision(expectedRevision);
		const serialized = serializeConditionalValue(value);
		const revision = crypto.randomUUID();
		const row = expectedRevision === null ? await this.db.insertInto("options").values({
			name,
			value: serialized,
			revision
		}).onConflict((oc) => oc.column("name").doNothing()).returning("revision").executeTakeFirst() : await this.db.updateTable("options").set({
			value: serialized,
			revision
		}).where("name", "=", name).where("revision", "=", expectedRevision).returning("revision").executeTakeFirst();
		return row ? {
			applied: true,
			revision: row.revision
		} : { applied: false };
	}
	async compareAndDelete(name, expectedRevision) {
		assertStorageKey(name, 2048);
		assertStorageRevision(expectedRevision);
		return { applied: await this.db.deleteFrom("options").where("name", "=", name).where("revision", "=", expectedRevision).returning("name").executeTakeFirst() !== void 0 };
	}
	/**
	* Delete an option
	*/
	async delete(name) {
		return ((await this.db.deleteFrom("options").where("name", "=", name).executeTakeFirst()).numDeletedRows ?? 0) > 0;
	}
	/**
	* Delete multiple options in one statement.
	*/
	async deleteMany(names) {
		if (names.length === 0) return 0;
		const result = await this.db.deleteFrom("options").where("name", "in", names).executeTakeFirst();
		return Number(result.numDeletedRows ?? 0);
	}
	/**
	* Check if an option exists
	*/
	async exists(name) {
		return !!await this.db.selectFrom("options").select("name").where("name", "=", name).executeTakeFirst();
	}
	/**
	* Get multiple options at once
	*/
	async getMany(names) {
		if (names.length === 0) return /* @__PURE__ */ new Map();
		const rows = await this.db.selectFrom("options").select(["name", "value"]).where("name", "in", names).execute();
		const result = /* @__PURE__ */ new Map();
		for (const row of rows) result.set(row.name, JSON.parse(row.value));
		return result;
	}
	/**
	* Set multiple options at once
	*/
	async setMany(options) {
		const entries = Object.entries(options);
		if (entries.length === 0) return;
		for (const [name, value] of entries) await this.set(name, value);
	}
	/**
	* Get all options (use sparingly)
	*/
	async getAll() {
		const rows = await this.db.selectFrom("options").select(["name", "value"]).execute();
		const result = /* @__PURE__ */ new Map();
		for (const row of rows) result.set(row.name, JSON.parse(row.value));
		return result;
	}
	/**
	* Get all options matching a prefix
	*/
	async getByPrefix(prefix, options = {}) {
		const pattern = `${escapeLike$1(prefix)}%`;
		let query = this.db.selectFrom("options").select(["name", "value"]).where(sql`name LIKE ${pattern} ESCAPE '\\'`).orderBy("name", "asc");
		if (options.limit !== void 0) query = query.limit(Math.max(0, options.limit));
		const rows = await query.execute();
		const result = /* @__PURE__ */ new Map();
		for (const row of rows) result.set(row.name, JSON.parse(row.value));
		return result;
	}
	async getVersionedByPrefix(prefix, options = {}) {
		const pattern = `${escapeLike$1(prefix)}%`;
		let query = this.db.selectFrom("options").select([
			"name",
			"value",
			"revision"
		]).where(sql`name LIKE ${pattern} ESCAPE '\\'`).orderBy("name", "asc");
		if (options.limit !== void 0) query = query.limit(Math.max(0, options.limit));
		const rows = await query.execute();
		const result = /* @__PURE__ */ new Map();
		for (const row of rows) result.set(row.name, {
			value: JSON.parse(row.value),
			revision: row.revision
		});
		return result;
	}
	async countByPrefix(prefix) {
		const pattern = `${escapeLike$1(prefix)}%`;
		const row = await this.db.selectFrom("options").select((eb) => eb.fn.countAll().as("count")).where(sql`name LIKE ${pattern} ESCAPE '\\'`).executeTakeFirst();
		return Number(row?.count ?? 0);
	}
	/**
	* Delete all options matching a prefix
	*/
	async deleteByPrefix(prefix) {
		const pattern = `${escapeLike$1(prefix)}%`;
		const result = await this.db.deleteFrom("options").where(sql`name LIKE ${pattern} ESCAPE '\\'`).executeTakeFirst();
		return Number(result.numDeletedRows ?? 0);
	}
};
// node_modules/emdash/src/media/focal-point.ts
function isFocalCoordinate(value) {
	return typeof value === "number" && Number.isFinite(value) && value >= 0 && value <= 1;
}
function normalizeFocalPoint(focalX, focalY) {
	if (!isFocalCoordinate(focalX) || !isFocalCoordinate(focalY)) return null;
	return {
		focalX,
		focalY
	};
}
function focalPointToObjectPosition(focalX, focalY) {
	const point = normalizeFocalPoint(focalX, focalY);
	if (!point) return void 0;
	return `${Math.round(point.focalX * 1e4) / 100}% ${Math.round(point.focalY * 1e4) / 100}%`;
}
// node_modules/emdash/src/database/json-recordset.ts
function jsonTextValues(db, values) {
	const payload = JSON.stringify([...new Set(values)]);
	return isPostgres(db) ? sql`SELECT value::text AS value FROM jsonb_array_elements_text(${payload}::jsonb) AS value` : sql`SELECT value AS value FROM json_each(${payload})`;
}
// node_modules/emdash/src/media/usage/capture-triggers.ts
var POSTGRES_TRIGGER_FUNCTION = "emdash_media_usage_capture_work";
var POSTGRES_IDENTIFIER_LIMIT = 63;
var CAPTURE_TRIGGER_VERSION = 1;
var OWNED_TRIGGER_PREFIX = "emdash_mu_";
var MAX_OWNED_CAPTURE_TRIGGERS = 100;
var WHITESPACE_PATTERN = /\s+/g;
var TRAILING_SEMICOLON_PATTERN = /;$/;
async function installMediaUsageCaptureTriggers(db, identity, options = {}) {
	const identifiers = await captureIdentifiers(identity);
	if (isPostgres(db)) await installPostgresFunction(db);
	const installedNames = await listOwnedCaptureTriggers(db, identifiers.tableName, 101);
	if (installedNames.length > MAX_OWNED_CAPTURE_TRIGGERS) throw new Error("Media usage capture trigger set exceeds the activation limit");
	if (await hasExactCaptureTriggers(db, identifiers, identity, installedNames)) return;
	await assertCaptureLifecycle(db, identity, ["installing"]);
	const expectedNames = new Set(Object.values(identifiers.triggerNames));
	const retainedNames = new Set(options.replaceExisting === false ? installedNames.filter((name) => expectedNames.has(name)) : []);
	await removeCaptureTriggers(db, identifiers.tableName, installedNames.filter((name) => !retainedNames.has(name)));
	for (const operation of captureOperations) {
		if (retainedNames.has(identifiers.triggerNames[operation])) continue;
		if (isPostgres(db)) await postgresCreateTrigger(db, identifiers.tableName, identifiers.triggerNames[operation], operation, identity);
		else await sqliteCreateTrigger(db, identifiers.tableName, identifiers.triggerNames[operation], operation, identity);
	}
	await assertExpectedTriggerSet(db, identifiers, identity);
}
async function verifyMediaUsageCaptureTriggers(db, identity) {
	const identifiers = await captureIdentifiers(identity);
	if (!await tableExists(db, identifiers.tableName)) return false;
	return hasExactCaptureTriggers(db, identifiers, identity, await listOwnedCaptureTriggers(db, identifiers.tableName, 101));
}
var captureOperations = [
	"insert",
	"update",
	"delete"
];
async function captureIdentifiers(identity) {
	validateIdentifier(identity.collectionSlug, "collection slug");
	const tableName = `ec_${identity.collectionSlug}`;
	validateIdentifier(tableName, "content table");
	const digest = await identityDigest(`${CAPTURE_TRIGGER_VERSION}:${identity.collectionId}:${identity.collectionSlug}`);
	const triggerNames = {
		insert: `emdash_mu_${digest}_ai`,
		update: `emdash_mu_${digest}_au`,
		delete: `emdash_mu_${digest}_ad`
	};
	for (const triggerName of Object.values(triggerNames)) {
		validateIdentifier(triggerName, "media usage trigger");
		if (triggerName.length > POSTGRES_IDENTIFIER_LIMIT) throw new Error(`Media usage trigger name exceeds ${POSTGRES_IDENTIFIER_LIMIT} bytes`);
	}
	return {
		tableName,
		triggerNames
	};
}
async function identityDigest(value) {
	const digest = await crypto.subtle.digest("SHA-256", new TextEncoder().encode(value));
	return Array.from(new Uint8Array(digest).slice(0, 16), (byte) => byte.toString(16).padStart(2, "0")).join("");
}
async function removeCaptureTriggers(db, tableName, triggerNames) {
	for (const triggerName of triggerNames) {
		validateIdentifier(triggerName, "media usage trigger");
		if (isPostgres(db)) await sql`
				DROP TRIGGER IF EXISTS ${sql.ref(triggerName)} ON ${sql.ref(tableName)}
			`.execute(db);
		else await sql`DROP TRIGGER IF EXISTS ${sql.ref(triggerName)}`.execute(db);
	}
}
async function listOwnedCaptureTriggers(db, tableName, limit) {
	const limitClause = limit === void 0 ? sql`` : sql`LIMIT ${limit}`;
	if (isPostgres(db)) return (await sql`
			SELECT trigger.tgname AS name
			FROM pg_trigger AS trigger
			INNER JOIN pg_class AS relation ON relation.oid = trigger.tgrelid
			INNER JOIN pg_namespace AS namespace ON namespace.oid = relation.relnamespace
			WHERE namespace.nspname = current_schema()
				AND relation.relname = ${tableName}
				AND NOT trigger.tgisinternal
				AND left(trigger.tgname, 10) = ${OWNED_TRIGGER_PREFIX}
			${limitClause}
		`.execute(db)).rows.map((row) => row.name);
	return (await sql`
		SELECT name
		FROM sqlite_master
		WHERE type = 'trigger'
			AND tbl_name = ${tableName}
			AND substr(name, 1, 10) = ${OWNED_TRIGGER_PREFIX}
		${limitClause}
	`.execute(db)).rows.map((row) => row.name);
}
async function hasExactCaptureTriggers(db, identifiers, identity, installedNames) {
	const expectedNames = new Set(Object.values(identifiers.triggerNames));
	if (installedNames.length !== expectedNames.size || installedNames.some((name) => !expectedNames.has(name))) return false;
	if (isPostgres(db)) {
		const result = await sql`
			SELECT
				trigger.tgname AS name,
				trigger.tgtype AS trigger_type,
				procedure.proname AS function_name,
				encode(trigger.tgargs, 'hex') AS arguments_hex,
				trigger.tgenabled AS enabled,
				trigger.tgqual IS NOT NULL AS has_when
			FROM pg_trigger AS trigger
			INNER JOIN pg_class AS relation ON relation.oid = trigger.tgrelid
			INNER JOIN pg_namespace AS namespace ON namespace.oid = relation.relnamespace
			INNER JOIN pg_proc AS procedure ON procedure.oid = trigger.tgfoid
			INNER JOIN pg_namespace AS function_namespace ON function_namespace.oid = procedure.pronamespace
			WHERE namespace.nspname = current_schema()
				AND function_namespace.nspname = current_schema()
				AND relation.relname = ${identifiers.tableName}
				AND NOT trigger.tgisinternal
				AND trigger.tgconstraint = 0
				AND NOT trigger.tgdeferrable
				AND NOT trigger.tginitdeferred
				AND trigger.tgattr = ''::int2vector
				AND left(trigger.tgname, 10) = ${OWNED_TRIGGER_PREFIX}
		`.execute(db);
		const expectedArguments = triggerArgumentsHex(identity);
		return captureOperations.every((operation) => {
			const row = result.rows.find((candidate) => candidate.name === identifiers.triggerNames[operation]);
			return row?.function_name === POSTGRES_TRIGGER_FUNCTION && Number(row.trigger_type) === postgresTriggerType(operation) && row.arguments_hex === expectedArguments && row.enabled === "O" && row.has_when === false;
		});
	}
	const result = await sql`
		SELECT name, sql AS definition
		FROM sqlite_master
		WHERE type = 'trigger'
			AND tbl_name = ${identifiers.tableName}
			AND substr(name, 1, 10) = ${OWNED_TRIGGER_PREFIX}
	`.execute(db);
	return captureOperations.every((operation) => {
		const row = result.rows.find((candidate) => candidate.name === identifiers.triggerNames[operation]);
		const contentId = operation === "delete" ? sql`OLD.id` : sql`NEW.id`;
		const expected = sqliteTriggerSql(identifiers.tableName, identifiers.triggerNames[operation], operationSql(operation), contentId, identity).compile(db).sql;
		return row ? normalizeDdl(row.definition) === normalizeDdl(expected) : false;
	});
}
function triggerArgumentsHex(identity) {
	const bytes = new TextEncoder().encode(`${identity.collectionId}\0${identity.collectionSlug}\0`);
	return Array.from(bytes, (byte) => byte.toString(16).padStart(2, "0")).join("");
}
function postgresTriggerType(operation) {
	switch (operation) {
		case "insert": return 5;
		case "update": return 17;
		case "delete": return 9;
	}
}
function normalizeDdl(definition) {
	return definition.replace(WHITESPACE_PATTERN, " ").trim().replace(TRAILING_SEMICOLON_PATTERN, "");
}
async function assertCaptureLifecycle(db, identity, allowedStates) {
	const lifecycle = await db.selectFrom("_emdash_media_usage_index_status").select("capture_state").where("adapter_id", "=", "content-media").where("scope_type", "=", "collection").where("scope_key", "=", identity.collectionSlug).where("collection_id", "=", identity.collectionId).executeTakeFirst();
	if (!lifecycle?.capture_state || !allowedStates.includes(lifecycle.capture_state)) throw new Error("Media usage capture trigger changes require a fenced collection lifecycle");
}
async function assertExpectedTriggerSet(db, identifiers, identity) {
	if (!await hasExactCaptureTriggers(db, identifiers, identity, await listOwnedCaptureTriggers(db, identifiers.tableName, 101))) throw new Error("Media usage capture trigger installation is incomplete");
}
async function installPostgresFunction(db) {
	await sql`
		CREATE OR REPLACE FUNCTION ${sql.ref(POSTGRES_TRIGGER_FUNCTION)}()
		RETURNS trigger
		LANGUAGE plpgsql
		AS $function$
		DECLARE
			v_collection_id text := TG_ARGV[0];
			v_collection_slug text := TG_ARGV[1];
			v_content_id text;
			v_epoch bigint;
			v_now text := to_char(
				clock_timestamp() AT TIME ZONE 'UTC',
				'YYYY-MM-DD"T"HH24:MI:SS.MS"Z"'
			);
		BEGIN
			IF TG_OP = 'DELETE' THEN
				v_content_id := OLD.id;
			ELSE
				v_content_id := NEW.id;
			END IF;

			UPDATE _emdash_media_usage_index_status
			SET change_epoch = change_epoch + 1,
				status = CASE WHEN status = 'complete' THEN 'stale' ELSE status END,
				completed_at = CASE WHEN status = 'complete' THEN NULL ELSE completed_at END,
				updated_at = v_now
			WHERE adapter_id = 'content-media'
				AND scope_type = 'collection'
				AND scope_key = v_collection_slug
				AND collection_id = v_collection_id
				AND capture_state = 'active'
				AND EXISTS (
					SELECT 1
					FROM _emdash_collections AS collection
					WHERE collection.id = v_collection_id
						AND collection.slug = v_collection_slug
				)
			RETURNING change_epoch INTO v_epoch;

			IF NOT FOUND THEN
				RAISE EXCEPTION USING
					ERRCODE = 'P0001',
					MESSAGE = 'media usage capture inactive';
			END IF;

			INSERT INTO _emdash_media_usage_work (
				collection_id,
				collection_slug,
				content_id,
				change_epoch,
				work_version,
				state,
				attempt_count,
				next_attempt_at,
				lease_token,
				lease_expires_at,
				last_attempted_at,
				last_error_code,
				created_at,
				updated_at
			)
			VALUES (
				v_collection_id,
				v_collection_slug,
				v_content_id,
				v_epoch,
				1,
				'pending',
				0,
				v_now,
				NULL,
				NULL,
				NULL,
				NULL,
				v_now,
				v_now
			)
			ON CONFLICT (collection_id, content_id) DO UPDATE SET
				collection_slug = EXCLUDED.collection_slug,
				change_epoch = EXCLUDED.change_epoch,
				work_version = _emdash_media_usage_work.work_version + 1,
				state = 'pending',
				attempt_count = 0,
				next_attempt_at = EXCLUDED.next_attempt_at,
				lease_token = NULL,
				lease_expires_at = NULL,
				last_attempted_at = NULL,
				last_error_code = NULL,
				updated_at = EXCLUDED.updated_at;

			RETURN NULL;
		END;
		$function$
	`.execute(db);
}
async function postgresCreateTrigger(db, tableName, triggerName, operation, identity) {
	await sql`
		CREATE TRIGGER ${sql.ref(triggerName)}
		AFTER ${operationSql(operation)} ON ${sql.ref(tableName)}
		FOR EACH ROW
		EXECUTE FUNCTION ${sql.ref(POSTGRES_TRIGGER_FUNCTION)}(
			${sql.lit(identity.collectionId)},
			${sql.lit(identity.collectionSlug)}
		)
	`.execute(db);
}
async function sqliteCreateTrigger(db, tableName, triggerName, operation, identity) {
	const contentId = operation === "delete" ? sql`OLD.id` : sql`NEW.id`;
	await sqliteTriggerSql(tableName, triggerName, operationSql(operation), contentId, identity).execute(db);
}
function sqliteTriggerSql(tableName, triggerName, operation, contentId, identity) {
	return sql`
		CREATE TRIGGER ${sql.ref(triggerName)}
		AFTER ${operation} ON ${sql.ref(tableName)}
		FOR EACH ROW
		BEGIN
			UPDATE _emdash_media_usage_index_status
			SET change_epoch = change_epoch + 1,
				status = CASE WHEN status = 'complete' THEN 'stale' ELSE status END,
				completed_at = CASE WHEN status = 'complete' THEN NULL ELSE completed_at END,
				updated_at = strftime('%Y-%m-%dT%H:%M:%fZ', 'now')
			WHERE adapter_id = 'content-media'
				AND scope_type = 'collection'
				AND scope_key = ${sql.lit(identity.collectionSlug)}
				AND collection_id = ${sql.lit(identity.collectionId)}
				AND capture_state = 'active'
				AND EXISTS (
					SELECT 1
					FROM _emdash_collections AS collection
					WHERE collection.id = ${sql.lit(identity.collectionId)}
						AND collection.slug = ${sql.lit(identity.collectionSlug)}
				);

			SELECT CASE
				WHEN changes() <> 1 THEN RAISE(ABORT, 'media usage capture inactive')
			END;

			INSERT INTO _emdash_media_usage_work (
				collection_id,
				collection_slug,
				content_id,
				change_epoch,
				work_version,
				state,
				attempt_count,
				next_attempt_at,
				lease_token,
				lease_expires_at,
				last_attempted_at,
				last_error_code,
				created_at,
				updated_at
			)
			SELECT
				${sql.lit(identity.collectionId)},
				${sql.lit(identity.collectionSlug)},
				${contentId},
				change_epoch,
				1,
				'pending',
				0,
				strftime('%Y-%m-%dT%H:%M:%fZ', 'now'),
				NULL,
				NULL,
				NULL,
				NULL,
				strftime('%Y-%m-%dT%H:%M:%fZ', 'now'),
				strftime('%Y-%m-%dT%H:%M:%fZ', 'now')
			FROM _emdash_media_usage_index_status
			WHERE adapter_id = 'content-media'
				AND scope_type = 'collection'
				AND scope_key = ${sql.lit(identity.collectionSlug)}
				AND collection_id = ${sql.lit(identity.collectionId)}
				AND capture_state = 'active'
			ON CONFLICT (collection_id, content_id) DO UPDATE SET
				collection_slug = excluded.collection_slug,
				change_epoch = excluded.change_epoch,
				work_version = _emdash_media_usage_work.work_version + 1,
				state = 'pending',
				attempt_count = 0,
				next_attempt_at = excluded.next_attempt_at,
				lease_token = NULL,
				lease_expires_at = NULL,
				last_attempted_at = NULL,
				last_error_code = NULL,
				updated_at = excluded.updated_at;
		END
	`;
}
function operationSql(operation) {
	switch (operation) {
		case "insert": return sql`INSERT`;
		case "update": return sql`UPDATE`;
		case "delete": return sql`DELETE`;
	}
}
// node_modules/emdash/src/media/usage/activation.ts
var ACTIVATION_KEY = "incremental_capture";
var MediaUsageActivationVersionMismatchError = class extends Error {};
Object.freeze({
	collectionsPerCall: 1,
	leaseDurationSeconds: 300
});
async function canResumeMediaUsageCollectionCapture(db, identity) {
	return await findResumableMediaUsageCollectionCaptureId(db, identity) === identity.collectionId;
}
async function findResumableMediaUsageCollectionCaptureId(db, identity) {
	const activation = await findActivationIfAvailable(db);
	if (!activation) return null;
	assertRuntimeGeneration(activation);
	if (activation.state !== "active") return null;
	const lifecycle = await db.selectFrom("_emdash_media_usage_index_status").select(["collection_id", "cursor"]).where("adapter_id", "=", "content-media").where("scope_type", "=", "collection").where("scope_key", "=", identity.collectionSlug).where("capture_state", "in", ["installing", "ready"]).executeTakeFirst();
	if (!lifecycle?.collection_id) return null;
	if (identity.creationFingerprint ? lifecycle.cursor !== identity.creationFingerprint : lifecycle.cursor !== null) return null;
	return lifecycle.collection_id;
}
async function prepareMediaUsageCollectionCapture(db, input) {
	const activation = await findActivationIfAvailable(db);
	if (!activation) return {
		captureRequired: false,
		collectionId: input.collectionId,
		registrationExists: input.registeredCollectionId !== void 0,
		resuming: false
	};
	assertRuntimeGeneration(activation);
	if (activation.state !== "active") return {
		captureRequired: false,
		collectionId: input.collectionId,
		registrationExists: input.registeredCollectionId !== void 0,
		resuming: false
	};
	const existing = await db.selectFrom("_emdash_media_usage_index_status").select([
		"collection_id",
		"capture_state",
		"cursor"
	]).where("adapter_id", "=", "content-media").where("scope_type", "=", "collection").where("scope_key", "=", input.collectionSlug).executeTakeFirst();
	if (existing) {
		if (existing.collection_id && (existing.capture_state === "installing" || existing.capture_state === "ready") && (input.creationFingerprint ? existing.cursor === input.creationFingerprint : existing.cursor === null) && (input.registeredCollectionId === void 0 || input.registeredCollectionId === existing.collection_id)) return {
			captureRequired: true,
			collectionId: existing.collection_id,
			registrationExists: input.registeredCollectionId !== void 0,
			resuming: true
		};
		throw new Error("Media usage collection lifecycle identity conflict");
	}
	if (input.registeredCollectionId !== void 0) throw new Error("Media usage collection lifecycle is missing");
	await db.insertInto("_emdash_media_usage_index_status").values({
		adapter_id: "content-media",
		scope_type: "collection",
		scope_key: input.collectionSlug,
		status: "never",
		collection_id: input.collectionId,
		reconciliation_required: 1,
		capture_state: "installing",
		cursor: input.creationFingerprint ?? null,
		updated_at: timestampOffset(db, 0)
	}).execute();
	return {
		captureRequired: true,
		collectionId: input.collectionId,
		registrationExists: false,
		resuming: false
	};
}
async function installPreparedMediaUsageCollectionCapture(db, identity) {
	await installMediaUsageCaptureTriggers(db, identity, { replaceExisting: false });
	if (!await verifyMediaUsageCaptureTriggers(db, identity)) throw new Error("Media usage capture trigger verification failed");
}
async function markMediaUsageCollectionCaptureReady(db, identity) {
	const result = await db.updateTable("_emdash_media_usage_index_status").set({
		capture_state: "ready",
		updated_at: timestampOffset(db, 0)
	}).where("adapter_id", "=", "content-media").where("scope_type", "=", "collection").where("scope_key", "=", identity.collectionSlug).where("collection_id", "=", identity.collectionId).where("capture_state", "in", ["installing", "ready"]).where(sql`EXISTS (
				SELECT 1 FROM _emdash_media_usage_activation AS activation
				WHERE activation.task_key = ${ACTIVATION_KEY}
					AND activation.state = 'active'
					AND activation.runtime_generation = ${1}
			)`).executeTakeFirst();
	if (Number(result.numUpdatedRows ?? 0) === 0) throw new Error("Media usage collection readiness lost its fence");
}
async function finalizeMediaUsageCollectionCapture(db, identity) {
	const result = await db.updateTable("_emdash_media_usage_index_status").set({
		capture_state: "active",
		cursor: null,
		updated_at: timestampOffset(db, 0)
	}).where("adapter_id", "=", "content-media").where("scope_type", "=", "collection").where("scope_key", "=", identity.collectionSlug).where("collection_id", "=", identity.collectionId).where("capture_state", "=", "ready").where(sql`EXISTS (
				SELECT 1 FROM _emdash_collections AS collection
				WHERE collection.id = ${identity.collectionId}
					AND collection.slug = ${identity.collectionSlug}
			)`).where(sql`EXISTS (
				SELECT 1 FROM _emdash_media_usage_activation AS activation
				WHERE activation.task_key = ${ACTIVATION_KEY}
					AND activation.state = 'active'
					AND activation.runtime_generation = ${1}
			)`).executeTakeFirst();
	if (Number(result.numUpdatedRows ?? 0) === 0) throw new Error("Media usage collection activation lost its fence");
}
async function findActivation(db) {
	return db.selectFrom("_emdash_media_usage_activation").selectAll().where("task_key", "=", ACTIVATION_KEY).executeTakeFirstOrThrow();
}
async function findActivationIfAvailable(db) {
	if (!await tableExists(db, "_emdash_media_usage_activation")) return null;
	return findActivation(db);
}
function assertRuntimeGeneration(activation) {
	if (activation.runtime_generation !== 1) throw new MediaUsageActivationVersionMismatchError("Media usage activation runtime generation mismatch");
}
function timestampOffset(db, seconds) {
	if (isPostgres(db)) return sql`to_char(
			clock_timestamp() AT TIME ZONE 'UTC' + (${seconds} * interval '1 second'),
			'YYYY-MM-DD"T"HH24:MI:SS.MS"Z"'
		)`;
	return sql`strftime('%Y-%m-%dT%H:%M:%fZ', 'now', ${`+${seconds} seconds`})`;
}
var FINGERPRINT_PATTERN = new RegExp(`^media-usage-projection:v1:sha256:[a-f0-9]{64}$`);
function isMediaUsageProjectionFingerprint(value) {
	return typeof value === "string" && FINGERPRINT_PATTERN.test(value);
}
// node_modules/emdash/src/database/repositories/media-usage.ts
var OCCURRENCE_BIND_COLUMNS = 13;
var D1_MAX_BOUND_PARAMETERS = 100;
var MEDIA_USAGE_GENERATION_WRITE_LEASE_MS = 36e5;
var OCCURRENCE_INSERT_BATCH_SIZE = Math.max(1, Math.floor(D1_MAX_BOUND_PARAMETERS / OCCURRENCE_BIND_COLUMNS));
function cleanupDeleteBatchSize(cleanupLease) {
	return cleanupLease ? 47 : 50;
}
function canIssueCleanupStatement(canIssueStatement) {
	return canIssueStatement?.() ?? true;
}
function nullableRefMatch(left, right) {
	const leftRef = sql.ref(left);
	const rightRef = sql.ref(right);
	return sql`(
		(${leftRef} IS NULL AND ${rightRef} IS NULL)
		OR ${leftRef} = ${rightRef}
	)`;
}
var MAX_JSON_BIND_BYTES = 19e5;
var MEDIA_USAGE_EVENT_QUERY_CEILING = 900;
var MEDIA_USAGE_QUERY_RESERVE = 150;
function chunkJsonRows(rows) {
	const batches = [];
	let batch = [];
	let batchBytes = 2;
	for (const row of rows) {
		const rowBytes = new TextEncoder().encode(JSON.stringify(row)).byteLength + (batch.length > 0 ? 1 : 0);
		if (batch.length > 0 && batchBytes + rowBytes > MAX_JSON_BIND_BYTES) {
			batches.push(batch);
			batch = [];
			batchBytes = 2;
		}
		batch.push(row);
		batchBytes += rowBytes;
	}
	if (batch.length > 0) batches.push(batch);
	return batches;
}
var MediaUsageQueryLimitError = class extends Error {
	constructor() {
		super("Media usage repair reached the per-request database query limit");
		this.name = "MediaUsageQueryLimitError";
	}
};
function assertMediaUsageRepairQueryBudget(db, queries) {
	if (!mediaUsageRepairQueryBudgetAllows(db, queries)) throw new MediaUsageQueryLimitError();
}
function mediaUsageRepairQueryBudgetAllows(db, queries) {
	const adapter = db.getExecutor().adapter;
	if (!("maxQueriesPerRequest" in adapter)) return true;
	const limit = adapter.maxQueriesPerRequest;
	if (typeof limit !== "number" || !Number.isSafeInteger(limit) || limit <= 0) return true;
	const metrics = getRequestContext()?.metrics;
	return !metrics || metrics.dbCount + queries + MEDIA_USAGE_QUERY_RESERVE <= Math.min(limit, MEDIA_USAGE_EVENT_QUERY_CEILING);
}
function mediaUsageQueryBudgetAllows(queries) {
	const metrics = getRequestContext()?.metrics;
	return !metrics || metrics.dbCount + queries + MEDIA_USAGE_QUERY_RESERVE <= MEDIA_USAGE_EVENT_QUERY_CEILING;
}
function mergeInto(target, source) {
	for (const value of source) target.add(value);
}
function batchOccurrenceRows(prepared, now) {
	return prepared.flatMap((item) => item.projection.occurrences.map((occurrence) => ({
		id: ulid(),
		source_key: item.row.source_key,
		generation: item.generation,
		field_slug: occurrence.fieldSlug,
		field_path: occurrence.fieldPath,
		occurrence_index: occurrence.occurrenceIndex ?? 0,
		reference_type: occurrence.referenceType,
		media_id: occurrence.mediaId,
		provider: occurrence.provider,
		provider_asset_id: occurrence.providerAssetId,
		media_kind: occurrence.mediaKind ?? null,
		mime_type: occurrence.mimeType ?? null,
		created_at: now,
		lease_token: item.leaseToken
	})));
}
function cleanupDurationSeconds(value) {
	if (!Number.isSafeInteger(value) || value < 0) throw new Error("Media usage cleanup duration must be a non-negative whole number of seconds");
	return value;
}
var CONTENT_SOURCE_ELIGIBILITY = sql`(
	s.source_variant = 'draft_overlay'
	OR (
		s.source_variant = 'columns'
		AND (
			s.content_status = 'published'
			OR NOT EXISTS (
				SELECT 1
				FROM _emdash_media_usage_sources AS overlay
				WHERE overlay.source_type = 'content'
					AND overlay.collection_slug = s.collection_slug
					AND overlay.content_id = s.content_id
					AND overlay.source_variant = 'draft_overlay'
					AND ${contentSourceMatchesActiveCollection("overlay", "s.collection_id")}
			)
		)
	)
)`;
function contentSourceMatchesActiveCollection(source, currentCollectionId) {
	return sql`(
		NOT EXISTS (
			SELECT 1
			FROM _emdash_media_usage_activation AS activation
			WHERE activation.task_key = 'incremental_capture'
				AND activation.state = 'active'
		)
		OR (
			${sql.ref(`${source}.collection_id`)} = ${sql.ref(currentCollectionId)}
			AND ${sql.ref(`${source}.identity_version`)} = 1
		)
	)`;
}
/** Persistence-only repository for the internal media usage projection tables. */
var MediaUsageRepository = class {
	db;
	constructor(db) {
		this.db = db;
	}
	async replaceSource(source, occurrences) {
		const generation = ulid();
		if (!await this.withGenerationWriteLease(source, generation, async (leaseToken, now) => {
			await withTransaction(this.db, async (trx) => {
				if (!await this.lockCanonicalSourceCollection(trx, source)) throw new Error(`Media usage collection is no longer current for ${source.sourceKey}`);
				await this.insertOccurrences(trx, source.sourceKey, generation, occurrences, now);
				if (!await this.upsertSource(trx, source, generation, now, leaseToken)) throw new Error(`Media usage generation lease expired for ${source.sourceKey}`);
			});
		})) throw new Error(`Media usage collection is no longer current for ${source.sourceKey}`);
		const replaced = await this.findSource(source.sourceKey);
		if (!replaced) throw new Error(`Media usage source ${source.sourceKey} was not persisted`);
		return replaced;
	}
	async replaceSourceIfCurrent(source, occurrences, expectedCurrentGeneration) {
		if (expectedCurrentGeneration !== null && await this.projectionMatchesCurrentGeneration(source, expectedCurrentGeneration)) return {
			replaced: false,
			unchanged: true,
			source: null
		};
		const generation = ulid();
		let replaced = false;
		await this.withGenerationWriteLease(source, generation, async (leaseToken, now) => {
			const row = this.buildSourceRow(source, generation, now);
			await withTransaction(this.db, async (trx) => {
				if (!await this.lockCanonicalSourceCollection(trx, source)) return;
				await this.insertOccurrences(trx, source.sourceKey, generation, occurrences, now);
				if (expectedCurrentGeneration === null) {
					replaced = await this.insertSourceIfAbsent(trx, row, leaseToken);
					return;
				}
				replaced = await this.updateSourceIfGeneration(trx, row, expectedCurrentGeneration, leaseToken);
			});
		});
		return {
			replaced,
			unchanged: false,
			source: replaced ? null : await this.findSource(source.sourceKey)
		};
	}
	async findSource(sourceKey) {
		const row = await this.db.selectFrom("_emdash_media_usage_sources").selectAll().where("source_key", "=", sourceKey).executeTakeFirst();
		return row ? rowToSource(row) : null;
	}
	async findSources(sourceKeys) {
		const uniqueSourceKeys = [...new Set(sourceKeys)];
		const sources = /* @__PURE__ */ new Map();
		if (uniqueSourceKeys.length === 0) return sources;
		for (const sourceKeyBatch of chunkJsonRows(uniqueSourceKeys)) {
			const input = jsonTextValues(this.db, sourceKeyBatch);
			const result = await sql`
				WITH requested AS (${input})
				SELECT source.*
				FROM _emdash_media_usage_sources AS source
				INNER JOIN requested ON requested.value = source.source_key
			`.execute(this.db);
			for (const row of result.rows) {
				const source = rowToSource(row);
				sources.set(source.sourceKey, source);
			}
		}
		return sources;
	}
	async measureSourceGenerationDeletion(sourceKey, generation, maxOccurrences) {
		if (!Number.isSafeInteger(maxOccurrences) || maxOccurrences < 0) throw new Error("Media usage deletion measurement requires a non-negative row limit");
		const payload = sql`
			COALESCE(field_slug, '') || COALESCE(field_path, '') ||
			COALESCE(reference_type, '') || COALESCE(media_id, '') ||
			COALESCE(provider, '') || COALESCE(provider_asset_id, '') ||
			COALESCE(media_kind, '') || COALESCE(mime_type, '')
		`;
		const occurrenceBytes = isPostgres(this.db) ? sql`octet_length(${payload})` : sql`length(CAST(${payload} AS BLOB))`;
		const rows = await this.db.selectFrom("_emdash_media_usage").select(occurrenceBytes.as("occurrence_bytes")).where("source_key", "=", sourceKey).where("generation", "=", generation).limit(maxOccurrences + 1).execute();
		return {
			occurrenceCount: rows.length,
			occurrenceBytes: rows.reduce((total, row) => total + Number(row.occurrence_bytes), 0),
			exceedsOccurrenceLimit: rows.length > maxOccurrences
		};
	}
	async replaceSourceIfMatching(source, occurrences, expectedSource, options = {}) {
		if (expectedSource !== null && await this.projectionMatchesExpectedSource(source, expectedSource)) return {
			replaced: false,
			unchanged: true,
			source: null
		};
		if (options.reserveRepairQueries) assertMediaUsageRepairQueryBudget(this.db, Math.ceil(occurrences.length / OCCURRENCE_INSERT_BATCH_SIZE) + 10);
		const generation = ulid();
		let replaced = false;
		await this.withGenerationWriteLease(source, generation, async (leaseToken, now) => {
			const row = this.buildSourceRow(source, generation, now);
			await withTransaction(this.db, async (trx) => {
				if (!await this.lockCanonicalSourceCollection(trx, source)) return;
				await this.insertOccurrences(trx, source.sourceKey, generation, occurrences, now);
				if (expectedSource === null) {
					replaced = await this.insertSourceIfAbsent(trx, row, leaseToken);
					return;
				}
				replaced = await this.updateSourceIfMatching(trx, row, expectedSource, leaseToken);
			});
		});
		return {
			replaced,
			unchanged: false,
			source: replaced ? null : await this.findSource(source.sourceKey)
		};
	}
	async replaceNewSourcesBatch(projections) {
		const unique = [...new Map(projections.map((projection) => [projection.source.sourceKey, projection])).values()];
		if (unique.length === 0) return /* @__PURE__ */ new Set();
		const collectionSlug = unique[0]?.source.collectionSlug;
		const collectionId = unique[0]?.source.collectionId;
		if (!collectionSlug || !collectionId) throw new Error("Canonical media usage batch requires collection identity");
		validateIdentifier(collectionSlug, "collection slug");
		if (unique.some((projection) => projection.source.collectionSlug !== collectionSlug || projection.source.collectionId !== collectionId)) throw new Error("Canonical media usage batch must contain one collection");
		const now = (/* @__PURE__ */ new Date()).toISOString();
		const expiresAt = new Date(Date.now() + MEDIA_USAGE_GENERATION_WRITE_LEASE_MS).toISOString();
		const prepared = unique.map((projection) => {
			const generation = ulid();
			return {
				projection,
				generation,
				leaseToken: ulid(),
				row: this.buildSourceRow(projection.source, generation, now)
			};
		});
		const sourceRows = prepared.map((item) => ({
			...item.row,
			lease_token: item.leaseToken
		}));
		const occurrenceRows = batchOccurrenceRows(prepared, now);
		if (!mediaUsageQueryBudgetAllows(2 + chunkJsonRows(occurrenceRows).length + chunkJsonRows(sourceRows).length)) {
			if (unique.length === 1) return /* @__PURE__ */ new Set();
			const midpoint = Math.ceil(unique.length / 2);
			const inserted = /* @__PURE__ */ new Set();
			mergeInto(inserted, await this.replaceNewSourcesBatch(unique.slice(0, midpoint)));
			mergeInto(inserted, await this.replaceNewSourcesBatch(unique.slice(midpoint)));
			return inserted;
		}
		const leasesPayload = JSON.stringify(prepared.map((item) => ({
			source_key: item.row.source_key,
			collection_id: item.row.collection_id,
			collection_slug: item.row.collection_slug,
			generation: item.generation,
			lease_token: item.leaseToken,
			expires_at: expiresAt,
			created_at: now
		})));
		const leases = this.generationWriteBatchInput(leasesPayload);
		await sql`
			WITH input AS (${leases})
			INSERT INTO _emdash_media_usage_generation_writes (
				source_key, generation, lease_token, expires_at, created_at
			)
			SELECT source_key, generation, lease_token, expires_at, created_at
			FROM input
			WHERE EXISTS (
				SELECT 1
				FROM _emdash_collections AS collection
				INNER JOIN _emdash_media_usage_index_status AS status
					ON status.collection_id = collection.id
					AND status.scope_key = collection.slug
				WHERE collection.id = input.collection_id
					AND collection.slug = input.collection_slug
					AND status.adapter_id = 'content-media'
					AND status.scope_type = 'collection'
					AND status.capture_state = 'active'
					AND NOT EXISTS (
						SELECT 1 FROM _emdash_media_usage_collection_deletions AS deletion
						WHERE deletion.collection_id = input.collection_id
					)
			)
		`.execute(this.db);
		try {
			await this.insertBatchOccurrences(occurrenceRows);
			const tableName = `ec_${collectionSlug}`;
			validateIdentifier(tableName, "content table");
			const inserted = /* @__PURE__ */ new Set();
			for (const sourceRowBatch of chunkJsonRows(sourceRows)) {
				const input = this.sourceBatchInput(JSON.stringify(sourceRowBatch));
				const result = await sql`
					WITH input AS (${input})
					INSERT INTO _emdash_media_usage_sources (
						source_key, source_type, collection_id, collection_slug, content_id,
						source_variant, locale, translation_group, content_slug, content_title,
						content_status, content_scheduled_at, content_deleted_at, revision_id,
						current_generation, schema_version, source_updated_at, source_version,
						source_fingerprint, identity_version, source_completeness,
						last_attempted_at, last_error_code, indexed_at, updated_at
					)
					SELECT
						input.source_key, input.source_type, input.collection_id, input.collection_slug,
						input.content_id, input.source_variant, input.locale, input.translation_group,
						input.content_slug, input.content_title, input.content_status,
						input.content_scheduled_at, input.content_deleted_at, input.revision_id,
						input.current_generation, input.schema_version, input.source_updated_at,
						input.source_version, input.source_fingerprint, input.identity_version,
						input.source_completeness, input.last_attempted_at, input.last_error_code,
						input.indexed_at, input.updated_at
					FROM input
					WHERE EXISTS (
						SELECT 1
						FROM _emdash_media_usage_generation_writes AS writer
						WHERE writer.source_key = input.source_key
							AND writer.generation = input.current_generation
							AND writer.lease_token = input.lease_token
							AND ${this.generationWriteLeaseExpiryIsInFuture("writer.expires_at")}
					)
					AND EXISTS (
						SELECT 1
						FROM _emdash_collections AS collection
						INNER JOIN _emdash_media_usage_index_status AS status
							ON status.collection_id = collection.id
							AND status.scope_key = collection.slug
						WHERE collection.id = input.collection_id
							AND collection.slug = input.collection_slug
							AND status.adapter_id = 'content-media'
							AND status.scope_type = 'collection'
							AND status.capture_state = 'active'
							AND NOT EXISTS (
								SELECT 1
								FROM _emdash_media_usage_collection_deletions AS deletion
								WHERE deletion.collection_id = input.collection_id
							)
					)
					AND EXISTS (
						SELECT 1
						FROM ${sql.ref(tableName)} AS content
						WHERE content.id = input.content_id
							AND content.version = input.source_version
							AND content.updated_at = input.source_updated_at
							AND (
								(input.source_variant = 'columns' AND ${nullableRefMatch("content.live_revision_id", "input.revision_id")})
								OR
								(input.source_variant = 'draft_overlay' AND ${nullableRefMatch("content.draft_revision_id", "input.revision_id")})
							)
					)
					ON CONFLICT (source_key) DO NOTHING
					RETURNING source_key
				`.execute(this.db);
				for (const row of result.rows) inserted.add(row.source_key);
			}
			return inserted;
		} finally {
			await sql`
				WITH input AS (${leases})
				DELETE FROM _emdash_media_usage_generation_writes AS writer
				WHERE EXISTS (
					SELECT 1
					FROM input
					WHERE input.source_key = writer.source_key
						AND input.generation = writer.generation
						AND input.lease_token = writer.lease_token
				)
			`.execute(this.db);
		}
	}
	async replaceExistingSourcesBatch(projections) {
		const unique = [...new Map(projections.map((projection) => [projection.source.sourceKey, projection])).values()];
		if (unique.length === 0) return /* @__PURE__ */ new Set();
		const collectionSlug = unique[0]?.source.collectionSlug;
		const collectionId = unique[0]?.source.collectionId;
		if (!collectionSlug || !collectionId) throw new Error("Canonical media usage batch requires collection identity");
		validateIdentifier(collectionSlug, "collection slug");
		if (unique.some((projection) => projection.source.collectionSlug !== collectionSlug || projection.source.collectionId !== collectionId)) throw new Error("Canonical media usage batch must contain one collection");
		const now = (/* @__PURE__ */ new Date()).toISOString();
		const expiresAt = new Date(Date.now() + MEDIA_USAGE_GENERATION_WRITE_LEASE_MS).toISOString();
		const prepared = unique.map((projection) => {
			const generation = ulid();
			return {
				projection,
				generation,
				leaseToken: ulid(),
				row: this.buildSourceRow(projection.source, generation, now)
			};
		});
		const sourceRows = prepared.map((item) => ({
			...item.row,
			lease_token: item.leaseToken,
			expected_generation: item.projection.expectedSource.currentGeneration,
			expected_collection_id: item.projection.expectedSource.collectionId,
			expected_updated_at: item.projection.expectedSource.updatedAt,
			expected_source_fingerprint: item.projection.expectedSource.sourceFingerprint,
			expected_source_updated_at: item.projection.expectedSource.sourceUpdatedAt,
			expected_source_version: item.projection.expectedSource.sourceVersion,
			expected_identity_version: item.projection.expectedSource.identityVersion,
			expected_revision_id: item.projection.expectedSource.revisionId,
			expected_source_completeness: item.projection.expectedSource.sourceCompleteness,
			expected_last_attempted_at: item.projection.expectedSource.lastAttemptedAt,
			expected_last_error_code: item.projection.expectedSource.lastErrorCode
		}));
		const occurrenceRows = batchOccurrenceRows(prepared, now);
		if (!mediaUsageQueryBudgetAllows(2 + chunkJsonRows(occurrenceRows).length + chunkJsonRows(sourceRows).length)) {
			if (unique.length === 1) return /* @__PURE__ */ new Set();
			const midpoint = Math.ceil(unique.length / 2);
			const replaced = /* @__PURE__ */ new Set();
			mergeInto(replaced, await this.replaceExistingSourcesBatch(unique.slice(0, midpoint)));
			mergeInto(replaced, await this.replaceExistingSourcesBatch(unique.slice(midpoint)));
			return replaced;
		}
		const leasesPayload = JSON.stringify(prepared.map((item) => ({
			source_key: item.row.source_key,
			collection_id: item.row.collection_id,
			collection_slug: item.row.collection_slug,
			generation: item.generation,
			lease_token: item.leaseToken,
			expires_at: expiresAt,
			created_at: now
		})));
		const leases = this.generationWriteBatchInput(leasesPayload);
		await sql`
			WITH input AS (${leases})
			INSERT INTO _emdash_media_usage_generation_writes (
				source_key, generation, lease_token, expires_at, created_at
			)
			SELECT source_key, generation, lease_token, expires_at, created_at
			FROM input
			WHERE EXISTS (
				SELECT 1
				FROM _emdash_collections AS collection
				INNER JOIN _emdash_media_usage_index_status AS status
					ON status.collection_id = collection.id
					AND status.scope_key = collection.slug
				WHERE collection.id = input.collection_id
					AND collection.slug = input.collection_slug
					AND status.adapter_id = 'content-media'
					AND status.scope_type = 'collection'
					AND status.capture_state = 'active'
					AND NOT EXISTS (
						SELECT 1 FROM _emdash_media_usage_collection_deletions AS deletion
						WHERE deletion.collection_id = input.collection_id
					)
			)
		`.execute(this.db);
		try {
			await this.insertBatchOccurrences(occurrenceRows);
			const tableName = `ec_${collectionSlug}`;
			validateIdentifier(tableName, "content table");
			const replaced = /* @__PURE__ */ new Set();
			for (const sourceRowBatch of chunkJsonRows(sourceRows)) {
				const input = this.sourceBatchInput(JSON.stringify(sourceRowBatch));
				const result = await sql`
					WITH input AS (${input})
					UPDATE _emdash_media_usage_sources AS source
					SET source_type = input.source_type,
						collection_id = input.collection_id,
						collection_slug = input.collection_slug,
						content_id = input.content_id,
						source_variant = input.source_variant,
						locale = input.locale,
						translation_group = input.translation_group,
						content_slug = input.content_slug,
						content_title = input.content_title,
						content_status = input.content_status,
						content_scheduled_at = input.content_scheduled_at,
						content_deleted_at = input.content_deleted_at,
						revision_id = input.revision_id,
						current_generation = input.current_generation,
						schema_version = input.schema_version,
						source_updated_at = input.source_updated_at,
						source_version = input.source_version,
						source_fingerprint = input.source_fingerprint,
						identity_version = input.identity_version,
						source_completeness = input.source_completeness,
						last_attempted_at = input.last_attempted_at,
						last_error_code = input.last_error_code,
						indexed_at = input.indexed_at,
						updated_at = input.updated_at
					FROM input
					WHERE source.source_key = input.source_key
						AND source.current_generation = input.expected_generation
						AND ${this.batchRefsMatch("source.collection_id", "input.expected_collection_id")}
						AND source.updated_at = input.expected_updated_at
						AND ${this.batchRefsMatch("source.source_fingerprint", "input.expected_source_fingerprint")}
						AND ${this.batchRefsMatch("source.source_updated_at", "input.expected_source_updated_at")}
						AND ${this.batchRefsMatch("source.source_version", "input.expected_source_version")}
						AND ${this.batchRefsMatch("source.identity_version", "input.expected_identity_version")}
						AND ${this.batchRefsMatch("source.revision_id", "input.expected_revision_id")}
						AND source.source_completeness = input.expected_source_completeness
						AND ${this.batchRefsMatch("source.last_attempted_at", "input.expected_last_attempted_at")}
						AND ${this.batchRefsMatch("source.last_error_code", "input.expected_last_error_code")}
						AND EXISTS (
							SELECT 1
							FROM _emdash_media_usage_generation_writes AS writer
							WHERE writer.source_key = input.source_key
								AND writer.generation = input.current_generation
								AND writer.lease_token = input.lease_token
								AND ${this.generationWriteLeaseExpiryIsInFuture("writer.expires_at")}
						)
						AND EXISTS (
							SELECT 1
							FROM _emdash_collections AS collection
							INNER JOIN _emdash_media_usage_index_status AS status
								ON status.collection_id = collection.id
								AND status.scope_key = collection.slug
							WHERE collection.id = input.collection_id
								AND collection.slug = input.collection_slug
								AND status.adapter_id = 'content-media'
								AND status.scope_type = 'collection'
								AND status.capture_state = 'active'
								AND NOT EXISTS (
									SELECT 1
									FROM _emdash_media_usage_collection_deletions AS deletion
									WHERE deletion.collection_id = input.collection_id
								)
						)
						AND EXISTS (
							SELECT 1
							FROM ${sql.ref(tableName)} AS content
							WHERE content.id = input.content_id
								AND content.version = input.source_version
								AND content.updated_at = input.source_updated_at
								AND (
									(input.source_variant = 'columns' AND ${nullableRefMatch("content.live_revision_id", "input.revision_id")})
									OR
									(input.source_variant = 'draft_overlay' AND ${nullableRefMatch("content.draft_revision_id", "input.revision_id")})
								)
						)
					RETURNING ${isPostgres(this.db) ? sql`source.source_key` : sql`source_key`} AS source_key
				`.execute(this.db);
				for (const row of result.rows) replaced.add(row.source_key);
			}
			return replaced;
		} finally {
			await sql`
				WITH input AS (${leases})
				DELETE FROM _emdash_media_usage_generation_writes AS writer
				WHERE EXISTS (
					SELECT 1
					FROM input
					WHERE input.source_key = writer.source_key
						AND input.generation = writer.generation
						AND input.lease_token = writer.lease_token
				)
			`.execute(this.db);
		}
	}
	async matchingExistingSourcesBatch(projections) {
		if (projections.length === 0) return /* @__PURE__ */ new Set();
		const now = (/* @__PURE__ */ new Date()).toISOString();
		const rows = projections.map((projection) => ({
			...this.buildSourceRow(projection.source, projection.expectedSource.currentGeneration, now),
			expected_generation: projection.expectedSource.currentGeneration,
			expected_collection_id: projection.expectedSource.collectionId,
			expected_updated_at: projection.expectedSource.updatedAt,
			expected_source_fingerprint: projection.expectedSource.sourceFingerprint,
			expected_source_updated_at: projection.expectedSource.sourceUpdatedAt,
			expected_source_version: projection.expectedSource.sourceVersion,
			expected_identity_version: projection.expectedSource.identityVersion,
			expected_revision_id: projection.expectedSource.revisionId,
			expected_source_completeness: projection.expectedSource.sourceCompleteness,
			expected_last_attempted_at: projection.expectedSource.lastAttemptedAt,
			expected_last_error_code: projection.expectedSource.lastErrorCode
		}));
		if (!mediaUsageQueryBudgetAllows(chunkJsonRows(rows).length)) {
			if (projections.length === 1) return /* @__PURE__ */ new Set();
			const midpoint = Math.ceil(projections.length / 2);
			const matched = /* @__PURE__ */ new Set();
			mergeInto(matched, await this.matchingExistingSourcesBatch(projections.slice(0, midpoint)));
			mergeInto(matched, await this.matchingExistingSourcesBatch(projections.slice(midpoint)));
			return matched;
		}
		const matched = /* @__PURE__ */ new Set();
		for (const batch of chunkJsonRows(rows)) {
			const input = this.sourceBatchInput(JSON.stringify(batch));
			const result = await sql`
				WITH input AS (${input})
				SELECT source.source_key
				FROM _emdash_media_usage_sources AS source
				INNER JOIN input ON input.source_key = source.source_key
				WHERE source.current_generation = input.expected_generation
					AND ${this.batchRefsMatch("source.collection_id", "input.expected_collection_id")}
					AND source.updated_at = input.expected_updated_at
					AND ${this.batchRefsMatch("source.source_fingerprint", "input.expected_source_fingerprint")}
					AND ${this.batchRefsMatch("source.source_updated_at", "input.expected_source_updated_at")}
					AND ${this.batchRefsMatch("source.source_version", "input.expected_source_version")}
					AND ${this.batchRefsMatch("source.identity_version", "input.expected_identity_version")}
					AND ${this.batchRefsMatch("source.revision_id", "input.expected_revision_id")}
					AND source.source_completeness = input.expected_source_completeness
					AND ${this.batchRefsMatch("source.last_attempted_at", "input.expected_last_attempted_at")}
					AND ${this.batchRefsMatch("source.last_error_code", "input.expected_last_error_code")}
					AND EXISTS (
						SELECT 1
						FROM _emdash_collections AS collection
						WHERE collection.id = source.collection_id
							AND collection.slug = source.collection_slug
					)
			`.execute(this.db);
			for (const row of result.rows) matched.add(row.source_key);
		}
		return matched;
	}
	async markSourceAttempted(source) {
		if (source.collectionId !== void 0 && source.collectionId !== null) {
			const expectedSource = await this.findSource(source.sourceKey);
			if (!(await this.markSourceAttemptedIfMatching(source, expectedSource)).attempted) throw new Error(`Canonical media usage source ${source.sourceKey} is no longer current`);
			const attempted = await this.findSource(source.sourceKey);
			if (!attempted) throw new Error(`Media usage source ${source.sourceKey} was not persisted`);
			return attempted;
		}
		const generation = ulid();
		await this.withGenerationWriteLease(source, generation, async (leaseToken, now) => {
			const row = this.buildAttemptedSourceRow(source, generation, now);
			const updates = this.attemptedSourceUpdateSet(source, row);
			if (((await this.db.insertInto("_emdash_media_usage_sources").values(row).onConflict((oc) => oc.column("source_key").doUpdateSet(updates)).executeTakeFirst()).numInsertedOrUpdatedRows ?? 0n) <= 0n) throw new Error(`Media usage generation lease expired for ${source.sourceKey}`);
		});
		const attempted = await this.findSource(source.sourceKey);
		if (!attempted) throw new Error(`Media usage source ${source.sourceKey} was not persisted`);
		return attempted;
	}
	async markSourceAttemptedIfMatching(source, expectedSource) {
		const generation = ulid();
		let attempted = false;
		if (expectedSource === null) await this.withGenerationWriteLease(source, generation, async (leaseToken, now) => {
			const row = this.buildAttemptedSourceRow(source, generation, now);
			await withTransaction(this.db, async (trx) => {
				if (!await this.lockCanonicalSourceCollection(trx, source)) return;
				attempted = await this.persistSourceIfWriteLease(trx, row, leaseToken, sql`ON CONFLICT (source_key) DO NOTHING`);
			});
		});
		else {
			const row = this.buildAttemptedSourceRow(source, generation, (/* @__PURE__ */ new Date()).toISOString());
			await withTransaction(this.db, async (trx) => {
				if (!await this.lockCanonicalSourceCollection(trx, source)) return;
				attempted = await this.updateAttemptedSourceIfMatching(trx, source, row, expectedSource);
			});
		}
		return {
			attempted,
			source: attempted ? null : await this.findSource(source.sourceKey)
		};
	}
	async findActiveEntryCountsByMediaIds(mediaIds) {
		const uniqueMediaIds = [...new Set(mediaIds)];
		const counts = new Map(uniqueMediaIds.map((mediaId) => [mediaId, 0]));
		for (const mediaIdBatch of chunks(uniqueMediaIds, 50)) {
			const visibleEntries = this.currentContentMediaUsageBaseQuery().select([
				"u.media_id as media_id",
				"s.collection_slug as collection_slug",
				"s.content_id as content_id"
			]).where("u.media_id", "in", mediaIdBatch).where((eb) => eb.not(eb.exists(eb.selectFrom("_emdash_media_usage_sources as deleted_source").select("deleted_source.source_key").where("deleted_source.source_type", "=", "content").whereRef("deleted_source.collection_slug", "=", "s.collection_slug").whereRef("deleted_source.content_id", "=", "s.content_id").where("deleted_source.source_variant", "in", ["columns", "draft_overlay"]).where(contentSourceMatchesActiveCollection("deleted_source", "collection.id")).where("deleted_source.content_deleted_at", "is not", null)))).distinct().as("visible_entries");
			const rows = await this.db.selectFrom(visibleEntries).select("media_id").select((eb) => eb.fn.countAll().as("usage_count")).groupBy("media_id").execute();
			for (const row of rows) if (row.media_id !== null) counts.set(row.media_id, Number(row.usage_count));
		}
		return counts;
	}
	/**
	* Read collection index status and the named options in one statement.
	* The one-row anchor keeps the option values readable on a site with no
	* collections.
	*/
	async findCoverageWithOptions(identity, optionNames) {
		let query = this.db.selectFrom(this.db.selectNoFrom(sql`1`.as("anchor")).as("anchor")).leftJoin("_emdash_collections as collection", (join) => join.on(sql`1 = 1`)).leftJoin("_emdash_media_usage_index_status as status", (join) => join.on("status.adapter_id", "=", identity.adapterId).on("status.scope_type", "=", identity.scopeType).onRef("status.scope_key", "=", "collection.slug")).select([
			"collection.slug as collection_slug",
			"status.status as status",
			"status.schema_version as schema_version",
			"status.reconciliation_required as reconciliation_required"
		]).orderBy("collection.slug", "asc");
		const optionAliases = optionNames.map((name, index) => [name, `option_${index}`]);
		for (const [name, alias] of optionAliases) query = query.select((eb) => eb.selectFrom("options").select("value").where("name", "=", name).as(alias));
		const rows = await query.execute();
		const scopes = [];
		for (const row of rows) {
			if (typeof row.collection_slug !== "string") continue;
			scopes.push({
				collectionSlug: row.collection_slug,
				status: typeof row.status === "string" ? row.status : null,
				schemaVersion: row.schema_version == null ? null : Number(row.schema_version),
				reconciliationRequired: row.reconciliation_required != null && Number(row.reconciliation_required) !== 0
			});
		}
		const firstRow = rows[0];
		const options = /* @__PURE__ */ new Map();
		for (const [name, alias] of optionAliases) {
			const value = firstRow?.[alias];
			options.set(name, typeof value === "string" ? value : null);
		}
		return {
			scopes,
			options
		};
	}
	async findCollectionProgress() {
		const row = (await sql`
			WITH collection_progress AS (
				SELECT
					CASE WHEN status.status = 'complete'
						AND status.schema_version = ${2}
						AND status.reconciliation_required = 0
						AND status.capture_state = 'active'
						AND NOT EXISTS (
							SELECT 1 FROM _emdash_media_usage_work AS work
							WHERE work.collection_id = collection.id
								AND work.collection_slug = collection.slug
						)
					THEN 1 ELSE 0 END AS is_ready,
					CASE WHEN status.collection_id IS NULL
						OR COALESCE(status.capture_state, '') <> 'active'
						OR status.status NOT IN ('complete', 'never', 'running', 'partial', 'failed', 'stale')
						OR status.status = 'failed'
						OR (
							status.reconciliation_required = 0
							AND (
								status.status <> 'complete'
								OR COALESCE(status.schema_version, -1) <> ${2}
							)
							AND NOT EXISTS (
								SELECT 1 FROM _emdash_media_usage_work AS work
								WHERE work.collection_id = collection.id
									AND work.collection_slug = collection.slug
							)
						)
						OR EXISTS (
							SELECT 1 FROM _emdash_media_usage_work AS work
							WHERE work.collection_id = collection.id
								AND work.collection_slug = collection.slug
								AND work.state = 'failed'
						)
						OR EXISTS (
							SELECT 1 FROM _emdash_media_usage_reconciliations AS reconciliation
							WHERE reconciliation.collection_id = collection.id
								AND reconciliation.collection_slug = collection.slug
								AND reconciliation.state = 'failed'
								AND status.reconciliation_required = 1
								AND (
									reconciliation.target_epoch IS NULL
									OR reconciliation.target_epoch >= status.change_epoch
								)
						)
					THEN 1 ELSE 0 END AS needs_attention
				FROM _emdash_collections AS collection
				LEFT JOIN _emdash_media_usage_index_status AS status
					ON status.adapter_id = 'content-media'
					AND status.scope_type = 'collection'
					AND status.collection_id = collection.id
					AND status.scope_key = collection.slug
				WHERE NOT EXISTS (
					SELECT 1 FROM _emdash_media_usage_collection_deletions AS deletion
					WHERE deletion.collection_id = collection.id
						AND deletion.collection_slug = collection.slug
				)
			)
			SELECT
				(
					SELECT activation.runtime_generation
					FROM _emdash_media_usage_activation AS activation
					WHERE activation.task_key = 'incremental_capture'
				) AS activation_generation,
				EXISTS (
					SELECT 1 FROM _emdash_media_usage_activation AS activation
					WHERE activation.task_key = 'incremental_capture'
						AND activation.state = 'active'
				) AS activation_active,
				COUNT(*) AS total_collections,
				COALESCE(SUM(is_ready), 0) AS ready_collections,
				EXISTS (
					SELECT 1 FROM _emdash_media_usage_collection_deletions AS deletion
					WHERE deletion.state IN ('pending', 'retry', 'leased')
				) AS cleanup_pending,
				CASE WHEN COALESCE(MAX(needs_attention), 0) = 1 OR EXISTS (
					SELECT 1 FROM _emdash_media_usage_collection_deletions AS deletion
					WHERE deletion.state = 'failed'
				) THEN 1 ELSE 0 END AS needs_attention
			FROM collection_progress
		`.execute(this.db)).rows[0];
		if (!row) throw new Error("Media usage progress query returned no result");
		if (!row.activation_active) return null;
		if (Number(row.activation_generation) !== 1) throw new MediaUsageActivationVersionMismatchError("Media usage activation runtime generation is incompatible");
		const readyCollections = Number(row.ready_collections);
		const totalCollections = Number(row.total_collections);
		const cleanupPending = Number(row.cleanup_pending);
		const needsAttention = Number(row.needs_attention);
		if (!Number.isSafeInteger(readyCollections) || !Number.isSafeInteger(totalCollections) || readyCollections < 0 || totalCollections < readyCollections || cleanupPending !== 0 && cleanupPending !== 1 || needsAttention !== 0 && needsAttention !== 1) throw new Error("Media usage progress query returned invalid counts");
		return {
			status: needsAttention ? "needs_attention" : readyCollections === totalCollections && cleanupPending === 0 ? "ready" : "indexing",
			readyCollections,
			totalCollections
		};
	}
	async findCurrentEntryUsagePageByMediaId(mediaId, options = {}) {
		const requestedLimit = Math.floor(options.limit ?? 50);
		const limit = Number.isFinite(requestedLimit) ? Math.min(Math.max(1, requestedLimit), 100) : 50;
		const cursor = options.cursor ? decodeCursor(options.cursor) : null;
		if (cursor && (cursor.orderValue.length === 0 || cursor.id.length === 0)) throw new InvalidCursorError(options.cursor ?? "");
		let matchedGroups = this.currentContentMediaUsageBaseQuery().select([
			"collection.id as collection_id",
			"s.collection_slug as collection_slug",
			"s.content_id as content_id"
		]).where("u.media_id", "=", mediaId).distinct();
		if (cursor) matchedGroups = matchedGroups.where((eb) => eb.or([eb("s.collection_slug", ">", cursor.orderValue), eb.and([eb("s.collection_slug", "=", cursor.orderValue), eb("s.content_id", ">", cursor.id)])]));
		matchedGroups = matchedGroups.orderBy("s.collection_slug", "asc").orderBy("s.content_id", "asc").limit(limit + 1);
		const rows = await this.db.with("matched_groups", () => matchedGroups).with("page_groups", (db) => db.selectFrom("matched_groups").selectAll().orderBy("collection_slug", "asc").orderBy("content_id", "asc").limit(limit)).with("entry_state", (db) => db.selectFrom("page_groups as page").crossJoin("_emdash_media_usage_sources as state").select([
			"page.collection_id",
			"page.collection_slug",
			"page.content_id"
		]).select((eb) => eb.fn.max("state.content_deleted_at").as("entry_deleted_at")).whereRef("page.collection_slug", "=", "state.collection_slug").whereRef("page.content_id", "=", "state.content_id").where("state.source_type", "=", "content").where("state.source_variant", "in", ["columns", "draft_overlay"]).where(contentSourceMatchesActiveCollection("state", "page.collection_id")).groupBy([
			"page.collection_id",
			"page.collection_slug",
			"page.content_id"
		])).selectFrom("entry_state as page").crossJoin("_emdash_media_usage_sources as s").crossJoin("_emdash_media_usage as u").whereRef("page.collection_slug", "=", "s.collection_slug").whereRef("page.content_id", "=", "s.content_id").where(contentSourceMatchesActiveCollection("s", "page.collection_id")).whereRef("s.source_key", "=", "u.source_key").whereRef("s.current_generation", "=", "u.generation").select(currentUsageSelect).select("page.entry_deleted_at").select(sql`CASE
					WHEN (SELECT COUNT(*) FROM matched_groups) > ${limit} THEN 1
					ELSE 0
				END`.as("has_more")).where("u.media_id", "=", mediaId).where("s.source_type", "=", "content").where("s.collection_slug", "is not", null).where("s.content_id", "is not", null).where("s.source_variant", "in", ["columns", "draft_overlay"]).where(CONTENT_SOURCE_ELIGIBILITY).orderBy("s.collection_slug", "asc").orderBy("s.content_id", "asc").orderBy("s.source_variant", "asc").orderBy("s.source_key", "asc").orderBy("u.field_path", "asc").orderBy("u.occurrence_index", "asc").orderBy("u.id", "asc").execute();
		const items = groupUsageRows(rows);
		const result = { items };
		if (Number(rows[0]?.has_more ?? 0) === 1 && items.length > 0) {
			const last = items.at(-1);
			result.nextCursor = encodeCursor(last.collectionSlug, last.contentId);
		}
		return result;
	}
	async findCurrentUsageByMediaId(mediaId) {
		return (await this.db.selectFrom("_emdash_media_usage_sources as s").innerJoin("_emdash_media_usage as u", (join) => join.onRef("u.source_key", "=", "s.source_key").onRef("u.generation", "=", "s.current_generation")).select(currentUsageSelect).where("u.media_id", "=", mediaId).orderBy("s.source_key", "asc").orderBy("u.field_path", "asc").orderBy("u.occurrence_index", "asc").execute()).map(rowToUsageRecord);
	}
	async findCurrentUsageByProviderAsset(provider, providerAssetId) {
		return (await this.db.selectFrom("_emdash_media_usage_sources as s").innerJoin("_emdash_media_usage as u", (join) => join.onRef("u.source_key", "=", "s.source_key").onRef("u.generation", "=", "s.current_generation")).select(currentUsageSelect).where("u.provider", "=", provider).where("u.provider_asset_id", "=", providerAssetId).orderBy("s.source_key", "asc").orderBy("u.field_path", "asc").orderBy("u.occurrence_index", "asc").execute()).map(rowToUsageRecord);
	}
	async findCurrentUsagePageByMediaId(mediaId, options = {}) {
		return this.findCurrentUsagePage((query) => query.where("u.media_id", "=", mediaId), options);
	}
	async findCurrentUsagePageByProviderAsset(provider, providerAssetId, options = {}) {
		return this.findCurrentUsagePage((query) => query.where("u.provider", "=", provider).where("u.provider_asset_id", "=", providerAssetId), options);
	}
	async deleteSource(sourceKey) {
		return this.deleteSources([sourceKey]);
	}
	async deleteSourceIfCurrent(sourceKey, expectedCurrentGeneration) {
		let deleted = false;
		await withTransaction(this.db, async (trx) => {
			await this.lockCleanupBeforeSourceDelete(trx);
			const result = await trx.deleteFrom("_emdash_media_usage_sources").where("source_key", "=", sourceKey).where("current_generation", "=", expectedCurrentGeneration).executeTakeFirst();
			deleted = Number(result.numDeletedRows ?? 0) > 0;
			if (!deleted) return;
			await this.deleteSourceGenerationOccurrences(trx, sourceKey, expectedCurrentGeneration);
		});
		return {
			deleted,
			source: await this.findSource(sourceKey)
		};
	}
	async deleteSourceIfMatching(sourceKey, expectedSource) {
		let deleted = false;
		await withTransaction(this.db, async (trx) => {
			await this.lockCleanupBeforeSourceDelete(trx);
			const result = await trx.deleteFrom("_emdash_media_usage_sources").where("source_key", "=", sourceKey).where(this.sourceMatchExpression(expectedSource)).where(this.currentCollectionExists(expectedSource.collectionId, expectedSource.collectionSlug)).executeTakeFirst();
			deleted = Number(result.numDeletedRows ?? 0) > 0;
			if (!deleted) return;
			await this.deleteSourceGenerationOccurrences(trx, sourceKey, expectedSource.currentGeneration);
		});
		return {
			deleted,
			source: await this.findSource(sourceKey)
		};
	}
	async deleteSourceIfMatchingContentAbsent(sourceKey, expectedSource, collectionSlug, contentId) {
		validateIdentifier(collectionSlug, "collection slug");
		const tableName = `ec_${collectionSlug}`;
		let deleted = false;
		await withTransaction(this.db, async (trx) => {
			await this.lockCleanupBeforeSourceDelete(trx);
			const result = await trx.deleteFrom("_emdash_media_usage_sources").where("source_key", "=", sourceKey).where(this.sourceMatchExpression(expectedSource)).where(this.currentCollectionExists(expectedSource.collectionId, expectedSource.collectionSlug)).where(sql`NOT EXISTS (SELECT 1 FROM ${sql.ref(tableName)} WHERE id = ${contentId})`).executeTakeFirst();
			deleted = Number(result.numDeletedRows ?? 0) > 0;
			if (!deleted) return;
			await this.deleteSourceGenerationOccurrences(trx, sourceKey, expectedSource.currentGeneration);
		});
		const contentPresent = deleted ? false : await this.contentRowExists(tableName, contentId);
		return {
			deleted,
			contentPresent,
			source: deleted || contentPresent ? null : await this.findSource(sourceKey)
		};
	}
	async deleteSources(sourceKeys) {
		return this.deleteSourceKeys(sourceKeys);
	}
	async deleteContentSources(collectionSlug, contentId) {
		const sourceKeys = (await this.db.selectFrom("_emdash_media_usage_sources").select("source_key").where("source_type", "=", "content").where("collection_slug", "=", collectionSlug).where("content_id", "=", contentId).execute()).map((row) => row.source_key);
		return this.deleteSourceKeys(sourceKeys);
	}
	async deleteCollectionSources(collectionSlug) {
		let deleted = 0;
		while (true) {
			const sourceRows = await this.db.selectFrom("_emdash_media_usage_sources").select("source_key").where("source_type", "=", "content").where("collection_slug", "=", collectionSlug).orderBy("source_key", "asc").limit(50).execute();
			if (sourceRows.length === 0) break;
			deleted += await this.deleteSourceKeys(sourceRows.map((row) => row.source_key));
		}
		return deleted;
	}
	async findCollectionContentSources(collectionSlug, collectionId) {
		let query = this.db.selectFrom("_emdash_media_usage_sources").selectAll().where("source_type", "=", "content").where("collection_slug", "=", collectionSlug).orderBy("source_key", "asc");
		if (collectionId !== void 0) query = query.where("collection_id", "=", collectionId);
		return (await query.execute()).map((row) => rowToSource(row));
	}
	async claimMediaUsageCleanup(input) {
		const leaseDurationSeconds = cleanupDurationSeconds(input.leaseDurationSeconds);
		const nextEligibleDelaySeconds = cleanupDurationSeconds(input.nextEligibleDelaySeconds);
		const sweepSafetyWindowSeconds = cleanupDurationSeconds(input.sweepSafetyWindowSeconds);
		const claimedAt = this.cleanupTimestampOffset(0);
		const leaseExpiresAt = this.cleanupTimestampOffset(leaseDurationSeconds);
		const nextEligibleAt = this.cleanupTimestampOffset(nextEligibleDelaySeconds);
		const sweepBeforeAt = this.cleanupTimestampOffset(-sweepSafetyWindowSeconds);
		const row = await this.db.updateTable("_emdash_media_usage_cleanup").set({
			lease_token: input.leaseToken,
			lease_expires_at: leaseExpiresAt,
			next_eligible_at: nextEligibleAt,
			last_started_at: claimedAt,
			updated_at: claimedAt,
			scan_before_at: sql`CASE
					WHEN scan_before_at IS NULL THEN ${sweepBeforeAt}
					ELSE scan_before_at
				END`
		}).where("task_key", "=", "projection_gc").where(this.cleanupTimestampIsDue("next_eligible_at")).where((eb) => eb.or([eb("lease_token", "is", null), this.cleanupTimestampIsDue("lease_expires_at")])).returning([
			"cursor_created_at",
			"cursor_id",
			"last_started_at",
			"scan_before_at",
			"consecutive_failures"
		]).executeTakeFirst();
		if (!row) return null;
		if (!row.last_started_at || !row.scan_before_at) throw new Error("Media usage cleanup claim did not persist its database timestamps");
		return {
			leaseToken: input.leaseToken,
			cursor: row.cursor_created_at && row.cursor_id ? {
				createdAt: row.cursor_created_at,
				id: row.cursor_id
			} : null,
			claimedAt: row.last_started_at,
			scanBeforeAt: row.scan_before_at,
			consecutiveFailures: row.consecutive_failures
		};
	}
	/**
	* Scans for reclaimable occurrences, or resolves to `null` when the sweep was
	* never issued because the lease is gone or the tick is out of budget. An
	* empty array means the scan ran and found nothing, which lets the caller
	* retire the sweep window; `null` must leave the cursor where it was.
	*/
	async findMediaUsageCleanupCandidates(input) {
		if (!await this.admitCleanupScan(input.cleanupLease, input.canIssueStatement)) return null;
		let query = this.db.selectFrom("_emdash_media_usage as u").leftJoin("_emdash_media_usage_sources as s", "s.source_key", "u.source_key").leftJoin("_emdash_media_usage_generation_writes as writer", (join) => join.onRef("writer.source_key", "=", "u.source_key").onRef("writer.generation", "=", "u.generation")).select([
			"u.id as id",
			"u.source_key as source_key",
			"u.generation as generation",
			"u.created_at as created_at",
			"s.current_generation as current_generation",
			"s.indexed_at as indexed_at",
			"writer.expires_at as write_lease_expires_at"
		]).where("u.created_at", "<", input.cutoff).orderBy("u.created_at", "asc").orderBy("u.id", "asc").limit(Math.max(0, Math.floor(input.limit)));
		if (input.cursor) {
			const cursor = input.cursor;
			query = query.where((eb) => eb(eb.refTuple("u.created_at", "u.id"), ">", eb.tuple(cursor.createdAt, cursor.id)));
		}
		return (await query.execute()).map((row) => ({
			id: row.id,
			sourceKey: row.source_key,
			generation: row.generation,
			createdAt: row.created_at,
			currentGeneration: row.current_generation,
			indexedAt: row.indexed_at,
			writeLeaseExpiresAt: row.write_lease_expires_at
		}));
	}
	async completeMediaUsageCleanup(input) {
		const updates = {
			lease_token: null,
			lease_expires_at: null,
			cursor_created_at: input.sweepComplete ? null : input.nextCursor?.createdAt ?? null,
			cursor_id: input.sweepComplete ? null : input.nextCursor?.id ?? null,
			...input.sweepComplete ? { scan_before_at: null } : {},
			consecutive_failures: 0,
			last_completed_at: this.cleanupTimestampOffset(0),
			last_candidate_count: input.candidateCount,
			last_deleted_orphans: input.deletedOrphans,
			last_deleted_stale: input.deletedStale,
			last_deleted_abandoned: input.deletedAbandoned,
			last_deleted_write_leases: input.deletedWriteLeases,
			last_backlog_lower_bound: input.backlogLowerBound,
			last_scan_has_more: input.scanHasMore ? 1 : 0,
			last_duration_ms: input.durationMs,
			last_error_code: null,
			updated_at: this.cleanupTimestampOffset(0)
		};
		const result = await this.db.updateTable("_emdash_media_usage_cleanup").set(updates).where("task_key", "=", "projection_gc").where("lease_token", "=", input.leaseToken).where(this.cleanupLeaseExpiryIsInFuture("_emdash_media_usage_cleanup.lease_expires_at")).executeTakeFirst();
		return Number(result.numUpdatedRows ?? 0) > 0;
	}
	async failMediaUsageCleanup(input) {
		const retryDelaySeconds = cleanupDurationSeconds(input.retryDelaySeconds);
		const result = await this.db.updateTable("_emdash_media_usage_cleanup").set({
			lease_token: null,
			lease_expires_at: null,
			next_eligible_at: this.cleanupTimestampOffset(retryDelaySeconds),
			consecutive_failures: input.consecutiveFailures,
			last_completed_at: this.cleanupTimestampOffset(0),
			last_duration_ms: input.durationMs,
			last_error_code: input.errorCode,
			updated_at: this.cleanupTimestampOffset(0)
		}).where("task_key", "=", "projection_gc").where("lease_token", "=", input.leaseToken).where(this.cleanupLeaseExpiryIsInFuture("_emdash_media_usage_cleanup.lease_expires_at")).executeTakeFirst();
		return Number(result.numUpdatedRows ?? 0) > 0;
	}
	async deleteOrphanOccurrencesOlderThan(cutoff, limit, options = {}) {
		const batchLimit = Math.floor(limit);
		if (batchLimit <= 0) return 0;
		if (options.candidateIds) return this.deleteOrphanCandidateIds(options.candidateIds.slice(0, batchLimit), cutoff, options.cleanupLease, options.canIssueStatement);
		if (!await this.admitCleanupScan(options.cleanupLease, options.canIssueStatement)) return 0;
		const rows = await this.db.selectFrom("_emdash_media_usage as u").leftJoin("_emdash_media_usage_sources as s", (join) => join.onRef("s.source_key", "=", "u.source_key")).leftJoin("_emdash_media_usage_generation_writes as writer", (join) => join.onRef("writer.source_key", "=", "u.source_key").onRef("writer.generation", "=", "u.generation")).select("u.id").where("s.source_key", "is", null).where("u.created_at", "<", cutoff).where(this.noActiveGenerationWriteExpression("u")).orderBy("u.created_at", "asc").orderBy("u.id", "asc").limit(batchLimit).execute();
		return this.deleteOrphanCandidateIds(rows.map((row) => row.id), cutoff, options.cleanupLease, options.canIssueStatement);
	}
	async deleteStaleGenerationsOlderThan(cutoff, limit, options = {}) {
		const batchLimit = Math.floor(limit);
		if (batchLimit <= 0) return 0;
		if (options.candidateIds) return this.deleteStaleCandidateIds(options.candidateIds.slice(0, batchLimit), cutoff, options.cleanupLease, options.canIssueStatement);
		if (!await this.admitCleanupScan(options.cleanupLease, options.canIssueStatement)) return 0;
		const rows = await this.db.selectFrom("_emdash_media_usage as u").innerJoin("_emdash_media_usage_sources as s", (join) => join.onRef("s.source_key", "=", "u.source_key")).leftJoin("_emdash_media_usage_generation_writes as writer", (join) => join.onRef("writer.source_key", "=", "u.source_key").onRef("writer.generation", "=", "u.generation")).select("u.id").where("u.created_at", "<", cutoff).whereRef("u.generation", "!=", "s.current_generation").whereRef("u.created_at", "<", "s.indexed_at").where(this.noActiveGenerationWriteExpression("u")).orderBy("u.created_at", "asc").orderBy("u.id", "asc").limit(batchLimit).execute();
		return this.deleteStaleCandidateIds(rows.map((row) => row.id), cutoff, options.cleanupLease, options.canIssueStatement);
	}
	async deleteAbandonedGenerationsOlderThan(cutoff, limit, options = {}) {
		const batchLimit = Math.floor(limit);
		if (batchLimit <= 0) return 0;
		if (options.candidateIds) return this.deleteAbandonedCandidateIds(options.candidateIds.slice(0, batchLimit), cutoff, options.cleanupLease, options.canIssueStatement);
		if (!await this.admitCleanupScan(options.cleanupLease, options.canIssueStatement)) return 0;
		const rows = await this.db.selectFrom("_emdash_media_usage as u").innerJoin("_emdash_media_usage_sources as s", (join) => join.onRef("s.source_key", "=", "u.source_key")).leftJoin("_emdash_media_usage_generation_writes as writer", (join) => join.onRef("writer.source_key", "=", "u.source_key").onRef("writer.generation", "=", "u.generation")).select("u.id").where("u.created_at", "<", cutoff).whereRef("u.generation", "!=", "s.current_generation").whereRef("u.created_at", ">=", "s.indexed_at").where(this.noActiveGenerationWriteExpression("u")).orderBy("u.created_at", "asc").orderBy("u.id", "asc").limit(batchLimit).execute();
		return this.deleteAbandonedCandidateIds(rows.map((row) => row.id), cutoff, options.cleanupLease, options.canIssueStatement);
	}
	async deleteExpiredGenerationWriteLeases(limit, cleanupLease, canIssueStatement) {
		const batchLimit = Math.floor(limit);
		if (batchLimit <= 0) return 0;
		if (!await this.admitCleanupScan(cleanupLease, canIssueStatement)) return 0;
		const rows = await this.db.selectFrom("_emdash_media_usage_generation_writes").select("lease_token").where(this.generationWriteLeaseHasExpired("expires_at")).orderBy("expires_at", "asc").orderBy("lease_token", "asc").limit(batchLimit).execute();
		if (rows.length === 0 || !canIssueCleanupStatement(canIssueStatement)) return 0;
		let deleteQuery = this.db.deleteFrom("_emdash_media_usage_generation_writes").where("lease_token", "in", rows.map((row) => row.lease_token)).where(this.generationWriteLeaseHasExpired("expires_at"));
		if (cleanupLease) deleteQuery = deleteQuery.where(this.activeCleanupLeaseExpression(cleanupLease));
		const result = await deleteQuery.executeTakeFirst();
		return Number(result.numDeletedRows ?? 0);
	}
	async upsertIndexStatus(input) {
		const now = input.updatedAt ?? (/* @__PURE__ */ new Date()).toISOString();
		const row = {
			adapter_id: input.adapterId,
			scope_type: input.scopeType,
			scope_key: input.scopeKey,
			status: input.status,
			schema_version: input.schemaVersion ?? 1,
			started_at: input.startedAt ?? null,
			completed_at: input.completedAt ?? null,
			cursor: input.cursor ?? null,
			indexed_source_count: input.indexedSourceCount ?? 0,
			failed_source_count: input.failedSourceCount ?? 0,
			last_error_code: input.lastErrorCode ?? null,
			updated_at: now
		};
		await this.db.insertInto("_emdash_media_usage_index_status").values(row).onConflict((oc) => oc.columns([
			"adapter_id",
			"scope_type",
			"scope_key"
		]).doUpdateSet({
			status: row.status,
			schema_version: row.schema_version,
			started_at: row.started_at,
			completed_at: row.completed_at,
			cursor: row.cursor,
			indexed_source_count: row.indexed_source_count,
			failed_source_count: row.failed_source_count,
			last_error_code: row.last_error_code,
			updated_at: row.updated_at
		})).execute();
		const status = await this.findIndexStatus(input);
		if (!status) throw new Error(`Media usage index status ${input.adapterId}:${input.scopeType}:${input.scopeKey} was not persisted`);
		return status;
	}
	async invalidateIndexStatusForSchemaChange(collectionSlug) {
		const result = await this.db.updateTable("_emdash_media_usage_index_status as status").set({
			change_epoch: sql`change_epoch + 1`,
			status: "stale",
			completed_at: null,
			cursor: null,
			last_error_code: "CONTENT_USAGE_STALE",
			reconciliation_required: 1,
			updated_at: this.sortableUtcTimestamp()
		}).where("status.adapter_id", "=", "content-media").where("status.scope_type", "=", "collection").where("status.scope_key", "=", collectionSlug).where("status.capture_state", "=", "active").where((eb) => eb.exists(eb.selectFrom("_emdash_collections as collection").select("collection.id").whereRef("collection.id", "=", "status.collection_id").whereRef("collection.slug", "=", "status.scope_key"))).where(sql`EXISTS (
					SELECT 1
					FROM _emdash_media_usage_activation AS activation
					WHERE activation.task_key = 'incremental_capture'
						AND activation.state = 'active'
				)`).executeTakeFirst();
		return Number(result.numUpdatedRows ?? 0) === 1;
	}
	async beginIndexStatusRepair(input) {
		return this.upsertIndexStatus({
			adapterId: input.adapterId,
			scopeType: input.scopeType,
			scopeKey: input.scopeKey,
			status: "running",
			schemaVersion: input.schemaVersion,
			startedAt: input.startedAt,
			completedAt: null,
			cursor: input.runToken,
			indexedSourceCount: 0,
			failedSourceCount: 0,
			lastErrorCode: null,
			updatedAt: input.updatedAt
		});
	}
	async finalizeIndexStatusRepairIfRunning(input) {
		const updates = {
			status: input.status,
			completed_at: input.completedAt,
			cursor: null,
			indexed_source_count: input.indexedSourceCount ?? 0,
			failed_source_count: input.failedSourceCount ?? 0,
			last_error_code: input.lastErrorCode ?? null,
			updated_at: input.updatedAt ?? (/* @__PURE__ */ new Date()).toISOString()
		};
		if (input.schemaVersion !== void 0) updates.schema_version = input.schemaVersion;
		const result = await this.db.updateTable("_emdash_media_usage_index_status").set(updates).where("adapter_id", "=", input.adapterId).where("scope_type", "=", input.scopeType).where("scope_key", "=", input.scopeKey).where("status", "=", "running").where("cursor", "=", input.runToken).executeTakeFirst();
		return {
			finalized: Number(result.numUpdatedRows ?? 0) > 0,
			status: await this.findIndexStatus(input)
		};
	}
	async beginIndexStatusRepairAtCurrentEpoch(input) {
		const now = this.sortableUtcTimestamp();
		const row = await this.db.updateTable("_emdash_media_usage_index_status").set({
			status: "running",
			schema_version: input.schemaVersion,
			started_at: now,
			completed_at: null,
			cursor: input.runToken,
			indexed_source_count: 0,
			failed_source_count: 0,
			last_error_code: null,
			reconciliation_required: 1,
			updated_at: now
		}).where("adapter_id", "=", input.adapterId).where("scope_type", "=", input.scopeType).where("scope_key", "=", input.scopeKey).where("collection_id", "=", input.collectionId).where("capture_state", "=", "active").where(sql`EXISTS (
					SELECT 1
					FROM _emdash_collections AS collection
					WHERE collection.id = ${input.collectionId}
						AND collection.slug = ${input.scopeKey}
				)`).where(sql`EXISTS (
					SELECT 1
					FROM _emdash_media_usage_activation AS activation
					WHERE activation.task_key = 'incremental_capture'
						AND activation.state = 'active'
				)`).returning(["change_epoch", "started_at"]).executeTakeFirst();
		if (!row?.started_at) return null;
		return {
			changeEpoch: row.change_epoch,
			startedAt: row.started_at
		};
	}
	async finalizeIndexStatusRepairAtEpoch(input) {
		const now = this.sortableUtcTimestamp();
		const updates = {
			status: input.status,
			schema_version: input.schemaVersion,
			completed_at: now,
			cursor: null,
			indexed_source_count: input.indexedSourceCount,
			failed_source_count: input.failedSourceCount,
			last_error_code: input.lastErrorCode,
			reconciliation_required: input.status === "complete" ? 0 : 1,
			updated_at: now
		};
		let query = this.db.updateTable("_emdash_media_usage_index_status").set(updates).where("adapter_id", "=", input.adapterId).where("scope_type", "=", input.scopeType).where("scope_key", "=", input.scopeKey).where("collection_id", "=", input.collectionId).where("status", "=", "running").where("cursor", "=", input.runToken).where("change_epoch", "=", input.startingEpoch).where(sql`EXISTS (
					SELECT 1
					FROM _emdash_collections AS collection
					WHERE collection.id = ${input.collectionId}
						AND collection.slug = ${input.scopeKey}
				)`);
		if (input.status === "complete") query = query.where(sql`NOT EXISTS (
					SELECT 1
					FROM _emdash_media_usage_work AS work
					WHERE work.collection_id = ${input.collectionId}
				)`);
		const result = await query.executeTakeFirst();
		const finalized = Number(result.numUpdatedRows ?? 0) > 0;
		if (!finalized) await this.db.updateTable("_emdash_media_usage_index_status").set({
			status: "stale",
			completed_at: null,
			cursor: null,
			last_error_code: "CONTENT_USAGE_REPAIR_CONFLICT",
			reconciliation_required: 1,
			updated_at: this.sortableUtcTimestamp()
		}).where("adapter_id", "=", input.adapterId).where("scope_type", "=", input.scopeType).where("scope_key", "=", input.scopeKey).where("collection_id", "=", input.collectionId).where("status", "=", "running").where("cursor", "=", input.runToken).execute();
		return {
			finalized,
			status: await this.findIndexStatusForCollection(input, input.collectionId)
		};
	}
	async recordIncrementalSuccess(input) {
		const observed = await this.db.selectFrom("_emdash_media_usage_index_status").select("change_epoch").where("adapter_id", "=", "content-media").where("scope_type", "=", "collection").where("scope_key", "=", input.collectionSlug).where("collection_id", "=", input.collectionId).where("capture_state", "=", "active").where(sql`EXISTS (
					SELECT 1
					FROM _emdash_collections AS collection
					WHERE collection.id = ${input.collectionId}
						AND collection.slug = ${input.collectionSlug}
				)`).executeTakeFirst();
		if (!observed) return false;
		const canComplete = sql`(
			reconciliation_required = 0
			AND status IN ('complete', 'stale', 'partial')
			AND NOT EXISTS (
				SELECT 1
				FROM _emdash_media_usage_work AS work
				WHERE work.collection_id = ${input.collectionId}
			)
		)`;
		const now = this.sortableUtcTimestamp();
		const result = await this.db.updateTable("_emdash_media_usage_index_status").set({
			status: sql`CASE WHEN ${canComplete} THEN 'complete' ELSE status END`,
			completed_at: sql`CASE WHEN ${canComplete} THEN ${now} ELSE completed_at END`,
			last_error_code: sql`CASE WHEN ${canComplete} THEN NULL ELSE last_error_code END`,
			cursor: sql`CASE WHEN ${canComplete} THEN NULL ELSE cursor END`,
			last_incremental_success_at: now,
			updated_at: now
		}).where("adapter_id", "=", "content-media").where("scope_type", "=", "collection").where("scope_key", "=", input.collectionSlug).where("collection_id", "=", input.collectionId).where("change_epoch", "=", observed.change_epoch).where("capture_state", "=", "active").where(sql`EXISTS (
					SELECT 1
					FROM _emdash_collections AS collection
					WHERE collection.id = ${input.collectionId}
						AND collection.slug = ${input.collectionSlug}
				)`).executeTakeFirst();
		return Number(result.numUpdatedRows ?? 0) > 0;
	}
	async prepareIncrementalFinalization(input) {
		const observed = await this.db.selectFrom("_emdash_media_usage_index_status").select(["change_epoch", "reconciliation_required"]).where("adapter_id", "=", "content-media").where("scope_type", "=", "collection").where("scope_key", "=", input.collectionSlug).where("collection_id", "=", input.collectionId).where("capture_state", "=", "active").executeTakeFirst();
		if (!observed) return { outcome: "lost" };
		if (observed.reconciliation_required !== 0) return { outcome: "not_required" };
		const marker = `incremental-finalize:${String(observed.change_epoch)}:${ulid()}`;
		const result = await this.db.updateTable("_emdash_media_usage_index_status").set({
			cursor: marker,
			updated_at: this.sortableUtcTimestamp()
		}).where("adapter_id", "=", "content-media").where("scope_type", "=", "collection").where("scope_key", "=", input.collectionSlug).where("collection_id", "=", input.collectionId).where("capture_state", "=", "active").where("reconciliation_required", "=", 0).where("change_epoch", "=", observed.change_epoch).where(sql`EXISTS (
					SELECT 1
					FROM _emdash_collections AS collection
					WHERE collection.id = ${input.collectionId}
						AND collection.slug = ${input.collectionSlug}
				)`).where(sql`NOT EXISTS (
					SELECT 1
					FROM _emdash_media_usage_collection_deletions AS deletion
					WHERE deletion.collection_id = ${input.collectionId}
				)`).executeTakeFirst();
		return Number(result.numUpdatedRows ?? 0) > 0 ? {
			outcome: "marked",
			marker
		} : { outcome: "lost" };
	}
	async recoverIncrementalFinalizations() {
		const markerMatchesEpoch = isPostgres(this.db) ? sql`status.cursor LIKE ('incremental-finalize:' || status.change_epoch::text || ':%')` : sql`status.cursor LIKE ('incremental-finalize:' || CAST(status.change_epoch AS text) || ':%')`;
		const now = (/* @__PURE__ */ new Date()).toISOString();
		return (await sql`
			UPDATE _emdash_media_usage_index_status AS status
			SET status = 'complete',
				completed_at = ${now},
				cursor = NULL,
				last_error_code = NULL,
				last_incremental_success_at = ${now},
				updated_at = ${now}
			WHERE status.adapter_id = 'content-media'
				AND status.scope_type = 'collection'
				AND status.capture_state = 'active'
				AND status.reconciliation_required = 0
				AND status.cursor IS NOT NULL
				AND ${markerMatchesEpoch}
				AND EXISTS (
					SELECT 1
					FROM _emdash_collections AS collection
					WHERE collection.id = status.collection_id
						AND collection.slug = status.scope_key
				)
				AND NOT EXISTS (
					SELECT 1
					FROM _emdash_media_usage_collection_deletions AS deletion
					WHERE deletion.collection_id = status.collection_id
				)
				AND NOT EXISTS (
					SELECT 1
					FROM _emdash_media_usage_work AS work
					WHERE work.collection_id = status.collection_id
				)
			RETURNING collection_id
		`.execute(this.db)).rows.length;
	}
	async recordIncrementalFailure(input) {
		const now = this.sortableUtcTimestamp();
		const automaticRunOwnsCoverage = sql`EXISTS (
			SELECT 1
			FROM _emdash_media_usage_reconciliations AS reconciliation
			WHERE reconciliation.collection_id = ${input.collectionId}
				AND reconciliation.run_token = cursor
		)`;
		const result = await this.db.updateTable("_emdash_media_usage_index_status").set({
			status: sql`CASE
					WHEN ${automaticRunOwnsCoverage} THEN status
					WHEN reconciliation_required = 0 THEN 'partial'
					WHEN status = 'running' THEN 'stale'
					ELSE status
				END`,
			completed_at: sql`CASE
					WHEN ${automaticRunOwnsCoverage} THEN completed_at
					WHEN reconciliation_required = 0 OR status = 'running' THEN NULL
					ELSE completed_at
				END`,
			cursor: sql`CASE
					WHEN ${automaticRunOwnsCoverage} THEN cursor
					WHEN status = 'running' THEN NULL
					ELSE cursor
				END`,
			last_error_code: input.errorCode,
			updated_at: now
		}).where("adapter_id", "=", "content-media").where("scope_type", "=", "collection").where("scope_key", "=", input.collectionSlug).where("collection_id", "=", input.collectionId).where(sql`EXISTS (
					SELECT 1
					FROM _emdash_media_usage_work AS work
					WHERE work.collection_id = ${input.collectionId}
						AND work.content_id = ${input.contentId}
						AND work.work_version = ${input.workVersion}
						AND work.state = 'failed'
						AND work.last_error_code = ${input.errorCode}
				)`).where(sql`EXISTS (
					SELECT 1
					FROM _emdash_collections AS collection
					WHERE collection.id = ${input.collectionId}
						AND collection.slug = ${input.collectionSlug}
				)`).executeTakeFirst();
		return Number(result.numUpdatedRows ?? 0) > 0;
	}
	async recordIncrementalFailuresByCollection(input) {
		const collectionIds = [...new Set(input.collectionIds)];
		if (collectionIds.length === 0) return /* @__PURE__ */ new Set();
		const collections = jsonTextValues(this.db, collectionIds);
		const now = (/* @__PURE__ */ new Date()).toISOString();
		const result = await sql`
			WITH failed_collections AS (${collections})
			UPDATE _emdash_media_usage_index_status AS status
			SET status = CASE
					WHEN EXISTS (
						SELECT 1
						FROM _emdash_media_usage_reconciliations AS reconciliation
						WHERE reconciliation.collection_id = status.collection_id
							AND reconciliation.run_token = status.cursor
					) THEN status.status
					WHEN status.reconciliation_required = 0 THEN 'partial'
					WHEN status.status = 'running' THEN 'stale'
					ELSE status.status
				END,
				completed_at = CASE
					WHEN EXISTS (
						SELECT 1
						FROM _emdash_media_usage_reconciliations AS reconciliation
						WHERE reconciliation.collection_id = status.collection_id
							AND reconciliation.run_token = status.cursor
					) THEN status.completed_at
					WHEN status.reconciliation_required = 0 OR status.status = 'running' THEN NULL
					ELSE status.completed_at
				END,
				cursor = CASE
					WHEN EXISTS (
						SELECT 1
						FROM _emdash_media_usage_reconciliations AS reconciliation
						WHERE reconciliation.collection_id = status.collection_id
							AND reconciliation.run_token = status.cursor
					) THEN status.cursor
					WHEN status.status = 'running' THEN NULL
					ELSE status.cursor
				END,
				last_error_code = ${input.errorCode},
				updated_at = ${now}
			WHERE status.adapter_id = 'content-media'
				AND status.scope_type = 'collection'
				AND status.collection_id IN (SELECT value FROM failed_collections)
				AND EXISTS (
					SELECT 1
					FROM _emdash_media_usage_work AS work
					WHERE work.collection_id = status.collection_id
						AND work.state = 'failed'
						AND work.last_error_code = ${input.errorCode}
				)
				AND EXISTS (
					SELECT 1
					FROM _emdash_collections AS collection
					WHERE collection.id = status.collection_id
						AND collection.slug = status.scope_key
				)
			RETURNING collection_id
		`.execute(this.db);
		return new Set(result.rows.map((row) => row.collection_id));
	}
	async findIndexStatus(identity) {
		const row = await this.db.selectFrom("_emdash_media_usage_index_status").selectAll().where("adapter_id", "=", identity.adapterId).where("scope_type", "=", identity.scopeType).where("scope_key", "=", identity.scopeKey).executeTakeFirst();
		return row ? rowToIndexStatus(row) : null;
	}
	async findIndexStatusForCollection(identity, collectionId) {
		const row = await this.db.selectFrom("_emdash_media_usage_index_status").selectAll().where("adapter_id", "=", identity.adapterId).where("scope_type", "=", identity.scopeType).where("scope_key", "=", identity.scopeKey).where("collection_id", "=", collectionId).executeTakeFirst();
		return row ? rowToIndexStatus(row) : null;
	}
	async deleteIndexStatus(identity, collectionId) {
		let query = this.db.deleteFrom("_emdash_media_usage_index_status").where("adapter_id", "=", identity.adapterId).where("scope_type", "=", identity.scopeType).where("scope_key", "=", identity.scopeKey);
		if (collectionId !== void 0) query = query.where("collection_id", "=", collectionId);
		const result = await query.executeTakeFirst();
		return Number(result.numDeletedRows ?? 0);
	}
	sortableUtcTimestamp() {
		return isPostgres(this.db) ? sql`to_char(clock_timestamp() AT TIME ZONE 'UTC', 'YYYY-MM-DD"T"HH24:MI:SS.MS"Z"')` : sql`strftime('%Y-%m-%dT%H:%M:%fZ', 'now')`;
	}
	async findCurrentUsagePage(applyFilter, options) {
		const limit = Math.min(Math.max(1, options.limit ?? 50), 100);
		let query = applyFilter(this.currentUsageBaseQuery()).orderBy("u.id", "asc").limit(limit + 1);
		if (options.cursor) {
			const { id } = decodeCursor(options.cursor);
			query = query.where("u.id", ">", id);
		}
		const rows = await query.execute();
		const items = rows.slice(0, limit).map(rowToUsageRecord);
		const result = { items };
		if (rows.length > limit && items.length > 0) {
			const last = items.at(-1);
			result.nextCursor = encodeCursor(last.occurrence.id, last.occurrence.id);
		}
		return result;
	}
	currentUsageBaseQuery() {
		return this.db.selectFrom("_emdash_media_usage_sources as s").innerJoin("_emdash_media_usage as u", (join) => join.onRef("u.source_key", "=", "s.source_key").onRef("u.generation", "=", "s.current_generation")).select(currentUsageSelect);
	}
	currentContentMediaUsageBaseQuery() {
		return this.db.selectFrom("_emdash_media_usage as u").crossJoin("_emdash_media_usage_sources as s").innerJoin("_emdash_collections as collection", "collection.slug", "s.collection_slug").whereRef("s.source_key", "=", "u.source_key").whereRef("s.current_generation", "=", "u.generation").where("s.source_type", "=", "content").where("s.collection_slug", "is not", null).where("s.content_id", "is not", null).where("s.source_variant", "in", ["columns", "draft_overlay"]).where(contentSourceMatchesActiveCollection("s", "collection.id")).where(CONTENT_SOURCE_ELIGIBILITY);
	}
	async deleteOrphanCandidateIds(ids, cutoff, cleanupLease, canIssueStatement) {
		let deleted = 0;
		for (const idBatch of chunks([...ids], cleanupDeleteBatchSize(cleanupLease))) {
			if (!canIssueCleanupStatement(canIssueStatement)) break;
			if (cleanupLease) {
				await this.markOrphanCandidatesForCleanup(idBatch, cutoff, cleanupLease);
				if (!canIssueCleanupStatement(canIssueStatement)) break;
			}
			let query = this.db.deleteFrom("_emdash_media_usage").where("id", "in", idBatch).where("created_at", "<", cutoff).where(sql`NOT EXISTS (SELECT 1 FROM _emdash_media_usage_sources source WHERE source.source_key = _emdash_media_usage.source_key)`).where(this.noActiveGenerationWriteExpression());
			if (cleanupLease) query = query.where("cleanup_lease_token", "=", cleanupLease.leaseToken).where(this.activeCleanupLeaseExpression(cleanupLease));
			const result = await query.executeTakeFirst();
			deleted += Number(result.numDeletedRows ?? 0);
		}
		return deleted;
	}
	async deleteStaleCandidateIds(ids, cutoff, cleanupLease, canIssueStatement) {
		let deleted = 0;
		for (const idBatch of chunks([...ids], cleanupDeleteBatchSize(cleanupLease))) {
			if (!canIssueCleanupStatement(canIssueStatement)) break;
			if (cleanupLease) {
				await this.markStaleCandidatesForCleanup(idBatch, cutoff, cleanupLease);
				if (!canIssueCleanupStatement(canIssueStatement)) break;
			}
			let query = this.db.deleteFrom("_emdash_media_usage").where("id", "in", idBatch).where("created_at", "<", cutoff).where((eb) => eb.exists(eb.selectFrom("_emdash_media_usage_sources as source").select("source.source_key").whereRef("source.source_key", "=", "_emdash_media_usage.source_key").whereRef("source.current_generation", "!=", "_emdash_media_usage.generation").whereRef("_emdash_media_usage.created_at", "<", "source.indexed_at"))).where(this.noActiveGenerationWriteExpression());
			if (cleanupLease) query = query.where("cleanup_lease_token", "=", cleanupLease.leaseToken).where(this.activeCleanupLeaseExpression(cleanupLease));
			const result = await query.executeTakeFirst();
			deleted += Number(result.numDeletedRows ?? 0);
		}
		return deleted;
	}
	async deleteAbandonedCandidateIds(ids, cutoff, cleanupLease, canIssueStatement) {
		let deleted = 0;
		for (const idBatch of chunks([...ids], cleanupDeleteBatchSize(cleanupLease))) {
			if (!canIssueCleanupStatement(canIssueStatement)) break;
			if (cleanupLease) {
				await this.markAbandonedCandidatesForCleanup(idBatch, cutoff, cleanupLease);
				if (!canIssueCleanupStatement(canIssueStatement)) break;
			}
			let query = this.db.deleteFrom("_emdash_media_usage").where("id", "in", idBatch).where("created_at", "<", cutoff).where((eb) => eb.exists(eb.selectFrom("_emdash_media_usage_sources as source").select("source.source_key").whereRef("source.source_key", "=", "_emdash_media_usage.source_key").whereRef("source.current_generation", "!=", "_emdash_media_usage.generation").whereRef("_emdash_media_usage.created_at", ">=", "source.indexed_at"))).where(this.noActiveGenerationWriteExpression());
			if (cleanupLease) query = query.where("cleanup_lease_token", "=", cleanupLease.leaseToken).where(this.activeCleanupLeaseExpression(cleanupLease));
			const result = await query.executeTakeFirst();
			deleted += Number(result.numDeletedRows ?? 0);
		}
		return deleted;
	}
	async markOrphanCandidatesForCleanup(ids, cutoff, cleanupLease) {
		await this.db.updateTable("_emdash_media_usage").set({ cleanup_lease_token: cleanupLease.leaseToken }).where("id", "in", ids).where("created_at", "<", cutoff).where(sql`NOT EXISTS (SELECT 1 FROM _emdash_media_usage_sources source WHERE source.source_key = _emdash_media_usage.source_key)`).where(this.noActiveGenerationWriteExpression()).where(this.activeCleanupLeaseExpression(cleanupLease)).execute();
	}
	async markStaleCandidatesForCleanup(ids, cutoff, cleanupLease) {
		await this.db.updateTable("_emdash_media_usage").set({ cleanup_lease_token: cleanupLease.leaseToken }).where("id", "in", ids).where("created_at", "<", cutoff).where((eb) => eb.exists(eb.selectFrom("_emdash_media_usage_sources as source").select("source.source_key").whereRef("source.source_key", "=", "_emdash_media_usage.source_key").whereRef("source.current_generation", "!=", "_emdash_media_usage.generation").whereRef("_emdash_media_usage.created_at", "<", "source.indexed_at"))).where(this.noActiveGenerationWriteExpression()).where(this.activeCleanupLeaseExpression(cleanupLease)).execute();
	}
	async markAbandonedCandidatesForCleanup(ids, cutoff, cleanupLease) {
		await this.db.updateTable("_emdash_media_usage").set({ cleanup_lease_token: cleanupLease.leaseToken }).where("id", "in", ids).where("created_at", "<", cutoff).where((eb) => eb.exists(eb.selectFrom("_emdash_media_usage_sources as source").select("source.source_key").whereRef("source.source_key", "=", "_emdash_media_usage.source_key").whereRef("source.current_generation", "!=", "_emdash_media_usage.generation").whereRef("_emdash_media_usage.created_at", ">=", "source.indexed_at"))).where(this.noActiveGenerationWriteExpression()).where(this.activeCleanupLeaseExpression(cleanupLease)).execute();
	}
	noActiveGenerationWriteExpression(usageTable = "_emdash_media_usage") {
		const sourceKey = sql.ref(`${usageTable}.source_key`);
		const generation = sql.ref(`${usageTable}.generation`);
		return sql`NOT EXISTS (
				SELECT 1
				FROM _emdash_media_usage_generation_writes AS writer
				WHERE writer.source_key = ${sourceKey}
					AND writer.generation = ${generation}
					AND ${this.generationWriteLeaseExpiryIsInFuture("writer.expires_at")}
			)`;
	}
	/**
	* Gates a bounded cleanup scan on the lease and the tick's statement budget.
	*
	* The budget is re-read after the lease row because that read is itself a
	* statement: an isolate suspended across it can resume with the budget spent.
	*/
	async admitCleanupScan(cleanupLease, canIssueStatement) {
		if (!canIssueCleanupStatement(canIssueStatement)) return false;
		if (!cleanupLease) return true;
		return await this.holdsCleanupLease(cleanupLease) && canIssueCleanupStatement(canIssueStatement);
	}
	/**
	* Reads the lease row on its own so a lost lease can short-circuit a sweep.
	*
	* As a row-level `EXISTS` inside a `LIMIT`ed scan this predicate is constant
	* across every candidate row: when it is false the limit is unreachable and
	* the scan reads the whole `created_at` range before returning nothing.
	* Mutating statements still carry {@link activeCleanupLeaseExpression},
	* which is what actually fences a displaced owner.
	*/
	async holdsCleanupLease(cleanupLease) {
		let query = this.db.selectFrom("_emdash_media_usage_cleanup").select("task_key").where("task_key", "=", "projection_gc").where("lease_token", "=", cleanupLease.leaseToken).where(this.cleanupLeaseExpiryIsInFuture("_emdash_media_usage_cleanup.lease_expires_at"));
		if (isPostgres(this.db)) query = query.forUpdate();
		return await query.executeTakeFirst() !== void 0;
	}
	activeCleanupLeaseExpression(cleanupLease) {
		const rowLock = isPostgres(this.db) ? sql` FOR UPDATE` : sql``;
		return sql`EXISTS (
				SELECT 1
				FROM _emdash_media_usage_cleanup AS cleanup
				WHERE cleanup.task_key = 'projection_gc'
					AND cleanup.lease_token = ${cleanupLease.leaseToken}
					AND ${this.cleanupLeaseExpiryIsInFuture("cleanup.lease_expires_at")}
				${rowLock}
			)`;
	}
	cleanupLeaseExpiryIsInFuture(column) {
		const leaseExpiresAt = sql.ref(column);
		return isPostgres(this.db) ? sql`${leaseExpiresAt}::timestamptz > clock_timestamp()` : sql`${leaseExpiresAt} > strftime('%Y-%m-%dT%H:%M:%fZ', 'now')`;
	}
	cleanupTimestampIsDue(column) {
		const timestamp = sql.ref(column);
		return isPostgres(this.db) ? sql`${timestamp}::timestamptz <= clock_timestamp()` : sql`${timestamp} <= strftime('%Y-%m-%dT%H:%M:%fZ', 'now')`;
	}
	cleanupTimestampOffset(offsetSeconds) {
		if (isPostgres(this.db)) return sql`to_char(
				(clock_timestamp() AT TIME ZONE 'UTC') + (${offsetSeconds} * INTERVAL '1 second'),
				'YYYY-MM-DD"T"HH24:MI:SS.MS"Z"'
			)`;
		return sql`strftime(
			'%Y-%m-%dT%H:%M:%fZ',
			'now',
			${`${offsetSeconds >= 0 ? "+" : ""}${offsetSeconds} seconds`}
		)`;
	}
	generationWriteLeaseHasExpired(column) {
		const leaseExpiresAt = sql.ref(column);
		return isPostgres(this.db) ? sql`${leaseExpiresAt}::timestamptz <= clock_timestamp()` : sql`${leaseExpiresAt} <= strftime('%Y-%m-%dT%H:%M:%fZ', 'now')`;
	}
	async deleteSourceKeys(sourceKeys) {
		const uniqueSourceKeys = [...new Set(sourceKeys)];
		if (uniqueSourceKeys.length === 0) return 0;
		return withTransaction(this.db, async (trx) => {
			await this.lockCleanupBeforeSourceDelete(trx);
			let deleted = 0;
			for (const sourceKeyBatch of chunks(uniqueSourceKeys, 50)) {
				const result = await trx.deleteFrom("_emdash_media_usage_sources").where("source_key", "in", sourceKeyBatch).executeTakeFirst();
				deleted += Number(result.numDeletedRows ?? 0);
				await trx.updateTable("_emdash_media_usage").set({ cleanup_lease_token: null }).where("source_key", "in", sourceKeyBatch).execute();
				await trx.deleteFrom("_emdash_media_usage").where("source_key", "in", sourceKeyBatch).execute();
			}
			return deleted;
		});
	}
	async deleteSourceGenerationOccurrences(db, sourceKey, generation) {
		await db.updateTable("_emdash_media_usage").set({ cleanup_lease_token: null }).where("source_key", "=", sourceKey).where("generation", "=", generation).execute();
		await db.deleteFrom("_emdash_media_usage").where("source_key", "=", sourceKey).where("generation", "=", generation).execute();
	}
	async lockCleanupBeforeSourceDelete(db) {
		if (!isPostgres(this.db)) return;
		await sql`
			SELECT 1
			FROM _emdash_media_usage_cleanup
			WHERE task_key = 'projection_gc'
			FOR SHARE
		`.execute(db);
	}
	async insertOccurrences(db, sourceKey, generation, occurrences, now) {
		if (occurrences.length === 0) return;
		const rows = occurrences.map((occurrence) => ({
			id: ulid(),
			source_key: sourceKey,
			generation,
			field_slug: occurrence.fieldSlug,
			field_path: occurrence.fieldPath,
			occurrence_index: occurrence.occurrenceIndex ?? 0,
			reference_type: occurrence.referenceType,
			media_id: occurrence.mediaId,
			provider: occurrence.provider,
			provider_asset_id: occurrence.providerAssetId,
			media_kind: occurrence.mediaKind ?? null,
			mime_type: occurrence.mimeType ?? null,
			created_at: now
		}));
		for (const rowBatch of chunks(rows, OCCURRENCE_INSERT_BATCH_SIZE)) await db.insertInto("_emdash_media_usage").values(rowBatch).execute();
	}
	async insertBatchOccurrences(rows) {
		for (const rowBatch of chunkJsonRows(rows)) {
			const input = this.occurrenceBatchInput(JSON.stringify(rowBatch));
			await sql`
				WITH input AS (${input})
				INSERT INTO _emdash_media_usage (
					id, source_key, generation, field_slug, field_path, occurrence_index,
					reference_type, media_id, provider, provider_asset_id, media_kind,
					mime_type, created_at
				)
				SELECT
					id, source_key, generation, field_slug, field_path, occurrence_index,
					reference_type, media_id, provider, provider_asset_id, media_kind,
					mime_type, created_at
				FROM input
				WHERE EXISTS (
					SELECT 1
					FROM _emdash_media_usage_generation_writes AS writer
					WHERE writer.source_key = input.source_key
						AND writer.generation = input.generation
						AND writer.lease_token = input.lease_token
						AND ${this.generationWriteLeaseExpiryIsInFuture("writer.expires_at")}
				)
			`.execute(this.db);
		}
	}
	occurrenceBatchInput(payload) {
		if (isPostgres(this.db)) return sql`
				SELECT
					entry.value ->> 'id' AS id,
					entry.value ->> 'source_key' AS source_key,
					entry.value ->> 'generation' AS generation,
					entry.value ->> 'field_slug' AS field_slug,
					entry.value ->> 'field_path' AS field_path,
					CAST(entry.value ->> 'occurrence_index' AS integer) AS occurrence_index,
					entry.value ->> 'reference_type' AS reference_type,
					entry.value ->> 'media_id' AS media_id,
					entry.value ->> 'provider' AS provider,
					entry.value ->> 'provider_asset_id' AS provider_asset_id,
					entry.value ->> 'media_kind' AS media_kind,
					entry.value ->> 'mime_type' AS mime_type,
					entry.value ->> 'created_at' AS created_at,
					entry.value ->> 'lease_token' AS lease_token
				FROM jsonb_array_elements(${payload}::jsonb) AS entry(value)
			`;
		return sql`
			SELECT
				json_extract(entry.value, '$.id') AS id,
				json_extract(entry.value, '$.source_key') AS source_key,
				json_extract(entry.value, '$.generation') AS generation,
				json_extract(entry.value, '$.field_slug') AS field_slug,
				json_extract(entry.value, '$.field_path') AS field_path,
				CAST(json_extract(entry.value, '$.occurrence_index') AS integer) AS occurrence_index,
				json_extract(entry.value, '$.reference_type') AS reference_type,
				json_extract(entry.value, '$.media_id') AS media_id,
				json_extract(entry.value, '$.provider') AS provider,
				json_extract(entry.value, '$.provider_asset_id') AS provider_asset_id,
				json_extract(entry.value, '$.media_kind') AS media_kind,
				json_extract(entry.value, '$.mime_type') AS mime_type,
				json_extract(entry.value, '$.created_at') AS created_at,
				json_extract(entry.value, '$.lease_token') AS lease_token
			FROM json_each(${payload}) AS entry
		`;
	}
	sourceBatchInput(payload) {
		if (isPostgres(this.db)) return sql`
				SELECT
					entry.value ->> 'source_key' AS source_key,
					entry.value ->> 'source_type' AS source_type,
					entry.value ->> 'collection_id' AS collection_id,
					entry.value ->> 'collection_slug' AS collection_slug,
					entry.value ->> 'content_id' AS content_id,
					entry.value ->> 'source_variant' AS source_variant,
					entry.value ->> 'locale' AS locale,
					entry.value ->> 'translation_group' AS translation_group,
					entry.value ->> 'content_slug' AS content_slug,
					entry.value ->> 'content_title' AS content_title,
					entry.value ->> 'content_status' AS content_status,
					entry.value ->> 'content_scheduled_at' AS content_scheduled_at,
					entry.value ->> 'content_deleted_at' AS content_deleted_at,
					entry.value ->> 'revision_id' AS revision_id,
					entry.value ->> 'current_generation' AS current_generation,
					CAST(entry.value ->> 'schema_version' AS integer) AS schema_version,
					entry.value ->> 'source_updated_at' AS source_updated_at,
					CAST(entry.value ->> 'source_version' AS bigint) AS source_version,
					entry.value ->> 'source_fingerprint' AS source_fingerprint,
					CAST(entry.value ->> 'identity_version' AS integer) AS identity_version,
					entry.value ->> 'source_completeness' AS source_completeness,
					entry.value ->> 'last_attempted_at' AS last_attempted_at,
					entry.value ->> 'last_error_code' AS last_error_code,
					entry.value ->> 'indexed_at' AS indexed_at,
					entry.value ->> 'updated_at' AS updated_at,
					entry.value ->> 'lease_token' AS lease_token,
					entry.value ->> 'expected_generation' AS expected_generation,
					entry.value ->> 'expected_collection_id' AS expected_collection_id,
					entry.value ->> 'expected_updated_at' AS expected_updated_at,
					entry.value ->> 'expected_source_fingerprint' AS expected_source_fingerprint,
					entry.value ->> 'expected_source_updated_at' AS expected_source_updated_at,
					CAST(entry.value ->> 'expected_source_version' AS bigint) AS expected_source_version,
					CAST(entry.value ->> 'expected_identity_version' AS integer) AS expected_identity_version,
					entry.value ->> 'expected_revision_id' AS expected_revision_id,
					entry.value ->> 'expected_source_completeness' AS expected_source_completeness,
					entry.value ->> 'expected_last_attempted_at' AS expected_last_attempted_at,
					entry.value ->> 'expected_last_error_code' AS expected_last_error_code
				FROM jsonb_array_elements(${payload}::jsonb) AS entry(value)
			`;
		return sql`
			SELECT
				json_extract(entry.value, '$.source_key') AS source_key,
				json_extract(entry.value, '$.source_type') AS source_type,
				json_extract(entry.value, '$.collection_id') AS collection_id,
				json_extract(entry.value, '$.collection_slug') AS collection_slug,
				json_extract(entry.value, '$.content_id') AS content_id,
				json_extract(entry.value, '$.source_variant') AS source_variant,
				json_extract(entry.value, '$.locale') AS locale,
				json_extract(entry.value, '$.translation_group') AS translation_group,
				json_extract(entry.value, '$.content_slug') AS content_slug,
				json_extract(entry.value, '$.content_title') AS content_title,
				json_extract(entry.value, '$.content_status') AS content_status,
				json_extract(entry.value, '$.content_scheduled_at') AS content_scheduled_at,
				json_extract(entry.value, '$.content_deleted_at') AS content_deleted_at,
				json_extract(entry.value, '$.revision_id') AS revision_id,
				json_extract(entry.value, '$.current_generation') AS current_generation,
				CAST(json_extract(entry.value, '$.schema_version') AS integer) AS schema_version,
				json_extract(entry.value, '$.source_updated_at') AS source_updated_at,
				CAST(json_extract(entry.value, '$.source_version') AS integer) AS source_version,
				json_extract(entry.value, '$.source_fingerprint') AS source_fingerprint,
				CAST(json_extract(entry.value, '$.identity_version') AS integer) AS identity_version,
				json_extract(entry.value, '$.source_completeness') AS source_completeness,
				json_extract(entry.value, '$.last_attempted_at') AS last_attempted_at,
				json_extract(entry.value, '$.last_error_code') AS last_error_code,
				json_extract(entry.value, '$.indexed_at') AS indexed_at,
				json_extract(entry.value, '$.updated_at') AS updated_at,
				json_extract(entry.value, '$.lease_token') AS lease_token,
				json_extract(entry.value, '$.expected_generation') AS expected_generation,
				json_extract(entry.value, '$.expected_collection_id') AS expected_collection_id,
				json_extract(entry.value, '$.expected_updated_at') AS expected_updated_at,
				json_extract(entry.value, '$.expected_source_fingerprint') AS expected_source_fingerprint,
				json_extract(entry.value, '$.expected_source_updated_at') AS expected_source_updated_at,
				CAST(json_extract(entry.value, '$.expected_source_version') AS integer) AS expected_source_version,
				CAST(json_extract(entry.value, '$.expected_identity_version') AS integer) AS expected_identity_version,
				json_extract(entry.value, '$.expected_revision_id') AS expected_revision_id,
				json_extract(entry.value, '$.expected_source_completeness') AS expected_source_completeness,
				json_extract(entry.value, '$.expected_last_attempted_at') AS expected_last_attempted_at,
				json_extract(entry.value, '$.expected_last_error_code') AS expected_last_error_code
			FROM json_each(${payload}) AS entry
		`;
	}
	generationWriteBatchInput(payload) {
		if (isPostgres(this.db)) return sql`
				SELECT
					entry.value ->> 'source_key' AS source_key,
					entry.value ->> 'collection_id' AS collection_id,
					entry.value ->> 'collection_slug' AS collection_slug,
					entry.value ->> 'generation' AS generation,
					entry.value ->> 'lease_token' AS lease_token,
					entry.value ->> 'expires_at' AS expires_at,
					entry.value ->> 'created_at' AS created_at
				FROM jsonb_array_elements(${payload}::jsonb) AS entry(value)
			`;
		return sql`
			SELECT
				json_extract(entry.value, '$.source_key') AS source_key,
				json_extract(entry.value, '$.collection_id') AS collection_id,
				json_extract(entry.value, '$.collection_slug') AS collection_slug,
				json_extract(entry.value, '$.generation') AS generation,
				json_extract(entry.value, '$.lease_token') AS lease_token,
				json_extract(entry.value, '$.expires_at') AS expires_at,
				json_extract(entry.value, '$.created_at') AS created_at
			FROM json_each(${payload}) AS entry
		`;
	}
	batchRefsMatch(left, right) {
		const leftRef = sql.ref(left);
		const rightRef = sql.ref(right);
		return isPostgres(this.db) ? sql`${leftRef} IS NOT DISTINCT FROM ${rightRef}` : sql`${leftRef} IS ${rightRef}`;
	}
	async lockCanonicalSourceCollection(db, source) {
		if (source.collectionId === void 0 || source.collectionId === null) return true;
		if (!source.collectionSlug) return false;
		if (!isPostgres(this.db)) return true;
		return await db.selectFrom("_emdash_collections").select("id").where("id", "=", source.collectionId).where("slug", "=", source.collectionSlug).forKeyShare().executeTakeFirst() !== void 0;
	}
	async upsertSource(db, source, generation, now, leaseToken) {
		const row = this.buildSourceRow(source, generation, now);
		return this.persistSourceIfWriteLease(db, row, leaseToken, sql`
				ON CONFLICT (source_key) DO UPDATE SET
					source_type = excluded.source_type,
					collection_id = excluded.collection_id,
					collection_slug = excluded.collection_slug,
					content_id = excluded.content_id,
					source_variant = excluded.source_variant,
					locale = excluded.locale,
					translation_group = excluded.translation_group,
					content_slug = excluded.content_slug,
					content_title = excluded.content_title,
					content_status = excluded.content_status,
					content_scheduled_at = excluded.content_scheduled_at,
					content_deleted_at = excluded.content_deleted_at,
					revision_id = excluded.revision_id,
					current_generation = excluded.current_generation,
					schema_version = excluded.schema_version,
					source_updated_at = excluded.source_updated_at,
					source_version = excluded.source_version,
					source_fingerprint = excluded.source_fingerprint,
					identity_version = excluded.identity_version,
					source_completeness = excluded.source_completeness,
					last_attempted_at = excluded.last_attempted_at,
					last_error_code = excluded.last_error_code,
					indexed_at = excluded.indexed_at,
					updated_at = excluded.updated_at
			`);
	}
	async insertSourceIfAbsent(db, row, leaseToken) {
		return this.persistSourceIfWriteLease(db, row, leaseToken, sql`ON CONFLICT (source_key) DO NOTHING`);
	}
	async persistSourceIfWriteLease(db, row, leaseToken, conflict) {
		const result = await sql`
			INSERT INTO _emdash_media_usage_sources (
				source_key,
				source_type,
				collection_id,
				collection_slug,
				content_id,
				source_variant,
				locale,
				translation_group,
				content_slug,
				content_title,
				content_status,
				content_scheduled_at,
				content_deleted_at,
				revision_id,
				current_generation,
				schema_version,
				source_updated_at,
				source_version,
				source_fingerprint,
				identity_version,
				source_completeness,
				last_attempted_at,
				last_error_code,
				indexed_at,
				updated_at
			)
			SELECT
				${row.source_key},
				${row.source_type},
				${row.collection_id},
				${row.collection_slug},
				${row.content_id},
				${row.source_variant},
				${row.locale},
				${row.translation_group},
				${row.content_slug},
				${row.content_title},
				${row.content_status},
				${row.content_scheduled_at},
				${row.content_deleted_at},
				${row.revision_id},
				${row.current_generation},
				${row.schema_version},
				${row.source_updated_at},
				${row.source_version},
				${row.source_fingerprint},
				${row.identity_version},
				${row.source_completeness},
				${row.last_attempted_at},
				${row.last_error_code},
				${row.indexed_at},
				${row.updated_at}
			WHERE EXISTS (
				SELECT 1
				FROM _emdash_media_usage_generation_writes
				WHERE source_key = ${row.source_key}
					AND generation = ${row.current_generation}
					AND lease_token = ${leaseToken}
					AND ${this.generationWriteLeaseExpiryIsInFuture("expires_at")}
			)
			AND ${this.currentCollectionExists(row.collection_id, row.collection_slug)}
			AND ${this.currentCanonicalContentExists(row)}
			${conflict}
		`.execute(db);
		return Number(result.numAffectedRows ?? 0) > 0;
	}
	generationWriteLeaseExpression(row, leaseToken) {
		return (eb) => eb.exists(eb.selectFrom("_emdash_media_usage_generation_writes").select("source_key").where("source_key", "=", row.source_key).where("generation", "=", row.current_generation).where("lease_token", "=", leaseToken).where(this.generationWriteLeaseExpiryIsInFuture("_emdash_media_usage_generation_writes.expires_at")));
	}
	generationWriteLeaseExpiryIsInFuture(column) {
		const leaseExpiresAt = sql.ref(column);
		return isPostgres(this.db) ? sql`${leaseExpiresAt}::timestamptz > clock_timestamp()` : sql`${leaseExpiresAt} > strftime('%Y-%m-%dT%H:%M:%fZ', 'now')`;
	}
	async withGenerationWriteLease(source, generation, write) {
		const leaseToken = ulid();
		const owner = (await sql`
			INSERT INTO _emdash_media_usage_generation_writes (
				source_key, generation, lease_token, expires_at, created_at
			)
			SELECT
				${source.sourceKey},
				${generation},
				${leaseToken},
				${this.generationWriteLeaseTimestampOffset(MEDIA_USAGE_GENERATION_WRITE_LEASE_MS / 1e3)},
				${this.generationWriteLeaseTimestampOffset(0)}
			WHERE ${this.currentCollectionExists(source.collectionId ?? null, source.collectionSlug ?? null)}
			RETURNING created_at
		`.execute(this.db)).rows[0];
		if (!owner) return false;
		try {
			await write(leaseToken, owner.created_at);
			return true;
		} finally {
			try {
				await this.db.deleteFrom("_emdash_media_usage_generation_writes").where("source_key", "=", source.sourceKey).where("generation", "=", generation).where("lease_token", "=", leaseToken).execute();
			} catch (error) {
				console.error("[media-usage] Failed to release generation write lease:", error);
			}
		}
	}
	generationWriteLeaseTimestampOffset(offsetSeconds) {
		if (isPostgres(this.db)) return sql`to_char(
				(clock_timestamp() AT TIME ZONE 'UTC') + (${offsetSeconds} * INTERVAL '1 second'),
				'YYYY-MM-DD"T"HH24:MI:SS.MS"Z"'
			)`;
		return sql`strftime(
			'%Y-%m-%dT%H:%M:%fZ',
			'now',
			${`${offsetSeconds >= 0 ? "+" : ""}${offsetSeconds} seconds`}
		)`;
	}
	async updateSourceIfGeneration(db, row, expectedCurrentGeneration, leaseToken) {
		const result = await db.updateTable("_emdash_media_usage_sources").set(this.sourceUpdateSet(row)).where("source_key", "=", row.source_key).where("current_generation", "=", expectedCurrentGeneration).where(this.generationWriteLeaseExpression(row, leaseToken)).where(this.currentCollectionExists(row.collection_id, row.collection_slug)).where(this.currentCanonicalContentExists(row)).executeTakeFirst();
		return Number(result.numUpdatedRows ?? 0) > 0;
	}
	async updateSourceIfMatching(db, row, expectedSource, leaseToken) {
		const result = await db.updateTable("_emdash_media_usage_sources").set(this.sourceUpdateSet(row)).where("source_key", "=", row.source_key).where(this.sourceMatchExpression(expectedSource)).where(this.generationWriteLeaseExpression(row, leaseToken)).where(this.currentCollectionExists(row.collection_id, row.collection_slug)).where(this.currentCanonicalContentExists(row)).executeTakeFirst();
		return Number(result.numUpdatedRows ?? 0) > 0;
	}
	async updateAttemptedSourceIfMatching(db, source, row, expectedSource) {
		const result = await db.updateTable("_emdash_media_usage_sources").set(this.attemptedSourceUpdateSet(source, row)).where("source_key", "=", row.source_key).where(this.sourceMatchExpression(expectedSource)).where(this.currentCollectionExists(row.collection_id, row.collection_slug)).where(this.currentCanonicalContentExists(row)).executeTakeFirst();
		return Number(result.numUpdatedRows ?? 0) > 0;
	}
	sourceMatchExpression(expectedSource) {
		return (eb) => eb.and([
			eb("current_generation", "=", expectedSource.currentGeneration),
			eb("source_completeness", "=", expectedSource.sourceCompleteness),
			this.nullableStringExpression(eb, "collection_id", expectedSource.collectionId),
			this.nullableStringExpression(eb, "updated_at", expectedSource.updatedAt),
			this.nullableStringExpression(eb, "source_fingerprint", expectedSource.sourceFingerprint),
			this.nullableStringExpression(eb, "source_updated_at", expectedSource.sourceUpdatedAt),
			this.nullableNumberExpression(eb, "source_version", expectedSource.sourceVersion),
			this.nullableNumberExpression(eb, "identity_version", expectedSource.identityVersion),
			this.nullableStringExpression(eb, "revision_id", expectedSource.revisionId),
			this.nullableStringExpression(eb, "last_attempted_at", expectedSource.lastAttemptedAt),
			this.nullableStringExpression(eb, "last_error_code", expectedSource.lastErrorCode)
		]);
	}
	async projectionMatchesCurrentGeneration(source, expectedCurrentGeneration) {
		const fingerprint = source.sourceFingerprint;
		if (!isMediaUsageProjectionFingerprint(fingerprint)) return false;
		return await this.db.selectFrom("_emdash_media_usage_sources").select("source_key").where("source_key", "=", source.sourceKey).where("current_generation", "=", expectedCurrentGeneration).where("source_fingerprint", "=", fingerprint).where("source_completeness", "=", source.sourceCompleteness ?? "complete").where("last_error_code", "is", null).where(this.currentCollectionExists(source.collectionId ?? null, source.collectionSlug ?? null)).executeTakeFirst() !== void 0;
	}
	async projectionMatchesExpectedSource(source, expectedSource) {
		const fingerprint = source.sourceFingerprint;
		if (!isMediaUsageProjectionFingerprint(fingerprint) || expectedSource.sourceFingerprint !== fingerprint || expectedSource.sourceCompleteness !== (source.sourceCompleteness ?? "complete") || expectedSource.lastErrorCode !== null) return false;
		return await this.db.selectFrom("_emdash_media_usage_sources").select("source_key").where("source_key", "=", source.sourceKey).where(this.sourceMatchExpression(expectedSource)).where(this.currentCollectionExists(source.collectionId ?? null, source.collectionSlug ?? null)).executeTakeFirst() !== void 0;
	}
	nullableStringExpression(eb, column, value) {
		return value === null ? eb(column, "is", null) : eb(column, "=", value);
	}
	currentCollectionExists(collectionId, collectionSlug) {
		if (collectionId === null) return sql`1 = 1`;
		return sql`EXISTS (
			SELECT 1
			FROM _emdash_collections
			WHERE id = ${collectionId}
				AND slug = ${collectionSlug}
		)`;
	}
	currentCanonicalContentExists(row) {
		if (row.collection_id === null || row.identity_version !== 1 || row.source_type !== "content") return sql`1 = 1`;
		if (!row.collection_slug || !row.content_id || row.source_version === null || row.source_updated_at === null) return sql`1 = 0`;
		validateIdentifier(row.collection_slug, "collection slug");
		const tableName = `ec_${row.collection_slug}`;
		validateIdentifier(tableName, "content table");
		const revisionColumn = row.source_variant === "columns" ? "live_revision_id" : row.source_variant === "draft_overlay" ? "draft_revision_id" : null;
		if (!revisionColumn) return sql`1 = 0`;
		const revision = sql.ref(`content.${revisionColumn}`);
		const revisionMatches = row.revision_id === null ? sql`${revision} IS NULL` : sql`${revision} = ${row.revision_id}`;
		return sql`EXISTS (
			SELECT 1
			FROM ${sql.ref(tableName)} AS content
			WHERE content.id = ${row.content_id}
				AND content.version = ${row.source_version}
				AND content.updated_at = ${row.source_updated_at}
				AND ${revisionMatches}
		)`;
	}
	nullableNumberExpression(eb, column, value) {
		return value === null ? eb(column, "is", null) : eb(column, "=", value);
	}
	async contentRowExists(tableName, contentId) {
		return (await sql`
			SELECT id
			FROM ${sql.ref(tableName)}
			WHERE id = ${contentId}
			LIMIT 1
		`.execute(this.db)).rows.length > 0;
	}
	buildSourceRow(source, generation, now) {
		return {
			source_key: source.sourceKey,
			source_type: source.sourceType,
			collection_id: source.collectionId ?? null,
			collection_slug: source.collectionSlug ?? null,
			content_id: source.contentId ?? null,
			source_variant: source.sourceVariant,
			locale: source.locale ?? null,
			translation_group: source.translationGroup ?? null,
			content_slug: source.contentSlug ?? null,
			content_title: source.contentTitle ?? null,
			content_status: source.contentStatus ?? null,
			content_scheduled_at: source.contentScheduledAt ?? null,
			content_deleted_at: source.contentDeletedAt ?? null,
			revision_id: source.revisionId ?? null,
			current_generation: generation,
			schema_version: source.schemaVersion ?? 1,
			source_updated_at: source.sourceUpdatedAt ?? null,
			source_version: source.sourceVersion ?? null,
			source_fingerprint: source.sourceFingerprint ?? null,
			identity_version: source.identityVersion ?? null,
			source_completeness: source.sourceCompleteness ?? "complete",
			last_attempted_at: source.lastAttemptedAt ?? now,
			last_error_code: null,
			indexed_at: now,
			updated_at: now
		};
	}
	buildAttemptedSourceRow(source, generation, now) {
		return {
			source_key: source.sourceKey,
			source_type: source.sourceType,
			collection_id: source.collectionId ?? null,
			collection_slug: source.collectionSlug ?? null,
			content_id: source.contentId ?? null,
			source_variant: source.sourceVariant,
			locale: source.locale ?? null,
			translation_group: source.translationGroup ?? null,
			content_slug: source.contentSlug ?? null,
			content_title: source.contentTitle ?? null,
			content_status: source.contentStatus ?? null,
			content_scheduled_at: source.contentScheduledAt ?? null,
			content_deleted_at: source.contentDeletedAt ?? null,
			revision_id: source.revisionId ?? null,
			current_generation: generation,
			schema_version: source.schemaVersion ?? 1,
			source_updated_at: source.sourceUpdatedAt ?? null,
			source_version: source.sourceVersion ?? null,
			source_fingerprint: source.sourceFingerprint ?? null,
			identity_version: source.identityVersion ?? null,
			source_completeness: source.sourceCompleteness ?? (source.lastErrorCode ? "failed" : "unknown"),
			last_attempted_at: source.lastAttemptedAt ?? now,
			last_error_code: source.lastErrorCode ?? null,
			indexed_at: now,
			updated_at: now
		};
	}
	attemptedSourceUpdateSet(source, row) {
		const updates = {
			source_type: row.source_type,
			source_variant: row.source_variant,
			source_completeness: row.source_completeness,
			last_attempted_at: row.last_attempted_at,
			last_error_code: row.last_error_code,
			updated_at: row.updated_at
		};
		if (source.collectionSlug !== void 0) updates.collection_slug = row.collection_slug;
		if (source.collectionId !== void 0) updates.collection_id = row.collection_id;
		if (source.contentId !== void 0) updates.content_id = row.content_id;
		if (source.locale !== void 0) updates.locale = row.locale;
		if (source.translationGroup !== void 0) updates.translation_group = row.translation_group;
		if (source.contentSlug !== void 0) updates.content_slug = row.content_slug;
		if (source.contentTitle !== void 0) updates.content_title = row.content_title;
		if (source.contentStatus !== void 0) updates.content_status = row.content_status;
		if (source.contentScheduledAt !== void 0) updates.content_scheduled_at = row.content_scheduled_at;
		if (source.contentDeletedAt !== void 0) updates.content_deleted_at = row.content_deleted_at;
		if (source.revisionId !== void 0) updates.revision_id = row.revision_id;
		if (source.schemaVersion !== void 0) updates.schema_version = row.schema_version;
		if (source.sourceUpdatedAt !== void 0) updates.source_updated_at = row.source_updated_at;
		if (source.sourceVersion !== void 0) updates.source_version = row.source_version;
		if (source.sourceFingerprint !== void 0) updates.source_fingerprint = row.source_fingerprint;
		if (source.identityVersion !== void 0) updates.identity_version = row.identity_version;
		return updates;
	}
	sourceUpdateSet(row) {
		return {
			source_type: row.source_type,
			collection_id: row.collection_id,
			collection_slug: row.collection_slug,
			content_id: row.content_id,
			source_variant: row.source_variant,
			locale: row.locale,
			translation_group: row.translation_group,
			content_slug: row.content_slug,
			content_title: row.content_title,
			content_status: row.content_status,
			content_scheduled_at: row.content_scheduled_at,
			content_deleted_at: row.content_deleted_at,
			revision_id: row.revision_id,
			current_generation: row.current_generation,
			schema_version: row.schema_version,
			source_updated_at: row.source_updated_at,
			source_version: row.source_version,
			source_fingerprint: row.source_fingerprint,
			identity_version: row.identity_version,
			source_completeness: row.source_completeness,
			last_attempted_at: row.last_attempted_at,
			last_error_code: row.last_error_code,
			indexed_at: row.indexed_at,
			updated_at: row.updated_at
		};
	}
};
var currentUsageSelect = [
	"s.source_key as source_key",
	"s.source_type as source_type",
	"s.collection_id as collection_id",
	"s.collection_slug as collection_slug",
	"s.content_id as content_id",
	"s.source_variant as source_variant",
	"s.locale as locale",
	"s.translation_group as translation_group",
	"s.content_slug as content_slug",
	"s.content_title as content_title",
	"s.content_status as content_status",
	"s.content_scheduled_at as content_scheduled_at",
	"s.content_deleted_at as content_deleted_at",
	"s.revision_id as revision_id",
	"s.current_generation as current_generation",
	"s.schema_version as schema_version",
	"s.source_updated_at as source_updated_at",
	"s.source_version as source_version",
	"s.source_fingerprint as source_fingerprint",
	"s.identity_version as identity_version",
	"s.source_completeness as source_completeness",
	"s.last_attempted_at as last_attempted_at",
	"s.last_error_code as last_error_code",
	"s.indexed_at as indexed_at",
	"s.created_at as source_created_at",
	"s.updated_at as source_row_updated_at",
	"u.id as occurrence_id",
	"u.generation as generation",
	"u.field_slug as field_slug",
	"u.field_path as field_path",
	"u.occurrence_index as occurrence_index",
	"u.reference_type as reference_type",
	"u.media_id as media_id",
	"u.provider as provider",
	"u.provider_asset_id as provider_asset_id",
	"u.media_kind as media_kind",
	"u.mime_type as mime_type",
	"u.created_at as occurrence_created_at"
];
function groupUsageRows(rows) {
	const groups = [];
	for (const row of rows) {
		if (row.collection_slug === null || row.content_id === null) continue;
		const record = rowToUsageRecord(row);
		let group = groups.at(-1);
		if (!group || group.collectionSlug !== row.collection_slug || group.contentId !== row.content_id) {
			group = {
				collectionSlug: row.collection_slug,
				contentId: row.content_id,
				contentDeletedAt: row.entry_deleted_at,
				sources: []
			};
			groups.push(group);
		}
		let source = group.sources.at(-1);
		if (!source || source.source.sourceKey !== record.source.sourceKey) {
			source = {
				source: record.source,
				occurrences: []
			};
			group.sources.push(source);
		}
		source.occurrences.push(record.occurrence);
	}
	return groups;
}
function rowToSource(row) {
	return {
		sourceKey: row.source_key,
		sourceType: row.source_type,
		collectionId: row.collection_id,
		collectionSlug: row.collection_slug,
		contentId: row.content_id,
		sourceVariant: row.source_variant,
		locale: row.locale,
		translationGroup: row.translation_group,
		contentSlug: row.content_slug,
		contentTitle: row.content_title,
		contentStatus: row.content_status,
		contentScheduledAt: row.content_scheduled_at,
		contentDeletedAt: row.content_deleted_at,
		revisionId: row.revision_id,
		currentGeneration: row.current_generation,
		schemaVersion: Number(row.schema_version),
		sourceUpdatedAt: row.source_updated_at,
		sourceVersion: row.source_version === null ? null : Number(row.source_version),
		sourceFingerprint: row.source_fingerprint,
		identityVersion: row.identity_version === null ? null : Number(row.identity_version),
		sourceCompleteness: row.source_completeness,
		lastAttemptedAt: row.last_attempted_at,
		lastErrorCode: row.last_error_code,
		indexedAt: row.indexed_at,
		createdAt: row.created_at,
		updatedAt: row.updated_at
	};
}
function rowToOccurrence(row) {
	return {
		id: row.id,
		sourceKey: row.source_key,
		generation: row.generation,
		fieldSlug: row.field_slug,
		fieldPath: row.field_path,
		occurrenceIndex: Number(row.occurrence_index),
		referenceType: row.reference_type,
		mediaId: row.media_id,
		provider: row.provider,
		providerAssetId: row.provider_asset_id,
		mediaKind: row.media_kind,
		mimeType: row.mime_type,
		createdAt: row.created_at
	};
}
function rowToUsageRecord(row) {
	return {
		source: rowToSource({
			source_key: row.source_key,
			source_type: row.source_type,
			collection_id: row.collection_id,
			collection_slug: row.collection_slug,
			content_id: row.content_id,
			source_variant: row.source_variant,
			locale: row.locale,
			translation_group: row.translation_group,
			content_slug: row.content_slug,
			content_title: row.content_title,
			content_status: row.content_status,
			content_scheduled_at: row.content_scheduled_at,
			content_deleted_at: row.content_deleted_at,
			revision_id: row.revision_id,
			current_generation: row.current_generation,
			schema_version: row.schema_version,
			source_updated_at: row.source_updated_at,
			source_version: row.source_version,
			source_fingerprint: row.source_fingerprint,
			identity_version: row.identity_version,
			source_completeness: row.source_completeness,
			last_attempted_at: row.last_attempted_at,
			last_error_code: row.last_error_code,
			indexed_at: row.indexed_at,
			created_at: row.source_created_at,
			updated_at: row.source_row_updated_at
		}),
		occurrence: rowToOccurrence({
			id: row.occurrence_id,
			source_key: row.source_key,
			generation: row.generation,
			field_slug: row.field_slug,
			field_path: row.field_path,
			occurrence_index: row.occurrence_index,
			reference_type: row.reference_type,
			media_id: row.media_id,
			provider: row.provider,
			provider_asset_id: row.provider_asset_id,
			media_kind: row.media_kind,
			mime_type: row.mime_type,
			created_at: row.occurrence_created_at,
			cleanup_lease_token: null
		})
	};
}
function rowToIndexStatus(row) {
	return {
		adapterId: row.adapter_id,
		scopeType: row.scope_type,
		scopeKey: row.scope_key,
		status: row.status,
		schemaVersion: Number(row.schema_version),
		startedAt: row.started_at,
		completedAt: row.completed_at,
		cursor: row.cursor,
		indexedSourceCount: Number(row.indexed_source_count),
		failedSourceCount: Number(row.failed_source_count),
		lastErrorCode: row.last_error_code,
		updatedAt: row.updated_at
	};
}
// node_modules/emdash/src/database/repositories/media.ts
/** Escape LIKE wildcard characters and the escape char itself in user-supplied values */
function escapeLike(value) {
	return value.replaceAll("\\", "\\\\").replaceAll("%", "\\%").replaceAll("_", "\\_");
}
/**
* Normalize a mimeType filter (string or array) into a clean string[].
* Entries that are empty strings are dropped.
*/
function normalizeMimeFilter(input) {
	if (!input) return [];
	return (Array.isArray(input) ? input : [input]).filter((entry) => typeof entry === "string" && entry.length > 0).map((entry) => entry.endsWith("/") ? entry.toLowerCase() : entry.split(";")[0].trim().toLowerCase());
}
function normalizeListLimit(limit) {
	return Math.min(Math.max(typeof limit === "number" && !Number.isNaN(limit) ? Math.trunc(limit) : 50, 1), 100);
}
/**
* Build a WHERE clause that matches `mime_type` against any of the given
* filter entries — exact equality for full MIMEs, LIKE prefix for entries
* ending in "/".
*/
function mimeMatchExpr(eb, filters) {
	return eb.or(filters.map((entry) => entry.endsWith("/") ? sql`mime_type LIKE ${`${escapeLike(entry)}%`} ESCAPE '\\'` : eb("mime_type", "=", entry)));
}
var UPLOAD_ATTEMPT_CLEANUP_AGE_MS = 36e5;
var UPLOAD_ATTEMPT_CLEANUP_BATCH_SIZE = 100;
/**
* Media repository for database operations
*/
var MediaRepository = class {
	db;
	constructor(db) {
		this.db = db;
	}
	/**
	* Create a new media item
	*/
	async create(input) {
		const id = ulid();
		const now = (/* @__PURE__ */ new Date()).toISOString();
		const row = {
			id,
			filename: input.filename,
			mime_type: input.mimeType,
			size: input.size ?? null,
			width: input.width ?? null,
			height: input.height ?? null,
			focal_x: null,
			focal_y: null,
			alt: input.alt ?? null,
			caption: input.caption ?? null,
			storage_key: input.storageKey,
			content_hash: input.contentHash ?? null,
			blurhash: input.blurhash ?? null,
			dominant_color: input.dominantColor ?? null,
			status: input.status ?? "ready",
			created_at: now,
			author_id: input.authorId ?? null,
			folder_id: input.folderId ?? null
		};
		await this.db.insertInto("media").values(row).execute();
		return this.rowToItem(row);
	}
	/**
	* Create a pending media item (for signed URL upload flow)
	*/
	async createPending(input) {
		return this.create({
			...input,
			status: "pending"
		});
	}
	async createUploadAttempt(mediaId, storageKey) {
		const now = (/* @__PURE__ */ new Date()).toISOString();
		await this.db.insertInto("_emdash_media_upload_attempts").values({
			media_id: mediaId,
			storage_key: storageKey,
			status: "active",
			created_at: now,
			updated_at: now
		}).execute();
	}
	/**
	* Register a stored object for cleanup before its media row is removed,
	* so a failed storage delete is retried by the cleanup sweep instead of
	* leaving the object unreferenced and unreachable.
	*/
	async trackStorageKeyForCleanup(mediaId, storageKey) {
		const now = (/* @__PURE__ */ new Date()).toISOString();
		await this.db.insertInto("_emdash_media_upload_attempts").values({
			media_id: mediaId,
			storage_key: storageKey,
			status: "cleanup",
			created_at: now,
			updated_at: now
		}).onConflict((oc) => oc.column("storage_key").doUpdateSet({
			status: "cleanup",
			updated_at: now
		})).execute();
	}
	async hasUploadAttempt(storageKey) {
		return await this.db.selectFrom("_emdash_media_upload_attempts").select("storage_key").where("storage_key", "=", storageKey).executeTakeFirst() !== void 0;
	}
	async claimUploadAttemptForCleanup(storageKey) {
		const result = await this.db.updateTable("_emdash_media_upload_attempts").set({
			status: "cleanup",
			updated_at: (/* @__PURE__ */ new Date()).toISOString()
		}).where("storage_key", "=", storageKey).where((eb) => eb.not(eb.exists(eb.selectFrom("media").select("media.id").whereRef("media.storage_key", "=", "_emdash_media_upload_attempts.storage_key")))).executeTakeFirst();
		return Number(result.numUpdatedRows ?? 0) > 0;
	}
	async deleteUploadAttempt(storageKey) {
		await this.db.deleteFrom("_emdash_media_upload_attempts").where("storage_key", "=", storageKey).execute();
	}
	async deferUploadAttemptCleanup(storageKey) {
		await this.db.updateTable("_emdash_media_upload_attempts").set({ updated_at: (/* @__PURE__ */ new Date()).toISOString() }).where("storage_key", "=", storageKey).execute();
	}
	async deleteCompletedUploadAttempts() {
		const result = await this.db.deleteFrom("_emdash_media_upload_attempts").where("status", "=", "active").where((eb) => eb.exists(eb.selectFrom("media").select("media.id").whereRef("media.id", "=", "_emdash_media_upload_attempts.media_id").whereRef("media.storage_key", "=", "_emdash_media_upload_attempts.storage_key").where("media.status", "=", "ready"))).executeTakeFirst();
		return Number(result.numDeletedRows ?? 0);
	}
	async findUploadAttemptsForCleanup(maxAgeMs = UPLOAD_ATTEMPT_CLEANUP_AGE_MS, limit = UPLOAD_ATTEMPT_CLEANUP_BATCH_SIZE) {
		const cutoff = new Date(Date.now() - maxAgeMs).toISOString();
		return (await this.db.selectFrom("_emdash_media_upload_attempts").select("storage_key").where((eb) => eb.or([eb("status", "=", "cleanup"), eb("created_at", "<", cutoff)])).where((eb) => eb.not(eb.exists(eb.selectFrom("media").select("media.id").whereRef("media.storage_key", "=", "_emdash_media_upload_attempts.storage_key")))).orderBy("updated_at", "asc").limit(limit).execute()).map((row) => row.storage_key);
	}
	async publishPendingStorageKey(id, expectedStorageKey, storageKey, contentHash) {
		const result = await this.db.updateTable("media").set({
			storage_key: storageKey,
			...contentHash !== void 0 ? { content_hash: contentHash } : {}
		}).where("id", "=", id).where("status", "=", "pending").where("storage_key", "=", expectedStorageKey).where((eb) => eb.exists(eb.selectFrom("_emdash_media_upload_attempts").select("storage_key").where("media_id", "=", id).where("storage_key", "=", storageKey).where("status", "=", "active"))).executeTakeFirst();
		return Number(result.numUpdatedRows ?? 0) > 0;
	}
	/**
	* Confirm upload (mark as ready)
	*/
	async confirmUpload(id, metadata, expectedStorageKey) {
		const updates = { status: "ready" };
		if (metadata?.width !== void 0) updates.width = metadata.width;
		if (metadata?.height !== void 0) updates.height = metadata.height;
		if (metadata?.size !== void 0) updates.size = metadata.size;
		if (metadata?.blurhash !== void 0) updates.blurhash = metadata.blurhash;
		if (metadata?.dominantColor !== void 0) updates.dominant_color = metadata.dominantColor;
		if (metadata?.contentHash !== void 0) updates.content_hash = metadata.contentHash;
		let query = this.db.updateTable("media").set(updates).where("id", "=", id).where("status", "=", "pending");
		if (expectedStorageKey !== void 0) query = query.where("storage_key", "=", expectedStorageKey);
		const row = await query.returningAll().executeTakeFirst();
		return row ? this.rowToItem(row) : null;
	}
	/**
	* Mark upload as failed
	*/
	async markFailed(id, expectedStorageKey) {
		let query = this.db.updateTable("media").set({ status: "failed" }).where("id", "=", id);
		if (expectedStorageKey !== void 0) query = query.where("status", "=", "pending").where("storage_key", "=", expectedStorageKey);
		const row = await query.returningAll().executeTakeFirst();
		return row ? this.rowToItem(row) : null;
	}
	/**
	* Find the pending media row minted for a signed upload URL.
	*/
	async findPendingByStorageKey(storageKey) {
		const row = await this.db.selectFrom("media").selectAll().where("storage_key", "=", storageKey).where("status", "=", "pending").executeTakeFirst();
		return row ? this.rowToItem(row) : null;
	}
	/**
	* Find media by ID
	*/
	async findById(id) {
		const row = await this.db.selectFrom("media").selectAll().where("id", "=", id).executeTakeFirst();
		return row ? this.rowToItem(row) : null;
	}
	/**
	* Map each storage key to the id of its media item, in one query per JSON
	* bind's worth of keys. Unknown keys are left out.
	*/
	async findIdsByStorageKeys(storageKeys) {
		const ids = /* @__PURE__ */ new Map();
		for (const batch of chunkJsonRows(storageKeys)) {
			const result = await sql`
				WITH requested AS (${jsonTextValues(this.db, batch)})
				SELECT media.id, media.storage_key
				FROM media
				INNER JOIN requested ON requested.value = media.storage_key
				ORDER BY media.id
			`.execute(this.db);
			for (const row of result.rows) if (!ids.has(row.storage_key)) ids.set(row.storage_key, row.id);
		}
		return ids;
	}
	/**
	* Find the original upload filename for a storage key.
	*
	* Used by the public media file route to name the download after the file
	* the editor uploaded rather than after its storage key. Selects the single
	* column it needs: this runs on every unauthenticated download.
	*/
	async findFilenameByStorageKey(storageKey) {
		return (await this.db.selectFrom("media").select("filename").where("storage_key", "=", storageKey).executeTakeFirst())?.filename ?? null;
	}
	/**
	* Find media by filename
	* Useful for idempotent imports
	*/
	async findByFilename(filename) {
		const row = await this.db.selectFrom("media").selectAll().where("filename", "=", filename).executeTakeFirst();
		return row ? this.rowToItem(row) : null;
	}
	async findAvailableFilename(filename) {
		const exists = async (candidate) => Boolean(await this.db.selectFrom("media").select("id").where(sql`lower(filename)`, "=", candidate.toLowerCase()).executeTakeFirst());
		if (!await exists(filename)) return filename;
		const extensionIndex = filename.lastIndexOf(".");
		const hasExtension = extensionIndex > 0;
		const extension = hasExtension ? filename.slice(extensionIndex) : "";
		const stem = hasExtension ? filename.slice(0, extensionIndex) : filename;
		let copyNumber = 2;
		let candidate = `${stem}-${copyNumber}${extension}`;
		while (await exists(candidate)) {
			copyNumber += 1;
			candidate = `${stem}-${copyNumber}${extension}`;
		}
		return candidate;
	}
	/**
	* Find media by content hash
	* Used for deduplication - same content = same hash
	*/
	async findByContentHash(contentHash) {
		const row = await this.db.selectFrom("media").selectAll().where("content_hash", "=", contentHash).where("status", "=", "ready").executeTakeFirst();
		return row ? this.rowToItem(row) : null;
	}
	/**
	* Find many media items with cursor pagination
	*
	* Uses keyset pagination (cursor-based) for consistent results.
	* The cursor encodes the created_at and id of the last item.
	*/
	async findMany(options = {}) {
		const limit = normalizeListLimit(options.limit);
		let query = this.applyListFilters(this.db.selectFrom("media"), options).selectAll().orderBy("created_at", "desc").orderBy("id", "desc").limit(limit + 1);
		if (options.cursor) {
			const { orderValue: createdAt, id: cursorId } = decodeCursor(options.cursor);
			query = query.where((eb) => eb.or([eb("created_at", "<", createdAt), eb.and([eb("created_at", "=", createdAt), eb("id", "<", cursorId)])]));
		}
		const rows = await query.execute();
		const hasMore = rows.length > limit;
		const items = rows.slice(0, limit).map((row) => this.rowToItem(row));
		let nextCursor;
		if (hasMore && items.length > 0) {
			const lastItem = items.at(-1);
			nextCursor = encodeCursor(lastItem.createdAt, lastItem.id);
		}
		return {
			items,
			nextCursor
		};
	}
	async findPage(options) {
		const limit = normalizeListLimit(options.limit);
		const offset = (options.page - 1) * limit;
		const filtered = this.applyListFilters(this.db.selectFrom("media"), options);
		const rows = await filtered.selectAll().orderBy("created_at", "desc").orderBy("id", "desc").limit(limit).offset(offset).execute();
		const count = await filtered.select((eb) => eb.fn.count("id").as("count")).executeTakeFirst();
		return {
			items: rows.map((row) => this.rowToItem(row)),
			totalCount: Number(count?.count ?? 0)
		};
	}
	/**
	* Update media metadata
	*/
	async update(id, input) {
		if (!await this.findById(id)) return null;
		const updates = {};
		if (input.alt !== void 0) updates.alt = input.alt;
		if (input.caption !== void 0) updates.caption = input.caption;
		if (input.width !== void 0) updates.width = input.width;
		if (input.height !== void 0) updates.height = input.height;
		if (input.folderId !== void 0) updates.folder_id = input.folderId;
		if (input.focalX !== void 0 && input.focalY !== void 0) {
			updates.focal_x = input.focalX;
			updates.focal_y = input.focalY;
		}
		if (Object.keys(updates).length > 0) await this.db.updateTable("media").set(updates).where("id", "=", id).execute();
		return this.findById(id);
	}
	async updateReadyMetadata(id, input) {
		const updates = {};
		if (input.alt !== void 0) updates.alt = input.alt;
		if (input.caption !== void 0) updates.caption = input.caption;
		if (input.focalX !== void 0 && input.focalY !== void 0) {
			updates.focal_x = input.focalX;
			updates.focal_y = input.focalY;
		}
		if (Object.keys(updates).length === 0) throw new TypeError("Media metadata update requires at least one field");
		const row = await this.db.updateTable("media").set(updates).where("id", "=", id).where("status", "=", "ready").returningAll().executeTakeFirst();
		return row ? this.rowToItem(row) : null;
	}
	async replaceReadyFile(id, expectedStorageKey, input) {
		const row = await this.db.updateTable("media").set({
			size: input.size,
			width: input.width,
			height: input.height,
			content_hash: input.contentHash,
			blurhash: null,
			dominant_color: null,
			focal_x: null,
			focal_y: null
		}).where("id", "=", id).where("status", "=", "ready").where("storage_key", "=", expectedStorageKey).returningAll().executeTakeFirst();
		return row ? this.rowToItem(row) : null;
	}
	/**
	* Delete media item
	*/
	async deleteWithStorageKey(id) {
		const deleted = await this.db.deleteFrom("media").where("id", "=", id).returning("storage_key").executeTakeFirst();
		if (deleted) return deleted.storage_key;
		return null;
	}
	async isStorageKeyReferenced(storageKey) {
		return await this.db.selectFrom("media").select("id").where("storage_key", "=", storageKey).executeTakeFirst() !== void 0;
	}
	async delete(id) {
		return await this.deleteWithStorageKey(id) !== null;
	}
	/**
	* Count media items
	*/
	async count(mimeType) {
		const filters = normalizeMimeFilter(mimeType);
		let query = this.db.selectFrom("media").select((eb) => eb.fn.count("id").as("count"));
		if (filters.length > 0) query = query.where((eb) => mimeMatchExpr(eb, filters));
		const result = await query.executeTakeFirst();
		return Number(result?.count || 0);
	}
	applyListFilters(query, options) {
		const mimeFilters = normalizeMimeFilter(options.mimeType);
		if (mimeFilters.length > 0) query = query.where((eb) => mimeMatchExpr(eb, mimeFilters));
		let term = options.q?.trim() ?? "";
		if (term.includes("/")) {
			const queryIndex = term.indexOf("?");
			if (queryIndex !== -1) term = term.slice(0, queryIndex);
			const fragmentIndex = term.indexOf("#");
			if (fragmentIndex !== -1) term = term.slice(0, fragmentIndex);
			term = term.slice(term.lastIndexOf("/") + 1).trim();
		}
		if (term) query = query.where((eb) => eb.or([
			"filename",
			"storage_key",
			"id"
		].map((column) => eb(textPosition(this.db, sql`lower(${sql.ref(column)})`, sql`lower(${term})`), ">", 0))));
		if (options.status !== "all") query = query.where("status", "=", options.status ?? "ready");
		if (options.folderId === null) query = query.where("folder_id", "is", null);
		else if (options.folderId !== void 0) query = query.where("folder_id", "=", options.folderId);
		return query;
	}
	/**
	* Delete pending uploads older than the given age.
	* Pending uploads that were never confirmed indicate abandoned upload flows.
	*
	* Returns the storage keys of deleted rows so callers can remove the
	* corresponding files from object storage.
	*/
	async cleanupPendingUploads(maxAgeMs = 36e5) {
		const cutoff = new Date(Date.now() - maxAgeMs).toISOString();
		const keys = (await this.db.deleteFrom("media").where("status", "=", "pending").where("created_at", "<", cutoff).returning("storage_key").execute()).map((r) => r.storage_key);
		if (keys.length === 0) return keys;
		const stillReferenced = /* @__PURE__ */ new Set();
		for (const batch of chunks(keys, 50)) {
			const refs = await this.db.selectFrom("media").select("storage_key").where("storage_key", "in", batch).execute();
			for (const ref of refs) stillReferenced.add(ref.storage_key);
		}
		return keys.filter((key) => !stillReferenced.has(key));
	}
	/**
	* Convert database row to MediaItem
	*/
	rowToItem(row) {
		const focalPoint = normalizeFocalPoint(row.focal_x, row.focal_y);
		return {
			id: row.id,
			filename: row.filename,
			mimeType: row.mime_type,
			size: row.size,
			width: row.width,
			height: row.height,
			focalX: focalPoint?.focalX ?? null,
			focalY: focalPoint?.focalY ?? null,
			alt: row.alt,
			caption: row.caption,
			storageKey: row.storage_key,
			contentHash: row.content_hash,
			blurhash: row.blurhash,
			dominantColor: row.dominant_color,
			status: row.status,
			createdAt: row.created_at,
			authorId: row.author_id,
			folderId: row.folder_id
		};
	}
};
// node_modules/emdash/src/media/normalize.ts
var INTERNAL_MEDIA_PREFIX = "/_emdash/api/media/file/";
function normalizeLegacyExternalMediaValue(value) {
	if (value.provider !== "external-url") return value;
	const src = value.src ?? value.previewUrl;
	return {
		...value,
		provider: "external",
		...src === void 0 ? {} : { src }
	};
}
// node_modules/emdash/src/media/url.ts
var SAFE_STORAGE_KEY = /^[A-Za-z0-9._-]+$/;
/**
* Build the internal file route URL for a storage key, encoding each path
* segment so `?`, `#` and `%` stay inside the path. A key with an empty, `.` or
* `..` segment is encoded whole, because the URL parser would collapse those
* segments and move the request off the route. Mirrors the admin's
* `localMediaFileUrl`.
*/
function localMediaFileUrl(key) {
	const segments = key.split("/");
	if (segments.some((segment) => segment === "" || segment === "." || segment === "..")) return `${INTERNAL_MEDIA_PREFIX}${encodeURIComponent(key)}`;
	return `${INTERNAL_MEDIA_PREFIX}${segments.map(encodeURIComponent).join("/")}`;
}
/**
* Build a render-time media URL. Prefers `storageKey`, then rewrites an
* internal `url` via `resolve`, then falls back to the internal proxy for a
* bare `id`. External URLs and non-matching internal-looking URLs pass
* through untouched. Returns `""` when nothing usable is present.
*
* @internal
*/
function buildRenderMediaUrl(resolve, ref) {
	const { storageKey, url, id } = ref;
	if (storageKey) return resolve ? resolve(storageKey) : `${INTERNAL_MEDIA_PREFIX}${storageKey}`;
	if (url) {
		if (resolve && url.startsWith("/_emdash/api/media/file/")) {
			const key = url.slice(INTERNAL_MEDIA_PREFIX.length);
			if (SAFE_STORAGE_KEY.test(key)) return resolve(key);
		}
		return url;
	}
	if (id) return `${INTERNAL_MEDIA_PREFIX}${id}`;
	return "";
}
// node_modules/emdash/src/settings/version.ts
/** Returns the canonical JSON representation of a site-settings revision fingerprint. */
function normalizeSiteSettingsVersion(input) {
	const decoded = JSON.parse(input);
	if (!Array.isArray(decoded)) throw new Error("Invalid site settings version");
	const entries = [];
	for (const entry of decoded) {
		if (!Array.isArray(entry)) throw new Error("Invalid site settings version entry");
		const name = entry[0];
		const revision = entry[1];
		if (typeof name !== "string" || typeof revision !== "string") throw new Error("Invalid site settings version entry");
		entries.push([name, revision]);
	}
	return JSON.stringify(entries.toSorted(([a], [b]) => a < b ? -1 : a > b ? 1 : 0));
}
// node_modules/emdash/src/settings/index.ts
/** Object-cache namespace for site settings. */
var SETTINGS_CACHE_NAMESPACE = "settings";
/** Prefix for site settings in the options table */
var SETTINGS_PREFIX = "site:";
var SITE_SETTINGS_CACHE_TTL_MS = 3e4;
var SITE_SETTINGS_CACHE_KEY = Symbol.for("emdash:site-settings:swr");
var g = globalThis;
var settingsCache = g[SITE_SETTINGS_CACHE_KEY] ?? (() => {
	const c = {
		snapshot: null,
		expiresAt: 0,
		generation: 0,
		revalidatingUntil: 0,
		refresh: createSingleFlightCache()
	};
	g[SITE_SETTINGS_CACHE_KEY] = c;
	return c;
})();
/** Discard a snapshot found stale by the route-cache freshness check. @internal */
function invalidateSiteSettingsSnapshot() {
	settingsCache.generation++;
	settingsCache.snapshot = null;
	settingsCache.expiresAt = 0;
	settingsCache.revalidatingUntil = 0;
	invalidateSingleFlightCache(settingsCache.refresh);
}
/**
* Resolve a media reference to include the full URL plus content metadata.
*
* Pulls `mimeType` and intrinsic dimensions from the media row so callers
* can emit correct head tags (e.g. `<link rel="icon" type="image/svg+xml">`,
* which Chromium requires when the URL has no `.svg` extension) without
* a second round-trip to the media table.
*/
async function resolveMediaReference(mediaRef, db, _storage) {
	if (!mediaRef?.mediaId) return mediaRef;
	try {
		const media = await new MediaRepository(db).findById(mediaRef.mediaId);
		if (media) return {
			...mediaRef,
			url: `/_emdash/api/media/file/${media.storageKey}`,
			contentType: media.mimeType,
			...media.width !== null ? { width: media.width } : {},
			...media.height !== null ? { height: media.height } : {}
		};
	} catch {}
	return mediaRef;
}
function withPublicMediaUrl(ref, resolve) {
	if (!ref.url) return ref;
	return {
		...ref,
		url: buildRenderMediaUrl(resolve, { url: ref.url })
	};
}
/**
* Rewrite resolved media URLs through the request's storage adapter so a
* configured `publicUrl` applies. The cached snapshot keeps the internal
* route, so the result is a copy.
*/
function withPublicMediaUrls(settings) {
	const resolve = getRequestContext()?.publicMediaUrl;
	if (!resolve) return settings;
	const resolved = { ...settings };
	if (settings.logo) resolved.logo = withPublicMediaUrl(settings.logo, resolve);
	if (settings.favicon) resolved.favicon = withPublicMediaUrl(settings.favicon, resolve);
	if (settings.seo?.defaultOgImage) resolved.seo = {
		...settings.seo,
		defaultOgImage: withPublicMediaUrl(settings.seo.defaultOgImage, resolve)
	};
	return resolved;
}
function refreshSiteSettings() {
	return singleFlightCached(settingsCache.refresh, () => cachedQuery({
		namespace: SETTINGS_CACHE_NAMESPACE,
		key: "snapshot-v1",
		load: async () => loadSiteSettingsSnapshot(await getDb())
	}), {
		anchor: (promise) => after(() => promise),
		ownerTimeoutMs: 3e4
	});
}
function installSiteSettings(snapshot) {
	settingsCache.snapshot = snapshot;
	settingsCache.expiresAt = Date.now() + SITE_SETTINGS_CACHE_TTL_MS;
}
function revalidateSiteSettings() {
	const now = Date.now();
	if (settingsCache.revalidatingUntil > now) return;
	settingsCache.revalidatingUntil = now + SITE_SETTINGS_CACHE_TTL_MS;
	const generation = ++settingsCache.generation;
	invalidateSingleFlightCache(settingsCache.refresh);
	after(async () => {
		try {
			const snapshot = await refreshSiteSettings();
			if (generation === settingsCache.generation) installSiteSettings(snapshot);
		} catch (error) {
			console.error("[emdash:settings] revalidating site settings failed:", error);
		}
	});
}
async function loadCachedSiteSettings() {
	for (let attempt = 0; attempt < 3; attempt++) {
		const snapshot = settingsCache.snapshot;
		if (snapshot) {
			if (Date.now() >= settingsCache.expiresAt) revalidateSiteSettings();
			return snapshot;
		}
		const generation = settingsCache.generation;
		const loaded = await refreshSiteSettings();
		if (generation === settingsCache.generation) {
			installSiteSettings(loaded);
			return loaded;
		}
		if (attempt === 2) return loaded;
	}
	throw new Error("Site settings refresh exhausted without loading settings");
}
/**
* Get all site settings
*
* Returns all configured settings. Unset values are undefined.
* Media references (logo/favicon) are resolved to include URLs.
*
* @example
* ```ts
* import { getSiteSettings } from "emdash";
*
* const settings = await getSiteSettings();
* console.log(settings.title); // "My Site"
* console.log(settings.logo?.url); // "/_emdash/api/media/file/abc123.png", or the storage publicUrl
* ```
*/
function getSiteSettings() {
	return requestCached("siteSettings", async () => {
		return withPublicMediaUrls((await requestCached("siteSettingsSnapshot", async () => {
			const ctx = getRequestContext();
			const requestSettings = ctx?.siteSettings;
			if (ctx?.routeCacheFill) return loadSiteSettingsSnapshot(await getDb());
			let loaded = requestSettings?.snapshot ?? await loadCachedSiteSettings();
			if (requestSettings?.version !== void 0 && loaded.version !== requestSettings.version) {
				invalidateSiteSettingsSnapshot();
				const generation = settingsCache.generation;
				loaded = await loadSiteSettingsSnapshot(await getDb());
				if (generation === settingsCache.generation) installSiteSettings(loaded);
			}
			return loaded;
		})).data);
	}).then(async (data) => {
		const snapshot = await peekRequestCache("siteSettingsSnapshot");
		if (snapshot) getRequestContext()?.siteSettings?.onRead(snapshot.version);
		return data;
	});
}
/**
* Get all site settings (with explicit db)
*
* @internal Use `getSiteSettings()` in templates. This variant is for admin routes
* that already have a database handle.
*/
async function getSiteSettingsWithDb(db, storage = null) {
	return (await loadSiteSettingsSnapshot(db, storage)).data;
}
async function loadSiteSettingsSnapshot(db, storage = null) {
	const allOptions = await new OptionsRepository(db).getVersionedByPrefix(SETTINGS_PREFIX);
	const version = normalizeSiteSettingsVersion(JSON.stringify([...allOptions].filter(([key]) => key.startsWith(SETTINGS_PREFIX)).map(([key, value]) => [key, value.revision])));
	const settings = {};
	for (const [key, value] of allOptions) {
		const settingKey = key.replace(SETTINGS_PREFIX, "");
		settings[settingKey] = value.value;
	}
	const typedSettings = settings;
	if (typedSettings.logo) typedSettings.logo = await resolveMediaReference(typedSettings.logo, db, storage);
	if (typedSettings.favicon) typedSettings.favicon = await resolveMediaReference(typedSettings.favicon, db, storage);
	if (typedSettings.seo?.defaultOgImage) typedSettings.seo = {
		...typedSettings.seo,
		defaultOgImage: await resolveMediaReference(typedSettings.seo.defaultOgImage, db, storage)
	};
	return {
		data: typedSettings,
		version
	};
}
export { INTERNAL_MEDIA_PREFIX as a, canResumeMediaUsageCollectionCapture as c, installPreparedMediaUsageCollectionCapture as d, markMediaUsageCollectionCaptureReady as f, focalPointToObjectPosition as h, localMediaFileUrl as i, finalizeMediaUsageCollectionCapture as l, verifyMediaUsageCaptureTriggers as m, getSiteSettingsWithDb as n, normalizeLegacyExternalMediaValue as o, prepareMediaUsageCollectionCapture as p, buildRenderMediaUrl as r, MediaUsageRepository as s, getSiteSettings as t, findResumableMediaUsageCollectionCaptureId as u };
