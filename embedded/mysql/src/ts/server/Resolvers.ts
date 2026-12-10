import { PubSub } from 'graphql-subscriptions';

import { PersonMutationResolvers, PersonQueryResolvers, Resolvers } from '../model/GraphQLModel.js';
import { getEntitySubscriptionResolvers, getPersonMutationResolvers, getPersonQueryResolvers } from './EntityResolvers.js';
import { IAppContext } from './AppContext.js';

export default function getResolvers(appContext: IAppContext): Resolvers {
	const pubsub: PubSub = appContext.pubsub;
	const resolvers: Resolvers = {
		Mutation: {
			person: (obj, args, context, info): PersonMutationResolvers => resolvers.PersonMutation
		},
		PersonMutation: getPersonMutationResolvers(appContext),
		Query: {
			person: (obj, args, context, info): PersonQueryResolvers => resolvers.PersonQuery
		},
		PersonQuery: getPersonQueryResolvers(appContext),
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
