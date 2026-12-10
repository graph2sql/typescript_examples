type Location = {
	latitude: boolean;
	longitude: boolean;
}

type Address = {
	city: boolean;
	country: boolean;
	street: boolean;
	location: Location;
}

type Person = {
	id: boolean;
	name: boolean;
	address: Address;
}

type PersonMutation = {
	createPerson: Person & {
		__args: GraphQLArgs;
	};
	deletePersonById: {
		__args: GraphQLArgs;
	};
	deletePersonByName: {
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
	readPersonByNamePageAfter: Person & {
		__args: GraphQLArgs;
	};
	readPersonByNamePageFrom: Person & {
		__args: GraphQLArgs;
	};
	readPersonByPage: Person & {
		__args: GraphQLArgs;
	};
	readPersonCount: boolean;
}

type SubscriptionEntityDelete = {
	entity: boolean;
	rowsDeleted: boolean;
}

type EntitySubscription = {
	createdPerson: Person;
	deletedPerson: SubscriptionEntityDelete;
	updatedPerson: Person;
}

const CompleteLocation: Location = {
	latitude: true,
	longitude: true,
}

const CompleteAddress: Address = {
	city: true,
	country: true,
	street: true,
	location: { ...CompleteLocation },
}

const CompletePerson: Person = {
	id: true,
	name: true,
	address: { ...CompleteAddress },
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
	deletePersonByName: {
		__args: {
			args: [{ name: "name", value: "$name" }],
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
	readPersonByNamePageAfter: {
		__args: {
			args: [{ name: "name", value: "$name" }, { name: "limit", value: "$limit" }],
			selected: true
		},
		...CompletePerson
	},
	readPersonByNamePageFrom: {
		__args: {
			args: [{ name: "name", value: "$name" }, { name: "limit", value: "$limit" }],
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

const CompleteSubscriptionEntityDelete: SubscriptionEntityDelete = {
	entity: true,
	rowsDeleted: true,
}

const CompleteEntitySubscription: EntitySubscription = {
	createdPerson: { ...CompletePerson },
	deletedPerson: { ...CompleteSubscriptionEntityDelete },
	updatedPerson: { ...CompletePerson },
}

const EmptyLocation: Location = {
	latitude: false,
	longitude: false,
}

const EmptyAddress: Address = {
	city: false,
	country: false,
	street: false,
	location: { ...EmptyLocation },
}

const EmptyPerson: Person = {
	id: false,
	name: false,
	address: { ...EmptyAddress },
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
	deletePersonByName: {
		__args: {
			args: [{ name: "name", value: "$name" }],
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
	readPersonByNamePageAfter: {
		__args: {
			args: [{ name: "name", value: "$name" }, { name: "limit", value: "$limit" }],
			selected: false
		},
		...EmptyPerson
	},
	readPersonByNamePageFrom: {
		__args: {
			args: [{ name: "name", value: "$name" }, { name: "limit", value: "$limit" }],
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

const EmptySubscriptionEntityDelete: SubscriptionEntityDelete = {
	entity: false,
	rowsDeleted: false,
}

const EmptyEntitySubscription: EntitySubscription = {
	createdPerson: { ...EmptyPerson },
	deletedPerson: { ...EmptySubscriptionEntityDelete },
	updatedPerson: { ...EmptyPerson },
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
	entitySubscription: EntitySubscription;
}

export const CompleteSubscription: SubscriptionClient = {
	entitySubscription: { ...CompleteEntitySubscription },
}

export const EmptySubscription: SubscriptionClient = {
	entitySubscription: { ...EmptyEntitySubscription },
}

