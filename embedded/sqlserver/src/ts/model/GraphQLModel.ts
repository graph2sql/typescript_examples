export enum SubscriptionAction {
	created = 'created',
	deleted = 'deleted',
	updated = 'updated'
}

// types

export type Address = {
	city: string;
	country: string;
	street: string;
	location: Location;
}

export type EntitySubscriptionPayload = {
	entity: string;
	action: SubscriptionAction;
	data: SubscriptionData;
}

export type Location = {
	latitude: number;
	longitude: number;
}

export type Person = {
	id: number;
	name: string;
	address: Address;
}

export type SubscriptionEntityDelete = {
	entity: string;
	rowsDeleted: number;
}

// input types

export type AddressInput = {
	city: string;
	country: string;
	street: string;
	location: LocationInput;
}

export type LocationInput = {
	latitude: number;
	longitude: number;
}

export type PersonInput = {
	id?: number;
	name: string;
	address: AddressInput;
}

export type SortOrder = {
	columnName: string;
	ascending: boolean;
}

// Unions

export type SubscriptionData = Person | SubscriptionEntityDelete;

// Mutation Entity types

export type PersonMutation = {
	createPerson?: Person;
	deletePersonById: boolean;
	deletePersonByName: boolean;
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
	readPersonByNamePageAfter: Person[];
	readPersonByNamePageFrom: Person[];
	readPersonByPage: Person[];
	readPersonCount: number;
}

export type Query = {
	person: PersonQuery;
}

// Subscription Entity types

export type EntitySubscription = {
	createdPerson?: Person;
	deletedPerson?: SubscriptionEntityDelete;
	updatedPerson?: Person;
}

export type Subscription = {
	entitySubscription: EntitySubscription;
}

// Resolver Argument types

export type PersonMutationCreatePerson = {
	person: PersonInput;
}

export type PersonMutationDeletePersonById = {
	id: number;
}

export type PersonMutationDeletePersonByName = {
	name: string;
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

export type PersonQueryReadPersonByNamePageAfter = {
	name: string;
	limit: number;
}

export type PersonQueryReadPersonByNamePageFrom = {
	name: string;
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
	deletePersonByName(obj, args: PersonMutationDeletePersonByName, context, info): Promise<boolean>;
	updatePerson(obj, args: PersonMutationUpdatePerson, context, info): Promise<Person | null>;
}

export type PersonQueryResolvers = {
	readPersonById(obj, args: PersonQueryReadPersonById, context, info): Promise<Person | null>;
	readPersonByIdPageAfter(obj, args: PersonQueryReadPersonByIdPageAfter, context, info): Promise<Person[]>;
	readPersonByIdPageFrom(obj, args: PersonQueryReadPersonByIdPageFrom, context, info): Promise<Person[]>;
	readPersonByNamePageAfter(obj, args: PersonQueryReadPersonByNamePageAfter, context, info): Promise<Person[]>;
	readPersonByNamePageFrom(obj, args: PersonQueryReadPersonByNamePageFrom, context, info): Promise<Person[]>;
	readPersonByPage(obj, args: PersonQueryReadPersonByPage, context, info): Promise<Person[]>;
	readPersonCount(obj, args, context, info): Promise<number>;
}

export type EntitySubscriptionResolvers = {
	createdPerson: { resolve(payload: EntitySubscriptionPayload): Person | null };
	deletedPerson: { resolve(payload: EntitySubscriptionPayload): SubscriptionEntityDelete | null };
	updatedPerson: { resolve(payload: EntitySubscriptionPayload): Person | null };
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
	Subscription: {
		entitySubscription: {
			resolve(payload: EntitySubscription): EntitySubscription;
			subscribe(obj, args, context, info): Promise<AsyncIterator<EntitySubscription>>;
		};
	};
	EntitySubscription: EntitySubscriptionResolvers;
}
