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
import { GraphQLLine } from '../scalars/CustomScalars.js';
import { GraphQLLSEG } from '../scalars/CustomScalars.js';
import { GraphQLMAC } from 'graphql-scalars';
import { GraphQLPath } from '../scalars/CustomScalars.js';
import { GraphQLPGPoint } from '../scalars/CustomScalars.js';
import { GraphQLPGPolygon } from '../scalars/CustomScalars.js';
import { GraphQLTime } from '../scalars/CustomScalars.js';
import { GraphQLTimestamp } from 'graphql-scalars';
import { GraphQLTimestampTZ } from '../scalars/CustomScalars.js';
import { GraphQLTimeTZ } from '../scalars/CustomScalars.js';
import { GraphQLUUID } from 'graphql-scalars';
import { GraphQLXML } from '../scalars/CustomScalars.js';

export enum ExampleTypedEnum {
	A = 'A',
	B = 'B',
	C = 'C'
}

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

export type PostgresDataTypes = {
	id: number;
	fieldBigint: bigint;
	fieldBit: string;
	fieldBitvarying: string;
	fieldBool: boolean;
	fieldBoolArray: boolean[];
	fieldBoolean: boolean;
	fieldBooleanArray: boolean[];
	fieldBox: string;
	fieldBytea: any;
	fieldChar: string;
	fieldCharacter: string;
	fieldCharactervarying: string;
	fieldCidr: string;
	fieldCircle: string;
	fieldDate: Date;
	fieldDecimal: number;
	fieldDoubleprecision: number;
	fieldDoubleprecisionArray: number[];
	fieldFloat: number;
	fieldFloatArray: number[];
	fieldFloat4: number;
	fieldFloat4Array: number[];
	fieldFloat8: number;
	fieldFloat8Array: number[];
	fieldInet: string;
	fieldInt: number;
	fieldIntArray: number[];
	fieldInt2: number;
	fieldInt2Array: number[];
	fieldInt4: number;
	fieldInt4Array: number[];
	fieldInt8: number;
	fieldInteger: number;
	fieldIntegerArray: number[];
	fieldInterval: string;
	fieldJson: any;
	fieldJsonb: any;
	fieldLine: string;
	fieldLseg: string;
	fieldMacaddr: string;
	fieldMacaddr8: string;
	fieldMoney: string;
	fieldNumeric: number;
	fieldPath: string;
	fieldPoint: any;
	fieldPolygon: any;
	fieldReal: number;
	fieldRealArray: number[];
	fieldSmallint: number;
	fieldSmallintArray: number[];
	fieldText: string;
	fieldTextArray: string[];
	fieldTime: string;
	fieldTimewithtimezone: string;
	fieldTimewithouttimezone: string;
	fieldTimetz: string;
	fieldTimestamp: Date;
	fieldTimestamptz: Date;
	fieldTimestampwithouttimezone: Date;
	fieldTimestampwithtimezone: Date;
	fieldUuid: string;
	fieldVarbit: string;
	fieldVarchar: string;
	fieldXml: string;
	fieldTypedEnum: ExampleTypedEnum;
}

export type SubscriptionEntityDelete = {
	entity: string;
	rowsDeleted: number;
}

// input types

export type PostgresDataTypesInput = {
	id?: number;
	fieldBigint: bigint;
	fieldBit: string;
	fieldBitvarying: string;
	fieldBool: boolean;
	fieldBoolArray: boolean[];
	fieldBoolean: boolean;
	fieldBooleanArray: boolean[];
	fieldBox: string;
	fieldBytea: any;
	fieldChar: string;
	fieldCharacter: string;
	fieldCharactervarying: string;
	fieldCidr: string;
	fieldCircle: string;
	fieldDate: Date;
	fieldDecimal: number;
	fieldDoubleprecision: number;
	fieldDoubleprecisionArray: number[];
	fieldFloat: number;
	fieldFloatArray: number[];
	fieldFloat4: number;
	fieldFloat4Array: number[];
	fieldFloat8: number;
	fieldFloat8Array: number[];
	fieldInet: string;
	fieldInt: number;
	fieldIntArray: number[];
	fieldInt2: number;
	fieldInt2Array: number[];
	fieldInt4: number;
	fieldInt4Array: number[];
	fieldInt8: number;
	fieldInteger: number;
	fieldIntegerArray: number[];
	fieldInterval: string;
	fieldJson: any;
	fieldJsonb: any;
	fieldLine: string;
	fieldLseg: string;
	fieldMacaddr: string;
	fieldMacaddr8: string;
	fieldMoney: string;
	fieldNumeric: number;
	fieldPath: string;
	fieldPoint: any;
	fieldPolygon: any;
	fieldReal: number;
	fieldRealArray: number[];
	fieldSmallint: number;
	fieldSmallintArray: number[];
	fieldText: string;
	fieldTextArray: string[];
	fieldTime: string;
	fieldTimewithtimezone: string;
	fieldTimewithouttimezone: string;
	fieldTimetz: string;
	fieldTimestamp: Date;
	fieldTimestamptz: Date;
	fieldTimestampwithouttimezone: Date;
	fieldTimestampwithtimezone: Date;
	fieldUuid: string;
	fieldVarbit: string;
	fieldVarchar: string;
	fieldXml: string;
	fieldTypedEnum: ExampleTypedEnum;
}

export type SortOrder = {
	columnName: string;
	ascending: boolean;
}

// Unions

export type SubscriptionData = PostgresDataTypes | SubscriptionEntityDelete;

// Mutation Entity types

