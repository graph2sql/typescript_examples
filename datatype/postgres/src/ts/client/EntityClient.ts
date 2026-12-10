import { cloneDeep } from 'es-toolkit';
import 'dotenv/config';
import { GraphQLBigInt } from 'graphql-scalars';
import { GraphQLBinary } from '../scalars/CustomScalars.js';
import { GraphQLBit } from '../scalars/CustomScalars.js';
import { GraphQLBox } from '../scalars/CustomScalars.js';
import { GraphQLCIDR } from '../scalars/CustomScalars.js';
import { GraphQLCircle } from '../scalars/CustomScalars.js';
import { GraphQLCurrencyMoney } from '../scalars/CustomScalars.js';
import { GraphQLDate } from 'graphql-scalars';
import { GraphQLIP } from 'graphql-scalars';
import { GraphQLInterval } from '../scalars/CustomScalars.js';
import { GraphQLJSON } from 'graphql-scalars';
import { GraphQLJSONB } from '../scalars/CustomScalars.js';
import { GraphQLLSEG } from '../scalars/CustomScalars.js';
import { GraphQLLine } from '../scalars/CustomScalars.js';
import { GraphQLMAC } from 'graphql-scalars';
import { GraphQLPGPoint } from '../scalars/CustomScalars.js';
import { GraphQLPGPolygon } from '../scalars/CustomScalars.js';
import { GraphQLPath } from '../scalars/CustomScalars.js';
import { GraphQLTime } from '../scalars/CustomScalars.js';
import { GraphQLTimeTZ } from '../scalars/CustomScalars.js';
import { GraphQLTimestamp } from 'graphql-scalars';
import { GraphQLTimestampTZ } from '../scalars/CustomScalars.js';
import { GraphQLUUID } from 'graphql-scalars';
import { GraphQLXML } from '../scalars/CustomScalars.js';

import { EntitySubscription, PostgresDataTypes, PostgresDataTypesInput, SortOrder, SubscriptionEntityDelete } from '../model/GraphQLModel.js';
import { CompleteMutation, CompleteQuery, CompleteSubscription, EmptyMutation, EmptyQuery, EmptySubscription, MutationClient, QueryClient, SubscriptionClient } from './ClientModel.js';
import { GQLMutationResult, GQLQueryResult, GQLSubscriptionResult, GQLSubscriptionSink, Header, executeMutation, executeQuery, executeSubscription, getMutation, getQuery, getSubscription } from './Client.js';

export async function createPostgresDataTypes(url: string, postgresDataTypes: PostgresDataTypesInput, headers: Header[]): Promise<PostgresDataTypes | undefined> {
	const client: MutationClient = cloneDeep(EmptyMutation);

	client.postgresDataTypes.createPostgresDataTypes = cloneDeep(CompleteMutation.postgresDataTypes.createPostgresDataTypes);
	client.__operation = {
		name: "createPostgresDataTypes",
		arguments: [
			{ argName: "$postgresDataTypes", typeName: "PostgresDataTypesInput!" }
		]
	};

	const gql: string = getMutation(client);
	const args = { postgresDataTypes: encodePostgresDataTypesInput(postgresDataTypes) };
	const result: GQLMutationResult = await executeMutation(url, "createPostgresDataTypes", gql, args, headers);

	if (result.error != "") {
		throw new Error(result.error);
	}

	if (!result.mutation.postgresDataTypes.createPostgresDataTypes) {
		return undefined;
	}

	return decodePostgresDataTypes(result.mutation.postgresDataTypes.createPostgresDataTypes);
}

