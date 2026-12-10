type PostgresDataTypes = {
	id: boolean;
	fieldBigint: boolean;
	fieldBit: boolean;
	fieldBitvarying: boolean;
	fieldBool: boolean;
	fieldBoolArray: boolean;
	fieldBoolean: boolean;
	fieldBooleanArray: boolean;
	fieldBox: boolean;
	fieldBytea: boolean;
	fieldChar: boolean;
	fieldCharacter: boolean;
	fieldCharactervarying: boolean;
	fieldCidr: boolean;
	fieldCircle: boolean;
	fieldDate: boolean;
	fieldDecimal: boolean;
	fieldDoubleprecision: boolean;
	fieldDoubleprecisionArray: boolean;
	fieldFloat: boolean;
	fieldFloatArray: boolean;
	fieldFloat4: boolean;
	fieldFloat4Array: boolean;
	fieldFloat8: boolean;
	fieldFloat8Array: boolean;
	fieldInet: boolean;
	fieldInt: boolean;
	fieldIntArray: boolean;
	fieldInt2: boolean;
	fieldInt2Array: boolean;
	fieldInt4: boolean;
	fieldInt4Array: boolean;
	fieldInt8: boolean;
	fieldInteger: boolean;
	fieldIntegerArray: boolean;
	fieldInterval: boolean;
	fieldJson: boolean;
	fieldJsonb: boolean;
	fieldLine: boolean;
	fieldLseg: boolean;
	fieldMacaddr: boolean;
	fieldMacaddr8: boolean;
	fieldMoney: boolean;
	fieldNumeric: boolean;
	fieldPath: boolean;
	fieldPoint: boolean;
	fieldPolygon: boolean;
	fieldReal: boolean;
	fieldRealArray: boolean;
	fieldSmallint: boolean;
	fieldSmallintArray: boolean;
	fieldText: boolean;
	fieldTextArray: boolean;
	fieldTime: boolean;
	fieldTimewithtimezone: boolean;
	fieldTimewithouttimezone: boolean;
	fieldTimetz: boolean;
	fieldTimestamp: boolean;
	fieldTimestamptz: boolean;
	fieldTimestampwithouttimezone: boolean;
	fieldTimestampwithtimezone: boolean;
	fieldUuid: boolean;
	fieldVarbit: boolean;
	fieldVarchar: boolean;
	fieldXml: boolean;
	fieldTypedEnum: boolean;
}

type PostgresDataTypesMutation = {
	createPostgresDataTypes: PostgresDataTypes & {
		__args: GraphQLArgs;
	};
	deletePostgresDataTypesById: {
		__args: GraphQLArgs;
	};
	updatePostgresDataTypes: PostgresDataTypes & {
		__args: GraphQLArgs;
	};
}

type PostgresDataTypesQuery = {
	readPostgresDataTypesById: PostgresDataTypes & {
		__args: GraphQLArgs;
	};
	readPostgresDataTypesByIdPageAfter: PostgresDataTypes & {
		__args: GraphQLArgs;
	};
	readPostgresDataTypesByIdPageFrom: PostgresDataTypes & {
		__args: GraphQLArgs;
	};
	readPostgresDataTypesByPage: PostgresDataTypes & {
		__args: GraphQLArgs;
	};
	readPostgresDataTypesCount: boolean;
}

type SubscriptionEntityDelete = {
	entity: boolean;
	rowsDeleted: boolean;
}

type EntitySubscription = {
	createdPostgresDataTypes: PostgresDataTypes;
	deletedPostgresDataTypes: SubscriptionEntityDelete;
	updatedPostgresDataTypes: PostgresDataTypes;
}

