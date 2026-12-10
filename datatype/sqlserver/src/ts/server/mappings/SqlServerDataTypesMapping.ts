import { SqlServerDataTypes, SqlServerDataTypesInput } from '../../model/GraphQLModel.js';

import SqlServerDataTypesEntity from '../entities/SqlServerDataTypesEntity.js';

export default class SqlServerDataTypesMapping {
	public static fromEntity(entity: SqlServerDataTypesEntity): SqlServerDataTypes {
		return {
			id: entity.id,
			fieldBigint: entity.fieldBigint,
			fieldBinary: entity.fieldBinary,
			fieldBit: entity.fieldBit,
			fieldChar: entity.fieldChar,
			fieldDate: entity.fieldDate,
			fieldDatetime: entity.fieldDatetime,
			fieldDatetime2: entity.fieldDatetime2,
			fieldDatetimeoffset: entity.fieldDatetimeoffset,
			fieldDec: entity.fieldDec,
			fieldDecimal: entity.fieldDecimal,
			fieldGeography: entity.fieldGeography,
			fieldGeometry: entity.fieldGeometry,
			fieldHierarchyid: entity.fieldHierarchyid,
			fieldImage: entity.fieldImage,
			fieldInt: entity.fieldInt,
			fieldMoney: entity.fieldMoney,
			fieldNchar: entity.fieldNchar,
			fieldNumeric: entity.fieldNumeric,
			fieldNtext: entity.fieldNtext,
			fieldNvarchar: entity.fieldNvarchar,
			fieldRowversion: entity.fieldRowversion,
			fieldSmalldatetime: entity.fieldSmalldatetime,
			fieldSmallint: entity.fieldSmallint,
			fieldSmallmoney: entity.fieldSmallmoney,
			fieldSqlVariant: entity.fieldSqlVariant,
			fieldText: entity.fieldText,
			fieldTime: entity.fieldTime,
			fieldTinyint: entity.fieldTinyint,
			fieldUniqueidentifier: entity.fieldUniqueidentifier,
			fieldVarbinary: entity.fieldVarbinary,
			fieldVarchar: entity.fieldVarchar,
			fieldXml: entity.fieldXml,
			fieldFloat: entity.fieldFloat,
			fieldReal: entity.fieldReal
		};
	}

	public static toEntity(input: SqlServerDataTypesInput): SqlServerDataTypesEntity {
		const entity: SqlServerDataTypesEntity = new SqlServerDataTypesEntity();

		entity.id = input.id!;
		entity.fieldBigint = input.fieldBigint;
		entity.fieldBinary = input.fieldBinary;
		entity.fieldBit = input.fieldBit;
		entity.fieldChar = input.fieldChar;
		entity.fieldDate = input.fieldDate;
		entity.fieldDatetime = input.fieldDatetime;
		entity.fieldDatetime2 = input.fieldDatetime2;
		entity.fieldDatetimeoffset = input.fieldDatetimeoffset;
		entity.fieldDec = input.fieldDec;
		entity.fieldDecimal = input.fieldDecimal;
		entity.fieldGeography = input.fieldGeography;
		entity.fieldGeometry = input.fieldGeometry;
		entity.fieldHierarchyid = input.fieldHierarchyid;
		entity.fieldImage = input.fieldImage;
		entity.fieldInt = input.fieldInt;
		entity.fieldMoney = input.fieldMoney;
		entity.fieldNchar = input.fieldNchar;
		entity.fieldNumeric = input.fieldNumeric;
		entity.fieldNtext = input.fieldNtext;
		entity.fieldNvarchar = input.fieldNvarchar;
		entity.fieldRowversion = input.fieldRowversion;
		entity.fieldSmalldatetime = input.fieldSmalldatetime;
		entity.fieldSmallint = input.fieldSmallint;
		entity.fieldSmallmoney = input.fieldSmallmoney;
		entity.fieldSqlVariant = input.fieldSqlVariant;
		entity.fieldText = input.fieldText;
		entity.fieldTime = input.fieldTime;
		entity.fieldTinyint = input.fieldTinyint;
		entity.fieldUniqueidentifier = input.fieldUniqueidentifier;
		entity.fieldVarbinary = input.fieldVarbinary;
		entity.fieldVarchar = input.fieldVarchar;
		entity.fieldXml = input.fieldXml;
		entity.fieldFloat = input.fieldFloat;
		entity.fieldReal = input.fieldReal;

		return entity;
	}

	public static updateEntity(input: SqlServerDataTypesInput, entity: SqlServerDataTypesEntity): SqlServerDataTypesEntity {
		entity.id = input.id!;
		entity.fieldBigint = input.fieldBigint;
		entity.fieldBinary = input.fieldBinary;
		entity.fieldBit = input.fieldBit;
		entity.fieldChar = input.fieldChar;
		entity.fieldDate = input.fieldDate;
		entity.fieldDatetime = input.fieldDatetime;
		entity.fieldDatetime2 = input.fieldDatetime2;
		entity.fieldDatetimeoffset = input.fieldDatetimeoffset;
		entity.fieldDec = input.fieldDec;
		entity.fieldDecimal = input.fieldDecimal;
		entity.fieldGeography = input.fieldGeography;
		entity.fieldGeometry = input.fieldGeometry;
		entity.fieldHierarchyid = input.fieldHierarchyid;
		entity.fieldImage = input.fieldImage;
		entity.fieldInt = input.fieldInt;
		entity.fieldMoney = input.fieldMoney;
		entity.fieldNchar = input.fieldNchar;
		entity.fieldNumeric = input.fieldNumeric;
		entity.fieldNtext = input.fieldNtext;
		entity.fieldNvarchar = input.fieldNvarchar;
		entity.fieldRowversion = input.fieldRowversion;
		entity.fieldSmalldatetime = input.fieldSmalldatetime;
		entity.fieldSmallint = input.fieldSmallint;
		entity.fieldSmallmoney = input.fieldSmallmoney;
		entity.fieldSqlVariant = input.fieldSqlVariant;
		entity.fieldText = input.fieldText;
		entity.fieldTime = input.fieldTime;
		entity.fieldTinyint = input.fieldTinyint;
		entity.fieldUniqueidentifier = input.fieldUniqueidentifier;
		entity.fieldVarbinary = input.fieldVarbinary;
		entity.fieldVarchar = input.fieldVarchar;
		entity.fieldXml = input.fieldXml;
		entity.fieldFloat = input.fieldFloat;
		entity.fieldReal = input.fieldReal;

		return entity;
	}
}
