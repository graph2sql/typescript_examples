import { PubSub } from 'graphql-subscriptions';

import { GraphQLBigInt } from 'graphql-scalars';
import { GraphQLBinary } from '../scalars/CustomScalars.js';
import { GraphQLBit } from '../scalars/CustomScalars.js';
import { GraphQLBox } from '../scalars/CustomScalars.js';
import { GraphQLCIDR } from '../scalars/CustomScalars.js';
import { GraphQLCircle } from '../scalars/CustomScalars.js';
import { GraphQLCurrencyMoney } from '../scalars/CustomScalars.js';
import { GraphQLDate } from 'graphql-scalars';
import { GraphQLIP } from 'graphql-scalars';
import { GraphQLInterval } from '../scalars/CustomScalars.js';
import { GraphQLJSON } from 'graphql-scalars';
import { GraphQLJSONB } from '../scalars/CustomScalars.js';
import { GraphQLLine } from '../scalars/CustomScalars.js';
import { GraphQLLSEG } from '../scalars/CustomScalars.js';
import { GraphQLMAC } from 'graphql-scalars';
import { GraphQLPath } from '../scalars/CustomScalars.js';
import { GraphQLPGPoint } from '../scalars/CustomScalars.js';
import { GraphQLPGPolygon } from '../scalars/CustomScalars.js';
import { GraphQLTime } from '../scalars/CustomScalars.js';
import { GraphQLTimestamp } from 'graphql-scalars';
import { GraphQLTimestampTZ } from '../scalars/CustomScalars.js';
import { GraphQLTimeTZ } from '../scalars/CustomScalars.js';
import { GraphQLUUID } from 'graphql-scalars';
import { GraphQLXML } from '../scalars/CustomScalars.js';

import { PostgresDataTypesMutationResolvers, PostgresDataTypesQueryResolvers, Resolvers } from '../model/GraphQLModel.js';
import { getEntitySubscriptionResolvers, getPostgresDataTypesMutationResolvers, getPostgresDataTypesQueryResolvers } from './EntityResolvers.js';
import { IAppContext } from './AppContext.js';

export default function getResolvers(appContext: IAppContext): Resolvers {
	const pubsub: PubSub = appContext.pubsub;
	const resolvers: Resolvers = {
		BigInt: GraphQLBigInt,
		Binary: GraphQLBinary,
		Bit: GraphQLBit,
		Box: GraphQLBox,
		CIDR: GraphQLCIDR,
		Circle: GraphQLCircle,
		CurrencyMoney: GraphQLCurrencyMoney,
		Date: GraphQLDate,
		INET: GraphQLIP,
		Interval: GraphQLInterval,
		JSON: GraphQLJSON,
		JSONB: GraphQLJSONB,
		Line: GraphQLLine,
		LSEG: GraphQLLSEG,
		MACADDR: GraphQLMAC,
		Path: GraphQLPath,
		PG_Point: GraphQLPGPoint,
		PG_Polygon: GraphQLPGPolygon,
		Time: GraphQLTime,
		Timestamp: GraphQLTimestamp,
		TimestampTZ: GraphQLTimestampTZ,
		TimeTZ: GraphQLTimeTZ,
		UUID: GraphQLUUID,
		XML: GraphQLXML,
		Mutation: {
			postgresDataTypes: (obj, args, context, info): PostgresDataTypesMutationResolvers => resolvers.PostgresDataTypesMutation
		},
		PostgresDataTypesMutation: getPostgresDataTypesMutationResolvers(appContext),
		Query: {
			postgresDataTypes: (obj, args, context, info): PostgresDataTypesQueryResolvers => resolvers.PostgresDataTypesQuery
		},
		PostgresDataTypesQuery: getPostgresDataTypesQueryResolvers(appContext),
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
