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

export type SqlServerDataTypes = {
	id: number;
	fieldBigint: bigint;
	fieldBinary: any;
	fieldBit: boolean;
	fieldChar: string;
	fieldDate: Date;
	fieldDatetime: Date;
	fieldDatetime2: Date;
	fieldDatetimeoffset: Date;
	fieldDec: number;
	fieldDecimal: number;
	fieldGeography: any;
	fieldGeometry: any;
	fieldHierarchyid: any;
	fieldImage: any;
	fieldInt: number;
	fieldMoney: number;
	fieldNchar: string;
	fieldNumeric: number;
	fieldNtext: string;
	fieldNvarchar: string;
	fieldRowversion: any;
	fieldSmalldatetime: Date;
	fieldSmallint: number;
	fieldSmallmoney: number;
	fieldSqlVariant: any;
	fieldText: string;
	fieldTime: string;
	fieldTinyint: number;
	fieldUniqueidentifier: string;
	fieldVarbinary: any;
	fieldVarchar: string;
	fieldXml: string;
	fieldFloat: number;
	fieldReal: number;
}

export type SubscriptionEntityDelete = {
	entity: string;
	rowsDeleted: number;
}

// input types

export type SortOrder = {
	columnName: string;
	ascending: boolean;
}

export type SqlServerDataTypesInput = {
	id?: number;
	fieldBigint: bigint;
	fieldBinary: any;
	fieldBit: boolean;
	fieldChar: string;
	fieldDate: Date;
	fieldDatetime: Date;
	fieldDatetime2: Date;
	fieldDatetimeoffset: Date;
	fieldDec: number;
	fieldDecimal: number;
	fieldGeography: any;
	fieldGeometry: any;
	fieldHierarchyid: any;
	fieldImage: any;
	fieldInt: number;
	fieldMoney: number;
	fieldNchar: string;
	fieldNumeric: number;
	fieldNtext: string;
	fieldNvarchar: string;
	fieldRowversion: any;
	fieldSmalldatetime: Date;
	fieldSmallint: number;
	fieldSmallmoney: number;
	fieldSqlVariant: any;
	fieldText: string;
	fieldTime: string;
	fieldTinyint: number;
	fieldUniqueidentifier: string;
	fieldVarbinary: any;
	fieldVarchar: string;
	fieldXml: string;
	fieldFloat: number;
	fieldReal: number;
}

// Unions

export type SubscriptionData = SqlServerDataTypes | SubscriptionEntityDelete;

// Mutation Entity types

export type SqlServerDataTypesMutation = {
	createSqlServerDataTypes?: SqlServerDataTypes;
	deleteSqlServerDataTypesById: boolean;
	updateSqlServerDataTypes?: SqlServerDataTypes;
}

export type Mutation = {
	sqlServerDataTypes: SqlServerDataTypesMutation;
}

// Query Entity types

export type SqlServerDataTypesQuery = {
	readSqlServerDataTypesById?: SqlServerDataTypes;
	readSqlServerDataTypesByIdPageAfter: SqlServerDataTypes[];
	readSqlServerDataTypesByIdPageFrom: SqlServerDataTypes[];
	readSqlServerDataTypesByPage: SqlServerDataTypes[];
	readSqlServerDataTypesCount: number;
}

export type Query = {
	sqlServerDataTypes: SqlServerDataTypesQuery;
}

// Subscription Entity types

export type EntitySubscription = {
	createdSqlServerDataTypes?: SqlServerDataTypes;
	deletedSqlServerDataTypes?: SubscriptionEntityDelete;
	updatedSqlServerDataTypes?: SqlServerDataTypes;
}

export type Subscription = {
	entitySubscription: EntitySubscription;
}

// Resolver Argument types

export type SqlServerDataTypesMutationCreateSqlServerDataTypes = {
	sqlServerDataTypes: SqlServerDataTypesInput;
}

export type SqlServerDataTypesMutationDeleteSqlServerDataTypesById = {
	id: number;
}

