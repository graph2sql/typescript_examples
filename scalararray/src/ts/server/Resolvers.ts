import { PersonMutationResolvers, PersonQueryResolvers, Resolvers } from '../model/GraphQLModel.js';
import { getPersonMutationResolvers, getPersonQueryResolvers } from './EntityResolvers.js';
import { IAppContext } from './AppContext.js';

export default function getResolvers(appContext: IAppContext): Resolvers {
	const resolvers: Resolvers = {
		Mutation: {
			person: (obj, args, context, info): PersonMutationResolvers => resolvers.PersonMutation
		},
		PersonMutation: getPersonMutationResolvers(appContext),
		Query: {
			person: (obj, args, context, info): PersonQueryResolvers => resolvers.PersonQuery
		},
		PersonQuery: getPersonQueryResolvers(appContext),
	}

	return resolvers;
}
