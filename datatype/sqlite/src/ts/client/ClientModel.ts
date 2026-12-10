type SqLite3DataTypes = {
	id: boolean;
	fieldBigint: boolean;
	fieldBlob: boolean;
	fieldBoolean: boolean;
	fieldCharacter: boolean;
	fieldClob: boolean;
	fieldDate: boolean;
	fieldDatetime: boolean;
	fieldDecimal: boolean;
	fieldDouble: boolean;
	fieldDoubleprecision: boolean;
	fieldFloat: boolean;
	fieldInt: boolean;
	fieldInt2: boolean;
	fieldInt8: boolean;
	fieldInteger: boolean;
	fieldMediumint: boolean;
	fieldNativecharacter: boolean;
	fieldNchar: boolean;
	fieldNumeric: boolean;
	fieldNvarchar: boolean;
	fieldReal: boolean;
	fieldSmallint: boolean;
	fieldText: boolean;
	fieldTinyint: boolean;
	fieldUnsignedbigint: boolean;
	fieldVarchar: boolean;
	fieldVaryingcharacter: boolean;
}

type SqLite3DataTypesMutation = {
	createSqLite3DataTypes: SqLite3DataTypes & {
		__args: GraphQLArgs;
	};
	deleteSqLite3DataTypesById: {
		__args: GraphQLArgs;
	};
	updateSqLite3DataTypes: SqLite3DataTypes & {
		__args: GraphQLArgs;
	};
}

type SqLite3DataTypesQuery = {
	readSqLite3DataTypesById: SqLite3DataTypes & {
		__args: GraphQLArgs;
	};
	readSqLite3DataTypesByIdPageAfter: SqLite3DataTypes & {
		__args: GraphQLArgs;
	};
	readSqLite3DataTypesByIdPageFrom: SqLite3DataTypes & {
		__args: GraphQLArgs;
	};
	readSqLite3DataTypesByPage: SqLite3DataTypes & {
		__args: GraphQLArgs;
	};
	readSqLite3DataTypesCount: boolean;
}

type SubscriptionEntityDelete = {
	entity: boolean;
	rowsDeleted: boolean;
}

type EntitySubscription = {
	createdSqLite3DataTypes: SqLite3DataTypes;
	deletedSqLite3DataTypes: SubscriptionEntityDelete;
	updatedSqLite3DataTypes: SqLite3DataTypes;
}

const CompleteSqLite3DataTypes: SqLite3DataTypes = {
	id: true,
	fieldBigint: true,
	fieldBlob: true,
	fieldBoolean: true,
	fieldCharacter: true,
	fieldClob: true,
	fieldDate: true,
	fieldDatetime: true,
	fieldDecimal: true,
	fieldDouble: true,
	fieldDoubleprecision: true,
	fieldFloat: true,
	fieldInt: true,
	fieldInt2: true,
	fieldInt8: true,
	fieldInteger: true,
	fieldMediumint: true,
	fieldNativecharacter: true,
	fieldNchar: true,
	fieldNumeric: true,
	fieldNvarchar: true,
	fieldReal: true,
	fieldSmallint: true,
	fieldText: true,
	fieldTinyint: true,
	fieldUnsignedbigint: true,
	fieldVarchar: true,
	fieldVaryingcharacter: true,
}

const CompleteSqLite3DataTypesMutation: SqLite3DataTypesMutation = {
	createSqLite3DataTypes: {
		__args: {
			args: [{ name: "sqLite3DataTypes", value: "$sqLite3DataTypes" }],
			selected: true
		},
		...CompleteSqLite3DataTypes
	},
	deleteSqLite3DataTypesById: {
		__args: {
			args: [{ name: "id", value: "$id" }],
			selected: true
		},
	},
	updateSqLite3DataTypes: {
		__args: {
			args: [{ name: "sqLite3DataTypes", value: "$sqLite3DataTypes" }],
			selected: true
		},
		...CompleteSqLite3DataTypes
	},
}

const CompleteSqLite3DataTypesQuery: SqLite3DataTypesQuery = {
	readSqLite3DataTypesById: {
		__args: {
			args: [{ name: "id", value: "$id" }],
			selected: true
		},
		...CompleteSqLite3DataTypes
	},
	readSqLite3DataTypesByIdPageAfter: {
		__args: {
			args: [{ name: "id", value: "$id" }, { name: "limit", value: "$limit" }],
			selected: true
		},
		...CompleteSqLite3DataTypes
	},
	readSqLite3DataTypesByIdPageFrom: {
		__args: {
			args: [{ name: "id", value: "$id" }, { name: "limit", value: "$limit" }],
			selected: true
		},
		...CompleteSqLite3DataTypes
	},
	readSqLite3DataTypesByPage: {
		__args: {
			args: [{ name: "start", value: "$start" }, { name: "limit", value: "$limit" }, { name: "order", value: "$order" }],
			selected: true
		},
		...CompleteSqLite3DataTypes
	},
	readSqLite3DataTypesCount: true,
}

