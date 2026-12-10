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

export type MariaDbDataTypes = {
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
	fieldGeomcollection: any;
	fieldGeometry: any;
	fieldGeometrycollection: any;
	fieldInet4: string;
	fieldInet6: string;
	fieldInt: number;
	fieldInteger: number;
	fieldJson: string;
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
	fieldSet: string[];
	fieldSmallint: number;
	fieldText: string;
	fieldTime: string;
	fieldTimestamp: Date;
	fieldTinyblob: any;
	fieldTinyint: number;
	fieldTinytext: string;
	fieldVarbinary: any;
	fieldVarchar: string;
	fieldYear: number;
	fieldUuid: string;
}

export type SubscriptionEntityDelete = {
	entity: string;
	rowsDeleted: number;
}

// input types

export type MariaDbDataTypesInput = {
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
	fieldGeomcollection: any;
	fieldGeometry: any;
	fieldGeometrycollection: any;
	fieldInet4: string;
	fieldInet6: string;
	fieldInt: number;
	fieldInteger: number;
	fieldJson: string;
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
	fieldSet: string[];
	fieldSmallint: number;
	fieldText: string;
	fieldTime: string;
	fieldTimestamp: Date;
	fieldTinyblob: any;
	fieldTinyint: number;
	fieldTinytext: string;
	fieldVarbinary: any;
	fieldVarchar: string;
	fieldYear: number;
	fieldUuid: string;
}

export type SortOrder = {
	columnName: string;
	ascending: boolean;
}

// Unions

export type SubscriptionData = MariaDbDataTypes | SubscriptionEntityDelete;

// Mutation Entity types

export type MariaDbDataTypesMutation = {
	createMariaDbDataTypes?: MariaDbDataTypes;
	deleteMariaDbDataTypesById: boolean;
	updateMariaDbDataTypes?: MariaDbDataTypes;
}

export type Mutation = {
	mariaDbDataTypes: MariaDbDataTypesMutation;
}

// Query Entity types

export type MariaDbDataTypesQuery = {
	readMariaDbDataTypesById?: MariaDbDataTypes;
	readMariaDbDataTypesByIdPageAfter: MariaDbDataTypes[];
	readMariaDbDataTypesByIdPageFrom: MariaDbDataTypes[];
	readMariaDbDataTypesByPage: MariaDbDataTypes[];
	readMariaDbDataTypesCount: number;
}

export type Query = {
	mariaDbDataTypes: MariaDbDataTypesQuery;
}

// Subscription Entity types

export type EntitySubscription = {
	createdMariaDbDataTypes?: MariaDbDataTypes;
	deletedMariaDbDataTypes?: SubscriptionEntityDelete;
	updatedMariaDbDataTypes?: MariaDbDataTypes;
}

export type Subscription = {
	entitySubscription: EntitySubscription;
}

// Resolver Argument types

export type MariaDbDataTypesMutationCreateMariaDbDataTypes = {
	mariaDbDataTypes: MariaDbDataTypesInput;
}

export type MariaDbDataTypesMutationDeleteMariaDbDataTypesById = {
	id: number;
}

export type MariaDbDataTypesMutationUpdateMariaDbDataTypes = {
	mariaDbDataTypes: MariaDbDataTypesInput;
}

export type MariaDbDataTypesQueryReadMariaDbDataTypesById = {
	id: number;
}

export type MariaDbDataTypesQueryReadMariaDbDataTypesByIdPageAfter = {
	id: number;
	limit: number;
}

export type MariaDbDataTypesQueryReadMariaDbDataTypesByIdPageFrom = {
	id: number;
	limit: number;
}

export type MariaDbDataTypesQueryReadMariaDbDataTypesByPage = {
	start: number;
	limit: number;
	order: SortOrder[];
}

export type MariaDbDataTypesMutationResolvers = {
	createMariaDbDataTypes(obj, args: MariaDbDataTypesMutationCreateMariaDbDataTypes, context, info): Promise<MariaDbDataTypes | null>;
	deleteMariaDbDataTypesById(obj, args: MariaDbDataTypesMutationDeleteMariaDbDataTypesById, context, info): Promise<boolean>;
	updateMariaDbDataTypes(obj, args: MariaDbDataTypesMutationUpdateMariaDbDataTypes, context, info): Promise<MariaDbDataTypes | null>;
}

export type MariaDbDataTypesQueryResolvers = {
	readMariaDbDataTypesById(obj, args: MariaDbDataTypesQueryReadMariaDbDataTypesById, context, info): Promise<MariaDbDataTypes | null>;
	readMariaDbDataTypesByIdPageAfter(obj, args: MariaDbDataTypesQueryReadMariaDbDataTypesByIdPageAfter, context, info): Promise<MariaDbDataTypes[]>;
	readMariaDbDataTypesByIdPageFrom(obj, args: MariaDbDataTypesQueryReadMariaDbDataTypesByIdPageFrom, context, info): Promise<MariaDbDataTypes[]>;
	readMariaDbDataTypesByPage(obj, args: MariaDbDataTypesQueryReadMariaDbDataTypesByPage, context, info): Promise<MariaDbDataTypes[]>;
	readMariaDbDataTypesCount(obj, args, context, info): Promise<number>;
}

export type EntitySubscriptionResolvers = {
	createdMariaDbDataTypes: { resolve(payload: EntitySubscriptionPayload): MariaDbDataTypes | null };
	deletedMariaDbDataTypes: { resolve(payload: EntitySubscriptionPayload): SubscriptionEntityDelete | null };
	updatedMariaDbDataTypes: { resolve(payload: EntitySubscriptionPayload): MariaDbDataTypes | null };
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
	INET4: typeof GraphQLIPv4;
	INET6: typeof GraphQLIPv6;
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
		mariaDbDataTypes(obj, args, context, info): MariaDbDataTypesMutationResolvers;
	};
	MariaDbDataTypesMutation: MariaDbDataTypesMutationResolvers;
	Query: {
		mariaDbDataTypes(obj, args, context, info): MariaDbDataTypesQueryResolvers;
	};
	MariaDbDataTypesQuery: MariaDbDataTypesQueryResolvers;
	Subscription: {
		entitySubscription: {
			resolve(payload: EntitySubscription): EntitySubscription;
			subscribe(obj, args, context, info): Promise<AsyncIterator<EntitySubscription>>;
		};
	};
	EntitySubscription: EntitySubscriptionResolvers;
}
