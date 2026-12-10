import { PostgresDataTypes, PostgresDataTypesInput } from '../../model/GraphQLModel.js';

import PostgresDataTypesEntity from '../entities/PostgresDataTypesEntity.js';

export default class PostgresDataTypesMapping {
	public static fromEntity(entity: PostgresDataTypesEntity): PostgresDataTypes {
		return {
			id: entity.id,
			fieldBigint: entity.fieldBigint,
			fieldBit: entity.fieldBit,
			fieldBitvarying: entity.fieldBitvarying,
			fieldBool: entity.fieldBool,
			fieldBoolArray: entity.fieldBoolArray,
			fieldBoolean: entity.fieldBoolean,
			fieldBooleanArray: entity.fieldBooleanArray,
			fieldBox: entity.fieldBox,
			fieldBytea: entity.fieldBytea,
			fieldChar: entity.fieldChar,
			fieldCharacter: entity.fieldCharacter,
			fieldCharactervarying: entity.fieldCharactervarying,
			fieldCidr: entity.fieldCidr,
			fieldCircle: entity.fieldCircle,
			fieldDate: entity.fieldDate,
			fieldDecimal: entity.fieldDecimal,
			fieldDoubleprecision: entity.fieldDoubleprecision,
			fieldDoubleprecisionArray: entity.fieldDoubleprecisionArray,
			fieldFloat: entity.fieldFloat,
			fieldFloatArray: entity.fieldFloatArray,
			fieldFloat4: entity.fieldFloat4,
			fieldFloat4Array: entity.fieldFloat4Array,
			fieldFloat8: entity.fieldFloat8,
			fieldFloat8Array: entity.fieldFloat8Array,
			fieldInet: entity.fieldInet,
			fieldInt: entity.fieldInt,
			fieldIntArray: entity.fieldIntArray,
			fieldInt2: entity.fieldInt2,
			fieldInt2Array: entity.fieldInt2Array,
			fieldInt4: entity.fieldInt4,
			fieldInt4Array: entity.fieldInt4Array,
			fieldInt8: entity.fieldInt8,
			fieldInteger: entity.fieldInteger,
			fieldIntegerArray: entity.fieldIntegerArray,
			fieldInterval: entity.fieldInterval,
			fieldJson: entity.fieldJson,
			fieldJsonb: entity.fieldJsonb,
			fieldLine: entity.fieldLine,
			fieldLseg: entity.fieldLseg,
			fieldMacaddr: entity.fieldMacaddr,
			fieldMacaddr8: entity.fieldMacaddr8,
			fieldMoney: entity.fieldMoney,
			fieldNumeric: entity.fieldNumeric,
			fieldPath: entity.fieldPath,
			fieldPoint: entity.fieldPoint,
			fieldPolygon: entity.fieldPolygon,
			fieldReal: entity.fieldReal,
			fieldRealArray: entity.fieldRealArray,
			fieldSmallint: entity.fieldSmallint,
			fieldSmallintArray: entity.fieldSmallintArray,
			fieldText: entity.fieldText,
			fieldTextArray: entity.fieldTextArray,
			fieldTime: entity.fieldTime,
			fieldTimewithtimezone: entity.fieldTimewithtimezone,
			fieldTimewithouttimezone: entity.fieldTimewithouttimezone,
			fieldTimetz: entity.fieldTimetz,
			fieldTimestamp: entity.fieldTimestamp,
			fieldTimestamptz: entity.fieldTimestamptz,
			fieldTimestampwithouttimezone: entity.fieldTimestampwithouttimezone,
			fieldTimestampwithtimezone: entity.fieldTimestampwithtimezone,
			fieldUuid: entity.fieldUuid,
			fieldVarbit: entity.fieldVarbit,
			fieldVarchar: entity.fieldVarchar,
			fieldXml: entity.fieldXml,
			fieldTypedEnum: entity.fieldTypedEnum
		};
	}

