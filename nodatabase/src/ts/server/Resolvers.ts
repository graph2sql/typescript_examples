import { GraphQLResolveInfo } from 'graphql';
import { PubSub } from 'graphql-subscriptions';

import { GraphQLDateTime } from 'graphql-scalars';

import { AuthorMutationResolvers, AuthorQueryResolvers, CategoryMutationResolvers, CategoryQueryResolvers, PostMutationResolvers, PostQueryResolvers, Resolvers, Statistics } from '../model/GraphQLModel.js';
import { getAuthorMutationResolvers, getAuthorQueryResolvers, getCategoryMutationResolvers, getCategoryQueryResolvers, getEntitySubscriptionResolvers, getPostMutationResolvers, getPostQueryResolvers } from './EntityResolvers.js';
import { getStatistics } from './CustomResolvers.js';
import { IAppContext } from './AppContext.js';

export interface ResolverContext {
	obj: any;
	context: any;
	info: GraphQLResolveInfo;
}

export default function getResolvers(appContext: IAppContext): Resolvers {
	const pubsub: PubSub = appContext.pubsub;
	const resolvers: Resolvers = {
		DateTime: GraphQLDateTime,
		Mutation: {
			author: (obj, args, context, info): AuthorMutationResolvers => resolvers.AuthorMutation,
			category: (obj, args, context, info): CategoryMutationResolvers => resolvers.CategoryMutation,
			post: (obj, args, context, info): PostMutationResolvers => resolvers.PostMutation
		},
		AuthorMutation: getAuthorMutationResolvers(appContext),
		CategoryMutation: getCategoryMutationResolvers(appContext),
		PostMutation: getPostMutationResolvers(appContext),
		Query: {
			author: (obj, args, context, info): AuthorQueryResolvers => resolvers.AuthorQuery,
			category: (obj, args, context, info): CategoryQueryResolvers => resolvers.CategoryQuery,
			post: (obj, args, context, info): PostQueryResolvers => resolvers.PostQuery,
			getStatistics: async (obj, args, context, info): Promise<Statistics> => {
				const resolverContext: ResolverContext = { obj: obj, context: context, info: info };

				return (await getStatistics(appContext, resolverContext))!;
			},
		},
		AuthorQuery: getAuthorQueryResolvers(appContext),
		CategoryQuery: getCategoryQueryResolvers(appContext),
		PostQuery: getPostQueryResolvers(appContext),
		Subscription: {
			entitySubscription: {
				subscribe: async (obj, args, context, info) => {
					return await pubsub.asyncIterableIterator("EntitySubscription");
				},
				resolve: (payload) => payload
			}
		},
		EntitySubscription: getEntitySubscriptionResolvers(appContext)
	}

	return resolvers;
}
