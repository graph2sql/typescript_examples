import { cloneDeep } from 'es-toolkit';
import 'dotenv/config';
import { GraphQLBigInt } from 'graphql-scalars';
import { GraphQLBlob } from '../scalars/CustomScalars.js';
import { GraphQLDate } from 'graphql-scalars';
import { GraphQLDateTime } from 'graphql-scalars';

import { EntitySubscription, SortOrder, SqLite3DataTypes, SqLite3DataTypesInput, SubscriptionEntityDelete } from '../model/GraphQLModel.js';
import { CompleteMutation, CompleteQuery, CompleteSubscription, EmptyMutation, EmptyQuery, EmptySubscription, MutationClient, QueryClient, SubscriptionClient } from './ClientModel.js';
import { GQLMutationResult, GQLQueryResult, GQLSubscriptionResult, GQLSubscriptionSink, Header, executeMutation, executeQuery, executeSubscription, getMutation, getQuery, getSubscription } from './Client.js';

export async function createSqLite3DataTypes(url: string, sqLite3DataTypes: SqLite3DataTypesInput, headers: Header[]): Promise<SqLite3DataTypes | undefined> {
	const client: MutationClient = cloneDeep(EmptyMutation);

	client.sqLite3DataTypes.createSqLite3DataTypes = cloneDeep(CompleteMutation.sqLite3DataTypes.createSqLite3DataTypes);
	client.__operation = {
		name: "createSqLite3DataTypes",
		arguments: [
			{ argName: "$sqLite3DataTypes", typeName: "SqLite3DataTypesInput!" }
		]
	};

	const gql: string = getMutation(client);
	const args = { sqLite3DataTypes: encodeSqLite3DataTypesInput(sqLite3DataTypes) };
	const result: GQLMutationResult = await executeMutation(url, "createSqLite3DataTypes", gql, args, headers);

	if (result.error != "") {
		throw new Error(result.error);
	}

	if (!result.mutation.sqLite3DataTypes.createSqLite3DataTypes) {
		return undefined;
	}

	return decodeSqLite3DataTypes(result.mutation.sqLite3DataTypes.createSqLite3DataTypes);
}

export function decodeSqLite3DataTypes(args: SqLite3DataTypes): SqLite3DataTypes {
	const sqLite3DataTypes: any = cloneDeep(args);

	sqLite3DataTypes.fieldBigint = GraphQLBigInt.parseValue(sqLite3DataTypes.fieldBigint);
	sqLite3DataTypes.fieldBlob = GraphQLBlob.parseValue(sqLite3DataTypes.fieldBlob);
	sqLite3DataTypes.fieldDate = GraphQLDate.parseValue(sqLite3DataTypes.fieldDate);
	sqLite3DataTypes.fieldDatetime = GraphQLDateTime.parseValue(sqLite3DataTypes.fieldDatetime);
	sqLite3DataTypes.fieldInt8 = GraphQLBigInt.parseValue(sqLite3DataTypes.fieldInt8);
	sqLite3DataTypes.fieldUnsignedbigint = GraphQLBigInt.parseValue(sqLite3DataTypes.fieldUnsignedbigint);

	return sqLite3DataTypes;
}

export async function deleteSqLite3DataTypesById(url: string, id: number, headers: Header[]): Promise<boolean> {
	const client: MutationClient = cloneDeep(EmptyMutation);

	client.sqLite3DataTypes.deleteSqLite3DataTypesById = cloneDeep(CompleteMutation.sqLite3DataTypes.deleteSqLite3DataTypesById);
	client.__operation = {
		name: "deleteSqLite3DataTypesById",
		arguments: [
			{ argName: "$id", typeName: "Int!" }
		]
	};

	const gql: string = getMutation(client);
	const args = { id };
	const result: GQLMutationResult = await executeMutation(url, "deleteSqLite3DataTypesById", gql, args, headers);

	if (result.error != "") {
		throw new Error(result.error);
	}

	return result.mutation.sqLite3DataTypes.deleteSqLite3DataTypesById;
}

