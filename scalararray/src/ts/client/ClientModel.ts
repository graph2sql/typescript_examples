type Person = {
	id: boolean;
	name: boolean;
	nickNames: boolean;
}

type PersonMutation = {
	createPerson: Person & {
		__args: GraphQLArgs;
	};
	deletePersonById: {
		__args: GraphQLArgs;
	};
	updatePerson: Person & {
		__args: GraphQLArgs;
	};
}

type PersonQuery = {
	readPersonById: Person & {
		__args: GraphQLArgs;
	};
	readPersonByIdPageAfter: Person & {
		__args: GraphQLArgs;
	};
	readPersonByIdPageFrom: Person & {
		__args: GraphQLArgs;
	};
	readPersonByPage: Person & {
		__args: GraphQLArgs;
	};
	readPersonCount: boolean;
}

const CompletePerson: Person = {
	id: true,
	name: true,
	nickNames: true,
}

const CompletePersonMutation: PersonMutation = {
	createPerson: {
		__args: {
			args: [{ name: "person", value: "$person" }],
			selected: true
		},
		...CompletePerson
	},
	deletePersonById: {
		__args: {
			args: [{ name: "id", value: "$id" }],
			selected: true
		},
	},
	updatePerson: {
		__args: {
			args: [{ name: "person", value: "$person" }],
			selected: true
		},
		...CompletePerson
	},
}

const CompletePersonQuery: PersonQuery = {
	readPersonById: {
		__args: {
			args: [{ name: "id", value: "$id" }],
			selected: true
		},
		...CompletePerson
	},
	readPersonByIdPageAfter: {
		__args: {
			args: [{ name: "id", value: "$id" }, { name: "limit", value: "$limit" }],
			selected: true
		},
		...CompletePerson
	},
	readPersonByIdPageFrom: {
		__args: {
			args: [{ name: "id", value: "$id" }, { name: "limit", value: "$limit" }],
			selected: true
		},
		...CompletePerson
	},
	readPersonByPage: {
		__args: {
			args: [{ name: "start", value: "$start" }, { name: "limit", value: "$limit" }, { name: "order", value: "$order" }],
			selected: true
		},
		...CompletePerson
	},
	readPersonCount: true,
}

const EmptyPerson: Person = {
	id: false,
	name: false,
	nickNames: false,
}

const EmptyPersonMutation: PersonMutation = {
	createPerson: {
		__args: {
			args: [{ name: "person", value: "$person" }],
			selected: false
		},
		...EmptyPerson
	},
	deletePersonById: {
		__args: {
			args: [{ name: "id", value: "$id" }],
			selected: false
		},
	},
	updatePerson: {
		__args: {
			args: [{ name: "person", value: "$person" }],
			selected: false
		},
		...EmptyPerson
	},
}

const EmptyPersonQuery: PersonQuery = {
	readPersonById: {
		__args: {
			args: [{ name: "id", value: "$id" }],
			selected: false
		},
		...EmptyPerson
	},
	readPersonByIdPageAfter: {
		__args: {
			args: [{ name: "id", value: "$id" }, { name: "limit", value: "$limit" }],
			selected: false
		},
		...EmptyPerson
	},
	readPersonByIdPageFrom: {
		__args: {
			args: [{ name: "id", value: "$id" }, { name: "limit", value: "$limit" }],
			selected: false
		},
		...EmptyPerson
	},
	readPersonByPage: {
		__args: {
			args: [{ name: "start", value: "$start" }, { name: "limit", value: "$limit" }, { name: "order", value: "$order" }],
			selected: false
		},
		...EmptyPerson
	},
	readPersonCount: false,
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
	person: PersonQuery;
}

export const CompleteQuery: QueryClient = {
	person: { ...CompletePersonQuery },
}

export const EmptyQuery: QueryClient = {
	person: { ...EmptyPersonQuery },
}

export type MutationClient = {
	__operation?: GraphQLOperation;
	person: PersonMutation;
}

export const CompleteMutation: MutationClient = {
	person: { ...CompletePersonMutation },
}

export const EmptyMutation: MutationClient = {
	person: { ...EmptyPersonMutation },
}

export type SubscriptionClient = {
	__operation?: GraphQLOperation;
}

export const CompleteSubscription: SubscriptionClient = {
}

export const EmptySubscription: SubscriptionClient = {
}

