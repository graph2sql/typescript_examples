import { cloneDeep } from 'es-toolkit';
import 'dotenv/config';

import { Credentials, CredentialsInput, EntitySubscription, Message, MessageInput, SortOrder, SubscriptionEntityDelete, User, UserInput, UserRefInput } from '../model/GraphQLModel.js';
import { CompleteMutation, CompleteQuery, CompleteSubscription, EmptyMutation, EmptyQuery, EmptySubscription, MutationClient, QueryClient, SubscriptionClient } from './ClientModel.js';
import { GQLMutationResult, GQLQueryResult, GQLSubscriptionResult, GQLSubscriptionSink, Header, executeMutation, executeQuery, executeSubscription, getMutation, getQuery, getSubscription } from './Client.js';

export async function createCredentials(url: string, credentials: CredentialsInput, headers: Header[]): Promise<Credentials | undefined> {
	const client: MutationClient = cloneDeep(EmptyMutation);

	client.credentials.createCredentials = cloneDeep(CompleteMutation.credentials.createCredentials);
	client.__operation = {
		name: "createCredentials",
		arguments: [
			{ argName: "$credentials", typeName: "CredentialsInput!" }
		]
	};

	const gql: string = getMutation(client);
	const args = { credentials };
	const result: GQLMutationResult = await executeMutation(url, "createCredentials", gql, args, headers);

	if (result.error != "") {
		throw new Error(result.error);
	}

	if (!result.mutation.credentials.createCredentials) {
		return undefined;
	}

	return result.mutation.credentials.createCredentials;
}

export async function createMessage(url: string, message: MessageInput, headers: Header[]): Promise<Message | undefined> {
	const client: MutationClient = cloneDeep(EmptyMutation);

	client.message.createMessage = cloneDeep(CompleteMutation.message.createMessage);
	client.__operation = {
		name: "createMessage",
		arguments: [
			{ argName: "$message", typeName: "MessageInput!" }
		]
	};

	const gql: string = getMutation(client);
	const args = { message };
	const result: GQLMutationResult = await executeMutation(url, "createMessage", gql, args, headers);

	if (result.error != "") {
		throw new Error(result.error);
	}

	if (!result.mutation.message.createMessage) {
		return undefined;
	}

	return result.mutation.message.createMessage;
}

export async function createUser(url: string, user: UserInput, headers: Header[]): Promise<User | undefined> {
	const client: MutationClient = cloneDeep(EmptyMutation);

	client.user.createUser = cloneDeep(CompleteMutation.user.createUser);
	client.__operation = {
		name: "createUser",
		arguments: [
			{ argName: "$user", typeName: "UserInput!" }
		]
	};

	const gql: string = getMutation(client);
	const args = { user };
	const result: GQLMutationResult = await executeMutation(url, "createUser", gql, args, headers);

	if (result.error != "") {
		throw new Error(result.error);
	}

	if (!result.mutation.user.createUser) {
		return undefined;
	}

	return result.mutation.user.createUser;
}

export async function deleteCredentialsById(url: string, id: number, headers: Header[]): Promise<boolean> {
	const client: MutationClient = cloneDeep(EmptyMutation);

	client.credentials.deleteCredentialsById = cloneDeep(CompleteMutation.credentials.deleteCredentialsById);
	client.__operation = {
		name: "deleteCredentialsById",
		arguments: [
			{ argName: "$id", typeName: "Int!" }
		]
	};

	const gql: string = getMutation(client);
	const args = { id };
	const result: GQLMutationResult = await executeMutation(url, "deleteCredentialsById", gql, args, headers);

	if (result.error != "") {
		throw new Error(result.error);
	}

	return result.mutation.credentials.deleteCredentialsById;
}

export async function deleteCredentialsByUser(url: string, user: UserRefInput, headers: Header[]): Promise<boolean> {
	const client: MutationClient = cloneDeep(EmptyMutation);

	client.credentials.deleteCredentialsByUser = cloneDeep(CompleteMutation.credentials.deleteCredentialsByUser);
	client.__operation = {
		name: "deleteCredentialsByUser",
		arguments: [
			{ argName: "$user", typeName: "UserRefInput!" }
		]
	};

	const gql: string = getMutation(client);
	const args = { user };
	const result: GQLMutationResult = await executeMutation(url, "deleteCredentialsByUser", gql, args, headers);

	if (result.error != "") {
		throw new Error(result.error);
	}

	return result.mutation.credentials.deleteCredentialsByUser;
}