export function decodePostgresDataTypes(args: PostgresDataTypes): PostgresDataTypes {
	const postgresDataTypes: any = cloneDeep(args);

	postgresDataTypes.fieldBigint = GraphQLBigInt.parseValue(postgresDataTypes.fieldBigint);
	postgresDataTypes.fieldBit = GraphQLBit.parseValue(postgresDataTypes.fieldBit);
	postgresDataTypes.fieldBitvarying = GraphQLBit.parseValue(postgresDataTypes.fieldBitvarying);
	postgresDataTypes.fieldBox = GraphQLBox.parseValue(postgresDataTypes.fieldBox);
	postgresDataTypes.fieldBytea = GraphQLBinary.parseValue(postgresDataTypes.fieldBytea);
	postgresDataTypes.fieldCidr = GraphQLCIDR.parseValue(postgresDataTypes.fieldCidr);
	postgresDataTypes.fieldCircle = GraphQLCircle.parseValue(postgresDataTypes.fieldCircle);
	postgresDataTypes.fieldDate = GraphQLDate.parseValue(postgresDataTypes.fieldDate);
	postgresDataTypes.fieldInet = GraphQLIP.parseValue(postgresDataTypes.fieldInet);
	postgresDataTypes.fieldInterval = GraphQLInterval.parseValue(postgresDataTypes.fieldInterval);
	postgresDataTypes.fieldJson = GraphQLJSON.parseValue(postgresDataTypes.fieldJson);
	postgresDataTypes.fieldJsonb = GraphQLJSONB.parseValue(postgresDataTypes.fieldJsonb);
	postgresDataTypes.fieldLine = GraphQLLine.parseValue(postgresDataTypes.fieldLine);
	postgresDataTypes.fieldLseg = GraphQLLSEG.parseValue(postgresDataTypes.fieldLseg);
	postgresDataTypes.fieldMacaddr = GraphQLMAC.parseValue(postgresDataTypes.fieldMacaddr);
	postgresDataTypes.fieldMacaddr8 = GraphQLMAC.parseValue(postgresDataTypes.fieldMacaddr8);
	postgresDataTypes.fieldMoney = GraphQLCurrencyMoney.parseValue(postgresDataTypes.fieldMoney);
	postgresDataTypes.fieldPath = GraphQLPath.parseValue(postgresDataTypes.fieldPath);
	postgresDataTypes.fieldPoint = GraphQLPGPoint.parseValue(postgresDataTypes.fieldPoint);
	postgresDataTypes.fieldPolygon = GraphQLPGPolygon.parseValue(postgresDataTypes.fieldPolygon);
	postgresDataTypes.fieldTime = GraphQLTime.parseValue(postgresDataTypes.fieldTime);
	postgresDataTypes.fieldTimewithtimezone = GraphQLTimeTZ.parseValue(postgresDataTypes.fieldTimewithtimezone);
	postgresDataTypes.fieldTimewithouttimezone = GraphQLTime.parseValue(postgresDataTypes.fieldTimewithouttimezone);
	postgresDataTypes.fieldTimetz = GraphQLTimeTZ.parseValue(postgresDataTypes.fieldTimetz);
	postgresDataTypes.fieldTimestamp = GraphQLTimestamp.parseValue(postgresDataTypes.fieldTimestamp);
	postgresDataTypes.fieldTimestamptz = GraphQLTimestampTZ.parseValue(postgresDataTypes.fieldTimestamptz);
	postgresDataTypes.fieldTimestampwithouttimezone = GraphQLTimestamp.parseValue(postgresDataTypes.fieldTimestampwithouttimezone);
	postgresDataTypes.fieldTimestampwithtimezone = GraphQLTimestampTZ.parseValue(postgresDataTypes.fieldTimestampwithtimezone);
	postgresDataTypes.fieldUuid = GraphQLUUID.parseValue(postgresDataTypes.fieldUuid);
	postgresDataTypes.fieldVarbit = GraphQLBit.parseValue(postgresDataTypes.fieldVarbit);
	postgresDataTypes.fieldXml = GraphQLXML.parseValue(postgresDataTypes.fieldXml);

	return postgresDataTypes;
}

export async function deletePostgresDataTypesById(url: string, id: number, headers: Header[]): Promise<boolean> {
	const client: MutationClient = cloneDeep(EmptyMutation);

	client.postgresDataTypes.deletePostgresDataTypesById = cloneDeep(CompleteMutation.postgresDataTypes.deletePostgresDataTypesById);
	client.__operation = {
		name: "deletePostgresDataTypesById",
		arguments: [
			{ argName: "$id", typeName: "Int!" }
		]
	};

	const gql: string = getMutation(client);
	const args = { id };
	const result: GQLMutationResult = await executeMutation(url, "deletePostgresDataTypesById", gql, args, headers);

	if (result.error != "") {
		throw new Error(result.error);
	}

	return result.mutation.postgresDataTypes.deletePostgresDataTypesById;
}

