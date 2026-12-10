import { afterAll, beforeAll, describe, expect, test } from '@jest/globals';
import http from 'http';
import { isEqual } from 'es-toolkit';

import { SqlServerDataTypes, SqlServerDataTypesInput } from '../model/GraphQLModel.js';
import { createSqlServerDataTypes, deleteSqlServerDataTypesById, readSqlServerDataTypesById, readSqlServerDataTypesByPage, readSqlServerDataTypesCount, updateSqlServerDataTypes } from '../client/EntityClient.js';
import { copySqlServerDataTypesInput, createSqlServerDataTypesInput, randomBoolean, randomDecimal, randomFixed, randomFixedString, randomFloat, randomInteger, randomString, randomTiny } from '../test/TestData.js';

import ISqlServerDataTypesDao from '../server/dao/ISqlServerDataTypesDao.js';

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

function compareSqlServerDataTypes(sqlServerDataTypesInput: SqlServerDataTypesInput, sqlServerDataTypes: SqlServerDataTypes) {
	expect(sqlServerDataTypes.fieldBigint).toEqual(sqlServerDataTypesInput.fieldBigint);
	expect(sqlServerDataTypes.fieldBit).toEqual(sqlServerDataTypesInput.fieldBit);
	expect(sqlServerDataTypes.fieldChar).toEqual(sqlServerDataTypesInput.fieldChar);
	expect(sqlServerDataTypes.fieldDate.toDateString()).toEqual(sqlServerDataTypesInput.fieldDate.toDateString());
	expect(sqlServerDataTypes.fieldDatetime.toDateString()).toEqual(sqlServerDataTypesInput.fieldDatetime.toDateString());
	expect(sqlServerDataTypes.fieldDatetime2.toDateString()).toEqual(sqlServerDataTypesInput.fieldDatetime2.toDateString());
	expect(sqlServerDataTypes.fieldDatetimeoffset.toDateString()).toEqual(sqlServerDataTypesInput.fieldDatetimeoffset.toDateString());
	expect(sqlServerDataTypes.fieldDec).toBeCloseTo(sqlServerDataTypesInput.fieldDec);
	expect(sqlServerDataTypes.fieldDecimal).toBeCloseTo(sqlServerDataTypesInput.fieldDecimal);
	expect(sqlServerDataTypes.fieldGeography).toEqual(sqlServerDataTypesInput.fieldGeography);
	expect(sqlServerDataTypes.fieldGeometry).toEqual(sqlServerDataTypesInput.fieldGeometry);
	expect(sqlServerDataTypes.fieldImage).toEqual(sqlServerDataTypesInput.fieldImage);
	expect(sqlServerDataTypes.fieldInt).toEqual(sqlServerDataTypesInput.fieldInt);
	expect(sqlServerDataTypes.fieldMoney).toBeCloseTo(sqlServerDataTypesInput.fieldMoney);
	expect(sqlServerDataTypes.fieldNchar).toEqual(sqlServerDataTypesInput.fieldNchar);
	expect(sqlServerDataTypes.fieldNumeric).toBeCloseTo(sqlServerDataTypesInput.fieldNumeric);
	expect(sqlServerDataTypes.fieldNtext).toEqual(sqlServerDataTypesInput.fieldNtext);
	expect(sqlServerDataTypes.fieldNvarchar).toEqual(sqlServerDataTypesInput.fieldNvarchar);
	expect(sqlServerDataTypes.fieldSmalldatetime.toDateString()).toEqual(sqlServerDataTypesInput.fieldSmalldatetime.toDateString());
	expect(sqlServerDataTypes.fieldSmallint).toEqual(sqlServerDataTypesInput.fieldSmallint);
	expect(sqlServerDataTypes.fieldSmallmoney).toBeCloseTo(sqlServerDataTypesInput.fieldSmallmoney);
	expect(sqlServerDataTypes.fieldText).toEqual(sqlServerDataTypesInput.fieldText);
	expect(sqlServerDataTypes.fieldTime).toEqual(sqlServerDataTypesInput.fieldTime);
	expect(sqlServerDataTypes.fieldTinyint).toEqual(sqlServerDataTypesInput.fieldTinyint);
	expect(sqlServerDataTypes.fieldUniqueidentifier.toUpperCase()).toEqual(sqlServerDataTypesInput.fieldUniqueidentifier.toUpperCase());
	expect(sqlServerDataTypes.fieldVarchar).toEqual(sqlServerDataTypesInput.fieldVarchar);
	expect(sqlServerDataTypes.fieldXml).toEqual(sqlServerDataTypesInput.fieldXml);
	expect(sqlServerDataTypes.fieldFloat).toBeCloseTo(sqlServerDataTypesInput.fieldFloat);
	expect(sqlServerDataTypes.fieldReal).toBeCloseTo(sqlServerDataTypesInput.fieldReal);
}

