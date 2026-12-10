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

export enum SubscriptionAction {
	created = 'created',
	deleted = 'deleted',
	updated = 'updated'
}

// types

export type EntitySubscriptionPayload = {
	entity: string;
	action: SubscriptionAction;
	data: SubscriptionData;
}

export type MySqlDataTypes = {
	id: number;
	fieldBigint: bigint;
	fieldBinary: any;
	fieldBit: string;
	fieldBlob: any;
	fieldBool: boolean;
	fieldBoolean: boolean;
	fieldChar: string;
	fieldDate: Date;
	fieldDatetime: Date;
	fieldDec: number;
	fieldDecimal: number;
	fieldDouble: number;
	fieldDoubleprecision: number;
	fieldEnum: string;
	fieldFixed: number;
	fieldFloat: number;
	fieldGeometry: any;
	fieldGeomcollection: any;
	fieldGeometrycollection: any;
	fieldInt: number;
	fieldInteger: number;
	fieldJson: any;
	fieldLinestring: any;
	fieldLongblob: any;
	fieldLongtext: string;
	fieldMediumblob: any;
	fieldMediumint: number;
	fieldMediumtext: string;
	fieldMultilinestring: any;
	fieldMultipoint: any;
	fieldMultipolygon: any;
	fieldNationalchar: string;
	fieldNationalvarchar: string;
	fieldNchar: string;
	fieldNumeric: number;
	fieldNvarchar: string;
	fieldPoint: any;
	fieldPolygon: any;
	fieldReal: number;
	fieldSmallint: number;
	fieldSet: string[];
	fieldText: string;
	fieldTime: string;
	fieldTimestamp: Date;
	fieldTinyblob: any;
	fieldTinyint: number;
	fieldTinytext: string;
	fieldVarbinary: any;
	fieldVarchar: string;
	fieldYear: number;
}

export type SubscriptionEntityDelete = {
	entity: string;
	rowsDeleted: number;
}

// input types

export type MySqlDataTypesInput = {
	id?: number;
	fieldBigint: bigint;
	fieldBinary: any;
	fieldBit: string;
	fieldBlob: any;
	fieldBool: boolean;
	fieldBoolean: boolean;
	fieldChar: string;
	fieldDate: Date;
	fieldDatetime: Date;
	fieldDec: number;
	fieldDecimal: number;
	fieldDouble: number;
	fieldDoubleprecision: number;
	fieldEnum: string;
	fieldFixed: number;
	fieldFloat: number;
	fieldGeometry: any;
	fieldGeomcollection: any;
	fieldGeometrycollection: any;
	fieldInt: number;
	fieldInteger: number;
	fieldJson: any;
	fieldLinestring: any;
	fieldLongblob: any;
	fieldLongtext: string;
	fieldMediumblob: any;
	fieldMediumint: number;
	fieldMediumtext: string;
	fieldMultilinestring: any;
	fieldMultipoint: any;
	fieldMultipolygon: any;
	fieldNationalchar: string;
	fieldNationalvarchar: string;
	fieldNchar: string;
	fieldNumeric: number;
	fieldNvarchar: string;
	fieldPoint: any;
	fieldPolygon: any;
	fieldReal: number;
	fieldSmallint: number;
	fieldSet: string[];
	fieldText: string;
	fieldTime: string;
	fieldTimestamp: Date;
	fieldTinyblob: any;
	fieldTinyint: number;
	fieldTinytext: string;
	fieldVarbinary: any;
	fieldVarchar: string;
	fieldYear: number;
}

export type SortOrder = {
	columnName: string;
	ascending: boolean;
}

// Unions

export type SubscriptionData = MySqlDataTypes | SubscriptionEntityDelete;

// Mutation Entity types

export type MySqlDataTypesMutation = {
	createMySqlDataTypes?: MySqlDataTypes;
	deleteMySqlDataTypesById: boolean;
	updateMySqlDataTypes?: MySqlDataTypes;
}

export type Mutation = {
	mySqlDataTypes: MySqlDataTypesMutation;
}

// Query Entity types

export type MySqlDataTypesQuery = {
	readMySqlDataTypesById?: MySqlDataTypes;
	readMySqlDataTypesByIdPageAfter: MySqlDataTypes[];
	readMySqlDataTypesByIdPageFrom: MySqlDataTypes[];
	readMySqlDataTypesByPage: MySqlDataTypes[];
	readMySqlDataTypesCount: number;
}

export type Query = {
	mySqlDataTypes: MySqlDataTypesQuery;
}

// Subscription Entity types

