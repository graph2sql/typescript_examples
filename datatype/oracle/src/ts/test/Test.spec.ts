import { afterAll, beforeAll, describe, expect, test } from '@jest/globals';
import http from 'http';
import { isEqual } from 'es-toolkit';

import { OracleDataTypes, OracleDataTypesInput } from '../model/GraphQLModel.js';
import { createOracleDataTypes, deleteOracleDataTypesById, readOracleDataTypesById, readOracleDataTypesByPage, readOracleDataTypesCount, updateOracleDataTypes } from '../client/EntityClient.js';
import { copyOracleDataTypesInput, createOracleDataTypesInput, randomBoolean, randomDecimal, randomFixed, randomFixedString, randomFloat, randomInteger, randomString, randomTiny } from '../test/TestData.js';

import IOracleDataTypesDao from '../server/dao/IOracleDataTypesDao.js';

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

function compareOracleDataTypes(oracleDataTypesInput: OracleDataTypesInput, oracleDataTypes: OracleDataTypes) {
	expect(oracleDataTypes.fieldBoolean).toEqual(oracleDataTypesInput.fieldBoolean);
	expect(oracleDataTypes.fieldBlob).toEqual(oracleDataTypesInput.fieldBlob);
	expect(oracleDataTypes.fieldChar).toEqual(oracleDataTypesInput.fieldChar);
	expect(oracleDataTypes.fieldClob).toEqual(oracleDataTypesInput.fieldClob);
	expect(oracleDataTypes.fieldDate.toDateString()).toEqual(oracleDataTypesInput.fieldDate.toDateString());
	expect(oracleDataTypes.fieldDec).toBeCloseTo(oracleDataTypesInput.fieldDec);
	expect(oracleDataTypes.fieldDecimal).toBeCloseTo(oracleDataTypesInput.fieldDecimal);
	expect(oracleDataTypes.fieldDoublePrecision).toBeCloseTo(oracleDataTypesInput.fieldDoublePrecision);
	expect(oracleDataTypes.fieldFloat).toBeCloseTo(oracleDataTypesInput.fieldFloat);
	expect(oracleDataTypes.fieldInt).toEqual(oracleDataTypesInput.fieldInt);
	expect(oracleDataTypes.fieldInteger).toEqual(oracleDataTypesInput.fieldInteger);
	expect(oracleDataTypes.fieldNChar).toEqual(oracleDataTypesInput.fieldNChar);
	expect(oracleDataTypes.fieldNClob).toEqual(oracleDataTypesInput.fieldNClob);
	expect(oracleDataTypes.fieldNumber).toEqual(oracleDataTypesInput.fieldNumber);
	expect(oracleDataTypes.fieldNumeric).toBeCloseTo(oracleDataTypesInput.fieldNumeric);
	expect(oracleDataTypes.fieldNVarChar2).toEqual(oracleDataTypesInput.fieldNVarChar2);
	expect(oracleDataTypes.fieldReal).toBeCloseTo(oracleDataTypesInput.fieldReal);
	expect(oracleDataTypes.fieldSmallInt).toEqual(oracleDataTypesInput.fieldSmallInt);
	expect(oracleDataTypes.fieldTimestamp.toDateString()).toEqual(oracleDataTypesInput.fieldTimestamp.toDateString());
	expect(oracleDataTypes.fieldTimestampWithLocalTimeZone.toDateString()).toEqual(oracleDataTypesInput.fieldTimestampWithLocalTimeZone.toDateString());
	expect(oracleDataTypes.fieldTimestampWithTimeZone).toEqual(oracleDataTypesInput.fieldTimestampWithTimeZone);
	expect(oracleDataTypes.fieldVarChar2).toEqual(oracleDataTypesInput.fieldVarChar2);
}