export async function deleteMessageById(url: string, id: number, headers: Header[]): Promise<boolean> {
	const client: MutationClient = cloneDeep(EmptyMutation);

	client.message.deleteMessageById = cloneDeep(CompleteMutation.message.deleteMessageById);
	client.__operation = {
		name: "deleteMessageById",
		arguments: [
			{ argName: "$id", typeName: "Int!" }
		]
	};

	const gql: string = getMutation(client);
	const args = { id };
	const result: GQLMutationResult = await executeMutation(url, "deleteMessageById", gql, args, headers);

	if (result.error != "") {
		throw new Error(result.error);
	}

	return result.mutation.message.deleteMessageById;
}

export async function deleteMessageBySender(url: string, sender: UserRefInput, headers: Header[]): Promise<boolean> {
	const client: MutationClient = cloneDeep(EmptyMutation);

	client.message.deleteMessageBySender = cloneDeep(CompleteMutation.message.deleteMessageBySender);
	client.__operation = {
		name: "deleteMessageBySender",
		arguments: [
			{ argName: "$sender", typeName: "UserRefInput!" }
		]
	};

	const gql: string = getMutation(client);
	const args = { sender };
	const result: GQLMutationResult = await executeMutation(url, "deleteMessageBySender", gql, args, headers);

	if (result.error != "") {
		throw new Error(result.error);
	}

	return result.mutation.message.deleteMessageBySender;
}

export async function deleteUserByEmail(url: string, email: string, headers: Header[]): Promise<boolean> {
	const client: MutationClient = cloneDeep(EmptyMutation);

	client.user.deleteUserByEmail = cloneDeep(CompleteMutation.user.deleteUserByEmail);
	client.__operation = {
		name: "deleteUserByEmail",
		arguments: [
			{ argName: "$email", typeName: "String!" }
		]
	};

	const gql: string = getMutation(client);
	const args = { email };
	const result: GQLMutationResult = await executeMutation(url, "deleteUserByEmail", gql, args, headers);

	if (result.error != "") {
		throw new Error(result.error);
	}

	return result.mutation.user.deleteUserByEmail;
}

export async function entitySubscription(url: string, headers: Header[], sink: GQLSubscriptionSink): Promise<GQLSubscriptionResult> {
	const client: SubscriptionClient = cloneDeep(EmptySubscription);

	client.entitySubscription = cloneDeep(CompleteSubscription.entitySubscription);
	client.__operation = {
		name: "entitySubscription",
		arguments: []
	};

	const gql: string = getSubscription(client);
	const args = {};
	const result: GQLSubscriptionResult = await executeSubscription(url, gql, args, headers, sink);

	if (result.error != "") {
		throw new Error(result.error);
	}

	return result;
}

export async function getMessageById(url: string, id: number, headers: Header[]): Promise<Message> {
	const client: QueryClient = cloneDeep(EmptyQuery);

	client.getMessageById = cloneDeep(CompleteQuery.getMessageById);
	client.__operation = {
		name: "getMessageById",
		arguments: [
			{ argName: "$id", typeName: "Int!" }
		]
	};

	const gql: string = getQuery(client);
	const args = { id };
	const result: GQLQueryResult = await executeQuery(url, "getMessageById", gql, args, headers);

	if (result.error != "") {
		throw new Error(result.error);
	}

	return result.query.getMessageById;
}

export async function login(url: string, email: string, password: string, headers: Header[]): Promise<string> {
	const client: MutationClient = cloneDeep(EmptyMutation);

	client.login = cloneDeep(CompleteMutation.login);
	client.__operation = {
		name: "login",
		arguments: [
			{ argName: "$email", typeName: "String!" },
			{ argName: "$password", typeName: "String!" }
		]
	};

	const gql: string = getMutation(client);
	const args = { email, password };
	const result: GQLMutationResult = await executeMutation(url, "login", gql, args, headers);

	if (result.error != "") {
		throw new Error(result.error);
	}

	return result.mutation.login;
}

