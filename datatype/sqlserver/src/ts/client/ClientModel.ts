type SqlServerDataTypes = {
	id: boolean;
	fieldBigint: boolean;
	fieldBinary: boolean;
	fieldBit: boolean;
	fieldChar: boolean;
	fieldDate: boolean;
	fieldDatetime: boolean;
	fieldDatetime2: boolean;
	fieldDatetimeoffset: boolean;
	fieldDec: boolean;
	fieldDecimal: boolean;
	fieldGeography: boolean;
	fieldGeometry: boolean;
	fieldHierarchyid: boolean;
	fieldImage: boolean;
	fieldInt: boolean;
	fieldMoney: boolean;
	fieldNchar: boolean;
	fieldNumeric: boolean;
	fieldNtext: boolean;
	fieldNvarchar: boolean;
	fieldRowversion: boolean;
	fieldSmalldatetime: boolean;
	fieldSmallint: boolean;
	fieldSmallmoney: boolean;
	fieldSqlVariant: boolean;
	fieldText: boolean;
	fieldTime: boolean;
	fieldTinyint: boolean;
	fieldUniqueidentifier: boolean;
	fieldVarbinary: boolean;
	fieldVarchar: boolean;
	fieldXml: boolean;
	fieldFloat: boolean;
	fieldReal: boolean;
}

type SqlServerDataTypesMutation = {
	createSqlServerDataTypes: SqlServerDataTypes & {
		__args: GraphQLArgs;
	};
	deleteSqlServerDataTypesById: {
		__args: GraphQLArgs;
	};
	updateSqlServerDataTypes: SqlServerDataTypes & {
		__args: GraphQLArgs;
	};
}

type SqlServerDataTypesQuery = {
	readSqlServerDataTypesById: SqlServerDataTypes & {
		__args: GraphQLArgs;
	};
	readSqlServerDataTypesByIdPageAfter: SqlServerDataTypes & {
		__args: GraphQLArgs;
	};
	readSqlServerDataTypesByIdPageFrom: SqlServerDataTypes & {
		__args: GraphQLArgs;
	};
	readSqlServerDataTypesByPage: SqlServerDataTypes & {
		__args: GraphQLArgs;
	};
	readSqlServerDataTypesCount: boolean;
}

type SubscriptionEntityDelete = {
	entity: boolean;
	rowsDeleted: boolean;
}

type EntitySubscription = {
	createdSqlServerDataTypes: SqlServerDataTypes;
	deletedSqlServerDataTypes: SubscriptionEntityDelete;
	updatedSqlServerDataTypes: SqlServerDataTypes;
}

const CompleteSqlServerDataTypes: SqlServerDataTypes = {
	id: true,
	fieldBigint: true,
	fieldBinary: true,
	fieldBit: true,
	fieldChar: true,
	fieldDate: true,
	fieldDatetime: true,
	fieldDatetime2: true,
	fieldDatetimeoffset: true,
	fieldDec: true,
	fieldDecimal: true,
	fieldGeography: true,
	fieldGeometry: true,
	fieldHierarchyid: true,
	fieldImage: true,
	fieldInt: true,
	fieldMoney: true,
	fieldNchar: true,
	fieldNumeric: true,
	fieldNtext: true,
	fieldNvarchar: true,
	fieldRowversion: true,
	fieldSmalldatetime: true,
	fieldSmallint: true,
	fieldSmallmoney: true,
	fieldSqlVariant: true,
	fieldText: true,
	fieldTime: true,
	fieldTinyint: true,
	fieldUniqueidentifier: true,
	fieldVarbinary: true,
	fieldVarchar: true,
	fieldXml: true,
	fieldFloat: true,
	fieldReal: true,
}

const CompleteSqlServerDataTypesMutation: SqlServerDataTypesMutation = {
	createSqlServerDataTypes: {
		__args: {
			args: [{ name: "sqlServerDataTypes", value: "$sqlServerDataTypes" }],
			selected: true
		},
		...CompleteSqlServerDataTypes
	},
	deleteSqlServerDataTypesById: {
		__args: {
			args: [{ name: "id", value: "$id" }],
			selected: true
		},
	},
	updateSqlServerDataTypes: {
		__args: {
			args: [{ name: "sqlServerDataTypes", value: "$sqlServerDataTypes" }],
			selected: true
		},
		...CompleteSqlServerDataTypes
	},
}

const CompleteSqlServerDataTypesQuery: SqlServerDataTypesQuery = {
	readSqlServerDataTypesById: {
		__args: {
			args: [{ name: "id", value: "$id" }],
			selected: true
		},
		...CompleteSqlServerDataTypes
	},
	readSqlServerDataTypesByIdPageAfter: {
		__args: {
			args: [{ name: "id", value: "$id" }, { name: "limit", value: "$limit" }],
			selected: true
		},
		...CompleteSqlServerDataTypes
	},
	readSqlServerDataTypesByIdPageFrom: {
		__args: {
			args: [{ name: "id", value: "$id" }, { name: "limit", value: "$limit" }],
			selected: true
		},
		...CompleteSqlServerDataTypes
	},
	readSqlServerDataTypesByPage: {
		__args: {
			args: [{ name: "start", value: "$start" }, { name: "limit", value: "$limit" }, { name: "order", value: "$order" }],
			selected: true
		},
		...CompleteSqlServerDataTypes
	},
	readSqlServerDataTypesCount: true,
}

