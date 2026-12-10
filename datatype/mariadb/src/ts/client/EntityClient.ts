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
import { GraphQLIPv4 } from 'graphql-scalars';
import { GraphQLIPv6 } from 'graphql-scalars';
import { LineString } from '../scalars/CustomScalars.js';
import { MultiLineString } from '../scalars/CustomScalars.js';
import { MultiPoint } from '../scalars/CustomScalars.js';
import { MultiPolygon } from '../scalars/CustomScalars.js';
import { Point } from '../scalars/CustomScalars.js';
import { Polygon } from '../scalars/CustomScalars.js';
import { GraphQLTime } from '../scalars/CustomScalars.js';
import { GraphQLTimestamp } from 'graphql-scalars';
import { GraphQLYear } from '../scalars/CustomScalars.js';

import { EntitySubscription, MariaDbDataTypes, MariaDbDataTypesInput, SortOrder, SubscriptionEntityDelete } from '../model/GraphQLModel.js';
import { CompleteMutation, CompleteQuery, CompleteSubscription, EmptyMutation, EmptyQuery, EmptySubscription, MutationClient, QueryClient, SubscriptionClient } from './ClientModel.js';
import { GQLMutationResult, GQLQueryResult, GQLSubscriptionResult, GQLSubscriptionSink, Header, executeMutation, executeQuery, executeSubscription, getMutation, getQuery, getSubscription } from './Client.js';

export async function createMariaDbDataTypes(url: string, mariaDbDataTypes: MariaDbDataTypesInput, headers: Header[]): Promise<MariaDbDataTypes | undefined> {
	const client: MutationClient = cloneDeep(EmptyMutation);

	client.mariaDbDataTypes.createMariaDbDataTypes = cloneDeep(CompleteMutation.mariaDbDataTypes.createMariaDbDataTypes);
	client.__operation = {
		name: "createMariaDbDataTypes",
		arguments: [
			{ argName: "$mariaDbDataTypes", typeName: "MariaDbDataTypesInput!" }
		]
	};

	const gql: string = getMutation(client);
	const args = { mariaDbDataTypes: encodeMariaDbDataTypesInput(mariaDbDataTypes) };
	const result: GQLMutationResult = await executeMutation(url, "createMariaDbDataTypes", gql, args, headers);

	if (result.error != "") {
		throw new Error(result.error);
	}

	if (!result.mutation.mariaDbDataTypes.createMariaDbDataTypes) {
		return undefined;
	}

	return decodeMariaDbDataTypes(result.mutation.mariaDbDataTypes.createMariaDbDataTypes);
}

export function decodeMariaDbDataTypes(args: MariaDbDataTypes): MariaDbDataTypes {
	const mariaDbDataTypes: any = cloneDeep(args);

	mariaDbDataTypes.fieldBigint = GraphQLBigInt.parseValue(mariaDbDataTypes.fieldBigint);
	mariaDbDataTypes.fieldBinary = GraphQLBinary.parseValue(mariaDbDataTypes.fieldBinary);
	mariaDbDataTypes.fieldBit = GraphQLBit.parseValue(mariaDbDataTypes.fieldBit);
	mariaDbDataTypes.fieldBlob = GraphQLBlob.parseValue(mariaDbDataTypes.fieldBlob);
	mariaDbDataTypes.fieldDate = GraphQLDate.parseValue(mariaDbDataTypes.fieldDate);
	mariaDbDataTypes.fieldDatetime = GraphQLDateTime.parseValue(mariaDbDataTypes.fieldDatetime);
	mariaDbDataTypes.fieldGeomcollection = GeometryCollection.parseValue(mariaDbDataTypes.fieldGeomcollection);
	mariaDbDataTypes.fieldGeometry = Geometry.parseValue(mariaDbDataTypes.fieldGeometry);
	mariaDbDataTypes.fieldGeometrycollection = GeometryCollection.parseValue(mariaDbDataTypes.fieldGeometrycollection);
	mariaDbDataTypes.fieldInet4 = GraphQLIPv4.parseValue(mariaDbDataTypes.fieldInet4);
	mariaDbDataTypes.fieldInet6 = GraphQLIPv6.parseValue(mariaDbDataTypes.fieldInet6);
	mariaDbDataTypes.fieldLinestring = LineString.parseValue(mariaDbDataTypes.fieldLinestring);
	mariaDbDataTypes.fieldLongblob = GraphQLBlob.parseValue(mariaDbDataTypes.fieldLongblob);
	mariaDbDataTypes.fieldMediumblob = GraphQLBlob.parseValue(mariaDbDataTypes.fieldMediumblob);
	mariaDbDataTypes.fieldMultilinestring = MultiLineString.parseValue(mariaDbDataTypes.fieldMultilinestring);
	mariaDbDataTypes.fieldMultipoint = MultiPoint.parseValue(mariaDbDataTypes.fieldMultipoint);
	mariaDbDataTypes.fieldMultipolygon = MultiPolygon.parseValue(mariaDbDataTypes.fieldMultipolygon);
	mariaDbDataTypes.fieldPoint = Point.parseValue(mariaDbDataTypes.fieldPoint);
	mariaDbDataTypes.fieldPolygon = Polygon.parseValue(mariaDbDataTypes.fieldPolygon);
	mariaDbDataTypes.fieldTime = GraphQLTime.parseValue(mariaDbDataTypes.fieldTime);
	mariaDbDataTypes.fieldTimestamp = GraphQLTimestamp.parseValue(mariaDbDataTypes.fieldTimestamp);
	mariaDbDataTypes.fieldTinyblob = GraphQLBlob.parseValue(mariaDbDataTypes.fieldTinyblob);
	mariaDbDataTypes.fieldVarbinary = GraphQLBinary.parseValue(mariaDbDataTypes.fieldVarbinary);
	mariaDbDataTypes.fieldYear = GraphQLYear.parseValue(mariaDbDataTypes.fieldYear);

	return mariaDbDataTypes;
}

