import { SqLite3DataTypes, SqLite3DataTypesInput } from '../../model/GraphQLModel.js';

import SqLite3DataTypesEntity from '../entities/SqLite3DataTypesEntity.js';

export default class SqLite3DataTypesMapping {
	public static fromEntity(entity: SqLite3DataTypesEntity): SqLite3DataTypes {
		return {
			id: entity.id,
			fieldBigint: entity.fieldBigint,
			fieldBlob: entity.fieldBlob,
			fieldBoolean: entity.fieldBoolean,
			fieldCharacter: entity.fieldCharacter,
			fieldClob: entity.fieldClob,
			fieldDate: entity.fieldDate,
			fieldDatetime: entity.fieldDatetime,
			fieldDecimal: entity.fieldDecimal,
			fieldDouble: entity.fieldDouble,
			fieldDoubleprecision: entity.fieldDoubleprecision,
			fieldFloat: entity.fieldFloat,
			fieldInt: entity.fieldInt,
			fieldInt2: entity.fieldInt2,
			fieldInt8: entity.fieldInt8,
			fieldInteger: entity.fieldInteger,
			fieldMediumint: entity.fieldMediumint,
			fieldNativecharacter: entity.fieldNativecharacter,
			fieldNchar: entity.fieldNchar,
			fieldNumeric: entity.fieldNumeric,
			fieldNvarchar: entity.fieldNvarchar,
			fieldReal: entity.fieldReal,
			fieldSmallint: entity.fieldSmallint,
			fieldText: entity.fieldText,
			fieldTinyint: entity.fieldTinyint,
			fieldUnsignedbigint: entity.fieldUnsignedbigint,
			fieldVarchar: entity.fieldVarchar,
			fieldVaryingcharacter: entity.fieldVaryingcharacter
		};
	}

	public static toEntity(input: SqLite3DataTypesInput): SqLite3DataTypesEntity {
		const entity: SqLite3DataTypesEntity = new SqLite3DataTypesEntity();

		entity.id = input.id!;
		entity.fieldBigint = input.fieldBigint;
		entity.fieldBlob = input.fieldBlob;
		entity.fieldBoolean = input.fieldBoolean;
		entity.fieldCharacter = input.fieldCharacter;
		entity.fieldClob = input.fieldClob;
		entity.fieldDate = input.fieldDate;
		entity.fieldDatetime = input.fieldDatetime;
		entity.fieldDecimal = input.fieldDecimal;
		entity.fieldDouble = input.fieldDouble;
		entity.fieldDoubleprecision = input.fieldDoubleprecision;
		entity.fieldFloat = input.fieldFloat;
		entity.fieldInt = input.fieldInt;
		entity.fieldInt2 = input.fieldInt2;
		entity.fieldInt8 = input.fieldInt8;
		entity.fieldInteger = input.fieldInteger;
		entity.fieldMediumint = input.fieldMediumint;
		entity.fieldNativecharacter = input.fieldNativecharacter;
		entity.fieldNchar = input.fieldNchar;
		entity.fieldNumeric = input.fieldNumeric;
		entity.fieldNvarchar = input.fieldNvarchar;
		entity.fieldReal = input.fieldReal;
		entity.fieldSmallint = input.fieldSmallint;
		entity.fieldText = input.fieldText;
		entity.fieldTinyint = input.fieldTinyint;
		entity.fieldUnsignedbigint = input.fieldUnsignedbigint;
		entity.fieldVarchar = input.fieldVarchar;
		entity.fieldVaryingcharacter = input.fieldVaryingcharacter;

		return entity;
	}

	public static updateEntity(input: SqLite3DataTypesInput, entity: SqLite3DataTypesEntity): SqLite3DataTypesEntity {
		entity.id = input.id!;
		entity.fieldBigint = input.fieldBigint;
		entity.fieldBlob = input.fieldBlob;
		entity.fieldBoolean = input.fieldBoolean;
		entity.fieldCharacter = input.fieldCharacter;
		entity.fieldClob = input.fieldClob;
		entity.fieldDate = input.fieldDate;
		entity.fieldDatetime = input.fieldDatetime;
		entity.fieldDecimal = input.fieldDecimal;
		entity.fieldDouble = input.fieldDouble;
		entity.fieldDoubleprecision = input.fieldDoubleprecision;
		entity.fieldFloat = input.fieldFloat;
		entity.fieldInt = input.fieldInt;
		entity.fieldInt2 = input.fieldInt2;
		entity.fieldInt8 = input.fieldInt8;
		entity.fieldInteger = input.fieldInteger;
		entity.fieldMediumint = input.fieldMediumint;
		entity.fieldNativecharacter = input.fieldNativecharacter;
		entity.fieldNchar = input.fieldNchar;
		entity.fieldNumeric = input.fieldNumeric;
		entity.fieldNvarchar = input.fieldNvarchar;
		entity.fieldReal = input.fieldReal;
		entity.fieldSmallint = input.fieldSmallint;
		entity.fieldText = input.fieldText;
		entity.fieldTinyint = input.fieldTinyint;
		entity.fieldUnsignedbigint = input.fieldUnsignedbigint;
		entity.fieldVarchar = input.fieldVarchar;
		entity.fieldVaryingcharacter = input.fieldVaryingcharacter;

		return entity;
	}
}
