import { isEqual } from 'es-toolkit';

import { MySqlDataTypes, MySqlDataTypesInput } from '../model/GraphQLModel.js';
import { createMySqlDataTypes, deleteMySqlDataTypesById, readMySqlDataTypesById, readMySqlDataTypesByPage, readMySqlDataTypesCount, updateMySqlDataTypes } from '../client/EntityClient.js';
import { copyMySqlDataTypesInput, createMySqlDataTypesInput, randomBoolean, randomDecimal, randomFixed, randomFixedString, randomFloat, randomInteger, randomString, randomTiny } from '../test/TestData.js';

import IMySqlDataTypesDao from '../server/dao/IMySqlDataTypesDao.js';


import AppContext, { IAppContext } from '../server/AppContext.js';
import { IDao } from '../server/dao/IDao.js';

const appContext: IAppContext = await AppContext.getInstance();
const dao = appContext.daoManager.getDao();

async function testMySqlDataTypes(dao: IDao) {
	const max: number = 10;
	const mySqlDataTypesDao: IMySqlDataTypesDao = dao.getMySqlDataTypesDao();
	const initialCount: number = await mySqlDataTypesDao.readMySqlDataTypesCount();
	const createdMySqlDataTypes: MySqlDataTypes[] = [];

	for (const _ of Array(max)) {
		const mySqlDataTypesInput: MySqlDataTypesInput = createMySqlDataTypesInput();
		const mySqlDataTypes = await mySqlDataTypesDao.createMySqlDataTypes(mySqlDataTypesInput);

		createdMySqlDataTypes.push(mySqlDataTypes!);
	}

	const postCreateCount: number = await mySqlDataTypesDao.readMySqlDataTypesCount();

	if (!(postCreateCount >= initialCount + 1)) {
		throw new Error("Number of MySqlDataTypes entities should be greater than " + (initialCount + 1));
	}

	const pagedMySqlDataTypes: MySqlDataTypes[] = await dao.getMySqlDataTypesDao().readMySqlDataTypesByPage(initialCount, 1, []);

	if (!(pagedMySqlDataTypes.length > 0)) {
		throw new Error("Number of MySqlDataTypes entities should be greater than 0");
	}

	const foundMySqlDataTypesById: MySqlDataTypes | null = await dao.getMySqlDataTypesDao().readMySqlDataTypesById(createdMySqlDataTypes[0].id);

	if (!foundMySqlDataTypesById) {
		throw new Error("Cannot find MySqlDataTypes");
	}

	if (!isEqual(foundMySqlDataTypesById, createdMySqlDataTypes[0])) {
		throw new Error("Cannot find MySqlDataTypes");
	}

	const foundMySqlDataTypesPageAfterById: MySqlDataTypes[] = await dao.getMySqlDataTypesDao().readMySqlDataTypesByIdPageAfter(createdMySqlDataTypes[0].id, 9);
	const filteredMySqlDataTypesPageAfterById: MySqlDataTypes[] = foundMySqlDataTypesPageAfterById.filter((entity, index) => {
		return isEqual(entity, createdMySqlDataTypes[index + 1]);
	});

	if (!(filteredMySqlDataTypesPageAfterById.length == 9)) {
		throw new Error("Cannot find MySqlDataTypes");
	}

	for (const [index, entity] of createdMySqlDataTypes.entries()) {
		const deleted: number = await dao.getMySqlDataTypesDao().deleteMySqlDataTypesById(entity.id);

		if (!deleted) {
			throw new Error("Cannot delete MySqlDataTypes");
		}
	}
}

type DAOFunction = (dao: IDao) => Promise<void>;

const daoFunctions: DAOFunction[] = [
	testMySqlDataTypes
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
async function testMySqlDataTypesById(url: string) {
	const initialCount: number = await readMySqlDataTypesCount(url, []);
	const mySqlDataTypesInput: MySqlDataTypesInput = createMySqlDataTypesInput();
	const createdMySqlDataTypes: MySqlDataTypes | undefined = await createMySqlDataTypes(url, mySqlDataTypesInput, []);

	if (!createdMySqlDataTypes) {
		throw new Error("Cannot create MySqlDataTypes");
	}

	const postCreateCount: number = await readMySqlDataTypesCount(url, []);

	if (!(postCreateCount >= initialCount + 1)) {
		throw new Error("Number of MySqlDataTypes entities should be greater than " + (initialCount + 1));
	}

	const pagedMySqlDataTypes: MySqlDataTypes[] = await readMySqlDataTypesByPage(url, initialCount, 1, [], []);

	if (!(pagedMySqlDataTypes.length > 0)) {
		throw new Error("Number of MySqlDataTypes entities should be greater than 0");
	}

	const foundMySqlDataTypesById: MySqlDataTypes | undefined = await readMySqlDataTypesById(url, createdMySqlDataTypes.id, []);

	if (!foundMySqlDataTypesById) {
		throw new Error("Cannot find MySqlDataTypes");
	}

	if (!isEqual(foundMySqlDataTypesById, createdMySqlDataTypes)) {
		throw new Error("Cannot find MySqlDataTypes");
	}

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

	const deleted: boolean = await deleteMySqlDataTypesById(url, createdMySqlDataTypes.id, []);

	if (!deleted) {
		throw new Error("Cannot delete MySqlDataTypes");
	}
}

type APIFunction = (url: string) => Promise<void>;

const apiFunctions: APIFunction[] = [
	testMySqlDataTypesById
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

