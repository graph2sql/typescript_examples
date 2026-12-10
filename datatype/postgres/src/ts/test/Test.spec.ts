import { afterAll, beforeAll, describe, expect, test } from '@jest/globals';
import http from 'http';
import { isEqual } from 'es-toolkit';

import { PostgresDataTypes, PostgresDataTypesInput } from '../model/GraphQLModel.js';
import { createPostgresDataTypes, deletePostgresDataTypesById, readPostgresDataTypesById, readPostgresDataTypesByPage, readPostgresDataTypesCount, updatePostgresDataTypes } from '../client/EntityClient.js';
import { copyPostgresDataTypesInput, createPostgresDataTypesInput, randomBoolean, randomDecimal, randomFixed, randomFixedString, randomFloat, randomInteger, randomString, randomTiny } from '../test/TestData.js';

import IPostgresDataTypesDao from '../server/dao/IPostgresDataTypesDao.js';

import AppContext, { IAppContext } from '../server/AppContext.js';
import createServer from '../server/Server.js';
import { IDao, IDaoManager } from '../server/dao/IDao.js';

let httpServer: http.Server;
let appContext: IAppContext;
let dao: IDao;

beforeAll(async () => {
	appContext = await AppContext.getInstance();
	await appContext.daoManager.beginTestTransaction();
	dao = appContext.daoManager.getDao();

	httpServer = await createServer(9000, appContext);
})

afterAll(async () => {
	if (dao != null) {
		await appContext.daoManager.rollbackTestTransaction();
		await dao.shutdown();
	}
	if (httpServer != null) {
		await httpServer.closeAllConnections();
		await httpServer.close();
	}
})

