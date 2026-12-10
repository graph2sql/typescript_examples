import { PubSub } from 'graphql-subscriptions';

import { Credentials, CredentialsMutationCreateCredentials, CredentialsMutationDeleteCredentialsById, CredentialsMutationDeleteCredentialsByUser, CredentialsMutationResolvers, CredentialsMutationUpdateCredentials, CredentialsQueryReadCredentialsById, CredentialsQueryReadCredentialsByIdPageAfter, CredentialsQueryReadCredentialsByIdPageFrom, CredentialsQueryReadCredentialsByPage, CredentialsQueryReadCredentialsByUser, CredentialsQueryReadCredentialsByUserPageAfter, CredentialsQueryReadCredentialsByUserPageFrom, CredentialsQueryResolvers, EntitySubscriptionPayload, EntitySubscriptionResolvers, Message, MessageMutationCreateMessage, MessageMutationDeleteMessageById, MessageMutationDeleteMessageBySender, MessageMutationResolvers, MessageMutationUpdateMessage, MessageQueryReadMessageById, MessageQueryReadMessageByIdPageAfter, MessageQueryReadMessageByIdPageFrom, MessageQueryReadMessageByPage, MessageQueryReadMessageBySenderPageAfter, MessageQueryReadMessageBySenderPageFrom, MessageQueryResolvers, MutationLogin, MutationRegister, MutationSendMessage, QueryGetMessageById, SubscriptionAction, SubscriptionEntityDelete, User, UserMutationCreateUser, UserMutationDeleteUserByEmail, UserMutationResolvers, UserQueryReadUserByEmail, UserQueryReadUserByEmailPageAfter, UserQueryReadUserByEmailPageFrom, UserQueryReadUserByPage, UserQueryResolvers } from '../model/GraphQLModel.js';
import { IAppContext } from './AppContext.js';
import { IDao } from './dao/IDao.js';

export function getCredentialsMutationResolvers(appContext: IAppContext): CredentialsMutationResolvers {
	const dao: IDao = appContext.daoManager.getDao();
	const pubsub: PubSub = appContext.pubsub;

	return {
		createCredentials: async (obj, args: CredentialsMutationCreateCredentials, context, info): Promise<Credentials | null> => {
			const credentials: Credentials | null = await dao.getCredentialsDao().createCredentials(args.credentials);

			if (credentials) {
				pubsub.publish("EntitySubscription", { entity: "Credentials", action: SubscriptionAction.created, data: credentials });
			}
			return credentials;
		},
		deleteCredentialsById: async (obj, args: CredentialsMutationDeleteCredentialsById, context, info): Promise<boolean> => {
			const rowsDeleted: number = await dao.getCredentialsDao().deleteCredentialsById(args.id);

			if (rowsDeleted > 0) {
				pubsub.publish("EntitySubscription", { entity: "Credentials", action: SubscriptionAction.deleted, data: { entity: "Credentials", rowsDeleted: rowsDeleted } });
			}
			return rowsDeleted > 0;
		},
		deleteCredentialsByUser: async (obj, args: CredentialsMutationDeleteCredentialsByUser, context, info): Promise<boolean> => {
			const rowsDeleted: number = await dao.getCredentialsDao().deleteCredentialsByUser(args.user);

			if (rowsDeleted > 0) {
				pubsub.publish("EntitySubscription", { entity: "Credentials", action: SubscriptionAction.deleted, data: { entity: "Credentials", rowsDeleted: rowsDeleted } });
			}
			return rowsDeleted > 0;
		},
		updateCredentials: async (obj, args: CredentialsMutationUpdateCredentials, context, info): Promise<Credentials | null> => {
			const credentials: Credentials | null = await dao.getCredentialsDao().updateCredentials(args.credentials);

			if (credentials) {
				pubsub.publish("EntitySubscription", { entity: "Credentials", action: SubscriptionAction.updated, data: credentials });
			}
			return credentials;
		},
	};
}

