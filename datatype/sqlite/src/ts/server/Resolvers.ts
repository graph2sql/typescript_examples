import { PubSub } from 'graphql-subscriptions';

import { GraphQLBigInt } from 'graphql-scalars';
import { GraphQLBlob } from '../scalars/CustomScalars.js';
import { GraphQLDate } from 'graphql-scalars';
import { GraphQLDateTime } from 'graphql-scalars';

import { Resolvers, SqLite3DataTypesMutationResolvers, SqLite3DataTypesQueryResolvers } from '../model/GraphQLModel.js';
import { getEntitySubscriptionResolvers, getSqLite3DataTypesMutationResolvers, getSqLite3DataTypesQueryResolvers } from './EntityResolvers.js';
import { IAppContext } from './AppContext.js';

export default function getResolvers(appContext: IAppContext): Resolvers {
	const pubsub: PubSub = appContext.pubsub;
	const resolvers: Resolvers = {
		BigInt: GraphQLBigInt,
		Blob: GraphQLBlob,
		Date: GraphQLDate,
		DateTime: GraphQLDateTime,
		Mutation: {
			sqLite3DataTypes: (obj, args, context, info): SqLite3DataTypesMutationResolvers => resolvers.SqLite3DataTypesMutation
		},
		SqLite3DataTypesMutation: getSqLite3DataTypesMutationResolvers(appContext),
		Query: {
			sqLite3DataTypes: (obj, args, context, info): SqLite3DataTypesQueryResolvers => resolvers.SqLite3DataTypesQuery
		},
		SqLite3DataTypesQuery: getSqLite3DataTypesQueryResolvers(appContext),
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
