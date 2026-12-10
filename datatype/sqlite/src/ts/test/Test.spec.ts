import { afterAll, beforeAll, describe, expect, test } from '@jest/globals';
import http from 'http';
import { isEqual } from 'es-toolkit';

import { SqLite3DataTypes, SqLite3DataTypesInput } from '../model/GraphQLModel.js';
import { createSqLite3DataTypes, deleteSqLite3DataTypesById, readSqLite3DataTypesById, readSqLite3DataTypesByPage, readSqLite3DataTypesCount, updateSqLite3DataTypes } from '../client/EntityClient.js';
import { copySqLite3DataTypesInput, createSqLite3DataTypesInput, randomBoolean, randomDecimal, randomFixed, randomFixedString, randomFloat, randomInteger, randomString, randomTiny } from '../test/TestData.js';

import ISqLite3DataTypesDao from '../server/dao/ISqLite3DataTypesDao.js';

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

function compareSqLite3DataTypes(sqLite3DataTypesInput: SqLite3DataTypesInput, sqLite3DataTypes: SqLite3DataTypes) {
	expect(sqLite3DataTypes.fieldBigint).toEqual(sqLite3DataTypesInput.fieldBigint);
	expect(sqLite3DataTypes.fieldBlob).toEqual(sqLite3DataTypesInput.fieldBlob);
	expect(sqLite3DataTypes.fieldBoolean).toEqual(sqLite3DataTypesInput.fieldBoolean);
	expect(sqLite3DataTypes.fieldCharacter).toEqual(sqLite3DataTypesInput.fieldCharacter);
	expect(sqLite3DataTypes.fieldClob).toEqual(sqLite3DataTypesInput.fieldClob);
	expect(sqLite3DataTypes.fieldDate.toDateString()).toEqual(sqLite3DataTypesInput.fieldDate.toDateString());
	expect(sqLite3DataTypes.fieldDatetime.toDateString()).toEqual(sqLite3DataTypesInput.fieldDatetime.toDateString());
	expect(sqLite3DataTypes.fieldDecimal).toBeCloseTo(sqLite3DataTypesInput.fieldDecimal);
	expect(sqLite3DataTypes.fieldDouble).toBeCloseTo(sqLite3DataTypesInput.fieldDouble);
	expect(sqLite3DataTypes.fieldDoubleprecision).toBeCloseTo(sqLite3DataTypesInput.fieldDoubleprecision);
	expect(sqLite3DataTypes.fieldFloat).toBeCloseTo(sqLite3DataTypesInput.fieldFloat);
	expect(sqLite3DataTypes.fieldInt).toEqual(sqLite3DataTypesInput.fieldInt);
	expect(sqLite3DataTypes.fieldInt2).toEqual(sqLite3DataTypesInput.fieldInt2);
	expect(sqLite3DataTypes.fieldInt8).toEqual(sqLite3DataTypesInput.fieldInt8);
	expect(sqLite3DataTypes.fieldInteger).toEqual(sqLite3DataTypesInput.fieldInteger);
	expect(sqLite3DataTypes.fieldMediumint).toEqual(sqLite3DataTypesInput.fieldMediumint);
	expect(sqLite3DataTypes.fieldNativecharacter).toEqual(sqLite3DataTypesInput.fieldNativecharacter);
	expect(sqLite3DataTypes.fieldNchar).toEqual(sqLite3DataTypesInput.fieldNchar);
	expect(sqLite3DataTypes.fieldNumeric).toBeCloseTo(sqLite3DataTypesInput.fieldNumeric);
	expect(sqLite3DataTypes.fieldNvarchar).toEqual(sqLite3DataTypesInput.fieldNvarchar);
	expect(sqLite3DataTypes.fieldReal).toBeCloseTo(sqLite3DataTypesInput.fieldReal);
	expect(sqLite3DataTypes.fieldSmallint).toEqual(sqLite3DataTypesInput.fieldSmallint);
	expect(sqLite3DataTypes.fieldText).toEqual(sqLite3DataTypesInput.fieldText);
	expect(sqLite3DataTypes.fieldTinyint).toEqual(sqLite3DataTypesInput.fieldTinyint);
	expect(sqLite3DataTypes.fieldUnsignedbigint).toEqual(sqLite3DataTypesInput.fieldUnsignedbigint);
	expect(sqLite3DataTypes.fieldVarchar).toEqual(sqLite3DataTypesInput.fieldVarchar);
	expect(sqLite3DataTypes.fieldVaryingcharacter).toEqual(sqLite3DataTypesInput.fieldVaryingcharacter);
}

