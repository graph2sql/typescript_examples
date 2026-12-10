import { PubSub } from 'graphql-subscriptions';

import { Author, AuthorMutationCreateAuthor, AuthorMutationDeleteAuthorById, AuthorMutationResolvers, AuthorMutationUpdateAuthor, AuthorQueryReadAuthorById, AuthorQueryReadAuthorByIdPageAfter, AuthorQueryReadAuthorByIdPageFrom, AuthorQueryReadAuthorByPage, AuthorQueryResolvers, Category, CategoryMutationCreateCategory, CategoryMutationDeleteCategoryById, CategoryMutationResolvers, CategoryMutationUpdateCategory, CategoryQueryReadCategoryById, CategoryQueryReadCategoryByIdPageAfter, CategoryQueryReadCategoryByIdPageFrom, CategoryQueryReadCategoryByPage, CategoryQueryResolvers, EntitySubscriptionPayload, EntitySubscriptionResolvers, Post, PostMutationCreatePost, PostMutationDeletePostById, PostMutationResolvers, PostMutationUpdatePost, PostQueryReadPostById, PostQueryReadPostByIdPageAfter, PostQueryReadPostByIdPageFrom, PostQueryReadPostByPage, PostQueryResolvers, SubscriptionAction, SubscriptionEntityDelete } from '../model/GraphQLModel.js';
import { createAuthor, createCategory, createPost, deleteAuthorById, deleteCategoryById, deletePostById, readAuthorById, readAuthorByIdPageAfter, readAuthorByIdPageFrom, readAuthorByPage, readAuthorCount, readCategoryById, readCategoryByIdPageAfter, readCategoryByIdPageFrom, readCategoryByPage, readCategoryCount, readPostById, readPostByIdPageAfter, readPostByIdPageFrom, readPostByPage, readPostCount, updateAuthor, updateCategory, updatePost } from './CustomResolvers.js';
import { ResolverContext } from './Resolvers.js';
import { IAppContext } from './AppContext.js';

export function getAuthorMutationResolvers(appContext: IAppContext): AuthorMutationResolvers {
	const pubsub: PubSub = appContext.pubsub;

	return {
		createAuthor: async (obj, args: AuthorMutationCreateAuthor, context, info): Promise<Author | null> => {
			const resolverContext: ResolverContext = { obj: obj, context: context, info: info };
			const author: Author | null = await createAuthor(appContext, args, resolverContext);

			if (author) {
				pubsub.publish("EntitySubscription", { entity: "Author", action: SubscriptionAction.created, data: author });
			}
			return author;
		},
		deleteAuthorById: async (obj, args: AuthorMutationDeleteAuthorById, context, info): Promise<boolean> => {
			const resolverContext: ResolverContext = { obj: obj, context: context, info: info };
			const rowsDeleted: number = await deleteAuthorById(appContext, args, resolverContext);

			if (rowsDeleted > 0) {
				pubsub.publish("EntitySubscription", { entity: "Author", action: SubscriptionAction.deleted, data: { entity: "Author", rowsDeleted: rowsDeleted } });
			}
			return rowsDeleted > 0;
		},
		updateAuthor: async (obj, args: AuthorMutationUpdateAuthor, context, info): Promise<Author | null> => {
			const resolverContext: ResolverContext = { obj: obj, context: context, info: info };
			const author: Author | null = await updateAuthor(appContext, args, resolverContext);

			if (author) {
				pubsub.publish("EntitySubscription", { entity: "Author", action: SubscriptionAction.updated, data: author });
			}
			return author;
		},
	};
}

export function getCategoryMutationResolvers(appContext: IAppContext): CategoryMutationResolvers {
	const pubsub: PubSub = appContext.pubsub;

	return {
		createCategory: async (obj, args: CategoryMutationCreateCategory, context, info): Promise<Category | null> => {
			const resolverContext: ResolverContext = { obj: obj, context: context, info: info };
			const category: Category | null = await createCategory(appContext, args, resolverContext);

			if (category) {
				pubsub.publish("EntitySubscription", { entity: "Category", action: SubscriptionAction.created, data: category });
			}
			return category;
		},
		deleteCategoryById: async (obj, args: CategoryMutationDeleteCategoryById, context, info): Promise<boolean> => {
			const resolverContext: ResolverContext = { obj: obj, context: context, info: info };
			const rowsDeleted: number = await deleteCategoryById(appContext, args, resolverContext);

			if (rowsDeleted > 0) {
				pubsub.publish("EntitySubscription", { entity: "Category", action: SubscriptionAction.deleted, data: { entity: "Category", rowsDeleted: rowsDeleted } });
			}
			return rowsDeleted > 0;
		},
		updateCategory: async (obj, args: CategoryMutationUpdateCategory, context, info): Promise<Category | null> => {
			const resolverContext: ResolverContext = { obj: obj, context: context, info: info };
			const category: Category | null = await updateCategory(appContext, args, resolverContext);

			if (category) {
				pubsub.publish("EntitySubscription", { entity: "Category", action: SubscriptionAction.updated, data: category });
			}
			return category;
		},
	};
}

