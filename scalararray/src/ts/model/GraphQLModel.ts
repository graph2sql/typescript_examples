// types

export type Person = {
	id: number;
	name: string;
	nickNames: string[];
}

// input types

export type PersonInput = {
	id?: number;
	name: string;
	nickNames: string[];
}

export type SortOrder = {
	columnName: string;
	ascending: boolean;
}

// Mutation Entity types

export type PersonMutation = {
	createPerson?: Person;
	deletePersonById: boolean;
	updatePerson?: Person;
}

export type Mutation = {
	person: PersonMutation;
}

// Query Entity types

export type PersonQuery = {
	readPersonById?: Person;
	readPersonByIdPageAfter: Person[];
	readPersonByIdPageFrom: Person[];
	readPersonByPage: Person[];
	readPersonCount: number;
}

export type Query = {
	person: PersonQuery;
}

// Resolver Argument types

export type PersonMutationCreatePerson = {
	person: PersonInput;
}

export type PersonMutationDeletePersonById = {
	id: number;
}

export type PersonMutationUpdatePerson = {
	person: PersonInput;
}

export type PersonQueryReadPersonById = {
	id: number;
}

export type PersonQueryReadPersonByIdPageAfter = {
	id: number;
	limit: number;
}

export type PersonQueryReadPersonByIdPageFrom = {
	id: number;
	limit: number;
}

export type PersonQueryReadPersonByPage = {
	start: number;
	limit: number;
	order: SortOrder[];
}

export type PersonMutationResolvers = {
	createPerson(obj, args: PersonMutationCreatePerson, context, info): Promise<Person | null>;
	deletePersonById(obj, args: PersonMutationDeletePersonById, context, info): Promise<boolean>;
	updatePerson(obj, args: PersonMutationUpdatePerson, context, info): Promise<Person | null>;
}

export type PersonQueryResolvers = {
	readPersonById(obj, args: PersonQueryReadPersonById, context, info): Promise<Person | null>;
	readPersonByIdPageAfter(obj, args: PersonQueryReadPersonByIdPageAfter, context, info): Promise<Person[]>;
	readPersonByIdPageFrom(obj, args: PersonQueryReadPersonByIdPageFrom, context, info): Promise<Person[]>;
	readPersonByPage(obj, args: PersonQueryReadPersonByPage, context, info): Promise<Person[]>;
	readPersonCount(obj, args, context, info): Promise<number>;
}

export type Resolvers = {
	Mutation: {
		person(obj, args, context, info): PersonMutationResolvers;
	};
	PersonMutation: PersonMutationResolvers;
	Query: {
		person(obj, args, context, info): PersonQueryResolvers;
	};
	PersonQuery: PersonQueryResolvers;
}
