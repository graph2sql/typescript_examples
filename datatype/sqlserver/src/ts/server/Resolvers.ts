import { PubSub } from 'graphql-subscriptions';

import { GraphQLBigInt } from 'graphql-scalars';
import { GraphQLBinary } from '../scalars/CustomScalars.js';
import { GraphQLDate } from 'graphql-scalars';
import { GraphQLDateTime } from 'graphql-scalars';
import { GraphQLGeography } from '../scalars/CustomScalars.js';
import { GeometryCollection } from '../scalars/CustomScalars.js';
import { GraphQLHierarchyID } from '../scalars/CustomScalars.js';
import { GraphQLImage } from '../scalars/CustomScalars.js';
import { GraphQLMoney } from '../scalars/CustomScalars.js';
import { GraphQLRowVersion } from '../scalars/CustomScalars.js';
import { GraphQLTime } from '../scalars/CustomScalars.js';
import { GraphQLUUID } from 'graphql-scalars';
import { GraphQLXML } from '../scalars/CustomScalars.js';

import { Resolvers, SqlServerDataTypesMutationResolvers, SqlServerDataTypesQueryResolvers } from '../model/GraphQLModel.js';
import { getEntitySubscriptionResolvers, getSqlServerDataTypesMutationResolvers, getSqlServerDataTypesQueryResolvers } from './EntityResolvers.js';
import { IAppContext } from './AppContext.js';

export default function getResolvers(appContext: IAppContext): Resolvers {
	const pubsub: PubSub = appContext.pubsub;
	const resolvers: Resolvers = {
		BigInt: GraphQLBigInt,
		Binary: GraphQLBinary,
		Date: GraphQLDate,
		DateTime: GraphQLDateTime,
		Geography: GraphQLGeography,
		GeometryCollection: GeometryCollection,
		HierarchyID: GraphQLHierarchyID,
		Image: GraphQLImage,
		MONEY: GraphQLMoney,
		RowVersion: GraphQLRowVersion,
		Time: GraphQLTime,
		UUID: GraphQLUUID,
		XML: GraphQLXML,
		Mutation: {
			sqlServerDataTypes: (obj, args, context, info): SqlServerDataTypesMutationResolvers => resolvers.SqlServerDataTypesMutation
		},
		SqlServerDataTypesMutation: getSqlServerDataTypesMutationResolvers(appContext),
		Query: {
			sqlServerDataTypes: (obj, args, context, info): SqlServerDataTypesQueryResolvers => resolvers.SqlServerDataTypesQuery
		},
		SqlServerDataTypesQuery: getSqlServerDataTypesQueryResolvers(appContext),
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
