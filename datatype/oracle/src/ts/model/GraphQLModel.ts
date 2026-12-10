import { GraphQLBinary } from '../scalars/CustomScalars.js';
import { GraphQLBlob } from '../scalars/CustomScalars.js';
import { GraphQLDate } from 'graphql-scalars';
import { GraphQLTimestamp } from 'graphql-scalars';
import { GraphQLTimestampTZ } from '../scalars/CustomScalars.js';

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

export type OracleDataTypes = {
	id: number;
	fieldBoolean: boolean;
	fieldBlob: any;
	fieldChar: string;
	fieldClob: string;
	fieldDate: Date;
	fieldDec: number;
	fieldDecimal: number;
	fieldDoublePrecision: number;
	fieldFloat: number;
	fieldInt: number;
	fieldInteger: number;
	fieldLongRaw: any;
	fieldNChar: string;
	fieldNClob: string;
	fieldNumber: number;
	fieldNumeric: number;
	fieldNVarChar2: string;
	fieldRaw: any;
	fieldReal: number;
	fieldSmallInt: number;
	fieldTimestamp: Date;
	fieldTimestampWithLocalTimeZone: Date;
	fieldTimestampWithTimeZone: Date;
	fieldVarChar2: string;
}

export type SubscriptionEntityDelete = {
	entity: string;
	rowsDeleted: number;
}

// input types

export type OracleDataTypesInput = {
	id?: number;
	fieldBoolean: boolean;
	fieldBlob: any;
	fieldChar: string;
	fieldClob: string;
	fieldDate: Date;
	fieldDec: number;
	fieldDecimal: number;
	fieldDoublePrecision: number;
	fieldFloat: number;
	fieldInt: number;
	fieldInteger: number;
	fieldLongRaw: any;
	fieldNChar: string;
	fieldNClob: string;
	fieldNumber: number;
	fieldNumeric: number;
	fieldNVarChar2: string;
	fieldRaw: any;
	fieldReal: number;
	fieldSmallInt: number;
	fieldTimestamp: Date;
	fieldTimestampWithLocalTimeZone: Date;
	fieldTimestampWithTimeZone: Date;
	fieldVarChar2: string;
}

export type SortOrder = {
	columnName: string;
	ascending: boolean;
}

// Unions

export type SubscriptionData = OracleDataTypes | SubscriptionEntityDelete;

// Mutation Entity types

export type OracleDataTypesMutation = {
	createOracleDataTypes?: OracleDataTypes;
	deleteOracleDataTypesById: boolean;
	updateOracleDataTypes?: OracleDataTypes;
}

export type Mutation = {
	oracleDataTypes: OracleDataTypesMutation;
}

// Query Entity types

export type OracleDataTypesQuery = {
	readOracleDataTypesById?: OracleDataTypes;
	readOracleDataTypesByIdPageAfter: OracleDataTypes[];
	readOracleDataTypesByIdPageFrom: OracleDataTypes[];
	readOracleDataTypesByPage: OracleDataTypes[];
	readOracleDataTypesCount: number;
}

export type Query = {
	oracleDataTypes: OracleDataTypesQuery;
}

// Subscription Entity types

export type EntitySubscription = {
	createdOracleDataTypes?: OracleDataTypes;
	deletedOracleDataTypes?: SubscriptionEntityDelete;
	updatedOracleDataTypes?: OracleDataTypes;
}

export type Subscription = {
	entitySubscription: EntitySubscription;
}

// Resolver Argument types

export type OracleDataTypesMutationCreateOracleDataTypes = {
	oracleDataTypes: OracleDataTypesInput;
}

export type OracleDataTypesMutationDeleteOracleDataTypesById = {
	id: number;
}

export type OracleDataTypesMutationUpdateOracleDataTypes = {
	oracleDataTypes: OracleDataTypesInput;
}

export type OracleDataTypesQueryReadOracleDataTypesById = {
	id: number;
}

export type OracleDataTypesQueryReadOracleDataTypesByIdPageAfter = {
	id: number;
	limit: number;
}

export type OracleDataTypesQueryReadOracleDataTypesByIdPageFrom = {
	id: number;
	limit: number;
}

export type OracleDataTypesQueryReadOracleDataTypesByPage = {
	start: number;
	limit: number;
	order: SortOrder[];
}

export type OracleDataTypesMutationResolvers = {
	createOracleDataTypes(obj, args: OracleDataTypesMutationCreateOracleDataTypes, context, info): Promise<OracleDataTypes | null>;
	deleteOracleDataTypesById(obj, args: OracleDataTypesMutationDeleteOracleDataTypesById, context, info): Promise<boolean>;
	updateOracleDataTypes(obj, args: OracleDataTypesMutationUpdateOracleDataTypes, context, info): Promise<OracleDataTypes | null>;
}

export type OracleDataTypesQueryResolvers = {
	readOracleDataTypesById(obj, args: OracleDataTypesQueryReadOracleDataTypesById, context, info): Promise<OracleDataTypes | null>;
	readOracleDataTypesByIdPageAfter(obj, args: OracleDataTypesQueryReadOracleDataTypesByIdPageAfter, context, info): Promise<OracleDataTypes[]>;
	readOracleDataTypesByIdPageFrom(obj, args: OracleDataTypesQueryReadOracleDataTypesByIdPageFrom, context, info): Promise<OracleDataTypes[]>;
	readOracleDataTypesByPage(obj, args: OracleDataTypesQueryReadOracleDataTypesByPage, context, info): Promise<OracleDataTypes[]>;
	readOracleDataTypesCount(obj, args, context, info): Promise<number>;
}

export type EntitySubscriptionResolvers = {
	createdOracleDataTypes: { resolve(payload: EntitySubscriptionPayload): OracleDataTypes | null };
	deletedOracleDataTypes: { resolve(payload: EntitySubscriptionPayload): SubscriptionEntityDelete | null };
	updatedOracleDataTypes: { resolve(payload: EntitySubscriptionPayload): OracleDataTypes | null };
}

export type Resolvers = {
	Binary: typeof GraphQLBinary;
	Blob: typeof GraphQLBlob;
	Date: typeof GraphQLDate;
	Timestamp: typeof GraphQLTimestamp;
	TimestampTZ: typeof GraphQLTimestampTZ;
	Mutation: {
		oracleDataTypes(obj, args, context, info): OracleDataTypesMutationResolvers;
	};
	OracleDataTypesMutation: OracleDataTypesMutationResolvers;
	Query: {
		oracleDataTypes(obj, args, context, info): OracleDataTypesQueryResolvers;
	};
	OracleDataTypesQuery: OracleDataTypesQueryResolvers;
	Subscription: {
		entitySubscription: {
			resolve(payload: EntitySubscription): EntitySubscription;
			subscribe(obj, args, context, info): Promise<AsyncIterator<EntitySubscription>>;
		};
	};
	EntitySubscription: EntitySubscriptionResolvers;
}