describe("API Tests", () => {
	const url: string = "http://127.0.0.1:9000/api";

	test("Test SqlServerDataTypes.readSqlServerDataTypesById", async () => {
		const initialCount: number = await readSqlServerDataTypesCount(url, []);
		const sqlServerDataTypesInput: SqlServerDataTypesInput = createSqlServerDataTypesInput();
		const createdSqlServerDataTypes: SqlServerDataTypes | undefined = await createSqlServerDataTypes(url, sqlServerDataTypesInput, []);

		if (!createdSqlServerDataTypes) {
			throw new Error("Cannot create SqlServerDataTypes");
		}

		compareSqlServerDataTypes(sqlServerDataTypesInput, createdSqlServerDataTypes);

		const postCreateCount: number = await readSqlServerDataTypesCount(url, []);

		expect(postCreateCount).toBeGreaterThanOrEqual(initialCount + 1);

		const pagedSqlServerDataTypes: SqlServerDataTypes[] = await readSqlServerDataTypesByPage(url, initialCount, 1, [], []);

		expect(pagedSqlServerDataTypes.length).toBeGreaterThan(0);

		const foundSqlServerDataTypesById: SqlServerDataTypes | undefined = await readSqlServerDataTypesById(url, createdSqlServerDataTypes.id, []);

		if (!foundSqlServerDataTypesById) {
			throw new Error("Cannot find SqlServerDataTypes");
		}

		expect(isEqual(foundSqlServerDataTypesById, createdSqlServerDataTypes)).toBeTruthy();

		const changeSqlServerDataTypes: SqlServerDataTypesInput = copySqlServerDataTypesInput(createdSqlServerDataTypes);

		changeSqlServerDataTypes.fieldBit = randomBoolean();
		changeSqlServerDataTypes.fieldChar = randomFixedString(100);
		changeSqlServerDataTypes.fieldDec = randomFixed(5, 2);
		changeSqlServerDataTypes.fieldDecimal = randomFixed(5, 2);
		changeSqlServerDataTypes.fieldInt = randomInteger();
		changeSqlServerDataTypes.fieldNchar = randomFixedString(100);
		changeSqlServerDataTypes.fieldNumeric = randomFixed(6, 3);
		changeSqlServerDataTypes.fieldNtext = randomString();
		changeSqlServerDataTypes.fieldNvarchar = randomFixedString(255);
		changeSqlServerDataTypes.fieldSmallint = randomInteger();
		changeSqlServerDataTypes.fieldText = randomString();
		changeSqlServerDataTypes.fieldTinyint = randomTiny();
		changeSqlServerDataTypes.fieldVarchar = randomFixedString(255);
		changeSqlServerDataTypes.fieldFloat = randomFloat();
		changeSqlServerDataTypes.fieldReal = randomFloat();

		const updatedSqlServerDataTypes: SqlServerDataTypes | undefined = await updateSqlServerDataTypes(url, changeSqlServerDataTypes, []);

		if (!updatedSqlServerDataTypes) {
			throw new Error("Cannot update SqlServerDataTypes");
		}

		compareSqlServerDataTypes(changeSqlServerDataTypes, updatedSqlServerDataTypes);

		const deleted: boolean = await deleteSqlServerDataTypesById(url, createdSqlServerDataTypes.id, []);

		expect(deleted).toBeTruthy();
	})

})
describe("DAO Tests", () => {
	test("Test SqlServerDataTypes", async () => {
		const max: number = 10;
		const sqlServerDataTypesDao: ISqlServerDataTypesDao = dao.getSqlServerDataTypesDao();
		const initialCount: number = await sqlServerDataTypesDao.readSqlServerDataTypesCount();
		const createdSqlServerDataTypes: SqlServerDataTypes[] = [];

		for (const _ of Array(max)) {
			const sqlServerDataTypesInput: SqlServerDataTypesInput = createSqlServerDataTypesInput();
			const sqlServerDataTypes = await sqlServerDataTypesDao.createSqlServerDataTypes(sqlServerDataTypesInput);

			expect(sqlServerDataTypes).not.toBeNull();

			createdSqlServerDataTypes.push(sqlServerDataTypes!);
		}

		const postCreateCount: number = await sqlServerDataTypesDao.readSqlServerDataTypesCount();

		expect(postCreateCount).toBeGreaterThanOrEqual(initialCount + max);

		const pagedSqlServerDataTypes: SqlServerDataTypes[] = await dao.getSqlServerDataTypesDao().readSqlServerDataTypesByPage(initialCount, 1, []);

		expect(pagedSqlServerDataTypes.length).toBeGreaterThan(0);

		const foundSqlServerDataTypesById: SqlServerDataTypes | null = await dao.getSqlServerDataTypesDao().readSqlServerDataTypesById(createdSqlServerDataTypes[0].id);

		if (!foundSqlServerDataTypesById) {
			throw new Error("Cannot find SqlServerDataTypes");
		}

		expect(isEqual(foundSqlServerDataTypesById, createdSqlServerDataTypes[0])).toBeTruthy();

		const foundSqlServerDataTypesPageAfterById: SqlServerDataTypes[] = await dao.getSqlServerDataTypesDao().readSqlServerDataTypesByIdPageAfter(createdSqlServerDataTypes[0].id, 9);
		const filteredSqlServerDataTypesPageAfterById: SqlServerDataTypes[] = foundSqlServerDataTypesPageAfterById.filter((entity, index) => {
			return isEqual(entity, createdSqlServerDataTypes[index + 1]);
		});

		expect(filteredSqlServerDataTypesPageAfterById.length).toEqual(9);

		for (const [index, entity] of createdSqlServerDataTypes.entries()) {
			const deleted: number = await dao.getSqlServerDataTypesDao().deleteSqlServerDataTypesById(entity.id);

			expect(deleted).toBeTruthy();
		}
	})
})
