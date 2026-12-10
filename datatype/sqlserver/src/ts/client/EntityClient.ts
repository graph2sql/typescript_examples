import { cloneDeep } from 'es-toolkit';
import 'dotenv/config';
import { GraphQLBigInt } from 'graphql-scalars';
import { GraphQLBinary } from '../scalars/CustomScalars.js';
import { GraphQLDate } from 'graphql-scalars';
import { GraphQLDateTime } from 'graphql-scalars';
import { GraphQLGeography } from '../scalars/CustomScalars.js';
import { GeometryCollection } from '../scalars/CustomScalars.js';
import { GraphQLHierarchyID } from '../scalars/CustomScalars.js';
import { GraphQLImage } from '../scalars/CustomScalars.js';
import { GraphQLMoney } from '../scalars/CustomScalars.js';
import { GraphQLRowVersion } from '../scalars/CustomScalars.js';
import { GraphQLTime } from '../scalars/CustomScalars.js';
import { GraphQLUUID } from 'graphql-scalars';
import { GraphQLXML } from '../scalars/CustomScalars.js';

import { EntitySubscription, SortOrder, SqlServerDataTypes, SqlServerDataTypesInput, SubscriptionEntityDelete } from '../model/GraphQLModel.js';
import { CompleteMutation, CompleteQuery, CompleteSubscription, EmptyMutation, EmptyQuery, EmptySubscription, MutationClient, QueryClient, SubscriptionClient } from './ClientModel.js';
import { GQLMutationResult, GQLQueryResult, GQLSubscriptionResult, GQLSubscriptionSink, Header, executeMutation, executeQuery, executeSubscription, getMutation, getQuery, getSubscription } from './Client.js';

export async function createSqlServerDataTypes(url: string, sqlServerDataTypes: SqlServerDataTypesInput, headers: Header[]): Promise<SqlServerDataTypes | undefined> {
	const client: MutationClient = cloneDeep(EmptyMutation);

	client.sqlServerDataTypes.createSqlServerDataTypes = cloneDeep(CompleteMutation.sqlServerDataTypes.createSqlServerDataTypes);
	client.__operation = {
		name: "createSqlServerDataTypes",
		arguments: [
			{ argName: "$sqlServerDataTypes", typeName: "SqlServerDataTypesInput!" }
		]
	};

	const gql: string = getMutation(client);
	const args = { sqlServerDataTypes: encodeSqlServerDataTypesInput(sqlServerDataTypes) };
	const result: GQLMutationResult = await executeMutation(url, "createSqlServerDataTypes", gql, args, headers);

	if (result.error != "") {
		throw new Error(result.error);
	}

	if (!result.mutation.sqlServerDataTypes.createSqlServerDataTypes) {
		return undefined;
	}

	return decodeSqlServerDataTypes(result.mutation.sqlServerDataTypes.createSqlServerDataTypes);
}

export function decodeSqlServerDataTypes(args: SqlServerDataTypes): SqlServerDataTypes {
	const sqlServerDataTypes: any = cloneDeep(args);

	sqlServerDataTypes.fieldBigint = GraphQLBigInt.parseValue(sqlServerDataTypes.fieldBigint);
	sqlServerDataTypes.fieldBinary = GraphQLBinary.parseValue(sqlServerDataTypes.fieldBinary);
	sqlServerDataTypes.fieldDate = GraphQLDate.parseValue(sqlServerDataTypes.fieldDate);
	sqlServerDataTypes.fieldDatetime = GraphQLDateTime.parseValue(sqlServerDataTypes.fieldDatetime);
	sqlServerDataTypes.fieldDatetime2 = GraphQLDateTime.parseValue(sqlServerDataTypes.fieldDatetime2);
	sqlServerDataTypes.fieldDatetimeoffset = GraphQLDateTime.parseValue(sqlServerDataTypes.fieldDatetimeoffset);
	sqlServerDataTypes.fieldGeography = GraphQLGeography.parseValue(sqlServerDataTypes.fieldGeography);
	sqlServerDataTypes.fieldGeometry = GeometryCollection.parseValue(sqlServerDataTypes.fieldGeometry);
	sqlServerDataTypes.fieldHierarchyid = GraphQLHierarchyID.parseValue(sqlServerDataTypes.fieldHierarchyid);
	sqlServerDataTypes.fieldImage = GraphQLImage.parseValue(sqlServerDataTypes.fieldImage);
	sqlServerDataTypes.fieldMoney = GraphQLMoney.parseValue(sqlServerDataTypes.fieldMoney);
	sqlServerDataTypes.fieldRowversion = GraphQLRowVersion.parseValue(sqlServerDataTypes.fieldRowversion);
	sqlServerDataTypes.fieldSmalldatetime = GraphQLDateTime.parseValue(sqlServerDataTypes.fieldSmalldatetime);
	sqlServerDataTypes.fieldSmallmoney = GraphQLMoney.parseValue(sqlServerDataTypes.fieldSmallmoney);
	sqlServerDataTypes.fieldSqlVariant = GraphQLBinary.parseValue(sqlServerDataTypes.fieldSqlVariant);
	sqlServerDataTypes.fieldTime = GraphQLTime.parseValue(sqlServerDataTypes.fieldTime);
	sqlServerDataTypes.fieldUniqueidentifier = GraphQLUUID.parseValue(sqlServerDataTypes.fieldUniqueidentifier);
	sqlServerDataTypes.fieldVarbinary = GraphQLBinary.parseValue(sqlServerDataTypes.fieldVarbinary);
	sqlServerDataTypes.fieldXml = GraphQLXML.parseValue(sqlServerDataTypes.fieldXml);

	return sqlServerDataTypes;
}

