import { GraphQLResolveInfo } from 'graphql';
import { PubSub } from 'graphql-subscriptions';

import { CredentialsMutationResolvers, CredentialsQueryResolvers, Message, MessageMutationResolvers, MessageQueryResolvers, MutationLogin, MutationRegister, MutationSendMessage, QueryGetMessageById, Resolvers, User, UserMutationResolvers, UserQueryResolvers } from '../model/GraphQLModel.js';
import { getCredentialsMutationResolvers, getCredentialsQueryResolvers, getEntitySubscriptionResolvers, getMessageMutationResolvers, getMessageQueryResolvers, getUserMutationResolvers, getUserQueryResolvers } from './EntityResolvers.js';
import { getMessageById, login, logout, register, sendMessage } from './CustomResolvers.js';
import { IAppContext } from './AppContext.js';

export interface ResolverContext {
	obj: any;
	context: any;
	info: GraphQLResolveInfo;
}

export default function getResolvers(appContext: IAppContext): Resolvers {
	const pubsub: PubSub = appContext.pubsub;
	const resolvers: Resolvers = {
		Mutation: {
			credentials: (obj, args, context, info): CredentialsMutationResolvers => resolvers.CredentialsMutation,
			login: async (obj, args: MutationLogin, context, info): Promise<string> => {
				const resolverContext: ResolverContext = { obj: obj, context: context, info: info };

				return await login(appContext, args, resolverContext);
			},
			logout: async (obj, args, context, info): Promise<boolean> => {
				const resolverContext: ResolverContext = { obj: obj, context: context, info: info };

				return await logout(appContext, resolverContext);
			},
			message: (obj, args, context, info): MessageMutationResolvers => resolvers.MessageMutation,
			register: async (obj, args: MutationRegister, context, info): Promise<User> => {
				const resolverContext: ResolverContext = { obj: obj, context: context, info: info };

				return (await register(appContext, args, resolverContext))!;
			},
			sendMessage: async (obj, args: MutationSendMessage, context, info): Promise<Message> => {
				const resolverContext: ResolverContext = { obj: obj, context: context, info: info };

				return (await sendMessage(appContext, args, resolverContext))!;
			},
			user: (obj, args, context, info): UserMutationResolvers => resolvers.UserMutation
		},
		CredentialsMutation: getCredentialsMutationResolvers(appContext),
		MessageMutation: getMessageMutationResolvers(appContext),
		UserMutation: getUserMutationResolvers(appContext),
		Query: {
			credentials: (obj, args, context, info): CredentialsQueryResolvers => resolvers.CredentialsQuery,
			message: (obj, args, context, info): MessageQueryResolvers => resolvers.MessageQuery,
			getMessageById: async (obj, args: QueryGetMessageById, context, info): Promise<Message> => {
				const resolverContext: ResolverContext = { obj: obj, context: context, info: info };

				return (await getMessageById(appContext, args, resolverContext))!;
			},
			user: (obj, args, context, info): UserQueryResolvers => resolvers.UserQuery
		},
		CredentialsQuery: getCredentialsQueryResolvers(appContext),
		MessageQuery: getMessageQueryResolvers(appContext),
		UserQuery: getUserQueryResolvers(appContext),
		Subscription: {
			entitySubscription: {
				subscribe: async (obj, args, context, info) => {
					return await pubsub.asyncIterableIterator("EntitySubscription");
				},
				resolve: (payload) => payload
			},
			messageListener: {
				resolve: (payload: Message): Message => payload,
				subscribe: async (obj, args, context, info) => {
					return await pubsub.asyncIterableIterator("messageListener");
				}
			}
		},
		EntitySubscription: getEntitySubscriptionResolvers(appContext)
	}

	return resolvers;
}
