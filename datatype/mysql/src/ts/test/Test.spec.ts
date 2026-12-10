import { afterAll, beforeAll, describe, expect, test } from '@jest/globals';
import http from 'http';
import { isEqual } from 'es-toolkit';

import { MySqlDataTypes, MySqlDataTypesInput } from '../model/GraphQLModel.js';
import { createMySqlDataTypes, deleteMySqlDataTypesById, readMySqlDataTypesById, readMySqlDataTypesByPage, readMySqlDataTypesCount, updateMySqlDataTypes } from '../client/EntityClient.js';
import { copyMySqlDataTypesInput, createMySqlDataTypesInput, randomBoolean, randomDecimal, randomFixed, randomFixedString, randomFloat, randomInteger, randomString, randomTiny } from '../test/TestData.js';

import IMySqlDataTypesDao from '../server/dao/IMySqlDataTypesDao.js';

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

function compareMySqlDataTypes(mySqlDataTypesInput: MySqlDataTypesInput, mySqlDataTypes: MySqlDataTypes) {
	expect(mySqlDataTypes.fieldBigint).toEqual(mySqlDataTypesInput.fieldBigint);
	expect(mySqlDataTypes.fieldBit).toEqual(mySqlDataTypesInput.fieldBit);
	expect(mySqlDataTypes.fieldBlob).toEqual(mySqlDataTypesInput.fieldBlob);
	expect(mySqlDataTypes.fieldBool).toEqual(mySqlDataTypesInput.fieldBool);
	expect(mySqlDataTypes.fieldBoolean).toEqual(mySqlDataTypesInput.fieldBoolean);
	expect(mySqlDataTypes.fieldChar).toEqual(mySqlDataTypesInput.fieldChar);
	expect(mySqlDataTypes.fieldDate.toDateString()).toEqual(mySqlDataTypesInput.fieldDate.toDateString());
	expect(mySqlDataTypes.fieldDatetime.toDateString()).toEqual(mySqlDataTypesInput.fieldDatetime.toDateString());
	expect(mySqlDataTypes.fieldDec).toBeCloseTo(mySqlDataTypesInput.fieldDec);
	expect(mySqlDataTypes.fieldDecimal).toBeCloseTo(mySqlDataTypesInput.fieldDecimal);
	expect(mySqlDataTypes.fieldDouble).toBeCloseTo(mySqlDataTypesInput.fieldDouble);
	expect(mySqlDataTypes.fieldDoubleprecision).toBeCloseTo(mySqlDataTypesInput.fieldDoubleprecision);
	expect(mySqlDataTypes.fieldEnum).toEqual(mySqlDataTypesInput.fieldEnum);
	expect(mySqlDataTypes.fieldFixed).toBeCloseTo(mySqlDataTypesInput.fieldFixed);
	expect(mySqlDataTypes.fieldFloat).toBeCloseTo(mySqlDataTypesInput.fieldFloat);
	expect(mySqlDataTypes.fieldGeometry).toEqual(mySqlDataTypesInput.fieldGeometry);
	expect(mySqlDataTypes.fieldGeomcollection).toEqual(mySqlDataTypesInput.fieldGeomcollection);
	expect(mySqlDataTypes.fieldGeometrycollection).toEqual(mySqlDataTypesInput.fieldGeometrycollection);
	expect(mySqlDataTypes.fieldInt).toEqual(mySqlDataTypesInput.fieldInt);
	expect(mySqlDataTypes.fieldInteger).toEqual(mySqlDataTypesInput.fieldInteger);
	expect(mySqlDataTypes.fieldJson).toEqual(mySqlDataTypesInput.fieldJson);
	expect(mySqlDataTypes.fieldLinestring).toEqual(mySqlDataTypesInput.fieldLinestring);
	expect(mySqlDataTypes.fieldLongblob).toEqual(mySqlDataTypesInput.fieldLongblob);
	expect(mySqlDataTypes.fieldLongtext).toEqual(mySqlDataTypesInput.fieldLongtext);
	expect(mySqlDataTypes.fieldMediumblob).toEqual(mySqlDataTypesInput.fieldMediumblob);
	expect(mySqlDataTypes.fieldMediumint).toEqual(mySqlDataTypesInput.fieldMediumint);
	expect(mySqlDataTypes.fieldMediumtext).toEqual(mySqlDataTypesInput.fieldMediumtext);
	expect(mySqlDataTypes.fieldMultilinestring).toEqual(mySqlDataTypesInput.fieldMultilinestring);
	expect(mySqlDataTypes.fieldMultipoint).toEqual(mySqlDataTypesInput.fieldMultipoint);
	expect(mySqlDataTypes.fieldMultipolygon).toEqual(mySqlDataTypesInput.fieldMultipolygon);
	expect(mySqlDataTypes.fieldNationalchar).toEqual(mySqlDataTypesInput.fieldNationalchar);
	expect(mySqlDataTypes.fieldNationalvarchar).toEqual(mySqlDataTypesInput.fieldNationalvarchar);
	expect(mySqlDataTypes.fieldNchar).toEqual(mySqlDataTypesInput.fieldNchar);
	expect(mySqlDataTypes.fieldNumeric).toBeCloseTo(mySqlDataTypesInput.fieldNumeric);
	expect(mySqlDataTypes.fieldNvarchar).toEqual(mySqlDataTypesInput.fieldNvarchar);
	expect(mySqlDataTypes.fieldPoint).toEqual(mySqlDataTypesInput.fieldPoint);
	expect(mySqlDataTypes.fieldPolygon).toEqual(mySqlDataTypesInput.fieldPolygon);
	expect(mySqlDataTypes.fieldReal).toBeCloseTo(mySqlDataTypesInput.fieldReal);
	expect(mySqlDataTypes.fieldSmallint).toEqual(mySqlDataTypesInput.fieldSmallint);
	expect(mySqlDataTypes.fieldSet.length).toEqual(mySqlDataTypesInput.fieldSet.length);

	for (let fieldSetCount = 0; fieldSetCount < mySqlDataTypes.fieldSet.length; fieldSetCount++) {
		expect(mySqlDataTypes.fieldSet[fieldSetCount]).toEqual(mySqlDataTypesInput.fieldSet[fieldSetCount]);
	}
	expect(mySqlDataTypes.fieldText).toEqual(mySqlDataTypesInput.fieldText);
	expect(mySqlDataTypes.fieldTime).toEqual(mySqlDataTypesInput.fieldTime);
	expect(mySqlDataTypes.fieldTimestamp.toDateString()).toEqual(mySqlDataTypesInput.fieldTimestamp.toDateString());
	expect(mySqlDataTypes.fieldTinyblob).toEqual(mySqlDataTypesInput.fieldTinyblob);
	expect(mySqlDataTypes.fieldTinyint).toEqual(mySqlDataTypesInput.fieldTinyint);
	expect(mySqlDataTypes.fieldTinytext).toEqual(mySqlDataTypesInput.fieldTinytext);
	expect(mySqlDataTypes.fieldVarchar).toEqual(mySqlDataTypesInput.fieldVarchar);
	expect(mySqlDataTypes.fieldYear).toEqual(mySqlDataTypesInput.fieldYear);
}

