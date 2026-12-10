import { cloneDeep } from 'es-toolkit';
import 'dotenv/config';
import { GraphQLDateTime } from 'graphql-scalars';

import { Author, AuthorInput, Category, CategoryInput, EntitySubscription, Post, PostInput, SortOrder, Statistics, SubscriptionEntityDelete } from '../model/GraphQLModel.js';
import { CompleteMutation, CompleteQuery, CompleteSubscription, EmptyMutation, EmptyQuery, EmptySubscription, MutationClient, QueryClient, SubscriptionClient } from './ClientModel.js';
import { GQLMutationResult, GQLQueryResult, GQLSubscriptionResult, GQLSubscriptionSink, Header, executeMutation, executeQuery, executeSubscription, getMutation, getQuery, getSubscription } from './Client.js';

export async function createAuthor(url: string, author: AuthorInput, headers: Header[]): Promise<Author | undefined> {
	const client: MutationClient = cloneDeep(EmptyMutation);

	client.author.createAuthor = cloneDeep(CompleteMutation.author.createAuthor);
	client.__operation = {
		name: "createAuthor",
		arguments: [
			{ argName: "$author", typeName: "AuthorInput!" }
		]
	};

	const gql: string = getMutation(client);
	const args = { author: encodeAuthorInput(author) };
	const result: GQLMutationResult = await executeMutation(url, "createAuthor", gql, args, headers);

	if (result.error != "") {
		throw new Error(result.error);
	}

	if (!result.mutation.author.createAuthor) {
		return undefined;
	}

	return decodeAuthor(result.mutation.author.createAuthor);
}

export async function createCategory(url: string, category: CategoryInput, headers: Header[]): Promise<Category | undefined> {
	const client: MutationClient = cloneDeep(EmptyMutation);

	client.category.createCategory = cloneDeep(CompleteMutation.category.createCategory);
	client.__operation = {
		name: "createCategory",
		arguments: [
			{ argName: "$category", typeName: "CategoryInput!" }
		]
	};

	const gql: string = getMutation(client);
	const args = { category: encodeCategoryInput(category) };
	const result: GQLMutationResult = await executeMutation(url, "createCategory", gql, args, headers);

	if (result.error != "") {
		throw new Error(result.error);
	}

	if (!result.mutation.category.createCategory) {
		return undefined;
	}

	return decodeCategory(result.mutation.category.createCategory);
}

export async function createPost(url: string, post: PostInput, headers: Header[]): Promise<Post | undefined> {
	const client: MutationClient = cloneDeep(EmptyMutation);

	client.post.createPost = cloneDeep(CompleteMutation.post.createPost);
	client.__operation = {
		name: "createPost",
		arguments: [
			{ argName: "$post", typeName: "PostInput!" }
		]
	};

	const gql: string = getMutation(client);
	const args = { post: encodePostInput(post) };
	const result: GQLMutationResult = await executeMutation(url, "createPost", gql, args, headers);

	if (result.error != "") {
		throw new Error(result.error);
	}

	if (!result.mutation.post.createPost) {
		return undefined;
	}

	return decodePost(result.mutation.post.createPost);
}

export function decodeAuthor(args: Author): Author {
	const author: any = cloneDeep(args);

	author.birthDate = GraphQLDateTime.parseValue(author.birthDate);
	author.post = author.post.map(post => {
		post.postDate = GraphQLDateTime.parseValue(post.postDate);
		return post;
	})

	return author;
}

export function decodeCategory(args: Category): Category {
	const category: any = cloneDeep(args);

	category.post = category.post.map(post => {
		post.author.birthDate = GraphQLDateTime.parseValue(post.author.birthDate);
		post.postDate = GraphQLDateTime.parseValue(post.postDate);
		return post;
	})

	return category;
}

export function decodePost(args: Post): Post {
	const post: any = cloneDeep(args);

	post.author.birthDate = GraphQLDateTime.parseValue(post.author.birthDate);
	post.postDate = GraphQLDateTime.parseValue(post.postDate);

	return post;
}

