type MySqlDataTypes = {
	id: boolean;
	fieldBigint: boolean;
	fieldBinary: boolean;
	fieldBit: boolean;
	fieldBlob: boolean;
	fieldBool: boolean;
	fieldBoolean: boolean;
	fieldChar: boolean;
	fieldDate: boolean;
	fieldDatetime: boolean;
	fieldDec: boolean;
	fieldDecimal: boolean;
	fieldDouble: boolean;
	fieldDoubleprecision: boolean;
	fieldEnum: boolean;
	fieldFixed: boolean;
	fieldFloat: boolean;
	fieldGeometry: boolean;
	fieldGeomcollection: boolean;
	fieldGeometrycollection: boolean;
	fieldInt: boolean;
	fieldInteger: boolean;
	fieldJson: boolean;
	fieldLinestring: boolean;
	fieldLongblob: boolean;
	fieldLongtext: boolean;
	fieldMediumblob: boolean;
	fieldMediumint: boolean;
	fieldMediumtext: boolean;
	fieldMultilinestring: boolean;
	fieldMultipoint: boolean;
	fieldMultipolygon: boolean;
	fieldNationalchar: boolean;
	fieldNationalvarchar: boolean;
	fieldNchar: boolean;
	fieldNumeric: boolean;
	fieldNvarchar: boolean;
	fieldPoint: boolean;
	fieldPolygon: boolean;
	fieldReal: boolean;
	fieldSmallint: boolean;
	fieldSet: boolean;
	fieldText: boolean;
	fieldTime: boolean;
	fieldTimestamp: boolean;
	fieldTinyblob: boolean;
	fieldTinyint: boolean;
	fieldTinytext: boolean;
	fieldVarbinary: boolean;
	fieldVarchar: boolean;
	fieldYear: boolean;
}

type MySqlDataTypesMutation = {
	createMySqlDataTypes: MySqlDataTypes & {
		__args: GraphQLArgs;
	};
	deleteMySqlDataTypesById: {
		__args: GraphQLArgs;
	};
	updateMySqlDataTypes: MySqlDataTypes & {
		__args: GraphQLArgs;
	};
}

type MySqlDataTypesQuery = {
	readMySqlDataTypesById: MySqlDataTypes & {
		__args: GraphQLArgs;
	};
	readMySqlDataTypesByIdPageAfter: MySqlDataTypes & {
		__args: GraphQLArgs;
	};
	readMySqlDataTypesByIdPageFrom: MySqlDataTypes & {
		__args: GraphQLArgs;
	};
	readMySqlDataTypesByPage: MySqlDataTypes & {
		__args: GraphQLArgs;
	};
	readMySqlDataTypesCount: boolean;
}

type SubscriptionEntityDelete = {
	entity: boolean;
	rowsDeleted: boolean;
}

type EntitySubscription = {
	createdMySqlDataTypes: MySqlDataTypes;
	deletedMySqlDataTypes: SubscriptionEntityDelete;
	updatedMySqlDataTypes: MySqlDataTypes;
}

const CompleteMySqlDataTypes: MySqlDataTypes = {
	id: true,
	fieldBigint: true,
	fieldBinary: true,
	fieldBit: true,
	fieldBlob: true,
	fieldBool: true,
	fieldBoolean: true,
	fieldChar: true,
	fieldDate: true,
	fieldDatetime: true,
	fieldDec: true,
	fieldDecimal: true,
	fieldDouble: true,
	fieldDoubleprecision: true,
	fieldEnum: true,
	fieldFixed: true,
	fieldFloat: true,
	fieldGeometry: true,
	fieldGeomcollection: true,
	fieldGeometrycollection: true,
	fieldInt: true,
	fieldInteger: true,
	fieldJson: true,
	fieldLinestring: true,
	fieldLongblob: true,
	fieldLongtext: true,
	fieldMediumblob: true,
	fieldMediumint: true,
	fieldMediumtext: true,
	fieldMultilinestring: true,
	fieldMultipoint: true,
	fieldMultipolygon: true,
	fieldNationalchar: true,
	fieldNationalvarchar: true,
	fieldNchar: true,
	fieldNumeric: true,
	fieldNvarchar: true,
	fieldPoint: true,
	fieldPolygon: true,
	fieldReal: true,
	fieldSmallint: true,
	fieldSet: true,
	fieldText: true,
	fieldTime: true,
	fieldTimestamp: true,
	fieldTinyblob: true,
	fieldTinyint: true,
	fieldTinytext: true,
	fieldVarbinary: true,
	fieldVarchar: true,
	fieldYear: true,
}

const CompleteMySqlDataTypesMutation: MySqlDataTypesMutation = {
	createMySqlDataTypes: {
		__args: {
			args: [{ name: "mySqlDataTypes", value: "$mySqlDataTypes" }],
			selected: true
		},
		...CompleteMySqlDataTypes
	},
	deleteMySqlDataTypesById: {
		__args: {
			args: [{ name: "id", value: "$id" }],
			selected: true
		},
	},
	updateMySqlDataTypes: {
		__args: {
			args: [{ name: "mySqlDataTypes", value: "$mySqlDataTypes" }],
			selected: true
		},
		...CompleteMySqlDataTypes
	},
}

