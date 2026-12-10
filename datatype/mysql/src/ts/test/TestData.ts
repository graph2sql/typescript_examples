import * as crypto from 'crypto';

import { MySqlDataTypes, MySqlDataTypesInput, SortOrder } from '../model/GraphQLModel.js';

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

export function copyMySqlDataTypesInput(mySqlDataTypes: MySqlDataTypes): MySqlDataTypesInput {
	const mySqlDataTypesInput: MySqlDataTypesInput = {
		id: mySqlDataTypes.id,
		fieldBigint: mySqlDataTypes.fieldBigint,
		fieldBinary: mySqlDataTypes.fieldBinary,
		fieldBit: mySqlDataTypes.fieldBit,
		fieldBlob: mySqlDataTypes.fieldBlob,
		fieldBool: mySqlDataTypes.fieldBool,
		fieldBoolean: mySqlDataTypes.fieldBoolean,
		fieldChar: mySqlDataTypes.fieldChar,
		fieldDate: mySqlDataTypes.fieldDate,
		fieldDatetime: mySqlDataTypes.fieldDatetime,
		fieldDec: mySqlDataTypes.fieldDec,
		fieldDecimal: mySqlDataTypes.fieldDecimal,
		fieldDouble: mySqlDataTypes.fieldDouble,
		fieldDoubleprecision: mySqlDataTypes.fieldDoubleprecision,
		fieldEnum: mySqlDataTypes.fieldEnum,
		fieldFixed: mySqlDataTypes.fieldFixed,
		fieldFloat: mySqlDataTypes.fieldFloat,
		fieldGeometry: mySqlDataTypes.fieldGeometry,
		fieldGeomcollection: mySqlDataTypes.fieldGeomcollection,
		fieldGeometrycollection: mySqlDataTypes.fieldGeometrycollection,
		fieldInt: mySqlDataTypes.fieldInt,
		fieldInteger: mySqlDataTypes.fieldInteger,
		fieldJson: mySqlDataTypes.fieldJson,
		fieldLinestring: mySqlDataTypes.fieldLinestring,
		fieldLongblob: mySqlDataTypes.fieldLongblob,
		fieldLongtext: mySqlDataTypes.fieldLongtext,
		fieldMediumblob: mySqlDataTypes.fieldMediumblob,
		fieldMediumint: mySqlDataTypes.fieldMediumint,
		fieldMediumtext: mySqlDataTypes.fieldMediumtext,
		fieldMultilinestring: mySqlDataTypes.fieldMultilinestring,
		fieldMultipoint: mySqlDataTypes.fieldMultipoint,
		fieldMultipolygon: mySqlDataTypes.fieldMultipolygon,
		fieldNationalchar: mySqlDataTypes.fieldNationalchar,
		fieldNationalvarchar: mySqlDataTypes.fieldNationalvarchar,
		fieldNchar: mySqlDataTypes.fieldNchar,
		fieldNumeric: mySqlDataTypes.fieldNumeric,
		fieldNvarchar: mySqlDataTypes.fieldNvarchar,
		fieldPoint: mySqlDataTypes.fieldPoint,
		fieldPolygon: mySqlDataTypes.fieldPolygon,
		fieldReal: mySqlDataTypes.fieldReal,
		fieldSmallint: mySqlDataTypes.fieldSmallint,
		fieldSet: [...mySqlDataTypes.fieldSet],
		fieldText: mySqlDataTypes.fieldText,
		fieldTime: mySqlDataTypes.fieldTime,
		fieldTimestamp: mySqlDataTypes.fieldTimestamp,
		fieldTinyblob: mySqlDataTypes.fieldTinyblob,
		fieldTinyint: mySqlDataTypes.fieldTinyint,
		fieldTinytext: mySqlDataTypes.fieldTinytext,
		fieldVarbinary: mySqlDataTypes.fieldVarbinary,
		fieldVarchar: mySqlDataTypes.fieldVarchar,
		fieldYear: mySqlDataTypes.fieldYear
	};

	return mySqlDataTypesInput;
}

export function createMySqlDataTypesInput(): MySqlDataTypesInput {
	return {
		id: undefined,
		fieldBigint: BigInt(randomInteger()),
		fieldBinary: "Binary",
		fieldBit: "1",
		fieldBlob: "Blob",
		fieldBool: randomBoolean(),
		fieldBoolean: randomBoolean(),
		fieldChar: randomFixedString(100),
		fieldDate: new Date(new Date().setMilliseconds(0)),
		fieldDatetime: new Date(new Date().setMilliseconds(0)),
		fieldDec: randomFixed(5, 2),
		fieldDecimal: randomFixed(5, 2),
		fieldDouble: randomFixed(6, 3),
		fieldDoubleprecision: randomFixed(6, 3),
		fieldEnum: "One",
		fieldFixed: randomFixed(5, 2),
		fieldFloat: randomFixed(6, 3),
		fieldGeometry: { "type": "Point", "coordinates": [100.0, 0.0] },
		fieldGeomcollection: { "type": "GeometryCollection", "geometries": [{ "type": "Point", "coordinates": [100.0, 0.0] }] },
		fieldGeometrycollection: { "type": "GeometryCollection", "geometries": [{ "type": "Point", "coordinates": [100.0, 0.0] }] },
		fieldInt: randomInteger(),
		fieldInteger: randomInteger(),
		fieldJson: { "greeting": "Hello world" },
		fieldLinestring: { "type": "LineString", "coordinates": [[100.0, 0.0], [101.0, 1.0]] },
		fieldLongblob: "Blob",
		fieldLongtext: randomString(),
		fieldMediumblob: "Blob",
		fieldMediumint: randomInteger(),
		fieldMediumtext: randomString(),
		fieldMultilinestring: { "type": "MultiLineString", "coordinates": [[[100.0, 0.0], [101.0, 1.0]], [[102.0, 2.0], [103.0, 3.0]]] },
		fieldMultipoint: { "type": "MultiPoint", "coordinates": [[100.0, 0.0], [101.0, 1.0]] },
		fieldMultipolygon: { "type": "MultiPolygon", "coordinates": [[[[102.0, 2.0], [103.0, 2.0], [103.0, 3.0], [102.0, 3.0], [102.0, 2.0]]], [[[100.0, 0.0], [101.0, 0.0], [101.0, 1.0], [100.0, 1.0], [100.0, 0.0]], [[100.2, 0.2], [100.2, 0.8], [100.8, 0.8], [100.8, 0.2], [100.2, 0.2]]]] },
		fieldNationalchar: randomFixedString(100),
		fieldNationalvarchar: randomFixedString(255),
		fieldNchar: randomFixedString(100),
		fieldNumeric: randomFixed(5, 2),
		fieldNvarchar: randomFixedString(255),
		fieldPoint: { "type": "Point", "coordinates": [100.0, 0.0] },
		fieldPolygon: { "type": "Polygon", "coordinates": [[[0, 0], [10, 10], [10, 0], [0, 0]]] },
		fieldReal: randomFixed(6, 3),
		fieldSmallint: randomInteger(),
		fieldSet: [ "One"],
		fieldText: randomString(),
		fieldTime: "14:00:00",
		fieldTimestamp: new Date(new Date().setMilliseconds(0)),
		fieldTinyblob: "Blob",
		fieldTinyint: randomTiny(),
		fieldTinytext: randomString(),
		fieldVarbinary: "Binary",
		fieldVarchar: randomFixedString(255),
		fieldYear: 2000
	};
}