describe("API Tests", () => {
	const url: string = "http://127.0.0.1:9000/api";

	test("Test OracleDataTypes.readOracleDataTypesById", async () => {
		const initialCount: number = await readOracleDataTypesCount(url, []);
		const oracleDataTypesInput: OracleDataTypesInput = createOracleDataTypesInput();
		const createdOracleDataTypes: OracleDataTypes | undefined = await createOracleDataTypes(url, oracleDataTypesInput, []);

		if (!createdOracleDataTypes) {
			throw new Error("Cannot create OracleDataTypes");
		}

		compareOracleDataTypes(oracleDataTypesInput, createdOracleDataTypes);

		const postCreateCount: number = await readOracleDataTypesCount(url, []);

		expect(postCreateCount).toBeGreaterThanOrEqual(initialCount + 1);

		const pagedOracleDataTypes: OracleDataTypes[] = await readOracleDataTypesByPage(url, initialCount, 1, [], []);

		expect(pagedOracleDataTypes.length).toBeGreaterThan(0);

		const foundOracleDataTypesById: OracleDataTypes | undefined = await readOracleDataTypesById(url, createdOracleDataTypes.id, []);

		if (!foundOracleDataTypesById) {
			throw new Error("Cannot find OracleDataTypes");
		}

		expect(isEqual(foundOracleDataTypesById, createdOracleDataTypes)).toBeTruthy();

		const changeOracleDataTypes: OracleDataTypesInput = copyOracleDataTypesInput(createdOracleDataTypes);

		changeOracleDataTypes.fieldBoolean = randomBoolean();
		changeOracleDataTypes.fieldChar = randomFixedString(100);
		changeOracleDataTypes.fieldClob = randomString();
		changeOracleDataTypes.fieldDec = randomFixed(5, 2);
		changeOracleDataTypes.fieldDecimal = randomFixed(5, 2);
		changeOracleDataTypes.fieldDoublePrecision = randomFloat();
		changeOracleDataTypes.fieldFloat = randomFloat();
		changeOracleDataTypes.fieldInt = randomInteger();
		changeOracleDataTypes.fieldInteger = randomInteger();
		changeOracleDataTypes.fieldNChar = randomFixedString(100);
		changeOracleDataTypes.fieldNClob = randomString();
		changeOracleDataTypes.fieldNumber = randomInteger();
		changeOracleDataTypes.fieldNumeric = randomFixed(6, 3);
		changeOracleDataTypes.fieldNVarChar2 = randomFixedString(255);
		changeOracleDataTypes.fieldReal = randomFloat();
		changeOracleDataTypes.fieldSmallInt = randomInteger();
		changeOracleDataTypes.fieldVarChar2 = randomFixedString(255);

		const updatedOracleDataTypes: OracleDataTypes | undefined = await updateOracleDataTypes(url, changeOracleDataTypes, []);

		if (!updatedOracleDataTypes) {
			throw new Error("Cannot update OracleDataTypes");
		}

		compareOracleDataTypes(changeOracleDataTypes, updatedOracleDataTypes);

		const deleted: boolean = await deleteOracleDataTypesById(url, createdOracleDataTypes.id, []);

		expect(deleted).toBeTruthy();
	})

})
describe("DAO Tests", () => {
	test("Test OracleDataTypes", async () => {
		const max: number = 10;
		const oracleDataTypesDao: IOracleDataTypesDao = dao.getOracleDataTypesDao();
		const initialCount: number = await oracleDataTypesDao.readOracleDataTypesCount();
		const createdOracleDataTypes: OracleDataTypes[] = [];

		for (const _ of Array(max)) {
			const oracleDataTypesInput: OracleDataTypesInput = createOracleDataTypesInput();
			const oracleDataTypes = await oracleDataTypesDao.createOracleDataTypes(oracleDataTypesInput);

			expect(oracleDataTypes).not.toBeNull();

			createdOracleDataTypes.push(oracleDataTypes!);
		}

		const postCreateCount: number = await oracleDataTypesDao.readOracleDataTypesCount();

		expect(postCreateCount).toBeGreaterThanOrEqual(initialCount + max);

		const pagedOracleDataTypes: OracleDataTypes[] = await dao.getOracleDataTypesDao().readOracleDataTypesByPage(initialCount, 1, []);

		expect(pagedOracleDataTypes.length).toBeGreaterThan(0);

		const foundOracleDataTypesById: OracleDataTypes | null = await dao.getOracleDataTypesDao().readOracleDataTypesById(createdOracleDataTypes[0].id);

		if (!foundOracleDataTypesById) {
			throw new Error("Cannot find OracleDataTypes");
		}

		expect(isEqual(foundOracleDataTypesById, createdOracleDataTypes[0])).toBeTruthy();

		const foundOracleDataTypesPageAfterById: OracleDataTypes[] = await dao.getOracleDataTypesDao().readOracleDataTypesByIdPageAfter(createdOracleDataTypes[0].id, 9);
		const filteredOracleDataTypesPageAfterById: OracleDataTypes[] = foundOracleDataTypesPageAfterById.filter((entity, index) => {
			return isEqual(entity, createdOracleDataTypes[index + 1]);
		});

		expect(filteredOracleDataTypesPageAfterById.length).toEqual(9);

		for (const [index, entity] of createdOracleDataTypes.entries()) {
			const deleted: number = await dao.getOracleDataTypesDao().deleteOracleDataTypesById(entity.id);

			expect(deleted).toBeTruthy();
		}
	})
})