export type EntitySubscription = {
	createdMySqlDataTypes?: MySqlDataTypes;
	deletedMySqlDataTypes?: SubscriptionEntityDelete;
	updatedMySqlDataTypes?: MySqlDataTypes;
}

export type Subscription = {
	entitySubscription: EntitySubscription;
}

// Resolver Argument types

export type MySqlDataTypesMutationCreateMySqlDataTypes = {
	mySqlDataTypes: MySqlDataTypesInput;
}

export type MySqlDataTypesMutationDeleteMySqlDataTypesById = {
	id: number;
}

export type MySqlDataTypesMutationUpdateMySqlDataTypes = {
	mySqlDataTypes: MySqlDataTypesInput;
}

export type MySqlDataTypesQueryReadMySqlDataTypesById = {
	id: number;
}

export type MySqlDataTypesQueryReadMySqlDataTypesByIdPageAfter = {
	id: number;
	limit: number;
}

export type MySqlDataTypesQueryReadMySqlDataTypesByIdPageFrom = {
	id: number;
	limit: number;
}

export type MySqlDataTypesQueryReadMySqlDataTypesByPage = {
	start: number;
	limit: number;
	order: SortOrder[];
}

export type MySqlDataTypesMutationResolvers = {
	createMySqlDataTypes(obj, args: MySqlDataTypesMutationCreateMySqlDataTypes, context, info): Promise<MySqlDataTypes | null>;
	deleteMySqlDataTypesById(obj, args: MySqlDataTypesMutationDeleteMySqlDataTypesById, context, info): Promise<boolean>;
	updateMySqlDataTypes(obj, args: MySqlDataTypesMutationUpdateMySqlDataTypes, context, info): Promise<MySqlDataTypes | null>;
}

export type MySqlDataTypesQueryResolvers = {
	readMySqlDataTypesById(obj, args: MySqlDataTypesQueryReadMySqlDataTypesById, context, info): Promise<MySqlDataTypes | null>;
	readMySqlDataTypesByIdPageAfter(obj, args: MySqlDataTypesQueryReadMySqlDataTypesByIdPageAfter, context, info): Promise<MySqlDataTypes[]>;
	readMySqlDataTypesByIdPageFrom(obj, args: MySqlDataTypesQueryReadMySqlDataTypesByIdPageFrom, context, info): Promise<MySqlDataTypes[]>;
	readMySqlDataTypesByPage(obj, args: MySqlDataTypesQueryReadMySqlDataTypesByPage, context, info): Promise<MySqlDataTypes[]>;
	readMySqlDataTypesCount(obj, args, context, info): Promise<number>;
}

export type EntitySubscriptionResolvers = {
	createdMySqlDataTypes: { resolve(payload: EntitySubscriptionPayload): MySqlDataTypes | null };
	deletedMySqlDataTypes: { resolve(payload: EntitySubscriptionPayload): SubscriptionEntityDelete | null };
	updatedMySqlDataTypes: { resolve(payload: EntitySubscriptionPayload): MySqlDataTypes | null };
}

export type Resolvers = {
	BigInt: typeof GraphQLBigInt;
	Binary: typeof GraphQLBinary;
	Bit: typeof GraphQLBit;
	Blob: typeof GraphQLBlob;
	Date: typeof GraphQLDate;
	DateTime: typeof GraphQLDateTime;
	Geometry: typeof Geometry;
	GeometryCollection: typeof GeometryCollection;
	JSON: typeof GraphQLJSON;
	LineString: typeof LineString;
	MultiLineString: typeof MultiLineString;
	MultiPoint: typeof MultiPoint;
	MultiPolygon: typeof MultiPolygon;
	Point: typeof Point;
	Polygon: typeof Polygon;
	Time: typeof GraphQLTime;
	Timestamp: typeof GraphQLTimestamp;
	Year: typeof GraphQLYear;
	Mutation: {
		mySqlDataTypes(obj, args, context, info): MySqlDataTypesMutationResolvers;
	};
	MySqlDataTypesMutation: MySqlDataTypesMutationResolvers;
	Query: {
		mySqlDataTypes(obj, args, context, info): MySqlDataTypesQueryResolvers;
	};
	MySqlDataTypesQuery: MySqlDataTypesQueryResolvers;
	Subscription: {
		entitySubscription: {
			resolve(payload: EntitySubscription): EntitySubscription;
			subscribe(obj, args, context, info): Promise<AsyncIterator<EntitySubscription>>;
		};
	};
	EntitySubscription: EntitySubscriptionResolvers;
}
