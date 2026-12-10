import { cloneDeep } from 'es-toolkit';
import 'dotenv/config';

import { EntitySubscription, Person, PersonInput, SortOrder, SubscriptionEntityDelete } from '../model/GraphQLModel.js';
import { CompleteMutation, CompleteQuery, CompleteSubscription, EmptyMutation, EmptyQuery, EmptySubscription, MutationClient, QueryClient, SubscriptionClient } from './ClientModel.js';
import { GQLMutationResult, GQLQueryResult, GQLSubscriptionResult, GQLSubscriptionSink, Header, executeMutation, executeQuery, executeSubscription, getMutation, getQuery, getSubscription } from './Client.js';

export async function createPerson(url: string, person: PersonInput, headers: Header[]): Promise<Person | undefined> {
	const client: MutationClient = cloneDeep(EmptyMutation);

	client.person.createPerson = cloneDeep(CompleteMutation.person.createPerson);
	client.__operation = {
		name: "createPerson",
		arguments: [
			{ argName: "$person", typeName: "PersonInput!" }
		]
	};

	const gql: string = getMutation(client);
	const args = { person };
	const result: GQLMutationResult = await executeMutation(url, "createPerson", gql, args, headers);

	if (result.error != "") {
		throw new Error(result.error);
	}

	if (!result.mutation.person.createPerson) {
		return undefined;
	}

	return result.mutation.person.createPerson;
}

export async function deletePersonById(url: string, id: number, headers: Header[]): Promise<boolean> {
	const client: MutationClient = cloneDeep(EmptyMutation);

	client.person.deletePersonById = cloneDeep(CompleteMutation.person.deletePersonById);
	client.__operation = {
		name: "deletePersonById",
		arguments: [
			{ argName: "$id", typeName: "Int!" }
		]
	};

	const gql: string = getMutation(client);
	const args = { id };
	const result: GQLMutationResult = await executeMutation(url, "deletePersonById", gql, args, headers);

	if (result.error != "") {
		throw new Error(result.error);
	}

	return result.mutation.person.deletePersonById;
}

export async function deletePersonByName(url: string, name: string, headers: Header[]): Promise<boolean> {
	const client: MutationClient = cloneDeep(EmptyMutation);

	client.person.deletePersonByName = cloneDeep(CompleteMutation.person.deletePersonByName);
	client.__operation = {
		name: "deletePersonByName",
		arguments: [
			{ argName: "$name", typeName: "String!" }
		]
	};

	const gql: string = getMutation(client);
	const args = { name };
	const result: GQLMutationResult = await executeMutation(url, "deletePersonByName", gql, args, headers);

	if (result.error != "") {
		throw new Error(result.error);
	}

	return result.mutation.person.deletePersonByName;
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

export async function readPersonById(url: string, id: number, headers: Header[]): Promise<Person | undefined> {
	const client: QueryClient = cloneDeep(EmptyQuery);

	client.person.readPersonById = cloneDeep(CompleteQuery.person.readPersonById);
	client.__operation = {
		name: "readPersonById",
		arguments: [
			{ argName: "$id", typeName: "Int!" }
		]
	};

	const gql: string = getQuery(client);
	const args = { id };
	const result: GQLQueryResult = await executeQuery(url, "readPersonById", gql, args, headers);

	if (result.error != "") {
		throw new Error(result.error);
	}

	if (!result.query.person.readPersonById) {
		return undefined;
	}

	return result.query.person.readPersonById;
}

export async function readPersonByNamePageAfter(url: string, name: string, limit: number, headers: Header[]): Promise<Person[]> {
	const client: QueryClient = cloneDeep(EmptyQuery);

	client.person.readPersonByNamePageAfter = cloneDeep(CompleteQuery.person.readPersonByNamePageAfter);
	client.__operation = {
		name: "readPersonByNamePageAfter",
		arguments: [
			{ argName: "$name", typeName: "String!" },
			{ argName: "$limit", typeName: "Int!" }
		]
	};

	const gql: string = getQuery(client);
	const args = { name, limit };
	const result: GQLQueryResult = await executeQuery(url, "readPersonByNamePageAfter", gql, args, headers);

	if (result.error != "") {
		throw new Error(result.error);
	}

	return result.query.person.readPersonByNamePageAfter;
}

export async function readPersonByNamePageFrom(url: string, name: string, limit: number, headers: Header[]): Promise<Person[]> {
	const client: QueryClient = cloneDeep(EmptyQuery);

	client.person.readPersonByNamePageFrom = cloneDeep(CompleteQuery.person.readPersonByNamePageFrom);
	client.__operation = {
		name: "readPersonByNamePageFrom",
		arguments: [
			{ argName: "$name", typeName: "String!" },
			{ argName: "$limit", typeName: "Int!" }
		]
	};

	const gql: string = getQuery(client);
	const args = { name, limit };
	const result: GQLQueryResult = await executeQuery(url, "readPersonByNamePageFrom", gql, args, headers);

	if (result.error != "") {
		throw new Error(result.error);
	}

	return result.query.person.readPersonByNamePageFrom;
}

export async function readPersonByPage(url: string, start: number, limit: number, order: SortOrder[], headers: Header[]): Promise<Person[]> {
	const client: QueryClient = cloneDeep(EmptyQuery);

	client.person.readPersonByPage = cloneDeep(CompleteQuery.person.readPersonByPage);
	client.__operation = {
		name: "readPersonByPage",
		arguments: [
			{ argName: "$start", typeName: "Int!" },
			{ argName: "$limit", typeName: "Int!" },
			{ argName: "$order", typeName: "[SortOrder!]!" }
		]
	};

	const gql: string = getQuery(client);
	const args = { start, limit, order };
	const result: GQLQueryResult = await executeQuery(url, "readPersonByPage", gql, args, headers);

	if (result.error != "") {
		throw new Error(result.error);
	}

	return result.query.person.readPersonByPage;
}

export async function readPersonCount(url: string, headers: Header[]): Promise<number> {
	const client: QueryClient = cloneDeep(EmptyQuery);

	client.person.readPersonCount = cloneDeep(CompleteQuery.person.readPersonCount);
	client.__operation = {
		name: "readPersonCount",
		arguments: []
	};

	const gql: string = getQuery(client);
	const args = {};
	const result: GQLQueryResult = await executeQuery(url, "readPersonCount", gql, args, headers);

	if (result.error != "") {
		throw new Error(result.error);
	}

	return result.query.person.readPersonCount;
}

export async function updatePerson(url: string, person: PersonInput, headers: Header[]): Promise<Person | undefined> {
	const client: MutationClient = cloneDeep(EmptyMutation);

	client.person.updatePerson = cloneDeep(CompleteMutation.person.updatePerson);
	client.__operation = {
		name: "updatePerson",
		arguments: [
			{ argName: "$person", typeName: "PersonInput!" }
		]
	};

	const gql: string = getMutation(client);
	const args = { person };
	const result: GQLMutationResult = await executeMutation(url, "updatePerson", gql, args, headers);

	if (result.error != "") {
		throw new Error(result.error);
	}

	if (!result.mutation.person.updatePerson) {
		return undefined;
	}

	return result.mutation.person.updatePerson;
}

