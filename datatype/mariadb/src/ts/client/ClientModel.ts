type MariaDbDataTypes = {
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
	fieldGeomcollection: boolean;
	fieldGeometry: boolean;
	fieldGeometrycollection: boolean;
	fieldInet4: boolean;
	fieldInet6: boolean;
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
	fieldSet: boolean;
	fieldSmallint: boolean;
	fieldText: boolean;
	fieldTime: boolean;
	fieldTimestamp: boolean;
	fieldTinyblob: boolean;
	fieldTinyint: boolean;
	fieldTinytext: boolean;
	fieldVarbinary: boolean;
	fieldVarchar: boolean;
	fieldYear: boolean;
	fieldUuid: boolean;
}

type MariaDbDataTypesMutation = {
	createMariaDbDataTypes: MariaDbDataTypes & {
		__args: GraphQLArgs;
	};
	deleteMariaDbDataTypesById: {
		__args: GraphQLArgs;
	};
	updateMariaDbDataTypes: MariaDbDataTypes & {
		__args: GraphQLArgs;
	};
}

type MariaDbDataTypesQuery = {
	readMariaDbDataTypesById: MariaDbDataTypes & {
		__args: GraphQLArgs;
	};
	readMariaDbDataTypesByIdPageAfter: MariaDbDataTypes & {
		__args: GraphQLArgs;
	};
	readMariaDbDataTypesByIdPageFrom: MariaDbDataTypes & {
		__args: GraphQLArgs;
	};
	readMariaDbDataTypesByPage: MariaDbDataTypes & {
		__args: GraphQLArgs;
	};
	readMariaDbDataTypesCount: boolean;
}

type SubscriptionEntityDelete = {
	entity: boolean;
	rowsDeleted: boolean;
}

type EntitySubscription = {
	createdMariaDbDataTypes: MariaDbDataTypes;
	deletedMariaDbDataTypes: SubscriptionEntityDelete;
	updatedMariaDbDataTypes: MariaDbDataTypes;
}

const CompleteMariaDbDataTypes: MariaDbDataTypes = {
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
	fieldGeomcollection: true,
	fieldGeometry: true,
	fieldGeometrycollection: true,
	fieldInet4: true,
	fieldInet6: true,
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
	fieldSet: true,
	fieldSmallint: true,
	fieldText: true,
	fieldTime: true,
	fieldTimestamp: true,
	fieldTinyblob: true,
	fieldTinyint: true,
	fieldTinytext: true,
	fieldVarbinary: true,
	fieldVarchar: true,
	fieldYear: true,
	fieldUuid: true,
}

const CompleteMariaDbDataTypesMutation: MariaDbDataTypesMutation = {
	createMariaDbDataTypes: {
		__args: {
			args: [{ name: "mariaDbDataTypes", value: "$mariaDbDataTypes" }],
			selected: true
		},
		...CompleteMariaDbDataTypes
	},
	deleteMariaDbDataTypesById: {
		__args: {
			args: [{ name: "id", value: "$id" }],
			selected: true
		},
	},
	updateMariaDbDataTypes: {
		__args: {
			args: [{ name: "mariaDbDataTypes", value: "$mariaDbDataTypes" }],
			selected: true
		},
		...CompleteMariaDbDataTypes
	},
}

const CompleteMariaDbDataTypesQuery: MariaDbDataTypesQuery = {
	readMariaDbDataTypesById: {
		__args: {
			args: [{ name: "id", value: "$id" }],
			selected: true
		},
		...CompleteMariaDbDataTypes
	},
	readMariaDbDataTypesByIdPageAfter: {
		__args: {
			args: [{ name: "id", value: "$id" }, { name: "limit", value: "$limit" }],
			selected: true
		},
		...CompleteMariaDbDataTypes
	},
	readMariaDbDataTypesByIdPageFrom: {
		__args: {
			args: [{ name: "id", value: "$id" }, { name: "limit", value: "$limit" }],
			selected: true
		},
		...CompleteMariaDbDataTypes
	},
	readMariaDbDataTypesByPage: {
		__args: {
			args: [{ name: "start", value: "$start" }, { name: "limit", value: "$limit" }, { name: "order", value: "$order" }],
			selected: true
		},
		...CompleteMariaDbDataTypes
	},
	readMariaDbDataTypesCount: true,
}

