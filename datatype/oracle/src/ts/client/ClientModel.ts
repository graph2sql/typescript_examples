type OracleDataTypes = {
	id: boolean;
	fieldBoolean: boolean;
	fieldBlob: boolean;
	fieldChar: boolean;
	fieldClob: boolean;
	fieldDate: boolean;
	fieldDec: boolean;
	fieldDecimal: boolean;
	fieldDoublePrecision: boolean;
	fieldFloat: boolean;
	fieldInt: boolean;
	fieldInteger: boolean;
	fieldLongRaw: boolean;
	fieldNChar: boolean;
	fieldNClob: boolean;
	fieldNumber: boolean;
	fieldNumeric: boolean;
	fieldNVarChar2: boolean;
	fieldRaw: boolean;
	fieldReal: boolean;
	fieldSmallInt: boolean;
	fieldTimestamp: boolean;
	fieldTimestampWithLocalTimeZone: boolean;
	fieldTimestampWithTimeZone: boolean;
	fieldVarChar2: boolean;
}

type OracleDataTypesMutation = {
	createOracleDataTypes: OracleDataTypes & {
		__args: GraphQLArgs;
	};
	deleteOracleDataTypesById: {
		__args: GraphQLArgs;
	};
	updateOracleDataTypes: OracleDataTypes & {
		__args: GraphQLArgs;
	};
}

type OracleDataTypesQuery = {
	readOracleDataTypesById: OracleDataTypes & {
		__args: GraphQLArgs;
	};
	readOracleDataTypesByIdPageAfter: OracleDataTypes & {
		__args: GraphQLArgs;
	};
	readOracleDataTypesByIdPageFrom: OracleDataTypes & {
		__args: GraphQLArgs;
	};
	readOracleDataTypesByPage: OracleDataTypes & {
		__args: GraphQLArgs;
	};
	readOracleDataTypesCount: boolean;
}

type SubscriptionEntityDelete = {
	entity: boolean;
	rowsDeleted: boolean;
}

type EntitySubscription = {
	createdOracleDataTypes: OracleDataTypes;
	deletedOracleDataTypes: SubscriptionEntityDelete;
	updatedOracleDataTypes: OracleDataTypes;
}

const CompleteOracleDataTypes: OracleDataTypes = {
	id: true,
	fieldBoolean: true,
	fieldBlob: true,
	fieldChar: true,
	fieldClob: true,
	fieldDate: true,
	fieldDec: true,
	fieldDecimal: true,
	fieldDoublePrecision: true,
	fieldFloat: true,
	fieldInt: true,
	fieldInteger: true,
	fieldLongRaw: true,
	fieldNChar: true,
	fieldNClob: true,
	fieldNumber: true,
	fieldNumeric: true,
	fieldNVarChar2: true,
	fieldRaw: true,
	fieldReal: true,
	fieldSmallInt: true,
	fieldTimestamp: true,
	fieldTimestampWithLocalTimeZone: true,
	fieldTimestampWithTimeZone: true,
	fieldVarChar2: true,
}

const CompleteOracleDataTypesMutation: OracleDataTypesMutation = {
	createOracleDataTypes: {
		__args: {
			args: [{ name: "oracleDataTypes", value: "$oracleDataTypes" }],
			selected: true
		},
		...CompleteOracleDataTypes
	},
	deleteOracleDataTypesById: {
		__args: {
			args: [{ name: "id", value: "$id" }],
			selected: true
		},
	},
	updateOracleDataTypes: {
		__args: {
			args: [{ name: "oracleDataTypes", value: "$oracleDataTypes" }],
			selected: true
		},
		...CompleteOracleDataTypes
	},
}

const CompleteOracleDataTypesQuery: OracleDataTypesQuery = {
	readOracleDataTypesById: {
		__args: {
			args: [{ name: "id", value: "$id" }],
			selected: true
		},
		...CompleteOracleDataTypes
	},
	readOracleDataTypesByIdPageAfter: {
		__args: {
			args: [{ name: "id", value: "$id" }, { name: "limit", value: "$limit" }],
			selected: true
		},
		...CompleteOracleDataTypes
	},
	readOracleDataTypesByIdPageFrom: {
		__args: {
			args: [{ name: "id", value: "$id" }, { name: "limit", value: "$limit" }],
			selected: true
		},
		...CompleteOracleDataTypes
	},
	readOracleDataTypesByPage: {
		__args: {
			args: [{ name: "start", value: "$start" }, { name: "limit", value: "$limit" }, { name: "order", value: "$order" }],
			selected: true
		},
		...CompleteOracleDataTypes
	},
	readOracleDataTypesCount: true,
}

