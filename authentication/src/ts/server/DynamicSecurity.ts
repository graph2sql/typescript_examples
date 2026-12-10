import { IAppContext } from './AppContext.js';
import { IAuthenticate } from './Security.js';
import { Resolvers } from './../model/GraphQLModel.js';

export const Forbidden = "Forbidden";


export class DefaultSecurityAuthenticator implements IAuthenticate {
	public authenticate(request, email: string, password: string): Promise<string> { return Promise.resolve(""); }
	public getUser(request): Promise<string> { return Promise.resolve(""); }
	public hasRoles(request, roleMap: Map<string, string>): Promise<boolean> { return Promise.resolve(false); }
	public isAuthenticated(request): Promise<boolean> { return Promise.resolve(false); }
	public isAuthenticatedUser(request, email: string): Promise<boolean> { return Promise.resolve(false); }
	public logout(request): Promise<boolean> { return Promise.resolve(false); }
}

type ResolverRole = {
	resolver: string;
	roles: string[];
}

type TypeSecurity = {
	nested: NestedTypeSecurity[];
	securedResolvers: string[];
	securedRoles: ResolverRole[];
	securedTypeRoles: string[];
	typeName: string;
}

type NestedTypeSecurity = {
	resolver: string;
	security: TypeSecurity;
}

export type TypeSecurityMap = {
	resolverRoleMap: Map<string, Map<string, string>>;
	securedResolverMap: Map<string, String>;
}

export const securedResolvers: TypeSecurity[] = [
	{
		nested: [
			{
				resolver: "user",
				security: {
					nested: [],
					securedResolvers: [
						"create",
						"deleteByEmail",
						"update"
					],
					securedRoles: [],
					securedTypeRoles: ["ADMIN"],
					typeName: "UserMutation"
				}
			},
			{
				resolver: "userCredentials",
				security: {
					nested: [],
					securedResolvers: [
						"create",
						"deleteById",
						"deleteByUser",
						"update"
					],
					securedRoles: [],
					securedTypeRoles: ["ADMIN"],
					typeName: "UserCredentialsMutation"
				}
			},
		],
		securedResolvers: [
			"deleteAccount",
			"logout",
			"updatePassword",
			"updateRoles",
			"user",
			"userCredentials"
		],
		securedRoles: [
			{ resolver: "updateRoles", roles: ["ADMIN"] }
		],
		securedTypeRoles: [],
		typeName: "Mutation"
	},
	{
		nested: [
			{
				resolver: "user",
				security: {
					nested: [],
					securedResolvers: [
						"byEmail",
						"byPage"
					],
					securedRoles: [
						{ resolver: "byEmail", roles: ["ADMIN"] },
						{ resolver: "byPage", roles: ["ADMIN"] }
					],
					securedTypeRoles: [],
					typeName: "UserQuery"
				}
			},
			{
				resolver: "userCredentials",
				security: {
					nested: [],
					securedResolvers: [
						"byId",
						"byUser",
						"byPage"
					],
					securedRoles: [
						{ resolver: "byId", roles: ["ADMIN"] },
						{ resolver: "byUser", roles: ["ADMIN"] },
						{ resolver: "byPage", roles: ["ADMIN"] }
					],
					securedTypeRoles: [],
					typeName: "UserCredentialsQuery"
				}
			},
		],
		securedResolvers: [
			"getRoles"
		],
		securedRoles: [
			{ resolver: "getRoles", roles: ["ADMIN"] }
		],
		securedTypeRoles: [],
		typeName: "Query"
	},
];

type Security = {
	authenticate: boolean;
	roles: string[];
}

function getSecurity(resolver: string, typeSecurity: TypeSecurity): Security {

	for (const fieldResolver of typeSecurity.securedResolvers) {
		if (fieldResolver == resolver) {
			return { authenticate: true, roles: typeSecurity.securedTypeRoles }
		}
	}

	for (const fieldResolver of typeSecurity.securedRoles) {
		if (fieldResolver.resolver == resolver) {
			return { authenticate: true, roles: fieldResolver.roles }
		}
	}

	return { authenticate: false, roles: [] }
}

function getResolver(appContext: IAppContext, typeKey: string, typeResolver: any, typeSecurity: TypeSecurity): any {
	const authenticator: IAuthenticate = appContext.authenticator;
	const props: string[] = Object.keys(typeResolver);
	const secureFields: string[] = props.filter(prop => getSecurity(prop, typeSecurity).authenticate);
	const nestedResolverMap: Map<string, TypeSecurity> = new Map(typeSecurity.nested.map(nested => [nested.resolver, nested.security]));
	const authResolver = {};

	if (secureFields.length == 0) {
		return typeResolver;	// no security
	}

	async function authenticate(request, roleMap: Map<string, string>) {
		if (!await authenticator.isAuthenticated(request, "")) {
			throw new Error(Forbidden);
		}

		if (roleMap.size > 0 && !await authenticator.hasRoles(request, roleMap)) {
			throw new Error(Forbidden);
		}
	}

	for (let fnKey in typeResolver) {
		const security: Security = getSecurity(fnKey, typeSecurity);
		const fn = typeResolver[fnKey];
		const nested: TypeSecurity | null | undefined = nestedResolverMap.get(fnKey);

		if (security.authenticate && nested == null) {
			console.log("Resolver " + typeKey + " function " + fnKey + " authenticate " + security.authenticate)
			const roles: string[] = security.roles;
			const roleMap: Map<string, string> = new Map(roles.map(role => [role, role]));

			authResolver[fnKey] = async function (obj, args, context, info) {
				const request = context.request;

				console.log("Authenticating " + fnKey);
				await authenticate(request, roleMap);

				return fn.apply(this, arguments);
			}
		}
		else {
			if (nested != null) {
				console.log("Nested Resolver " + typeKey + " function " + fnKey + " authenticate " + security.authenticate)

				const currentResolver = fn();
				const newResolver = getResolver(appContext, fnKey, currentResolver, nested);

				authResolver[fnKey] = function (obj, args, context, info) {
					return newResolver;
				}
			}
			else {
				console.log("No Resolver " + typeKey + " function " + fnKey)
				authResolver[fnKey] = fn;
			}
		}
	}

	return authResolver;
}

export function getAuthResolvers(appContext: IAppContext, resolvers: Resolvers): Resolvers {
	const secureTypeMap: Map<string, TypeSecurity> = new Map(securedResolvers.map(resolver => [resolver.typeName, resolver]));
	const authResolver = {} as Resolvers;

	for (let typeKey in resolvers) {
		const typeResolver = resolvers[typeKey];
		const typeSecurity: TypeSecurity | null | undefined = secureTypeMap.get(typeKey);

		if (typeSecurity == null) {
			authResolver[typeKey] = typeResolver;
		}
		else {
			authResolver[typeKey] = getResolver(appContext, typeKey, typeResolver, typeSecurity);
		}
	}

	return authResolver;
}
