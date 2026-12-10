import { PubSub } from 'graphql-subscriptions';

import { GraphQLBinary } from '../scalars/CustomScalars.js';
import { GraphQLBlob } from '../scalars/CustomScalars.js';
import { GraphQLDate } from 'graphql-scalars';
import { GraphQLTimestamp } from 'graphql-scalars';
import { GraphQLTimestampTZ } from '../scalars/CustomScalars.js';

import { OracleDataTypesMutationResolvers, OracleDataTypesQueryResolvers, Resolvers } from '../model/GraphQLModel.js';
import { getEntitySubscriptionResolvers, getOracleDataTypesMutationResolvers, getOracleDataTypesQueryResolvers } from './EntityResolvers.js';
import { IAppContext } from './AppContext.js';

export default function getResolvers(appContext: IAppContext): Resolvers {
	const pubsub: PubSub = appContext.pubsub;
	const resolvers: Resolvers = {
		Binary: GraphQLBinary,
		Blob: GraphQLBlob,
		Date: GraphQLDate,
		Timestamp: GraphQLTimestamp,
		TimestampTZ: GraphQLTimestampTZ,
		Mutation: {
			oracleDataTypes: (obj, args, context, info): OracleDataTypesMutationResolvers => resolvers.OracleDataTypesMutation
		},
		OracleDataTypesMutation: getOracleDataTypesMutationResolvers(appContext),
		Query: {
			oracleDataTypes: (obj, args, context, info): OracleDataTypesQueryResolvers => resolvers.OracleDataTypesQuery
		},
		OracleDataTypesQuery: getOracleDataTypesQueryResolvers(appContext),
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