	public static toEntity(input: PostgresDataTypesInput): PostgresDataTypesEntity {
		const entity: PostgresDataTypesEntity = new PostgresDataTypesEntity();

		entity.id = input.id!;
		entity.fieldBigint = input.fieldBigint;
		entity.fieldBit = input.fieldBit;
		entity.fieldBitvarying = input.fieldBitvarying;
		entity.fieldBool = input.fieldBool;
		entity.fieldBoolArray = [...input.fieldBoolArray];
		entity.fieldBoolean = input.fieldBoolean;
		entity.fieldBooleanArray = [...input.fieldBooleanArray];
		entity.fieldBox = input.fieldBox;
		entity.fieldBytea = input.fieldBytea;
		entity.fieldChar = input.fieldChar;
		entity.fieldCharacter = input.fieldCharacter;
		entity.fieldCharactervarying = input.fieldCharactervarying;
		entity.fieldCidr = input.fieldCidr;
		entity.fieldCircle = input.fieldCircle;
		entity.fieldDate = input.fieldDate;
		entity.fieldDecimal = input.fieldDecimal;
		entity.fieldDoubleprecision = input.fieldDoubleprecision;
		entity.fieldDoubleprecisionArray = [...input.fieldDoubleprecisionArray];
		entity.fieldFloat = input.fieldFloat;
		entity.fieldFloatArray = [...input.fieldFloatArray];
		entity.fieldFloat4 = input.fieldFloat4;
		entity.fieldFloat4Array = [...input.fieldFloat4Array];
		entity.fieldFloat8 = input.fieldFloat8;
		entity.fieldFloat8Array = [...input.fieldFloat8Array];
		entity.fieldInet = input.fieldInet;
		entity.fieldInt = input.fieldInt;
		entity.fieldIntArray = [...input.fieldIntArray];
		entity.fieldInt2 = input.fieldInt2;
		entity.fieldInt2Array = [...input.fieldInt2Array];
		entity.fieldInt4 = input.fieldInt4;
		entity.fieldInt4Array = [...input.fieldInt4Array];
		entity.fieldInt8 = input.fieldInt8;
		entity.fieldInteger = input.fieldInteger;
		entity.fieldIntegerArray = [...input.fieldIntegerArray];
		entity.fieldInterval = input.fieldInterval;
		entity.fieldJson = input.fieldJson;
		entity.fieldJsonb = input.fieldJsonb;
		entity.fieldLine = input.fieldLine;
		entity.fieldLseg = input.fieldLseg;
		entity.fieldMacaddr = input.fieldMacaddr;
		entity.fieldMacaddr8 = input.fieldMacaddr8;
		entity.fieldMoney = input.fieldMoney;
		entity.fieldNumeric = input.fieldNumeric;
		entity.fieldPath = input.fieldPath;
		entity.fieldPoint = input.fieldPoint;
		entity.fieldPolygon = input.fieldPolygon;
		entity.fieldReal = input.fieldReal;
		entity.fieldRealArray = [...input.fieldRealArray];
		entity.fieldSmallint = input.fieldSmallint;
		entity.fieldSmallintArray = [...input.fieldSmallintArray];
		entity.fieldText = input.fieldText;
		entity.fieldTextArray = [...input.fieldTextArray];
		entity.fieldTime = input.fieldTime;
		entity.fieldTimewithtimezone = input.fieldTimewithtimezone;
		entity.fieldTimewithouttimezone = input.fieldTimewithouttimezone;
		entity.fieldTimetz = input.fieldTimetz;
		entity.fieldTimestamp = input.fieldTimestamp;
		entity.fieldTimestamptz = input.fieldTimestamptz;
		entity.fieldTimestampwithouttimezone = input.fieldTimestampwithouttimezone;
		entity.fieldTimestampwithtimezone = input.fieldTimestampwithtimezone;
		entity.fieldUuid = input.fieldUuid;
		entity.fieldVarbit = input.fieldVarbit;
		entity.fieldVarchar = input.fieldVarchar;
		entity.fieldXml = input.fieldXml;
		entity.fieldTypedEnum = input.fieldTypedEnum;

		return entity;
	}