export async function logout(url: string, headers: Header[]): Promise<boolean> {
	const client: MutationClient = cloneDeep(EmptyMutation);

	client.logout = cloneDeep(CompleteMutation.logout);
	client.__operation = {
		name: "logout",
		arguments: []
	};

	const gql: string = getMutation(client);
	const args = {};
	const result: GQLMutationResult = await executeMutation(url, "logout", gql, args, headers);

	if (result.error != "") {
		throw new Error(result.error);
	}

	return result.mutation.logout;
}

export async function messageListener(url: string, headers: Header[], sink: GQLSubscriptionSink): Promise<GQLSubscriptionResult> {
	const client: SubscriptionClient = cloneDeep(EmptySubscription);

	client.messageListener = cloneDeep(CompleteSubscription.messageListener);
	client.__operation = {
		name: "messageListener",
		arguments: []
	};

	const gql: string = getSubscription(client);
	const args = {};
	const result: GQLSubscriptionResult = await executeSubscription(url, gql, args, headers, sink);

	if (result.error != "") {
		throw new Error(result.error);
	}

	return result;
}

export async function readCredentialsById(url: string, id: number, headers: Header[]): Promise<Credentials | undefined> {
	const client: QueryClient = cloneDeep(EmptyQuery);

	client.credentials.readCredentialsById = cloneDeep(CompleteQuery.credentials.readCredentialsById);
	client.__operation = {
		name: "readCredentialsById",
		arguments: [
			{ argName: "$id", typeName: "Int!" }
		]
	};

	const gql: string = getQuery(client);
	const args = { id };
	const result: GQLQueryResult = await executeQuery(url, "readCredentialsById", gql, args, headers);

	if (result.error != "") {
		throw new Error(result.error);
	}

	if (!result.query.credentials.readCredentialsById) {
		return undefined;
	}

	return result.query.credentials.readCredentialsById;
}

export async function readCredentialsByPage(url: string, start: number, limit: number, order: SortOrder[], headers: Header[]): Promise<Credentials[]> {
	const client: QueryClient = cloneDeep(EmptyQuery);

	client.credentials.readCredentialsByPage = cloneDeep(CompleteQuery.credentials.readCredentialsByPage);
	client.__operation = {
		name: "readCredentialsByPage",
		arguments: [
			{ argName: "$start", typeName: "Int!" },
			{ argName: "$limit", typeName: "Int!" },
			{ argName: "$order", typeName: "[SortOrder!]!" }
		]
	};

	const gql: string = getQuery(client);
	const args = { start, limit, order };
	const result: GQLQueryResult = await executeQuery(url, "readCredentialsByPage", gql, args, headers);

	if (result.error != "") {
		throw new Error(result.error);
	}

	return result.query.credentials.readCredentialsByPage;
}

export async function readCredentialsByUser(url: string, user: UserRefInput, headers: Header[]): Promise<Credentials | undefined> {
	const client: QueryClient = cloneDeep(EmptyQuery);

	client.credentials.readCredentialsByUser = cloneDeep(CompleteQuery.credentials.readCredentialsByUser);
	client.__operation = {
		name: "readCredentialsByUser",
		arguments: [
			{ argName: "$user", typeName: "UserRefInput!" }
		]
	};

	const gql: string = getQuery(client);
	const args = { user };
	const result: GQLQueryResult = await executeQuery(url, "readCredentialsByUser", gql, args, headers);

	if (result.error != "") {
		throw new Error(result.error);
	}

	if (!result.query.credentials.readCredentialsByUser) {
		return undefined;
	}

	return result.query.credentials.readCredentialsByUser;
}

export async function readCredentialsCount(url: string, headers: Header[]): Promise<number> {
	const client: QueryClient = cloneDeep(EmptyQuery);

	client.credentials.readCredentialsCount = cloneDeep(CompleteQuery.credentials.readCredentialsCount);
	client.__operation = {
		name: "readCredentialsCount",
		arguments: []
	};

	const gql: string = getQuery(client);
	const args = {};
	const result: GQLQueryResult = await executeQuery(url, "readCredentialsCount", gql, args, headers);

	if (result.error != "") {
		throw new Error(result.error);
	}

	return result.query.credentials.readCredentialsCount;
}

