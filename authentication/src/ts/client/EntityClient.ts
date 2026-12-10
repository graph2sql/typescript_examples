import { cloneDeep } from 'es-toolkit';
import 'dotenv/config';

import { CredentialsRefInput, SortOrder, User, UserInput } from '../model/GraphQLModel.js';
import { CompleteMutation, CompleteQuery, EmptyMutation, EmptyQuery, MutationClient, QueryClient } from './ClientModel.js';
import { GQLMutationResult, GQLQueryResult, Header, executeMutation, executeQuery, getMutation, getQuery } from './Client.js';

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

export async function deleteUserByCredentials(url: string, credentials: CredentialsRefInput, headers: Header[]): Promise<boolean> {
	const client: MutationClient = cloneDeep(EmptyMutation);

	client.user.deleteUserByCredentials = cloneDeep(CompleteMutation.user.deleteUserByCredentials);
	client.__operation = {
		name: "deleteUserByCredentials",
		arguments: [
			{ argName: "$credentials", typeName: "CredentialsRefInput!" }
		]
	};

	const gql: string = getMutation(client);
	const args = { credentials };
	const result: GQLMutationResult = await executeMutation(url, "deleteUserByCredentials", gql, args, headers);

	if (result.error != "") {
		throw new Error(result.error);
	}

	return result.mutation.user.deleteUserByCredentials;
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

export async function readUserByCredentials(url: string, credentials: CredentialsRefInput, headers: Header[]): Promise<User | undefined> {
	const client: QueryClient = cloneDeep(EmptyQuery);

	client.user.readUserByCredentials = cloneDeep(CompleteQuery.user.readUserByCredentials);
	client.__operation = {
		name: "readUserByCredentials",
		arguments: [
			{ argName: "$credentials", typeName: "CredentialsRefInput!" }
		]
	};

	const gql: string = getQuery(client);
	const args = { credentials };
	const result: GQLQueryResult = await executeQuery(url, "readUserByCredentials", gql, args, headers);

	if (result.error != "") {
		throw new Error(result.error);
	}

	if (!result.query.user.readUserByCredentials) {
		return undefined;
	}

	return result.query.user.readUserByCredentials;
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

export async function updatePassword(url: string, oldPassword: string, newPassword: string, headers: Header[]): Promise<string> {
	const client: MutationClient = cloneDeep(EmptyMutation);

	client.updatePassword = cloneDeep(CompleteMutation.updatePassword);
	client.__operation = {
		name: "updatePassword",
		arguments: [
			{ argName: "$oldPassword", typeName: "String!" },
			{ argName: "$newPassword", typeName: "String!" }
		]
	};

	const gql: string = getMutation(client);
	const args = { oldPassword, newPassword };
	const result: GQLMutationResult = await executeMutation(url, "updatePassword", gql, args, headers);

	if (result.error != "") {
		throw new Error(result.error);
	}

	return result.mutation.updatePassword;
}

export async function updateUser(url: string, user: UserInput, headers: Header[]): Promise<User | undefined> {
	const client: MutationClient = cloneDeep(EmptyMutation);

	client.user.updateUser = cloneDeep(CompleteMutation.user.updateUser);
	client.__operation = {
		name: "updateUser",
		arguments: [
			{ argName: "$user", typeName: "UserInput!" }
		]
	};

	const gql: string = getMutation(client);
	const args = { user };
	const result: GQLMutationResult = await executeMutation(url, "updateUser", gql, args, headers);

	if (result.error != "") {
		throw new Error(result.error);
	}

	if (!result.mutation.user.updateUser) {
		return undefined;
	}

	return result.mutation.user.updateUser;
}

