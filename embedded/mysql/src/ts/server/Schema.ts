export const Schema = `
directive @api(enabled: Boolean, create: Boolean!, read: Boolean!, update: Boolean!, delete: Boolean!, subscribe: Boolean!) on OBJECT
directive @autoIncrement on FIELD_DEFINITION
directive @dao(enabled: Boolean, custom: Boolean, create: Boolean!, read: Boolean!, update: Boolean!, delete: Boolean!, pageSize: Int) on OBJECT
directive @double on FIELD_DEFINITION
directive @embedded on OBJECT
directive @indexKeys(constraint: String!, columns: [String!]!, ascending: [Boolean!], unique: Boolean!, filter: String) repeatable on OBJECT
directive @length(value: Int!) on FIELD_DEFINITION
directive @precision(value: Int!) on FIELD_DEFINITION
directive @primaryKey on FIELD_DEFINITION
directive @variable on FIELD_DEFINITION

type Address
	@embedded {
	city: String!
	country: String!
	street: String!
	location: Location!
}

type Location
	@embedded {
	latitude: Float! @double @precision(value:22)
	longitude: Float! @double @precision(value:22)
}

type Person
	@api(create: true, read: true, update: true, delete: true, subscribe: true)
	@dao(create: true, read: true, update: true, delete: true)
	@indexKeys(constraint: "idxPersonName", columns: ["name"], ascending: [true], unique: false) {
	id: Int! @autoIncrement @primaryKey
	name: String! @length(value:25) @variable
	address: Address!
}


input AddressInput {
	city: String!
	country: String!
	street: String!
	location: LocationInput!
}

input LocationInput {
	latitude: Float!
	longitude: Float!
}

input PersonInput {
	id: Int
	name: String!
	address: AddressInput!
}
type Mutation {
	person: PersonMutation!
}

type Query {
	person: PersonQuery!
}

type Subscription {
	entitySubscription: EntitySubscription!
}

enum SubscriptionAction {
	created
	deleted
	updated
}

union SubscriptionData = Person | SubscriptionEntityDelete

type EntitySubscriptionPayload {
	entity: String!
	action: SubscriptionAction!
	data: SubscriptionData!
}

input SortOrder {
	columnName: String!
	ascending: Boolean!
}

type PersonMutation {
	createPerson(person: PersonInput!): Person
	deletePersonById(id: Int!): Boolean!
	deletePersonByName(name: String!): Boolean!
	updatePerson(person: PersonInput!): Person
}

type PersonQuery {
	readPersonById(id: Int!): Person
	readPersonByIdPageAfter(id: Int!, limit: Int!, ): [Person!]!
	readPersonByIdPageFrom(id: Int!, limit: Int!, ): [Person!]!
	readPersonByNamePageAfter(name: String!, limit: Int!, ): [Person!]!
	readPersonByNamePageFrom(name: String!, limit: Int!, ): [Person!]!
	readPersonByPage(start: Int!, limit: Int!, order: [SortOrder!]!): [Person!]!
	readPersonCount: Int!
}

type SubscriptionEntityDelete {
	entity: String!
	rowsDeleted: Int!
}

type EntitySubscription {
	createdPerson: Person
	deletedPerson: SubscriptionEntityDelete
	updatedPerson: Person
}

`;