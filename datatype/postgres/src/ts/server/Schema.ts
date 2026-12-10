export const Schema = `
scalar BigInt
scalar Binary
scalar Bit
scalar Box
scalar CIDR
scalar Circle
scalar CurrencyMoney
scalar Date
scalar INET
scalar Interval
scalar JSON
scalar JSONB
scalar Line
scalar LSEG
scalar MACADDR
scalar Path
scalar PG_Point
scalar PG_Polygon
scalar Time
scalar Timestamp
scalar TimestampTZ
scalar TimeTZ
scalar UUID
scalar XML

directive @api(enabled: Boolean, create: Boolean!, read: Boolean!, update: Boolean!, delete: Boolean!, subscribe: Boolean!) on OBJECT
directive @autoIncrement on FIELD_DEFINITION
directive @cascade(values: [String!]) on FIELD_DEFINITION
directive @dao(enabled: Boolean, custom: Boolean, create: Boolean!, read: Boolean!, update: Boolean!, delete: Boolean!, pageSize: Int) on OBJECT
directive @default(expression: String!) on FIELD_DEFINITION
directive @double on FIELD_DEFINITION
directive @eager(deep: Boolean) on FIELD_DEFINITION
directive @length(value: Int!) on FIELD_DEFINITION
directive @precision(value: Int!) on FIELD_DEFINITION
directive @primaryKey on FIELD_DEFINITION
directive @scale(value: Int!) on FIELD_DEFINITION
directive @sqlType(type: String!) on FIELD_DEFINITION

enum ExampleTypedEnum {
	A
	B
	C
}

type PostgresDataTypes
	@api(create: true, read: true, update: true, delete: true, subscribe: true)
	@dao(create: true, read: true, update: true, delete: true) {
	id: Int! @autoIncrement @primaryKey
	fieldBigint: BigInt! @sqlType(type: "BIGINT")
	fieldBit: Bit! @length(value:1) @sqlType(type: "BIT")
	fieldBitvarying: Bit! @length(value:255) @sqlType(type: "BIT VARYING")
	fieldBool: Boolean! @sqlType(type: "BOOL")
	fieldBoolArray: [Boolean!]! @cascade @eager @sqlType(type: "BOOL")
	fieldBoolean: Boolean! @sqlType(type: "BOOLEAN")
	fieldBooleanArray: [Boolean!]! @cascade @eager @sqlType(type: "BOOLEAN")
	fieldBox: Box! @sqlType(type: "BOX")
	fieldBytea: Binary! @sqlType(type: "BYTEA")
	fieldChar: String! @length(value:100) @sqlType(type: "CHAR")
	fieldCharacter: String! @length(value:100) @sqlType(type: "CHARACTER")
	fieldCharactervarying: String! @length(value:255) @sqlType(type: "CHARACTER VARYING")
	fieldCidr: CIDR! @sqlType(type: "CIDR")
	fieldCircle: Circle! @sqlType(type: "CIRCLE")
	fieldDate: Date! @sqlType(type: "DATE")
	fieldDecimal: Float! @precision(value:5) @scale(value:2) @sqlType(type: "DECIMAL")
	fieldDoubleprecision: Float! @sqlType(type: "DOUBLE PRECISION")
	fieldDoubleprecisionArray: [Float!]! @cascade @eager @sqlType(type: "DOUBLE PRECISION")
	fieldFloat: Float! @double
	fieldFloatArray: [Float!]! @cascade @double @eager
	fieldFloat4: Float! @sqlType(type: "FLOAT4")
	fieldFloat4Array: [Float!]! @cascade @eager @sqlType(type: "FLOAT4")
	fieldFloat8: Float! @sqlType(type: "FLOAT8")
	fieldFloat8Array: [Float!]! @cascade @eager @sqlType(type: "FLOAT8")
	fieldInet: INET! @sqlType(type: "INET")
	fieldInt: Int! @sqlType(type: "INT")
	fieldIntArray: [Int!]! @cascade @eager @sqlType(type: "INT")
	fieldInt2: Int! @sqlType(type: "INT2")
	fieldInt2Array: [Int!]! @cascade @eager @sqlType(type: "INT2")
	fieldInt4: Int! @sqlType(type: "INT4")
	fieldInt4Array: [Int!]! @cascade @eager @sqlType(type: "INT4")
	fieldInt8: Int! @sqlType(type: "INT8")
	fieldInteger: Int! @sqlType(type: "INTEGER")
	fieldIntegerArray: [Int!]! @cascade @eager @sqlType(type: "INTEGER")
	fieldInterval: Interval! @sqlType(type: "INTERVAL")
	fieldJson: JSON! @sqlType(type: "JSON")
	fieldJsonb: JSONB! @sqlType(type: "JSONB")
	fieldLine: Line! @sqlType(type: "LINE")
	fieldLseg: LSEG! @sqlType(type: "LSEG")
	fieldMacaddr: MACADDR! @sqlType(type: "MACADDR")
	fieldMacaddr8: MACADDR! @sqlType(type: "MACADDR")
	fieldMoney: CurrencyMoney! @sqlType(type: "MONEY")
	fieldNumeric: Float! @precision(value:6) @scale(value:3) @sqlType(type: "NUMERIC")
	fieldPath: Path! @sqlType(type: "PATH")
	fieldPoint: PG_Point! @sqlType(type: "POINT")
	fieldPolygon: PG_Polygon! @sqlType(type: "POLYGON")
	fieldReal: Float! @sqlType(type: "REAL")
	fieldRealArray: [Float!]! @cascade @eager @sqlType(type: "REAL")
	fieldSmallint: Int! @sqlType(type: "SMALLINT")
	fieldSmallintArray: [Int!]! @cascade @eager @sqlType(type: "SMALLINT")
	fieldText: String! @sqlType(type: "TEXT")
	fieldTextArray: [String!]! @cascade @eager @sqlType(type: "TEXT")
	fieldTime: Time! @sqlType(type: "TIME")
	fieldTimewithtimezone: TimeTZ! @sqlType(type: "TIME WITH TIME ZONE")
	fieldTimewithouttimezone: Time! @sqlType(type: "TIME WITHOUT TIME ZONE")
	fieldTimetz: TimeTZ! @sqlType(type: "TIMETZ")
	fieldTimestamp: Timestamp! @sqlType(type: "TIMESTAMP")
	fieldTimestamptz: TimestampTZ! @sqlType(type: "TIMESTAMPTZ")
	fieldTimestampwithouttimezone: Timestamp! @sqlType(type: "TIMESTAMP WITHOUT TIME ZONE")
	fieldTimestampwithtimezone: TimestampTZ! @sqlType(type: "TIMESTAMP WITH TIME ZONE")
	fieldUuid: UUID! @sqlType(type: "UUID")
	fieldVarbit: Bit! @length(value:255) @sqlType(type: "VARBIT")
	fieldVarchar: String! @length(value:255) @sqlType(type: "VARCHAR")
	fieldXml: XML! @sqlType(type: "XML")
	fieldTypedEnum: ExampleTypedEnum! @default(expression:"'A'")
}


input PostgresDataTypesInput {
	id: Int
	fieldBigint: BigInt!
	fieldBit: Bit!
	fieldBitvarying: Bit!
	fieldBool: Boolean!
	fieldBoolArray: [Boolean!]!
	fieldBoolean: Boolean!
	fieldBooleanArray: [Boolean!]!
	fieldBox: Box!
	fieldBytea: Binary!
	fieldChar: String!
	fieldCharacter: String!
	fieldCharactervarying: String!
	fieldCidr: CIDR!
	fieldCircle: Circle!
	fieldDate: Date!
	fieldDecimal: Float!
	fieldDoubleprecision: Float!
	fieldDoubleprecisionArray: [Float!]!
	fieldFloat: Float!
	fieldFloatArray: [Float!]!
	fieldFloat4: Float!
	fieldFloat4Array: [Float!]!
	fieldFloat8: Float!
	fieldFloat8Array: [Float!]!
	fieldInet: INET!
	fieldInt: Int!
	fieldIntArray: [Int!]!
	fieldInt2: Int!
	fieldInt2Array: [Int!]!
	fieldInt4: Int!
	fieldInt4Array: [Int!]!
	fieldInt8: Int!
	fieldInteger: Int!
	fieldIntegerArray: [Int!]!
	fieldInterval: Interval!
	fieldJson: JSON!
	fieldJsonb: JSONB!
	fieldLine: Line!
	fieldLseg: LSEG!
	fieldMacaddr: MACADDR!
	fieldMacaddr8: MACADDR!
	fieldMoney: CurrencyMoney!
	fieldNumeric: Float!
	fieldPath: Path!
	fieldPoint: PG_Point!
	fieldPolygon: PG_Polygon!
	fieldReal: Float!
	fieldRealArray: [Float!]!
	fieldSmallint: Int!
	fieldSmallintArray: [Int!]!
	fieldText: String!
	fieldTextArray: [String!]!
	fieldTime: Time!
	fieldTimewithtimezone: TimeTZ!
	fieldTimewithouttimezone: Time!
	fieldTimetz: TimeTZ!
	fieldTimestamp: Timestamp!
	fieldTimestamptz: TimestampTZ!
	fieldTimestampwithouttimezone: Timestamp!
	fieldTimestampwithtimezone: TimestampTZ!
	fieldUuid: UUID!
	fieldVarbit: Bit!
	fieldVarchar: String!
	fieldXml: XML!
	fieldTypedEnum: ExampleTypedEnum!
}
type Mutation {
	postgresDataTypes: PostgresDataTypesMutation!
}

type Query {
	postgresDataTypes: PostgresDataTypesQuery!
}

type Subscription {
	entitySubscription: EntitySubscription!
}

enum SubscriptionAction {
	created
	deleted
	updated
}

union SubscriptionData = PostgresDataTypes | SubscriptionEntityDelete

type EntitySubscriptionPayload {
	entity: String!
	action: SubscriptionAction!
	data: SubscriptionData!
}

input SortOrder {
	columnName: String!
	ascending: Boolean!
}

type PostgresDataTypesMutation {
	createPostgresDataTypes(postgresDataTypes: PostgresDataTypesInput!): PostgresDataTypes
	deletePostgresDataTypesById(id: Int!): Boolean!
	updatePostgresDataTypes(postgresDataTypes: PostgresDataTypesInput!): PostgresDataTypes
}

type PostgresDataTypesQuery {
	readPostgresDataTypesById(id: Int!): PostgresDataTypes
	readPostgresDataTypesByIdPageAfter(id: Int!, limit: Int!, ): [PostgresDataTypes!]!
	readPostgresDataTypesByIdPageFrom(id: Int!, limit: Int!, ): [PostgresDataTypes!]!
	readPostgresDataTypesByPage(start: Int!, limit: Int!, order: [SortOrder!]!): [PostgresDataTypes!]!
	readPostgresDataTypesCount: Int!
}

type SubscriptionEntityDelete {
	entity: String!
	rowsDeleted: Int!
}

type EntitySubscription {
	createdPostgresDataTypes: PostgresDataTypes
	deletedPostgresDataTypes: SubscriptionEntityDelete
	updatedPostgresDataTypes: PostgresDataTypes
}

`;