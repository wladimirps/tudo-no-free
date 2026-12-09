globalThis.process ??= {};
globalThis.process.env ??= {};
import { F as SetOperationNode, Fn as isBoolean, Gt as ParensNode, In as isDate, Lt as InsertQueryNode, Mn as freeze, Pn as isBigInt, Rn as isNull, Vn as isString, an as RawNode, kt as WhenNode, mn as OperatorNode, t as sql, zn as isNumber } from "./dist_BVTj6gZf.mjs";
import { _ as DEFAULT_MIGRATION_TABLE$1, g as DEFAULT_MIGRATION_LOCK_TABLE$1, h as SqliteAdapter, m as LockingSqliteAdapter } from "./runner-Cxe2jnef_qzlpHE-U.mjs";
import { N as CreateViewNode, a as Kysely, mt as CreateTableNode } from "./kysely_1KFiyqUk.mjs";
import { env } from "cloudflare:workers";
import { t as EmDashConfigurationError } from "./menus-CXL9QZl-_CCrJuDol.mjs";
import { O as kyselyLogOption } from "./loader-B0IkrhZx_DuUah1rE.mjs";
// node_modules/kysely/dist/operation-node/operation-node-visitor.js
var OperationNodeVisitor = class {
	nodeStack = [];
	get parentNode() {
		return this.nodeStack[this.nodeStack.length - 2];
	}
	#visitors = freeze({
		AliasNode: this.visitAlias.bind(this),
		ColumnNode: this.visitColumn.bind(this),
		IdentifierNode: this.visitIdentifier.bind(this),
		SchemableIdentifierNode: this.visitSchemableIdentifier.bind(this),
		RawNode: this.visitRaw.bind(this),
		ReferenceNode: this.visitReference.bind(this),
		SelectQueryNode: this.visitSelectQuery.bind(this),
		SelectionNode: this.visitSelection.bind(this),
		TableNode: this.visitTable.bind(this),
		FromNode: this.visitFrom.bind(this),
		SelectAllNode: this.visitSelectAll.bind(this),
		AndNode: this.visitAnd.bind(this),
		OrNode: this.visitOr.bind(this),
		ValueNode: this.visitValue.bind(this),
		ValueListNode: this.visitValueList.bind(this),
		PrimitiveValueListNode: this.visitPrimitiveValueList.bind(this),
		ParensNode: this.visitParens.bind(this),
		JoinNode: this.visitJoin.bind(this),
		OperatorNode: this.visitOperator.bind(this),
		WhereNode: this.visitWhere.bind(this),
		InsertQueryNode: this.visitInsertQuery.bind(this),
		DeleteQueryNode: this.visitDeleteQuery.bind(this),
		ReturningNode: this.visitReturning.bind(this),
		CreateTableNode: this.visitCreateTable.bind(this),
		AddColumnNode: this.visitAddColumn.bind(this),
		ColumnDefinitionNode: this.visitColumnDefinition.bind(this),
		DropTableNode: this.visitDropTable.bind(this),
		DataTypeNode: this.visitDataType.bind(this),
		OrderByNode: this.visitOrderBy.bind(this),
		OrderByItemNode: this.visitOrderByItem.bind(this),
		GroupByNode: this.visitGroupBy.bind(this),
		GroupByItemNode: this.visitGroupByItem.bind(this),
		UpdateQueryNode: this.visitUpdateQuery.bind(this),
		ColumnUpdateNode: this.visitColumnUpdate.bind(this),
		LimitNode: this.visitLimit.bind(this),
		OffsetNode: this.visitOffset.bind(this),
		OnConflictNode: this.visitOnConflict.bind(this),
		OnDuplicateKeyNode: this.visitOnDuplicateKey.bind(this),
		CreateIndexNode: this.visitCreateIndex.bind(this),
		DropIndexNode: this.visitDropIndex.bind(this),
		ListNode: this.visitList.bind(this),
		PrimaryKeyConstraintNode: this.visitPrimaryKeyConstraint.bind(this),
		UniqueConstraintNode: this.visitUniqueConstraint.bind(this),
		ReferencesNode: this.visitReferences.bind(this),
		CheckConstraintNode: this.visitCheckConstraint.bind(this),
		WithNode: this.visitWith.bind(this),
		CommonTableExpressionNode: this.visitCommonTableExpression.bind(this),
		CommonTableExpressionNameNode: this.visitCommonTableExpressionName.bind(this),
		HavingNode: this.visitHaving.bind(this),
		CreateSchemaNode: this.visitCreateSchema.bind(this),
		DropSchemaNode: this.visitDropSchema.bind(this),
		AlterTableNode: this.visitAlterTable.bind(this),
		DropColumnNode: this.visitDropColumn.bind(this),
		RenameColumnNode: this.visitRenameColumn.bind(this),
		AlterColumnNode: this.visitAlterColumn.bind(this),
		ModifyColumnNode: this.visitModifyColumn.bind(this),
		AddConstraintNode: this.visitAddConstraint.bind(this),
		DropConstraintNode: this.visitDropConstraint.bind(this),
		RenameConstraintNode: this.visitRenameConstraint.bind(this),
		ForeignKeyConstraintNode: this.visitForeignKeyConstraint.bind(this),
		CreateViewNode: this.visitCreateView.bind(this),
		RefreshMaterializedViewNode: this.visitRefreshMaterializedView.bind(this),
		DropViewNode: this.visitDropView.bind(this),
		GeneratedNode: this.visitGenerated.bind(this),
		DefaultValueNode: this.visitDefaultValue.bind(this),
		OnNode: this.visitOn.bind(this),
		ValuesNode: this.visitValues.bind(this),
		SelectModifierNode: this.visitSelectModifier.bind(this),
		CreateTypeNode: this.visitCreateType.bind(this),
		DropTypeNode: this.visitDropType.bind(this),
		ExplainNode: this.visitExplain.bind(this),
		DefaultInsertValueNode: this.visitDefaultInsertValue.bind(this),
		AggregateFunctionNode: this.visitAggregateFunction.bind(this),
		OverNode: this.visitOver.bind(this),
		PartitionByNode: this.visitPartitionBy.bind(this),
		PartitionByItemNode: this.visitPartitionByItem.bind(this),
		SetOperationNode: this.visitSetOperation.bind(this),
		BinaryOperationNode: this.visitBinaryOperation.bind(this),
		UnaryOperationNode: this.visitUnaryOperation.bind(this),
		UsingNode: this.visitUsing.bind(this),
		FunctionNode: this.visitFunction.bind(this),
		CaseNode: this.visitCase.bind(this),
		WhenNode: this.visitWhen.bind(this),
		JSONReferenceNode: this.visitJSONReference.bind(this),
		JSONPathNode: this.visitJSONPath.bind(this),
		JSONPathLegNode: this.visitJSONPathLeg.bind(this),
		JSONOperatorChainNode: this.visitJSONOperatorChain.bind(this),
		TupleNode: this.visitTuple.bind(this),
		MergeQueryNode: this.visitMergeQuery.bind(this),
		MatchedNode: this.visitMatched.bind(this),
		AddIndexNode: this.visitAddIndex.bind(this),
		CastNode: this.visitCast.bind(this),
		FetchNode: this.visitFetch.bind(this),
		TopNode: this.visitTop.bind(this),
		OutputNode: this.visitOutput.bind(this),
		OrActionNode: this.visitOrAction.bind(this),
		CollateNode: this.visitCollate.bind(this),
		AlterTypeNode: this.visitAlterType.bind(this),
		AddValueNode: this.visitAddValue.bind(this),
		RenameValueNode: this.visitRenameValue.bind(this)
	});
	visitNode = (node) => {
		this.nodeStack.push(node);
		this.#visitors[node.kind](node);
		this.nodeStack.pop();
	};
};
// node_modules/kysely/dist/query-compiler/default-query-compiler.js
var LIT_WRAP_REGEX = /'/g;
var JSON_PATH_MEMBER_WRAP_REGEX = /['"]/g;
var DefaultQueryCompiler = class extends OperationNodeVisitor {
	#sql = "";
	#parameters = [];
	get numParameters() {
		return this.#parameters.length;
	}
	compileQuery(node, queryId) {
		this.#sql = "";
		this.#parameters = [];
		this.nodeStack.splice(0, this.nodeStack.length);
		this.visitNode(node);
		return freeze({
			query: node,
			queryId,
			sql: this.getSql(),
			parameters: [...this.#parameters]
		});
	}
	getSql() {
		return this.#sql;
	}
	visitSelectQuery(node) {
		const wrapInParens = this.parentNode !== void 0 && !ParensNode.is(this.parentNode) && !InsertQueryNode.is(this.parentNode) && !CreateTableNode.is(this.parentNode) && !CreateViewNode.is(this.parentNode) && !SetOperationNode.is(this.parentNode);
		if (this.parentNode === void 0 && node.explain) {
			this.visitNode(node.explain);
			this.append(" ");
		}
		if (wrapInParens) this.append("(");
		if (node.with) {
			this.visitNode(node.with);
			this.append(" ");
		}
		this.append("select");
		if (node.distinctOn) {
			this.append(" ");
			this.compileDistinctOn(node.distinctOn);
		}
		if (node.frontModifiers?.length) {
			this.append(" ");
			this.compileList(node.frontModifiers, " ");
		}
		if (node.top) {
			this.append(" ");
			this.visitNode(node.top);
		}
		if (node.selections) {
			this.append(" ");
			this.compileList(node.selections);
		}
		if (node.from) {
			this.append(" ");
			this.visitNode(node.from);
		}
		if (node.joins) {
			this.append(" ");
			this.compileList(node.joins, " ");
		}
		if (node.where) {
			this.append(" ");
			this.visitNode(node.where);
		}
		if (node.groupBy) {
			this.append(" ");
			this.visitNode(node.groupBy);
		}
		if (node.having) {
			this.append(" ");
			this.visitNode(node.having);
		}
		if (node.setOperations) {
			this.append(" ");
			this.compileList(node.setOperations, " ");
		}
		if (node.orderBy) {
			this.append(" ");
			this.visitNode(node.orderBy);
		}
		if (node.limit) {
			this.append(" ");
			this.visitNode(node.limit);
		}
		if (node.offset) {
			this.append(" ");
			this.visitNode(node.offset);
		}
		if (node.fetch) {
			this.append(" ");
			this.visitNode(node.fetch);
		}
		if (node.endModifiers?.length) {
			this.append(" ");
			this.compileList(this.sortSelectModifiers(node.endModifiers), " ");
		}
		if (wrapInParens) this.append(")");
	}
	visitFrom(node) {
		this.append("from ");
		this.compileList(node.froms);
	}
	visitSelection(node) {
		this.visitNode(node.selection);
	}
	visitColumn(node) {
		this.visitNode(node.column);
	}
	compileDistinctOn(expressions) {
		this.append("distinct on (");
		this.compileList(expressions);
		this.append(")");
	}
	compileList(nodes, separator = ", ") {
		const lastIndex = nodes.length - 1;
		for (let i = 0; i <= lastIndex; i++) {
			this.visitNode(nodes[i]);
			if (i < lastIndex) this.append(separator);
		}
	}
	visitWhere(node) {
		this.append("where ");
		this.visitNode(node.where);
	}
	visitHaving(node) {
		this.append("having ");
		this.visitNode(node.having);
	}
	visitInsertQuery(node) {
		const wrapInParens = this.parentNode !== void 0 && !ParensNode.is(this.parentNode) && !RawNode.is(this.parentNode) && !WhenNode.is(this.parentNode);
		if (this.parentNode === void 0 && node.explain) {
			this.visitNode(node.explain);
			this.append(" ");
		}
		if (wrapInParens) this.append("(");
		if (node.with) {
			this.visitNode(node.with);
			this.append(" ");
		}
		this.append(node.replace ? "replace" : "insert");
		if (node.orAction) {
			this.append(" ");
			this.visitNode(node.orAction);
		}
		if (node.top) {
			this.append(" ");
			this.visitNode(node.top);
		}
		if (node.into) {
			this.append(" into ");
			this.visitNode(node.into);
		}
		if (node.columns) {
			this.append(" (");
			this.compileList(node.columns);
			this.append(")");
		}
		if (node.output) {
			this.append(" ");
			this.visitNode(node.output);
		}
		if (node.values) {
			this.append(" ");
			this.visitNode(node.values);
		}
		if (node.defaultValues) {
			this.append(" ");
			this.append("default values");
		}
		if (node.onConflict) {
			this.append(" ");
			this.visitNode(node.onConflict);
		}
		if (node.onDuplicateKey) {
			this.append(" ");
			this.visitNode(node.onDuplicateKey);
		}
		if (node.returning) {
			this.append(" ");
			this.visitNode(node.returning);
		}
		if (wrapInParens) this.append(")");
		if (node.endModifiers?.length) {
			this.append(" ");
			this.compileList(node.endModifiers, " ");
		}
	}
	visitValues(node) {
		this.append("values ");
		this.compileList(node.values);
	}
	visitDeleteQuery(node) {
		const wrapInParens = this.parentNode !== void 0 && !ParensNode.is(this.parentNode) && !RawNode.is(this.parentNode);
		if (this.parentNode === void 0 && node.explain) {
			this.visitNode(node.explain);
			this.append(" ");
		}
		if (wrapInParens) this.append("(");
		if (node.with) {
			this.visitNode(node.with);
			this.append(" ");
		}
		this.append("delete ");
		if (node.top) {
			this.visitNode(node.top);
			this.append(" ");
		}
		this.visitNode(node.from);
		if (node.output) {
			this.append(" ");
			this.visitNode(node.output);
		}
		if (node.using) {
			this.append(" ");
			this.visitNode(node.using);
		}
		if (node.joins) {
			this.append(" ");
			this.compileList(node.joins, " ");
		}
		if (node.where) {
			this.append(" ");
			this.visitNode(node.where);
		}
		if (node.returning) {
			this.append(" ");
			this.visitNode(node.returning);
		}
		if (node.orderBy) {
			this.append(" ");
			this.visitNode(node.orderBy);
		}
		if (node.limit) {
			this.append(" ");
			this.visitNode(node.limit);
		}
		if (wrapInParens) this.append(")");
		if (node.endModifiers?.length) {
			this.append(" ");
			this.compileList(node.endModifiers, " ");
		}
	}
	visitReturning(node) {
		this.append("returning ");
		this.compileList(node.selections);
	}
	visitAlias(node) {
		this.visitNode(node.node);
		this.append(" as ");
		this.visitNode(node.alias);
	}
	visitReference(node) {
		if (node.table) {
			this.visitNode(node.table);
			this.append(".");
		}
		this.visitNode(node.column);
	}
	visitSelectAll(_) {
		this.append("*");
	}
	visitIdentifier(node) {
		this.append(this.getLeftIdentifierWrapper());
		this.compileUnwrappedIdentifier(node);
		this.append(this.getRightIdentifierWrapper());
	}
	compileUnwrappedIdentifier(node) {
		if (!isString(node.name)) throw new Error("a non-string identifier was passed to compileUnwrappedIdentifier.");
		this.append(this.sanitizeIdentifier(node.name));
	}
	visitAnd(node) {
		this.visitNode(node.left);
		this.append(" and ");
		this.visitNode(node.right);
	}
	visitOr(node) {
		this.visitNode(node.left);
		this.append(" or ");
		this.visitNode(node.right);
	}
	visitValue(node) {
		if (node.immediate) this.appendImmediateValue(node.value);
		else this.appendValue(node.value);
	}
	visitValueList(node) {
		this.append("(");
		this.compileList(node.values);
		this.append(")");
	}
	visitTuple(node) {
		this.append("(");
		this.compileList(node.values);
		this.append(")");
	}
	visitPrimitiveValueList(node) {
		this.append("(");
		const { values } = node;
		for (let i = 0; i < values.length; ++i) {
			this.appendValue(values[i]);
			if (i !== values.length - 1) this.append(", ");
		}
		this.append(")");
	}
	visitParens(node) {
		this.append("(");
		this.visitNode(node.node);
		this.append(")");
	}
	visitJoin(node) {
		this.append(JOIN_TYPE_SQL[node.joinType]);
		this.append(" ");
		this.visitNode(node.table);
		if (node.on) {
			this.append(" ");
			this.visitNode(node.on);
		}
	}
	visitOn(node) {
		this.append("on ");
		this.visitNode(node.on);
	}
	visitRaw(node) {
		const { sqlFragments, parameters: params } = node;
		for (let i = 0; i < sqlFragments.length; ++i) {
			this.append(sqlFragments[i]);
			if (params.length > i) this.visitNode(params[i]);
		}
	}
	visitOperator(node) {
		this.append(node.operator);
	}
	visitTable(node) {
		this.visitNode(node.table);
	}
	visitSchemableIdentifier(node) {
		if (node.schema) {
			this.visitNode(node.schema);
			this.append(".");
		}
		this.visitNode(node.identifier);
	}
	visitCreateTable(node) {
		this.append("create ");
		if (node.frontModifiers?.length) {
			this.compileList(node.frontModifiers, " ");
			this.append(" ");
		}
		if (node.temporary) this.append("temporary ");
		this.append("table ");
		if (node.ifNotExists) this.append("if not exists ");
		this.visitNode(node.table);
		if (!node.selectQuery) {
			this.append(" (");
			this.compileList([
				...node.columns,
				...node.constraints ?? [],
				...node.indexes ?? []
			]);
			this.append(")");
		}
		if (node.onCommit) {
			this.append(" on commit ");
			this.append(node.onCommit);
		}
		if (node.endModifiers?.length) {
			this.append(" ");
			this.compileList(node.endModifiers, " ");
		}
		if (node.selectQuery) {
			this.append(" as ");
			this.visitNode(node.selectQuery);
		}
	}
	visitColumnDefinition(node) {
		if (node.ifNotExists) this.append("if not exists ");
		this.visitNode(node.column);
		this.append(" ");
		this.visitNode(node.dataType);
		if (node.unsigned) this.append(" unsigned");
		if (node.frontModifiers && node.frontModifiers.length > 0) {
			this.append(" ");
			this.compileList(node.frontModifiers, " ");
		}
		if (node.generated) {
			this.append(" ");
			this.visitNode(node.generated);
		}
		if (node.identity) this.append(" identity");
		if (node.defaultTo) {
			this.append(" ");
			this.visitNode(node.defaultTo);
		}
		if (node.notNull) this.append(" not null");
		if (node.unique) this.append(" unique");
		if (node.nullsNotDistinct) this.append(" nulls not distinct");
		if (node.primaryKey) this.append(" primary key");
		if (node.autoIncrement) {
			this.append(" ");
			this.append(this.getAutoIncrement());
		}
		if (node.references) {
			this.append(" ");
			this.visitNode(node.references);
		}
		if (node.check) {
			this.append(" ");
			this.visitNode(node.check);
		}
		if (node.endModifiers && node.endModifiers.length > 0) {
			this.append(" ");
			this.compileList(node.endModifiers, " ");
		}
	}
	getAutoIncrement() {
		return "auto_increment";
	}
	visitReferences(node) {
		this.append("references ");
		this.visitNode(node.table);
		this.append(" (");
		this.compileList(node.columns);
		this.append(")");
		if (node.onDelete) {
			this.append(" on delete ");
			this.append(node.onDelete);
		}
		if (node.onUpdate) {
			this.append(" on update ");
			this.append(node.onUpdate);
		}
	}
	visitDropTable(node) {
		this.append("drop ");
		if (node.temporary) this.append("temporary ");
		this.append("table ");
		if (node.ifExists) this.append("if exists ");
		this.visitNode(node.table);
		if (node.cascade) this.append(" cascade");
	}
	visitDataType(node) {
		this.append(node.dataType);
	}
	visitOrderBy(node) {
		this.append("order by ");
		this.compileList(node.items);
	}
	visitOrderByItem(node) {
		this.visitNode(node.orderBy);
		if (node.collation) {
			this.append(" ");
			this.visitNode(node.collation);
		}
		if (node.direction) {
			this.append(" ");
			this.visitNode(node.direction);
		}
		if (node.nulls) {
			this.append(" nulls ");
			this.append(node.nulls);
		}
	}
	visitGroupBy(node) {
		this.append("group by ");
		this.compileList(node.items);
	}
	visitGroupByItem(node) {
		this.visitNode(node.groupBy);
	}
	visitUpdateQuery(node) {
		const wrapInParens = this.parentNode !== void 0 && !ParensNode.is(this.parentNode) && !RawNode.is(this.parentNode) && !WhenNode.is(this.parentNode);
		if (this.parentNode === void 0 && node.explain) {
			this.visitNode(node.explain);
			this.append(" ");
		}
		if (wrapInParens) this.append("(");
		if (node.with) {
			this.visitNode(node.with);
			this.append(" ");
		}
		this.append("update ");
		if (node.top) {
			this.visitNode(node.top);
			this.append(" ");
		}
		if (node.table) {
			this.visitNode(node.table);
			this.append(" ");
		}
		this.append("set ");
		if (node.updates) this.compileList(node.updates);
		if (node.output) {
			this.append(" ");
			this.visitNode(node.output);
		}
		if (node.from) {
			this.append(" ");
			this.visitNode(node.from);
		}
		if (node.joins) {
			if (!node.from) throw new Error("Joins in an update query are only supported as a part of a PostgreSQL 'update set from join' query. If you want to create a MySQL 'update join set' query, see https://kysely.dev/docs/examples/update/my-sql-joins");
			this.append(" ");
			this.compileList(node.joins, " ");
		}
		if (node.where) {
			this.append(" ");
			this.visitNode(node.where);
		}
		if (node.returning) {
			this.append(" ");
			this.visitNode(node.returning);
		}
		if (node.orderBy) {
			this.append(" ");
			this.visitNode(node.orderBy);
		}
		if (node.limit) {
			this.append(" ");
			this.visitNode(node.limit);
		}
		if (wrapInParens) this.append(")");
		if (node.endModifiers?.length) {
			this.append(" ");
			this.compileList(node.endModifiers, " ");
		}
	}
	visitColumnUpdate(node) {
		this.visitNode(node.column);
		this.append(" = ");
		this.visitNode(node.value);
	}
	visitLimit(node) {
		this.append("limit ");
		this.visitNode(node.limit);
	}
	visitOffset(node) {
		this.append("offset ");
		this.visitNode(node.offset);
	}
	visitOnConflict(node) {
		this.append("on conflict");
		if (node.columns) {
			this.append(" (");
			this.compileList(node.columns);
			this.append(")");
		} else if (node.constraint) {
			this.append(" on constraint ");
			this.visitNode(node.constraint);
		} else if (node.indexExpression) {
			this.append(" (");
			this.visitNode(node.indexExpression);
			this.append(")");
		}
		if (node.indexWhere) {
			this.append(" ");
			this.visitNode(node.indexWhere);
		}
		if (node.doNothing === true) this.append(" do nothing");
		else if (node.updates) {
			this.append(" do update set ");
			this.compileList(node.updates);
			if (node.updateWhere) {
				this.append(" ");
				this.visitNode(node.updateWhere);
			}
		}
	}
	visitOnDuplicateKey(node) {
		this.append("on duplicate key update ");
		this.compileList(node.updates);
	}
	visitCreateIndex(node) {
		this.append("create ");
		if (node.unique) this.append("unique ");
		this.append("index ");
		if (node.ifNotExists) this.append("if not exists ");
		this.visitNode(node.name);
		if (node.table) {
			this.append(" on ");
			this.visitNode(node.table);
		}
		if (node.using) {
			this.append(" using ");
			this.visitNode(node.using);
		}
		if (node.columns) {
			this.append(" (");
			this.compileList(node.columns);
			this.append(")");
		}
		if (node.nullsNotDistinct) this.append(" nulls not distinct");
		if (node.where) {
			this.append(" ");
			this.visitNode(node.where);
		}
	}
	visitDropIndex(node) {
		this.append("drop index ");
		if (node.ifExists) this.append("if exists ");
		this.visitNode(node.name);
		if (node.table) {
			this.append(" on ");
			this.visitNode(node.table);
		}
		if (node.cascade) this.append(" cascade");
	}
	visitCreateSchema(node) {
		this.append("create schema ");
		if (node.ifNotExists) this.append("if not exists ");
		this.visitNode(node.schema);
	}
	visitDropSchema(node) {
		this.append("drop schema ");
		if (node.ifExists) this.append("if exists ");
		this.visitNode(node.schema);
		if (node.cascade) this.append(" cascade");
	}
	visitPrimaryKeyConstraint(node) {
		if (node.name) {
			this.append("constraint ");
			this.visitNode(node.name);
			this.append(" ");
		}
		this.append("primary key (");
		this.compileList(node.columns);
		this.append(")");
		this.buildDeferrable(node);
	}
	buildDeferrable(node) {
		if (node.deferrable !== void 0) {
			if (node.deferrable) this.append(" deferrable");
			else this.append(" not deferrable");
		}
		if (node.initiallyDeferred !== void 0) {
			if (node.initiallyDeferred) this.append(" initially deferred");
			else this.append(" initially immediate");
		}
	}
	visitUniqueConstraint(node) {
		if (node.name) {
			this.append("constraint ");
			this.visitNode(node.name);
			this.append(" ");
		}
		this.append("unique");
		if (node.nullsNotDistinct) this.append(" nulls not distinct");
		this.append(" (");
		this.compileList(node.columns);
		this.append(")");
		this.buildDeferrable(node);
	}
	visitCheckConstraint(node) {
		if (node.name) {
			this.append("constraint ");
			this.visitNode(node.name);
			this.append(" ");
		}
		this.append("check (");
		this.visitNode(node.expression);
		this.append(")");
	}
	visitForeignKeyConstraint(node) {
		if (node.name) {
			this.append("constraint ");
			this.visitNode(node.name);
			this.append(" ");
		}
		this.append("foreign key (");
		this.compileList(node.columns);
		this.append(") ");
		this.visitNode(node.references);
		if (node.onDelete) {
			this.append(" on delete ");
			this.append(node.onDelete);
		}
		if (node.onUpdate) {
			this.append(" on update ");
			this.append(node.onUpdate);
		}
		this.buildDeferrable(node);
	}
	visitList(node) {
		this.compileList(node.items);
	}
	visitWith(node) {
		this.append("with ");
		if (node.recursive) this.append("recursive ");
		this.compileList(node.expressions);
	}
	visitCommonTableExpression(node) {
		this.visitNode(node.name);
		this.append(" as ");
		if (isBoolean(node.materialized)) {
			if (!node.materialized) this.append("not ");
			this.append("materialized ");
		}
		this.visitNode(node.expression);
	}
	visitCommonTableExpressionName(node) {
		this.visitNode(node.table);
		if (node.columns) {
			this.append("(");
			this.compileList(node.columns);
			this.append(")");
		}
	}
	visitAlterTable(node) {
		this.append("alter table ");
		this.visitNode(node.table);
		this.append(" ");
		if (node.renameTo) {
			this.append("rename to ");
			this.visitNode(node.renameTo);
		}
		if (node.setSchema) {
			this.append("set schema ");
			this.visitNode(node.setSchema);
		}
		if (node.addConstraint) this.visitNode(node.addConstraint);
		if (node.dropConstraint) this.visitNode(node.dropConstraint);
		if (node.renameConstraint) this.visitNode(node.renameConstraint);
		if (node.columnAlterations) this.compileColumnAlterations(node.columnAlterations);
		if (node.addIndex) this.visitNode(node.addIndex);
		if (node.dropIndex) this.visitNode(node.dropIndex);
	}
	visitAddColumn(node) {
		this.append("add column ");
		this.visitNode(node.column);
	}
	visitRenameColumn(node) {
		this.append("rename column ");
		this.visitNode(node.column);
		this.append(" to ");
		this.visitNode(node.renameTo);
	}
	visitDropColumn(node) {
		this.append("drop column ");
		if (node.ifExists) this.append("if exists ");
		this.visitNode(node.column);
	}
	visitAlterColumn(node) {
		this.append("alter column ");
		this.visitNode(node.column);
		this.append(" ");
		if (node.dataType) {
			if (this.announcesNewColumnDataType()) this.append("type ");
			this.visitNode(node.dataType);
			if (node.dataTypeExpression) {
				this.append("using ");
				this.visitNode(node.dataTypeExpression);
			}
		}
		if (node.setDefault) {
			this.append("set default ");
			this.visitNode(node.setDefault);
		}
		if (node.dropDefault) this.append("drop default");
		if (node.setNotNull) this.append("set not null");
		if (node.dropNotNull) this.append("drop not null");
	}
	visitModifyColumn(node) {
		this.append("modify column ");
		this.visitNode(node.column);
	}
	visitAddConstraint(node) {
		this.append("add ");
		this.visitNode(node.constraint);
	}
	visitDropConstraint(node) {
		this.append("drop constraint ");
		if (node.ifExists) this.append("if exists ");
		this.visitNode(node.constraintName);
		if (node.modifier === "cascade") this.append(" cascade");
		else if (node.modifier === "restrict") this.append(" restrict");
	}
	visitRenameConstraint(node) {
		this.append("rename constraint ");
		this.visitNode(node.oldName);
		this.append(" to ");
		this.visitNode(node.newName);
	}
	visitSetOperation(node) {
		this.append(node.operator);
		this.append(" ");
		if (node.all) this.append("all ");
		this.visitNode(node.expression);
	}
	visitCreateView(node) {
		this.append("create ");
		if (node.orReplace) this.append("or replace ");
		if (node.materialized) this.append("materialized ");
		if (node.temporary) this.append("temporary ");
		this.append("view ");
		if (node.ifNotExists) this.append("if not exists ");
		this.visitNode(node.name);
		this.append(" ");
		if (node.columns) {
			this.append("(");
			this.compileList(node.columns);
			this.append(") ");
		}
		if (node.as) {
			this.append("as ");
			this.visitNode(node.as);
		}
	}
	visitRefreshMaterializedView(node) {
		this.append("refresh materialized view ");
		if (node.concurrently) this.append("concurrently ");
		this.visitNode(node.name);
		if (node.withNoData) this.append(" with no data");
		else this.append(" with data");
	}
	visitDropView(node) {
		this.append("drop ");
		if (node.materialized) this.append("materialized ");
		this.append("view ");
		if (node.ifExists) this.append("if exists ");
		this.visitNode(node.name);
		if (node.cascade) this.append(" cascade");
	}
	visitGenerated(node) {
		this.append("generated ");
		if (node.always) this.append("always ");
		if (node.byDefault) this.append("by default ");
		this.append("as ");
		if (node.identity) this.append("identity");
		if (node.expression) {
			this.append("(");
			this.visitNode(node.expression);
			this.append(")");
		}
		if (node.stored) this.append(" stored");
	}
	visitDefaultValue(node) {
		this.append("default ");
		this.visitNode(node.defaultValue);
	}
	visitSelectModifier(node) {
		if (node.rawModifier) this.visitNode(node.rawModifier);
		else this.append(SELECT_MODIFIER_SQL[node.modifier]);
		if (node.of) {
			this.append(" of ");
			this.compileList(node.of, ", ");
		}
	}
	visitCreateType(node) {
		this.append("create type ");
		this.visitNode(node.name);
		if (node.enum) {
			this.append(" as enum ");
			this.visitNode(node.enum);
		}
	}
	visitDropType(node) {
		this.append("drop type ");
		if (node.ifExists) this.append("if exists ");
		this.visitNode(node.name);
		if (node.additionalNames?.length) {
			this.append(", ");
			this.compileList(node.additionalNames);
		}
		if (node.cascade) this.append(" cascade");
	}
	visitAlterType(node) {
		this.append("alter type ");
		this.visitNode(node.name);
		this.append(" ");
		if (node.addValue) this.visitNode(node.addValue);
		else if (node.renameTo) {
			this.append("rename to ");
			this.visitNode(node.renameTo);
		} else if (node.renameValue) this.visitNode(node.renameValue);
		else if (node.setSchema) {
			this.append("set schema ");
			this.visitNode(node.setSchema);
		}
	}
	visitAddValue(node) {
		this.append("add value ");
		if (node.ifNotExists) this.append("if not exists ");
		this.visitNode(node.value);
		if (node.neighborValue) {
			this.append(node.isBefore ? " before " : " after ");
			this.visitNode(node.neighborValue);
		}
	}
	visitRenameValue(node) {
		this.append("rename value ");
		this.visitNode(node.oldValue);
		this.append(" to ");
		this.visitNode(node.newValue);
	}
	visitExplain(node) {
		this.append("explain");
		if (node.options || node.format) {
			this.append(" ");
			this.append(this.getLeftExplainOptionsWrapper());
			if (node.options) {
				this.visitNode(node.options);
				if (node.format) this.append(this.getExplainOptionsDelimiter());
			}
			if (node.format) {
				this.append("format");
				this.append(this.getExplainOptionAssignment());
				this.append(node.format);
			}
			this.append(this.getRightExplainOptionsWrapper());
		}
	}
	visitDefaultInsertValue(_) {
		this.append("default");
	}
	visitAggregateFunction(node) {
		this.append(node.func);
		this.append("(");
		if (node.distinct) this.append("distinct ");
		this.compileList(node.aggregated);
		if (node.orderBy) {
			this.append(" ");
			this.visitNode(node.orderBy);
		}
		this.append(")");
		if (node.withinGroup) {
			this.append(" within group (");
			this.visitNode(node.withinGroup);
			this.append(")");
		}
		if (node.filter) {
			this.append(" filter(");
			this.visitNode(node.filter);
			this.append(")");
		}
		if (node.over) {
			this.append(" ");
			this.visitNode(node.over);
		}
	}
	visitOver(node) {
		this.append("over(");
		if (node.partitionBy) {
			this.visitNode(node.partitionBy);
			if (node.orderBy) this.append(" ");
		}
		if (node.orderBy) this.visitNode(node.orderBy);
		this.append(")");
	}
	visitPartitionBy(node) {
		this.append("partition by ");
		this.compileList(node.items);
	}
	visitPartitionByItem(node) {
		this.visitNode(node.partitionBy);
	}
	visitBinaryOperation(node) {
		this.visitNode(node.leftOperand);
		this.append(" ");
		this.visitNode(node.operator);
		this.append(" ");
		this.visitNode(node.rightOperand);
	}
	visitUnaryOperation(node) {
		this.visitNode(node.operator);
		if (!this.isMinusOperator(node.operator)) this.append(" ");
		this.visitNode(node.operand);
	}
	isMinusOperator(node) {
		return OperatorNode.is(node) && node.operator === "-";
	}
	visitUsing(node) {
		this.append("using ");
		this.compileList(node.tables);
	}
	visitFunction(node) {
		this.append(node.func);
		this.append("(");
		this.compileList(node.arguments);
		this.append(")");
	}
	visitCase(node) {
		this.append("case");
		if (node.value) {
			this.append(" ");
			this.visitNode(node.value);
		}
		if (node.when) {
			this.append(" ");
			this.compileList(node.when, " ");
		}
		if (node.else) {
			this.append(" else ");
			this.visitNode(node.else);
		}
		this.append(" end");
		if (node.isStatement) this.append(" case");
	}
	visitWhen(node) {
		this.append("when ");
		this.visitNode(node.condition);
		if (node.result) {
			this.append(" then ");
			this.visitNode(node.result);
		}
	}
	visitJSONReference(node) {
		this.visitNode(node.reference);
		this.visitNode(node.traversal);
	}
	visitJSONPath(node) {
		if (node.inOperator) this.visitNode(node.inOperator);
		this.append("'$");
		for (const pathLeg of node.pathLegs) this.visitNode(pathLeg);
		this.append("'");
	}
	visitJSONPathLeg(node) {
		const isArrayLocation = node.type === "ArrayLocation";
		const value = String(node.value);
		if (isArrayLocation) {
			this.append("[");
			this.append(this.sanitizeStringLiteral(value));
			this.append("]");
		} else {
			this.append(".\"");
			this.append(this.sanitizeJSONPathMemberValue(value));
			this.append("\"");
		}
	}
	visitJSONOperatorChain(node) {
		for (let i = 0, len = node.values.length; i < len; i++) {
			if (i === len - 1) this.visitNode(node.operator);
			else this.append("->");
			this.visitNode(node.values[i]);
		}
	}
	visitMergeQuery(node) {
		if (node.with) {
			this.visitNode(node.with);
			this.append(" ");
		}
		this.append("merge ");
		if (node.top) {
			this.visitNode(node.top);
			this.append(" ");
		}
		this.append("into ");
		this.visitNode(node.into);
		if (node.using) {
			this.append(" ");
			this.visitNode(node.using);
		}
		if (node.whens) {
			this.append(" ");
			this.compileList(node.whens, " ");
		}
		if (node.returning) {
			this.append(" ");
			this.visitNode(node.returning);
		}
		if (node.output) {
			this.append(" ");
			this.visitNode(node.output);
		}
		if (node.endModifiers?.length) {
			this.append(" ");
			this.compileList(node.endModifiers, " ");
		}
	}
	visitMatched(node) {
		if (node.not) this.append("not ");
		this.append("matched");
		if (node.bySource) this.append(" by source");
	}
	visitAddIndex(node) {
		if (!this.parentNode || !CreateTableNode.is(this.parentNode)) this.append("add ");
		if (node.unique) this.append("unique ");
		this.append("index ");
		this.visitNode(node.name);
		if (node.columns) {
			this.append(" (");
			this.compileList(node.columns);
			this.append(")");
		}
		if (node.using) {
			this.append(" using ");
			this.visitNode(node.using);
		}
	}
	visitCast(node) {
		this.append("cast(");
		this.visitNode(node.expression);
		this.append(" as ");
		this.visitNode(node.dataType);
		this.append(")");
	}
	visitFetch(node) {
		this.append("fetch next ");
		this.visitNode(node.rowCount);
		this.append(` rows ${node.modifier}`);
	}
	visitOutput(node) {
		this.append("output ");
		this.compileList(node.selections);
	}
	visitTop(node) {
		this.append(`top(${node.expression})`);
		if (node.modifiers) this.append(` ${node.modifiers}`);
	}
	visitOrAction(node) {
		this.append(node.action);
	}
	visitCollate(node) {
		this.append("collate ");
		this.visitNode(node.collation);
	}
	append(str) {
		this.#sql += str;
	}
	appendValue(parameter) {
		this.addParameter(parameter);
		this.append(this.getCurrentParameterPlaceholder());
	}
	getLeftIdentifierWrapper() {
		return "\"";
	}
	getRightIdentifierWrapper() {
		return "\"";
	}
	getCurrentParameterPlaceholder() {
		return "$" + this.numParameters;
	}
	getLeftExplainOptionsWrapper() {
		return "(";
	}
	getExplainOptionAssignment() {
		return " ";
	}
	getExplainOptionsDelimiter() {
		return ", ";
	}
	getRightExplainOptionsWrapper() {
		return ")";
	}
	sanitizeIdentifier(identifier) {
		const leftWrap = this.getLeftIdentifierWrapper();
		const rightWrap = this.getRightIdentifierWrapper();
		let sanitized = "";
		for (const c of identifier) {
			sanitized += c;
			if (c === leftWrap) sanitized += leftWrap;
			else if (c === rightWrap) sanitized += rightWrap;
		}
		return sanitized;
	}
	sanitizeStringLiteral(value) {
		return value.replace(LIT_WRAP_REGEX, "''");
	}
	sanitizeJSONPathMemberValue(value) {
		return value.replace(JSON_PATH_MEMBER_WRAP_REGEX, (char) => char === "'" ? "''" : "\\\"");
	}
	addParameter(parameter) {
		this.#parameters.push(parameter);
	}
	appendImmediateValue(value) {
		if (isString(value)) this.appendStringLiteral(value);
		else if (isNumber(value) || isBoolean(value) || isBigInt(value)) this.append(value.toString());
		else if (isNull(value)) this.append("null");
		else if (isDate(value)) this.appendImmediateValue(value.toISOString());
		else throw new Error(`invalid immediate value ${value}`);
	}
	appendStringLiteral(value) {
		this.append("'");
		this.append(this.sanitizeStringLiteral(value));
		this.append("'");
	}
	sortSelectModifiers(arr) {
		return freeze(arr.toSorted((left, right) => left.modifier && right.modifier ? SELECT_MODIFIER_PRIORITY[left.modifier] - SELECT_MODIFIER_PRIORITY[right.modifier] : 1));
	}
	compileColumnAlterations(columnAlterations) {
		this.compileList(columnAlterations);
	}
	/**
	* controls whether the dialect adds a "type" keyword before a column's new data
	* type in an ALTER TABLE statement.
	*/
	announcesNewColumnDataType() {
		return true;
	}
};
var SELECT_MODIFIER_SQL = freeze({
	ForKeyShare: "for key share",
	ForNoKeyUpdate: "for no key update",
	ForUpdate: "for update",
	ForShare: "for share",
	NoWait: "nowait",
	SkipLocked: "skip locked",
	Distinct: "distinct"
});
var SELECT_MODIFIER_PRIORITY = freeze({
	ForKeyShare: 1,
	ForNoKeyUpdate: 1,
	ForUpdate: 1,
	ForShare: 1,
	NoWait: 2,
	SkipLocked: 2,
	Distinct: 0
});
var JOIN_TYPE_SQL = freeze({
	InnerJoin: "inner join",
	LeftJoin: "left join",
	RightJoin: "right join",
	FullJoin: "full join",
	CrossJoin: "cross join",
	LateralInnerJoin: "inner join lateral",
	LateralLeftJoin: "left join lateral",
	LateralCrossJoin: "cross join lateral",
	OuterApply: "outer apply",
	CrossApply: "cross apply",
	Using: "using"
});
// node_modules/kysely/dist/dialect/sqlite/sqlite-query-compiler.js
var ID_WRAP_REGEX = /"/g;
var JSON_PATH_MEMBER_ESCAPE_REGEX = /[\\'"]/g;
var SqliteQueryCompiler = class extends DefaultQueryCompiler {
	visitOrAction(node) {
		this.append("or ");
		this.append(node.action);
	}
	getCurrentParameterPlaceholder() {
		return "?";
	}
	getLeftExplainOptionsWrapper() {
		return "";
	}
	getRightExplainOptionsWrapper() {
		return "";
	}
	getLeftIdentifierWrapper() {
		return "\"";
	}
	getRightIdentifierWrapper() {
		return "\"";
	}
	getAutoIncrement() {
		return "autoincrement";
	}
	sanitizeIdentifier(identifier) {
		return identifier.replace(ID_WRAP_REGEX, "\"\"");
	}
	sanitizeJSONPathMemberValue(value) {
		return value.replace(JSON_PATH_MEMBER_ESCAPE_REGEX, (char) => char === "\\" ? "\\\\" : char === "'" ? "''" : "\\\"");
	}
	visitDefaultInsertValue(_) {
		this.append("null");
	}
};
// node_modules/kysely/dist/dialect/sqlite/sqlite-introspector.js
var SqliteIntrospector = class {
	#db;
	constructor(db) {
		this.#db = db;
	}
	async getSchemas() {
		return [];
	}
	async getTables(options = { withInternalKyselyTables: false }) {
		return await this.#getTableMetadata(options);
	}
	#tablesQuery(qb, options) {
		let tablesQuery = qb.selectFrom("sqlite_master").where("type", "in", ["table", "view"]).where("name", "not like", "sqlite_%").select([
			"name",
			"sql",
			"type"
		]).orderBy("name");
		if (!options.withInternalKyselyTables) tablesQuery = tablesQuery.where("name", "!=", DEFAULT_MIGRATION_TABLE$1).where("name", "!=", DEFAULT_MIGRATION_LOCK_TABLE$1);
		return tablesQuery;
	}
	async #getTableMetadata(options) {
		const tablesResult = await this.#tablesQuery(this.#db, options).execute();
		const tableMetadata = await this.#db.with("table_list", (qb) => this.#tablesQuery(qb, options)).selectFrom(["table_list as tl", sql`pragma_table_info(tl.name)`.as("p")]).select([
			"tl.name as table",
			"p.cid",
			"p.name",
			"p.type",
			"p.notnull",
			"p.dflt_value",
			"p.pk"
		]).orderBy("tl.name").orderBy("p.cid").execute();
		const columnsByTable = {};
		for (const row of tableMetadata) {
			columnsByTable[row.table] ??= [];
			columnsByTable[row.table].push(row);
		}
		return tablesResult.map(({ name, sql, type }) => {
			let autoIncrementCol = sql?.split(/[\(\),]/)?.find((it) => it.toLowerCase().includes("autoincrement"))?.trimStart()?.split(/\s+/)?.[0]?.replace(/["`]/g, "");
			const columns = columnsByTable[name] ?? [];
			if (!autoIncrementCol) {
				const pkCols = columns.filter((r) => r.pk > 0);
				if (pkCols.length === 1 && pkCols[0].type.toLowerCase() === "integer") autoIncrementCol = pkCols[0].name;
			}
			return {
				name,
				isView: type === "view",
				isForeign: false,
				columns: columns.map((col) => ({
					name: col.name,
					dataType: col.type,
					isNullable: !col.notnull,
					isAutoIncrementing: col.name === autoIncrementCol,
					hasDefaultValue: col.dflt_value != null,
					comment: void 0
				}))
			};
		});
	}
};
// node_modules/@emdash-cms/cloudflare/dist/d1-introspector-DodJMbYx.mjs
var DEFAULT_MIGRATION_TABLE = "kysely_migration";
var DEFAULT_MIGRATION_LOCK_TABLE = "kysely_migration_lock";
var SPLIT_PARENS_PATTERN = /[(),]/;
var WHITESPACE_PATTERN = /\s+/;
var QUOTES_PATTERN = /["`]/g;
var D1Introspector = class {
	#db;
	constructor(db) {
		this.#db = db;
	}
	async getSchemas() {
		return [];
	}
	async getTables(options = {}) {
		let query = this.#db.selectFrom("sqlite_master").where("type", "in", ["table", "view"]).where("name", "not like", "sqlite_%").where("name", "not like", "_cf_%").select([
			"name",
			"sql",
			"type"
		]).orderBy("name");
		if (!options.withInternalKyselyTables) query = query.where("name", "!=", DEFAULT_MIGRATION_TABLE).where("name", "!=", DEFAULT_MIGRATION_LOCK_TABLE);
		const tables = await query.execute();
		const result = [];
		for (const table of tables) {
			const tableName = table.name;
			const tableType = table.type;
			const tableSql = table.sql;
			const columns = await sql`SELECT * FROM pragma_table_info('${sql.raw(tableName)}')`.execute(this.#db);
			let autoIncrementCol = tableSql?.split(SPLIT_PARENS_PATTERN)?.find((it) => it.toLowerCase().includes("autoincrement"))?.trimStart()?.split(WHITESPACE_PATTERN)?.[0]?.replace(QUOTES_PATTERN, "");
			if (!autoIncrementCol) {
				const pkCols = columns.rows.filter((r) => r.pk > 0);
				if (pkCols.length === 1 && pkCols[0].type.toLowerCase() === "integer") autoIncrementCol = pkCols[0].name;
			}
			result.push({
				name: tableName,
				isView: tableType === "view",
				isForeign: false,
				columns: columns.rows.map((col) => ({
					name: col.name,
					dataType: col.type,
					isNullable: !col.notnull,
					isAutoIncrementing: col.name === autoIncrementCol,
					hasDefaultValue: col.dflt_value != null,
					comment: void 0
				}))
			});
		}
		return result;
	}
};
// node_modules/kysely-d1/dist/index.js
var __classPrivateFieldSet = function(receiver, state, value, kind, f) {
	if (kind === "m") throw new TypeError("Private method is not writable");
	if (kind === "a" && !f) throw new TypeError("Private accessor was defined without a setter");
	if (typeof state === "function" ? receiver !== state || !f : !state.has(receiver)) throw new TypeError("Cannot write private member to an object whose class did not declare it");
	return kind === "a" ? f.call(receiver, value) : f ? f.value = value : state.set(receiver, value), value;
};
var __classPrivateFieldGet = function(receiver, state, kind, f) {
	if (kind === "a" && !f) throw new TypeError("Private accessor was defined without a getter");
	if (typeof state === "function" ? receiver !== state || !f : !state.has(receiver)) throw new TypeError("Cannot read private member from an object whose class did not declare it");
	return kind === "m" ? f : kind === "a" ? f.call(receiver) : f ? f.value : state.get(receiver);
};
var _D1Dialect_config;
var _D1Driver_config;
var _D1Connection_config;
/**
* D1 dialect that adds support for [Cloudflare D1][0] in [Kysely][1].
* The constructor takes the instance of your D1 database that you bound in `wrangler.toml`.
*
* ```typescript
* new D1Dialect({
*   database: env.DB,
* })
* ```
*
* [0]: https://blog.cloudflare.com/introducing-d1/
* [1]: https://github.com/koskimas/kysely
*/
var D1Dialect = class {
	constructor(config) {
		_D1Dialect_config.set(this, void 0);
		__classPrivateFieldSet(this, _D1Dialect_config, config, "f");
	}
	createAdapter() {
		return new SqliteAdapter();
	}
	createDriver() {
		return new D1Driver(__classPrivateFieldGet(this, _D1Dialect_config, "f"));
	}
	createQueryCompiler() {
		return new SqliteQueryCompiler();
	}
	createIntrospector(db) {
		return new SqliteIntrospector(db);
	}
};
_D1Dialect_config = /* @__PURE__ */ new WeakMap();
var D1Driver = class {
	constructor(config) {
		_D1Driver_config.set(this, void 0);
		__classPrivateFieldSet(this, _D1Driver_config, config, "f");
	}
	async init() {}
	async acquireConnection() {
		return new D1Connection(__classPrivateFieldGet(this, _D1Driver_config, "f"));
	}
	async beginTransaction(conn) {
		return await conn.beginTransaction();
	}
	async commitTransaction(conn) {
		return await conn.commitTransaction();
	}
	async rollbackTransaction(conn) {
		return await conn.rollbackTransaction();
	}
	async releaseConnection(_conn) {}
	async destroy() {}
};
_D1Driver_config = /* @__PURE__ */ new WeakMap();
var D1Connection = class {
	constructor(config) {
		_D1Connection_config.set(this, void 0);
		__classPrivateFieldSet(this, _D1Connection_config, config, "f");
	}
	async executeQuery(compiledQuery) {
		const results = await __classPrivateFieldGet(this, _D1Connection_config, "f").database.prepare(compiledQuery.sql).bind(...compiledQuery.parameters).all();
		if (results.error) throw new Error(results.error);
		const numAffectedRows = results.meta.changes > 0 ? BigInt(results.meta.changes) : void 0;
		return {
			insertId: results.meta.last_row_id === void 0 || results.meta.last_row_id === null ? void 0 : BigInt(results.meta.last_row_id),
			rows: results?.results || [],
			numAffectedRows,
			numUpdatedOrDeletedRows: numAffectedRows
		};
	}
	async beginTransaction() {
		throw new Error("Transactions are not supported yet.");
	}
	async commitTransaction() {
		throw new Error("Transactions are not supported yet.");
	}
	async rollbackTransaction() {
		throw new Error("Transactions are not supported yet.");
	}
	async *streamQuery(_compiledQuery, _chunkSize) {
		throw new Error("D1 Driver does not support streaming");
	}
};
_D1Connection_config = /* @__PURE__ */ new WeakMap();
// node_modules/@emdash-cms/cloudflare/dist/d1-dialect-Dv9Levv1.mjs
/**
* Terms D1 allows in one compound SELECT (`UNION ALL`, `INTERSECT`, `EXCEPT`).
* D1 sets SQLITE_LIMIT_COMPOUND_SELECT to 5 where SQLite's upstream default is
* 500; a sixth branch is rejected with "too many terms in compound SELECT".
* Measured against a live D1.
*/
var D1_COMPOUND_SELECT_LIMIT = 5;
/**
* Base adapter for every D1-backed dialect. Declares the compound-SELECT
* ceiling, which core reads off the adapter to split statements that would
* exceed it, and takes the migration lock in a database row, since D1 has no
* lock that separate Workers and CLI processes share. A dialect that overrides
* `createAdapter()` without extending this silently sends D1 compound SELECTs
* it rejects and lets concurrent migrations run into each other.
*/
var D1BaseAdapter = class extends LockingSqliteAdapter {
	compoundSelectLimit = D1_COMPOUND_SELECT_LIMIT;
	maxQueriesPerRequest = 1e3;
};
var D1Adapter = class extends D1BaseAdapter {
	constructor(database) {
		super();
		this.database = database;
	}
	async executeAtomicBatch(queries) {
		const statements = queries.map((query) => this.database.prepare(query.sql).bind(...query.parameters));
		return (await this.database.batch(statements)).map(mapD1Result$1);
	}
};
function mapD1Result$1(result) {
	if (result.error) throw new Error(result.error);
	return {
		rows: result.results ?? [],
		numAffectedRows: result.meta.changes > 0 ? BigInt(result.meta.changes) : void 0,
		insertId: result.meta.last_row_id === void 0 || result.meta.last_row_id === null ? void 0 : BigInt(result.meta.last_row_id)
	};
}
/**
* Adapter for the raw-binding (non-session) D1 dialect only.
*
* The stock SqliteAdapter reports `supportsMultipleConnections: false`, which
* makes Kysely's RuntimeDriver serialize every query behind a ConnectionMutex
* (acquire → execute → release). On Workers a request canceled mid-query
* leaves the pending I/O promise unsettled, so `releaseLock()` never runs and
* every later `obtainLock()` waits forever — a single canceled request then
* deadlocks the whole isolate (#2040).
*
* The mutex protects nothing on the raw binding: kysely-d1's D1Connection
* rejects transactions outright, releaseConnection is a no-op, and concurrent
* `prepare().all()` calls are independent subrequests. Reporting `true`
* removes the deadlock class with no read-your-writes implications — there is
* no session bookmark to protect on this path.
*
* This is deliberately a SEPARATE dialect (RawBindingD1Dialect) rather than a
* change to EmDashD1Dialect: the session-backed non-coalesce path in
* createRequestScopedDb also builds an EmDashD1Dialect, and there the mutex
* IS load-bearing. A D1DatabaseSession advances its bookmark per executed
* query; concurrent physical calls on one session could interleave the
* bookmark and persist a stale one at commit(), breaking read-your-writes.
* (The coalescing session path removes the mutex safely by adding its own
* single-in-flight op chain — see CoalescingD1Connection — but the plain
* session path has no such replacement, so it must keep the mutex.)
*/
var RawBindingD1Adapter = class extends D1Adapter {
	get supportsMultipleConnections() {
		return true;
	}
};
/**
* Custom D1 Dialect that uses our D1-compatible introspector
*
* The default kysely-d1 dialect uses SqliteIntrospector which does a
* cross-join with pragma_table_info() that D1 doesn't allow.
*/
var EmDashD1Dialect = class extends D1Dialect {
	database;
	constructor(config) {
		super(config);
		this.database = config.database;
	}
	createAdapter() {
		return new D1Adapter(this.database);
	}
	createIntrospector(db) {
		return new D1Introspector(db);
	}
};
/**
* Dialect for the raw-binding singleton (no D1 session). Identical to
* EmDashD1Dialect except it reports `supportsMultipleConnections: true` so
* Kysely skips the ConnectionMutex that turns one canceled request into an
* isolate-wide deadlock (#2040). Use ONLY for the raw binding — never for a
* session-backed Kysely (see RawBindingD1Adapter above).
*/
var RawBindingD1Dialect = class extends EmDashD1Dialect {
	createAdapter() {
		return new RawBindingD1Adapter(this.database);
	}
};
// node_modules/@emdash-cms/cloudflare/dist/db/d1.mjs
/**
* Statements safe to coalesce: plain SELECTs. Deliberately conservative —
* `WITH` is excluded because SQLite allows CTEs on writes
* (`WITH ... INSERT/UPDATE/DELETE`), and everything else (insert, update,
* delete, pragma, explain, ...) takes the direct path.
*/
var SELECT_PATTERN$1 = /^select\b/i;
/**
* Map a D1 result to a Kysely QueryResult. Mirrors kysely-d1's mapping
* exactly: rows from `results`, numAffectedRows from `meta.changes` as
* BigInt when > 0, insertId from `meta.last_row_id`.
*
* No `success` check: the D1Result type declares `success: true`, i.e. a
* returned result is always a success — D1 rejects the `.all()`/`.batch()`
* promise on failure, which the callers handle (the batch catch-fallback,
* and Kysely's own error path on the direct path).
*/
function mapD1Result(result) {
	if (result.error) throw new Error(result.error);
	const numAffectedRows = result.meta.changes > 0 ? BigInt(result.meta.changes) : void 0;
	return {
		insertId: result.meta.last_row_id === void 0 || result.meta.last_row_id === null ? void 0 : BigInt(result.meta.last_row_id),
		rows: result.results ?? [],
		numAffectedRows
	};
}
var CoalescingD1Connection = class CoalescingD1Connection {
	#database;
	#buffer = [];
	#flushScheduled = false;
	/**
	* Time by which the currently-scheduled flush must have run. If it hasn't
	* (its timer was dropped by a cancelled owner), the next caller reclaims
	* the flag and reschedules. See #scheduleFlush.
	*/
	#flushDeadline = 0;
	/**
	* How long a scheduled flush may go unfired before a later caller treats
	* it as stranded. Generous — a live setTimeout(0) fires within a turn —
	* so reclaim only ever trips on a genuinely dropped timer, never a slow one.
	*/
	static #FLUSH_RECLAIM_MS = 1e3;
	/**
	* Tail of a promise chain that serializes every physical call against the
	* shared D1DatabaseSession (direct-path statements and batch flushes
	* alike). See #enqueue.
	*/
	#opChain = Promise.resolve();
	constructor(database) {
		this.#database = database;
	}
	/**
	* Run `op` after all previously-enqueued session calls have settled, so
	* only one physical call is ever in flight against the shared
	* D1DatabaseSession at a time.
	*
	* The plain SqliteAdapter reports `supportsMultipleConnections: false`,
	* which makes Kysely serialize every query behind a connection mutex. We
	* override that to `true` so same-turn SELECTs can reach the buffer
	* together — but that also removes the mutex for writes and direct-path
	* statements. D1 sessions are sequentially consistent and advance a
	* bookmark per executed query; overlapping calls on one session could
	* interleave that bookmark and persist a stale one at commit(), breaking
	* read-your-writes. This chain restores the single-in-flight invariant
	* for physical calls while still letting SELECTs coalesce into one batch.
	*
	* A failed op must not break the chain, so the stored tail swallows the
	* outcome; the returned promise still rejects for the caller.
	*/
	#enqueue(op) {
		const run = this.#opChain.then(op, op);
		this.#opChain = run.then(() => void 0, () => void 0);
		return run;
	}
	async executeQuery(compiledQuery) {
		if (!SELECT_PATTERN$1.test(compiledQuery.sql.trim())) {
			const statement = this.#database.prepare(compiledQuery.sql).bind(...compiledQuery.parameters);
			return mapD1Result(await this.#enqueue(() => statement.all()));
		}
		const statement = this.#database.prepare(compiledQuery.sql).bind(...compiledQuery.parameters);
		return new Promise((resolve, reject) => {
			this.#buffer.push({
				statement,
				resolve,
				reject,
				sql: compiledQuery.sql
			});
			this.#scheduleFlush();
		});
	}
	/**
	* Schedule a flush of buffered SELECTs unless one is already pending.
	*
	* Cancellation-safe on workerd (#1927). A request cancelled after queueing
	* a query drops its pending timers, so if that request owned the scheduled
	* flush the timer would never fire — leaving `#flushScheduled` stuck `true`
	* and every later query awaiting a flush that never runs. Two defences:
	*
	* 1. The scheduled timer runs `setTimeout(0)` (macrotask — a microtask
	*    window would close before sibling queries issued in the same turn
	*    reach the connection, since Kysely awaits internally between
	*    acquiring the connection and executing each query).
	* 2. The flush flag is **reclaimable**: each schedule stamps a deadline,
	*    and if that deadline lapses with the flag still set (the timer was
	*    dropped by a cancelled owner), the next caller clears the stale flag
	*    and reschedules instead of queueing behind a dead timer. A live flush
	*    fires within a turn, well under the deadline, so reclaim only ever
	*    trips on a genuinely stranded flush.
	*/
	#scheduleFlush() {
		if (this.#flushScheduled) {
			this.#reclaimStrandedFlush();
			if (this.#flushScheduled) return;
		}
		this.#flushScheduled = true;
		this.#flushDeadline = Date.now() + CoalescingD1Connection.#FLUSH_RECLAIM_MS;
		setTimeout(() => {
			this.#flush();
		}, 0);
	}
	/**
	* If the pending flush is older than its deadline, its timer was dropped
	* by a cancelled owner — clear the flag so this caller reschedules rather
	* than queueing behind a flush that will never run.
	*/
	#reclaimStrandedFlush() {
		if (this.#flushScheduled && Date.now() > this.#flushDeadline) this.#flushScheduled = false;
	}
	async #flush() {
		this.#flushScheduled = false;
		const pending = this.#buffer.splice(0, this.#buffer.length);
		if (pending.length === 0) return;
		await this.#enqueue(async () => {
			const first = pending[0];
			if (pending.length === 1 && first) {
				try {
					first.resolve(mapD1Result(await first.statement.all()));
				} catch (error) {
					first.reject(error);
				}
				return;
			}
			let results;
			try {
				results = await this.#database.batch(pending.map((p) => p.statement));
			} catch {
				for (const p of pending) try {
					p.resolve(mapD1Result(await p.statement.all()));
				} catch (error) {
					p.reject(error);
				}
				return;
			}
			for (let i = 0; i < pending.length; i++) {
				const entry = pending[i];
				if (!entry) continue;
				const result = results[i];
				if (result) try {
					entry.resolve(mapD1Result(result));
				} catch (error) {
					entry.reject(error);
				}
				else entry.reject(/* @__PURE__ */ new Error(`D1 batch() returned no result for statement ${i}: ${entry.sql}`));
			}
		});
	}
	async *streamQuery() {
		throw new Error("D1 Driver does not support streaming");
	}
};
var CoalescingD1Driver = class {
	#connection;
	constructor(database) {
		this.#connection = new CoalescingD1Connection(database);
	}
	async init() {}
	async acquireConnection() {
		return this.#connection;
	}
	async beginTransaction() {
		throw new Error("Transactions are not supported");
	}
	async commitTransaction() {
		throw new Error("Transactions are not supported");
	}
	async rollbackTransaction() {
		throw new Error("Transactions are not supported");
	}
	async releaseConnection() {}
	async destroy() {}
};
/**
* SqliteAdapter reports `supportsMultipleConnections: false`, which makes
* Kysely's RuntimeDriver serialize every query behind a connection mutex
* (acquire → execute → release). Under that mutex a second query never
* reaches the connection until the first resolves, so nothing would ever
* coalesce. Our shared connection is explicitly safe for concurrent
* `executeQuery` calls — that is the whole point — so report `true`.
* Transactions are rejected by the driver regardless.
*/
var CoalescingD1Adapter = class extends D1Adapter {
	get supportsMultipleConnections() {
		return true;
	}
};
/**
* D1 dialect that coalesces same-turn SELECTs into a single `batch()` round
* trip. Keeps EmDash's D1-compatible introspector.
*/
var CoalescingD1Dialect = class extends EmDashD1Dialect {
	#database;
	constructor(config) {
		super(config);
		this.#database = config.database;
	}
	createAdapter() {
		return new CoalescingD1Adapter(this.#database);
	}
	createDriver() {
		return new CoalescingD1Driver(this.#database);
	}
};
/**
* Hang guard for D1 Sessions API databases.
*
* With the `global_fetch_strictly_public` compatibility flag set, the
* internal request the D1 Sessions API makes to route queries to read
* replicas is silently blocked by the runtime's fetch-isolation policy:
* every query issued through `withSession()` hangs until the Worker is
* killed, with no error logged (`outcome: "canceled"`, empty exceptions).
* See https://github.com/emdash-cms/emdash/issues/1273.
*
* The guard races session queries against a timeout while the session
* transport's health is unknown (i.e. until the first query settles in this
* isolate). On a hang it:
*
* - latches the isolate as "broken" and logs one descriptive error,
* - transparently re-executes plain SELECTs on the direct (non-session)
*   binding — reads are idempotent, so a late completion of the hung call
*   is harmless,
* - rejects anything else with a descriptive error rather than silently
*   re-running a write that might still complete.
*
* Once latched, `createRequestScopedDb` skips sessions entirely for the
* rest of the isolate's life, so only requests already holding a session
* db pay the timeout. Once a query settles (success or SQL error — either
* proves the transport round-trips), the guard steps aside and queries
* pass through with zero overhead.
*/
/**
* How long a session query may stay unsettled before the guard declares the
* session transport broken. D1 queries normally settle in tens of
* milliseconds; five seconds is far beyond any healthy p99 while still an
* order of magnitude quicker than waiting for the Worker to be killed.
* Only queries issued while health is still "unknown" are raced at all.
*/
var SESSION_HANG_TIMEOUT_MS = 5e3;
/**
* Statements safe to re-execute after a timeout: plain SELECTs. Same
* conservative pattern as the coalescing driver — `WITH` is excluded
* because SQLite allows CTEs on writes.
*/
var SELECT_PATTERN = /^select\b/i;
/**
* Race a promise against a timeout. Rejections propagate to the caller;
* the timer is always cleared so it can't keep the isolate alive.
*/
async function raceTimeout(promise, ms) {
	let timer;
	try {
		return await Promise.race([promise.then((value) => ({
			timedOut: false,
			value
		})), new Promise((resolve) => {
			timer = setTimeout(resolve, ms, { timedOut: true });
		})]);
	} finally {
		clearTimeout(timer);
	}
}
/**
* Create a guard. One instance per isolate (stored on globalThis behind
* a Symbol.for key in d1.ts, since Vite may duplicate this module across
* SSR chunks); tests create their own with a short timeout.
*/
function createD1SessionGuard(timeoutMs = SESSION_HANG_TIMEOUT_MS) {
	let health = "unknown";
	const statementMeta = /* @__PURE__ */ new WeakMap();
	function markBroken() {
		if (health === "broken") return;
		health = "broken";
		console.error(`[emdash] A D1 session query hung for ${timeoutMs}ms without settling. D1 read replica sessions appear to be broken in this environment — falling back to the direct D1 binding and disabling sessions for the rest of this isolate's life. Likely cause: the \`global_fetch_strictly_public\` compatibility flag blocks the D1 Sessions API (https://github.com/emdash-cms/emdash/issues/1273). Remove the flag or set \`d1({ session: "disabled" })\` to silence this.`);
	}
	function markHealthy() {
		if (health === "unknown") health = "healthy";
	}
	function rejectAbandonedWrite() {
		throw new Error(`D1 session query hung for ${timeoutMs}ms and was abandoned. Refusing to re-run a non-SELECT statement on the direct binding (the hung call might still complete, which would execute the write twice). Retry the request — D1 sessions are now disabled for this isolate.`);
	}
	/**
	* Execute `run` against the session statement, hang-guarded. On timeout,
	* SELECTs are re-executed on the fallback binding; anything else rejects.
	*/
	async function guardedExec(meta, fallback, run) {
		if (health === "healthy") return run(meta.statement);
		if (health === "broken") {
			if (!SELECT_PATTERN.test(meta.sql.trim())) rejectAbandonedWrite();
			return run(fallback.prepare(meta.sql).bind(...meta.params));
		}
		const sessionCall = run(meta.statement);
		let outcome;
		try {
			outcome = await raceTimeout(sessionCall, timeoutMs);
		} catch (error) {
			markHealthy();
			throw error;
		}
		if (!outcome.timedOut) {
			markHealthy();
			return outcome.value;
		}
		markBroken();
		sessionCall.catch(() => void 0);
		if (!SELECT_PATTERN.test(meta.sql.trim())) rejectAbandonedWrite();
		return run(fallback.prepare(meta.sql).bind(...meta.params));
	}
	function wrapStatement(meta, fallback) {
		const statement = {
			bind(...params) {
				return wrapStatement({
					statement: meta.statement.bind(...params),
					sql: meta.sql,
					params
				}, fallback);
			},
			all() {
				return guardedExec(meta, fallback, (statement) => statement.all());
			},
			raw(options) {
				return guardedExec(meta, fallback, (statement) => statement.raw(options));
			},
			first(colName) {
				return guardedExec(meta, fallback, (statement) => colName === void 0 ? statement.first() : statement.first(colName));
			},
			run() {
				return guardedExec(meta, fallback, (statement) => statement.run());
			}
		};
		statementMeta.set(statement, meta);
		return statement;
	}
	function wrap(session, fallback) {
		return {
			prepare(sql) {
				return wrapStatement({
					statement: session.prepare(sql),
					sql,
					params: []
				}, fallback);
			},
			async batch(statements) {
				const metas = statements.map((statement) => statementMeta.get(statement) ?? {
					statement,
					sql: "",
					params: []
				});
				function fallbackBatch() {
					if (!metas.every((meta) => SELECT_PATTERN.test(meta.sql.trim()))) throw new Error(`D1 session batch hung for ${timeoutMs}ms and was abandoned. Refusing to re-run it on the direct binding because it contains non-SELECT statements. Retry the request — D1 sessions are now disabled for this isolate.`);
					return fallback.batch(metas.map((meta) => fallback.prepare(meta.sql).bind(...meta.params)));
				}
				const sessionStatements = metas.map((meta) => meta.statement);
				if (health === "healthy") return session.batch(sessionStatements);
				if (health === "broken") return fallbackBatch();
				const sessionCall = session.batch(sessionStatements);
				let outcome;
				try {
					outcome = await raceTimeout(sessionCall, timeoutMs);
				} catch (error) {
					markHealthy();
					throw error;
				}
				if (!outcome.timedOut) {
					markHealthy();
					return outcome.value;
				}
				markBroken();
				sessionCall.catch(() => void 0);
				return fallbackBatch();
			}
		};
	}
	return {
		isBroken: () => health === "broken",
		wrap
	};
}
/**
* Cloudflare D1 runtime adapter - RUNTIME ENTRY
*
* Creates a Kysely dialect for D1 and, when read replication is enabled,
* a per-request Kysely bound to a D1 Sessions-API session.
*
* This module imports directly from cloudflare:workers to access the D1 binding.
* Do NOT import this at config time - use { d1 } from "@emdash-cms/cloudflare" instead.
*/
var DEFAULT_BOOKMARK_COOKIE = "__em_d1_bookmark";
var COLLECTION_SLUG_PATTERN = /^[a-z][a-z0-9_]*$/;
var STALE_DELETION_GUARD_PATTERN = /not null constraint failed:\s*_emdash_media_usage_collection_deletions\.collection_id/i;
/**
* One-shot guard so the "coalesce opted in but the binding can't do sessions
* at runtime" warning fires once per worker, not on every request.
*/
var warnedCoalesceNoRuntimeSession = false;
/**
* Isolate-wide hang guard for the D1 Sessions API. In environments where
* session queries silently never settle (e.g. the
* `global_fetch_strictly_public` compatibility flag blocking the Sessions
* API's internal routing request — see
* https://github.com/emdash-cms/emdash/issues/1273), this detects the hang
* on the first session query, falls back to the direct binding for that
* request, and disables sessions for the rest of the isolate's life instead
* of letting every request hang until the Worker is killed.
*
* Lives on globalThis behind a Symbol.for key (not module scope) because
* Vite can duplicate this module across SSR chunks — every duplicate must
* resolve the SAME guard, or one copy could keep racing broken sessions
* after another has latched (same pattern as the DO bookmark sinks in
* do-sql.ts and core's request-cache.ts).
*/
var SESSION_GUARD_KEY = Symbol.for("emdash:d1-session-guard");
function getSessionGuard() {
	const g = globalThis;
	let guard = g[SESSION_GUARD_KEY];
	if (!guard) {
		guard = createD1SessionGuard();
		g[SESSION_GUARD_KEY] = guard;
	}
	return guard;
}
/**
* D1 bookmarks are opaque, minted by Cloudflare. We don't validate the shape
* (a tighter regex risks rejecting a format change and silently degrading
* read-your-writes), but we do cap length and reject control characters so a
* malicious or corrupt cookie can't smuggle anything weird into `withSession`.
*/
var MAX_BOOKMARK_LENGTH = 1024;
function hasControlChars(value) {
	for (let i = 0; i < value.length; i++) {
		const code = value.charCodeAt(i);
		if (code < 32 || code === 127) return true;
	}
	return false;
}
/**
* Create a D1 dialect from config. Used for the singleton Kysely instance
* (no session — queries go through the raw binding).
*/
function createDialect$1(config) {
	const db = getBinding(config);
	if (!db) {
		const example = JSON.stringify({ d1_databases: [{
			binding: config.binding,
			database_name: "your-database-name",
			database_id: "your-database-id"
		}] }, null, 2);
		throw new EmDashConfigurationError(`D1 binding "${config.binding}" not found in environment. Check your wrangler.jsonc configuration:\n\n${example}`, "BINDING_NOT_FOUND");
	}
	if (config.coalesce && !isSessionEnabled(config)) console.warn("[emdash] d1({ coalesce: true }) has no effect without sessions — set session: \"auto\" (or \"primary-first\") to enable query coalescing.");
	return new RawBindingD1Dialect({ database: db });
}
/**
* Coalescing D1 dialect for the runtime's cold-start read phase, where the
* core runtime batches its init reads into one `batch()` round trip. Carries
* no Sessions-API bookmark — cold-start reads need no read-your-writes
* guarantee — so plain coalescing over the raw binding suffices. Each call
* returns a fresh dialect; this must never back the long-lived singleton,
* whose coalescing buffer would be shared across requests.
*/
function createCoalescingDialect$1(config) {
	const db = getBinding(config);
	if (!db) throw new EmDashConfigurationError(`D1 binding "${config.binding}" not found in environment.`, "BINDING_NOT_FOUND");
	return new CoalescingD1Dialect({ database: db });
}
async function executeCollectionDeletionGuard(config, input) {
	assertCollectionDeletionInput(input);
	const binding = getBinding(config);
	if (!binding) throw new EmDashConfigurationError(`D1 binding "${config.binding}" not found in environment.`, "BINDING_NOT_FOUND");
	return input.action === "fence" ? executeFenceBatch(binding, input) : executeDropBatch(binding, input);
}
async function executeFenceBatch(binding, input) {
	const tableName = `ec_${input.collectionSlug}`;
	const contentPredicate = input.forceDelete ? "" : `AND NOT EXISTS (SELECT 1 FROM "${tableName}" WHERE deleted_at IS NULL LIMIT 1)`;
	const update = binding.prepare(`
			UPDATE _emdash_media_usage_index_status
			SET capture_state = 'deleting',
				updated_at = strftime('%Y-%m-%dT%H:%M:%fZ', 'now')
			WHERE adapter_id = 'content-media'
				AND scope_type = 'collection'
				AND scope_key = ?
				AND collection_id = ?
				AND capture_state = 'active'
				AND EXISTS (
					SELECT 1 FROM _emdash_collections
					WHERE id = ? AND slug = ?
				)
				AND EXISTS (
					SELECT 1 FROM _emdash_media_usage_collection_deletions
					WHERE collection_id = ?
						AND collection_slug = ?
						AND state = 'leased'
						AND phase = 'fence'
						AND lease_token = ?
						AND lease_expires_at > strftime('%Y-%m-%dT%H:%M:%fZ', 'now')
				)
				${contentPredicate}
			RETURNING collection_id
		`).bind(input.collectionSlug, input.collectionId, input.collectionId, input.collectionSlug, input.collectionId, input.collectionSlug, input.leaseToken);
	const diagnostic = binding.prepare(`
			SELECT CASE
				WHEN EXISTS (
					SELECT 1 FROM _emdash_media_usage_collection_deletions
					WHERE collection_id = ?
						AND collection_slug = ?
						AND state = 'leased'
						AND phase = 'fence'
						AND lease_token = ?
						AND lease_expires_at > strftime('%Y-%m-%dT%H:%M:%fZ', 'now')
				)
				AND EXISTS (
					SELECT 1 FROM _emdash_media_usage_index_status
					WHERE adapter_id = 'content-media'
						AND scope_type = 'collection'
						AND scope_key = ?
						AND collection_id = ?
						AND capture_state = 'active'
				)
				AND EXISTS (SELECT 1 FROM "${tableName}" WHERE deleted_at IS NULL LIMIT 1)
				THEN 'has_content'
				ELSE 'stale'
			END AS outcome
		`).bind(input.collectionId, input.collectionSlug, input.leaseToken, input.collectionSlug, input.collectionId);
	if (input.forceDelete) return (await update.all()).results.length > 0 ? { outcome: "fenced" } : { outcome: "stale" };
	const [updated, observed] = await binding.batch([update, diagnostic]);
	if (updated?.results.length) return { outcome: "fenced" };
	const diagnosticRow = observed?.results[0];
	return diagnosticRow && "outcome" in diagnosticRow && diagnosticRow.outcome === "has_content" ? { outcome: "has_content" } : { outcome: "stale" };
}
async function executeDropBatch(binding, input) {
	const contentTable = `ec_${input.collectionSlug}`;
	const ftsTable = `_emdash_fts_${input.collectionSlug}`;
	const guardId = `__emdash_guard:${input.collectionId}:${input.leaseToken}`;
	const guardSlug = `__emdash_guard_slug:${input.collectionId}:${input.leaseToken}`;
	try {
		await binding.batch([
			binding.prepare(`
					INSERT INTO _emdash_media_usage_collection_deletions (
						collection_id, collection_slug, force_delete, state, phase,
						next_attempt_at, lease_token, lease_expires_at
					)
					VALUES (
						(
							SELECT ?
							FROM _emdash_media_usage_collection_deletions
							WHERE collection_id = ?
								AND collection_slug = ?
								AND state = 'leased'
								AND phase = 'table'
								AND lease_token = ?
								AND lease_expires_at > strftime('%Y-%m-%dT%H:%M:%fZ', 'now')
						),
						?, 0, 'leased', 'table',
						strftime('%Y-%m-%dT%H:%M:%fZ', 'now'), ?,
						strftime('%Y-%m-%dT%H:%M:%fZ', 'now', '+1 minute')
					)
				`).bind(guardId, input.collectionId, input.collectionSlug, input.leaseToken, guardSlug, input.leaseToken),
			binding.prepare(`DROP TRIGGER IF EXISTS "${ftsTable}_insert"`),
			binding.prepare(`DROP TRIGGER IF EXISTS "${ftsTable}_update"`),
			binding.prepare(`DROP TRIGGER IF EXISTS "${ftsTable}_delete"`),
			binding.prepare(`DROP TABLE IF EXISTS "${ftsTable}"`),
			binding.prepare(`DROP TABLE IF EXISTS "${contentTable}"`),
			binding.prepare("DELETE FROM _emdash_media_usage_collection_deletions WHERE collection_id = ? AND collection_slug = ?").bind(guardId, guardSlug)
		]);
	} catch (error) {
		if (STALE_DELETION_GUARD_PATTERN.test(deepErrorMessage(error))) return { outcome: "stale" };
		throw error;
	}
	return { outcome: "dropped" };
}
function assertCollectionDeletionInput(input) {
	if (!input.collectionId || !input.leaseToken) throw new Error("Collection deletion guard requires a collection ID and lease token");
	if (!COLLECTION_SLUG_PATTERN.test(input.collectionSlug) || input.collectionSlug.length > 63) throw new Error("Collection deletion guard requires a valid collection slug");
}
function deepErrorMessage(error) {
	if (error instanceof Error) return error.cause ? `${error.message}: ${deepErrorMessage(error.cause)}` : error.message;
	return String(error);
}
/**
* Create a per-request session-backed Kysely, or null when D1 sessions are
* disabled or the binding is missing. Core middleware calls this once per
* request, stashes `db` in ALS for the duration of next(), then invokes
* `commit()` on the response path.
*/
function createRequestScopedDb(opts) {
	if (!isSessionEnabled(opts.config)) return null;
	const sessionGuard = getSessionGuard();
	if (sessionGuard.isBroken()) return null;
	const binding = getBinding(opts.config);
	if (!binding || typeof binding.withSession !== "function") {
		if (opts.config.coalesce && binding && !warnedCoalesceNoRuntimeSession) {
			warnedCoalesceNoRuntimeSession = true;
			console.warn("[emdash] d1({ coalesce: true }) has no effect: the D1 binding does not support sessions (withSession() is unavailable at runtime). Query coalescing requires D1 sessions.");
		}
		return null;
	}
	const cookieName = opts.config.bookmarkCookie ?? DEFAULT_BOOKMARK_COOKIE;
	let constraint = opts.config.session === "primary-first" ? "first-primary" : "first-unconstrained";
	if (opts.isWrite) constraint = "first-primary";
	else if (opts.isAuthenticated) {
		const bookmark = opts.cookies.get(cookieName)?.value;
		if (bookmark && bookmark.length > 0 && bookmark.length <= MAX_BOOKMARK_LENGTH && !hasControlChars(bookmark)) constraint = bookmark;
	}
	const session = binding.withSession(constraint);
	const sessionAsDatabase = sessionGuard.wrap(session, binding);
	return {
		db: new Kysely({
			dialect: opts.config.coalesce ? new CoalescingD1Dialect({ database: sessionAsDatabase }) : new EmDashD1Dialect({ database: sessionAsDatabase }),
			log: kyselyLogOption()
		}),
		commit() {
			if (!(opts.endedAuthenticated?.() ?? opts.isAuthenticated)) return;
			const newBookmark = session.getBookmark?.();
			if (!newBookmark) return;
			opts.cookies.set(cookieName, newBookmark, {
				path: "/",
				httpOnly: true,
				sameSite: "lax",
				secure: opts.url.protocol === "https:"
			});
		}
	};
}
function isSessionEnabled(config) {
	return !!config.session && config.session !== "disabled";
}
function getBinding(config) {
	return env[config.binding] ?? null;
}
// \0virtual:emdash/dialect
var createCoalescingDialect = createCoalescingDialect$1;
var createDialect = createDialect$1;
export { SqliteIntrospector as a, OperationNodeVisitor as c, executeCollectionDeletionGuard as i, createDialect as n, SqliteQueryCompiler as o, createRequestScopedDb as r, DefaultQueryCompiler as s, createCoalescingDialect as t };
