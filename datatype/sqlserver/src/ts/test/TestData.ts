import * as crypto from 'crypto';

import { SortOrder, SqlServerDataTypes, SqlServerDataTypesInput } from '../model/GraphQLModel.js';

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

export function copySqlServerDataTypesInput(sqlServerDataTypes: SqlServerDataTypes): SqlServerDataTypesInput {
	const sqlServerDataTypesInput: SqlServerDataTypesInput = {
		id: sqlServerDataTypes.id,
		fieldBigint: sqlServerDataTypes.fieldBigint,
		fieldBinary: sqlServerDataTypes.fieldBinary,
		fieldBit: sqlServerDataTypes.fieldBit,
		fieldChar: sqlServerDataTypes.fieldChar,
		fieldDate: sqlServerDataTypes.fieldDate,
		fieldDatetime: sqlServerDataTypes.fieldDatetime,
		fieldDatetime2: sqlServerDataTypes.fieldDatetime2,
		fieldDatetimeoffset: sqlServerDataTypes.fieldDatetimeoffset,
		fieldDec: sqlServerDataTypes.fieldDec,
		fieldDecimal: sqlServerDataTypes.fieldDecimal,
		fieldGeography: sqlServerDataTypes.fieldGeography,
		fieldGeometry: sqlServerDataTypes.fieldGeometry,
		fieldHierarchyid: sqlServerDataTypes.fieldHierarchyid,
		fieldImage: sqlServerDataTypes.fieldImage,
		fieldInt: sqlServerDataTypes.fieldInt,
		fieldMoney: sqlServerDataTypes.fieldMoney,
		fieldNchar: sqlServerDataTypes.fieldNchar,
		fieldNumeric: sqlServerDataTypes.fieldNumeric,
		fieldNtext: sqlServerDataTypes.fieldNtext,
		fieldNvarchar: sqlServerDataTypes.fieldNvarchar,
		fieldRowversion: sqlServerDataTypes.fieldRowversion,
		fieldSmalldatetime: sqlServerDataTypes.fieldSmalldatetime,
		fieldSmallint: sqlServerDataTypes.fieldSmallint,
		fieldSmallmoney: sqlServerDataTypes.fieldSmallmoney,
		fieldSqlVariant: sqlServerDataTypes.fieldSqlVariant,
		fieldText: sqlServerDataTypes.fieldText,
		fieldTime: sqlServerDataTypes.fieldTime,
		fieldTinyint: sqlServerDataTypes.fieldTinyint,
		fieldUniqueidentifier: sqlServerDataTypes.fieldUniqueidentifier,
		fieldVarbinary: sqlServerDataTypes.fieldVarbinary,
		fieldVarchar: sqlServerDataTypes.fieldVarchar,
		fieldXml: sqlServerDataTypes.fieldXml,
		fieldFloat: sqlServerDataTypes.fieldFloat,
		fieldReal: sqlServerDataTypes.fieldReal
	};

	return sqlServerDataTypesInput;
}

export function createSqlServerDataTypesInput(): SqlServerDataTypesInput {
	return {
		id: undefined,
		fieldBigint: BigInt(randomInteger()),
		fieldBinary: "Binary",
		fieldBit: randomBoolean(),
		fieldChar: randomFixedString(100),
		fieldDate: new Date(new Date().setMilliseconds(0)),
		fieldDatetime: new Date(new Date().setMilliseconds(0)),
		fieldDatetime2: new Date(new Date().setMilliseconds(0)),
		fieldDatetimeoffset: new Date(new Date().setMilliseconds(0)),
		fieldDec: randomFixed(5, 2),
		fieldDecimal: randomFixed(5, 2),
		fieldGeography: { "type": "Point", "coordinates": [100.0, 5.0] },
		fieldGeometry: { "type": "GeometryCollection", "geometries": [{ "type": "Point", "coordinates": [100.0, 0.0] }] },
		fieldHierarchyid: "/1/2/",
		fieldImage: "Image",
		fieldInt: randomInteger(),
		fieldMoney: randomFixed(5, 2),
		fieldNchar: randomFixedString(100),
		fieldNumeric: randomFixed(6, 3),
		fieldNtext: randomString(),
		fieldNvarchar: randomFixedString(255),
		fieldRowversion: "",
		fieldSmalldatetime: new Date(new Date().setMilliseconds(0)),
		fieldSmallint: randomInteger(),
		fieldSmallmoney: randomFixed(5, 2),
		fieldSqlVariant: "Binary",
		fieldText: randomString(),
		fieldTime: "14:00:00",
		fieldTinyint: randomTiny(),
		fieldUniqueidentifier: "fda461dc-f5ef-4ad9-a080-1627bbc45c00",
		fieldVarbinary: "Binary",
		fieldVarchar: randomFixedString(255),
		fieldXml: '<book id="1"><name>Pride and Prejudice</name></book>',
		fieldFloat: randomFixed(53, 2),
		fieldReal: randomFixed(53, 2)
	};
}