export async function deleteAuthorById(url: string, id: number, headers: Header[]): Promise<boolean> {
	const client: MutationClient = cloneDeep(EmptyMutation);

	client.author.deleteAuthorById = cloneDeep(CompleteMutation.author.deleteAuthorById);
	client.__operation = {
		name: "deleteAuthorById",
		arguments: [
			{ argName: "$id", typeName: "Int!" }
		]
	};

	const gql: string = getMutation(client);
	const args = { id };
	const result: GQLMutationResult = await executeMutation(url, "deleteAuthorById", gql, args, headers);

	if (result.error != "") {
		throw new Error(result.error);
	}

	return result.mutation.author.deleteAuthorById;
}

export async function deleteCategoryById(url: string, id: number, headers: Header[]): Promise<boolean> {
	const client: MutationClient = cloneDeep(EmptyMutation);

	client.category.deleteCategoryById = cloneDeep(CompleteMutation.category.deleteCategoryById);
	client.__operation = {
		name: "deleteCategoryById",
		arguments: [
			{ argName: "$id", typeName: "Int!" }
		]
	};

	const gql: string = getMutation(client);
	const args = { id };
	const result: GQLMutationResult = await executeMutation(url, "deleteCategoryById", gql, args, headers);

	if (result.error != "") {
		throw new Error(result.error);
	}

	return result.mutation.category.deleteCategoryById;
}

export async function deletePostById(url: string, id: number, headers: Header[]): Promise<boolean> {
	const client: MutationClient = cloneDeep(EmptyMutation);

	client.post.deletePostById = cloneDeep(CompleteMutation.post.deletePostById);
	client.__operation = {
		name: "deletePostById",
		arguments: [
			{ argName: "$id", typeName: "Int!" }
		]
	};

	const gql: string = getMutation(client);
	const args = { id };
	const result: GQLMutationResult = await executeMutation(url, "deletePostById", gql, args, headers);

	if (result.error != "") {
		throw new Error(result.error);
	}

	return result.mutation.post.deletePostById;
}

export function encodeAuthorInput(args: AuthorInput): AuthorInput {
	const author: any = cloneDeep(args);

	author.birthDate = GraphQLDateTime.serialize(author.birthDate);
	author.post = author.post.map(post => {
		post.postDate = GraphQLDateTime.serialize(post.postDate);
		return post;
	})

	return author;
}

export function encodeCategoryInput(args: CategoryInput): CategoryInput {
	const category: any = cloneDeep(args);

	category.post = category.post.map(post => {
		post.postDate = GraphQLDateTime.serialize(post.postDate);
		return post;
	})

	return category;
}

export function encodePostInput(args: PostInput): PostInput {
	const post: any = cloneDeep(args);

	post.postDate = GraphQLDateTime.serialize(post.postDate);

	return post;
}

export async function entitySubscription(url: string, headers: Header[], sink: GQLSubscriptionSink): Promise<GQLSubscriptionResult> {
	const client: SubscriptionClient = cloneDeep(EmptySubscription);

	client.entitySubscription = cloneDeep(CompleteSubscription.entitySubscription);
	client.__operation = {
		name: "entitySubscription",
		arguments: []
	};

	const gql: string = getSubscription(client);
	const args = {};
	const result: GQLSubscriptionResult = await executeSubscription(url, gql, args, headers, sink);

	if (result.error != "") {
		throw new Error(result.error);
	}

	return result;
}

export async function getStatistics(url: string, headers: Header[]): Promise<Statistics> {
	const client: QueryClient = cloneDeep(EmptyQuery);

	client.getStatistics = cloneDeep(CompleteQuery.getStatistics);
	client.__operation = {
		name: "getStatistics",
		arguments: []
	};

	const gql: string = getQuery(client);
	const args = {};
	const result: GQLQueryResult = await executeQuery(url, "getStatistics", gql, args, headers);

	if (result.error != "") {
		throw new Error(result.error);
	}

	return result.query.getStatistics;
}

export async function readAuthorById(url: string, id: number, headers: Header[]): Promise<Author | undefined> {
	const client: QueryClient = cloneDeep(EmptyQuery);

	client.author.readAuthorById = cloneDeep(CompleteQuery.author.readAuthorById);
	client.__operation = {
		name: "readAuthorById",
		arguments: [
			{ argName: "$id", typeName: "Int!" }
		]
	};

	const gql: string = getQuery(client);
	const args = { id };
	const result: GQLQueryResult = await executeQuery(url, "readAuthorById", gql, args, headers);

	if (result.error != "") {
		throw new Error(result.error);
	}

	if (!result.query.author.readAuthorById) {
		return undefined;
	}

	return decodeAuthor(result.query.author.readAuthorById);
}