export type SqlServerDataTypesMutationUpdateSqlServerDataTypes = {
	sqlServerDataTypes: SqlServerDataTypesInput;
}

export type SqlServerDataTypesQueryReadSqlServerDataTypesById = {
	id: number;
}

export type SqlServerDataTypesQueryReadSqlServerDataTypesByIdPageAfter = {
	id: number;
	limit: number;
}

export type SqlServerDataTypesQueryReadSqlServerDataTypesByIdPageFrom = {
	id: number;
	limit: number;
}

export type SqlServerDataTypesQueryReadSqlServerDataTypesByPage = {
	start: number;
	limit: number;
	order: SortOrder[];
}

export type SqlServerDataTypesMutationResolvers = {
	createSqlServerDataTypes(obj, args: SqlServerDataTypesMutationCreateSqlServerDataTypes, context, info): Promise<SqlServerDataTypes | null>;
	deleteSqlServerDataTypesById(obj, args: SqlServerDataTypesMutationDeleteSqlServerDataTypesById, context, info): Promise<boolean>;
	updateSqlServerDataTypes(obj, args: SqlServerDataTypesMutationUpdateSqlServerDataTypes, context, info): Promise<SqlServerDataTypes | null>;
}

export type SqlServerDataTypesQueryResolvers = {
	readSqlServerDataTypesById(obj, args: SqlServerDataTypesQueryReadSqlServerDataTypesById, context, info): Promise<SqlServerDataTypes | null>;
	readSqlServerDataTypesByIdPageAfter(obj, args: SqlServerDataTypesQueryReadSqlServerDataTypesByIdPageAfter, context, info): Promise<SqlServerDataTypes[]>;
	readSqlServerDataTypesByIdPageFrom(obj, args: SqlServerDataTypesQueryReadSqlServerDataTypesByIdPageFrom, context, info): Promise<SqlServerDataTypes[]>;
	readSqlServerDataTypesByPage(obj, args: SqlServerDataTypesQueryReadSqlServerDataTypesByPage, context, info): Promise<SqlServerDataTypes[]>;
	readSqlServerDataTypesCount(obj, args, context, info): Promise<number>;
}

export type EntitySubscriptionResolvers = {
	createdSqlServerDataTypes: { resolve(payload: EntitySubscriptionPayload): SqlServerDataTypes | null };
	deletedSqlServerDataTypes: { resolve(payload: EntitySubscriptionPayload): SubscriptionEntityDelete | null };
	updatedSqlServerDataTypes: { resolve(payload: EntitySubscriptionPayload): SqlServerDataTypes | null };
}

export type Resolvers = {
	BigInt: typeof GraphQLBigInt;
	Binary: typeof GraphQLBinary;
	Date: typeof GraphQLDate;
	DateTime: typeof GraphQLDateTime;
	Geography: typeof GraphQLGeography;
	GeometryCollection: typeof GeometryCollection;
	HierarchyID: typeof GraphQLHierarchyID;
	Image: typeof GraphQLImage;
	MONEY: typeof GraphQLMoney;
	RowVersion: typeof GraphQLRowVersion;
	Time: typeof GraphQLTime;
	UUID: typeof GraphQLUUID;
	XML: typeof GraphQLXML;
	Mutation: {
		sqlServerDataTypes(obj, args, context, info): SqlServerDataTypesMutationResolvers;
	};
	SqlServerDataTypesMutation: SqlServerDataTypesMutationResolvers;
	Query: {
		sqlServerDataTypes(obj, args, context, info): SqlServerDataTypesQueryResolvers;
	};
	SqlServerDataTypesQuery: SqlServerDataTypesQueryResolvers;
	Subscription: {
		entitySubscription: {
			resolve(payload: EntitySubscription): EntitySubscription;
			subscribe(obj, args, context, info): Promise<AsyncIterator<EntitySubscription>>;
		};
	};
	EntitySubscription: EntitySubscriptionResolvers;
}
