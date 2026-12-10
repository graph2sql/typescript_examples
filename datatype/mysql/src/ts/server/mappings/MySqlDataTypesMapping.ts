import { MySqlDataTypes, MySqlDataTypesInput } from '../../model/GraphQLModel.js';

import MySqlDataTypesEntity from '../entities/MySqlDataTypesEntity.js';

export default class MySqlDataTypesMapping {
	public static fromEntity(entity: MySqlDataTypesEntity): MySqlDataTypes {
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
			fieldGeometry: entity.fieldGeometry,
			fieldGeomcollection: entity.fieldGeomcollection,
			fieldGeometrycollection: entity.fieldGeometrycollection,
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
			fieldSmallint: entity.fieldSmallint,
			fieldSet: entity.fieldSet,
			fieldText: entity.fieldText,
			fieldTime: entity.fieldTime,
			fieldTimestamp: entity.fieldTimestamp,
			fieldTinyblob: entity.fieldTinyblob,
			fieldTinyint: entity.fieldTinyint,
			fieldTinytext: entity.fieldTinytext,
			fieldVarbinary: entity.fieldVarbinary,
			fieldVarchar: entity.fieldVarchar,
			fieldYear: entity.fieldYear
		};
	}

	public static toEntity(input: MySqlDataTypesInput): MySqlDataTypesEntity {
		const entity: MySqlDataTypesEntity = new MySqlDataTypesEntity();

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
		entity.fieldGeometry = input.fieldGeometry;
		entity.fieldGeomcollection = input.fieldGeomcollection;
		entity.fieldGeometrycollection = input.fieldGeometrycollection;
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
		entity.fieldSmallint = input.fieldSmallint;
		entity.fieldSet = [...input.fieldSet];
		entity.fieldText = input.fieldText;
		entity.fieldTime = input.fieldTime;
		entity.fieldTimestamp = input.fieldTimestamp;
		entity.fieldTinyblob = input.fieldTinyblob;
		entity.fieldTinyint = input.fieldTinyint;
		entity.fieldTinytext = input.fieldTinytext;
		entity.fieldVarbinary = input.fieldVarbinary;
		entity.fieldVarchar = input.fieldVarchar;
		entity.fieldYear = input.fieldYear;

		return entity;
	}

	public static updateEntity(input: MySqlDataTypesInput, entity: MySqlDataTypesEntity): MySqlDataTypesEntity {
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
		entity.fieldGeometry = input.fieldGeometry;
		entity.fieldGeomcollection = input.fieldGeomcollection;
		entity.fieldGeometrycollection = input.fieldGeometrycollection;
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
		entity.fieldSmallint = input.fieldSmallint;
		entity.fieldSet = [...input.fieldSet];
		entity.fieldText = input.fieldText;
		entity.fieldTime = input.fieldTime;
		entity.fieldTimestamp = input.fieldTimestamp;
		entity.fieldTinyblob = input.fieldTinyblob;
		entity.fieldTinyint = input.fieldTinyint;
		entity.fieldTinytext = input.fieldTinytext;
		entity.fieldVarbinary = input.fieldVarbinary;
		entity.fieldVarchar = input.fieldVarchar;
		entity.fieldYear = input.fieldYear;

		return entity;
	}
}