export async function readAuthorByPage(url: string, start: number, limit: number, order: SortOrder[], headers: Header[]): Promise<Author[]> {
	const client: QueryClient = cloneDeep(EmptyQuery);

	client.author.readAuthorByPage = cloneDeep(CompleteQuery.author.readAuthorByPage);
	client.__operation = {
		name: "readAuthorByPage",
		arguments: [
			{ argName: "$start", typeName: "Int!" },
			{ argName: "$limit", typeName: "Int!" },
			{ argName: "$order", typeName: "[SortOrder!]!" }
		]
	};

	const gql: string = getQuery(client);
	const args = { start, limit, order };
	const result: GQLQueryResult = await executeQuery(url, "readAuthorByPage", gql, args, headers);

	if (result.error != "") {
		throw new Error(result.error);
	}

	return result.query.author.readAuthorByPage.map(value => decodeAuthor(value));
}

export async function readAuthorCount(url: string, headers: Header[]): Promise<number> {
	const client: QueryClient = cloneDeep(EmptyQuery);

	client.author.readAuthorCount = cloneDeep(CompleteQuery.author.readAuthorCount);
	client.__operation = {
		name: "readAuthorCount",
		arguments: []
	};

	const gql: string = getQuery(client);
	const args = {};
	const result: GQLQueryResult = await executeQuery(url, "readAuthorCount", gql, args, headers);

	if (result.error != "") {
		throw new Error(result.error);
	}

	return result.query.author.readAuthorCount;
}

export async function readCategoryById(url: string, id: number, headers: Header[]): Promise<Category | undefined> {
	const client: QueryClient = cloneDeep(EmptyQuery);

	client.category.readCategoryById = cloneDeep(CompleteQuery.category.readCategoryById);
	client.__operation = {
		name: "readCategoryById",
		arguments: [
			{ argName: "$id", typeName: "Int!" }
		]
	};

	const gql: string = getQuery(client);
	const args = { id };
	const result: GQLQueryResult = await executeQuery(url, "readCategoryById", gql, args, headers);

	if (result.error != "") {
		throw new Error(result.error);
	}

	if (!result.query.category.readCategoryById) {
		return undefined;
	}

	return decodeCategory(result.query.category.readCategoryById);
}

export async function readCategoryByPage(url: string, start: number, limit: number, order: SortOrder[], headers: Header[]): Promise<Category[]> {
	const client: QueryClient = cloneDeep(EmptyQuery);

	client.category.readCategoryByPage = cloneDeep(CompleteQuery.category.readCategoryByPage);
	client.__operation = {
		name: "readCategoryByPage",
		arguments: [
			{ argName: "$start", typeName: "Int!" },
			{ argName: "$limit", typeName: "Int!" },
			{ argName: "$order", typeName: "[SortOrder!]!" }
		]
	};

	const gql: string = getQuery(client);
	const args = { start, limit, order };
	const result: GQLQueryResult = await executeQuery(url, "readCategoryByPage", gql, args, headers);

	if (result.error != "") {
		throw new Error(result.error);
	}

	return result.query.category.readCategoryByPage.map(value => decodeCategory(value));
}

export async function readCategoryCount(url: string, headers: Header[]): Promise<number> {
	const client: QueryClient = cloneDeep(EmptyQuery);

	client.category.readCategoryCount = cloneDeep(CompleteQuery.category.readCategoryCount);
	client.__operation = {
		name: "readCategoryCount",
		arguments: []
	};

	const gql: string = getQuery(client);
	const args = {};
	const result: GQLQueryResult = await executeQuery(url, "readCategoryCount", gql, args, headers);

	if (result.error != "") {
		throw new Error(result.error);
	}

	return result.query.category.readCategoryCount;
}

