import { MariaDbDataTypes, MariaDbDataTypesInput } from '../../model/GraphQLModel.js';

import MariaDbDataTypesEntity from '../entities/MariaDbDataTypesEntity.js';

export default class MariaDbDataTypesMapping {
	public static fromEntity(entity: MariaDbDataTypesEntity): MariaDbDataTypes {
		return {
			id: entity.id,
			fieldBigint: entity.fieldBigint,
			fieldBinary: entity.fieldBinary,
			fieldBit: entity.fieldBit,
			fieldBlob: entity.fieldBlob,
			fieldBool: entity.fieldBool,
			fieldBoolean: entity.fieldBoolean,
			fieldChar: entity.fieldChar,
			fieldDate: entity.fieldDate,
			fieldDatetime: entity.fieldDatetime,
			fieldDec: entity.fieldDec,
			fieldDecimal: entity.fieldDecimal,
			fieldDouble: entity.fieldDouble,
			fieldDoubleprecision: entity.fieldDoubleprecision,
			fieldEnum: entity.fieldEnum,
			fieldFixed: entity.fieldFixed,
			fieldFloat: entity.fieldFloat,
			fieldGeomcollection: entity.fieldGeomcollection,
			fieldGeometry: entity.fieldGeometry,
			fieldGeometrycollection: entity.fieldGeometrycollection,
			fieldInet4: entity.fieldInet4,
			fieldInet6: entity.fieldInet6,
			fieldInt: entity.fieldInt,
			fieldInteger: entity.fieldInteger,
			fieldJson: entity.fieldJson,
			fieldLinestring: entity.fieldLinestring,
			fieldLongblob: entity.fieldLongblob,
			fieldLongtext: entity.fieldLongtext,
			fieldMediumblob: entity.fieldMediumblob,
			fieldMediumint: entity.fieldMediumint,
			fieldMediumtext: entity.fieldMediumtext,
			fieldMultilinestring: entity.fieldMultilinestring,
			fieldMultipoint: entity.fieldMultipoint,
			fieldMultipolygon: entity.fieldMultipolygon,
			fieldNationalchar: entity.fieldNationalchar,
			fieldNationalvarchar: entity.fieldNationalvarchar,
			fieldNchar: entity.fieldNchar,
			fieldNumeric: entity.fieldNumeric,
			fieldNvarchar: entity.fieldNvarchar,
			fieldPoint: entity.fieldPoint,
			fieldPolygon: entity.fieldPolygon,
			fieldReal: entity.fieldReal,
			fieldSet: entity.fieldSet,
			fieldSmallint: entity.fieldSmallint,
			fieldText: entity.fieldText,
			fieldTime: entity.fieldTime,
			fieldTimestamp: entity.fieldTimestamp,
			fieldTinyblob: entity.fieldTinyblob,
			fieldTinyint: entity.fieldTinyint,
			fieldTinytext: entity.fieldTinytext,
			fieldVarbinary: entity.fieldVarbinary,
			fieldVarchar: entity.fieldVarchar,
			fieldYear: entity.fieldYear,
			fieldUuid: entity.fieldUuid
		};
	}

	public static toEntity(input: MariaDbDataTypesInput): MariaDbDataTypesEntity {
		const entity: MariaDbDataTypesEntity = new MariaDbDataTypesEntity();

		entity.id = input.id!;
		entity.fieldBigint = input.fieldBigint;
		entity.fieldBinary = input.fieldBinary;
		entity.fieldBit = input.fieldBit;
		entity.fieldBlob = input.fieldBlob;
		entity.fieldBool = input.fieldBool;
		entity.fieldBoolean = input.fieldBoolean;
		entity.fieldChar = input.fieldChar;
		entity.fieldDate = input.fieldDate;
		entity.fieldDatetime = input.fieldDatetime;
		entity.fieldDec = input.fieldDec;
		entity.fieldDecimal = input.fieldDecimal;
		entity.fieldDouble = input.fieldDouble;
		entity.fieldDoubleprecision = input.fieldDoubleprecision;
		entity.fieldEnum = input.fieldEnum;
		entity.fieldFixed = input.fieldFixed;
		entity.fieldFloat = input.fieldFloat;
		entity.fieldGeomcollection = input.fieldGeomcollection;
		entity.fieldGeometry = input.fieldGeometry;
		entity.fieldGeometrycollection = input.fieldGeometrycollection;
		entity.fieldInet4 = input.fieldInet4;
		entity.fieldInet6 = input.fieldInet6;
		entity.fieldInt = input.fieldInt;
		entity.fieldInteger = input.fieldInteger;
		entity.fieldJson = input.fieldJson;
		entity.fieldLinestring = input.fieldLinestring;
		entity.fieldLongblob = input.fieldLongblob;
		entity.fieldLongtext = input.fieldLongtext;
		entity.fieldMediumblob = input.fieldMediumblob;
		entity.fieldMediumint = input.fieldMediumint;
		entity.fieldMediumtext = input.fieldMediumtext;
		entity.fieldMultilinestring = input.fieldMultilinestring;
		entity.fieldMultipoint = input.fieldMultipoint;
		entity.fieldMultipolygon = input.fieldMultipolygon;
		entity.fieldNationalchar = input.fieldNationalchar;
		entity.fieldNationalvarchar = input.fieldNationalvarchar;
		entity.fieldNchar = input.fieldNchar;
		entity.fieldNumeric = input.fieldNumeric;
		entity.fieldNvarchar = input.fieldNvarchar;
		entity.fieldPoint = input.fieldPoint;
		entity.fieldPolygon = input.fieldPolygon;
		entity.fieldReal = input.fieldReal;
		entity.fieldSet = [...input.fieldSet];
		entity.fieldSmallint = input.fieldSmallint;
		entity.fieldText = input.fieldText;
		entity.fieldTime = input.fieldTime;
		entity.fieldTimestamp = input.fieldTimestamp;
		entity.fieldTinyblob = input.fieldTinyblob;
		entity.fieldTinyint = input.fieldTinyint;
		entity.fieldTinytext = input.fieldTinytext;
		entity.fieldVarbinary = input.fieldVarbinary;
		entity.fieldVarchar = input.fieldVarchar;
		entity.fieldYear = input.fieldYear;
		entity.fieldUuid = input.fieldUuid;

		return entity;
	}