	public static updateEntity(input: PostgresDataTypesInput, entity: PostgresDataTypesEntity): PostgresDataTypesEntity {
		entity.id = input.id!;
		entity.fieldBigint = input.fieldBigint;
		entity.fieldBit = input.fieldBit;
		entity.fieldBitvarying = input.fieldBitvarying;
		entity.fieldBool = input.fieldBool;
		entity.fieldBoolArray = [...input.fieldBoolArray];
		entity.fieldBoolean = input.fieldBoolean;
		entity.fieldBooleanArray = [...input.fieldBooleanArray];
		entity.fieldBox = input.fieldBox;
		entity.fieldBytea = input.fieldBytea;
		entity.fieldChar = input.fieldChar;
		entity.fieldCharacter = input.fieldCharacter;
		entity.fieldCharactervarying = input.fieldCharactervarying;
		entity.fieldCidr = input.fieldCidr;
		entity.fieldCircle = input.fieldCircle;
		entity.fieldDate = input.fieldDate;
		entity.fieldDecimal = input.fieldDecimal;
		entity.fieldDoubleprecision = input.fieldDoubleprecision;
		entity.fieldDoubleprecisionArray = [...input.fieldDoubleprecisionArray];
		entity.fieldFloat = input.fieldFloat;
		entity.fieldFloatArray = [...input.fieldFloatArray];
		entity.fieldFloat4 = input.fieldFloat4;
		entity.fieldFloat4Array = [...input.fieldFloat4Array];
		entity.fieldFloat8 = input.fieldFloat8;
		entity.fieldFloat8Array = [...input.fieldFloat8Array];
		entity.fieldInet = input.fieldInet;
		entity.fieldInt = input.fieldInt;
		entity.fieldIntArray = [...input.fieldIntArray];
		entity.fieldInt2 = input.fieldInt2;
		entity.fieldInt2Array = [...input.fieldInt2Array];
		entity.fieldInt4 = input.fieldInt4;
		entity.fieldInt4Array = [...input.fieldInt4Array];
		entity.fieldInt8 = input.fieldInt8;
		entity.fieldInteger = input.fieldInteger;
		entity.fieldIntegerArray = [...input.fieldIntegerArray];
		entity.fieldInterval = input.fieldInterval;
		entity.fieldJson = input.fieldJson;
		entity.fieldJsonb = input.fieldJsonb;
		entity.fieldLine = input.fieldLine;
		entity.fieldLseg = input.fieldLseg;
		entity.fieldMacaddr = input.fieldMacaddr;
		entity.fieldMacaddr8 = input.fieldMacaddr8;
		entity.fieldMoney = input.fieldMoney;
		entity.fieldNumeric = input.fieldNumeric;
		entity.fieldPath = input.fieldPath;
		entity.fieldPoint = input.fieldPoint;
		entity.fieldPolygon = input.fieldPolygon;
		entity.fieldReal = input.fieldReal;
		entity.fieldRealArray = [...input.fieldRealArray];
		entity.fieldSmallint = input.fieldSmallint;
		entity.fieldSmallintArray = [...input.fieldSmallintArray];
		entity.fieldText = input.fieldText;
		entity.fieldTextArray = [...input.fieldTextArray];
		entity.fieldTime = input.fieldTime;
		entity.fieldTimewithtimezone = input.fieldTimewithtimezone;
		entity.fieldTimewithouttimezone = input.fieldTimewithouttimezone;
		entity.fieldTimetz = input.fieldTimetz;
		entity.fieldTimestamp = input.fieldTimestamp;
		entity.fieldTimestamptz = input.fieldTimestamptz;
		entity.fieldTimestampwithouttimezone = input.fieldTimestampwithouttimezone;
		entity.fieldTimestampwithtimezone = input.fieldTimestampwithtimezone;
		entity.fieldUuid = input.fieldUuid;
		entity.fieldVarbit = input.fieldVarbit;
		entity.fieldVarchar = input.fieldVarchar;
		entity.fieldXml = input.fieldXml;
		entity.fieldTypedEnum = input.fieldTypedEnum;

		return entity;
	}
}
