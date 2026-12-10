import { cloneDeep } from 'es-toolkit';
import 'dotenv/config';
import { GraphQLBigInt } from 'graphql-scalars';
import { GraphQLBinary } from '../scalars/CustomScalars.js';
import { GraphQLBit } from '../scalars/CustomScalars.js';
import { GraphQLBlob } from '../scalars/CustomScalars.js';
import { GraphQLDate } from 'graphql-scalars';
import { GraphQLDateTime } from 'graphql-scalars';
import { Geometry } from '../scalars/CustomScalars.js';
import { GeometryCollection } from '../scalars/CustomScalars.js';
import { GraphQLJSON } from 'graphql-scalars';
import { LineString } from '../scalars/CustomScalars.js';
import { MultiLineString } from '../scalars/CustomScalars.js';
import { MultiPoint } from '../scalars/CustomScalars.js';
import { MultiPolygon } from '../scalars/CustomScalars.js';
import { Point } from '../scalars/CustomScalars.js';
import { Polygon } from '../scalars/CustomScalars.js';
import { GraphQLTime } from '../scalars/CustomScalars.js';
import { GraphQLTimestamp } from 'graphql-scalars';
import { GraphQLYear } from '../scalars/CustomScalars.js';

import { EntitySubscription, MySqlDataTypes, MySqlDataTypesInput, SortOrder, SubscriptionEntityDelete } from '../model/GraphQLModel.js';
import { CompleteMutation, CompleteQuery, CompleteSubscription, EmptyMutation, EmptyQuery, EmptySubscription, MutationClient, QueryClient, SubscriptionClient } from './ClientModel.js';
import { GQLMutationResult, GQLQueryResult, GQLSubscriptionResult, GQLSubscriptionSink, Header, executeMutation, executeQuery, executeSubscription, getMutation, getQuery, getSubscription } from './Client.js';

export async function createMySqlDataTypes(url: string, mySqlDataTypes: MySqlDataTypesInput, headers: Header[]): Promise<MySqlDataTypes | undefined> {
	const client: MutationClient = cloneDeep(EmptyMutation);

	client.mySqlDataTypes.createMySqlDataTypes = cloneDeep(CompleteMutation.mySqlDataTypes.createMySqlDataTypes);
	client.__operation = {
		name: "createMySqlDataTypes",
		arguments: [
			{ argName: "$mySqlDataTypes", typeName: "MySqlDataTypesInput!" }
		]
	};

	const gql: string = getMutation(client);
	const args = { mySqlDataTypes: encodeMySqlDataTypesInput(mySqlDataTypes) };
	const result: GQLMutationResult = await executeMutation(url, "createMySqlDataTypes", gql, args, headers);

	if (result.error != "") {
		throw new Error(result.error);
	}

	if (!result.mutation.mySqlDataTypes.createMySqlDataTypes) {
		return undefined;
	}

	return decodeMySqlDataTypes(result.mutation.mySqlDataTypes.createMySqlDataTypes);
}

export function decodeMySqlDataTypes(args: MySqlDataTypes): MySqlDataTypes {
	const mySqlDataTypes: any = cloneDeep(args);

	mySqlDataTypes.fieldBigint = GraphQLBigInt.parseValue(mySqlDataTypes.fieldBigint);
	mySqlDataTypes.fieldBinary = GraphQLBinary.parseValue(mySqlDataTypes.fieldBinary);
	mySqlDataTypes.fieldBit = GraphQLBit.parseValue(mySqlDataTypes.fieldBit);
	mySqlDataTypes.fieldBlob = GraphQLBlob.parseValue(mySqlDataTypes.fieldBlob);
	mySqlDataTypes.fieldDate = GraphQLDate.parseValue(mySqlDataTypes.fieldDate);
	mySqlDataTypes.fieldDatetime = GraphQLDateTime.parseValue(mySqlDataTypes.fieldDatetime);
	mySqlDataTypes.fieldGeometry = Geometry.parseValue(mySqlDataTypes.fieldGeometry);
	mySqlDataTypes.fieldGeomcollection = GeometryCollection.parseValue(mySqlDataTypes.fieldGeomcollection);
	mySqlDataTypes.fieldGeometrycollection = GeometryCollection.parseValue(mySqlDataTypes.fieldGeometrycollection);
	mySqlDataTypes.fieldJson = GraphQLJSON.parseValue(mySqlDataTypes.fieldJson);
	mySqlDataTypes.fieldLinestring = LineString.parseValue(mySqlDataTypes.fieldLinestring);
	mySqlDataTypes.fieldLongblob = GraphQLBlob.parseValue(mySqlDataTypes.fieldLongblob);
	mySqlDataTypes.fieldMediumblob = GraphQLBlob.parseValue(mySqlDataTypes.fieldMediumblob);
	mySqlDataTypes.fieldMultilinestring = MultiLineString.parseValue(mySqlDataTypes.fieldMultilinestring);
	mySqlDataTypes.fieldMultipoint = MultiPoint.parseValue(mySqlDataTypes.fieldMultipoint);
	mySqlDataTypes.fieldMultipolygon = MultiPolygon.parseValue(mySqlDataTypes.fieldMultipolygon);
	mySqlDataTypes.fieldPoint = Point.parseValue(mySqlDataTypes.fieldPoint);
	mySqlDataTypes.fieldPolygon = Polygon.parseValue(mySqlDataTypes.fieldPolygon);
	mySqlDataTypes.fieldTime = GraphQLTime.parseValue(mySqlDataTypes.fieldTime);
	mySqlDataTypes.fieldTimestamp = GraphQLTimestamp.parseValue(mySqlDataTypes.fieldTimestamp);
	mySqlDataTypes.fieldTinyblob = GraphQLBlob.parseValue(mySqlDataTypes.fieldTinyblob);
	mySqlDataTypes.fieldVarbinary = GraphQLBinary.parseValue(mySqlDataTypes.fieldVarbinary);
	mySqlDataTypes.fieldYear = GraphQLYear.parseValue(mySqlDataTypes.fieldYear);

	return mySqlDataTypes;
}