export type PostgresDataTypesMutation = {
	createPostgresDataTypes?: PostgresDataTypes;
	deletePostgresDataTypesById: boolean;
	updatePostgresDataTypes?: PostgresDataTypes;
}

export type Mutation = {
	postgresDataTypes: PostgresDataTypesMutation;
}

// Query Entity types

export type PostgresDataTypesQuery = {
	readPostgresDataTypesById?: PostgresDataTypes;
	readPostgresDataTypesByIdPageAfter: PostgresDataTypes[];
	readPostgresDataTypesByIdPageFrom: PostgresDataTypes[];
	readPostgresDataTypesByPage: PostgresDataTypes[];
	readPostgresDataTypesCount: number;
}

export type Query = {
	postgresDataTypes: PostgresDataTypesQuery;
}

// Subscription Entity types

export type EntitySubscription = {
	createdPostgresDataTypes?: PostgresDataTypes;
	deletedPostgresDataTypes?: SubscriptionEntityDelete;
	updatedPostgresDataTypes?: PostgresDataTypes;
}

export type Subscription = {
	entitySubscription: EntitySubscription;
}

// Resolver Argument types

export type PostgresDataTypesMutationCreatePostgresDataTypes = {
	postgresDataTypes: PostgresDataTypesInput;
}

export type PostgresDataTypesMutationDeletePostgresDataTypesById = {
	id: number;
}

export type PostgresDataTypesMutationUpdatePostgresDataTypes = {
	postgresDataTypes: PostgresDataTypesInput;
}

export type PostgresDataTypesQueryReadPostgresDataTypesById = {
	id: number;
}

export type PostgresDataTypesQueryReadPostgresDataTypesByIdPageAfter = {
	id: number;
	limit: number;
}

export type PostgresDataTypesQueryReadPostgresDataTypesByIdPageFrom = {
	id: number;
	limit: number;
}

export type PostgresDataTypesQueryReadPostgresDataTypesByPage = {
	start: number;
	limit: number;
	order: SortOrder[];
}

export type PostgresDataTypesMutationResolvers = {
	createPostgresDataTypes(obj, args: PostgresDataTypesMutationCreatePostgresDataTypes, context, info): Promise<PostgresDataTypes | null>;
	deletePostgresDataTypesById(obj, args: PostgresDataTypesMutationDeletePostgresDataTypesById, context, info): Promise<boolean>;
	updatePostgresDataTypes(obj, args: PostgresDataTypesMutationUpdatePostgresDataTypes, context, info): Promise<PostgresDataTypes | null>;
}

export type PostgresDataTypesQueryResolvers = {
	readPostgresDataTypesById(obj, args: PostgresDataTypesQueryReadPostgresDataTypesById, context, info): Promise<PostgresDataTypes | null>;
	readPostgresDataTypesByIdPageAfter(obj, args: PostgresDataTypesQueryReadPostgresDataTypesByIdPageAfter, context, info): Promise<PostgresDataTypes[]>;
	readPostgresDataTypesByIdPageFrom(obj, args: PostgresDataTypesQueryReadPostgresDataTypesByIdPageFrom, context, info): Promise<PostgresDataTypes[]>;
	readPostgresDataTypesByPage(obj, args: PostgresDataTypesQueryReadPostgresDataTypesByPage, context, info): Promise<PostgresDataTypes[]>;
	readPostgresDataTypesCount(obj, args, context, info): Promise<number>;
}

export type EntitySubscriptionResolvers = {
	createdPostgresDataTypes: { resolve(payload: EntitySubscriptionPayload): PostgresDataTypes | null };
	deletedPostgresDataTypes: { resolve(payload: EntitySubscriptionPayload): SubscriptionEntityDelete | null };
	updatedPostgresDataTypes: { resolve(payload: EntitySubscriptionPayload): PostgresDataTypes | null };
}

export type Resolvers = {
	BigInt: typeof GraphQLBigInt;
	Binary: typeof GraphQLBinary;
	Bit: typeof GraphQLBit;
	Box: typeof GraphQLBox;
	CIDR: typeof GraphQLCIDR;
	Circle: typeof GraphQLCircle;
	CurrencyMoney: typeof GraphQLCurrencyMoney;
	Date: typeof GraphQLDate;
	INET: typeof GraphQLIP;
	Interval: typeof GraphQLInterval;
	JSON: typeof GraphQLJSON;
	JSONB: typeof GraphQLJSONB;
	Line: typeof GraphQLLine;
	LSEG: typeof GraphQLLSEG;
	MACADDR: typeof GraphQLMAC;
	Path: typeof GraphQLPath;
	PG_Point: typeof GraphQLPGPoint;
	PG_Polygon: typeof GraphQLPGPolygon;
	Time: typeof GraphQLTime;
	Timestamp: typeof GraphQLTimestamp;
	TimestampTZ: typeof GraphQLTimestampTZ;
	TimeTZ: typeof GraphQLTimeTZ;
	UUID: typeof GraphQLUUID;
	XML: typeof GraphQLXML;
	Mutation: {
		postgresDataTypes(obj, args, context, info): PostgresDataTypesMutationResolvers;
	};
	PostgresDataTypesMutation: PostgresDataTypesMutationResolvers;
	Query: {
		postgresDataTypes(obj, args, context, info): PostgresDataTypesQueryResolvers;
	};
	PostgresDataTypesQuery: PostgresDataTypesQueryResolvers;
	Subscription: {
		entitySubscription: {
			resolve(payload: EntitySubscription): EntitySubscription;
			subscribe(obj, args, context, info): Promise<AsyncIterator<EntitySubscription>>;
		};
	};
	EntitySubscription: EntitySubscriptionResolvers;
}
