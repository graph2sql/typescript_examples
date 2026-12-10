import { cloneDeep } from 'es-toolkit';
import 'dotenv/config';
import { GraphQLBinary } from '../scalars/CustomScalars.js';
import { GraphQLBlob } from '../scalars/CustomScalars.js';
import { GraphQLDate } from 'graphql-scalars';
import { GraphQLTimestamp } from 'graphql-scalars';
import { GraphQLTimestampTZ } from '../scalars/CustomScalars.js';

import { EntitySubscription, OracleDataTypes, OracleDataTypesInput, SortOrder, SubscriptionEntityDelete } from '../model/GraphQLModel.js';
import { CompleteMutation, CompleteQuery, CompleteSubscription, EmptyMutation, EmptyQuery, EmptySubscription, MutationClient, QueryClient, SubscriptionClient } from './ClientModel.js';
import { GQLMutationResult, GQLQueryResult, GQLSubscriptionResult, GQLSubscriptionSink, Header, executeMutation, executeQuery, executeSubscription, getMutation, getQuery, getSubscription } from './Client.js';

export async function createOracleDataTypes(url: string, oracleDataTypes: OracleDataTypesInput, headers: Header[]): Promise<OracleDataTypes | undefined> {
	const client: MutationClient = cloneDeep(EmptyMutation);

	client.oracleDataTypes.createOracleDataTypes = cloneDeep(CompleteMutation.oracleDataTypes.createOracleDataTypes);
	client.__operation = {
		name: "createOracleDataTypes",
		arguments: [
			{ argName: "$oracleDataTypes", typeName: "OracleDataTypesInput!" }
		]
	};

	const gql: string = getMutation(client);
	const args = { oracleDataTypes: encodeOracleDataTypesInput(oracleDataTypes) };
	const result: GQLMutationResult = await executeMutation(url, "createOracleDataTypes", gql, args, headers);

	if (result.error != "") {
		throw new Error(result.error);
	}

	if (!result.mutation.oracleDataTypes.createOracleDataTypes) {
		return undefined;
	}

	return decodeOracleDataTypes(result.mutation.oracleDataTypes.createOracleDataTypes);
}

export function decodeOracleDataTypes(args: OracleDataTypes): OracleDataTypes {
	const oracleDataTypes: any = cloneDeep(args);

	oracleDataTypes.fieldBlob = GraphQLBlob.parseValue(oracleDataTypes.fieldBlob);
	oracleDataTypes.fieldDate = GraphQLDate.parseValue(oracleDataTypes.fieldDate);
	oracleDataTypes.fieldLongRaw = GraphQLBinary.parseValue(oracleDataTypes.fieldLongRaw);
	oracleDataTypes.fieldRaw = GraphQLBinary.parseValue(oracleDataTypes.fieldRaw);
	oracleDataTypes.fieldTimestamp = GraphQLTimestamp.parseValue(oracleDataTypes.fieldTimestamp);
	oracleDataTypes.fieldTimestampWithLocalTimeZone = GraphQLTimestamp.parseValue(oracleDataTypes.fieldTimestampWithLocalTimeZone);
	oracleDataTypes.fieldTimestampWithTimeZone = GraphQLTimestampTZ.parseValue(oracleDataTypes.fieldTimestampWithTimeZone);

	return oracleDataTypes;
}

export async function deleteOracleDataTypesById(url: string, id: number, headers: Header[]): Promise<boolean> {
	const client: MutationClient = cloneDeep(EmptyMutation);

	client.oracleDataTypes.deleteOracleDataTypesById = cloneDeep(CompleteMutation.oracleDataTypes.deleteOracleDataTypesById);
	client.__operation = {
		name: "deleteOracleDataTypesById",
		arguments: [
			{ argName: "$id", typeName: "Int!" }
		]
	};

	const gql: string = getMutation(client);
	const args = { id };
	const result: GQLMutationResult = await executeMutation(url, "deleteOracleDataTypesById", gql, args, headers);

	if (result.error != "") {
		throw new Error(result.error);
	}

	return result.mutation.oracleDataTypes.deleteOracleDataTypesById;
}