const CompletePostgresDataTypes: PostgresDataTypes = {
	id: true,
	fieldBigint: true,
	fieldBit: true,
	fieldBitvarying: true,
	fieldBool: true,
	fieldBoolArray: true,
	fieldBoolean: true,
	fieldBooleanArray: true,
	fieldBox: true,
	fieldBytea: true,
	fieldChar: true,
	fieldCharacter: true,
	fieldCharactervarying: true,
	fieldCidr: true,
	fieldCircle: true,
	fieldDate: true,
	fieldDecimal: true,
	fieldDoubleprecision: true,
	fieldDoubleprecisionArray: true,
	fieldFloat: true,
	fieldFloatArray: true,
	fieldFloat4: true,
	fieldFloat4Array: true,
	fieldFloat8: true,
	fieldFloat8Array: true,
	fieldInet: true,
	fieldInt: true,
	fieldIntArray: true,
	fieldInt2: true,
	fieldInt2Array: true,
	fieldInt4: true,
	fieldInt4Array: true,
	fieldInt8: true,
	fieldInteger: true,
	fieldIntegerArray: true,
	fieldInterval: true,
	fieldJson: true,
	fieldJsonb: true,
	fieldLine: true,
	fieldLseg: true,
	fieldMacaddr: true,
	fieldMacaddr8: true,
	fieldMoney: true,
	fieldNumeric: true,
	fieldPath: true,
	fieldPoint: true,
	fieldPolygon: true,
	fieldReal: true,
	fieldRealArray: true,
	fieldSmallint: true,
	fieldSmallintArray: true,
	fieldText: true,
	fieldTextArray: true,
	fieldTime: true,
	fieldTimewithtimezone: true,
	fieldTimewithouttimezone: true,
	fieldTimetz: true,
	fieldTimestamp: true,
	fieldTimestamptz: true,
	fieldTimestampwithouttimezone: true,
	fieldTimestampwithtimezone: true,
	fieldUuid: true,
	fieldVarbit: true,
	fieldVarchar: true,
	fieldXml: true,
	fieldTypedEnum: true,
}

const CompletePostgresDataTypesMutation: PostgresDataTypesMutation = {
	createPostgresDataTypes: {
		__args: {
			args: [{ name: "postgresDataTypes", value: "$postgresDataTypes" }],
			selected: true
		},
		...CompletePostgresDataTypes
	},
	deletePostgresDataTypesById: {
		__args: {
			args: [{ name: "id", value: "$id" }],
			selected: true
		},
	},
	updatePostgresDataTypes: {
		__args: {
			args: [{ name: "postgresDataTypes", value: "$postgresDataTypes" }],
			selected: true
		},
		...CompletePostgresDataTypes
	},
}

const CompletePostgresDataTypesQuery: PostgresDataTypesQuery = {
	readPostgresDataTypesById: {
		__args: {
			args: [{ name: "id", value: "$id" }],
			selected: true
		},
		...CompletePostgresDataTypes
	},
	readPostgresDataTypesByIdPageAfter: {
		__args: {
			args: [{ name: "id", value: "$id" }, { name: "limit", value: "$limit" }],
			selected: true
		},
		...CompletePostgresDataTypes
	},
	readPostgresDataTypesByIdPageFrom: {
		__args: {
			args: [{ name: "id", value: "$id" }, { name: "limit", value: "$limit" }],
			selected: true
		},
		...CompletePostgresDataTypes
	},
	readPostgresDataTypesByPage: {
		__args: {
			args: [{ name: "start", value: "$start" }, { name: "limit", value: "$limit" }, { name: "order", value: "$order" }],
			selected: true
		},
		...CompletePostgresDataTypes
	},
	readPostgresDataTypesCount: true,
}

const CompleteSubscriptionEntityDelete: SubscriptionEntityDelete = {
	entity: true,
	rowsDeleted: true,
}

const CompleteEntitySubscription: EntitySubscription = {
	createdPostgresDataTypes: { ...CompletePostgresDataTypes },
	deletedPostgresDataTypes: { ...CompleteSubscriptionEntityDelete },
	updatedPostgresDataTypes: { ...CompletePostgresDataTypes },
}

