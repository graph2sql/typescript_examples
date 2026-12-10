import { afterAll, beforeAll, describe, expect, test } from '@jest/globals';
import http from 'http';
import { isEqual } from 'es-toolkit';

import { MariaDbDataTypes, MariaDbDataTypesInput } from '../model/GraphQLModel.js';
import { createMariaDbDataTypes, deleteMariaDbDataTypesById, readMariaDbDataTypesById, readMariaDbDataTypesByPage, readMariaDbDataTypesCount, updateMariaDbDataTypes } from '../client/EntityClient.js';
import { copyMariaDbDataTypesInput, createMariaDbDataTypesInput, randomBoolean, randomDecimal, randomFixed, randomFixedString, randomFloat, randomInteger, randomString, randomTiny } from '../test/TestData.js';

import IMariaDbDataTypesDao from '../server/dao/IMariaDbDataTypesDao.js';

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

function compareMariaDbDataTypes(mariaDbDataTypesInput: MariaDbDataTypesInput, mariaDbDataTypes: MariaDbDataTypes) {
	expect(mariaDbDataTypes.fieldBigint).toEqual(mariaDbDataTypesInput.fieldBigint);
	expect(mariaDbDataTypes.fieldBit).toEqual(mariaDbDataTypesInput.fieldBit);
	expect(mariaDbDataTypes.fieldBlob).toEqual(mariaDbDataTypesInput.fieldBlob);
	expect(mariaDbDataTypes.fieldBool).toEqual(mariaDbDataTypesInput.fieldBool);
	expect(mariaDbDataTypes.fieldBoolean).toEqual(mariaDbDataTypesInput.fieldBoolean);
	expect(mariaDbDataTypes.fieldChar).toEqual(mariaDbDataTypesInput.fieldChar);
	expect(mariaDbDataTypes.fieldDate.toDateString()).toEqual(mariaDbDataTypesInput.fieldDate.toDateString());
	expect(mariaDbDataTypes.fieldDatetime.toDateString()).toEqual(mariaDbDataTypesInput.fieldDatetime.toDateString());
	expect(mariaDbDataTypes.fieldDec).toBeCloseTo(mariaDbDataTypesInput.fieldDec);
	expect(mariaDbDataTypes.fieldDecimal).toBeCloseTo(mariaDbDataTypesInput.fieldDecimal);
	expect(mariaDbDataTypes.fieldDouble).toBeCloseTo(mariaDbDataTypesInput.fieldDouble);
	expect(mariaDbDataTypes.fieldDoubleprecision).toBeCloseTo(mariaDbDataTypesInput.fieldDoubleprecision);
	expect(mariaDbDataTypes.fieldEnum).toEqual(mariaDbDataTypesInput.fieldEnum);
	expect(mariaDbDataTypes.fieldFixed).toBeCloseTo(mariaDbDataTypesInput.fieldFixed);
	expect(mariaDbDataTypes.fieldFloat).toBeCloseTo(mariaDbDataTypesInput.fieldFloat);
	expect(mariaDbDataTypes.fieldGeomcollection).toEqual(mariaDbDataTypesInput.fieldGeomcollection);
	expect(mariaDbDataTypes.fieldGeometry).toEqual(mariaDbDataTypesInput.fieldGeometry);
	expect(mariaDbDataTypes.fieldGeometrycollection).toEqual(mariaDbDataTypesInput.fieldGeometrycollection);
	expect(mariaDbDataTypes.fieldInet4).toEqual(mariaDbDataTypesInput.fieldInet4);
	expect(mariaDbDataTypes.fieldInet6).toEqual(mariaDbDataTypesInput.fieldInet6);
	expect(mariaDbDataTypes.fieldInt).toEqual(mariaDbDataTypesInput.fieldInt);
	expect(mariaDbDataTypes.fieldInteger).toEqual(mariaDbDataTypesInput.fieldInteger);
	expect(mariaDbDataTypes.fieldJson).toEqual(mariaDbDataTypesInput.fieldJson);
	expect(mariaDbDataTypes.fieldLinestring).toEqual(mariaDbDataTypesInput.fieldLinestring);
	expect(mariaDbDataTypes.fieldLongblob).toEqual(mariaDbDataTypesInput.fieldLongblob);
	expect(mariaDbDataTypes.fieldLongtext).toEqual(mariaDbDataTypesInput.fieldLongtext);
	expect(mariaDbDataTypes.fieldMediumblob).toEqual(mariaDbDataTypesInput.fieldMediumblob);
	expect(mariaDbDataTypes.fieldMediumint).toEqual(mariaDbDataTypesInput.fieldMediumint);
	expect(mariaDbDataTypes.fieldMediumtext).toEqual(mariaDbDataTypesInput.fieldMediumtext);
	expect(mariaDbDataTypes.fieldMultilinestring).toEqual(mariaDbDataTypesInput.fieldMultilinestring);
	expect(mariaDbDataTypes.fieldMultipoint).toEqual(mariaDbDataTypesInput.fieldMultipoint);
	expect(mariaDbDataTypes.fieldMultipolygon).toEqual(mariaDbDataTypesInput.fieldMultipolygon);
	expect(mariaDbDataTypes.fieldNationalchar).toEqual(mariaDbDataTypesInput.fieldNationalchar);
	expect(mariaDbDataTypes.fieldNationalvarchar).toEqual(mariaDbDataTypesInput.fieldNationalvarchar);
	expect(mariaDbDataTypes.fieldNchar).toEqual(mariaDbDataTypesInput.fieldNchar);
	expect(mariaDbDataTypes.fieldNumeric).toBeCloseTo(mariaDbDataTypesInput.fieldNumeric);
	expect(mariaDbDataTypes.fieldNvarchar).toEqual(mariaDbDataTypesInput.fieldNvarchar);
	expect(mariaDbDataTypes.fieldPoint).toEqual(mariaDbDataTypesInput.fieldPoint);
	expect(mariaDbDataTypes.fieldPolygon).toEqual(mariaDbDataTypesInput.fieldPolygon);
	expect(mariaDbDataTypes.fieldReal).toBeCloseTo(mariaDbDataTypesInput.fieldReal);
	expect(mariaDbDataTypes.fieldSet.length).toEqual(mariaDbDataTypesInput.fieldSet.length);

	for (let fieldSetCount = 0; fieldSetCount < mariaDbDataTypes.fieldSet.length; fieldSetCount++) {
		expect(mariaDbDataTypes.fieldSet[fieldSetCount]).toEqual(mariaDbDataTypesInput.fieldSet[fieldSetCount]);
	}
	expect(mariaDbDataTypes.fieldSmallint).toEqual(mariaDbDataTypesInput.fieldSmallint);
	expect(mariaDbDataTypes.fieldText).toEqual(mariaDbDataTypesInput.fieldText);
	expect(mariaDbDataTypes.fieldTime).toEqual(mariaDbDataTypesInput.fieldTime);
	expect(mariaDbDataTypes.fieldTimestamp.toDateString()).toEqual(mariaDbDataTypesInput.fieldTimestamp.toDateString());
	expect(mariaDbDataTypes.fieldTinyblob).toEqual(mariaDbDataTypesInput.fieldTinyblob);
	expect(mariaDbDataTypes.fieldTinyint).toEqual(mariaDbDataTypesInput.fieldTinyint);
	expect(mariaDbDataTypes.fieldTinytext).toEqual(mariaDbDataTypesInput.fieldTinytext);
	expect(mariaDbDataTypes.fieldVarchar).toEqual(mariaDbDataTypesInput.fieldVarchar);
	expect(mariaDbDataTypes.fieldYear).toEqual(mariaDbDataTypesInput.fieldYear);
	expect(mariaDbDataTypes.fieldUuid).toEqual(mariaDbDataTypesInput.fieldUuid);
}

