import { GraphQLDateTime } from 'graphql-scalars';

export enum SubscriptionAction {
	created = 'created',
	deleted = 'deleted',
	updated = 'updated'
}

// types

export type Author = {
	address: string;
	birthDate: Date;
	age: number;
	email: string;
	id: number;
	joined: number;
	name: string;
	isAlive: boolean;
	post: Post[];
	scores: number[];
}

export type Category = {
	id: number;
	name: string;
	post: Post[];
}

export type EntitySubscriptionPayload = {
	entity: string;
	action: SubscriptionAction;
	data: SubscriptionData;
}

export type Post = {
	author: Author;
	category: Category;
	content: string;
	id: number;
	postDate: Date;
	postType: string;
}

export type Statistics = {
	authorCount: number;
	categoryCount: number;
	postCount: number;
}

export type SubscriptionEntityDelete = {
	entity: string;
	rowsDeleted: number;
}

// input types

export type AuthorInput = {
	address: string;
	birthDate: Date;
	age: number;
	email: string;
	id?: number;
	joined: number;
	name: string;
	isAlive: boolean;
	post: AuthorPostInput[];
	scores: number[];
}

export type AuthorPostInput = {
	category: CategoryRefInput;
	content: string;
	id?: number;
	postDate: Date;
	postType: string;
}

export type AuthorRefInput = {
	id: number;
}

export type CategoryInput = {
	id?: number;
	name: string;
	post: CategoryPostInput[];
}

export type CategoryPostInput = {
	author: AuthorRefInput;
	content: string;
	id?: number;
	postDate: Date;
	postType: string;
}

export type CategoryRefInput = {
	id: number;
}

export type PostInput = {
	author: AuthorRefInput;
	category: CategoryRefInput;
	content: string;
	id?: number;
	postDate: Date;
	postType: string;
}

export type SortOrder = {
	columnName: string;
	ascending: boolean;
}

// Unions

export type SubscriptionData = Author | Category | Post | SubscriptionEntityDelete;

// Mutation Entity types

export type AuthorMutation = {
	createAuthor?: Author;
	deleteAuthorById: boolean;
	updateAuthor?: Author;
}

export type CategoryMutation = {
	createCategory?: Category;
	deleteCategoryById: boolean;
	updateCategory?: Category;
}

export type PostMutation = {
	createPost?: Post;
	deletePostById: boolean;
	updatePost?: Post;
}

export type Mutation = {
	author: AuthorMutation;
	category: CategoryMutation;
	post: PostMutation;
}

// Query Entity types

export type AuthorQuery = {
	readAuthorById?: Author;
	readAuthorByIdPageAfter: Author[];
	readAuthorByIdPageFrom: Author[];
	readAuthorByPage: Author[];
	readAuthorCount: number;
}

export type CategoryQuery = {
	readCategoryById?: Category;
	readCategoryByIdPageAfter: Category[];
	readCategoryByIdPageFrom: Category[];
	readCategoryByPage: Category[];
	readCategoryCount: number;
}

export type PostQuery = {
	readPostById?: Post;
	readPostByIdPageAfter: Post[];
	readPostByIdPageFrom: Post[];
	readPostByPage: Post[];
	readPostCount: number;
}

export type Query = {
	author: AuthorQuery;
	category: CategoryQuery;
	post: PostQuery;
	getStatistics: Statistics;
}

// Subscription Entity types

export type EntitySubscription = {
	createdAuthor?: Author;
	createdCategory?: Category;
	createdPost?: Post;
	deletedAuthor?: SubscriptionEntityDelete;
	deletedCategory?: SubscriptionEntityDelete;
	deletedPost?: SubscriptionEntityDelete;
	updatedAuthor?: Author;
	updatedCategory?: Category;
	updatedPost?: Post;
}

export type Subscription = {
	entitySubscription: EntitySubscription;
}

// Resolver Argument types

export type AuthorMutationCreateAuthor = {
	author: AuthorInput;
}

export type AuthorMutationDeleteAuthorById = {
	id: number;
}

export type AuthorMutationUpdateAuthor = {
	author: AuthorInput;
}

export type CategoryMutationCreateCategory = {
	category: CategoryInput;
}

export type CategoryMutationDeleteCategoryById = {
	id: number;
}

export type CategoryMutationUpdateCategory = {
	category: CategoryInput;
}

export type PostMutationCreatePost = {
	post: PostInput;
}

export type PostMutationDeletePostById = {
	id: number;
}

export type PostMutationUpdatePost = {
	post: PostInput;
}

export type AuthorQueryReadAuthorById = {
	id: number;
}

export type AuthorQueryReadAuthorByIdPageAfter = {
	id: number;
	limit: number;
}

export type AuthorQueryReadAuthorByIdPageFrom = {
	id: number;
	limit: number;
}

export type AuthorQueryReadAuthorByPage = {
	start: number;
	limit: number;
	order: SortOrder[];
}

export type CategoryQueryReadCategoryById = {
	id: number;
}

export type CategoryQueryReadCategoryByIdPageAfter = {
	id: number;
	limit: number;
}

export type CategoryQueryReadCategoryByIdPageFrom = {
	id: number;
	limit: number;
}

export type CategoryQueryReadCategoryByPage = {
	start: number;
	limit: number;
	order: SortOrder[];
}