const EmptyPostgresDataTypes: PostgresDataTypes = {
	id: false,
	fieldBigint: false,
	fieldBit: false,
	fieldBitvarying: false,
	fieldBool: false,
	fieldBoolArray: false,
	fieldBoolean: false,
	fieldBooleanArray: false,
	fieldBox: false,
	fieldBytea: false,
	fieldChar: false,
	fieldCharacter: false,
	fieldCharactervarying: false,
	fieldCidr: false,
	fieldCircle: false,
	fieldDate: false,
	fieldDecimal: false,
	fieldDoubleprecision: false,
	fieldDoubleprecisionArray: false,
	fieldFloat: false,
	fieldFloatArray: false,
	fieldFloat4: false,
	fieldFloat4Array: false,
	fieldFloat8: false,
	fieldFloat8Array: false,
	fieldInet: false,
	fieldInt: false,
	fieldIntArray: false,
	fieldInt2: false,
	fieldInt2Array: false,
	fieldInt4: false,
	fieldInt4Array: false,
	fieldInt8: false,
	fieldInteger: false,
	fieldIntegerArray: false,
	fieldInterval: false,
	fieldJson: false,
	fieldJsonb: false,
	fieldLine: false,
	fieldLseg: false,
	fieldMacaddr: false,
	fieldMacaddr8: false,
	fieldMoney: false,
	fieldNumeric: false,
	fieldPath: false,
	fieldPoint: false,
	fieldPolygon: false,
	fieldReal: false,
	fieldRealArray: false,
	fieldSmallint: false,
	fieldSmallintArray: false,
	fieldText: false,
	fieldTextArray: false,
	fieldTime: false,
	fieldTimewithtimezone: false,
	fieldTimewithouttimezone: false,
	fieldTimetz: false,
	fieldTimestamp: false,
	fieldTimestamptz: false,
	fieldTimestampwithouttimezone: false,
	fieldTimestampwithtimezone: false,
	fieldUuid: false,
	fieldVarbit: false,
	fieldVarchar: false,
	fieldXml: false,
	fieldTypedEnum: false,
}

const EmptyPostgresDataTypesMutation: PostgresDataTypesMutation = {
	createPostgresDataTypes: {
		__args: {
			args: [{ name: "postgresDataTypes", value: "$postgresDataTypes" }],
			selected: false
		},
		...EmptyPostgresDataTypes
	},
	deletePostgresDataTypesById: {
		__args: {
			args: [{ name: "id", value: "$id" }],
			selected: false
		},
	},
	updatePostgresDataTypes: {
		__args: {
			args: [{ name: "postgresDataTypes", value: "$postgresDataTypes" }],
			selected: false
		},
		...EmptyPostgresDataTypes
	},
}

const EmptyPostgresDataTypesQuery: PostgresDataTypesQuery = {
	readPostgresDataTypesById: {
		__args: {
			args: [{ name: "id", value: "$id" }],
			selected: false
		},
		...EmptyPostgresDataTypes
	},
	readPostgresDataTypesByIdPageAfter: {
		__args: {
			args: [{ name: "id", value: "$id" }, { name: "limit", value: "$limit" }],
			selected: false
		},
		...EmptyPostgresDataTypes
	},
	readPostgresDataTypesByIdPageFrom: {
		__args: {
			args: [{ name: "id", value: "$id" }, { name: "limit", value: "$limit" }],
			selected: false
		},
		...EmptyPostgresDataTypes
	},
	readPostgresDataTypesByPage: {
		__args: {
			args: [{ name: "start", value: "$start" }, { name: "limit", value: "$limit" }, { name: "order", value: "$order" }],
			selected: false
		},
		...EmptyPostgresDataTypes
	},
	readPostgresDataTypesCount: false,
}

const EmptySubscriptionEntityDelete: SubscriptionEntityDelete = {
	entity: false,
	rowsDeleted: false,
}

const EmptyEntitySubscription: EntitySubscription = {
	createdPostgresDataTypes: { ...EmptyPostgresDataTypes },
	deletedPostgresDataTypes: { ...EmptySubscriptionEntityDelete },
	updatedPostgresDataTypes: { ...EmptyPostgresDataTypes },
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
	postgresDataTypes: PostgresDataTypesQuery;
}

export const CompleteQuery: QueryClient = {
	postgresDataTypes: { ...CompletePostgresDataTypesQuery },
}

export const EmptyQuery: QueryClient = {
	postgresDataTypes: { ...EmptyPostgresDataTypesQuery },
}

export type MutationClient = {
	__operation?: GraphQLOperation;
	postgresDataTypes: PostgresDataTypesMutation;
}

export const CompleteMutation: MutationClient = {
	postgresDataTypes: { ...CompletePostgresDataTypesMutation },
}

export const EmptyMutation: MutationClient = {
	postgresDataTypes: { ...EmptyPostgresDataTypesMutation },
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

