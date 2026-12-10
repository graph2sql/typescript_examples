import { IAppContext } from './AppContext.js';
import { Resolvers } from '../model/GraphQLModel.js';

export const Forbidden = "Forbidden";

export interface IAuthenticate {
	authenticate(request, email: string, password: string): Promise<string>;
	getUser(request): Promise<string>;
	hasRoles(request, roleMap: Map<string, string>): Promise<boolean>;
	isAuthenticated(request, headers): Promise<boolean>;
	isAuthenticatedUser(request, email: string): Promise<boolean>;
	logout(request): Promise<boolean>;
}

export class DefaultSecurityAuthenticator implements IAuthenticate {
	public authenticate(request, email: string, password: string): Promise<string> { return Promise.resolve(""); }
	public getUser(request): Promise<string> { return Promise.resolve(""); }
	public hasRoles(request, roleMap: Map<string, string>): Promise<boolean> { return Promise.resolve(false); }
	public isAuthenticated(request, headers): Promise<boolean> { return Promise.resolve(false); }
	public isAuthenticatedUser(request, email: string): Promise<boolean> { return Promise.resolve(false); }
	public logout(request): Promise<boolean> { return Promise.resolve(false); }
}

export function getAuthResolvers(appContext: IAppContext, resolvers: Resolvers): Resolvers {
	const authenticator: IAuthenticate = appContext.authenticator;

	async function authenticate(request, headers, roles: string[]): Promise<boolean> {
		if (!await authenticator.isAuthenticated(request, headers)) {
			return false;
		}

		if (roles.length > 0) {
			const roleMap: Map<string, string> = new Map(roles.map(role => [role, role]));

			if (!await authenticator.hasRoles(request, roleMap)) {
				return false;
			}
		}
		return true;
	}

	const authResolvers: Resolvers = {
		...resolvers,
		Mutation: {
			credentials: async (obj, args, context, info) => {
				if (!await authenticate(context.request, context.request.headers, [])) {
					throw new Error(Forbidden);
				}
				return await resolvers.Mutation.credentials(obj, args, context, info);
			},
			login: resolvers.Mutation.login,
			logout: async (obj, args, context, info) => {
				if (!await authenticate(context.request, context.request.headers, [])) {
					throw new Error(Forbidden);
				}
				return await resolvers.Mutation.logout(obj, args, context, info);
			},
			message: async (obj, args, context, info) => {
				if (!await authenticate(context.request, context.request.headers, [])) {
					throw new Error(Forbidden);
				}
				return await resolvers.Mutation.message(obj, args, context, info);
			},
			register: resolvers.Mutation.register,
			sendMessage: async (obj, args, context, info) => {
				if (!await authenticate(context.request, context.request.headers, [])) {
					throw new Error(Forbidden);
				}
				return await resolvers.Mutation.sendMessage(obj, args, context, info);
			},
			user: async (obj, args, context, info) => {
				if (!await authenticate(context.request, context.request.headers, [])) {
					throw new Error(Forbidden);
				}
				return await resolvers.Mutation.user(obj, args, context, info);
			}
		},
		CredentialsMutation: {
			createCredentials: async (obj, args, context, info) => {
				if (!await authenticate(context.request, context.request.headers, [])) {
					throw new Error(Forbidden);
				}
				return await resolvers.CredentialsMutation.createCredentials(obj, args, context, info);
			},
			deleteCredentialsById: async (obj, args, context, info) => {
				if (!await authenticate(context.request, context.request.headers, [])) {
					throw new Error(Forbidden);
				}
				return await resolvers.CredentialsMutation.deleteCredentialsById(obj, args, context, info);
			},
			deleteCredentialsByUser: async (obj, args, context, info) => {
				if (!await authenticate(context.request, context.request.headers, [])) {
					throw new Error(Forbidden);
				}
				return await resolvers.CredentialsMutation.deleteCredentialsByUser(obj, args, context, info);
			},
			updateCredentials: async (obj, args, context, info) => {
				if (!await authenticate(context.request, context.request.headers, [])) {
					throw new Error(Forbidden);
				}
				return await resolvers.CredentialsMutation.updateCredentials(obj, args, context, info);
			}
		},
		MessageMutation: {
			createMessage: async (obj, args, context, info) => {
				if (!await authenticate(context.request, context.request.headers, [])) {
					throw new Error(Forbidden);
				}
				return await resolvers.MessageMutation.createMessage(obj, args, context, info);
			},
			deleteMessageById: async (obj, args, context, info) => {
				if (!await authenticate(context.request, context.request.headers, [])) {
					throw new Error(Forbidden);
				}
				return await resolvers.MessageMutation.deleteMessageById(obj, args, context, info);
			},
			deleteMessageBySender: async (obj, args, context, info) => {
				if (!await authenticate(context.request, context.request.headers, [])) {
					throw new Error(Forbidden);
				}
				return await resolvers.MessageMutation.deleteMessageBySender(obj, args, context, info);
			},
			updateMessage: async (obj, args, context, info) => {
				if (!await authenticate(context.request, context.request.headers, [])) {
					throw new Error(Forbidden);
				}
				return await resolvers.MessageMutation.updateMessage(obj, args, context, info);
			}
		},
		UserMutation: {
			createUser: async (obj, args, context, info) => {
				if (!await authenticate(context.request, context.request.headers, [])) {
					throw new Error(Forbidden);
				}
				return await resolvers.UserMutation.createUser(obj, args, context, info);
			},
			deleteUserByEmail: async (obj, args, context, info) => {
				if (!await authenticate(context.request, context.request.headers, [])) {
					throw new Error(Forbidden);
				}
				return await resolvers.UserMutation.deleteUserByEmail(obj, args, context, info);
			}
		},
		Query: {
			credentials: async (obj, args, context, info) => {
				if (!await authenticate(context.request, context.request.headers, [])) {
					throw new Error(Forbidden);
				}
				return await resolvers.Query.credentials(obj, args, context, info);
			},
			message: async (obj, args, context, info) => {
				if (!await authenticate(context.request, context.request.headers, [])) {
					throw new Error(Forbidden);
				}
				return await resolvers.Query.message(obj, args, context, info);
			},
			getMessageById: async (obj, args, context, info) => {
				if (!await authenticate(context.request, context.request.headers, [])) {
					throw new Error(Forbidden);
				}
				return await resolvers.Query.getMessageById(obj, args, context, info);
			},
			user: async (obj, args, context, info) => {
				if (!await authenticate(context.request, context.request.headers, [])) {
					throw new Error(Forbidden);
				}
				return await resolvers.Query.user(obj, args, context, info);
			}
		},
		CredentialsQuery: {
			readCredentialsById: async (obj, args, context, info) => {
				if (!await authenticate(context.request, context.request.headers, [])) {
					throw new Error(Forbidden);
				}
				return await resolvers.CredentialsQuery.readCredentialsById(obj, args, context, info);
			},
			readCredentialsByIdPageAfter: async (obj, args, context, info) => {
				if (!await authenticate(context.request, context.request.headers, [])) {
					throw new Error(Forbidden);
				}
				return await resolvers.CredentialsQuery.readCredentialsByIdPageAfter(obj, args, context, info);
			},
			readCredentialsByIdPageFrom: async (obj, args, context, info) => {
				if (!await authenticate(context.request, context.request.headers, [])) {
					throw new Error(Forbidden);
				}
				return await resolvers.CredentialsQuery.readCredentialsByIdPageFrom(obj, args, context, info);
			},
			readCredentialsByPage: async (obj, args, context, info) => {
				if (!await authenticate(context.request, context.request.headers, [])) {
					throw new Error(Forbidden);
				}
				return await resolvers.CredentialsQuery.readCredentialsByPage(obj, args, context, info);
			},
			readCredentialsByUser: async (obj, args, context, info) => {
				if (!await authenticate(context.request, context.request.headers, [])) {
					throw new Error(Forbidden);
				}
				return await resolvers.CredentialsQuery.readCredentialsByUser(obj, args, context, info);
			},
			readCredentialsByUserPageAfter: async (obj, args, context, info) => {
				if (!await authenticate(context.request, context.request.headers, [])) {
					throw new Error(Forbidden);
				}
				return await resolvers.CredentialsQuery.readCredentialsByUserPageAfter(obj, args, context, info);
			},
			readCredentialsByUserPageFrom: async (obj, args, context, info) => {
				if (!await authenticate(context.request, context.request.headers, [])) {
					throw new Error(Forbidden);
				}
				return await resolvers.CredentialsQuery.readCredentialsByUserPageFrom(obj, args, context, info);
			},
			readCredentialsCount: async (obj, args, context, info) => {
				if (!await authenticate(context.request, context.request.headers, [])) {
					throw new Error(Forbidden);
				}
				return await resolvers.CredentialsQuery.readCredentialsCount(obj, args, context, info);
			}
		},
		MessageQuery: {
			readMessageById: async (obj, args, context, info) => {
				if (!await authenticate(context.request, context.request.headers, [])) {
					throw new Error(Forbidden);
				}
				return await resolvers.MessageQuery.readMessageById(obj, args, context, info);
			},
			readMessageByIdPageAfter: async (obj, args, context, info) => {
				if (!await authenticate(context.request, context.request.headers, [])) {
					throw new Error(Forbidden);
				}
				return await resolvers.MessageQuery.readMessageByIdPageAfter(obj, args, context, info);
			},
			readMessageByIdPageFrom: async (obj, args, context, info) => {
				if (!await authenticate(context.request, context.request.headers, [])) {
					throw new Error(Forbidden);
				}
				return await resolvers.MessageQuery.readMessageByIdPageFrom(obj, args, context, info);
			},
			readMessageByPage: async (obj, args, context, info) => {
				if (!await authenticate(context.request, context.request.headers, [])) {
					throw new Error(Forbidden);
				}
				return await resolvers.MessageQuery.readMessageByPage(obj, args, context, info);
			},
			readMessageBySenderPageAfter: async (obj, args, context, info) => {
				if (!await authenticate(context.request, context.request.headers, [])) {
					throw new Error(Forbidden);
				}
				return await resolvers.MessageQuery.readMessageBySenderPageAfter(obj, args, context, info);
			},
			readMessageBySenderPageFrom: async (obj, args, context, info) => {
				if (!await authenticate(context.request, context.request.headers, [])) {
					throw new Error(Forbidden);
				}
				return await resolvers.MessageQuery.readMessageBySenderPageFrom(obj, args, context, info);
			},
			readMessageCount: async (obj, args, context, info) => {
				if (!await authenticate(context.request, context.request.headers, [])) {
					throw new Error(Forbidden);
				}
				return await resolvers.MessageQuery.readMessageCount(obj, args, context, info);
			}
		},
		UserQuery: {
			readUserByEmail: async (obj, args, context, info) => {
				if (!await authenticate(context.request, context.request.headers, [])) {
					throw new Error(Forbidden);
				}
				return await resolvers.UserQuery.readUserByEmail(obj, args, context, info);
			},
			readUserByEmailPageAfter: async (obj, args, context, info) => {
				if (!await authenticate(context.request, context.request.headers, [])) {
					throw new Error(Forbidden);
				}
				return await resolvers.UserQuery.readUserByEmailPageAfter(obj, args, context, info);
			},
			readUserByEmailPageFrom: async (obj, args, context, info) => {
				if (!await authenticate(context.request, context.request.headers, [])) {
					throw new Error(Forbidden);
				}
				return await resolvers.UserQuery.readUserByEmailPageFrom(obj, args, context, info);
			},
			readUserByPage: async (obj, args, context, info) => {
				if (!await authenticate(context.request, context.request.headers, [])) {
					throw new Error(Forbidden);
				}
				return await resolvers.UserQuery.readUserByPage(obj, args, context, info);
			},
			readUserCount: async (obj, args, context, info) => {
				if (!await authenticate(context.request, context.request.headers, [])) {
					throw new Error(Forbidden);
				}
				return await resolvers.UserQuery.readUserCount(obj, args, context, info);
			}
		},
		Subscription: {
			entitySubscription: {
				resolve: resolvers.Subscription.entitySubscription.resolve,
				subscribe: async (obj, args, context, info) => {
					if (!await authenticate(context.request, context.headers, [])) {
						throw new Error(Forbidden);
					}
					return await resolvers.Subscription.entitySubscription.subscribe(obj, args, context, info);
				}
			},
			messageListener: {
				resolve: resolvers.Subscription.messageListener.resolve,
				subscribe: async (obj, args, context, info) => {
					if (!await authenticate(context.request, context.headers, [])) {
						throw new Error(Forbidden);
					}
					return await resolvers.Subscription.messageListener.subscribe(obj, args, context, info);
				}
			}
		},
		EntitySubscription: {
			createdCredentials: resolvers.EntitySubscription.createdCredentials,
			createdMessage: resolvers.EntitySubscription.createdMessage,
			createdUser: resolvers.EntitySubscription.createdUser,
			deletedCredentials: resolvers.EntitySubscription.deletedCredentials,
			deletedMessage: resolvers.EntitySubscription.deletedMessage,
			deletedUser: resolvers.EntitySubscription.deletedUser,
			updatedCredentials: resolvers.EntitySubscription.updatedCredentials,
			updatedMessage: resolvers.EntitySubscription.updatedMessage
		},
	}

	return authResolvers;
}
