import * as crypto from 'crypto';

import { ExampleTypedEnum, PostgresDataTypes, PostgresDataTypesInput, SortOrder } from '../model/GraphQLModel.js';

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

export function copyPostgresDataTypesInput(postgresDataTypes: PostgresDataTypes): PostgresDataTypesInput {
	const postgresDataTypesInput: PostgresDataTypesInput = {
		id: postgresDataTypes.id,
		fieldBigint: postgresDataTypes.fieldBigint,
		fieldBit: postgresDataTypes.fieldBit,
		fieldBitvarying: postgresDataTypes.fieldBitvarying,
		fieldBool: postgresDataTypes.fieldBool,
		fieldBoolArray: [...postgresDataTypes.fieldBoolArray],
		fieldBoolean: postgresDataTypes.fieldBoolean,
		fieldBooleanArray: [...postgresDataTypes.fieldBooleanArray],
		fieldBox: postgresDataTypes.fieldBox,
		fieldBytea: postgresDataTypes.fieldBytea,
		fieldChar: postgresDataTypes.fieldChar,
		fieldCharacter: postgresDataTypes.fieldCharacter,
		fieldCharactervarying: postgresDataTypes.fieldCharactervarying,
		fieldCidr: postgresDataTypes.fieldCidr,
		fieldCircle: postgresDataTypes.fieldCircle,
		fieldDate: postgresDataTypes.fieldDate,
		fieldDecimal: postgresDataTypes.fieldDecimal,
		fieldDoubleprecision: postgresDataTypes.fieldDoubleprecision,
		fieldDoubleprecisionArray: [...postgresDataTypes.fieldDoubleprecisionArray],
		fieldFloat: postgresDataTypes.fieldFloat,
		fieldFloatArray: [...postgresDataTypes.fieldFloatArray],
		fieldFloat4: postgresDataTypes.fieldFloat4,
		fieldFloat4Array: [...postgresDataTypes.fieldFloat4Array],
		fieldFloat8: postgresDataTypes.fieldFloat8,
		fieldFloat8Array: [...postgresDataTypes.fieldFloat8Array],
		fieldInet: postgresDataTypes.fieldInet,
		fieldInt: postgresDataTypes.fieldInt,
		fieldIntArray: [...postgresDataTypes.fieldIntArray],
		fieldInt2: postgresDataTypes.fieldInt2,
		fieldInt2Array: [...postgresDataTypes.fieldInt2Array],
		fieldInt4: postgresDataTypes.fieldInt4,
		fieldInt4Array: [...postgresDataTypes.fieldInt4Array],
		fieldInt8: postgresDataTypes.fieldInt8,
		fieldInteger: postgresDataTypes.fieldInteger,
		fieldIntegerArray: [...postgresDataTypes.fieldIntegerArray],
		fieldInterval: postgresDataTypes.fieldInterval,
		fieldJson: postgresDataTypes.fieldJson,
		fieldJsonb: postgresDataTypes.fieldJsonb,
		fieldLine: postgresDataTypes.fieldLine,
		fieldLseg: postgresDataTypes.fieldLseg,
		fieldMacaddr: postgresDataTypes.fieldMacaddr,
		fieldMacaddr8: postgresDataTypes.fieldMacaddr8,
		fieldMoney: postgresDataTypes.fieldMoney,
		fieldNumeric: postgresDataTypes.fieldNumeric,
		fieldPath: postgresDataTypes.fieldPath,
		fieldPoint: postgresDataTypes.fieldPoint,
		fieldPolygon: postgresDataTypes.fieldPolygon,
		fieldReal: postgresDataTypes.fieldReal,
		fieldRealArray: [...postgresDataTypes.fieldRealArray],
		fieldSmallint: postgresDataTypes.fieldSmallint,
		fieldSmallintArray: [...postgresDataTypes.fieldSmallintArray],
		fieldText: postgresDataTypes.fieldText,
		fieldTextArray: [...postgresDataTypes.fieldTextArray],
		fieldTime: postgresDataTypes.fieldTime,
		fieldTimewithtimezone: postgresDataTypes.fieldTimewithtimezone,
		fieldTimewithouttimezone: postgresDataTypes.fieldTimewithouttimezone,
		fieldTimetz: postgresDataTypes.fieldTimetz,
		fieldTimestamp: postgresDataTypes.fieldTimestamp,
		fieldTimestamptz: postgresDataTypes.fieldTimestamptz,
		fieldTimestampwithouttimezone: postgresDataTypes.fieldTimestampwithouttimezone,
		fieldTimestampwithtimezone: postgresDataTypes.fieldTimestampwithtimezone,
		fieldUuid: postgresDataTypes.fieldUuid,
		fieldVarbit: postgresDataTypes.fieldVarbit,
		fieldVarchar: postgresDataTypes.fieldVarchar,
		fieldXml: postgresDataTypes.fieldXml,
		fieldTypedEnum: postgresDataTypes.fieldTypedEnum
	};

	return postgresDataTypesInput;
}

