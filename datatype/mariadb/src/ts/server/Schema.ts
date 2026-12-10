export const Schema = `
scalar BigInt
scalar Binary
scalar Bit
scalar Blob
scalar Date
scalar DateTime
scalar Geometry
scalar GeometryCollection
scalar INET4
scalar INET6
scalar LineString
scalar MultiLineString
scalar MultiPoint
scalar MultiPolygon
scalar Point
scalar Polygon
scalar Time
scalar Timestamp
scalar Year

directive @api(enabled: Boolean, create: Boolean!, read: Boolean!, update: Boolean!, delete: Boolean!, subscribe: Boolean!) on OBJECT
directive @autoIncrement on FIELD_DEFINITION
directive @check(expression: String!) on FIELD_DEFINITION
directive @dao(enabled: Boolean, custom: Boolean, create: Boolean!, read: Boolean!, update: Boolean!, delete: Boolean!, pageSize: Int) on OBJECT
directive @enum(name: String!, values: [String!]!) on FIELD_DEFINITION
directive @length(value: Int!) on FIELD_DEFINITION
directive @medium on FIELD_DEFINITION
directive @precision(value: Int!) on FIELD_DEFINITION
directive @primaryKey on FIELD_DEFINITION
directive @scale(value: Int!) on FIELD_DEFINITION
directive @small on FIELD_DEFINITION
directive @sqlType(type: String!) on FIELD_DEFINITION
directive @tiny on FIELD_DEFINITION

type MariaDbDataTypes
	@api(create: true, read: true, update: true, delete: true, subscribe: true)
	@dao(create: true, read: true, update: true, delete: true) {
	id: Int! @autoIncrement @primaryKey
	fieldBigint: BigInt! @sqlType(type: "BIGINT")
	fieldBinary: Binary! @length(value:100) @sqlType(type: "BINARY")
	fieldBit: Bit! @sqlType(type: "BIT")
	fieldBlob: Blob! @sqlType(type: "BLOB")
	fieldBool: Boolean! @sqlType(type: "BOOL")
	fieldBoolean: Boolean! @sqlType(type: "BOOLEAN")
	fieldChar: String! @length(value:100) @sqlType(type: "CHAR")
	fieldDate: Date! @sqlType(type: "DATE")
	fieldDatetime: DateTime! @sqlType(type: "DATETIME")
	fieldDec: Float! @precision(value:5) @scale(value:2) @sqlType(type: "DEC")
	fieldDecimal: Float! @precision(value:5) @scale(value:2) @sqlType(type: "DECIMAL")
	fieldDouble: Float! @precision(value:6) @scale(value:3) @sqlType(type: "DOUBLE")
	fieldDoubleprecision: Float! @precision(value:6) @scale(value:3) @sqlType(type: "DOUBLE PRECISION")
	fieldEnum: String! @enum(name: "", values:["One", "Two", "Three"]) @sqlType(type: "ENUM")
	fieldFixed: Float! @precision(value:5) @scale(value:2) @sqlType(type: "FIXED")
	fieldFloat: Float! @precision(value:6) @scale(value:3) @sqlType(type: "FLOAT")
	fieldGeomcollection: GeometryCollection!
	fieldGeometry: Geometry! @sqlType(type: "GEOMETRY")
	fieldGeometrycollection: GeometryCollection!
	fieldInet4: INET4! @sqlType(type: "INET4")
	fieldInet6: INET6! @sqlType(type: "INET6")
	fieldInt: Int! @sqlType(type: "INT")
	fieldInteger: Int! @sqlType(type: "INTEGER")
	fieldJson: String! @sqlType(type: "JSON")
	fieldLinestring: LineString! @sqlType(type: "LINESTRING")
	fieldLongblob: Blob! @sqlType(type: "LONGBLOB")
	fieldLongtext: String! @sqlType(type: "LONGTEXT")
	fieldMediumblob: Blob! @sqlType(type: "MEDIUMBLOB")
	fieldMediumint: Int! @medium
	fieldMediumtext: String! @medium
	fieldMultilinestring: MultiLineString! @sqlType(type: "MULTILINESTRING")
	fieldMultipoint: MultiPoint! @sqlType(type: "MULTIPOINT")
	fieldMultipolygon: MultiPolygon! @sqlType(type: "MULTIPOLYGON")
	fieldNationalchar: String! @length(value:100) @sqlType(type: "NCHAR")
	fieldNationalvarchar: String! @length(value:255) @sqlType(type: "NVARCHAR")
	fieldNchar: String! @length(value:100) @sqlType(type: "NCHAR")
	fieldNumeric: Float! @precision(value:5) @scale(value:2) @sqlType(type: "NUMERIC")
	fieldNvarchar: String! @length(value:255) @sqlType(type: "NVARCHAR")
	fieldPoint: Point! @sqlType(type: "POINT")
	fieldPolygon: Polygon! @sqlType(type: "POLYGON")
	fieldReal: Float! @precision(value:6) @scale(value:3) @sqlType(type: "REAL")
	fieldSet: [String!]! @enum(name: "", values:["One", "Two", "Three"]) @sqlType(type: "SET")
	fieldSmallint: Int! @small
	fieldText: String! @sqlType(type: "TEXT")
	fieldTime: Time! @sqlType(type: "TIME")
	fieldTimestamp: Timestamp! @sqlType(type: "TIMESTAMP")
	fieldTinyblob: Blob! @sqlType(type: "TINYBLOB")
	fieldTinyint: Int! @tiny
	fieldTinytext: String! @sqlType(type: "TINYTEXT")
	fieldVarbinary: Binary! @length(value:255) @sqlType(type: "VARBINARY")
	fieldVarchar: String! @length(value:255) @sqlType(type: "VARCHAR")
	fieldYear: Year! @sqlType(type: "YEAR")
	fieldUuid: String! @length(value:255) @sqlType(type: "UUID")
}


input MariaDbDataTypesInput {
	id: Int
	fieldBigint: BigInt!
	fieldBinary: Binary!
	fieldBit: Bit!
	fieldBlob: Blob!
	fieldBool: Boolean!
	fieldBoolean: Boolean!
	fieldChar: String!
	fieldDate: Date!
	fieldDatetime: DateTime!
	fieldDec: Float!
	fieldDecimal: Float!
	fieldDouble: Float!
	fieldDoubleprecision: Float!
	fieldEnum: String!
	fieldFixed: Float!
	fieldFloat: Float!
	fieldGeomcollection: GeometryCollection!
	fieldGeometry: Geometry!
	fieldGeometrycollection: GeometryCollection!
	fieldInet4: INET4!
	fieldInet6: INET6!
	fieldInt: Int!
	fieldInteger: Int!
	fieldJson: String!
	fieldLinestring: LineString!
	fieldLongblob: Blob!
	fieldLongtext: String!
	fieldMediumblob: Blob!
	fieldMediumint: Int!
	fieldMediumtext: String!
	fieldMultilinestring: MultiLineString!
	fieldMultipoint: MultiPoint!
	fieldMultipolygon: MultiPolygon!
	fieldNationalchar: String!
	fieldNationalvarchar: String!
	fieldNchar: String!
	fieldNumeric: Float!
	fieldNvarchar: String!
	fieldPoint: Point!
	fieldPolygon: Polygon!
	fieldReal: Float!
	fieldSet: [String!]!
	fieldSmallint: Int!
	fieldText: String!
	fieldTime: Time!
	fieldTimestamp: Timestamp!
	fieldTinyblob: Blob!
	fieldTinyint: Int!
	fieldTinytext: String!
	fieldVarbinary: Binary!
	fieldVarchar: String!
	fieldYear: Year!
	fieldUuid: String!
}
type Mutation {
	mariaDbDataTypes: MariaDbDataTypesMutation!
}

type Query {
	mariaDbDataTypes: MariaDbDataTypesQuery!
}

type Subscription {
	entitySubscription: EntitySubscription!
}

enum SubscriptionAction {
	created
	deleted
	updated
}

union SubscriptionData = MariaDbDataTypes | SubscriptionEntityDelete

type EntitySubscriptionPayload {
	entity: String!
	action: SubscriptionAction!
	data: SubscriptionData!
}

input SortOrder {
	columnName: String!
	ascending: Boolean!
}

type MariaDbDataTypesMutation {
	createMariaDbDataTypes(mariaDbDataTypes: MariaDbDataTypesInput!): MariaDbDataTypes
	deleteMariaDbDataTypesById(id: Int!): Boolean!
	updateMariaDbDataTypes(mariaDbDataTypes: MariaDbDataTypesInput!): MariaDbDataTypes
}

type MariaDbDataTypesQuery {
	readMariaDbDataTypesById(id: Int!): MariaDbDataTypes
	readMariaDbDataTypesByIdPageAfter(id: Int!, limit: Int!, ): [MariaDbDataTypes!]!
	readMariaDbDataTypesByIdPageFrom(id: Int!, limit: Int!, ): [MariaDbDataTypes!]!
	readMariaDbDataTypesByPage(start: Int!, limit: Int!, order: [SortOrder!]!): [MariaDbDataTypes!]!
	readMariaDbDataTypesCount: Int!
}

type SubscriptionEntityDelete {
	entity: String!
	rowsDeleted: Int!
}

type EntitySubscription {
	createdMariaDbDataTypes: MariaDbDataTypes
	deletedMariaDbDataTypes: SubscriptionEntityDelete
	updatedMariaDbDataTypes: MariaDbDataTypes
}

`;