export async function deleteMySqlDataTypesById(url: string, id: number, headers: Header[]): Promise<boolean> {
	const client: MutationClient = cloneDeep(EmptyMutation);

	client.mySqlDataTypes.deleteMySqlDataTypesById = cloneDeep(CompleteMutation.mySqlDataTypes.deleteMySqlDataTypesById);
	client.__operation = {
		name: "deleteMySqlDataTypesById",
		arguments: [
			{ argName: "$id", typeName: "Int!" }
		]
	};

	const gql: string = getMutation(client);
	const args = { id };
	const result: GQLMutationResult = await executeMutation(url, "deleteMySqlDataTypesById", gql, args, headers);

	if (result.error != "") {
		throw new Error(result.error);
	}

	return result.mutation.mySqlDataTypes.deleteMySqlDataTypesById;
}

export function encodeMySqlDataTypesInput(args: MySqlDataTypesInput): MySqlDataTypesInput {
	const mySqlDataTypes: any = cloneDeep(args);

	mySqlDataTypes.fieldBigint = GraphQLBigInt.serialize(mySqlDataTypes.fieldBigint);
	mySqlDataTypes.fieldBinary = GraphQLBinary.serialize(mySqlDataTypes.fieldBinary);
	mySqlDataTypes.fieldBit = GraphQLBit.serialize(mySqlDataTypes.fieldBit);
	mySqlDataTypes.fieldBlob = GraphQLBlob.serialize(mySqlDataTypes.fieldBlob);
	mySqlDataTypes.fieldDate = GraphQLDate.serialize(mySqlDataTypes.fieldDate);
	mySqlDataTypes.fieldDatetime = GraphQLDateTime.serialize(mySqlDataTypes.fieldDatetime);
	mySqlDataTypes.fieldGeometry = Geometry.serialize(mySqlDataTypes.fieldGeometry);
	mySqlDataTypes.fieldGeomcollection = GeometryCollection.serialize(mySqlDataTypes.fieldGeomcollection);
	mySqlDataTypes.fieldGeometrycollection = GeometryCollection.serialize(mySqlDataTypes.fieldGeometrycollection);
	mySqlDataTypes.fieldJson = GraphQLJSON.serialize(mySqlDataTypes.fieldJson);
	mySqlDataTypes.fieldLinestring = LineString.serialize(mySqlDataTypes.fieldLinestring);
	mySqlDataTypes.fieldLongblob = GraphQLBlob.serialize(mySqlDataTypes.fieldLongblob);
	mySqlDataTypes.fieldMediumblob = GraphQLBlob.serialize(mySqlDataTypes.fieldMediumblob);
	mySqlDataTypes.fieldMultilinestring = MultiLineString.serialize(mySqlDataTypes.fieldMultilinestring);
	mySqlDataTypes.fieldMultipoint = MultiPoint.serialize(mySqlDataTypes.fieldMultipoint);
	mySqlDataTypes.fieldMultipolygon = MultiPolygon.serialize(mySqlDataTypes.fieldMultipolygon);
	mySqlDataTypes.fieldPoint = Point.serialize(mySqlDataTypes.fieldPoint);
	mySqlDataTypes.fieldPolygon = Polygon.serialize(mySqlDataTypes.fieldPolygon);
	mySqlDataTypes.fieldTime = GraphQLTime.serialize(mySqlDataTypes.fieldTime);
	mySqlDataTypes.fieldTimestamp = GraphQLTimestamp.serialize(mySqlDataTypes.fieldTimestamp);
	mySqlDataTypes.fieldTinyblob = GraphQLBlob.serialize(mySqlDataTypes.fieldTinyblob);
	mySqlDataTypes.fieldVarbinary = GraphQLBinary.serialize(mySqlDataTypes.fieldVarbinary);
	mySqlDataTypes.fieldYear = GraphQLYear.serialize(mySqlDataTypes.fieldYear);

	return mySqlDataTypes;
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

export async function readMySqlDataTypesById(url: string, id: number, headers: Header[]): Promise<MySqlDataTypes | undefined> {
	const client: QueryClient = cloneDeep(EmptyQuery);

	client.mySqlDataTypes.readMySqlDataTypesById = cloneDeep(CompleteQuery.mySqlDataTypes.readMySqlDataTypesById);
	client.__operation = {
		name: "readMySqlDataTypesById",
		arguments: [
			{ argName: "$id", typeName: "Int!" }
		]
	};

	const gql: string = getQuery(client);
	const args = { id };
	const result: GQLQueryResult = await executeQuery(url, "readMySqlDataTypesById", gql, args, headers);

	if (result.error != "") {
		throw new Error(result.error);
	}

	if (!result.query.mySqlDataTypes.readMySqlDataTypesById) {
		return undefined;
	}

	return decodeMySqlDataTypes(result.query.mySqlDataTypes.readMySqlDataTypesById);
}

export async function readMySqlDataTypesByPage(url: string, start: number, limit: number, order: SortOrder[], headers: Header[]): Promise<MySqlDataTypes[]> {
	const client: QueryClient = cloneDeep(EmptyQuery);

	client.mySqlDataTypes.readMySqlDataTypesByPage = cloneDeep(CompleteQuery.mySqlDataTypes.readMySqlDataTypesByPage);
	client.__operation = {
		name: "readMySqlDataTypesByPage",
		arguments: [
			{ argName: "$start", typeName: "Int!" },
			{ argName: "$limit", typeName: "Int!" },
			{ argName: "$order", typeName: "[SortOrder!]!" }
		]
	};

	const gql: string = getQuery(client);
	const args = { start, limit, order };
	const result: GQLQueryResult = await executeQuery(url, "readMySqlDataTypesByPage", gql, args, headers);

	if (result.error != "") {
		throw new Error(result.error);
	}

	return result.query.mySqlDataTypes.readMySqlDataTypesByPage.map(value => decodeMySqlDataTypes(value));
}

export async function readMySqlDataTypesCount(url: string, headers: Header[]): Promise<number> {
	const client: QueryClient = cloneDeep(EmptyQuery);

	client.mySqlDataTypes.readMySqlDataTypesCount = cloneDeep(CompleteQuery.mySqlDataTypes.readMySqlDataTypesCount);
	client.__operation = {
		name: "readMySqlDataTypesCount",
		arguments: []
	};

	const gql: string = getQuery(client);
	const args = {};
	const result: GQLQueryResult = await executeQuery(url, "readMySqlDataTypesCount", gql, args, headers);

	if (result.error != "") {
		throw new Error(result.error);
	}

	return result.query.mySqlDataTypes.readMySqlDataTypesCount;
}

export async function updateMySqlDataTypes(url: string, mySqlDataTypes: MySqlDataTypesInput, headers: Header[]): Promise<MySqlDataTypes | undefined> {
	const client: MutationClient = cloneDeep(EmptyMutation);

	client.mySqlDataTypes.updateMySqlDataTypes = cloneDeep(CompleteMutation.mySqlDataTypes.updateMySqlDataTypes);
	client.__operation = {
		name: "updateMySqlDataTypes",
		arguments: [
			{ argName: "$mySqlDataTypes", typeName: "MySqlDataTypesInput!" }
		]
	};

	const gql: string = getMutation(client);
	const args = { mySqlDataTypes: encodeMySqlDataTypesInput(mySqlDataTypes) };
	const result: GQLMutationResult = await executeMutation(url, "updateMySqlDataTypes", gql, args, headers);

	if (result.error != "") {
		throw new Error(result.error);
	}

	if (!result.mutation.mySqlDataTypes.updateMySqlDataTypes) {
		return undefined;
	}

	return decodeMySqlDataTypes(result.mutation.mySqlDataTypes.updateMySqlDataTypes);
}

