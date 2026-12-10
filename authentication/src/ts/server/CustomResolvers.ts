
import { IAppContext } from './AppContext.js';
import { IDao } from './dao/IDao.js';
import { Credentials, CredentialsInput, MutationLogin, MutationRegister, MutationUpdatePassword, User } from '../model/GraphQLModel.js';
import { ResolverContext } from './Resolvers.js';

/*
export async function getRoles(appContext: IAppContext, args: QueryGetRoles, resolverContext: ResolverContext): Promise<string[]> {
    const email = args.email;
    const user: User | null = await appContext.dao.getUserDao().readUserByEmail(email);

    if (user == null) {
        throw new Error("Unknown user " + email)
    }

    return user.roles;
}
*/

export async function login(appContext: IAppContext, args: MutationLogin, resolverContext: ResolverContext): Promise<string> {
    const request: Request = resolverContext.context.request;
    const email = args.email;
    const password = args.password;

    return await appContext.authenticator.authenticate(request, email, password);
}

export async function logout(appContext: IAppContext, resolverContext: ResolverContext): Promise<boolean> {
    const request: Request = resolverContext.context.request;

    return appContext.authenticator.logout(request);
}

export async function register(appContext: IAppContext, args: MutationRegister, resolverContext: ResolverContext): Promise<User> {
    const dao: IDao = appContext.daoManager.getDao();
    const Credentials: CredentialsInput = {
        password: args.password
    }

    const credentials: Credentials | null = await dao.getCredentialsDao().createCredentials(Credentials);

    if (credentials == null) {
        throw new Error("Cannot create credentials for user: " + args.user.email)
    }

    const user: User | null = await dao.getUserDao().createUser({ ...args.user, credentials: { id: credentials.id } });

    if (user == null) {
        throw new Error("Cannot create user: " + args.user.email)
    }

    return user;
}

export async function updatePassword(appContext: IAppContext, args: MutationUpdatePassword, resolverContext: ResolverContext): Promise<string> {
    const request: Request = resolverContext.context.request;
    const email: string = await appContext.authenticator.getUser(request);
    const dao: IDao = appContext.daoManager.getDao();
    const user: User | null = await dao.getUserDao().readUserByEmail(email);

    if (user == null) {
        throw new Error("Unknown user " + email);
    }
    else {
        const oldPassword = args.oldPassword;
        const newPassword = args.newPassword;
        const credentials: Credentials | null = await dao.getCredentialsDao().readCredentialsById(user.credentials.id);

        if (credentials == null) {
            throw new Error("Unknown user " + email);
        }

        if (credentials.password != oldPassword) {
            throw new Error("Invalid password");
        }

        await dao.getCredentialsDao().updateCredentials({ id: credentials.id, password: newPassword });

        return await appContext.authenticator.authenticate(request, email, newPassword);
    }
}

/*
export async function updateRoles(appContext: IAppContext, args: MutationUpdateRoles, resolverContext: ResolverContext): Promise<User> {
    const email = args.email;
    const roles: string[] = args.roles;
    const dao: IDao = appContext.dao;
    const user: User | null = await dao.getUserDao().readUserByEmail(email);

    if (user == null) {
        throw new Error("Unknown user " + email);
    }

    user.roles = roles;

    const updatedUser: User | null = await dao.getUserDao().updateUser(user);

    if (updatedUser == null) {
        throw new Error("Unknown user " + email);
    }

    return updatedUser;
}
*/
