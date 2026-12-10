import * as crypto from 'crypto';

import { SortOrder, SqLite3DataTypes, SqLite3DataTypesInput } from '../model/GraphQLModel.js';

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

export function copySqLite3DataTypesInput(sqLite3DataTypes: SqLite3DataTypes): SqLite3DataTypesInput {
	const sqLite3DataTypesInput: SqLite3DataTypesInput = {
		id: sqLite3DataTypes.id,
		fieldBigint: sqLite3DataTypes.fieldBigint,
		fieldBlob: sqLite3DataTypes.fieldBlob,
		fieldBoolean: sqLite3DataTypes.fieldBoolean,
		fieldCharacter: sqLite3DataTypes.fieldCharacter,
		fieldClob: sqLite3DataTypes.fieldClob,
		fieldDate: sqLite3DataTypes.fieldDate,
		fieldDatetime: sqLite3DataTypes.fieldDatetime,
		fieldDecimal: sqLite3DataTypes.fieldDecimal,
		fieldDouble: sqLite3DataTypes.fieldDouble,
		fieldDoubleprecision: sqLite3DataTypes.fieldDoubleprecision,
		fieldFloat: sqLite3DataTypes.fieldFloat,
		fieldInt: sqLite3DataTypes.fieldInt,
		fieldInt2: sqLite3DataTypes.fieldInt2,
		fieldInt8: sqLite3DataTypes.fieldInt8,
		fieldInteger: sqLite3DataTypes.fieldInteger,
		fieldMediumint: sqLite3DataTypes.fieldMediumint,
		fieldNativecharacter: sqLite3DataTypes.fieldNativecharacter,
		fieldNchar: sqLite3DataTypes.fieldNchar,
		fieldNumeric: sqLite3DataTypes.fieldNumeric,
		fieldNvarchar: sqLite3DataTypes.fieldNvarchar,
		fieldReal: sqLite3DataTypes.fieldReal,
		fieldSmallint: sqLite3DataTypes.fieldSmallint,
		fieldText: sqLite3DataTypes.fieldText,
		fieldTinyint: sqLite3DataTypes.fieldTinyint,
		fieldUnsignedbigint: sqLite3DataTypes.fieldUnsignedbigint,
		fieldVarchar: sqLite3DataTypes.fieldVarchar,
		fieldVaryingcharacter: sqLite3DataTypes.fieldVaryingcharacter
	};

	return sqLite3DataTypesInput;
}

export function createSqLite3DataTypesInput(): SqLite3DataTypesInput {
	return {
		id: undefined,
		fieldBigint: BigInt(randomInteger()),
		fieldBlob: "Blob",
		fieldBoolean: randomBoolean(),
		fieldCharacter: randomFixedString(100),
		fieldClob: randomString(),
		fieldDate: new Date(new Date().setMilliseconds(0)),
		fieldDatetime: new Date(new Date().setMilliseconds(0)),
		fieldDecimal: randomFixed(5, 2),
		fieldDouble: randomFixed(6, 3),
		fieldDoubleprecision: randomFixed(6, 3),
		fieldFloat: randomFixed(6, 3),
		fieldInt: randomInteger(),
		fieldInt2: randomInteger(),
		fieldInt8: BigInt(randomInteger()),
		fieldInteger: randomInteger(),
		fieldMediumint: randomInteger(),
		fieldNativecharacter: randomFixedString(100),
		fieldNchar: randomFixedString(100),
		fieldNumeric: randomFixed(6, 3),
		fieldNvarchar: randomFixedString(255),
		fieldReal: randomFixed(6, 3),
		fieldSmallint: randomInteger(),
		fieldText: randomString(),
		fieldTinyint: randomTiny(),
		fieldUnsignedbigint: BigInt(randomInteger()),
		fieldVarchar: randomFixedString(255),
		fieldVaryingcharacter: randomFixedString(255)
	};
}

