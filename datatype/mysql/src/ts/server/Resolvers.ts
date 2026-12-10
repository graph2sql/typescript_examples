import { PubSub } from 'graphql-subscriptions';

import { GraphQLBigInt } from 'graphql-scalars';
import { GraphQLBinary } from '../scalars/CustomScalars.js';
import { GraphQLBit } from '../scalars/CustomScalars.js';
import { GraphQLBlob } from '../scalars/CustomScalars.js';
import { GraphQLDate } from 'graphql-scalars';
import { GraphQLDateTime } from 'graphql-scalars';
import { Geometry } from '../scalars/CustomScalars.js';
import { GeometryCollection } from '../scalars/CustomScalars.js';
import { GraphQLJSON } from 'graphql-scalars';
import { LineString } from '../scalars/CustomScalars.js';
import { MultiLineString } from '../scalars/CustomScalars.js';
import { MultiPoint } from '../scalars/CustomScalars.js';
import { MultiPolygon } from '../scalars/CustomScalars.js';
import { Point } from '../scalars/CustomScalars.js';
import { Polygon } from '../scalars/CustomScalars.js';
import { GraphQLTime } from '../scalars/CustomScalars.js';
import { GraphQLTimestamp } from 'graphql-scalars';
import { GraphQLYear } from '../scalars/CustomScalars.js';

import { MySqlDataTypesMutationResolvers, MySqlDataTypesQueryResolvers, Resolvers } from '../model/GraphQLModel.js';
import { getEntitySubscriptionResolvers, getMySqlDataTypesMutationResolvers, getMySqlDataTypesQueryResolvers } from './EntityResolvers.js';
import { IAppContext } from './AppContext.js';

export default function getResolvers(appContext: IAppContext): Resolvers {
	const pubsub: PubSub = appContext.pubsub;
	const resolvers: Resolvers = {
		BigInt: GraphQLBigInt,
		Binary: GraphQLBinary,
		Bit: GraphQLBit,
		Blob: GraphQLBlob,
		Date: GraphQLDate,
		DateTime: GraphQLDateTime,
		Geometry: Geometry,
		GeometryCollection: GeometryCollection,
		JSON: GraphQLJSON,
		LineString: LineString,
		MultiLineString: MultiLineString,
		MultiPoint: MultiPoint,
		MultiPolygon: MultiPolygon,
		Point: Point,
		Polygon: Polygon,
		Time: GraphQLTime,
		Timestamp: GraphQLTimestamp,
		Year: GraphQLYear,
		Mutation: {
			mySqlDataTypes: (obj, args, context, info): MySqlDataTypesMutationResolvers => resolvers.MySqlDataTypesMutation
		},
		MySqlDataTypesMutation: getMySqlDataTypesMutationResolvers(appContext),
		Query: {
			mySqlDataTypes: (obj, args, context, info): MySqlDataTypesQueryResolvers => resolvers.MySqlDataTypesQuery
		},
		MySqlDataTypesQuery: getMySqlDataTypesQueryResolvers(appContext),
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
