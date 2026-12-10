import { Request } from 'express';

import { Forbidden } from './Security.js';
import { IAppContext } from "./AppContext.js";
import { CredentialsInput, Message, MutationLogin, MutationRegister, MutationSendMessage, QueryGetMessageById, User } from "../model/GraphQLModel.js";
import { ResolverContext } from "./Resolvers.js";

export async function getMessageById(appContext: IAppContext, args: QueryGetMessageById, resolverContext: ResolverContext): Promise<Message | null> {
    return await appContext.daoManager.getDao().getMessageDao().readMessageById(args.id);
}

export async function login(appContext: IAppContext, args: MutationLogin, resolverContext: ResolverContext): Promise<string> {
    const request: Request = resolverContext.context.request;
    const email = args.email;
    const password = args.password;

    return await appContext.authenticator.authenticate(request, email, password);
}

export async function logout(appContext: IAppContext, resolverContext: ResolverContext): Promise<boolean> {
    const request: Request = resolverContext.context.request;

    return await appContext.authenticator.logout(request);
}

export async function register(appContext: IAppContext, args: MutationRegister, resolverContext: ResolverContext): Promise<User | null> {
    const user: User | null = await appContext.daoManager.getDao().getUserDao().createUser(args.user);

    if (user != null) {
        const userCredentials: CredentialsInput = {
            user: { email: user.email },
            password: args.password
        }
        await appContext.daoManager.getDao().getCredentialsDao().createCredentials(userCredentials);
    }

    return user;
}

export async function sendMessage(appContext: IAppContext, args: MutationSendMessage, resolverContext: ResolverContext): Promise<Message | null> {
    const user: string = await appContext.authenticator.getUser(resolverContext.context.request);
    const sender: string = args.message.sender.email;

    if (user != sender) {
        throw new Error(Forbidden + ". Authenticated user: " + user + " does not match sender: " + sender + ".");
    }
    const message: Message | null = await appContext.daoManager.getDao().getMessageDao().createMessage(args.message);

    if (message) {
        appContext.pubsub.publish("messageListener", message);
    }

    return message;
}