export function encodePostgresDataTypesInput(args: PostgresDataTypesInput): PostgresDataTypesInput {
	const postgresDataTypes: any = cloneDeep(args);

	postgresDataTypes.fieldBigint = GraphQLBigInt.serialize(postgresDataTypes.fieldBigint);
	postgresDataTypes.fieldBit = GraphQLBit.serialize(postgresDataTypes.fieldBit);
	postgresDataTypes.fieldBitvarying = GraphQLBit.serialize(postgresDataTypes.fieldBitvarying);
	postgresDataTypes.fieldBox = GraphQLBox.serialize(postgresDataTypes.fieldBox);
	postgresDataTypes.fieldBytea = GraphQLBinary.serialize(postgresDataTypes.fieldBytea);
	postgresDataTypes.fieldCidr = GraphQLCIDR.serialize(postgresDataTypes.fieldCidr);
	postgresDataTypes.fieldCircle = GraphQLCircle.serialize(postgresDataTypes.fieldCircle);
	postgresDataTypes.fieldDate = GraphQLDate.serialize(postgresDataTypes.fieldDate);
	postgresDataTypes.fieldInet = GraphQLIP.serialize(postgresDataTypes.fieldInet);
	postgresDataTypes.fieldInterval = GraphQLInterval.serialize(postgresDataTypes.fieldInterval);
	postgresDataTypes.fieldJson = GraphQLJSON.serialize(postgresDataTypes.fieldJson);
	postgresDataTypes.fieldJsonb = GraphQLJSONB.serialize(postgresDataTypes.fieldJsonb);
	postgresDataTypes.fieldLine = GraphQLLine.serialize(postgresDataTypes.fieldLine);
	postgresDataTypes.fieldLseg = GraphQLLSEG.serialize(postgresDataTypes.fieldLseg);
	postgresDataTypes.fieldMacaddr = GraphQLMAC.serialize(postgresDataTypes.fieldMacaddr);
	postgresDataTypes.fieldMacaddr8 = GraphQLMAC.serialize(postgresDataTypes.fieldMacaddr8);
	postgresDataTypes.fieldMoney = GraphQLCurrencyMoney.serialize(postgresDataTypes.fieldMoney);
	postgresDataTypes.fieldPath = GraphQLPath.serialize(postgresDataTypes.fieldPath);
	postgresDataTypes.fieldPoint = GraphQLPGPoint.serialize(postgresDataTypes.fieldPoint);
	postgresDataTypes.fieldPolygon = GraphQLPGPolygon.serialize(postgresDataTypes.fieldPolygon);
	postgresDataTypes.fieldTime = GraphQLTime.serialize(postgresDataTypes.fieldTime);
	postgresDataTypes.fieldTimewithtimezone = GraphQLTimeTZ.serialize(postgresDataTypes.fieldTimewithtimezone);
	postgresDataTypes.fieldTimewithouttimezone = GraphQLTime.serialize(postgresDataTypes.fieldTimewithouttimezone);
	postgresDataTypes.fieldTimetz = GraphQLTimeTZ.serialize(postgresDataTypes.fieldTimetz);
	postgresDataTypes.fieldTimestamp = GraphQLTimestamp.serialize(postgresDataTypes.fieldTimestamp);
	postgresDataTypes.fieldTimestamptz = GraphQLTimestampTZ.serialize(postgresDataTypes.fieldTimestamptz);
	postgresDataTypes.fieldTimestampwithouttimezone = GraphQLTimestamp.serialize(postgresDataTypes.fieldTimestampwithouttimezone);
	postgresDataTypes.fieldTimestampwithtimezone = GraphQLTimestampTZ.serialize(postgresDataTypes.fieldTimestampwithtimezone);
	postgresDataTypes.fieldUuid = GraphQLUUID.serialize(postgresDataTypes.fieldUuid);
	postgresDataTypes.fieldVarbit = GraphQLBit.serialize(postgresDataTypes.fieldVarbit);
	postgresDataTypes.fieldXml = GraphQLXML.serialize(postgresDataTypes.fieldXml);

	return postgresDataTypes;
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

export async function readPostgresDataTypesById(url: string, id: number, headers: Header[]): Promise<PostgresDataTypes | undefined> {
	const client: QueryClient = cloneDeep(EmptyQuery);

	client.postgresDataTypes.readPostgresDataTypesById = cloneDeep(CompleteQuery.postgresDataTypes.readPostgresDataTypesById);
	client.__operation = {
		name: "readPostgresDataTypesById",
		arguments: [
			{ argName: "$id", typeName: "Int!" }
		]
	};

	const gql: string = getQuery(client);
	const args = { id };
	const result: GQLQueryResult = await executeQuery(url, "readPostgresDataTypesById", gql, args, headers);

	if (result.error != "") {
		throw new Error(result.error);
	}

	if (!result.query.postgresDataTypes.readPostgresDataTypesById) {
		return undefined;
	}

	return decodePostgresDataTypes(result.query.postgresDataTypes.readPostgresDataTypesById);
}

export async function readPostgresDataTypesByPage(url: string, start: number, limit: number, order: SortOrder[], headers: Header[]): Promise<PostgresDataTypes[]> {
	const client: QueryClient = cloneDeep(EmptyQuery);

	client.postgresDataTypes.readPostgresDataTypesByPage = cloneDeep(CompleteQuery.postgresDataTypes.readPostgresDataTypesByPage);
	client.__operation = {
		name: "readPostgresDataTypesByPage",
		arguments: [
			{ argName: "$start", typeName: "Int!" },
			{ argName: "$limit", typeName: "Int!" },
			{ argName: "$order", typeName: "[SortOrder!]!" }
		]
	};

	const gql: string = getQuery(client);
	const args = { start, limit, order };
	const result: GQLQueryResult = await executeQuery(url, "readPostgresDataTypesByPage", gql, args, headers);

	if (result.error != "") {
		throw new Error(result.error);
	}

	return result.query.postgresDataTypes.readPostgresDataTypesByPage.map(value => decodePostgresDataTypes(value));
}

export async function readPostgresDataTypesCount(url: string, headers: Header[]): Promise<number> {
	const client: QueryClient = cloneDeep(EmptyQuery);

	client.postgresDataTypes.readPostgresDataTypesCount = cloneDeep(CompleteQuery.postgresDataTypes.readPostgresDataTypesCount);
	client.__operation = {
		name: "readPostgresDataTypesCount",
		arguments: []
	};

	const gql: string = getQuery(client);
	const args = {};
	const result: GQLQueryResult = await executeQuery(url, "readPostgresDataTypesCount", gql, args, headers);

	if (result.error != "") {
		throw new Error(result.error);
	}

	return result.query.postgresDataTypes.readPostgresDataTypesCount;
}

export async function updatePostgresDataTypes(url: string, postgresDataTypes: PostgresDataTypesInput, headers: Header[]): Promise<PostgresDataTypes | undefined> {
	const client: MutationClient = cloneDeep(EmptyMutation);

	client.postgresDataTypes.updatePostgresDataTypes = cloneDeep(CompleteMutation.postgresDataTypes.updatePostgresDataTypes);
	client.__operation = {
		name: "updatePostgresDataTypes",
		arguments: [
			{ argName: "$postgresDataTypes", typeName: "PostgresDataTypesInput!" }
		]
	};

	const gql: string = getMutation(client);
	const args = { postgresDataTypes: encodePostgresDataTypesInput(postgresDataTypes) };
	const result: GQLMutationResult = await executeMutation(url, "updatePostgresDataTypes", gql, args, headers);

	if (result.error != "") {
		throw new Error(result.error);
	}

	if (!result.mutation.postgresDataTypes.updatePostgresDataTypes) {
		return undefined;
	}

	return decodePostgresDataTypes(result.mutation.postgresDataTypes.updatePostgresDataTypes);
}