export async function readMessageById(url: string, id: number, headers: Header[]): Promise<Message | undefined> {
	const client: QueryClient = cloneDeep(EmptyQuery);

	client.message.readMessageById = cloneDeep(CompleteQuery.message.readMessageById);
	client.__operation = {
		name: "readMessageById",
		arguments: [
			{ argName: "$id", typeName: "Int!" }
		]
	};

	const gql: string = getQuery(client);
	const args = { id };
	const result: GQLQueryResult = await executeQuery(url, "readMessageById", gql, args, headers);

	if (result.error != "") {
		throw new Error(result.error);
	}

	if (!result.query.message.readMessageById) {
		return undefined;
	}

	return result.query.message.readMessageById;
}

export async function readMessageByPage(url: string, start: number, limit: number, order: SortOrder[], headers: Header[]): Promise<Message[]> {
	const client: QueryClient = cloneDeep(EmptyQuery);

	client.message.readMessageByPage = cloneDeep(CompleteQuery.message.readMessageByPage);
	client.__operation = {
		name: "readMessageByPage",
		arguments: [
			{ argName: "$start", typeName: "Int!" },
			{ argName: "$limit", typeName: "Int!" },
			{ argName: "$order", typeName: "[SortOrder!]!" }
		]
	};

	const gql: string = getQuery(client);
	const args = { start, limit, order };
	const result: GQLQueryResult = await executeQuery(url, "readMessageByPage", gql, args, headers);

	if (result.error != "") {
		throw new Error(result.error);
	}

	return result.query.message.readMessageByPage;
}

export async function readMessageBySenderPageAfter(url: string, sender: UserRefInput, limit: number, headers: Header[]): Promise<Message[]> {
	const client: QueryClient = cloneDeep(EmptyQuery);

	client.message.readMessageBySenderPageAfter = cloneDeep(CompleteQuery.message.readMessageBySenderPageAfter);
	client.__operation = {
		name: "readMessageBySenderPageAfter",
		arguments: [
			{ argName: "$sender", typeName: "UserRefInput!" },
			{ argName: "$limit", typeName: "Int!" }
		]
	};

	const gql: string = getQuery(client);
	const args = { sender, limit };
	const result: GQLQueryResult = await executeQuery(url, "readMessageBySenderPageAfter", gql, args, headers);

	if (result.error != "") {
		throw new Error(result.error);
	}

	return result.query.message.readMessageBySenderPageAfter;
}

export async function readMessageBySenderPageFrom(url: string, sender: UserRefInput, limit: number, headers: Header[]): Promise<Message[]> {
	const client: QueryClient = cloneDeep(EmptyQuery);

	client.message.readMessageBySenderPageFrom = cloneDeep(CompleteQuery.message.readMessageBySenderPageFrom);
	client.__operation = {
		name: "readMessageBySenderPageFrom",
		arguments: [
			{ argName: "$sender", typeName: "UserRefInput!" },
			{ argName: "$limit", typeName: "Int!" }
		]
	};

	const gql: string = getQuery(client);
	const args = { sender, limit };
	const result: GQLQueryResult = await executeQuery(url, "readMessageBySenderPageFrom", gql, args, headers);

	if (result.error != "") {
		throw new Error(result.error);
	}

	return result.query.message.readMessageBySenderPageFrom;
}

export async function readMessageCount(url: string, headers: Header[]): Promise<number> {
	const client: QueryClient = cloneDeep(EmptyQuery);

	client.message.readMessageCount = cloneDeep(CompleteQuery.message.readMessageCount);
	client.__operation = {
		name: "readMessageCount",
		arguments: []
	};

	const gql: string = getQuery(client);
	const args = {};
	const result: GQLQueryResult = await executeQuery(url, "readMessageCount", gql, args, headers);

	if (result.error != "") {
		throw new Error(result.error);
	}

	return result.query.message.readMessageCount;
}

export async function readUserByEmail(url: string, email: string, headers: Header[]): Promise<User | undefined> {
	const client: QueryClient = cloneDeep(EmptyQuery);

	client.user.readUserByEmail = cloneDeep(CompleteQuery.user.readUserByEmail);
	client.__operation = {
		name: "readUserByEmail",
		arguments: [
			{ argName: "$email", typeName: "String!" }
		]
	};

	const gql: string = getQuery(client);
	const args = { email };
	const result: GQLQueryResult = await executeQuery(url, "readUserByEmail", gql, args, headers);

	if (result.error != "") {
		throw new Error(result.error);
	}

	if (!result.query.user.readUserByEmail) {
		return undefined;
	}

	return result.query.user.readUserByEmail;
}