function comparePostgresDataTypes(postgresDataTypesInput: PostgresDataTypesInput, postgresDataTypes: PostgresDataTypes) {
	expect(postgresDataTypes.fieldBigint).toEqual(postgresDataTypesInput.fieldBigint);
	expect(postgresDataTypes.fieldBit).toEqual(postgresDataTypesInput.fieldBit);
	expect(postgresDataTypes.fieldBitvarying).toEqual(postgresDataTypesInput.fieldBitvarying);
	expect(postgresDataTypes.fieldBool).toEqual(postgresDataTypesInput.fieldBool);
	expect(postgresDataTypes.fieldBoolArray.length).toEqual(postgresDataTypesInput.fieldBoolArray.length);

	for (let fieldBoolArrayCount = 0; fieldBoolArrayCount < postgresDataTypes.fieldBoolArray.length; fieldBoolArrayCount++) {
		expect(postgresDataTypes.fieldBoolArray[fieldBoolArrayCount]).toEqual(postgresDataTypesInput.fieldBoolArray[fieldBoolArrayCount]);
	}
	expect(postgresDataTypes.fieldBoolean).toEqual(postgresDataTypesInput.fieldBoolean);
	expect(postgresDataTypes.fieldBooleanArray.length).toEqual(postgresDataTypesInput.fieldBooleanArray.length);

	for (let fieldBooleanArrayCount = 0; fieldBooleanArrayCount < postgresDataTypes.fieldBooleanArray.length; fieldBooleanArrayCount++) {
		expect(postgresDataTypes.fieldBooleanArray[fieldBooleanArrayCount]).toEqual(postgresDataTypesInput.fieldBooleanArray[fieldBooleanArrayCount]);
	}
	expect(postgresDataTypes.fieldChar).toEqual(postgresDataTypesInput.fieldChar);
	expect(postgresDataTypes.fieldCharacter).toEqual(postgresDataTypesInput.fieldCharacter);
	expect(postgresDataTypes.fieldCharactervarying).toEqual(postgresDataTypesInput.fieldCharactervarying);
	expect(postgresDataTypes.fieldCidr).toEqual(postgresDataTypesInput.fieldCidr);
	expect(postgresDataTypes.fieldCircle).toEqual(postgresDataTypesInput.fieldCircle);
	expect(postgresDataTypes.fieldDate.toDateString()).toEqual(postgresDataTypesInput.fieldDate.toDateString());
	expect(postgresDataTypes.fieldDecimal).toBeCloseTo(postgresDataTypesInput.fieldDecimal);
	expect(postgresDataTypes.fieldDoubleprecision).toBeCloseTo(postgresDataTypesInput.fieldDoubleprecision);
	expect(postgresDataTypes.fieldDoubleprecisionArray.length).toEqual(postgresDataTypesInput.fieldDoubleprecisionArray.length);

	for (let fieldDoubleprecisionArrayCount = 0; fieldDoubleprecisionArrayCount < postgresDataTypes.fieldDoubleprecisionArray.length; fieldDoubleprecisionArrayCount++) {
		expect(postgresDataTypes.fieldDoubleprecisionArray[fieldDoubleprecisionArrayCount]).toBeCloseTo(postgresDataTypesInput.fieldDoubleprecisionArray[fieldDoubleprecisionArrayCount]);
	}
	expect(postgresDataTypes.fieldFloat).toBeCloseTo(postgresDataTypesInput.fieldFloat);
	expect(postgresDataTypes.fieldFloatArray.length).toEqual(postgresDataTypesInput.fieldFloatArray.length);

	for (let fieldFloatArrayCount = 0; fieldFloatArrayCount < postgresDataTypes.fieldFloatArray.length; fieldFloatArrayCount++) {
		expect(postgresDataTypes.fieldFloatArray[fieldFloatArrayCount]).toBeCloseTo(postgresDataTypesInput.fieldFloatArray[fieldFloatArrayCount]);
	}
	expect(postgresDataTypes.fieldFloat4).toBeCloseTo(postgresDataTypesInput.fieldFloat4);
	expect(postgresDataTypes.fieldFloat4Array.length).toEqual(postgresDataTypesInput.fieldFloat4Array.length);

	for (let fieldFloat4ArrayCount = 0; fieldFloat4ArrayCount < postgresDataTypes.fieldFloat4Array.length; fieldFloat4ArrayCount++) {
		expect(postgresDataTypes.fieldFloat4Array[fieldFloat4ArrayCount]).toBeCloseTo(postgresDataTypesInput.fieldFloat4Array[fieldFloat4ArrayCount]);
	}
	expect(postgresDataTypes.fieldFloat8).toBeCloseTo(postgresDataTypesInput.fieldFloat8);
	expect(postgresDataTypes.fieldFloat8Array.length).toEqual(postgresDataTypesInput.fieldFloat8Array.length);

	for (let fieldFloat8ArrayCount = 0; fieldFloat8ArrayCount < postgresDataTypes.fieldFloat8Array.length; fieldFloat8ArrayCount++) {
		expect(postgresDataTypes.fieldFloat8Array[fieldFloat8ArrayCount]).toBeCloseTo(postgresDataTypesInput.fieldFloat8Array[fieldFloat8ArrayCount]);
	}
	expect(postgresDataTypes.fieldInet).toEqual(postgresDataTypesInput.fieldInet);
	expect(postgresDataTypes.fieldInt).toEqual(postgresDataTypesInput.fieldInt);
	expect(postgresDataTypes.fieldIntArray.length).toEqual(postgresDataTypesInput.fieldIntArray.length);

	for (let fieldIntArrayCount = 0; fieldIntArrayCount < postgresDataTypes.fieldIntArray.length; fieldIntArrayCount++) {
		expect(postgresDataTypes.fieldIntArray[fieldIntArrayCount]).toEqual(postgresDataTypesInput.fieldIntArray[fieldIntArrayCount]);
	}
	expect(postgresDataTypes.fieldInt2).toEqual(postgresDataTypesInput.fieldInt2);
	expect(postgresDataTypes.fieldInt2Array.length).toEqual(postgresDataTypesInput.fieldInt2Array.length);

	for (let fieldInt2ArrayCount = 0; fieldInt2ArrayCount < postgresDataTypes.fieldInt2Array.length; fieldInt2ArrayCount++) {
		expect(postgresDataTypes.fieldInt2Array[fieldInt2ArrayCount]).toEqual(postgresDataTypesInput.fieldInt2Array[fieldInt2ArrayCount]);
	}
	expect(postgresDataTypes.fieldInt4).toEqual(postgresDataTypesInput.fieldInt4);
	expect(postgresDataTypes.fieldInt4Array.length).toEqual(postgresDataTypesInput.fieldInt4Array.length);

	for (let fieldInt4ArrayCount = 0; fieldInt4ArrayCount < postgresDataTypes.fieldInt4Array.length; fieldInt4ArrayCount++) {
		expect(postgresDataTypes.fieldInt4Array[fieldInt4ArrayCount]).toEqual(postgresDataTypesInput.fieldInt4Array[fieldInt4ArrayCount]);
	}
	expect(postgresDataTypes.fieldInt8).toEqual(postgresDataTypesInput.fieldInt8);
	expect(postgresDataTypes.fieldInteger).toEqual(postgresDataTypesInput.fieldInteger);
	expect(postgresDataTypes.fieldIntegerArray.length).toEqual(postgresDataTypesInput.fieldIntegerArray.length);

	for (let fieldIntegerArrayCount = 0; fieldIntegerArrayCount < postgresDataTypes.fieldIntegerArray.length; fieldIntegerArrayCount++) {
		expect(postgresDataTypes.fieldIntegerArray[fieldIntegerArrayCount]).toEqual(postgresDataTypesInput.fieldIntegerArray[fieldIntegerArrayCount]);
	}
	expect(postgresDataTypes.fieldInterval).toEqual(postgresDataTypesInput.fieldInterval);
	expect(postgresDataTypes.fieldJson).toEqual(postgresDataTypesInput.fieldJson);
	expect(postgresDataTypes.fieldJsonb).toEqual(postgresDataTypesInput.fieldJsonb);
	expect(postgresDataTypes.fieldLine).toEqual(postgresDataTypesInput.fieldLine);
	expect(postgresDataTypes.fieldLseg).toEqual(postgresDataTypesInput.fieldLseg);
	expect(postgresDataTypes.fieldMacaddr).toEqual(postgresDataTypesInput.fieldMacaddr);
	expect(postgresDataTypes.fieldMacaddr8).toEqual(postgresDataTypesInput.fieldMacaddr8);
	expect(postgresDataTypes.fieldMoney).toEqual(postgresDataTypesInput.fieldMoney);
	expect(postgresDataTypes.fieldNumeric).toBeCloseTo(postgresDataTypesInput.fieldNumeric);
	expect(postgresDataTypes.fieldPath).toEqual(postgresDataTypesInput.fieldPath);
	expect(postgresDataTypes.fieldPoint).toEqual(postgresDataTypesInput.fieldPoint);
	expect(postgresDataTypes.fieldPolygon).toEqual(postgresDataTypesInput.fieldPolygon);
	expect(postgresDataTypes.fieldReal).toBeCloseTo(postgresDataTypesInput.fieldReal);
	expect(postgresDataTypes.fieldRealArray.length).toEqual(postgresDataTypesInput.fieldRealArray.length);

	for (let fieldRealArrayCount = 0; fieldRealArrayCount < postgresDataTypes.fieldRealArray.length; fieldRealArrayCount++) {
		expect(postgresDataTypes.fieldRealArray[fieldRealArrayCount]).toBeCloseTo(postgresDataTypesInput.fieldRealArray[fieldRealArrayCount]);
	}
	expect(postgresDataTypes.fieldSmallint).toEqual(postgresDataTypesInput.fieldSmallint);
	expect(postgresDataTypes.fieldSmallintArray.length).toEqual(postgresDataTypesInput.fieldSmallintArray.length);

	for (let fieldSmallintArrayCount = 0; fieldSmallintArrayCount < postgresDataTypes.fieldSmallintArray.length; fieldSmallintArrayCount++) {
		expect(postgresDataTypes.fieldSmallintArray[fieldSmallintArrayCount]).toEqual(postgresDataTypesInput.fieldSmallintArray[fieldSmallintArrayCount]);
	}
	expect(postgresDataTypes.fieldText).toEqual(postgresDataTypesInput.fieldText);
	expect(postgresDataTypes.fieldTextArray.length).toEqual(postgresDataTypesInput.fieldTextArray.length);

	for (let fieldTextArrayCount = 0; fieldTextArrayCount < postgresDataTypes.fieldTextArray.length; fieldTextArrayCount++) {
		expect(postgresDataTypes.fieldTextArray[fieldTextArrayCount]).toEqual(postgresDataTypesInput.fieldTextArray[fieldTextArrayCount]);
	}
	expect(postgresDataTypes.fieldTime).toEqual(postgresDataTypesInput.fieldTime);
	expect(postgresDataTypes.fieldTimewithtimezone).toEqual(postgresDataTypesInput.fieldTimewithtimezone);
	expect(postgresDataTypes.fieldTimewithouttimezone).toEqual(postgresDataTypesInput.fieldTimewithouttimezone);
	expect(postgresDataTypes.fieldTimetz).toEqual(postgresDataTypesInput.fieldTimetz);
	expect(postgresDataTypes.fieldTimestamp.toDateString()).toEqual(postgresDataTypesInput.fieldTimestamp.toDateString());
	expect(postgresDataTypes.fieldTimestamptz).toEqual(postgresDataTypesInput.fieldTimestamptz);
	expect(postgresDataTypes.fieldTimestampwithouttimezone.toDateString()).toEqual(postgresDataTypesInput.fieldTimestampwithouttimezone.toDateString());
	expect(postgresDataTypes.fieldTimestampwithtimezone).toEqual(postgresDataTypesInput.fieldTimestampwithtimezone);
	expect(postgresDataTypes.fieldUuid.toUpperCase()).toEqual(postgresDataTypesInput.fieldUuid.toUpperCase());
	expect(postgresDataTypes.fieldVarbit).toEqual(postgresDataTypesInput.fieldVarbit);
	expect(postgresDataTypes.fieldVarchar).toEqual(postgresDataTypesInput.fieldVarchar);
	expect(postgresDataTypes.fieldXml).toEqual(postgresDataTypesInput.fieldXml);
	expect(postgresDataTypes.fieldTypedEnum).toEqual(postgresDataTypesInput.fieldTypedEnum);
}

