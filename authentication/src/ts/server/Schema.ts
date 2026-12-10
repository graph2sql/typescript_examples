export const Schema = `
directive @api(enabled: Boolean, create: Boolean!, read: Boolean!, update: Boolean!, delete: Boolean!, subscribe: Boolean!) on OBJECT
directive @autoIncrement on FIELD_DEFINITION
directive @cascade(values: [String!]) on FIELD_DEFINITION
directive @dao(enabled: Boolean, custom: Boolean, create: Boolean!, read: Boolean!, update: Boolean!, delete: Boolean!, pageSize: Int) on OBJECT
directive @eager(deep: Boolean) on FIELD_DEFINITION
directive @inverse on FIELD_DEFINITION
directive @onDelete(value: String!) on FIELD_DEFINITION
directive @onUpdate(value: String!) on FIELD_DEFINITION
directive @owner on FIELD_DEFINITION
directive @primaryKey on FIELD_DEFINITION
directive @secure on FIELD_DEFINITION
directive @secureAll on OBJECT
directive @secureAllByRoles(roles: [String!]!) on OBJECT
directive @secureByRoles(roles: [String!]!) on FIELD_DEFINITION
directive @unique on FIELD_DEFINITION
directive @unsecured on FIELD_DEFINITION

type Credentials
	@dao(create: true, read: true, update: true, delete: true) {
	id: Int! @autoIncrement @primaryKey
	password: String!
	user: User @inverse @unique
}

type User
	@api(create: true, read: true, update: true, delete: true, subscribe: false)
	@dao(create: true, read: true, update: true, delete: true, pageSize: 20) {
	email: String! @primaryKey
	name: String!
	credentials: Credentials! @cascade @eager @onDelete(value: "CASCADE") @onUpdate(value: "CASCADE") @owner @unique
	roles: [String!]! @cascade @eager
}


input CredentialsInput {
	id: Int
	password: String!
}

input CredentialsRefInput {
	id: Int!
}

input UserInput {
	email: String!
	name: String!
	credentials: CredentialsRefInput!
	roles: [String!]!
}
input SortOrder {
	columnName: String!
	ascending: Boolean!
}

type UserMutation @secureAllByRoles(roles:["ADMIN"]) {
	createUser(user: UserInput!): User
	deleteUserByCredentials(credentials: CredentialsRefInput!): Boolean!
	deleteUserByEmail(email: String!): Boolean!
	updateUser(user: UserInput!): User
}

type UserQuery @secureAllByRoles(roles:["ADMIN"]) {
	readUserByCredentials(credentials: CredentialsRefInput!): User
	readUserByCredentialsPageAfter(credentials: CredentialsRefInput!, limit: Int!, ): [User!]!
	readUserByCredentialsPageFrom(credentials: CredentialsRefInput!, limit: Int!, ): [User!]!
	readUserByEmail(email: String!): User
	readUserByEmailPageAfter(email: String!, limit: Int!, ): [User!]!
	readUserByEmailPageFrom(email: String!, limit: Int!, ): [User!]!
	readUserByPage(start: Int!, limit: Int!, order: [SortOrder!]!): [User!]!
	readUserCount: Int!
}

type Mutation @secureAll {
    login(email: String!, password: String!): String! @unsecured
    logout: Boolean!
    register(user: UserInput!, password: String!): User! @unsecured
    updatePassword(oldPassword: String!, newPassword: String!): String!
	user: UserMutation!
}

type Query @secureAll {
	user: UserQuery!
}


`;