export type PostQueryReadPostById = {
	id: number;
}

export type PostQueryReadPostByIdPageAfter = {
	id: number;
	limit: number;
}

export type PostQueryReadPostByIdPageFrom = {
	id: number;
	limit: number;
}

export type PostQueryReadPostByPage = {
	start: number;
	limit: number;
	order: SortOrder[];
}

export type AuthorMutationResolvers = {
	createAuthor(obj, args: AuthorMutationCreateAuthor, context, info): Promise<Author | null>;
	deleteAuthorById(obj, args: AuthorMutationDeleteAuthorById, context, info): Promise<boolean>;
	updateAuthor(obj, args: AuthorMutationUpdateAuthor, context, info): Promise<Author | null>;
}

export type CategoryMutationResolvers = {
	createCategory(obj, args: CategoryMutationCreateCategory, context, info): Promise<Category | null>;
	deleteCategoryById(obj, args: CategoryMutationDeleteCategoryById, context, info): Promise<boolean>;
	updateCategory(obj, args: CategoryMutationUpdateCategory, context, info): Promise<Category | null>;
}

export type PostMutationResolvers = {
	createPost(obj, args: PostMutationCreatePost, context, info): Promise<Post | null>;
	deletePostById(obj, args: PostMutationDeletePostById, context, info): Promise<boolean>;
	updatePost(obj, args: PostMutationUpdatePost, context, info): Promise<Post | null>;
}

export type AuthorQueryResolvers = {
	readAuthorById(obj, args: AuthorQueryReadAuthorById, context, info): Promise<Author | null>;
	readAuthorByIdPageAfter(obj, args: AuthorQueryReadAuthorByIdPageAfter, context, info): Promise<Author[]>;
	readAuthorByIdPageFrom(obj, args: AuthorQueryReadAuthorByIdPageFrom, context, info): Promise<Author[]>;
	readAuthorByPage(obj, args: AuthorQueryReadAuthorByPage, context, info): Promise<Author[]>;
	readAuthorCount(obj, args, context, info): Promise<number>;
}

export type CategoryQueryResolvers = {
	readCategoryById(obj, args: CategoryQueryReadCategoryById, context, info): Promise<Category | null>;
	readCategoryByIdPageAfter(obj, args: CategoryQueryReadCategoryByIdPageAfter, context, info): Promise<Category[]>;
	readCategoryByIdPageFrom(obj, args: CategoryQueryReadCategoryByIdPageFrom, context, info): Promise<Category[]>;
	readCategoryByPage(obj, args: CategoryQueryReadCategoryByPage, context, info): Promise<Category[]>;
	readCategoryCount(obj, args, context, info): Promise<number>;
}

export type PostQueryResolvers = {
	readPostById(obj, args: PostQueryReadPostById, context, info): Promise<Post | null>;
	readPostByIdPageAfter(obj, args: PostQueryReadPostByIdPageAfter, context, info): Promise<Post[]>;
	readPostByIdPageFrom(obj, args: PostQueryReadPostByIdPageFrom, context, info): Promise<Post[]>;
	readPostByPage(obj, args: PostQueryReadPostByPage, context, info): Promise<Post[]>;
	readPostCount(obj, args, context, info): Promise<number>;
}

export type EntitySubscriptionResolvers = {
	createdAuthor: { resolve(payload: EntitySubscriptionPayload): Author | null };
	createdCategory: { resolve(payload: EntitySubscriptionPayload): Category | null };
	createdPost: { resolve(payload: EntitySubscriptionPayload): Post | null };
	deletedAuthor: { resolve(payload: EntitySubscriptionPayload): SubscriptionEntityDelete | null };
	deletedCategory: { resolve(payload: EntitySubscriptionPayload): SubscriptionEntityDelete | null };
	deletedPost: { resolve(payload: EntitySubscriptionPayload): SubscriptionEntityDelete | null };
	updatedAuthor: { resolve(payload: EntitySubscriptionPayload): Author | null };
	updatedCategory: { resolve(payload: EntitySubscriptionPayload): Category | null };
	updatedPost: { resolve(payload: EntitySubscriptionPayload): Post | null };
}

export type Resolvers = {
	DateTime: typeof GraphQLDateTime;
	Mutation: {
		author(obj, args, context, info): AuthorMutationResolvers;
		category(obj, args, context, info): CategoryMutationResolvers;
		post(obj, args, context, info): PostMutationResolvers;
	};
	AuthorMutation: AuthorMutationResolvers;
	CategoryMutation: CategoryMutationResolvers;
	PostMutation: PostMutationResolvers;
	Query: {
		author(obj, args, context, info): AuthorQueryResolvers;
		category(obj, args, context, info): CategoryQueryResolvers;
		post(obj, args, context, info): PostQueryResolvers;
		getStatistics(obj, args, context, info): Promise<Statistics>;
	};
	AuthorQuery: AuthorQueryResolvers;
	CategoryQuery: CategoryQueryResolvers;
	PostQuery: PostQueryResolvers;
	Subscription: {
		entitySubscription: {
			resolve(payload: EntitySubscription): EntitySubscription;
			subscribe(obj, args, context, info): Promise<AsyncIterator<EntitySubscription>>;
		};
	};
	EntitySubscription: EntitySubscriptionResolvers;
}
