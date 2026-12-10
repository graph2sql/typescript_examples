export const Schema = `
scalar BigInt
scalar Blob
scalar Date
scalar DateTime

directive @api(enabled: Boolean, create: Boolean!, read: Boolean!, update: Boolean!, delete: Boolean!, subscribe: Boolean!) on OBJECT
directive @autoIncrement on FIELD_DEFINITION
directive @dao(enabled: Boolean, custom: Boolean, create: Boolean!, read: Boolean!, update: Boolean!, delete: Boolean!, pageSize: Int) on OBJECT
directive @length(value: Int!) on FIELD_DEFINITION
directive @precision(value: Int!) on FIELD_DEFINITION
directive @primaryKey on FIELD_DEFINITION
directive @scale(value: Int!) on FIELD_DEFINITION
directive @sqlType(type: String!) on FIELD_DEFINITION
directive @tiny on FIELD_DEFINITION

type SqLite3DataTypes
	@api(create: true, read: true, update: true, delete: true, subscribe: true)
	@dao(create: true, read: true, update: true, delete: true) {
	id: Int! @autoIncrement @primaryKey
	fieldBigint: BigInt! @sqlType(type: "BIGINT")
	fieldBlob: Blob! @sqlType(type: "BLOB")
	fieldBoolean: Boolean! @sqlType(type: "BOOLEAN")
	fieldCharacter: String! @length(value:100) @sqlType(type: "CHARACTER")
	fieldClob: String! @sqlType(type: "CLOB")
	fieldDate: Date! @sqlType(type: "DATE")
	fieldDatetime: DateTime! @sqlType(type: "DATETIME")
	fieldDecimal: Float! @precision(value:5) @scale(value:2) @sqlType(type: "DECIMAL")
	fieldDouble: Float! @precision(value:6) @scale(value:3) @sqlType(type: "DOUBLE")
	fieldDoubleprecision: Float! @precision(value:6) @scale(value:3) @sqlType(type: "DOUBLE PRECISION")
	fieldFloat: Float! @precision(value:6) @scale(value:3) @sqlType(type: "FLOAT")
	fieldInt: Int! @sqlType(type: "INT")
	fieldInt2: Int! @sqlType(type: "INT2")
	fieldInt8: BigInt! @sqlType(type: "INT8")
	fieldInteger: Int! @sqlType(type: "INTEGER")
	fieldMediumint: Int! @sqlType(type: "MEDIUMINT")
	fieldNativecharacter: String! @length(value:100) @sqlType(type: "NATIVE CHARACTER")
	fieldNchar: String! @length(value:100) @sqlType(type: "NCHAR")
	fieldNumeric: Float! @precision(value:6) @scale(value:3) @sqlType(type: "NUMERIC")
	fieldNvarchar: String! @length(value:255) @sqlType(type: "NVARCHAR")
	fieldReal: Float! @precision(value:6) @scale(value:3) @sqlType(type: "REAL")
	fieldSmallint: Int! @sqlType(type: "SMALLINT")
	fieldText: String! @sqlType(type: "TEXT")
	fieldTinyint: Int! @tiny
	fieldUnsignedbigint: BigInt! @sqlType(type: "UNSIGNED BIG INT")
	fieldVarchar: String! @length(value:255) @sqlType(type: "VARCHAR")
	fieldVaryingcharacter: String! @length(value:255) @sqlType(type: "VARYING CHARACTER")
}


input SqLite3DataTypesInput {
	id: Int
	fieldBigint: BigInt!
	fieldBlob: Blob!
	fieldBoolean: Boolean!
	fieldCharacter: String!
	fieldClob: String!
	fieldDate: Date!
	fieldDatetime: DateTime!
	fieldDecimal: Float!
	fieldDouble: Float!
	fieldDoubleprecision: Float!
	fieldFloat: Float!
	fieldInt: Int!
	fieldInt2: Int!
	fieldInt8: BigInt!
	fieldInteger: Int!
	fieldMediumint: Int!
	fieldNativecharacter: String!
	fieldNchar: String!
	fieldNumeric: Float!
	fieldNvarchar: String!
	fieldReal: Float!
	fieldSmallint: Int!
	fieldText: String!
	fieldTinyint: Int!
	fieldUnsignedbigint: BigInt!
	fieldVarchar: String!
	fieldVaryingcharacter: String!
}
type Mutation {
	sqLite3DataTypes: SqLite3DataTypesMutation!
}

type Query {
	sqLite3DataTypes: SqLite3DataTypesQuery!
}

type Subscription {
	entitySubscription: EntitySubscription!
}

enum SubscriptionAction {
	created
	deleted
	updated
}

union SubscriptionData = SqLite3DataTypes | SubscriptionEntityDelete

type EntitySubscriptionPayload {
	entity: String!
	action: SubscriptionAction!
	data: SubscriptionData!
}

input SortOrder {
	columnName: String!
	ascending: Boolean!
}

type SqLite3DataTypesMutation {
	createSqLite3DataTypes(sqLite3DataTypes: SqLite3DataTypesInput!): SqLite3DataTypes
	deleteSqLite3DataTypesById(id: Int!): Boolean!
	updateSqLite3DataTypes(sqLite3DataTypes: SqLite3DataTypesInput!): SqLite3DataTypes
}

type SqLite3DataTypesQuery {
	readSqLite3DataTypesById(id: Int!): SqLite3DataTypes
	readSqLite3DataTypesByIdPageAfter(id: Int!, limit: Int!, ): [SqLite3DataTypes!]!
	readSqLite3DataTypesByIdPageFrom(id: Int!, limit: Int!, ): [SqLite3DataTypes!]!
	readSqLite3DataTypesByPage(start: Int!, limit: Int!, order: [SortOrder!]!): [SqLite3DataTypes!]!
	readSqLite3DataTypesCount: Int!
}

type SubscriptionEntityDelete {
	entity: String!
	rowsDeleted: Int!
}

type EntitySubscription {
	createdSqLite3DataTypes: SqLite3DataTypes
	deletedSqLite3DataTypes: SubscriptionEntityDelete
	updatedSqLite3DataTypes: SqLite3DataTypes
}

`;