export const Schema = `
directive @api(enabled: Boolean, create: Boolean!, read: Boolean!, update: Boolean!, delete: Boolean!, subscribe: Boolean!) on OBJECT
directive @autoIncrement on FIELD_DEFINITION
directive @cascade(values: [String!]) on FIELD_DEFINITION
directive @dao(enabled: Boolean, custom: Boolean, create: Boolean!, read: Boolean!, update: Boolean!, delete: Boolean!, pageSize: Int) on OBJECT
directive @eager(deep: Boolean) on FIELD_DEFINITION
directive @primaryKey on FIELD_DEFINITION

type Person
	@api(create: true, read: true, update: true, delete: true, subscribe: false)
	@dao(create: true, read: true, update: true, delete: true) {
	id: Int! @autoIncrement @primaryKey
	name: String!
	nickNames: [String!]! @cascade @eager
}


input PersonInput {
	id: Int
	name: String!
	nickNames: [String!]!
}
type Mutation {
	person: PersonMutation!
}

type Query {
	person: PersonQuery!
}

input SortOrder {
	columnName: String!
	ascending: Boolean!
}

type PersonMutation {
	createPerson(person: PersonInput!): Person
	deletePersonById(id: Int!): Boolean!
	updatePerson(person: PersonInput!): Person
}

type PersonQuery {
	readPersonById(id: Int!): Person
	readPersonByIdPageAfter(id: Int!, limit: Int!, ): [Person!]!
	readPersonByIdPageFrom(id: Int!, limit: Int!, ): [Person!]!
	readPersonByPage(start: Int!, limit: Int!, order: [SortOrder!]!): [Person!]!
	readPersonCount: Int!
}

`;