const CompleteSubscriptionEntityDelete: SubscriptionEntityDelete = {
	entity: true,
	rowsDeleted: true,
}

const CompleteEntitySubscription: EntitySubscription = {
	createdSqlServerDataTypes: { ...CompleteSqlServerDataTypes },
	deletedSqlServerDataTypes: { ...CompleteSubscriptionEntityDelete },
	updatedSqlServerDataTypes: { ...CompleteSqlServerDataTypes },
}

const EmptySqlServerDataTypes: SqlServerDataTypes = {
	id: false,
	fieldBigint: false,
	fieldBinary: false,
	fieldBit: false,
	fieldChar: false,
	fieldDate: false,
	fieldDatetime: false,
	fieldDatetime2: false,
	fieldDatetimeoffset: false,
	fieldDec: false,
	fieldDecimal: false,
	fieldGeography: false,
	fieldGeometry: false,
	fieldHierarchyid: false,
	fieldImage: false,
	fieldInt: false,
	fieldMoney: false,
	fieldNchar: false,
	fieldNumeric: false,
	fieldNtext: false,
	fieldNvarchar: false,
	fieldRowversion: false,
	fieldSmalldatetime: false,
	fieldSmallint: false,
	fieldSmallmoney: false,
	fieldSqlVariant: false,
	fieldText: false,
	fieldTime: false,
	fieldTinyint: false,
	fieldUniqueidentifier: false,
	fieldVarbinary: false,
	fieldVarchar: false,
	fieldXml: false,
	fieldFloat: false,
	fieldReal: false,
}

const EmptySqlServerDataTypesMutation: SqlServerDataTypesMutation = {
	createSqlServerDataTypes: {
		__args: {
			args: [{ name: "sqlServerDataTypes", value: "$sqlServerDataTypes" }],
			selected: false
		},
		...EmptySqlServerDataTypes
	},
	deleteSqlServerDataTypesById: {
		__args: {
			args: [{ name: "id", value: "$id" }],
			selected: false
		},
	},
	updateSqlServerDataTypes: {
		__args: {
			args: [{ name: "sqlServerDataTypes", value: "$sqlServerDataTypes" }],
			selected: false
		},
		...EmptySqlServerDataTypes
	},
}

const EmptySqlServerDataTypesQuery: SqlServerDataTypesQuery = {
	readSqlServerDataTypesById: {
		__args: {
			args: [{ name: "id", value: "$id" }],
			selected: false
		},
		...EmptySqlServerDataTypes
	},
	readSqlServerDataTypesByIdPageAfter: {
		__args: {
			args: [{ name: "id", value: "$id" }, { name: "limit", value: "$limit" }],
			selected: false
		},
		...EmptySqlServerDataTypes
	},
	readSqlServerDataTypesByIdPageFrom: {
		__args: {
			args: [{ name: "id", value: "$id" }, { name: "limit", value: "$limit" }],
			selected: false
		},
		...EmptySqlServerDataTypes
	},
	readSqlServerDataTypesByPage: {
		__args: {
			args: [{ name: "start", value: "$start" }, { name: "limit", value: "$limit" }, { name: "order", value: "$order" }],
			selected: false
		},
		...EmptySqlServerDataTypes
	},
	readSqlServerDataTypesCount: false,
}

const EmptySubscriptionEntityDelete: SubscriptionEntityDelete = {
	entity: false,
	rowsDeleted: false,
}

const EmptyEntitySubscription: EntitySubscription = {
	createdSqlServerDataTypes: { ...EmptySqlServerDataTypes },
	deletedSqlServerDataTypes: { ...EmptySubscriptionEntityDelete },
	updatedSqlServerDataTypes: { ...EmptySqlServerDataTypes },
}

export type GraphQLOperationArg = {
	argName: string;
	typeName: string;
}

export type GraphQLOperation = {
	name: string;
	arguments: GraphQLOperationArg[];
}

export type GraphQLArg = {
	name: string;
	value: string;
}

export type GraphQLArgs = {
	args: GraphQLArg[];
	selected: boolean;
}

export const GRAPHQL_ARGS = "__args";

export const GRAPHQL_OPERATION_NAME = "__operation";

export const GRAPHQL_UNION = "__on";

export type QueryClient = {
	__operation?: GraphQLOperation;
	sqlServerDataTypes: SqlServerDataTypesQuery;
}

export const CompleteQuery: QueryClient = {
	sqlServerDataTypes: { ...CompleteSqlServerDataTypesQuery },
}

export const EmptyQuery: QueryClient = {
	sqlServerDataTypes: { ...EmptySqlServerDataTypesQuery },
}

export type MutationClient = {
	__operation?: GraphQLOperation;
	sqlServerDataTypes: SqlServerDataTypesMutation;
}

export const CompleteMutation: MutationClient = {
	sqlServerDataTypes: { ...CompleteSqlServerDataTypesMutation },
}

export const EmptyMutation: MutationClient = {
	sqlServerDataTypes: { ...EmptySqlServerDataTypesMutation },
}

export type SubscriptionClient = {
	__operation?: GraphQLOperation;
	entitySubscription: EntitySubscription;
}

export const CompleteSubscription: SubscriptionClient = {
	entitySubscription: { ...CompleteEntitySubscription },
}

export const EmptySubscription: SubscriptionClient = {
	entitySubscription: { ...EmptyEntitySubscription },
}