export function getPostMutationResolvers(appContext: IAppContext): PostMutationResolvers {
	const pubsub: PubSub = appContext.pubsub;

	return {
		createPost: async (obj, args: PostMutationCreatePost, context, info): Promise<Post | null> => {
			const resolverContext: ResolverContext = { obj: obj, context: context, info: info };
			const post: Post | null = await createPost(appContext, args, resolverContext);

			if (post) {
				pubsub.publish("EntitySubscription", { entity: "Post", action: SubscriptionAction.created, data: post });
			}
			return post;
		},
		deletePostById: async (obj, args: PostMutationDeletePostById, context, info): Promise<boolean> => {
			const resolverContext: ResolverContext = { obj: obj, context: context, info: info };
			const rowsDeleted: number = await deletePostById(appContext, args, resolverContext);

			if (rowsDeleted > 0) {
				pubsub.publish("EntitySubscription", { entity: "Post", action: SubscriptionAction.deleted, data: { entity: "Post", rowsDeleted: rowsDeleted } });
			}
			return rowsDeleted > 0;
		},
		updatePost: async (obj, args: PostMutationUpdatePost, context, info): Promise<Post | null> => {
			const resolverContext: ResolverContext = { obj: obj, context: context, info: info };
			const post: Post | null = await updatePost(appContext, args, resolverContext);

			if (post) {
				pubsub.publish("EntitySubscription", { entity: "Post", action: SubscriptionAction.updated, data: post });
			}
			return post;
		},
	};
}

export function getAuthorQueryResolvers(appContext: IAppContext): AuthorQueryResolvers {

	return {
		readAuthorById: async (obj, args: AuthorQueryReadAuthorById, context, info): Promise<Author | null> => {
			const resolverContext: ResolverContext = { obj: obj, context: context, info: info };
			return await readAuthorById(appContext, args, resolverContext);
		},
		readAuthorByIdPageAfter: async (obj, args: AuthorQueryReadAuthorByIdPageAfter, context, info): Promise<Author[]> => {
			const resolverContext: ResolverContext = { obj: obj, context: context, info: info };
			return await readAuthorByIdPageAfter(appContext, args, resolverContext);
		},
		readAuthorByIdPageFrom: async (obj, args: AuthorQueryReadAuthorByIdPageFrom, context, info): Promise<Author[]> => {
			const resolverContext: ResolverContext = { obj: obj, context: context, info: info };
			return await readAuthorByIdPageFrom(appContext, args, resolverContext);
		},
		readAuthorByPage: async (obj, args: AuthorQueryReadAuthorByPage, context, info): Promise<Author[]> => {
			const resolverContext: ResolverContext = { obj: obj, context: context, info: info };
			return await readAuthorByPage(appContext, args, resolverContext);
		},
		readAuthorCount: async (obj, args, context, info): Promise<number> => {
			const resolverContext: ResolverContext = { obj: obj, context: context, info: info };
			return await readAuthorCount(appContext, resolverContext);
		},
	};
}