describe("API Tests", () => {
	const url: string = "http://127.0.0.1:9000/api";

	test("Test MariaDbDataTypes.readMariaDbDataTypesById", async () => {
		const initialCount: number = await readMariaDbDataTypesCount(url, []);
		const mariaDbDataTypesInput: MariaDbDataTypesInput = createMariaDbDataTypesInput();
		const createdMariaDbDataTypes: MariaDbDataTypes | undefined = await createMariaDbDataTypes(url, mariaDbDataTypesInput, []);

		if (!createdMariaDbDataTypes) {
			throw new Error("Cannot create MariaDbDataTypes");
		}

		compareMariaDbDataTypes(mariaDbDataTypesInput, createdMariaDbDataTypes);

		const postCreateCount: number = await readMariaDbDataTypesCount(url, []);

		expect(postCreateCount).toBeGreaterThanOrEqual(initialCount + 1);

		const pagedMariaDbDataTypes: MariaDbDataTypes[] = await readMariaDbDataTypesByPage(url, initialCount, 1, [], []);

		expect(pagedMariaDbDataTypes.length).toBeGreaterThan(0);

		const foundMariaDbDataTypesById: MariaDbDataTypes | undefined = await readMariaDbDataTypesById(url, createdMariaDbDataTypes.id, []);

		if (!foundMariaDbDataTypesById) {
			throw new Error("Cannot find MariaDbDataTypes");
		}

		expect(isEqual(foundMariaDbDataTypesById, createdMariaDbDataTypes)).toBeTruthy();

		const changeMariaDbDataTypes: MariaDbDataTypesInput = copyMariaDbDataTypesInput(createdMariaDbDataTypes);

		changeMariaDbDataTypes.fieldBool = randomBoolean();
		changeMariaDbDataTypes.fieldBoolean = randomBoolean();
		changeMariaDbDataTypes.fieldChar = randomFixedString(100);
		changeMariaDbDataTypes.fieldDec = randomFixed(5, 2);
		changeMariaDbDataTypes.fieldDecimal = randomFixed(5, 2);
		changeMariaDbDataTypes.fieldDouble = randomFixed(6, 3);
		changeMariaDbDataTypes.fieldDoubleprecision = randomFixed(6, 3);
		changeMariaDbDataTypes.fieldFixed = randomFixed(5, 2);
		changeMariaDbDataTypes.fieldFloat = randomFixed(6, 3);
		changeMariaDbDataTypes.fieldInt = randomInteger();
		changeMariaDbDataTypes.fieldInteger = randomInteger();
		changeMariaDbDataTypes.fieldJson = randomString();
		changeMariaDbDataTypes.fieldLongtext = randomString();
		changeMariaDbDataTypes.fieldMediumint = randomInteger();
		changeMariaDbDataTypes.fieldMediumtext = randomString();
		changeMariaDbDataTypes.fieldNationalchar = randomFixedString(100);
		changeMariaDbDataTypes.fieldNationalvarchar = randomFixedString(255);
		changeMariaDbDataTypes.fieldNchar = randomFixedString(100);
		changeMariaDbDataTypes.fieldNumeric = randomFixed(5, 2);
		changeMariaDbDataTypes.fieldNvarchar = randomFixedString(255);
		changeMariaDbDataTypes.fieldReal = randomFixed(6, 3);
		changeMariaDbDataTypes.fieldSmallint = randomInteger();
		changeMariaDbDataTypes.fieldText = randomString();
		changeMariaDbDataTypes.fieldTinyint = randomTiny();
		changeMariaDbDataTypes.fieldTinytext = randomString();
		changeMariaDbDataTypes.fieldVarchar = randomFixedString(255);
		changeMariaDbDataTypes.fieldUuid = randomFixedString(255);

		const updatedMariaDbDataTypes: MariaDbDataTypes | undefined = await updateMariaDbDataTypes(url, changeMariaDbDataTypes, []);

		if (!updatedMariaDbDataTypes) {
			throw new Error("Cannot update MariaDbDataTypes");
		}

		compareMariaDbDataTypes(changeMariaDbDataTypes, updatedMariaDbDataTypes);

		const deleted: boolean = await deleteMariaDbDataTypesById(url, createdMariaDbDataTypes.id, []);

		expect(deleted).toBeTruthy();
	})

})
describe("DAO Tests", () => {
	test("Test MariaDbDataTypes", async () => {
		const max: number = 10;
		const mariaDbDataTypesDao: IMariaDbDataTypesDao = dao.getMariaDbDataTypesDao();
		const initialCount: number = await mariaDbDataTypesDao.readMariaDbDataTypesCount();
		const createdMariaDbDataTypes: MariaDbDataTypes[] = [];

		for (const _ of Array(max)) {
			const mariaDbDataTypesInput: MariaDbDataTypesInput = createMariaDbDataTypesInput();
			const mariaDbDataTypes = await mariaDbDataTypesDao.createMariaDbDataTypes(mariaDbDataTypesInput);

			expect(mariaDbDataTypes).not.toBeNull();

			createdMariaDbDataTypes.push(mariaDbDataTypes!);
		}

		const postCreateCount: number = await mariaDbDataTypesDao.readMariaDbDataTypesCount();

		expect(postCreateCount).toBeGreaterThanOrEqual(initialCount + max);

		const pagedMariaDbDataTypes: MariaDbDataTypes[] = await dao.getMariaDbDataTypesDao().readMariaDbDataTypesByPage(initialCount, 1, []);

		expect(pagedMariaDbDataTypes.length).toBeGreaterThan(0);

		const foundMariaDbDataTypesById: MariaDbDataTypes | null = await dao.getMariaDbDataTypesDao().readMariaDbDataTypesById(createdMariaDbDataTypes[0].id);

		if (!foundMariaDbDataTypesById) {
			throw new Error("Cannot find MariaDbDataTypes");
		}

		expect(isEqual(foundMariaDbDataTypesById, createdMariaDbDataTypes[0])).toBeTruthy();

		const foundMariaDbDataTypesPageAfterById: MariaDbDataTypes[] = await dao.getMariaDbDataTypesDao().readMariaDbDataTypesByIdPageAfter(createdMariaDbDataTypes[0].id, 9);
		const filteredMariaDbDataTypesPageAfterById: MariaDbDataTypes[] = foundMariaDbDataTypesPageAfterById.filter((entity, index) => {
			return isEqual(entity, createdMariaDbDataTypes[index + 1]);
		});

		expect(filteredMariaDbDataTypesPageAfterById.length).toEqual(9);

		for (const [index, entity] of createdMariaDbDataTypes.entries()) {
			const deleted: number = await dao.getMariaDbDataTypesDao().deleteMariaDbDataTypesById(entity.id);

			expect(deleted).toBeTruthy();
		}
	})
})