export function createPostgresDataTypesInput(): PostgresDataTypesInput {
	return {
		id: undefined,
		fieldBigint: BigInt(randomInteger()),
		fieldBit: "1",
		fieldBitvarying: "1",
		fieldBool: randomBoolean(),
		fieldBoolArray: [ randomBoolean()],
		fieldBoolean: randomBoolean(),
		fieldBooleanArray: [ randomBoolean()],
		fieldBox: "(1,1),(4,4)",
		fieldBytea: "Binary",
		fieldChar: randomFixedString(100),
		fieldCharacter: randomFixedString(100),
		fieldCharactervarying: randomFixedString(255),
		fieldCidr: "::ffff:192.168.0.1/128",
		fieldCircle: "1, 3, 5",
		fieldDate: new Date(new Date().setMilliseconds(0)),
		fieldDecimal: randomFixed(5, 2),
		fieldDoubleprecision: randomFloat(),
		fieldDoubleprecisionArray: [ randomFloat()],
		fieldFloat: randomFloat(),
		fieldFloatArray: [ randomFloat()],
		fieldFloat4: randomFloat(),
		fieldFloat4Array: [ randomFloat()],
		fieldFloat8: randomFloat(),
		fieldFloat8Array: [ randomFloat()],
		fieldInet: "192.168.0.1",
		fieldInt: randomInteger(),
		fieldIntArray: [ randomInteger()],
		fieldInt2: randomInteger(),
		fieldInt2Array: [ randomInteger()],
		fieldInt4: randomInteger(),
		fieldInt4Array: [ randomInteger()],
		fieldInt8: randomInteger(),
		fieldInteger: randomInteger(),
		fieldIntegerArray: [ randomInteger()],
		fieldInterval: "1 year 6 months 10 days 12 hours 30 minutes 30 seconds",
		fieldJson: { "greeting": "Hello world" },
		fieldJsonb: { "greeting": "Hello world Again" },
		fieldLine: "{1,2,3}",
		fieldLseg: "(1,2),(3,4)",
		fieldMacaddr: "08:00:2b:01:02:03",
		fieldMacaddr8: "08:00:2b:01:02:03",
		fieldMoney: "$100.00",
		fieldNumeric: randomFixed(6, 3),
		fieldPath: "((4,2),(1,4),(12,3))",
		fieldPoint: "(15,30)",
		fieldPolygon: "((4,2),(1,6),(12,3))",
		fieldReal: randomFloat(),
		fieldRealArray: [ randomFloat()],
		fieldSmallint: randomInteger(),
		fieldSmallintArray: [ randomInteger()],
		fieldText: randomString(),
		fieldTextArray: [ randomString()],
		fieldTime: "14:00:00",
		fieldTimewithtimezone: "12:00:00+00",
		fieldTimewithouttimezone: "14:00:00",
		fieldTimetz: "12:00:00+00",
		fieldTimestamp: new Date(new Date().setMilliseconds(0)),
		fieldTimestamptz: new Date(new Date().setMilliseconds(0)),
		fieldTimestampwithouttimezone: new Date(new Date().setMilliseconds(0)),
		fieldTimestampwithtimezone: new Date(new Date().setMilliseconds(0)),
		fieldUuid: "fda461dc-f5ef-4ad9-a080-1627bbc45c00",
		fieldVarbit: "1",
		fieldVarchar: randomFixedString(255),
		fieldXml: '<book id="1"><name>Pride and Prejudice</name></book>',
		fieldTypedEnum: ExampleTypedEnum.A
	};
}

