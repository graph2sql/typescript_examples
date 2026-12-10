export const Schema = `
directive @api(enabled: Boolean, create: Boolean!, read: Boolean!, update: Boolean!, delete: Boolean!, subscribe: Boolean!) on OBJECT
directive @autoIncrement on FIELD_DEFINITION
directive @cascade(values: [String!]) on FIELD_DEFINITION
directive @dao(enabled: Boolean, custom: Boolean, create: Boolean!, read: Boolean!, update: Boolean!, delete: Boolean!, pageSize: Int) on OBJECT
directive @eager(deep: Boolean) on FIELD_DEFINITION
directive @indexKeys(constraint: String!, columns: [String!]!, ascending: [Boolean!], unique: Boolean!, filter: String) repeatable on OBJECT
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
	@api(create: true, read: true, update: true, delete: true, subscribe: true)
	@dao(create: true, read: true, update: true, delete: true) {
	id: Int! @autoIncrement @primaryKey
	password: String!
	user: User! @cascade @eager @onDelete(value: "CASCADE") @onUpdate(value: "CASCADE") @owner @unique
}

type Message
	@api(create: true, read: true, update: true, delete: true, subscribe: true)
	@dao(create: true, read: true, update: true, delete: true)
	@indexKeys(constraint: "idxMessageSender", columns: ["sender"], ascending: [true], unique: false) {
	id: Int! @autoIncrement @primaryKey
	content: String!
	title: String!
	sender: User! @eager @onDelete(value: "CASCADE") @onUpdate(value: "CASCADE")
}

type User
	@api(create: true, read: true, update: false, delete: true, subscribe: true)
	@dao(create: true, read: true, update: true, delete: true) {
	email: String! @primaryKey
	name: String!
	credentials: Credentials @inverse @unique
	message: [Message!]!
}


input CredentialsInput {
	id: Int
	password: String!
	user: UserRefInput!
}

input MessageInput {
	id: Int
	content: String!
	title: String!
	sender: UserRefInput!
}

input UserInput {
	email: String!
	name: String!
	message: [UserMessageInput!]!
}

input UserMessageInput {
	id: Int
	content: String!
	title: String!
}

input UserRefInput {
	email: String!
}
enum SubscriptionAction {
	created
	deleted
	updated
}

union SubscriptionData = Credentials | Message | User | SubscriptionEntityDelete

type EntitySubscriptionPayload {
	entity: String!
	action: SubscriptionAction!
	data: SubscriptionData!
}

input SortOrder {
	columnName: String!
	ascending: Boolean!
}

type CredentialsMutation {
	createCredentials(credentials: CredentialsInput!): Credentials
	deleteCredentialsById(id: Int!): Boolean!
	deleteCredentialsByUser(user: UserRefInput!): Boolean!
	updateCredentials(credentials: CredentialsInput!): Credentials
}

type MessageMutation {
	createMessage(message: MessageInput!): Message
	deleteMessageById(id: Int!): Boolean!
	deleteMessageBySender(sender: UserRefInput!): Boolean!
	updateMessage(message: MessageInput!): Message
}

type UserMutation {
	createUser(user: UserInput!): User
	deleteUserByEmail(email: String!): Boolean!
}

type CredentialsQuery {
	readCredentialsById(id: Int!): Credentials
	readCredentialsByIdPageAfter(id: Int!, limit: Int!, ): [Credentials!]!
	readCredentialsByIdPageFrom(id: Int!, limit: Int!, ): [Credentials!]!
	readCredentialsByPage(start: Int!, limit: Int!, order: [SortOrder!]!): [Credentials!]!
	readCredentialsByUser(user: UserRefInput!): Credentials
	readCredentialsByUserPageAfter(user: UserRefInput!, limit: Int!, ): [Credentials!]!
	readCredentialsByUserPageFrom(user: UserRefInput!, limit: Int!, ): [Credentials!]!
	readCredentialsCount: Int!
}

type MessageQuery {
	readMessageById(id: Int!): Message
	readMessageByIdPageAfter(id: Int!, limit: Int!, ): [Message!]!
	readMessageByIdPageFrom(id: Int!, limit: Int!, ): [Message!]!
	readMessageByPage(start: Int!, limit: Int!, order: [SortOrder!]!): [Message!]!
	readMessageBySenderPageAfter(sender: UserRefInput!, limit: Int!, ): [Message!]!
	readMessageBySenderPageFrom(sender: UserRefInput!, limit: Int!, ): [Message!]!
	readMessageCount: Int!
}

type UserQuery {
	readUserByEmail(email: String!): User
	readUserByEmailPageAfter(email: String!, limit: Int!, ): [User!]!
	readUserByEmailPageFrom(email: String!, limit: Int!, ): [User!]!
	readUserByPage(start: Int!, limit: Int!, order: [SortOrder!]!): [User!]!
	readUserCount: Int!
}

type SubscriptionEntityDelete {
	entity: String!
	rowsDeleted: Int!
}

type EntitySubscription {
	createdCredentials: Credentials
	createdMessage: Message
	createdUser: User
	deletedCredentials: SubscriptionEntityDelete
	deletedMessage: SubscriptionEntityDelete
	deletedUser: SubscriptionEntityDelete
	updatedCredentials: Credentials
	updatedMessage: Message
}

type Mutation @secureAll {
    credentials: CredentialsMutation!
    login(email: String!, password: String!): String! @unsecured
    logout: Boolean!
    message: MessageMutation!
    register(user: UserInput!, password: String!): User! @unsecured
    sendMessage(message: MessageInput!): Message!
    user: UserMutation!
}

type Query @secureAll {
    credentials: CredentialsQuery!
    message: MessageQuery!
    getMessageById(id: Int!): Message!
    user: UserQuery!
}

type Subscription @secureAll {
	entitySubscription: EntitySubscription!
    messageListener: Message!
}
`;