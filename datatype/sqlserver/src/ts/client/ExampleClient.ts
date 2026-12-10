import { isEqual } from 'es-toolkit';

import { SqlServerDataTypes, SqlServerDataTypesInput } from '../model/GraphQLModel.js';
import { createSqlServerDataTypes, deleteSqlServerDataTypesById, readSqlServerDataTypesById, readSqlServerDataTypesByPage, readSqlServerDataTypesCount, updateSqlServerDataTypes } from '../client/EntityClient.js';
import { copySqlServerDataTypesInput, createSqlServerDataTypesInput, randomBoolean, randomDecimal, randomFixed, randomFixedString, randomFloat, randomInteger, randomString, randomTiny } from '../test/TestData.js';

import ISqlServerDataTypesDao from '../server/dao/ISqlServerDataTypesDao.js';


import AppContext, { IAppContext } from '../server/AppContext.js';
import { IDao } from '../server/dao/IDao.js';

const appContext: IAppContext = await AppContext.getInstance();
const dao = appContext.daoManager.getDao();

async function testSqlServerDataTypes(dao: IDao) {
	const max: number = 10;
	const sqlServerDataTypesDao: ISqlServerDataTypesDao = dao.getSqlServerDataTypesDao();
	const initialCount: number = await sqlServerDataTypesDao.readSqlServerDataTypesCount();
	const createdSqlServerDataTypes: SqlServerDataTypes[] = [];

	for (const _ of Array(max)) {
		const sqlServerDataTypesInput: SqlServerDataTypesInput = createSqlServerDataTypesInput();
		const sqlServerDataTypes = await sqlServerDataTypesDao.createSqlServerDataTypes(sqlServerDataTypesInput);

		createdSqlServerDataTypes.push(sqlServerDataTypes!);
	}

	const postCreateCount: number = await sqlServerDataTypesDao.readSqlServerDataTypesCount();

	if (!(postCreateCount >= initialCount + 1)) {
		throw new Error("Number of SqlServerDataTypes entities should be greater than " + (initialCount + 1));
	}

	const pagedSqlServerDataTypes: SqlServerDataTypes[] = await dao.getSqlServerDataTypesDao().readSqlServerDataTypesByPage(initialCount, 1, []);

	if (!(pagedSqlServerDataTypes.length > 0)) {
		throw new Error("Number of SqlServerDataTypes entities should be greater than 0");
	}

	const foundSqlServerDataTypesById: SqlServerDataTypes | null = await dao.getSqlServerDataTypesDao().readSqlServerDataTypesById(createdSqlServerDataTypes[0].id);

	if (!foundSqlServerDataTypesById) {
		throw new Error("Cannot find SqlServerDataTypes");
	}

	if (!isEqual(foundSqlServerDataTypesById, createdSqlServerDataTypes[0])) {
		throw new Error("Cannot find SqlServerDataTypes");
	}

	const foundSqlServerDataTypesPageAfterById: SqlServerDataTypes[] = await dao.getSqlServerDataTypesDao().readSqlServerDataTypesByIdPageAfter(createdSqlServerDataTypes[0].id, 9);
	const filteredSqlServerDataTypesPageAfterById: SqlServerDataTypes[] = foundSqlServerDataTypesPageAfterById.filter((entity, index) => {
		return isEqual(entity, createdSqlServerDataTypes[index + 1]);
	});

	if (!(filteredSqlServerDataTypesPageAfterById.length == 9)) {
		throw new Error("Cannot find SqlServerDataTypes");
	}

	for (const [index, entity] of createdSqlServerDataTypes.entries()) {
		const deleted: number = await dao.getSqlServerDataTypesDao().deleteSqlServerDataTypesById(entity.id);

		if (!deleted) {
			throw new Error("Cannot delete SqlServerDataTypes");
		}
	}
}

type DAOFunction = (dao: IDao) => Promise<void>;

const daoFunctions: DAOFunction[] = [
	testSqlServerDataTypes
];
try {
	for (const daoFunction of daoFunctions) {
		console.log(`Calling ${daoFunction.name}`);
		await daoFunction(dao);
	}

	console.log("\nNo DAO Errors");
}
catch (e: any) {
	console.log("DAO Error:" + e.message);
}
async function testSqlServerDataTypesById(url: string) {
	const initialCount: number = await readSqlServerDataTypesCount(url, []);
	const sqlServerDataTypesInput: SqlServerDataTypesInput = createSqlServerDataTypesInput();
	const createdSqlServerDataTypes: SqlServerDataTypes | undefined = await createSqlServerDataTypes(url, sqlServerDataTypesInput, []);

	if (!createdSqlServerDataTypes) {
		throw new Error("Cannot create SqlServerDataTypes");
	}

	const postCreateCount: number = await readSqlServerDataTypesCount(url, []);

	if (!(postCreateCount >= initialCount + 1)) {
		throw new Error("Number of SqlServerDataTypes entities should be greater than " + (initialCount + 1));
	}

	const pagedSqlServerDataTypes: SqlServerDataTypes[] = await readSqlServerDataTypesByPage(url, initialCount, 1, [], []);

	if (!(pagedSqlServerDataTypes.length > 0)) {
		throw new Error("Number of SqlServerDataTypes entities should be greater than 0");
	}

	const foundSqlServerDataTypesById: SqlServerDataTypes | undefined = await readSqlServerDataTypesById(url, createdSqlServerDataTypes.id, []);

	if (!foundSqlServerDataTypesById) {
		throw new Error("Cannot find SqlServerDataTypes");
	}

	if (!isEqual(foundSqlServerDataTypesById, createdSqlServerDataTypes)) {
		throw new Error("Cannot find SqlServerDataTypes");
	}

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

	const deleted: boolean = await deleteSqlServerDataTypesById(url, createdSqlServerDataTypes.id, []);

	if (!deleted) {
		throw new Error("Cannot delete SqlServerDataTypes");
	}
}

type APIFunction = (url: string) => Promise<void>;

const apiFunctions: APIFunction[] = [
	testSqlServerDataTypesById
];
const url: string = "http://127.0.0.1:6080/api";

try {
	for (const apiFunction of apiFunctions) {
		console.log(`Calling ${apiFunction.name}`);
		await apiFunction(url);
	}

	console.log("\nNo API Errors");
}
catch (e: any) {
	console.log("API Error:" + e.message);
}

