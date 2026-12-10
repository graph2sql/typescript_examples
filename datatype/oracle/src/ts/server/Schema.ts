export const Schema = `
scalar Binary
scalar Blob
scalar Date
scalar Timestamp
scalar TimestampTZ

directive @api(enabled: Boolean, create: Boolean!, read: Boolean!, update: Boolean!, delete: Boolean!, subscribe: Boolean!) on OBJECT
directive @autoIncrement on FIELD_DEFINITION
directive @dao(enabled: Boolean, custom: Boolean, create: Boolean!, read: Boolean!, update: Boolean!, delete: Boolean!, pageSize: Int) on OBJECT
directive @fixed on FIELD_DEFINITION
directive @length(value: Int!) on FIELD_DEFINITION
directive @precision(value: Int!) on FIELD_DEFINITION
directive @primaryKey on FIELD_DEFINITION
directive @scale(value: Int!) on FIELD_DEFINITION
directive @sqlType(type: String!) on FIELD_DEFINITION
directive @unicode on FIELD_DEFINITION

type OracleDataTypes
	@api(create: true, read: true, update: true, delete: true, subscribe: true)
	@dao(create: true, read: true, update: true, delete: true) {
	id: Int! @autoIncrement @primaryKey
	fieldBoolean: Boolean! @length(value:1) @sqlType(type: "CHAR")
	fieldBlob: Blob! @sqlType(type: "BLOB")
	fieldChar: String! @fixed @length(value:100)
	fieldClob: String! @sqlType(type: "CLOB")
	fieldDate: Date! @sqlType(type: "DATE")
	fieldDec: Float! @precision(value:5) @scale(value:2) @sqlType(type: "DEC")
	fieldDecimal: Float! @precision(value:5) @scale(value:2) @sqlType(type: "DECIMAL")
	fieldDoublePrecision: Float! @precision(value:126) @sqlType(type: "DOUBLE PRECISION")
	fieldFloat: Float! @precision(value:126) @sqlType(type: "FLOAT")
	fieldInt: Int! @sqlType(type: "INT")
	fieldInteger: Int! @sqlType(type: "INTEGER")
	fieldLongRaw: Binary! @sqlType(type: "LONG RAW")
	fieldNChar: String! @length(value:100) @sqlType(type: "NCHAR") @unicode
	fieldNClob: String! @sqlType(type: "NCLOB") @unicode
	fieldNumber: Int! @precision(value:6) @scale(value:3) @sqlType(type: "NUMBER")
	fieldNumeric: Float! @precision(value:6) @scale(value:3) @sqlType(type: "NUMERIC")
	fieldNVarChar2: String! @length(value:255) @sqlType(type: "NVARCHAR2") @unicode
	fieldRaw: Binary! @length(value:255) @sqlType(type: "RAW")
	fieldReal: Float! @precision(value:126) @sqlType(type: "REAL")
	fieldSmallInt: Int! @sqlType(type: "SMALLINT")
	fieldTimestamp: Timestamp! @sqlType(type: "TIMESTAMP")
	fieldTimestampWithLocalTimeZone: Timestamp! @sqlType(type: "TIMESTAMP WITH LOCAL TIME ZONE")
	fieldTimestampWithTimeZone: TimestampTZ! @sqlType(type: "TIMESTAMP WITH TIME ZONE")
	fieldVarChar2: String! @length(value:255) @sqlType(type: "VARCHAR2")
}


input OracleDataTypesInput {
	id: Int
	fieldBoolean: Boolean!
	fieldBlob: Blob!
	fieldChar: String!
	fieldClob: String!
	fieldDate: Date!
	fieldDec: Float!
	fieldDecimal: Float!
	fieldDoublePrecision: Float!
	fieldFloat: Float!
	fieldInt: Int!
	fieldInteger: Int!
	fieldLongRaw: Binary!
	fieldNChar: String!
	fieldNClob: String!
	fieldNumber: Int!
	fieldNumeric: Float!
	fieldNVarChar2: String!
	fieldRaw: Binary!
	fieldReal: Float!
	fieldSmallInt: Int!
	fieldTimestamp: Timestamp!
	fieldTimestampWithLocalTimeZone: Timestamp!
	fieldTimestampWithTimeZone: TimestampTZ!
	fieldVarChar2: String!
}
type Mutation {
	oracleDataTypes: OracleDataTypesMutation!
}

type Query {
	oracleDataTypes: OracleDataTypesQuery!
}

type Subscription {
	entitySubscription: EntitySubscription!
}

enum SubscriptionAction {
	created
	deleted
	updated
}

union SubscriptionData = OracleDataTypes | SubscriptionEntityDelete

type EntitySubscriptionPayload {
	entity: String!
	action: SubscriptionAction!
	data: SubscriptionData!
}

input SortOrder {
	columnName: String!
	ascending: Boolean!
}

type OracleDataTypesMutation {
	createOracleDataTypes(oracleDataTypes: OracleDataTypesInput!): OracleDataTypes
	deleteOracleDataTypesById(id: Int!): Boolean!
	updateOracleDataTypes(oracleDataTypes: OracleDataTypesInput!): OracleDataTypes
}

type OracleDataTypesQuery {
	readOracleDataTypesById(id: Int!): OracleDataTypes
	readOracleDataTypesByIdPageAfter(id: Int!, limit: Int!, ): [OracleDataTypes!]!
	readOracleDataTypesByIdPageFrom(id: Int!, limit: Int!, ): [OracleDataTypes!]!
	readOracleDataTypesByPage(start: Int!, limit: Int!, order: [SortOrder!]!): [OracleDataTypes!]!
	readOracleDataTypesCount: Int!
}

type SubscriptionEntityDelete {
	entity: String!
	rowsDeleted: Int!
}

type EntitySubscription {
	createdOracleDataTypes: OracleDataTypes
	deletedOracleDataTypes: SubscriptionEntityDelete
	updatedOracleDataTypes: OracleDataTypes
}

`;