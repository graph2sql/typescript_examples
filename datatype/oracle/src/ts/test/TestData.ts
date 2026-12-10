import * as crypto from 'crypto';

import { OracleDataTypes, OracleDataTypesInput, SortOrder } from '../model/GraphQLModel.js';

export function randomBoolean(): boolean {
	return Math.random() >= 0.5;
}

function randomDate(): Date {
	const now = Date.now();
	const oneDayMS = 24 * 60 * 60 * 1000;
	const randomTime = Math.floor(randomNumber(now - (oneDayMS * 365), now));

	return new Date(randomTime);
}

export function randomDecimal(precision: number, scale: number): number {
	const max = Math.pow(10, precision - scale) - 1;

	return Number(randomNumber(1, max).toFixed(scale));
}

export function randomFixed(precision: number, scale: number): number {
	const safePrecision = precision > 15 ? 15 : precision;
	const safeScale = Math.max(0, Math.min(scale, safePrecision - 1));
	const min = 10 ** -safeScale;
	const max = 10 ** (safePrecision - safeScale);

	return Number(randomNumber(min, max).toFixed(safeScale));
}

export function randomFloat(): number {
	return randomNumber(1, 10000);
}

export function randomInteger(): number {
	return Math.floor(randomNumber(1, 1000));
}

export function randomTiny(): number {
	return Math.floor(randomNumber(1, 127));
}

function randomNumber(min: number, max: number): number {
	return Math.random() * (max - min) + min;
}

export function randomFixedString(length: number): string {
	const chars: string[] = [...new Array(26)].map((x, index) => String.fromCharCode(97 + index));
	let result = "";

	[...Array(length)].forEach(x => {
		result += chars[(Math.floor(Math.random() * chars.length))];
	})
	return result;
}

export function randomString(): string {
	return randomFixedString(10);
}

function randomUUID(): string {
	return crypto.randomUUID();
}

export function copyOracleDataTypesInput(oracleDataTypes: OracleDataTypes): OracleDataTypesInput {
	const oracleDataTypesInput: OracleDataTypesInput = {
		id: oracleDataTypes.id,
		fieldBoolean: oracleDataTypes.fieldBoolean,
		fieldBlob: oracleDataTypes.fieldBlob,
		fieldChar: oracleDataTypes.fieldChar,
		fieldClob: oracleDataTypes.fieldClob,
		fieldDate: oracleDataTypes.fieldDate,
		fieldDec: oracleDataTypes.fieldDec,
		fieldDecimal: oracleDataTypes.fieldDecimal,
		fieldDoublePrecision: oracleDataTypes.fieldDoublePrecision,
		fieldFloat: oracleDataTypes.fieldFloat,
		fieldInt: oracleDataTypes.fieldInt,
		fieldInteger: oracleDataTypes.fieldInteger,
		fieldLongRaw: oracleDataTypes.fieldLongRaw,
		fieldNChar: oracleDataTypes.fieldNChar,
		fieldNClob: oracleDataTypes.fieldNClob,
		fieldNumber: oracleDataTypes.fieldNumber,
		fieldNumeric: oracleDataTypes.fieldNumeric,
		fieldNVarChar2: oracleDataTypes.fieldNVarChar2,
		fieldRaw: oracleDataTypes.fieldRaw,
		fieldReal: oracleDataTypes.fieldReal,
		fieldSmallInt: oracleDataTypes.fieldSmallInt,
		fieldTimestamp: oracleDataTypes.fieldTimestamp,
		fieldTimestampWithLocalTimeZone: oracleDataTypes.fieldTimestampWithLocalTimeZone,
		fieldTimestampWithTimeZone: oracleDataTypes.fieldTimestampWithTimeZone,
		fieldVarChar2: oracleDataTypes.fieldVarChar2
	};

	return oracleDataTypesInput;
}

export function createOracleDataTypesInput(): OracleDataTypesInput {
	return {
		id: undefined,
		fieldBoolean: randomBoolean(),
		fieldBlob: "Blob",
		fieldChar: randomFixedString(100),
		fieldClob: randomString(),
		fieldDate: new Date(new Date().setMilliseconds(0)),
		fieldDec: randomFixed(5, 2),
		fieldDecimal: randomFixed(5, 2),
		fieldDoublePrecision: randomFixed(126, 2),
		fieldFloat: randomFixed(126, 2),
		fieldInt: randomInteger(),
		fieldInteger: randomInteger(),
		fieldLongRaw: "Binary",
		fieldNChar: randomFixedString(100),
		fieldNClob: randomString(),
		fieldNumber: randomInteger(),
		fieldNumeric: randomFixed(6, 3),
		fieldNVarChar2: randomFixedString(255),
		fieldRaw: "Binary",
		fieldReal: randomFixed(126, 2),
		fieldSmallInt: randomInteger(),
		fieldTimestamp: new Date(new Date().setMilliseconds(0)),
		fieldTimestampWithLocalTimeZone: new Date(new Date().setMilliseconds(0)),
		fieldTimestampWithTimeZone: new Date(new Date().setMilliseconds(0)),
		fieldVarChar2: randomFixedString(255)
	};
}