describe("API Tests", () => {
	const url: string = "http://127.0.0.1:9000/api";

	test("Test SqLite3DataTypes.readSqLite3DataTypesById", async () => {
		const initialCount: number = await readSqLite3DataTypesCount(url, []);
		const sqLite3DataTypesInput: SqLite3DataTypesInput = createSqLite3DataTypesInput();
		const createdSqLite3DataTypes: SqLite3DataTypes | undefined = await createSqLite3DataTypes(url, sqLite3DataTypesInput, []);

		if (!createdSqLite3DataTypes) {
			throw new Error("Cannot create SqLite3DataTypes");
		}

		compareSqLite3DataTypes(sqLite3DataTypesInput, createdSqLite3DataTypes);

		const postCreateCount: number = await readSqLite3DataTypesCount(url, []);

		expect(postCreateCount).toBeGreaterThanOrEqual(initialCount + 1);

		const pagedSqLite3DataTypes: SqLite3DataTypes[] = await readSqLite3DataTypesByPage(url, initialCount, 1, [], []);

		expect(pagedSqLite3DataTypes.length).toBeGreaterThan(0);

		const foundSqLite3DataTypesById: SqLite3DataTypes | undefined = await readSqLite3DataTypesById(url, createdSqLite3DataTypes.id, []);

		if (!foundSqLite3DataTypesById) {
			throw new Error("Cannot find SqLite3DataTypes");
		}

		expect(isEqual(foundSqLite3DataTypesById, createdSqLite3DataTypes)).toBeTruthy();

		const changeSqLite3DataTypes: SqLite3DataTypesInput = copySqLite3DataTypesInput(createdSqLite3DataTypes);

		changeSqLite3DataTypes.fieldBoolean = randomBoolean();
		changeSqLite3DataTypes.fieldCharacter = randomFixedString(100);
		changeSqLite3DataTypes.fieldClob = randomString();
		changeSqLite3DataTypes.fieldDecimal = randomFixed(5, 2);
		changeSqLite3DataTypes.fieldDouble = randomFixed(6, 3);
		changeSqLite3DataTypes.fieldDoubleprecision = randomFixed(6, 3);
		changeSqLite3DataTypes.fieldFloat = randomFixed(6, 3);
		changeSqLite3DataTypes.fieldInt = randomInteger();
		changeSqLite3DataTypes.fieldInt2 = randomInteger();
		changeSqLite3DataTypes.fieldInteger = randomInteger();
		changeSqLite3DataTypes.fieldMediumint = randomInteger();
		changeSqLite3DataTypes.fieldNativecharacter = randomFixedString(100);
		changeSqLite3DataTypes.fieldNchar = randomFixedString(100);
		changeSqLite3DataTypes.fieldNumeric = randomFixed(6, 3);
		changeSqLite3DataTypes.fieldNvarchar = randomFixedString(255);
		changeSqLite3DataTypes.fieldReal = randomFixed(6, 3);
		changeSqLite3DataTypes.fieldSmallint = randomInteger();
		changeSqLite3DataTypes.fieldText = randomString();
		changeSqLite3DataTypes.fieldTinyint = randomTiny();
		changeSqLite3DataTypes.fieldVarchar = randomFixedString(255);
		changeSqLite3DataTypes.fieldVaryingcharacter = randomFixedString(255);

		const updatedSqLite3DataTypes: SqLite3DataTypes | undefined = await updateSqLite3DataTypes(url, changeSqLite3DataTypes, []);

		if (!updatedSqLite3DataTypes) {
			throw new Error("Cannot update SqLite3DataTypes");
		}

		compareSqLite3DataTypes(changeSqLite3DataTypes, updatedSqLite3DataTypes);

		const deleted: boolean = await deleteSqLite3DataTypesById(url, createdSqLite3DataTypes.id, []);

		expect(deleted).toBeTruthy();
	})

})
describe("DAO Tests", () => {
	test("Test SqLite3DataTypes", async () => {
		const max: number = 10;
		const sqLite3DataTypesDao: ISqLite3DataTypesDao = dao.getSqLite3DataTypesDao();
		const initialCount: number = await sqLite3DataTypesDao.readSqLite3DataTypesCount();
		const createdSqLite3DataTypes: SqLite3DataTypes[] = [];

		for (const _ of Array(max)) {
			const sqLite3DataTypesInput: SqLite3DataTypesInput = createSqLite3DataTypesInput();
			const sqLite3DataTypes = await sqLite3DataTypesDao.createSqLite3DataTypes(sqLite3DataTypesInput);

			expect(sqLite3DataTypes).not.toBeNull();

			createdSqLite3DataTypes.push(sqLite3DataTypes!);
		}

		const postCreateCount: number = await sqLite3DataTypesDao.readSqLite3DataTypesCount();

		expect(postCreateCount).toBeGreaterThanOrEqual(initialCount + max);

		const pagedSqLite3DataTypes: SqLite3DataTypes[] = await dao.getSqLite3DataTypesDao().readSqLite3DataTypesByPage(initialCount, 1, []);

		expect(pagedSqLite3DataTypes.length).toBeGreaterThan(0);

		const foundSqLite3DataTypesById: SqLite3DataTypes | null = await dao.getSqLite3DataTypesDao().readSqLite3DataTypesById(createdSqLite3DataTypes[0].id);

		if (!foundSqLite3DataTypesById) {
			throw new Error("Cannot find SqLite3DataTypes");
		}

		expect(isEqual(foundSqLite3DataTypesById, createdSqLite3DataTypes[0])).toBeTruthy();

		const foundSqLite3DataTypesPageAfterById: SqLite3DataTypes[] = await dao.getSqLite3DataTypesDao().readSqLite3DataTypesByIdPageAfter(createdSqLite3DataTypes[0].id, 9);
		const filteredSqLite3DataTypesPageAfterById: SqLite3DataTypes[] = foundSqLite3DataTypesPageAfterById.filter((entity, index) => {
			return isEqual(entity, createdSqLite3DataTypes[index + 1]);
		});

		expect(filteredSqLite3DataTypesPageAfterById.length).toEqual(9);

		for (const [index, entity] of createdSqLite3DataTypes.entries()) {
			const deleted: number = await dao.getSqLite3DataTypesDao().deleteSqLite3DataTypesById(entity.id);

			expect(deleted).toBeTruthy();
		}
	})
})