export async function deleteSqlServerDataTypesById(url: string, id: number, headers: Header[]): Promise<boolean> {
	const client: MutationClient = cloneDeep(EmptyMutation);

	client.sqlServerDataTypes.deleteSqlServerDataTypesById = cloneDeep(CompleteMutation.sqlServerDataTypes.deleteSqlServerDataTypesById);
	client.__operation = {
		name: "deleteSqlServerDataTypesById",
		arguments: [
			{ argName: "$id", typeName: "Int!" }
		]
	};

	const gql: string = getMutation(client);
	const args = { id };
	const result: GQLMutationResult = await executeMutation(url, "deleteSqlServerDataTypesById", gql, args, headers);

	if (result.error != "") {
		throw new Error(result.error);
	}

	return result.mutation.sqlServerDataTypes.deleteSqlServerDataTypesById;
}

export function encodeSqlServerDataTypesInput(args: SqlServerDataTypesInput): SqlServerDataTypesInput {
	const sqlServerDataTypes: any = cloneDeep(args);

	sqlServerDataTypes.fieldBigint = GraphQLBigInt.serialize(sqlServerDataTypes.fieldBigint);
	sqlServerDataTypes.fieldBinary = GraphQLBinary.serialize(sqlServerDataTypes.fieldBinary);
	sqlServerDataTypes.fieldDate = GraphQLDate.serialize(sqlServerDataTypes.fieldDate);
	sqlServerDataTypes.fieldDatetime = GraphQLDateTime.serialize(sqlServerDataTypes.fieldDatetime);
	sqlServerDataTypes.fieldDatetime2 = GraphQLDateTime.serialize(sqlServerDataTypes.fieldDatetime2);
	sqlServerDataTypes.fieldDatetimeoffset = GraphQLDateTime.serialize(sqlServerDataTypes.fieldDatetimeoffset);
	sqlServerDataTypes.fieldGeography = GraphQLGeography.serialize(sqlServerDataTypes.fieldGeography);
	sqlServerDataTypes.fieldGeometry = GeometryCollection.serialize(sqlServerDataTypes.fieldGeometry);
	sqlServerDataTypes.fieldHierarchyid = GraphQLHierarchyID.serialize(sqlServerDataTypes.fieldHierarchyid);
	sqlServerDataTypes.fieldImage = GraphQLImage.serialize(sqlServerDataTypes.fieldImage);
	sqlServerDataTypes.fieldMoney = GraphQLMoney.serialize(sqlServerDataTypes.fieldMoney);
	sqlServerDataTypes.fieldRowversion = GraphQLRowVersion.serialize(sqlServerDataTypes.fieldRowversion);
	sqlServerDataTypes.fieldSmalldatetime = GraphQLDateTime.serialize(sqlServerDataTypes.fieldSmalldatetime);
	sqlServerDataTypes.fieldSmallmoney = GraphQLMoney.serialize(sqlServerDataTypes.fieldSmallmoney);
	sqlServerDataTypes.fieldSqlVariant = GraphQLBinary.serialize(sqlServerDataTypes.fieldSqlVariant);
	sqlServerDataTypes.fieldTime = GraphQLTime.serialize(sqlServerDataTypes.fieldTime);
	sqlServerDataTypes.fieldUniqueidentifier = GraphQLUUID.serialize(sqlServerDataTypes.fieldUniqueidentifier);
	sqlServerDataTypes.fieldVarbinary = GraphQLBinary.serialize(sqlServerDataTypes.fieldVarbinary);
	sqlServerDataTypes.fieldXml = GraphQLXML.serialize(sqlServerDataTypes.fieldXml);

	return sqlServerDataTypes;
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

export async function readSqlServerDataTypesById(url: string, id: number, headers: Header[]): Promise<SqlServerDataTypes | undefined> {
	const client: QueryClient = cloneDeep(EmptyQuery);

	client.sqlServerDataTypes.readSqlServerDataTypesById = cloneDeep(CompleteQuery.sqlServerDataTypes.readSqlServerDataTypesById);
	client.__operation = {
		name: "readSqlServerDataTypesById",
		arguments: [
			{ argName: "$id", typeName: "Int!" }
		]
	};

	const gql: string = getQuery(client);
	const args = { id };
	const result: GQLQueryResult = await executeQuery(url, "readSqlServerDataTypesById", gql, args, headers);

	if (result.error != "") {
		throw new Error(result.error);
	}

	if (!result.query.sqlServerDataTypes.readSqlServerDataTypesById) {
		return undefined;
	}

	return decodeSqlServerDataTypes(result.query.sqlServerDataTypes.readSqlServerDataTypesById);
}

export async function readSqlServerDataTypesByPage(url: string, start: number, limit: number, order: SortOrder[], headers: Header[]): Promise<SqlServerDataTypes[]> {
	const client: QueryClient = cloneDeep(EmptyQuery);

	client.sqlServerDataTypes.readSqlServerDataTypesByPage = cloneDeep(CompleteQuery.sqlServerDataTypes.readSqlServerDataTypesByPage);
	client.__operation = {
		name: "readSqlServerDataTypesByPage",
		arguments: [
			{ argName: "$start", typeName: "Int!" },
			{ argName: "$limit", typeName: "Int!" },
			{ argName: "$order", typeName: "[SortOrder!]!" }
		]
	};

	const gql: string = getQuery(client);
	const args = { start, limit, order };
	const result: GQLQueryResult = await executeQuery(url, "readSqlServerDataTypesByPage", gql, args, headers);

	if (result.error != "") {
		throw new Error(result.error);
	}

	return result.query.sqlServerDataTypes.readSqlServerDataTypesByPage.map(value => decodeSqlServerDataTypes(value));
}

export async function readSqlServerDataTypesCount(url: string, headers: Header[]): Promise<number> {
	const client: QueryClient = cloneDeep(EmptyQuery);

	client.sqlServerDataTypes.readSqlServerDataTypesCount = cloneDeep(CompleteQuery.sqlServerDataTypes.readSqlServerDataTypesCount);
	client.__operation = {
		name: "readSqlServerDataTypesCount",
		arguments: []
	};

	const gql: string = getQuery(client);
	const args = {};
	const result: GQLQueryResult = await executeQuery(url, "readSqlServerDataTypesCount", gql, args, headers);

	if (result.error != "") {
		throw new Error(result.error);
	}

	return result.query.sqlServerDataTypes.readSqlServerDataTypesCount;
}

export async function updateSqlServerDataTypes(url: string, sqlServerDataTypes: SqlServerDataTypesInput, headers: Header[]): Promise<SqlServerDataTypes | undefined> {
	const client: MutationClient = cloneDeep(EmptyMutation);

	client.sqlServerDataTypes.updateSqlServerDataTypes = cloneDeep(CompleteMutation.sqlServerDataTypes.updateSqlServerDataTypes);
	client.__operation = {
		name: "updateSqlServerDataTypes",
		arguments: [
			{ argName: "$sqlServerDataTypes", typeName: "SqlServerDataTypesInput!" }
		]
	};

	const gql: string = getMutation(client);
	const args = { sqlServerDataTypes: encodeSqlServerDataTypesInput(sqlServerDataTypes) };
	const result: GQLMutationResult = await executeMutation(url, "updateSqlServerDataTypes", gql, args, headers);

	if (result.error != "") {
		throw new Error(result.error);
	}

	if (!result.mutation.sqlServerDataTypes.updateSqlServerDataTypes) {
		return undefined;
	}

	return decodeSqlServerDataTypes(result.mutation.sqlServerDataTypes.updateSqlServerDataTypes);
}