export function getMessageMutationResolvers(appContext: IAppContext): MessageMutationResolvers {
	const dao: IDao = appContext.daoManager.getDao();
	const pubsub: PubSub = appContext.pubsub;

	return {
		createMessage: async (obj, args: MessageMutationCreateMessage, context, info): Promise<Message | null> => {
			const message: Message | null = await dao.getMessageDao().createMessage(args.message);

			if (message) {
				pubsub.publish("EntitySubscription", { entity: "Message", action: SubscriptionAction.created, data: message });
			}
			return message;
		},
		deleteMessageById: async (obj, args: MessageMutationDeleteMessageById, context, info): Promise<boolean> => {
			const rowsDeleted: number = await dao.getMessageDao().deleteMessageById(args.id);

			if (rowsDeleted > 0) {
				pubsub.publish("EntitySubscription", { entity: "Message", action: SubscriptionAction.deleted, data: { entity: "Message", rowsDeleted: rowsDeleted } });
			}
			return rowsDeleted > 0;
		},
		deleteMessageBySender: async (obj, args: MessageMutationDeleteMessageBySender, context, info): Promise<boolean> => {
			const rowsDeleted: number = await dao.getMessageDao().deleteMessageBySender(args.sender);

			if (rowsDeleted > 0) {
				pubsub.publish("EntitySubscription", { entity: "Message", action: SubscriptionAction.deleted, data: { entity: "Message", rowsDeleted: rowsDeleted } });
			}
			return rowsDeleted > 0;
		},
		updateMessage: async (obj, args: MessageMutationUpdateMessage, context, info): Promise<Message | null> => {
			const message: Message | null = await dao.getMessageDao().updateMessage(args.message);

			if (message) {
				pubsub.publish("EntitySubscription", { entity: "Message", action: SubscriptionAction.updated, data: message });
			}
			return message;
		},
	};
}

export function getUserMutationResolvers(appContext: IAppContext): UserMutationResolvers {
	const dao: IDao = appContext.daoManager.getDao();
	const pubsub: PubSub = appContext.pubsub;

	return {
		createUser: async (obj, args: UserMutationCreateUser, context, info): Promise<User | null> => {
			const user: User | null = await dao.getUserDao().createUser(args.user);

			if (user) {
				pubsub.publish("EntitySubscription", { entity: "User", action: SubscriptionAction.created, data: user });
			}
			return user;
		},
		deleteUserByEmail: async (obj, args: UserMutationDeleteUserByEmail, context, info): Promise<boolean> => {
			const rowsDeleted: number = await dao.getUserDao().deleteUserByEmail(args.email);

			if (rowsDeleted > 0) {
				pubsub.publish("EntitySubscription", { entity: "User", action: SubscriptionAction.deleted, data: { entity: "User", rowsDeleted: rowsDeleted } });
			}
			return rowsDeleted > 0;
		},
	};
}

export function getCredentialsQueryResolvers(appContext: IAppContext): CredentialsQueryResolvers {
	const dao: IDao = appContext.daoManager.getDao();

	return {
		readCredentialsById: async (obj, args: CredentialsQueryReadCredentialsById, context, info): Promise<Credentials | null> => {
			return await dao.getCredentialsDao().readCredentialsById(args.id);
		},
		readCredentialsByIdPageAfter: async (obj, args: CredentialsQueryReadCredentialsByIdPageAfter, context, info): Promise<Credentials[]> => {
			return await dao.getCredentialsDao().readCredentialsByIdPageAfter(args.id, args.limit);
		},
		readCredentialsByIdPageFrom: async (obj, args: CredentialsQueryReadCredentialsByIdPageFrom, context, info): Promise<Credentials[]> => {
			return await dao.getCredentialsDao().readCredentialsByIdPageFrom(args.id, args.limit);
		},
		readCredentialsByPage: async (obj, args: CredentialsQueryReadCredentialsByPage, context, info): Promise<Credentials[]> => {
			return await dao.getCredentialsDao().readCredentialsByPage(args.start, args.limit, args.order);
		},
		readCredentialsByUser: async (obj, args: CredentialsQueryReadCredentialsByUser, context, info): Promise<Credentials | null> => {
			return await dao.getCredentialsDao().readCredentialsByUser(args.user);
		},
		readCredentialsByUserPageAfter: async (obj, args: CredentialsQueryReadCredentialsByUserPageAfter, context, info): Promise<Credentials[]> => {
			return await dao.getCredentialsDao().readCredentialsByUserPageAfter(args.user, args.limit);
		},
		readCredentialsByUserPageFrom: async (obj, args: CredentialsQueryReadCredentialsByUserPageFrom, context, info): Promise<Credentials[]> => {
			return await dao.getCredentialsDao().readCredentialsByUserPageFrom(args.user, args.limit);
		},
		readCredentialsCount: async (obj, args, context, info): Promise<number> => {
			return await dao.getCredentialsDao().readCredentialsCount();
		},
	};
}

