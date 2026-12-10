import { OracleDataTypes, OracleDataTypesInput } from '../../model/GraphQLModel.js';

import OracleDataTypesEntity from '../entities/OracleDataTypesEntity.js';

export default class OracleDataTypesMapping {
	public static fromEntity(entity: OracleDataTypesEntity): OracleDataTypes {
		return {
			id: entity.id,
			fieldBoolean: entity.fieldBoolean,
			fieldBlob: entity.fieldBlob,
			fieldChar: entity.fieldChar,
			fieldClob: entity.fieldClob,
			fieldDate: entity.fieldDate,
			fieldDec: entity.fieldDec,
			fieldDecimal: entity.fieldDecimal,
			fieldDoublePrecision: entity.fieldDoublePrecision,
			fieldFloat: entity.fieldFloat,
			fieldInt: entity.fieldInt,
			fieldInteger: entity.fieldInteger,
			fieldLongRaw: entity.fieldLongRaw,
			fieldNChar: entity.fieldNChar,
			fieldNClob: entity.fieldNClob,
			fieldNumber: entity.fieldNumber,
			fieldNumeric: entity.fieldNumeric,
			fieldNVarChar2: entity.fieldNVarChar2,
			fieldRaw: entity.fieldRaw,
			fieldReal: entity.fieldReal,
			fieldSmallInt: entity.fieldSmallInt,
			fieldTimestamp: entity.fieldTimestamp,
			fieldTimestampWithLocalTimeZone: entity.fieldTimestampWithLocalTimeZone,
			fieldTimestampWithTimeZone: entity.fieldTimestampWithTimeZone,
			fieldVarChar2: entity.fieldVarChar2
		};
	}

	public static toEntity(input: OracleDataTypesInput): OracleDataTypesEntity {
		const entity: OracleDataTypesEntity = new OracleDataTypesEntity();

		entity.id = input.id!;
		entity.fieldBoolean = input.fieldBoolean;
		entity.fieldBlob = input.fieldBlob;
		entity.fieldChar = input.fieldChar;
		entity.fieldClob = input.fieldClob;
		entity.fieldDate = input.fieldDate;
		entity.fieldDec = input.fieldDec;
		entity.fieldDecimal = input.fieldDecimal;
		entity.fieldDoublePrecision = input.fieldDoublePrecision;
		entity.fieldFloat = input.fieldFloat;
		entity.fieldInt = input.fieldInt;
		entity.fieldInteger = input.fieldInteger;
		entity.fieldLongRaw = input.fieldLongRaw;
		entity.fieldNChar = input.fieldNChar;
		entity.fieldNClob = input.fieldNClob;
		entity.fieldNumber = input.fieldNumber;
		entity.fieldNumeric = input.fieldNumeric;
		entity.fieldNVarChar2 = input.fieldNVarChar2;
		entity.fieldRaw = input.fieldRaw;
		entity.fieldReal = input.fieldReal;
		entity.fieldSmallInt = input.fieldSmallInt;
		entity.fieldTimestamp = input.fieldTimestamp;
		entity.fieldTimestampWithLocalTimeZone = input.fieldTimestampWithLocalTimeZone;
		entity.fieldTimestampWithTimeZone = input.fieldTimestampWithTimeZone;
		entity.fieldVarChar2 = input.fieldVarChar2;

		return entity;
	}

	public static updateEntity(input: OracleDataTypesInput, entity: OracleDataTypesEntity): OracleDataTypesEntity {
		entity.id = input.id!;
		entity.fieldBoolean = input.fieldBoolean;
		entity.fieldBlob = input.fieldBlob;
		entity.fieldChar = input.fieldChar;
		entity.fieldClob = input.fieldClob;
		entity.fieldDate = input.fieldDate;
		entity.fieldDec = input.fieldDec;
		entity.fieldDecimal = input.fieldDecimal;
		entity.fieldDoublePrecision = input.fieldDoublePrecision;
		entity.fieldFloat = input.fieldFloat;
		entity.fieldInt = input.fieldInt;
		entity.fieldInteger = input.fieldInteger;
		entity.fieldLongRaw = input.fieldLongRaw;
		entity.fieldNChar = input.fieldNChar;
		entity.fieldNClob = input.fieldNClob;
		entity.fieldNumber = input.fieldNumber;
		entity.fieldNumeric = input.fieldNumeric;
		entity.fieldNVarChar2 = input.fieldNVarChar2;
		entity.fieldRaw = input.fieldRaw;
		entity.fieldReal = input.fieldReal;
		entity.fieldSmallInt = input.fieldSmallInt;
		entity.fieldTimestamp = input.fieldTimestamp;
		entity.fieldTimestampWithLocalTimeZone = input.fieldTimestampWithLocalTimeZone;
		entity.fieldTimestampWithTimeZone = input.fieldTimestampWithTimeZone;
		entity.fieldVarChar2 = input.fieldVarChar2;

		return entity;
	}
}
