import { GraphQLResolveInfo } from 'graphql';
import { MutationLogin, MutationRegister, MutationUpdatePassword, Resolvers, User, UserMutationResolvers, UserQueryResolvers } from '../model/GraphQLModel.js';
import { getUserMutationResolvers, getUserQueryResolvers } from './EntityResolvers.js';
import { login, logout, register, updatePassword } from './CustomResolvers.js';
import { IAppContext } from './AppContext.js';

export interface ResolverContext {
	obj: any;
	context: any;
	info: GraphQLResolveInfo;
}

export default function getResolvers(appContext: IAppContext): Resolvers {
	const resolvers: Resolvers = {
		Mutation: {
			login: async (obj, args: MutationLogin, context, info): Promise<string> => {
				const resolverContext: ResolverContext = { obj: obj, context: context, info: info };

				return await login(appContext, args, resolverContext);
			},
			logout: async (obj, args, context, info): Promise<boolean> => {
				const resolverContext: ResolverContext = { obj: obj, context: context, info: info };

				return await logout(appContext, resolverContext);
			},
			register: async (obj, args: MutationRegister, context, info): Promise<User> => {
				const resolverContext: ResolverContext = { obj: obj, context: context, info: info };

				return (await register(appContext, args, resolverContext))!;
			},
			updatePassword: async (obj, args: MutationUpdatePassword, context, info): Promise<string> => {
				const resolverContext: ResolverContext = { obj: obj, context: context, info: info };

				return await updatePassword(appContext, args, resolverContext);
			},
			user: (obj, args, context, info): UserMutationResolvers => resolvers.UserMutation
		},
		UserMutation: getUserMutationResolvers(appContext),
		Query: {
			user: (obj, args, context, info): UserQueryResolvers => resolvers.UserQuery
		},
		UserQuery: getUserQueryResolvers(appContext),
	}

	return resolvers;
}