export function getMessageQueryResolvers(appContext: IAppContext): MessageQueryResolvers {
	const dao: IDao = appContext.daoManager.getDao();

	return {
		readMessageById: async (obj, args: MessageQueryReadMessageById, context, info): Promise<Message | null> => {
			return await dao.getMessageDao().readMessageById(args.id);
		},
		readMessageByIdPageAfter: async (obj, args: MessageQueryReadMessageByIdPageAfter, context, info): Promise<Message[]> => {
			return await dao.getMessageDao().readMessageByIdPageAfter(args.id, args.limit);
		},
		readMessageByIdPageFrom: async (obj, args: MessageQueryReadMessageByIdPageFrom, context, info): Promise<Message[]> => {
			return await dao.getMessageDao().readMessageByIdPageFrom(args.id, args.limit);
		},
		readMessageByPage: async (obj, args: MessageQueryReadMessageByPage, context, info): Promise<Message[]> => {
			return await dao.getMessageDao().readMessageByPage(args.start, args.limit, args.order);
		},
		readMessageBySenderPageAfter: async (obj, args: MessageQueryReadMessageBySenderPageAfter, context, info): Promise<Message[]> => {
			return await dao.getMessageDao().readMessageBySenderPageAfter(args.sender, args.limit);
		},
		readMessageBySenderPageFrom: async (obj, args: MessageQueryReadMessageBySenderPageFrom, context, info): Promise<Message[]> => {
			return await dao.getMessageDao().readMessageBySenderPageFrom(args.sender, args.limit);
		},
		readMessageCount: async (obj, args, context, info): Promise<number> => {
			return await dao.getMessageDao().readMessageCount();
		},
	};
}

export function getUserQueryResolvers(appContext: IAppContext): UserQueryResolvers {
	const dao: IDao = appContext.daoManager.getDao();

	return {
		readUserByEmail: async (obj, args: UserQueryReadUserByEmail, context, info): Promise<User | null> => {
			return await dao.getUserDao().readUserByEmail(args.email);
		},
		readUserByEmailPageAfter: async (obj, args: UserQueryReadUserByEmailPageAfter, context, info): Promise<User[]> => {
			return await dao.getUserDao().readUserByEmailPageAfter(args.email, args.limit);
		},
		readUserByEmailPageFrom: async (obj, args: UserQueryReadUserByEmailPageFrom, context, info): Promise<User[]> => {
			return await dao.getUserDao().readUserByEmailPageFrom(args.email, args.limit);
		},
		readUserByPage: async (obj, args: UserQueryReadUserByPage, context, info): Promise<User[]> => {
			return await dao.getUserDao().readUserByPage(args.start, args.limit, args.order);
		},
		readUserCount: async (obj, args, context, info): Promise<number> => {
			return await dao.getUserDao().readUserCount();
		},
	};
}

export function getEntitySubscriptionResolvers(appContext: IAppContext): EntitySubscriptionResolvers {

	return {
		createdCredentials: {
			resolve: (payload: EntitySubscriptionPayload): Credentials | null => {
				return payload.entity === "Credentials" && payload.action === SubscriptionAction.created ? payload.data as Credentials : null;
			}
		},
		createdMessage: {
			resolve: (payload: EntitySubscriptionPayload): Message | null => {
				return payload.entity === "Message" && payload.action === SubscriptionAction.created ? payload.data as Message : null;
			}
		},
		createdUser: {
			resolve: (payload: EntitySubscriptionPayload): User | null => {
				return payload.entity === "User" && payload.action === SubscriptionAction.created ? payload.data as User : null;
			}
		},
		deletedCredentials: {
			resolve: (payload: EntitySubscriptionPayload): SubscriptionEntityDelete | null => {
				return payload.entity === "Credentials" && payload.action === SubscriptionAction.deleted ? payload.data as SubscriptionEntityDelete : null;
			}
		},
		deletedMessage: {
			resolve: (payload: EntitySubscriptionPayload): SubscriptionEntityDelete | null => {
				return payload.entity === "Message" && payload.action === SubscriptionAction.deleted ? payload.data as SubscriptionEntityDelete : null;
			}
		},
		deletedUser: {
			resolve: (payload: EntitySubscriptionPayload): SubscriptionEntityDelete | null => {
				return payload.entity === "User" && payload.action === SubscriptionAction.deleted ? payload.data as SubscriptionEntityDelete : null;
			}
		},
		updatedCredentials: {
			resolve: (payload: EntitySubscriptionPayload): Credentials | null => {
				return payload.entity === "Credentials" && payload.action === SubscriptionAction.updated ? payload.data as Credentials : null;
			}
		},
		updatedMessage: {
			resolve: (payload: EntitySubscriptionPayload): Message | null => {
				return payload.entity === "Message" && payload.action === SubscriptionAction.updated ? payload.data as Message : null;
			}
		}
	}
}