const CompleteMySqlDataTypesQuery: MySqlDataTypesQuery = {
	readMySqlDataTypesById: {
		__args: {
			args: [{ name: "id", value: "$id" }],
			selected: true
		},
		...CompleteMySqlDataTypes
	},
	readMySqlDataTypesByIdPageAfter: {
		__args: {
			args: [{ name: "id", value: "$id" }, { name: "limit", value: "$limit" }],
			selected: true
		},
		...CompleteMySqlDataTypes
	},
	readMySqlDataTypesByIdPageFrom: {
		__args: {
			args: [{ name: "id", value: "$id" }, { name: "limit", value: "$limit" }],
			selected: true
		},
		...CompleteMySqlDataTypes
	},
	readMySqlDataTypesByPage: {
		__args: {
			args: [{ name: "start", value: "$start" }, { name: "limit", value: "$limit" }, { name: "order", value: "$order" }],
			selected: true
		},
		...CompleteMySqlDataTypes
	},
	readMySqlDataTypesCount: true,
}

const CompleteSubscriptionEntityDelete: SubscriptionEntityDelete = {
	entity: true,
	rowsDeleted: true,
}

const CompleteEntitySubscription: EntitySubscription = {
	createdMySqlDataTypes: { ...CompleteMySqlDataTypes },
	deletedMySqlDataTypes: { ...CompleteSubscriptionEntityDelete },
	updatedMySqlDataTypes: { ...CompleteMySqlDataTypes },
}

const EmptyMySqlDataTypes: MySqlDataTypes = {
	id: false,
	fieldBigint: false,
	fieldBinary: false,
	fieldBit: false,
	fieldBlob: false,
	fieldBool: false,
	fieldBoolean: false,
	fieldChar: false,
	fieldDate: false,
	fieldDatetime: false,
	fieldDec: false,
	fieldDecimal: false,
	fieldDouble: false,
	fieldDoubleprecision: false,
	fieldEnum: false,
	fieldFixed: false,
	fieldFloat: false,
	fieldGeometry: false,
	fieldGeomcollection: false,
	fieldGeometrycollection: false,
	fieldInt: false,
	fieldInteger: false,
	fieldJson: false,
	fieldLinestring: false,
	fieldLongblob: false,
	fieldLongtext: false,
	fieldMediumblob: false,
	fieldMediumint: false,
	fieldMediumtext: false,
	fieldMultilinestring: false,
	fieldMultipoint: false,
	fieldMultipolygon: false,
	fieldNationalchar: false,
	fieldNationalvarchar: false,
	fieldNchar: false,
	fieldNumeric: false,
	fieldNvarchar: false,
	fieldPoint: false,
	fieldPolygon: false,
	fieldReal: false,
	fieldSmallint: false,
	fieldSet: false,
	fieldText: false,
	fieldTime: false,
	fieldTimestamp: false,
	fieldTinyblob: false,
	fieldTinyint: false,
	fieldTinytext: false,
	fieldVarbinary: false,
	fieldVarchar: false,
	fieldYear: false,
}

const EmptyMySqlDataTypesMutation: MySqlDataTypesMutation = {
	createMySqlDataTypes: {
		__args: {
			args: [{ name: "mySqlDataTypes", value: "$mySqlDataTypes" }],
			selected: false
		},
		...EmptyMySqlDataTypes
	},
	deleteMySqlDataTypesById: {
		__args: {
			args: [{ name: "id", value: "$id" }],
			selected: false
		},
	},
	updateMySqlDataTypes: {
		__args: {
			args: [{ name: "mySqlDataTypes", value: "$mySqlDataTypes" }],
			selected: false
		},
		...EmptyMySqlDataTypes
	},
}

const EmptyMySqlDataTypesQuery: MySqlDataTypesQuery = {
	readMySqlDataTypesById: {
		__args: {
			args: [{ name: "id", value: "$id" }],
			selected: false
		},
		...EmptyMySqlDataTypes
	},
	readMySqlDataTypesByIdPageAfter: {
		__args: {
			args: [{ name: "id", value: "$id" }, { name: "limit", value: "$limit" }],
			selected: false
		},
		...EmptyMySqlDataTypes
	},
	readMySqlDataTypesByIdPageFrom: {
		__args: {
			args: [{ name: "id", value: "$id" }, { name: "limit", value: "$limit" }],
			selected: false
		},
		...EmptyMySqlDataTypes
	},
	readMySqlDataTypesByPage: {
		__args: {
			args: [{ name: "start", value: "$start" }, { name: "limit", value: "$limit" }, { name: "order", value: "$order" }],
			selected: false
		},
		...EmptyMySqlDataTypes
	},
	readMySqlDataTypesCount: false,
}

const EmptySubscriptionEntityDelete: SubscriptionEntityDelete = {
	entity: false,
	rowsDeleted: false,
}

const EmptyEntitySubscription: EntitySubscription = {
	createdMySqlDataTypes: { ...EmptyMySqlDataTypes },
	deletedMySqlDataTypes: { ...EmptySubscriptionEntityDelete },
	updatedMySqlDataTypes: { ...EmptyMySqlDataTypes },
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
	mySqlDataTypes: MySqlDataTypesQuery;
}

export const CompleteQuery: QueryClient = {
	mySqlDataTypes: { ...CompleteMySqlDataTypesQuery },
}

export const EmptyQuery: QueryClient = {
	mySqlDataTypes: { ...EmptyMySqlDataTypesQuery },
}

export type MutationClient = {
	__operation?: GraphQLOperation;
	mySqlDataTypes: MySqlDataTypesMutation;
}

export const CompleteMutation: MutationClient = {
	mySqlDataTypes: { ...CompleteMySqlDataTypesMutation },
}

export const EmptyMutation: MutationClient = {
	mySqlDataTypes: { ...EmptyMySqlDataTypesMutation },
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