const CompleteSubscriptionEntityDelete: SubscriptionEntityDelete = {
	entity: true,
	rowsDeleted: true,
}

const CompleteEntitySubscription: EntitySubscription = {
	createdMariaDbDataTypes: { ...CompleteMariaDbDataTypes },
	deletedMariaDbDataTypes: { ...CompleteSubscriptionEntityDelete },
	updatedMariaDbDataTypes: { ...CompleteMariaDbDataTypes },
}

const EmptyMariaDbDataTypes: MariaDbDataTypes = {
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
	fieldGeomcollection: false,
	fieldGeometry: false,
	fieldGeometrycollection: false,
	fieldInet4: false,
	fieldInet6: false,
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
	fieldSet: false,
	fieldSmallint: false,
	fieldText: false,
	fieldTime: false,
	fieldTimestamp: false,
	fieldTinyblob: false,
	fieldTinyint: false,
	fieldTinytext: false,
	fieldVarbinary: false,
	fieldVarchar: false,
	fieldYear: false,
	fieldUuid: false,
}

const EmptyMariaDbDataTypesMutation: MariaDbDataTypesMutation = {
	createMariaDbDataTypes: {
		__args: {
			args: [{ name: "mariaDbDataTypes", value: "$mariaDbDataTypes" }],
			selected: false
		},
		...EmptyMariaDbDataTypes
	},
	deleteMariaDbDataTypesById: {
		__args: {
			args: [{ name: "id", value: "$id" }],
			selected: false
		},
	},
	updateMariaDbDataTypes: {
		__args: {
			args: [{ name: "mariaDbDataTypes", value: "$mariaDbDataTypes" }],
			selected: false
		},
		...EmptyMariaDbDataTypes
	},
}

const EmptyMariaDbDataTypesQuery: MariaDbDataTypesQuery = {
	readMariaDbDataTypesById: {
		__args: {
			args: [{ name: "id", value: "$id" }],
			selected: false
		},
		...EmptyMariaDbDataTypes
	},
	readMariaDbDataTypesByIdPageAfter: {
		__args: {
			args: [{ name: "id", value: "$id" }, { name: "limit", value: "$limit" }],
			selected: false
		},
		...EmptyMariaDbDataTypes
	},
	readMariaDbDataTypesByIdPageFrom: {
		__args: {
			args: [{ name: "id", value: "$id" }, { name: "limit", value: "$limit" }],
			selected: false
		},
		...EmptyMariaDbDataTypes
	},
	readMariaDbDataTypesByPage: {
		__args: {
			args: [{ name: "start", value: "$start" }, { name: "limit", value: "$limit" }, { name: "order", value: "$order" }],
			selected: false
		},
		...EmptyMariaDbDataTypes
	},
	readMariaDbDataTypesCount: false,
}

const EmptySubscriptionEntityDelete: SubscriptionEntityDelete = {
	entity: false,
	rowsDeleted: false,
}

const EmptyEntitySubscription: EntitySubscription = {
	createdMariaDbDataTypes: { ...EmptyMariaDbDataTypes },
	deletedMariaDbDataTypes: { ...EmptySubscriptionEntityDelete },
	updatedMariaDbDataTypes: { ...EmptyMariaDbDataTypes },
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
	mariaDbDataTypes: MariaDbDataTypesQuery;
}

export const CompleteQuery: QueryClient = {
	mariaDbDataTypes: { ...CompleteMariaDbDataTypesQuery },
}

export const EmptyQuery: QueryClient = {
	mariaDbDataTypes: { ...EmptyMariaDbDataTypesQuery },
}

export type MutationClient = {
	__operation?: GraphQLOperation;
	mariaDbDataTypes: MariaDbDataTypesMutation;
}

export const CompleteMutation: MutationClient = {
	mariaDbDataTypes: { ...CompleteMariaDbDataTypesMutation },
}

export const EmptyMutation: MutationClient = {
	mariaDbDataTypes: { ...EmptyMariaDbDataTypesMutation },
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