describe("API Tests", () => {
	const url: string = "http://127.0.0.1:9000/api";

	test("Test PostgresDataTypes.readPostgresDataTypesById", async () => {
		const initialCount: number = await readPostgresDataTypesCount(url, []);
		const postgresDataTypesInput: PostgresDataTypesInput = createPostgresDataTypesInput();
		const createdPostgresDataTypes: PostgresDataTypes | undefined = await createPostgresDataTypes(url, postgresDataTypesInput, []);

		if (!createdPostgresDataTypes) {
			throw new Error("Cannot create PostgresDataTypes");
		}

		comparePostgresDataTypes(postgresDataTypesInput, createdPostgresDataTypes);

		const postCreateCount: number = await readPostgresDataTypesCount(url, []);

		expect(postCreateCount).toBeGreaterThanOrEqual(initialCount + 1);

		const pagedPostgresDataTypes: PostgresDataTypes[] = await readPostgresDataTypesByPage(url, initialCount, 1, [], []);

		expect(pagedPostgresDataTypes.length).toBeGreaterThan(0);

		const foundPostgresDataTypesById: PostgresDataTypes | undefined = await readPostgresDataTypesById(url, createdPostgresDataTypes.id, []);

		if (!foundPostgresDataTypesById) {
			throw new Error("Cannot find PostgresDataTypes");
		}

		expect(isEqual(foundPostgresDataTypesById, createdPostgresDataTypes)).toBeTruthy();

		const changePostgresDataTypes: PostgresDataTypesInput = copyPostgresDataTypesInput(createdPostgresDataTypes);

		changePostgresDataTypes.fieldBool = randomBoolean();
		changePostgresDataTypes.fieldBoolean = randomBoolean();
		changePostgresDataTypes.fieldChar = randomFixedString(100);
		changePostgresDataTypes.fieldCharacter = randomFixedString(100);
		changePostgresDataTypes.fieldCharactervarying = randomFixedString(255);
		changePostgresDataTypes.fieldDecimal = randomFixed(5, 2);
		changePostgresDataTypes.fieldDoubleprecision = randomFloat();
		changePostgresDataTypes.fieldFloat = randomFloat();
		changePostgresDataTypes.fieldFloat4 = randomFloat();
		changePostgresDataTypes.fieldFloat8 = randomFloat();
		changePostgresDataTypes.fieldInt = randomInteger();
		changePostgresDataTypes.fieldInt2 = randomInteger();
		changePostgresDataTypes.fieldInt4 = randomInteger();
		changePostgresDataTypes.fieldInt8 = randomInteger();
		changePostgresDataTypes.fieldInteger = randomInteger();
		changePostgresDataTypes.fieldNumeric = randomFixed(6, 3);
		changePostgresDataTypes.fieldReal = randomFloat();
		changePostgresDataTypes.fieldSmallint = randomInteger();
		changePostgresDataTypes.fieldText = randomString();
		changePostgresDataTypes.fieldVarchar = randomFixedString(255);

		const updatedPostgresDataTypes: PostgresDataTypes | undefined = await updatePostgresDataTypes(url, changePostgresDataTypes, []);

		if (!updatedPostgresDataTypes) {
			throw new Error("Cannot update PostgresDataTypes");
		}

		comparePostgresDataTypes(changePostgresDataTypes, updatedPostgresDataTypes);

		const deleted: boolean = await deletePostgresDataTypesById(url, createdPostgresDataTypes.id, []);

		expect(deleted).toBeTruthy();
	})

})
describe("DAO Tests", () => {
	test("Test PostgresDataTypes", async () => {
		const max: number = 10;
		const postgresDataTypesDao: IPostgresDataTypesDao = dao.getPostgresDataTypesDao();
		const initialCount: number = await postgresDataTypesDao.readPostgresDataTypesCount();
		const createdPostgresDataTypes: PostgresDataTypes[] = [];

		for (const _ of Array(max)) {
			const postgresDataTypesInput: PostgresDataTypesInput = createPostgresDataTypesInput();
			const postgresDataTypes = await postgresDataTypesDao.createPostgresDataTypes(postgresDataTypesInput);

			expect(postgresDataTypes).not.toBeNull();

			createdPostgresDataTypes.push(postgresDataTypes!);
		}

		const postCreateCount: number = await postgresDataTypesDao.readPostgresDataTypesCount();

		expect(postCreateCount).toBeGreaterThanOrEqual(initialCount + max);

		const pagedPostgresDataTypes: PostgresDataTypes[] = await dao.getPostgresDataTypesDao().readPostgresDataTypesByPage(initialCount, 1, []);

		expect(pagedPostgresDataTypes.length).toBeGreaterThan(0);

		const foundPostgresDataTypesById: PostgresDataTypes | null = await dao.getPostgresDataTypesDao().readPostgresDataTypesById(createdPostgresDataTypes[0].id);

		if (!foundPostgresDataTypesById) {
			throw new Error("Cannot find PostgresDataTypes");
		}

		expect(isEqual(foundPostgresDataTypesById, createdPostgresDataTypes[0])).toBeTruthy();

		const foundPostgresDataTypesPageAfterById: PostgresDataTypes[] = await dao.getPostgresDataTypesDao().readPostgresDataTypesByIdPageAfter(createdPostgresDataTypes[0].id, 9);
		const filteredPostgresDataTypesPageAfterById: PostgresDataTypes[] = foundPostgresDataTypesPageAfterById.filter((entity, index) => {
			return isEqual(entity, createdPostgresDataTypes[index + 1]);
		});

		expect(filteredPostgresDataTypesPageAfterById.length).toEqual(9);

		for (const [index, entity] of createdPostgresDataTypes.entries()) {
			const deleted: number = await dao.getPostgresDataTypesDao().deletePostgresDataTypesById(entity.id);

			expect(deleted).toBeTruthy();
		}
	})
})
