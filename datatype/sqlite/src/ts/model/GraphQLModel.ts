import { GraphQLBigInt } from 'graphql-scalars';
import { GraphQLBlob } from '../scalars/CustomScalars.js';
import { GraphQLDate } from 'graphql-scalars';
import { GraphQLDateTime } from 'graphql-scalars';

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

export type SqLite3DataTypes = {
	id: number;
	fieldBigint: bigint;
	fieldBlob: any;
	fieldBoolean: boolean;
	fieldCharacter: string;
	fieldClob: string;
	fieldDate: Date;
	fieldDatetime: Date;
	fieldDecimal: number;
	fieldDouble: number;
	fieldDoubleprecision: number;
	fieldFloat: number;
	fieldInt: number;
	fieldInt2: number;
	fieldInt8: bigint;
	fieldInteger: number;
	fieldMediumint: number;
	fieldNativecharacter: string;
	fieldNchar: string;
	fieldNumeric: number;
	fieldNvarchar: string;
	fieldReal: number;
	fieldSmallint: number;
	fieldText: string;
	fieldTinyint: number;
	fieldUnsignedbigint: bigint;
	fieldVarchar: string;
	fieldVaryingcharacter: string;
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

export type SqLite3DataTypesInput = {
	id?: number;
	fieldBigint: bigint;
	fieldBlob: any;
	fieldBoolean: boolean;
	fieldCharacter: string;
	fieldClob: string;
	fieldDate: Date;
	fieldDatetime: Date;
	fieldDecimal: number;
	fieldDouble: number;
	fieldDoubleprecision: number;
	fieldFloat: number;
	fieldInt: number;
	fieldInt2: number;
	fieldInt8: bigint;
	fieldInteger: number;
	fieldMediumint: number;
	fieldNativecharacter: string;
	fieldNchar: string;
	fieldNumeric: number;
	fieldNvarchar: string;
	fieldReal: number;
	fieldSmallint: number;
	fieldText: string;
	fieldTinyint: number;
	fieldUnsignedbigint: bigint;
	fieldVarchar: string;
	fieldVaryingcharacter: string;
}

// Unions

export type SubscriptionData = SqLite3DataTypes | SubscriptionEntityDelete;

// Mutation Entity types

export type SqLite3DataTypesMutation = {
	createSqLite3DataTypes?: SqLite3DataTypes;
	deleteSqLite3DataTypesById: boolean;
	updateSqLite3DataTypes?: SqLite3DataTypes;
}

export type Mutation = {
	sqLite3DataTypes: SqLite3DataTypesMutation;
}

// Query Entity types

export type SqLite3DataTypesQuery = {
	readSqLite3DataTypesById?: SqLite3DataTypes;
	readSqLite3DataTypesByIdPageAfter: SqLite3DataTypes[];
	readSqLite3DataTypesByIdPageFrom: SqLite3DataTypes[];
	readSqLite3DataTypesByPage: SqLite3DataTypes[];
	readSqLite3DataTypesCount: number;
}

export type Query = {
	sqLite3DataTypes: SqLite3DataTypesQuery;
}

// Subscription Entity types

export type EntitySubscription = {
	createdSqLite3DataTypes?: SqLite3DataTypes;
	deletedSqLite3DataTypes?: SubscriptionEntityDelete;
	updatedSqLite3DataTypes?: SqLite3DataTypes;
}

export type Subscription = {
	entitySubscription: EntitySubscription;
}

// Resolver Argument types

export type SqLite3DataTypesMutationCreateSqLite3DataTypes = {
	sqLite3DataTypes: SqLite3DataTypesInput;
}

export type SqLite3DataTypesMutationDeleteSqLite3DataTypesById = {
	id: number;
}

export type SqLite3DataTypesMutationUpdateSqLite3DataTypes = {
	sqLite3DataTypes: SqLite3DataTypesInput;
}

export type SqLite3DataTypesQueryReadSqLite3DataTypesById = {
	id: number;
}

export type SqLite3DataTypesQueryReadSqLite3DataTypesByIdPageAfter = {
	id: number;
	limit: number;
}

export type SqLite3DataTypesQueryReadSqLite3DataTypesByIdPageFrom = {
	id: number;
	limit: number;
}

export type SqLite3DataTypesQueryReadSqLite3DataTypesByPage = {
	start: number;
	limit: number;
	order: SortOrder[];
}

export type SqLite3DataTypesMutationResolvers = {
	createSqLite3DataTypes(obj, args: SqLite3DataTypesMutationCreateSqLite3DataTypes, context, info): Promise<SqLite3DataTypes | null>;
	deleteSqLite3DataTypesById(obj, args: SqLite3DataTypesMutationDeleteSqLite3DataTypesById, context, info): Promise<boolean>;
	updateSqLite3DataTypes(obj, args: SqLite3DataTypesMutationUpdateSqLite3DataTypes, context, info): Promise<SqLite3DataTypes | null>;
}

export type SqLite3DataTypesQueryResolvers = {
	readSqLite3DataTypesById(obj, args: SqLite3DataTypesQueryReadSqLite3DataTypesById, context, info): Promise<SqLite3DataTypes | null>;
	readSqLite3DataTypesByIdPageAfter(obj, args: SqLite3DataTypesQueryReadSqLite3DataTypesByIdPageAfter, context, info): Promise<SqLite3DataTypes[]>;
	readSqLite3DataTypesByIdPageFrom(obj, args: SqLite3DataTypesQueryReadSqLite3DataTypesByIdPageFrom, context, info): Promise<SqLite3DataTypes[]>;
	readSqLite3DataTypesByPage(obj, args: SqLite3DataTypesQueryReadSqLite3DataTypesByPage, context, info): Promise<SqLite3DataTypes[]>;
	readSqLite3DataTypesCount(obj, args, context, info): Promise<number>;
}

export type EntitySubscriptionResolvers = {
	createdSqLite3DataTypes: { resolve(payload: EntitySubscriptionPayload): SqLite3DataTypes | null };
	deletedSqLite3DataTypes: { resolve(payload: EntitySubscriptionPayload): SubscriptionEntityDelete | null };
	updatedSqLite3DataTypes: { resolve(payload: EntitySubscriptionPayload): SqLite3DataTypes | null };
}

export type Resolvers = {
	BigInt: typeof GraphQLBigInt;
	Blob: typeof GraphQLBlob;
	Date: typeof GraphQLDate;
	DateTime: typeof GraphQLDateTime;
	Mutation: {
		sqLite3DataTypes(obj, args, context, info): SqLite3DataTypesMutationResolvers;
	};
	SqLite3DataTypesMutation: SqLite3DataTypesMutationResolvers;
	Query: {
		sqLite3DataTypes(obj, args, context, info): SqLite3DataTypesQueryResolvers;
	};
	SqLite3DataTypesQuery: SqLite3DataTypesQueryResolvers;
	Subscription: {
		entitySubscription: {
			resolve(payload: EntitySubscription): EntitySubscription;
			subscribe(obj, args, context, info): Promise<AsyncIterator<EntitySubscription>>;
		};
	};
	EntitySubscription: EntitySubscriptionResolvers;
}
