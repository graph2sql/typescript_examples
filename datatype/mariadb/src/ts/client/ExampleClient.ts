import { isEqual } from 'es-toolkit';

import { MariaDbDataTypes, MariaDbDataTypesInput } from '../model/GraphQLModel.js';
import { createMariaDbDataTypes, deleteMariaDbDataTypesById, readMariaDbDataTypesById, readMariaDbDataTypesByPage, readMariaDbDataTypesCount, updateMariaDbDataTypes } from '../client/EntityClient.js';
import { copyMariaDbDataTypesInput, createMariaDbDataTypesInput, randomBoolean, randomDecimal, randomFixed, randomFixedString, randomFloat, randomInteger, randomString, randomTiny } from '../test/TestData.js';

import IMariaDbDataTypesDao from '../server/dao/IMariaDbDataTypesDao.js';


import AppContext, { IAppContext } from '../server/AppContext.js';
import { IDao } from '../server/dao/IDao.js';

const appContext: IAppContext = await AppContext.getInstance();
const dao = appContext.daoManager.getDao();

async function testMariaDbDataTypes(dao: IDao) {
	const max: number = 10;
	const mariaDbDataTypesDao: IMariaDbDataTypesDao = dao.getMariaDbDataTypesDao();
	const initialCount: number = await mariaDbDataTypesDao.readMariaDbDataTypesCount();
	const createdMariaDbDataTypes: MariaDbDataTypes[] = [];

	for (const _ of Array(max)) {
		const mariaDbDataTypesInput: MariaDbDataTypesInput = createMariaDbDataTypesInput();
		const mariaDbDataTypes = await mariaDbDataTypesDao.createMariaDbDataTypes(mariaDbDataTypesInput);

		createdMariaDbDataTypes.push(mariaDbDataTypes!);
	}

	const postCreateCount: number = await mariaDbDataTypesDao.readMariaDbDataTypesCount();

	if (!(postCreateCount >= initialCount + 1)) {
		throw new Error("Number of MariaDbDataTypes entities should be greater than " + (initialCount + 1));
	}

	const pagedMariaDbDataTypes: MariaDbDataTypes[] = await dao.getMariaDbDataTypesDao().readMariaDbDataTypesByPage(initialCount, 1, []);

	if (!(pagedMariaDbDataTypes.length > 0)) {
		throw new Error("Number of MariaDbDataTypes entities should be greater than 0");
	}

	const foundMariaDbDataTypesById: MariaDbDataTypes | null = await dao.getMariaDbDataTypesDao().readMariaDbDataTypesById(createdMariaDbDataTypes[0].id);

	if (!foundMariaDbDataTypesById) {
		throw new Error("Cannot find MariaDbDataTypes");
	}

	if (!isEqual(foundMariaDbDataTypesById, createdMariaDbDataTypes[0])) {
		throw new Error("Cannot find MariaDbDataTypes");
	}

	const foundMariaDbDataTypesPageAfterById: MariaDbDataTypes[] = await dao.getMariaDbDataTypesDao().readMariaDbDataTypesByIdPageAfter(createdMariaDbDataTypes[0].id, 9);
	const filteredMariaDbDataTypesPageAfterById: MariaDbDataTypes[] = foundMariaDbDataTypesPageAfterById.filter((entity, index) => {
		return isEqual(entity, createdMariaDbDataTypes[index + 1]);
	});

	if (!(filteredMariaDbDataTypesPageAfterById.length == 9)) {
		throw new Error("Cannot find MariaDbDataTypes");
	}

	for (const [index, entity] of createdMariaDbDataTypes.entries()) {
		const deleted: number = await dao.getMariaDbDataTypesDao().deleteMariaDbDataTypesById(entity.id);

		if (!deleted) {
			throw new Error("Cannot delete MariaDbDataTypes");
		}
	}
}

type DAOFunction = (dao: IDao) => Promise<void>;

const daoFunctions: DAOFunction[] = [
	testMariaDbDataTypes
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
async function testMariaDbDataTypesById(url: string) {
	const initialCount: number = await readMariaDbDataTypesCount(url, []);
	const mariaDbDataTypesInput: MariaDbDataTypesInput = createMariaDbDataTypesInput();
	const createdMariaDbDataTypes: MariaDbDataTypes | undefined = await createMariaDbDataTypes(url, mariaDbDataTypesInput, []);

	if (!createdMariaDbDataTypes) {
		throw new Error("Cannot create MariaDbDataTypes");
	}

	const postCreateCount: number = await readMariaDbDataTypesCount(url, []);

	if (!(postCreateCount >= initialCount + 1)) {
		throw new Error("Number of MariaDbDataTypes entities should be greater than " + (initialCount + 1));
	}

	const pagedMariaDbDataTypes: MariaDbDataTypes[] = await readMariaDbDataTypesByPage(url, initialCount, 1, [], []);

	if (!(pagedMariaDbDataTypes.length > 0)) {
		throw new Error("Number of MariaDbDataTypes entities should be greater than 0");
	}

	const foundMariaDbDataTypesById: MariaDbDataTypes | undefined = await readMariaDbDataTypesById(url, createdMariaDbDataTypes.id, []);

	if (!foundMariaDbDataTypesById) {
		throw new Error("Cannot find MariaDbDataTypes");
	}

	if (!isEqual(foundMariaDbDataTypesById, createdMariaDbDataTypes)) {
		throw new Error("Cannot find MariaDbDataTypes");
	}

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

	const deleted: boolean = await deleteMariaDbDataTypesById(url, createdMariaDbDataTypes.id, []);

	if (!deleted) {
		throw new Error("Cannot delete MariaDbDataTypes");
	}
}

type APIFunction = (url: string) => Promise<void>;

const apiFunctions: APIFunction[] = [
	testMariaDbDataTypesById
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

