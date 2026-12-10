export const Schema = `
scalar DateTime

directive @autoIncrement on FIELD_DEFINITION
directive @cascade(values: [String!]) on FIELD_DEFINITION
directive @api(enabled: Boolean, create: Boolean!, read: Boolean!, update: Boolean!, delete: Boolean!, subscribe: Boolean!) on OBJECT
directive @length(value: Int!) on FIELD_DEFINITION
directive @primaryKey on FIELD_DEFINITION
directive @reference on FIELD_DEFINITION

type Author 
    @api(create: true, read:true, update: true, delete: true, subscribe: true) {
	address: String!
	birthDate: DateTime!
	age: Int!
	email: String! @length(value:255)
	id: Int! @autoIncrement @primaryKey
	joined: Int!
	name: String! @length(value:255)
	isAlive: Boolean!
	post: [Post!]! @cascade
	scores: [Int!]!
}

type Category 
    @api(create: true, read:true, update: true, delete: true, subscribe: true) {
    id: Int! @autoIncrement @primaryKey
    name: String! @length(value:255)
    post: [Post!]!
}

type Post 
    @api(create: true, read:true, update: true, delete: true, subscribe: true) {
	author: Author! @reference
	category: Category! @reference
	content: String!
	id: Int! @autoIncrement @primaryKey
	postDate: DateTime!
	postType: String!
}

type Statistics {
    authorCount: Int!
    categoryCount: Int!
    postCount: Int!
}






input AuthorInput {
	address: String!
	birthDate: DateTime!
	age: Int!
	email: String!
	id: Int
	joined: Int!
	name: String!
	isAlive: Boolean!
	post: [AuthorPostInput!]!
	scores: [Int!]!
}

input AuthorPostInput {
	category: CategoryRefInput!
	content: String!
	id: Int
	postDate: DateTime!
	postType: String!
}

input AuthorRefInput {
	id: Int!
}

input CategoryInput {
	id: Int
	name: String!
	post: [CategoryPostInput!]!
}

input CategoryPostInput {
	author: AuthorRefInput!
	content: String!
	id: Int
	postDate: DateTime!
	postType: String!
}

input CategoryRefInput {
	id: Int!
}

input PostInput {
	author: AuthorRefInput!
	category: CategoryRefInput!
	content: String!
	id: Int
	postDate: DateTime!
	postType: String!
}
enum SubscriptionAction {
	created
	deleted
	updated
}

union SubscriptionData = Author | Category | Post | SubscriptionEntityDelete

type EntitySubscriptionPayload {
	entity: String!
	action: SubscriptionAction!
	data: SubscriptionData!
}

input SortOrder {
	columnName: String!
	ascending: Boolean!
}

type AuthorMutation {
	createAuthor(author: AuthorInput!): Author
	deleteAuthorById(id: Int!): Boolean!
	updateAuthor(author: AuthorInput!): Author
}

type CategoryMutation {
	createCategory(category: CategoryInput!): Category
	deleteCategoryById(id: Int!): Boolean!
	updateCategory(category: CategoryInput!): Category
}

type PostMutation {
	createPost(post: PostInput!): Post
	deletePostById(id: Int!): Boolean!
	updatePost(post: PostInput!): Post
}

type AuthorQuery {
	readAuthorById(id: Int!): Author
	readAuthorByIdPageAfter(id: Int!, limit: Int!, ): [Author!]!
	readAuthorByIdPageFrom(id: Int!, limit: Int!, ): [Author!]!
	readAuthorByPage(start: Int!, limit: Int!, order: [SortOrder!]!): [Author!]!
	readAuthorCount: Int!
}

type CategoryQuery {
	readCategoryById(id: Int!): Category
	readCategoryByIdPageAfter(id: Int!, limit: Int!, ): [Category!]!
	readCategoryByIdPageFrom(id: Int!, limit: Int!, ): [Category!]!
	readCategoryByPage(start: Int!, limit: Int!, order: [SortOrder!]!): [Category!]!
	readCategoryCount: Int!
}

type PostQuery {
	readPostById(id: Int!): Post
	readPostByIdPageAfter(id: Int!, limit: Int!, ): [Post!]!
	readPostByIdPageFrom(id: Int!, limit: Int!, ): [Post!]!
	readPostByPage(start: Int!, limit: Int!, order: [SortOrder!]!): [Post!]!
	readPostCount: Int!
}

type SubscriptionEntityDelete {
	entity: String!
	rowsDeleted: Int!
}

type EntitySubscription {
	createdAuthor: Author
	createdCategory: Category
	createdPost: Post
	deletedAuthor: SubscriptionEntityDelete
	deletedCategory: SubscriptionEntityDelete
	deletedPost: SubscriptionEntityDelete
	updatedAuthor: Author
	updatedCategory: Category
	updatedPost: Post
}

type Mutation {
	author: AuthorMutation!
	category: CategoryMutation!
	post: PostMutation!
}

type Query {
	author: AuthorQuery!
	category: CategoryQuery!
	post: PostQuery!
	getStatistics: Statistics!
}

type Subscription {
	entitySubscription: EntitySubscription!
}

`;