	public static updateEntity(input: MariaDbDataTypesInput, entity: MariaDbDataTypesEntity): MariaDbDataTypesEntity {
		entity.id = input.id!;
		entity.fieldBigint = input.fieldBigint;
		entity.fieldBinary = input.fieldBinary;
		entity.fieldBit = input.fieldBit;
		entity.fieldBlob = input.fieldBlob;
		entity.fieldBool = input.fieldBool;
		entity.fieldBoolean = input.fieldBoolean;
		entity.fieldChar = input.fieldChar;
		entity.fieldDate = input.fieldDate;
		entity.fieldDatetime = input.fieldDatetime;
		entity.fieldDec = input.fieldDec;
		entity.fieldDecimal = input.fieldDecimal;
		entity.fieldDouble = input.fieldDouble;
		entity.fieldDoubleprecision = input.fieldDoubleprecision;
		entity.fieldEnum = input.fieldEnum;
		entity.fieldFixed = input.fieldFixed;
		entity.fieldFloat = input.fieldFloat;
		entity.fieldGeomcollection = input.fieldGeomcollection;
		entity.fieldGeometry = input.fieldGeometry;
		entity.fieldGeometrycollection = input.fieldGeometrycollection;
		entity.fieldInet4 = input.fieldInet4;
		entity.fieldInet6 = input.fieldInet6;
		entity.fieldInt = input.fieldInt;
		entity.fieldInteger = input.fieldInteger;
		entity.fieldJson = input.fieldJson;
		entity.fieldLinestring = input.fieldLinestring;
		entity.fieldLongblob = input.fieldLongblob;
		entity.fieldLongtext = input.fieldLongtext;
		entity.fieldMediumblob = input.fieldMediumblob;
		entity.fieldMediumint = input.fieldMediumint;
		entity.fieldMediumtext = input.fieldMediumtext;
		entity.fieldMultilinestring = input.fieldMultilinestring;
		entity.fieldMultipoint = input.fieldMultipoint;
		entity.fieldMultipolygon = input.fieldMultipolygon;
		entity.fieldNationalchar = input.fieldNationalchar;
		entity.fieldNationalvarchar = input.fieldNationalvarchar;
		entity.fieldNchar = input.fieldNchar;
		entity.fieldNumeric = input.fieldNumeric;
		entity.fieldNvarchar = input.fieldNvarchar;
		entity.fieldPoint = input.fieldPoint;
		entity.fieldPolygon = input.fieldPolygon;
		entity.fieldReal = input.fieldReal;
		entity.fieldSet = [...input.fieldSet];
		entity.fieldSmallint = input.fieldSmallint;
		entity.fieldText = input.fieldText;
		entity.fieldTime = input.fieldTime;
		entity.fieldTimestamp = input.fieldTimestamp;
		entity.fieldTinyblob = input.fieldTinyblob;
		entity.fieldTinyint = input.fieldTinyint;
		entity.fieldTinytext = input.fieldTinytext;
		entity.fieldVarbinary = input.fieldVarbinary;
		entity.fieldVarchar = input.fieldVarchar;
		entity.fieldYear = input.fieldYear;
		entity.fieldUuid = input.fieldUuid;

		return entity;
	}
}