export function encodeOracleDataTypesInput(args: OracleDataTypesInput): OracleDataTypesInput {
	const oracleDataTypes: any = cloneDeep(args);

	oracleDataTypes.fieldBlob = GraphQLBlob.serialize(oracleDataTypes.fieldBlob);
	oracleDataTypes.fieldDate = GraphQLDate.serialize(oracleDataTypes.fieldDate);
	oracleDataTypes.fieldLongRaw = GraphQLBinary.serialize(oracleDataTypes.fieldLongRaw);
	oracleDataTypes.fieldRaw = GraphQLBinary.serialize(oracleDataTypes.fieldRaw);
	oracleDataTypes.fieldTimestamp = GraphQLTimestamp.serialize(oracleDataTypes.fieldTimestamp);
	oracleDataTypes.fieldTimestampWithLocalTimeZone = GraphQLTimestamp.serialize(oracleDataTypes.fieldTimestampWithLocalTimeZone);
	oracleDataTypes.fieldTimestampWithTimeZone = GraphQLTimestampTZ.serialize(oracleDataTypes.fieldTimestampWithTimeZone);

	return oracleDataTypes;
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

export async function readOracleDataTypesById(url: string, id: number, headers: Header[]): Promise<OracleDataTypes | undefined> {
	const client: QueryClient = cloneDeep(EmptyQuery);

	client.oracleDataTypes.readOracleDataTypesById = cloneDeep(CompleteQuery.oracleDataTypes.readOracleDataTypesById);
	client.__operation = {
		name: "readOracleDataTypesById",
		arguments: [
			{ argName: "$id", typeName: "Int!" }
		]
	};

	const gql: string = getQuery(client);
	const args = { id };
	const result: GQLQueryResult = await executeQuery(url, "readOracleDataTypesById", gql, args, headers);

	if (result.error != "") {
		throw new Error(result.error);
	}

	if (!result.query.oracleDataTypes.readOracleDataTypesById) {
		return undefined;
	}

	return decodeOracleDataTypes(result.query.oracleDataTypes.readOracleDataTypesById);
}

export async function readOracleDataTypesByPage(url: string, start: number, limit: number, order: SortOrder[], headers: Header[]): Promise<OracleDataTypes[]> {
	const client: QueryClient = cloneDeep(EmptyQuery);

	client.oracleDataTypes.readOracleDataTypesByPage = cloneDeep(CompleteQuery.oracleDataTypes.readOracleDataTypesByPage);
	client.__operation = {
		name: "readOracleDataTypesByPage",
		arguments: [
			{ argName: "$start", typeName: "Int!" },
			{ argName: "$limit", typeName: "Int!" },
			{ argName: "$order", typeName: "[SortOrder!]!" }
		]
	};

	const gql: string = getQuery(client);
	const args = { start, limit, order };
	const result: GQLQueryResult = await executeQuery(url, "readOracleDataTypesByPage", gql, args, headers);

	if (result.error != "") {
		throw new Error(result.error);
	}

	return result.query.oracleDataTypes.readOracleDataTypesByPage.map(value => decodeOracleDataTypes(value));
}

export async function readOracleDataTypesCount(url: string, headers: Header[]): Promise<number> {
	const client: QueryClient = cloneDeep(EmptyQuery);

	client.oracleDataTypes.readOracleDataTypesCount = cloneDeep(CompleteQuery.oracleDataTypes.readOracleDataTypesCount);
	client.__operation = {
		name: "readOracleDataTypesCount",
		arguments: []
	};

	const gql: string = getQuery(client);
	const args = {};
	const result: GQLQueryResult = await executeQuery(url, "readOracleDataTypesCount", gql, args, headers);

	if (result.error != "") {
		throw new Error(result.error);
	}

	return result.query.oracleDataTypes.readOracleDataTypesCount;
}

export async function updateOracleDataTypes(url: string, oracleDataTypes: OracleDataTypesInput, headers: Header[]): Promise<OracleDataTypes | undefined> {
	const client: MutationClient = cloneDeep(EmptyMutation);

	client.oracleDataTypes.updateOracleDataTypes = cloneDeep(CompleteMutation.oracleDataTypes.updateOracleDataTypes);
	client.__operation = {
		name: "updateOracleDataTypes",
		arguments: [
			{ argName: "$oracleDataTypes", typeName: "OracleDataTypesInput!" }
		]
	};

	const gql: string = getMutation(client);
	const args = { oracleDataTypes: encodeOracleDataTypesInput(oracleDataTypes) };
	const result: GQLMutationResult = await executeMutation(url, "updateOracleDataTypes", gql, args, headers);

	if (result.error != "") {
		throw new Error(result.error);
	}

	if (!result.mutation.oracleDataTypes.updateOracleDataTypes) {
		return undefined;
	}

	return decodeOracleDataTypes(result.mutation.oracleDataTypes.updateOracleDataTypes);
}