const CompleteSubscriptionEntityDelete: SubscriptionEntityDelete = {
	entity: true,
	rowsDeleted: true,
}

const CompleteEntitySubscription: EntitySubscription = {
	createdOracleDataTypes: { ...CompleteOracleDataTypes },
	deletedOracleDataTypes: { ...CompleteSubscriptionEntityDelete },
	updatedOracleDataTypes: { ...CompleteOracleDataTypes },
}

const EmptyOracleDataTypes: OracleDataTypes = {
	id: false,
	fieldBoolean: false,
	fieldBlob: false,
	fieldChar: false,
	fieldClob: false,
	fieldDate: false,
	fieldDec: false,
	fieldDecimal: false,
	fieldDoublePrecision: false,
	fieldFloat: false,
	fieldInt: false,
	fieldInteger: false,
	fieldLongRaw: false,
	fieldNChar: false,
	fieldNClob: false,
	fieldNumber: false,
	fieldNumeric: false,
	fieldNVarChar2: false,
	fieldRaw: false,
	fieldReal: false,
	fieldSmallInt: false,
	fieldTimestamp: false,
	fieldTimestampWithLocalTimeZone: false,
	fieldTimestampWithTimeZone: false,
	fieldVarChar2: false,
}

const EmptyOracleDataTypesMutation: OracleDataTypesMutation = {
	createOracleDataTypes: {
		__args: {
			args: [{ name: "oracleDataTypes", value: "$oracleDataTypes" }],
			selected: false
		},
		...EmptyOracleDataTypes
	},
	deleteOracleDataTypesById: {
		__args: {
			args: [{ name: "id", value: "$id" }],
			selected: false
		},
	},
	updateOracleDataTypes: {
		__args: {
			args: [{ name: "oracleDataTypes", value: "$oracleDataTypes" }],
			selected: false
		},
		...EmptyOracleDataTypes
	},
}

const EmptyOracleDataTypesQuery: OracleDataTypesQuery = {
	readOracleDataTypesById: {
		__args: {
			args: [{ name: "id", value: "$id" }],
			selected: false
		},
		...EmptyOracleDataTypes
	},
	readOracleDataTypesByIdPageAfter: {
		__args: {
			args: [{ name: "id", value: "$id" }, { name: "limit", value: "$limit" }],
			selected: false
		},
		...EmptyOracleDataTypes
	},
	readOracleDataTypesByIdPageFrom: {
		__args: {
			args: [{ name: "id", value: "$id" }, { name: "limit", value: "$limit" }],
			selected: false
		},
		...EmptyOracleDataTypes
	},
	readOracleDataTypesByPage: {
		__args: {
			args: [{ name: "start", value: "$start" }, { name: "limit", value: "$limit" }, { name: "order", value: "$order" }],
			selected: false
		},
		...EmptyOracleDataTypes
	},
	readOracleDataTypesCount: false,
}

const EmptySubscriptionEntityDelete: SubscriptionEntityDelete = {
	entity: false,
	rowsDeleted: false,
}

const EmptyEntitySubscription: EntitySubscription = {
	createdOracleDataTypes: { ...EmptyOracleDataTypes },
	deletedOracleDataTypes: { ...EmptySubscriptionEntityDelete },
	updatedOracleDataTypes: { ...EmptyOracleDataTypes },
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
	oracleDataTypes: OracleDataTypesQuery;
}

export const CompleteQuery: QueryClient = {
	oracleDataTypes: { ...CompleteOracleDataTypesQuery },
}

export const EmptyQuery: QueryClient = {
	oracleDataTypes: { ...EmptyOracleDataTypesQuery },
}

export type MutationClient = {
	__operation?: GraphQLOperation;
	oracleDataTypes: OracleDataTypesMutation;
}

export const CompleteMutation: MutationClient = {
	oracleDataTypes: { ...CompleteOracleDataTypesMutation },
}

export const EmptyMutation: MutationClient = {
	oracleDataTypes: { ...EmptyOracleDataTypesMutation },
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

