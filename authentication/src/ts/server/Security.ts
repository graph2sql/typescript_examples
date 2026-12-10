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
			login: resolvers.Mutation.login,
			logout: async (obj, args, context, info) => {
				if (!await authenticate(context.request, context.request.headers, [])) {
					throw new Error(Forbidden);
				}
				return await resolvers.Mutation.logout(obj, args, context, info);
			},
			register: resolvers.Mutation.register,
			updatePassword: async (obj, args, context, info) => {
				if (!await authenticate(context.request, context.request.headers, [])) {
					throw new Error(Forbidden);
				}
				return await resolvers.Mutation.updatePassword(obj, args, context, info);
			},
			user: async (obj, args, context, info) => {
				if (!await authenticate(context.request, context.request.headers, [])) {
					throw new Error(Forbidden);
				}
				return await resolvers.Mutation.user(obj, args, context, info);
			}
		},
		UserMutation: {
			createUser: async (obj, args, context, info) => {
				if (!await authenticate(context.request, context.request.headers, ["ADMIN"])) {
					throw new Error(Forbidden);
				}
				return await resolvers.UserMutation.createUser(obj, args, context, info);
			},
			deleteUserByCredentials: async (obj, args, context, info) => {
				if (!await authenticate(context.request, context.request.headers, ["ADMIN"])) {
					throw new Error(Forbidden);
				}
				return await resolvers.UserMutation.deleteUserByCredentials(obj, args, context, info);
			},
			deleteUserByEmail: async (obj, args, context, info) => {
				if (!await authenticate(context.request, context.request.headers, ["ADMIN"])) {
					throw new Error(Forbidden);
				}
				return await resolvers.UserMutation.deleteUserByEmail(obj, args, context, info);
			},
			updateUser: async (obj, args, context, info) => {
				if (!await authenticate(context.request, context.request.headers, ["ADMIN"])) {
					throw new Error(Forbidden);
				}
				return await resolvers.UserMutation.updateUser(obj, args, context, info);
			}
		},
		Query: {
			user: async (obj, args, context, info) => {
				if (!await authenticate(context.request, context.request.headers, [])) {
					throw new Error(Forbidden);
				}
				return await resolvers.Query.user(obj, args, context, info);
			}
		},
		UserQuery: {
			readUserByCredentials: async (obj, args, context, info) => {
				if (!await authenticate(context.request, context.request.headers, ["ADMIN"])) {
					throw new Error(Forbidden);
				}
				return await resolvers.UserQuery.readUserByCredentials(obj, args, context, info);
			},
			readUserByCredentialsPageAfter: async (obj, args, context, info) => {
				if (!await authenticate(context.request, context.request.headers, ["ADMIN"])) {
					throw new Error(Forbidden);
				}
				return await resolvers.UserQuery.readUserByCredentialsPageAfter(obj, args, context, info);
			},
			readUserByCredentialsPageFrom: async (obj, args, context, info) => {
				if (!await authenticate(context.request, context.request.headers, ["ADMIN"])) {
					throw new Error(Forbidden);
				}
				return await resolvers.UserQuery.readUserByCredentialsPageFrom(obj, args, context, info);
			},
			readUserByEmail: async (obj, args, context, info) => {
				if (!await authenticate(context.request, context.request.headers, ["ADMIN"])) {
					throw new Error(Forbidden);
				}
				return await resolvers.UserQuery.readUserByEmail(obj, args, context, info);
			},
			readUserByEmailPageAfter: async (obj, args, context, info) => {
				if (!await authenticate(context.request, context.request.headers, ["ADMIN"])) {
					throw new Error(Forbidden);
				}
				return await resolvers.UserQuery.readUserByEmailPageAfter(obj, args, context, info);
			},
			readUserByEmailPageFrom: async (obj, args, context, info) => {
				if (!await authenticate(context.request, context.request.headers, ["ADMIN"])) {
					throw new Error(Forbidden);
				}
				return await resolvers.UserQuery.readUserByEmailPageFrom(obj, args, context, info);
			},
			readUserByPage: async (obj, args, context, info) => {
				if (!await authenticate(context.request, context.request.headers, ["ADMIN"])) {
					throw new Error(Forbidden);
				}
				return await resolvers.UserQuery.readUserByPage(obj, args, context, info);
			},
			readUserCount: async (obj, args, context, info) => {
				if (!await authenticate(context.request, context.request.headers, ["ADMIN"])) {
					throw new Error(Forbidden);
				}
				return await resolvers.UserQuery.readUserCount(obj, args, context, info);
			}
		},
	}

	return authResolvers;
}