export async function deleteMariaDbDataTypesById(url: string, id: number, headers: Header[]): Promise<boolean> {
	const client: MutationClient = cloneDeep(EmptyMutation);

	client.mariaDbDataTypes.deleteMariaDbDataTypesById = cloneDeep(CompleteMutation.mariaDbDataTypes.deleteMariaDbDataTypesById);
	client.__operation = {
		name: "deleteMariaDbDataTypesById",
		arguments: [
			{ argName: "$id", typeName: "Int!" }
		]
	};

	const gql: string = getMutation(client);
	const args = { id };
	const result: GQLMutationResult = await executeMutation(url, "deleteMariaDbDataTypesById", gql, args, headers);

	if (result.error != "") {
		throw new Error(result.error);
	}

	return result.mutation.mariaDbDataTypes.deleteMariaDbDataTypesById;
}

export function encodeMariaDbDataTypesInput(args: MariaDbDataTypesInput): MariaDbDataTypesInput {
	const mariaDbDataTypes: any = cloneDeep(args);

	mariaDbDataTypes.fieldBigint = GraphQLBigInt.serialize(mariaDbDataTypes.fieldBigint);
	mariaDbDataTypes.fieldBinary = GraphQLBinary.serialize(mariaDbDataTypes.fieldBinary);
	mariaDbDataTypes.fieldBit = GraphQLBit.serialize(mariaDbDataTypes.fieldBit);
	mariaDbDataTypes.fieldBlob = GraphQLBlob.serialize(mariaDbDataTypes.fieldBlob);
	mariaDbDataTypes.fieldDate = GraphQLDate.serialize(mariaDbDataTypes.fieldDate);
	mariaDbDataTypes.fieldDatetime = GraphQLDateTime.serialize(mariaDbDataTypes.fieldDatetime);
	mariaDbDataTypes.fieldGeomcollection = GeometryCollection.serialize(mariaDbDataTypes.fieldGeomcollection);
	mariaDbDataTypes.fieldGeometry = Geometry.serialize(mariaDbDataTypes.fieldGeometry);
	mariaDbDataTypes.fieldGeometrycollection = GeometryCollection.serialize(mariaDbDataTypes.fieldGeometrycollection);
	mariaDbDataTypes.fieldInet4 = GraphQLIPv4.serialize(mariaDbDataTypes.fieldInet4);
	mariaDbDataTypes.fieldInet6 = GraphQLIPv6.serialize(mariaDbDataTypes.fieldInet6);
	mariaDbDataTypes.fieldLinestring = LineString.serialize(mariaDbDataTypes.fieldLinestring);
	mariaDbDataTypes.fieldLongblob = GraphQLBlob.serialize(mariaDbDataTypes.fieldLongblob);
	mariaDbDataTypes.fieldMediumblob = GraphQLBlob.serialize(mariaDbDataTypes.fieldMediumblob);
	mariaDbDataTypes.fieldMultilinestring = MultiLineString.serialize(mariaDbDataTypes.fieldMultilinestring);
	mariaDbDataTypes.fieldMultipoint = MultiPoint.serialize(mariaDbDataTypes.fieldMultipoint);
	mariaDbDataTypes.fieldMultipolygon = MultiPolygon.serialize(mariaDbDataTypes.fieldMultipolygon);
	mariaDbDataTypes.fieldPoint = Point.serialize(mariaDbDataTypes.fieldPoint);
	mariaDbDataTypes.fieldPolygon = Polygon.serialize(mariaDbDataTypes.fieldPolygon);
	mariaDbDataTypes.fieldTime = GraphQLTime.serialize(mariaDbDataTypes.fieldTime);
	mariaDbDataTypes.fieldTimestamp = GraphQLTimestamp.serialize(mariaDbDataTypes.fieldTimestamp);
	mariaDbDataTypes.fieldTinyblob = GraphQLBlob.serialize(mariaDbDataTypes.fieldTinyblob);
	mariaDbDataTypes.fieldVarbinary = GraphQLBinary.serialize(mariaDbDataTypes.fieldVarbinary);
	mariaDbDataTypes.fieldYear = GraphQLYear.serialize(mariaDbDataTypes.fieldYear);

	return mariaDbDataTypes;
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

export async function readMariaDbDataTypesById(url: string, id: number, headers: Header[]): Promise<MariaDbDataTypes | undefined> {
	const client: QueryClient = cloneDeep(EmptyQuery);

	client.mariaDbDataTypes.readMariaDbDataTypesById = cloneDeep(CompleteQuery.mariaDbDataTypes.readMariaDbDataTypesById);
	client.__operation = {
		name: "readMariaDbDataTypesById",
		arguments: [
			{ argName: "$id", typeName: "Int!" }
		]
	};

	const gql: string = getQuery(client);
	const args = { id };
	const result: GQLQueryResult = await executeQuery(url, "readMariaDbDataTypesById", gql, args, headers);

	if (result.error != "") {
		throw new Error(result.error);
	}

	if (!result.query.mariaDbDataTypes.readMariaDbDataTypesById) {
		return undefined;
	}

	return decodeMariaDbDataTypes(result.query.mariaDbDataTypes.readMariaDbDataTypesById);
}

export async function readMariaDbDataTypesByPage(url: string, start: number, limit: number, order: SortOrder[], headers: Header[]): Promise<MariaDbDataTypes[]> {
	const client: QueryClient = cloneDeep(EmptyQuery);

	client.mariaDbDataTypes.readMariaDbDataTypesByPage = cloneDeep(CompleteQuery.mariaDbDataTypes.readMariaDbDataTypesByPage);
	client.__operation = {
		name: "readMariaDbDataTypesByPage",
		arguments: [
			{ argName: "$start", typeName: "Int!" },
			{ argName: "$limit", typeName: "Int!" },
			{ argName: "$order", typeName: "[SortOrder!]!" }
		]
	};

	const gql: string = getQuery(client);
	const args = { start, limit, order };
	const result: GQLQueryResult = await executeQuery(url, "readMariaDbDataTypesByPage", gql, args, headers);

	if (result.error != "") {
		throw new Error(result.error);
	}

	return result.query.mariaDbDataTypes.readMariaDbDataTypesByPage.map(value => decodeMariaDbDataTypes(value));
}

export async function readMariaDbDataTypesCount(url: string, headers: Header[]): Promise<number> {
	const client: QueryClient = cloneDeep(EmptyQuery);

	client.mariaDbDataTypes.readMariaDbDataTypesCount = cloneDeep(CompleteQuery.mariaDbDataTypes.readMariaDbDataTypesCount);
	client.__operation = {
		name: "readMariaDbDataTypesCount",
		arguments: []
	};

	const gql: string = getQuery(client);
	const args = {};
	const result: GQLQueryResult = await executeQuery(url, "readMariaDbDataTypesCount", gql, args, headers);

	if (result.error != "") {
		throw new Error(result.error);
	}

	return result.query.mariaDbDataTypes.readMariaDbDataTypesCount;
}

export async function updateMariaDbDataTypes(url: string, mariaDbDataTypes: MariaDbDataTypesInput, headers: Header[]): Promise<MariaDbDataTypes | undefined> {
	const client: MutationClient = cloneDeep(EmptyMutation);

	client.mariaDbDataTypes.updateMariaDbDataTypes = cloneDeep(CompleteMutation.mariaDbDataTypes.updateMariaDbDataTypes);
	client.__operation = {
		name: "updateMariaDbDataTypes",
		arguments: [
			{ argName: "$mariaDbDataTypes", typeName: "MariaDbDataTypesInput!" }
		]
	};

	const gql: string = getMutation(client);
	const args = { mariaDbDataTypes: encodeMariaDbDataTypesInput(mariaDbDataTypes) };
	const result: GQLMutationResult = await executeMutation(url, "updateMariaDbDataTypes", gql, args, headers);

	if (result.error != "") {
		throw new Error(result.error);
	}

	if (!result.mutation.mariaDbDataTypes.updateMariaDbDataTypes) {
		return undefined;
	}

	return decodeMariaDbDataTypes(result.mutation.mariaDbDataTypes.updateMariaDbDataTypes);
}