export function getCategoryQueryResolvers(appContext: IAppContext): CategoryQueryResolvers {

	return {
		readCategoryById: async (obj, args: CategoryQueryReadCategoryById, context, info): Promise<Category | null> => {
			const resolverContext: ResolverContext = { obj: obj, context: context, info: info };
			return await readCategoryById(appContext, args, resolverContext);
		},
		readCategoryByIdPageAfter: async (obj, args: CategoryQueryReadCategoryByIdPageAfter, context, info): Promise<Category[]> => {
			const resolverContext: ResolverContext = { obj: obj, context: context, info: info };
			return await readCategoryByIdPageAfter(appContext, args, resolverContext);
		},
		readCategoryByIdPageFrom: async (obj, args: CategoryQueryReadCategoryByIdPageFrom, context, info): Promise<Category[]> => {
			const resolverContext: ResolverContext = { obj: obj, context: context, info: info };
			return await readCategoryByIdPageFrom(appContext, args, resolverContext);
		},
		readCategoryByPage: async (obj, args: CategoryQueryReadCategoryByPage, context, info): Promise<Category[]> => {
			const resolverContext: ResolverContext = { obj: obj, context: context, info: info };
			return await readCategoryByPage(appContext, args, resolverContext);
		},
		readCategoryCount: async (obj, args, context, info): Promise<number> => {
			const resolverContext: ResolverContext = { obj: obj, context: context, info: info };
			return await readCategoryCount(appContext, resolverContext);
		},
	};
}

export function getPostQueryResolvers(appContext: IAppContext): PostQueryResolvers {

	return {
		readPostById: async (obj, args: PostQueryReadPostById, context, info): Promise<Post | null> => {
			const resolverContext: ResolverContext = { obj: obj, context: context, info: info };
			return await readPostById(appContext, args, resolverContext);
		},
		readPostByIdPageAfter: async (obj, args: PostQueryReadPostByIdPageAfter, context, info): Promise<Post[]> => {
			const resolverContext: ResolverContext = { obj: obj, context: context, info: info };
			return await readPostByIdPageAfter(appContext, args, resolverContext);
		},
		readPostByIdPageFrom: async (obj, args: PostQueryReadPostByIdPageFrom, context, info): Promise<Post[]> => {
			const resolverContext: ResolverContext = { obj: obj, context: context, info: info };
			return await readPostByIdPageFrom(appContext, args, resolverContext);
		},
		readPostByPage: async (obj, args: PostQueryReadPostByPage, context, info): Promise<Post[]> => {
			const resolverContext: ResolverContext = { obj: obj, context: context, info: info };
			return await readPostByPage(appContext, args, resolverContext);
		},
		readPostCount: async (obj, args, context, info): Promise<number> => {
			const resolverContext: ResolverContext = { obj: obj, context: context, info: info };
			return await readPostCount(appContext, resolverContext);
		},
	};
}

export function getEntitySubscriptionResolvers(appContext: IAppContext): EntitySubscriptionResolvers {

	return {
		createdAuthor: {
			resolve: (payload: EntitySubscriptionPayload): Author | null => {
				return payload.entity === "Author" && payload.action === SubscriptionAction.created ? payload.data as Author : null;
			}
		},
		createdCategory: {
			resolve: (payload: EntitySubscriptionPayload): Category | null => {
				return payload.entity === "Category" && payload.action === SubscriptionAction.created ? payload.data as Category : null;
			}
		},
		createdPost: {
			resolve: (payload: EntitySubscriptionPayload): Post | null => {
				return payload.entity === "Post" && payload.action === SubscriptionAction.created ? payload.data as Post : null;
			}
		},
		deletedAuthor: {
			resolve: (payload: EntitySubscriptionPayload): SubscriptionEntityDelete | null => {
				return payload.entity === "Author" && payload.action === SubscriptionAction.deleted ? payload.data as SubscriptionEntityDelete : null;
			}
		},
		deletedCategory: {
			resolve: (payload: EntitySubscriptionPayload): SubscriptionEntityDelete | null => {
				return payload.entity === "Category" && payload.action === SubscriptionAction.deleted ? payload.data as SubscriptionEntityDelete : null;
			}
		},
		deletedPost: {
			resolve: (payload: EntitySubscriptionPayload): SubscriptionEntityDelete | null => {
				return payload.entity === "Post" && payload.action === SubscriptionAction.deleted ? payload.data as SubscriptionEntityDelete : null;
			}
		},
		updatedAuthor: {
			resolve: (payload: EntitySubscriptionPayload): Author | null => {
				return payload.entity === "Author" && payload.action === SubscriptionAction.updated ? payload.data as Author : null;
			}
		},
		updatedCategory: {
			resolve: (payload: EntitySubscriptionPayload): Category | null => {
				return payload.entity === "Category" && payload.action === SubscriptionAction.updated ? payload.data as Category : null;
			}
		},
		updatedPost: {
			resolve: (payload: EntitySubscriptionPayload): Post | null => {
				return payload.entity === "Post" && payload.action === SubscriptionAction.updated ? payload.data as Post : null;
			}
		}
	}
}

