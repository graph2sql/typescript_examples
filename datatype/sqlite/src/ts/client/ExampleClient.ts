import { isEqual } from 'es-toolkit';

import { SqLite3DataTypes, SqLite3DataTypesInput } from '../model/GraphQLModel.js';
import { createSqLite3DataTypes, deleteSqLite3DataTypesById, readSqLite3DataTypesById, readSqLite3DataTypesByPage, readSqLite3DataTypesCount, updateSqLite3DataTypes } from '../client/EntityClient.js';
import { copySqLite3DataTypesInput, createSqLite3DataTypesInput, randomBoolean, randomDecimal, randomFixed, randomFixedString, randomFloat, randomInteger, randomString, randomTiny } from '../test/TestData.js';

import ISqLite3DataTypesDao from '../server/dao/ISqLite3DataTypesDao.js';


import AppContext, { IAppContext } from '../server/AppContext.js';
import { IDao } from '../server/dao/IDao.js';

const appContext: IAppContext = await AppContext.getInstance();
const dao = appContext.daoManager.getDao();

async function testSqLite3DataTypes(dao: IDao) {
	const max: number = 10;
	const sqLite3DataTypesDao: ISqLite3DataTypesDao = dao.getSqLite3DataTypesDao();
	const initialCount: number = await sqLite3DataTypesDao.readSqLite3DataTypesCount();
	const createdSqLite3DataTypes: SqLite3DataTypes[] = [];

	for (const _ of Array(max)) {
		const sqLite3DataTypesInput: SqLite3DataTypesInput = createSqLite3DataTypesInput();
		const sqLite3DataTypes = await sqLite3DataTypesDao.createSqLite3DataTypes(sqLite3DataTypesInput);

		createdSqLite3DataTypes.push(sqLite3DataTypes!);
	}

	const postCreateCount: number = await sqLite3DataTypesDao.readSqLite3DataTypesCount();

	if (!(postCreateCount >= initialCount + 1)) {
		throw new Error("Number of SqLite3DataTypes entities should be greater than " + (initialCount + 1));
	}

	const pagedSqLite3DataTypes: SqLite3DataTypes[] = await dao.getSqLite3DataTypesDao().readSqLite3DataTypesByPage(initialCount, 1, []);

	if (!(pagedSqLite3DataTypes.length > 0)) {
		throw new Error("Number of SqLite3DataTypes entities should be greater than 0");
	}

	const foundSqLite3DataTypesById: SqLite3DataTypes | null = await dao.getSqLite3DataTypesDao().readSqLite3DataTypesById(createdSqLite3DataTypes[0].id);

	if (!foundSqLite3DataTypesById) {
		throw new Error("Cannot find SqLite3DataTypes");
	}

	if (!isEqual(foundSqLite3DataTypesById, createdSqLite3DataTypes[0])) {
		throw new Error("Cannot find SqLite3DataTypes");
	}

	const foundSqLite3DataTypesPageAfterById: SqLite3DataTypes[] = await dao.getSqLite3DataTypesDao().readSqLite3DataTypesByIdPageAfter(createdSqLite3DataTypes[0].id, 9);
	const filteredSqLite3DataTypesPageAfterById: SqLite3DataTypes[] = foundSqLite3DataTypesPageAfterById.filter((entity, index) => {
		return isEqual(entity, createdSqLite3DataTypes[index + 1]);
	});

	if (!(filteredSqLite3DataTypesPageAfterById.length == 9)) {
		throw new Error("Cannot find SqLite3DataTypes");
	}

	for (const [index, entity] of createdSqLite3DataTypes.entries()) {
		const deleted: number = await dao.getSqLite3DataTypesDao().deleteSqLite3DataTypesById(entity.id);

		if (!deleted) {
			throw new Error("Cannot delete SqLite3DataTypes");
		}
	}
}

type DAOFunction = (dao: IDao) => Promise<void>;

const daoFunctions: DAOFunction[] = [
	testSqLite3DataTypes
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
async function testSqLite3DataTypesById(url: string) {
	const initialCount: number = await readSqLite3DataTypesCount(url, []);
	const sqLite3DataTypesInput: SqLite3DataTypesInput = createSqLite3DataTypesInput();
	const createdSqLite3DataTypes: SqLite3DataTypes | undefined = await createSqLite3DataTypes(url, sqLite3DataTypesInput, []);

	if (!createdSqLite3DataTypes) {
		throw new Error("Cannot create SqLite3DataTypes");
	}

	const postCreateCount: number = await readSqLite3DataTypesCount(url, []);

	if (!(postCreateCount >= initialCount + 1)) {
		throw new Error("Number of SqLite3DataTypes entities should be greater than " + (initialCount + 1));
	}

	const pagedSqLite3DataTypes: SqLite3DataTypes[] = await readSqLite3DataTypesByPage(url, initialCount, 1, [], []);

	if (!(pagedSqLite3DataTypes.length > 0)) {
		throw new Error("Number of SqLite3DataTypes entities should be greater than 0");
	}

	const foundSqLite3DataTypesById: SqLite3DataTypes | undefined = await readSqLite3DataTypesById(url, createdSqLite3DataTypes.id, []);

	if (!foundSqLite3DataTypesById) {
		throw new Error("Cannot find SqLite3DataTypes");
	}

	if (!isEqual(foundSqLite3DataTypesById, createdSqLite3DataTypes)) {
		throw new Error("Cannot find SqLite3DataTypes");
	}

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

	const deleted: boolean = await deleteSqLite3DataTypesById(url, createdSqLite3DataTypes.id, []);

	if (!deleted) {
		throw new Error("Cannot delete SqLite3DataTypes");
	}
}

type APIFunction = (url: string) => Promise<void>;

const apiFunctions: APIFunction[] = [
	testSqLite3DataTypesById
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