const CompleteSubscriptionEntityDelete: SubscriptionEntityDelete = {
	entity: true,
	rowsDeleted: true,
}

const CompleteEntitySubscription: EntitySubscription = {
	createdSqLite3DataTypes: { ...CompleteSqLite3DataTypes },
	deletedSqLite3DataTypes: { ...CompleteSubscriptionEntityDelete },
	updatedSqLite3DataTypes: { ...CompleteSqLite3DataTypes },
}

const EmptySqLite3DataTypes: SqLite3DataTypes = {
	id: false,
	fieldBigint: false,
	fieldBlob: false,
	fieldBoolean: false,
	fieldCharacter: false,
	fieldClob: false,
	fieldDate: false,
	fieldDatetime: false,
	fieldDecimal: false,
	fieldDouble: false,
	fieldDoubleprecision: false,
	fieldFloat: false,
	fieldInt: false,
	fieldInt2: false,
	fieldInt8: false,
	fieldInteger: false,
	fieldMediumint: false,
	fieldNativecharacter: false,
	fieldNchar: false,
	fieldNumeric: false,
	fieldNvarchar: false,
	fieldReal: false,
	fieldSmallint: false,
	fieldText: false,
	fieldTinyint: false,
	fieldUnsignedbigint: false,
	fieldVarchar: false,
	fieldVaryingcharacter: false,
}

const EmptySqLite3DataTypesMutation: SqLite3DataTypesMutation = {
	createSqLite3DataTypes: {
		__args: {
			args: [{ name: "sqLite3DataTypes", value: "$sqLite3DataTypes" }],
			selected: false
		},
		...EmptySqLite3DataTypes
	},
	deleteSqLite3DataTypesById: {
		__args: {
			args: [{ name: "id", value: "$id" }],
			selected: false
		},
	},
	updateSqLite3DataTypes: {
		__args: {
			args: [{ name: "sqLite3DataTypes", value: "$sqLite3DataTypes" }],
			selected: false
		},
		...EmptySqLite3DataTypes
	},
}

const EmptySqLite3DataTypesQuery: SqLite3DataTypesQuery = {
	readSqLite3DataTypesById: {
		__args: {
			args: [{ name: "id", value: "$id" }],
			selected: false
		},
		...EmptySqLite3DataTypes
	},
	readSqLite3DataTypesByIdPageAfter: {
		__args: {
			args: [{ name: "id", value: "$id" }, { name: "limit", value: "$limit" }],
			selected: false
		},
		...EmptySqLite3DataTypes
	},
	readSqLite3DataTypesByIdPageFrom: {
		__args: {
			args: [{ name: "id", value: "$id" }, { name: "limit", value: "$limit" }],
			selected: false
		},
		...EmptySqLite3DataTypes
	},
	readSqLite3DataTypesByPage: {
		__args: {
			args: [{ name: "start", value: "$start" }, { name: "limit", value: "$limit" }, { name: "order", value: "$order" }],
			selected: false
		},
		...EmptySqLite3DataTypes
	},
	readSqLite3DataTypesCount: false,
}

const EmptySubscriptionEntityDelete: SubscriptionEntityDelete = {
	entity: false,
	rowsDeleted: false,
}

const EmptyEntitySubscription: EntitySubscription = {
	createdSqLite3DataTypes: { ...EmptySqLite3DataTypes },
	deletedSqLite3DataTypes: { ...EmptySubscriptionEntityDelete },
	updatedSqLite3DataTypes: { ...EmptySqLite3DataTypes },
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
	sqLite3DataTypes: SqLite3DataTypesQuery;
}

export const CompleteQuery: QueryClient = {
	sqLite3DataTypes: { ...CompleteSqLite3DataTypesQuery },
}

export const EmptyQuery: QueryClient = {
	sqLite3DataTypes: { ...EmptySqLite3DataTypesQuery },
}

export type MutationClient = {
	__operation?: GraphQLOperation;
	sqLite3DataTypes: SqLite3DataTypesMutation;
}

export const CompleteMutation: MutationClient = {
	sqLite3DataTypes: { ...CompleteSqLite3DataTypesMutation },
}

export const EmptyMutation: MutationClient = {
	sqLite3DataTypes: { ...EmptySqLite3DataTypesMutation },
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

