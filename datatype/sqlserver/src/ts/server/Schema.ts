export const Schema = `
scalar BigInt
scalar Binary
scalar Date
scalar DateTime
scalar Geography
scalar GeometryCollection
scalar HierarchyID
scalar Image
scalar MONEY
scalar RowVersion
scalar Time
scalar UUID
scalar XML

directive @api(enabled: Boolean, create: Boolean!, read: Boolean!, update: Boolean!, delete: Boolean!, subscribe: Boolean!) on OBJECT
directive @autoIncrement on FIELD_DEFINITION
directive @dao(enabled: Boolean, custom: Boolean, create: Boolean!, read: Boolean!, update: Boolean!, delete: Boolean!, pageSize: Int) on OBJECT
directive @length(value: Int!) on FIELD_DEFINITION
directive @precision(value: Int!) on FIELD_DEFINITION
directive @primaryKey on FIELD_DEFINITION
directive @scale(value: Int!) on FIELD_DEFINITION
directive @sqlType(type: String!) on FIELD_DEFINITION
directive @tiny on FIELD_DEFINITION
directive @unicode on FIELD_DEFINITION

type SqlServerDataTypes
	@api(create: true, read: true, update: true, delete: true, subscribe: true)
	@dao(create: true, read: true, update: true, delete: true) {
	id: Int! @autoIncrement @primaryKey
	fieldBigint: BigInt! @sqlType(type: "BIGINT")
	fieldBinary: Binary! @length(value:100) @sqlType(type: "BINARY")
	fieldBit: Boolean! @sqlType(type: "BIT")
	fieldChar: String! @length(value:100) @sqlType(type: "CHAR")
	fieldDate: Date! @sqlType(type: "DATE")
	fieldDatetime: DateTime! @sqlType(type: "DATETIME")
	fieldDatetime2: DateTime! @sqlType(type: "DATETIME2")
	fieldDatetimeoffset: DateTime! @sqlType(type: "DATETIMEOFFSET")
	fieldDec: Float! @precision(value:5) @scale(value:2) @sqlType(type: "DEC")
	fieldDecimal: Float! @precision(value:5) @scale(value:2) @sqlType(type: "DECIMAL")
	fieldGeography: Geography! @sqlType(type: "GEOGRAPHY")
	fieldGeometry: GeometryCollection! @sqlType(type: "GEOMETRY")
	fieldHierarchyid: HierarchyID! @sqlType(type: "HIERARCHYID")
	fieldImage: Image! @sqlType(type: "IMAGE")
	fieldInt: Int! @sqlType(type: "INT")
	fieldMoney: MONEY! @sqlType(type: "MONEY")
	fieldNchar: String! @length(value:100) @sqlType(type: "NCHAR") @unicode
	fieldNumeric: Float! @precision(value:6) @scale(value:3) @sqlType(type: "NUMERIC")
	fieldNtext: String! @sqlType(type: "NTEXT") @unicode
	fieldNvarchar: String! @length(value:255) @sqlType(type: "NVARCHAR") @unicode
	fieldRowversion: RowVersion! @sqlType(type: "ROWVERSION")
	fieldSmalldatetime: DateTime! @sqlType(type: "SMALLDATETIME")
	fieldSmallint: Int! @sqlType(type: "SMALLINT")
	fieldSmallmoney: MONEY! @sqlType(type: "SMALLMONEY")
	fieldSqlVariant: Binary! @sqlType(type: "SQL_VARIANT")
	fieldText: String! @sqlType(type: "TEXT")
	fieldTime: Time! @sqlType(type: "TIME")
	fieldTinyint: Int! @tiny
	fieldUniqueidentifier: UUID! @sqlType(type: "UNIQUEIDENTIFIER")
	fieldVarbinary: Binary! @length(value:255) @sqlType(type: "VARBINARY")
	fieldVarchar: String! @length(value:255) @sqlType(type: "VARCHAR")
	fieldXml: XML! @sqlType(type: "XML")
	fieldFloat: Float! @precision(value:53)
	fieldReal: Float! @precision(value:53)
}


input SqlServerDataTypesInput {
	id: Int
	fieldBigint: BigInt!
	fieldBinary: Binary!
	fieldBit: Boolean!
	fieldChar: String!
	fieldDate: Date!
	fieldDatetime: DateTime!
	fieldDatetime2: DateTime!
	fieldDatetimeoffset: DateTime!
	fieldDec: Float!
	fieldDecimal: Float!
	fieldGeography: Geography!
	fieldGeometry: GeometryCollection!
	fieldHierarchyid: HierarchyID!
	fieldImage: Image!
	fieldInt: Int!
	fieldMoney: MONEY!
	fieldNchar: String!
	fieldNumeric: Float!
	fieldNtext: String!
	fieldNvarchar: String!
	fieldRowversion: RowVersion!
	fieldSmalldatetime: DateTime!
	fieldSmallint: Int!
	fieldSmallmoney: MONEY!
	fieldSqlVariant: Binary!
	fieldText: String!
	fieldTime: Time!
	fieldTinyint: Int!
	fieldUniqueidentifier: UUID!
	fieldVarbinary: Binary!
	fieldVarchar: String!
	fieldXml: XML!
	fieldFloat: Float!
	fieldReal: Float!
}
type Mutation {
	sqlServerDataTypes: SqlServerDataTypesMutation!
}

type Query {
	sqlServerDataTypes: SqlServerDataTypesQuery!
}

type Subscription {
	entitySubscription: EntitySubscription!
}

enum SubscriptionAction {
	created
	deleted
	updated
}

union SubscriptionData = SqlServerDataTypes | SubscriptionEntityDelete

type EntitySubscriptionPayload {
	entity: String!
	action: SubscriptionAction!
	data: SubscriptionData!
}

input SortOrder {
	columnName: String!
	ascending: Boolean!
}

type SqlServerDataTypesMutation {
	createSqlServerDataTypes(sqlServerDataTypes: SqlServerDataTypesInput!): SqlServerDataTypes
	deleteSqlServerDataTypesById(id: Int!): Boolean!
	updateSqlServerDataTypes(sqlServerDataTypes: SqlServerDataTypesInput!): SqlServerDataTypes
}

type SqlServerDataTypesQuery {
	readSqlServerDataTypesById(id: Int!): SqlServerDataTypes
	readSqlServerDataTypesByIdPageAfter(id: Int!, limit: Int!, ): [SqlServerDataTypes!]!
	readSqlServerDataTypesByIdPageFrom(id: Int!, limit: Int!, ): [SqlServerDataTypes!]!
	readSqlServerDataTypesByPage(start: Int!, limit: Int!, order: [SortOrder!]!): [SqlServerDataTypes!]!
	readSqlServerDataTypesCount: Int!
}

type SubscriptionEntityDelete {
	entity: String!
	rowsDeleted: Int!
}

type EntitySubscription {
	createdSqlServerDataTypes: SqlServerDataTypes
	deletedSqlServerDataTypes: SubscriptionEntityDelete
	updatedSqlServerDataTypes: SqlServerDataTypes
}

`;