export function encodeSqLite3DataTypesInput(args: SqLite3DataTypesInput): SqLite3DataTypesInput {
	const sqLite3DataTypes: any = cloneDeep(args);

	sqLite3DataTypes.fieldBigint = GraphQLBigInt.serialize(sqLite3DataTypes.fieldBigint);
	sqLite3DataTypes.fieldBlob = GraphQLBlob.serialize(sqLite3DataTypes.fieldBlob);
	sqLite3DataTypes.fieldDate = GraphQLDate.serialize(sqLite3DataTypes.fieldDate);
	sqLite3DataTypes.fieldDatetime = GraphQLDateTime.serialize(sqLite3DataTypes.fieldDatetime);
	sqLite3DataTypes.fieldInt8 = GraphQLBigInt.serialize(sqLite3DataTypes.fieldInt8);
	sqLite3DataTypes.fieldUnsignedbigint = GraphQLBigInt.serialize(sqLite3DataTypes.fieldUnsignedbigint);

	return sqLite3DataTypes;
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

export async function readSqLite3DataTypesById(url: string, id: number, headers: Header[]): Promise<SqLite3DataTypes | undefined> {
	const client: QueryClient = cloneDeep(EmptyQuery);

	client.sqLite3DataTypes.readSqLite3DataTypesById = cloneDeep(CompleteQuery.sqLite3DataTypes.readSqLite3DataTypesById);
	client.__operation = {
		name: "readSqLite3DataTypesById",
		arguments: [
			{ argName: "$id", typeName: "Int!" }
		]
	};

	const gql: string = getQuery(client);
	const args = { id };
	const result: GQLQueryResult = await executeQuery(url, "readSqLite3DataTypesById", gql, args, headers);

	if (result.error != "") {
		throw new Error(result.error);
	}

	if (!result.query.sqLite3DataTypes.readSqLite3DataTypesById) {
		return undefined;
	}

	return decodeSqLite3DataTypes(result.query.sqLite3DataTypes.readSqLite3DataTypesById);
}

export async function readSqLite3DataTypesByPage(url: string, start: number, limit: number, order: SortOrder[], headers: Header[]): Promise<SqLite3DataTypes[]> {
	const client: QueryClient = cloneDeep(EmptyQuery);

	client.sqLite3DataTypes.readSqLite3DataTypesByPage = cloneDeep(CompleteQuery.sqLite3DataTypes.readSqLite3DataTypesByPage);
	client.__operation = {
		name: "readSqLite3DataTypesByPage",
		arguments: [
			{ argName: "$start", typeName: "Int!" },
			{ argName: "$limit", typeName: "Int!" },
			{ argName: "$order", typeName: "[SortOrder!]!" }
		]
	};

	const gql: string = getQuery(client);
	const args = { start, limit, order };
	const result: GQLQueryResult = await executeQuery(url, "readSqLite3DataTypesByPage", gql, args, headers);

	if (result.error != "") {
		throw new Error(result.error);
	}

	return result.query.sqLite3DataTypes.readSqLite3DataTypesByPage.map(value => decodeSqLite3DataTypes(value));
}

export async function readSqLite3DataTypesCount(url: string, headers: Header[]): Promise<number> {
	const client: QueryClient = cloneDeep(EmptyQuery);

	client.sqLite3DataTypes.readSqLite3DataTypesCount = cloneDeep(CompleteQuery.sqLite3DataTypes.readSqLite3DataTypesCount);
	client.__operation = {
		name: "readSqLite3DataTypesCount",
		arguments: []
	};

	const gql: string = getQuery(client);
	const args = {};
	const result: GQLQueryResult = await executeQuery(url, "readSqLite3DataTypesCount", gql, args, headers);

	if (result.error != "") {
		throw new Error(result.error);
	}

	return result.query.sqLite3DataTypes.readSqLite3DataTypesCount;
}

export async function updateSqLite3DataTypes(url: string, sqLite3DataTypes: SqLite3DataTypesInput, headers: Header[]): Promise<SqLite3DataTypes | undefined> {
	const client: MutationClient = cloneDeep(EmptyMutation);

	client.sqLite3DataTypes.updateSqLite3DataTypes = cloneDeep(CompleteMutation.sqLite3DataTypes.updateSqLite3DataTypes);
	client.__operation = {
		name: "updateSqLite3DataTypes",
		arguments: [
			{ argName: "$sqLite3DataTypes", typeName: "SqLite3DataTypesInput!" }
		]
	};

	const gql: string = getMutation(client);
	const args = { sqLite3DataTypes: encodeSqLite3DataTypesInput(sqLite3DataTypes) };
	const result: GQLMutationResult = await executeMutation(url, "updateSqLite3DataTypes", gql, args, headers);

	if (result.error != "") {
		throw new Error(result.error);
	}

	if (!result.mutation.sqLite3DataTypes.updateSqLite3DataTypes) {
		return undefined;
	}

	return decodeSqLite3DataTypes(result.mutation.sqLite3DataTypes.updateSqLite3DataTypes);
}