describe("API Tests", () => {
	const url: string = "http://127.0.0.1:9000/api";

	test("Test MySqlDataTypes.readMySqlDataTypesById", async () => {
		const initialCount: number = await readMySqlDataTypesCount(url, []);
		const mySqlDataTypesInput: MySqlDataTypesInput = createMySqlDataTypesInput();
		const createdMySqlDataTypes: MySqlDataTypes | undefined = await createMySqlDataTypes(url, mySqlDataTypesInput, []);

		if (!createdMySqlDataTypes) {
			throw new Error("Cannot create MySqlDataTypes");
		}

		compareMySqlDataTypes(mySqlDataTypesInput, createdMySqlDataTypes);

		const postCreateCount: number = await readMySqlDataTypesCount(url, []);

		expect(postCreateCount).toBeGreaterThanOrEqual(initialCount + 1);

		const pagedMySqlDataTypes: MySqlDataTypes[] = await readMySqlDataTypesByPage(url, initialCount, 1, [], []);

		expect(pagedMySqlDataTypes.length).toBeGreaterThan(0);

		const foundMySqlDataTypesById: MySqlDataTypes | undefined = await readMySqlDataTypesById(url, createdMySqlDataTypes.id, []);

		if (!foundMySqlDataTypesById) {
			throw new Error("Cannot find MySqlDataTypes");
		}

		expect(isEqual(foundMySqlDataTypesById, createdMySqlDataTypes)).toBeTruthy();

		const changeMySqlDataTypes: MySqlDataTypesInput = copyMySqlDataTypesInput(createdMySqlDataTypes);

		changeMySqlDataTypes.fieldBool = randomBoolean();
		changeMySqlDataTypes.fieldBoolean = randomBoolean();
		changeMySqlDataTypes.fieldChar = randomFixedString(100);
		changeMySqlDataTypes.fieldDec = randomFixed(5, 2);
		changeMySqlDataTypes.fieldDecimal = randomFixed(5, 2);
		changeMySqlDataTypes.fieldDouble = randomFixed(6, 3);
		changeMySqlDataTypes.fieldDoubleprecision = randomFixed(6, 3);
		changeMySqlDataTypes.fieldFixed = randomFixed(5, 2);
		changeMySqlDataTypes.fieldFloat = randomFixed(6, 3);
		changeMySqlDataTypes.fieldInt = randomInteger();
		changeMySqlDataTypes.fieldInteger = randomInteger();
		changeMySqlDataTypes.fieldLongtext = randomString();
		changeMySqlDataTypes.fieldMediumint = randomInteger();
		changeMySqlDataTypes.fieldMediumtext = randomString();
		changeMySqlDataTypes.fieldNationalchar = randomFixedString(100);
		changeMySqlDataTypes.fieldNationalvarchar = randomFixedString(255);
		changeMySqlDataTypes.fieldNchar = randomFixedString(100);
		changeMySqlDataTypes.fieldNumeric = randomFixed(5, 2);
		changeMySqlDataTypes.fieldNvarchar = randomFixedString(255);
		changeMySqlDataTypes.fieldReal = randomFixed(6, 3);
		changeMySqlDataTypes.fieldSmallint = randomInteger();
		changeMySqlDataTypes.fieldText = randomString();
		changeMySqlDataTypes.fieldTinyint = randomTiny();
		changeMySqlDataTypes.fieldTinytext = randomString();
		changeMySqlDataTypes.fieldVarchar = randomFixedString(255);

		const updatedMySqlDataTypes: MySqlDataTypes | undefined = await updateMySqlDataTypes(url, changeMySqlDataTypes, []);

		if (!updatedMySqlDataTypes) {
			throw new Error("Cannot update MySqlDataTypes");
		}

		compareMySqlDataTypes(changeMySqlDataTypes, updatedMySqlDataTypes);

		const deleted: boolean = await deleteMySqlDataTypesById(url, createdMySqlDataTypes.id, []);

		expect(deleted).toBeTruthy();
	})

})
describe("DAO Tests", () => {
	test("Test MySqlDataTypes", async () => {
		const max: number = 10;
		const mySqlDataTypesDao: IMySqlDataTypesDao = dao.getMySqlDataTypesDao();
		const initialCount: number = await mySqlDataTypesDao.readMySqlDataTypesCount();
		const createdMySqlDataTypes: MySqlDataTypes[] = [];

		for (const _ of Array(max)) {
			const mySqlDataTypesInput: MySqlDataTypesInput = createMySqlDataTypesInput();
			const mySqlDataTypes = await mySqlDataTypesDao.createMySqlDataTypes(mySqlDataTypesInput);

			expect(mySqlDataTypes).not.toBeNull();

			createdMySqlDataTypes.push(mySqlDataTypes!);
		}

		const postCreateCount: number = await mySqlDataTypesDao.readMySqlDataTypesCount();

		expect(postCreateCount).toBeGreaterThanOrEqual(initialCount + max);

		const pagedMySqlDataTypes: MySqlDataTypes[] = await dao.getMySqlDataTypesDao().readMySqlDataTypesByPage(initialCount, 1, []);

		expect(pagedMySqlDataTypes.length).toBeGreaterThan(0);

		const foundMySqlDataTypesById: MySqlDataTypes | null = await dao.getMySqlDataTypesDao().readMySqlDataTypesById(createdMySqlDataTypes[0].id);

		if (!foundMySqlDataTypesById) {
			throw new Error("Cannot find MySqlDataTypes");
		}

		expect(isEqual(foundMySqlDataTypesById, createdMySqlDataTypes[0])).toBeTruthy();

		const foundMySqlDataTypesPageAfterById: MySqlDataTypes[] = await dao.getMySqlDataTypesDao().readMySqlDataTypesByIdPageAfter(createdMySqlDataTypes[0].id, 9);
		const filteredMySqlDataTypesPageAfterById: MySqlDataTypes[] = foundMySqlDataTypesPageAfterById.filter((entity, index) => {
			return isEqual(entity, createdMySqlDataTypes[index + 1]);
		});

		expect(filteredMySqlDataTypesPageAfterById.length).toEqual(9);

		for (const [index, entity] of createdMySqlDataTypes.entries()) {
			const deleted: number = await dao.getMySqlDataTypesDao().deleteMySqlDataTypesById(entity.id);

			expect(deleted).toBeTruthy();
		}
	})
})