export async function readUserByPage(url: string, start: number, limit: number, order: SortOrder[], headers: Header[]): Promise<User[]> {
	const client: QueryClient = cloneDeep(EmptyQuery);

	client.user.readUserByPage = cloneDeep(CompleteQuery.user.readUserByPage);
	client.__operation = {
		name: "readUserByPage",
		arguments: [
			{ argName: "$start", typeName: "Int!" },
			{ argName: "$limit", typeName: "Int!" },
			{ argName: "$order", typeName: "[SortOrder!]!" }
		]
	};

	const gql: string = getQuery(client);
	const args = { start, limit, order };
	const result: GQLQueryResult = await executeQuery(url, "readUserByPage", gql, args, headers);

	if (result.error != "") {
		throw new Error(result.error);
	}

	return result.query.user.readUserByPage;
}

export async function readUserCount(url: string, headers: Header[]): Promise<number> {
	const client: QueryClient = cloneDeep(EmptyQuery);

	client.user.readUserCount = cloneDeep(CompleteQuery.user.readUserCount);
	client.__operation = {
		name: "readUserCount",
		arguments: []
	};

	const gql: string = getQuery(client);
	const args = {};
	const result: GQLQueryResult = await executeQuery(url, "readUserCount", gql, args, headers);

	if (result.error != "") {
		throw new Error(result.error);
	}

	return result.query.user.readUserCount;
}

export async function register(url: string, user: UserInput, password: string, headers: Header[]): Promise<User> {
	const client: MutationClient = cloneDeep(EmptyMutation);

	client.register = cloneDeep(CompleteMutation.register);
	client.__operation = {
		name: "register",
		arguments: [
			{ argName: "$user", typeName: "UserInput!" },
			{ argName: "$password", typeName: "String!" }
		]
	};

	const gql: string = getMutation(client);
	const args = { user, password };
	const result: GQLMutationResult = await executeMutation(url, "register", gql, args, headers);

	if (result.error != "") {
		throw new Error(result.error);
	}

	return result.mutation.register;
}

export async function sendMessage(url: string, message: MessageInput, headers: Header[]): Promise<Message> {
	const client: MutationClient = cloneDeep(EmptyMutation);

	client.sendMessage = cloneDeep(CompleteMutation.sendMessage);
	client.__operation = {
		name: "sendMessage",
		arguments: [
			{ argName: "$message", typeName: "MessageInput!" }
		]
	};

	const gql: string = getMutation(client);
	const args = { message };
	const result: GQLMutationResult = await executeMutation(url, "sendMessage", gql, args, headers);

	if (result.error != "") {
		throw new Error(result.error);
	}

	return result.mutation.sendMessage;
}

export async function updateCredentials(url: string, credentials: CredentialsInput, headers: Header[]): Promise<Credentials | undefined> {
	const client: MutationClient = cloneDeep(EmptyMutation);

	client.credentials.updateCredentials = cloneDeep(CompleteMutation.credentials.updateCredentials);
	client.__operation = {
		name: "updateCredentials",
		arguments: [
			{ argName: "$credentials", typeName: "CredentialsInput!" }
		]
	};

	const gql: string = getMutation(client);
	const args = { credentials };
	const result: GQLMutationResult = await executeMutation(url, "updateCredentials", gql, args, headers);

	if (result.error != "") {
		throw new Error(result.error);
	}

	if (!result.mutation.credentials.updateCredentials) {
		return undefined;
	}

	return result.mutation.credentials.updateCredentials;
}

export async function updateMessage(url: string, message: MessageInput, headers: Header[]): Promise<Message | undefined> {
	const client: MutationClient = cloneDeep(EmptyMutation);

	client.message.updateMessage = cloneDeep(CompleteMutation.message.updateMessage);
	client.__operation = {
		name: "updateMessage",
		arguments: [
			{ argName: "$message", typeName: "MessageInput!" }
		]
	};

	const gql: string = getMutation(client);
	const args = { message };
	const result: GQLMutationResult = await executeMutation(url, "updateMessage", gql, args, headers);

	if (result.error != "") {
		throw new Error(result.error);
	}

	if (!result.mutation.message.updateMessage) {
		return undefined;
	}

	return result.mutation.message.updateMessage;
}

