import { isEqual } from 'es-toolkit';

import { PostgresDataTypes, PostgresDataTypesInput } from '../model/GraphQLModel.js';
import { createPostgresDataTypes, deletePostgresDataTypesById, readPostgresDataTypesById, readPostgresDataTypesByPage, readPostgresDataTypesCount, updatePostgresDataTypes } from '../client/EntityClient.js';
import { copyPostgresDataTypesInput, createPostgresDataTypesInput, randomBoolean, randomDecimal, randomFixed, randomFixedString, randomFloat, randomInteger, randomString, randomTiny } from '../test/TestData.js';

import IPostgresDataTypesDao from '../server/dao/IPostgresDataTypesDao.js';


import AppContext, { IAppContext } from '../server/AppContext.js';
import { IDao } from '../server/dao/IDao.js';

const appContext: IAppContext = await AppContext.getInstance();
const dao = appContext.daoManager.getDao();

async function testPostgresDataTypes(dao: IDao) {
	const max: number = 10;
	const postgresDataTypesDao: IPostgresDataTypesDao = dao.getPostgresDataTypesDao();
	const initialCount: number = await postgresDataTypesDao.readPostgresDataTypesCount();
	const createdPostgresDataTypes: PostgresDataTypes[] = [];

	for (const _ of Array(max)) {
		const postgresDataTypesInput: PostgresDataTypesInput = createPostgresDataTypesInput();
		const postgresDataTypes = await postgresDataTypesDao.createPostgresDataTypes(postgresDataTypesInput);

		createdPostgresDataTypes.push(postgresDataTypes!);
	}

	const postCreateCount: number = await postgresDataTypesDao.readPostgresDataTypesCount();

	if (!(postCreateCount >= initialCount + 1)) {
		throw new Error("Number of PostgresDataTypes entities should be greater than " + (initialCount + 1));
	}

	const pagedPostgresDataTypes: PostgresDataTypes[] = await dao.getPostgresDataTypesDao().readPostgresDataTypesByPage(initialCount, 1, []);

	if (!(pagedPostgresDataTypes.length > 0)) {
		throw new Error("Number of PostgresDataTypes entities should be greater than 0");
	}

	const foundPostgresDataTypesById: PostgresDataTypes | null = await dao.getPostgresDataTypesDao().readPostgresDataTypesById(createdPostgresDataTypes[0].id);

	if (!foundPostgresDataTypesById) {
		throw new Error("Cannot find PostgresDataTypes");
	}

	if (!isEqual(foundPostgresDataTypesById, createdPostgresDataTypes[0])) {
		throw new Error("Cannot find PostgresDataTypes");
	}

	const foundPostgresDataTypesPageAfterById: PostgresDataTypes[] = await dao.getPostgresDataTypesDao().readPostgresDataTypesByIdPageAfter(createdPostgresDataTypes[0].id, 9);
	const filteredPostgresDataTypesPageAfterById: PostgresDataTypes[] = foundPostgresDataTypesPageAfterById.filter((entity, index) => {
		return isEqual(entity, createdPostgresDataTypes[index + 1]);
	});

	if (!(filteredPostgresDataTypesPageAfterById.length == 9)) {
		throw new Error("Cannot find PostgresDataTypes");
	}

	for (const [index, entity] of createdPostgresDataTypes.entries()) {
		const deleted: number = await dao.getPostgresDataTypesDao().deletePostgresDataTypesById(entity.id);

		if (!deleted) {
			throw new Error("Cannot delete PostgresDataTypes");
		}
	}
}

type DAOFunction = (dao: IDao) => Promise<void>;

const daoFunctions: DAOFunction[] = [
	testPostgresDataTypes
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
async function testPostgresDataTypesById(url: string) {
	const initialCount: number = await readPostgresDataTypesCount(url, []);
	const postgresDataTypesInput: PostgresDataTypesInput = createPostgresDataTypesInput();
	const createdPostgresDataTypes: PostgresDataTypes | undefined = await createPostgresDataTypes(url, postgresDataTypesInput, []);

	if (!createdPostgresDataTypes) {
		throw new Error("Cannot create PostgresDataTypes");
	}

	const postCreateCount: number = await readPostgresDataTypesCount(url, []);

	if (!(postCreateCount >= initialCount + 1)) {
		throw new Error("Number of PostgresDataTypes entities should be greater than " + (initialCount + 1));
	}

	const pagedPostgresDataTypes: PostgresDataTypes[] = await readPostgresDataTypesByPage(url, initialCount, 1, [], []);

	if (!(pagedPostgresDataTypes.length > 0)) {
		throw new Error("Number of PostgresDataTypes entities should be greater than 0");
	}

	const foundPostgresDataTypesById: PostgresDataTypes | undefined = await readPostgresDataTypesById(url, createdPostgresDataTypes.id, []);

	if (!foundPostgresDataTypesById) {
		throw new Error("Cannot find PostgresDataTypes");
	}

	if (!isEqual(foundPostgresDataTypesById, createdPostgresDataTypes)) {
		throw new Error("Cannot find PostgresDataTypes");
	}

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

	const deleted: boolean = await deletePostgresDataTypesById(url, createdPostgresDataTypes.id, []);

	if (!deleted) {
		throw new Error("Cannot delete PostgresDataTypes");
	}
}

type APIFunction = (url: string) => Promise<void>;

const apiFunctions: APIFunction[] = [
	testPostgresDataTypesById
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