export async function readPostById(url: string, id: number, headers: Header[]): Promise<Post | undefined> {
	const client: QueryClient = cloneDeep(EmptyQuery);

	client.post.readPostById = cloneDeep(CompleteQuery.post.readPostById);
	client.__operation = {
		name: "readPostById",
		arguments: [
			{ argName: "$id", typeName: "Int!" }
		]
	};

	const gql: string = getQuery(client);
	const args = { id };
	const result: GQLQueryResult = await executeQuery(url, "readPostById", gql, args, headers);

	if (result.error != "") {
		throw new Error(result.error);
	}

	if (!result.query.post.readPostById) {
		return undefined;
	}

	return decodePost(result.query.post.readPostById);
}

export async function readPostByPage(url: string, start: number, limit: number, order: SortOrder[], headers: Header[]): Promise<Post[]> {
	const client: QueryClient = cloneDeep(EmptyQuery);

	client.post.readPostByPage = cloneDeep(CompleteQuery.post.readPostByPage);
	client.__operation = {
		name: "readPostByPage",
		arguments: [
			{ argName: "$start", typeName: "Int!" },
			{ argName: "$limit", typeName: "Int!" },
			{ argName: "$order", typeName: "[SortOrder!]!" }
		]
	};

	const gql: string = getQuery(client);
	const args = { start, limit, order };
	const result: GQLQueryResult = await executeQuery(url, "readPostByPage", gql, args, headers);

	if (result.error != "") {
		throw new Error(result.error);
	}

	return result.query.post.readPostByPage.map(value => decodePost(value));
}

export async function readPostCount(url: string, headers: Header[]): Promise<number> {
	const client: QueryClient = cloneDeep(EmptyQuery);

	client.post.readPostCount = cloneDeep(CompleteQuery.post.readPostCount);
	client.__operation = {
		name: "readPostCount",
		arguments: []
	};

	const gql: string = getQuery(client);
	const args = {};
	const result: GQLQueryResult = await executeQuery(url, "readPostCount", gql, args, headers);

	if (result.error != "") {
		throw new Error(result.error);
	}

	return result.query.post.readPostCount;
}

export async function updateAuthor(url: string, author: AuthorInput, headers: Header[]): Promise<Author | undefined> {
	const client: MutationClient = cloneDeep(EmptyMutation);

	client.author.updateAuthor = cloneDeep(CompleteMutation.author.updateAuthor);
	client.__operation = {
		name: "updateAuthor",
		arguments: [
			{ argName: "$author", typeName: "AuthorInput!" }
		]
	};

	const gql: string = getMutation(client);
	const args = { author: encodeAuthorInput(author) };
	const result: GQLMutationResult = await executeMutation(url, "updateAuthor", gql, args, headers);

	if (result.error != "") {
		throw new Error(result.error);
	}

	if (!result.mutation.author.updateAuthor) {
		return undefined;
	}

	return decodeAuthor(result.mutation.author.updateAuthor);
}

export async function updateCategory(url: string, category: CategoryInput, headers: Header[]): Promise<Category | undefined> {
	const client: MutationClient = cloneDeep(EmptyMutation);

	client.category.updateCategory = cloneDeep(CompleteMutation.category.updateCategory);
	client.__operation = {
		name: "updateCategory",
		arguments: [
			{ argName: "$category", typeName: "CategoryInput!" }
		]
	};

	const gql: string = getMutation(client);
	const args = { category: encodeCategoryInput(category) };
	const result: GQLMutationResult = await executeMutation(url, "updateCategory", gql, args, headers);

	if (result.error != "") {
		throw new Error(result.error);
	}

	if (!result.mutation.category.updateCategory) {
		return undefined;
	}

	return decodeCategory(result.mutation.category.updateCategory);
}

export async function updatePost(url: string, post: PostInput, headers: Header[]): Promise<Post | undefined> {
	const client: MutationClient = cloneDeep(EmptyMutation);

	client.post.updatePost = cloneDeep(CompleteMutation.post.updatePost);
	client.__operation = {
		name: "updatePost",
		arguments: [
			{ argName: "$post", typeName: "PostInput!" }
		]
	};

	const gql: string = getMutation(client);
	const args = { post: encodePostInput(post) };
	const result: GQLMutationResult = await executeMutation(url, "updatePost", gql, args, headers);

	if (result.error != "") {
		throw new Error(result.error);
	}

	if (!result.mutation.post.updatePost) {
		return undefined;
	}

	return decodePost(result.mutation.post.updatePost);
}

