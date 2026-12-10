import { cloneDeep } from 'es-toolkit';
import 'dotenv/config';

import { Person, PersonInput, SortOrder } from '../model/GraphQLModel.js';
import { CompleteMutation, CompleteQuery, EmptyMutation, EmptyQuery, MutationClient, QueryClient } from './ClientModel.js';
import { GQLMutationResult, GQLQueryResult, Header, executeMutation, executeQuery, getMutation, getQuery } from './Client.js';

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

