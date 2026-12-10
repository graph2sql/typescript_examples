import * as crypto from 'crypto';

import { MariaDbDataTypes, MariaDbDataTypesInput, SortOrder } from '../model/GraphQLModel.js';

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

export function copyMariaDbDataTypesInput(mariaDbDataTypes: MariaDbDataTypes): MariaDbDataTypesInput {
	const mariaDbDataTypesInput: MariaDbDataTypesInput = {
		id: mariaDbDataTypes.id,
		fieldBigint: mariaDbDataTypes.fieldBigint,
		fieldBinary: mariaDbDataTypes.fieldBinary,
		fieldBit: mariaDbDataTypes.fieldBit,
		fieldBlob: mariaDbDataTypes.fieldBlob,
		fieldBool: mariaDbDataTypes.fieldBool,
		fieldBoolean: mariaDbDataTypes.fieldBoolean,
		fieldChar: mariaDbDataTypes.fieldChar,
		fieldDate: mariaDbDataTypes.fieldDate,
		fieldDatetime: mariaDbDataTypes.fieldDatetime,
		fieldDec: mariaDbDataTypes.fieldDec,
		fieldDecimal: mariaDbDataTypes.fieldDecimal,
		fieldDouble: mariaDbDataTypes.fieldDouble,
		fieldDoubleprecision: mariaDbDataTypes.fieldDoubleprecision,
		fieldEnum: mariaDbDataTypes.fieldEnum,
		fieldFixed: mariaDbDataTypes.fieldFixed,
		fieldFloat: mariaDbDataTypes.fieldFloat,
		fieldGeomcollection: mariaDbDataTypes.fieldGeomcollection,
		fieldGeometry: mariaDbDataTypes.fieldGeometry,
		fieldGeometrycollection: mariaDbDataTypes.fieldGeometrycollection,
		fieldInet4: mariaDbDataTypes.fieldInet4,
		fieldInet6: mariaDbDataTypes.fieldInet6,
		fieldInt: mariaDbDataTypes.fieldInt,
		fieldInteger: mariaDbDataTypes.fieldInteger,
		fieldJson: mariaDbDataTypes.fieldJson,
		fieldLinestring: mariaDbDataTypes.fieldLinestring,
		fieldLongblob: mariaDbDataTypes.fieldLongblob,
		fieldLongtext: mariaDbDataTypes.fieldLongtext,
		fieldMediumblob: mariaDbDataTypes.fieldMediumblob,
		fieldMediumint: mariaDbDataTypes.fieldMediumint,
		fieldMediumtext: mariaDbDataTypes.fieldMediumtext,
		fieldMultilinestring: mariaDbDataTypes.fieldMultilinestring,
		fieldMultipoint: mariaDbDataTypes.fieldMultipoint,
		fieldMultipolygon: mariaDbDataTypes.fieldMultipolygon,
		fieldNationalchar: mariaDbDataTypes.fieldNationalchar,
		fieldNationalvarchar: mariaDbDataTypes.fieldNationalvarchar,
		fieldNchar: mariaDbDataTypes.fieldNchar,
		fieldNumeric: mariaDbDataTypes.fieldNumeric,
		fieldNvarchar: mariaDbDataTypes.fieldNvarchar,
		fieldPoint: mariaDbDataTypes.fieldPoint,
		fieldPolygon: mariaDbDataTypes.fieldPolygon,
		fieldReal: mariaDbDataTypes.fieldReal,
		fieldSet: [...mariaDbDataTypes.fieldSet],
		fieldSmallint: mariaDbDataTypes.fieldSmallint,
		fieldText: mariaDbDataTypes.fieldText,
		fieldTime: mariaDbDataTypes.fieldTime,
		fieldTimestamp: mariaDbDataTypes.fieldTimestamp,
		fieldTinyblob: mariaDbDataTypes.fieldTinyblob,
		fieldTinyint: mariaDbDataTypes.fieldTinyint,
		fieldTinytext: mariaDbDataTypes.fieldTinytext,
		fieldVarbinary: mariaDbDataTypes.fieldVarbinary,
		fieldVarchar: mariaDbDataTypes.fieldVarchar,
		fieldYear: mariaDbDataTypes.fieldYear,
		fieldUuid: mariaDbDataTypes.fieldUuid
	};

	return mariaDbDataTypesInput;
}

export function createMariaDbDataTypesInput(): MariaDbDataTypesInput {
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
		fieldGeomcollection: { "type": "GeometryCollection", "geometries": [{ "type": "Point", "coordinates": [100.0, 0.0] }] },
		fieldGeometry: { "type": "Point", "coordinates": [100.0, 0.0] },
		fieldGeometrycollection: { "type": "GeometryCollection", "geometries": [{ "type": "Point", "coordinates": [100.0, 0.0] }] },
		fieldInet4: "192.168.0.1",
		fieldInet6: "::ffff:192.168.0.1",
		fieldInt: randomInteger(),
		fieldInteger: randomInteger(),
		fieldJson: randomString(),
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
		fieldSet: [ "One"],
		fieldSmallint: randomInteger(),
		fieldText: randomString(),
		fieldTime: "14:00:00",
		fieldTimestamp: new Date(new Date().setMilliseconds(0)),
		fieldTinyblob: "Blob",
		fieldTinyint: randomTiny(),
		fieldTinytext: randomString(),
		fieldVarbinary: "Binary",
		fieldVarchar: randomFixedString(255),
		fieldYear: 2000,
		fieldUuid: randomFixedString(255)
	};
}

