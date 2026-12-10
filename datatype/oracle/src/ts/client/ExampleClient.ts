import { isEqual } from 'es-toolkit';

import { OracleDataTypes, OracleDataTypesInput } from '../model/GraphQLModel.js';
import { createOracleDataTypes, deleteOracleDataTypesById, readOracleDataTypesById, readOracleDataTypesByPage, readOracleDataTypesCount, updateOracleDataTypes } from '../client/EntityClient.js';
import { copyOracleDataTypesInput, createOracleDataTypesInput, randomBoolean, randomDecimal, randomFixed, randomFixedString, randomFloat, randomInteger, randomString, randomTiny } from '../test/TestData.js';

import IOracleDataTypesDao from '../server/dao/IOracleDataTypesDao.js';


import AppContext, { IAppContext } from '../server/AppContext.js';
import { IDao } from '../server/dao/IDao.js';

const appContext: IAppContext = await AppContext.getInstance();
const dao = appContext.daoManager.getDao();

async function testOracleDataTypes(dao: IDao) {
	const max: number = 10;
	const oracleDataTypesDao: IOracleDataTypesDao = dao.getOracleDataTypesDao();
	const initialCount: number = await oracleDataTypesDao.readOracleDataTypesCount();
	const createdOracleDataTypes: OracleDataTypes[] = [];

	for (const _ of Array(max)) {
		const oracleDataTypesInput: OracleDataTypesInput = createOracleDataTypesInput();
		const oracleDataTypes = await oracleDataTypesDao.createOracleDataTypes(oracleDataTypesInput);

		createdOracleDataTypes.push(oracleDataTypes!);
	}

	const postCreateCount: number = await oracleDataTypesDao.readOracleDataTypesCount();

	if (!(postCreateCount >= initialCount + 1)) {
		throw new Error("Number of OracleDataTypes entities should be greater than " + (initialCount + 1));
	}

	const pagedOracleDataTypes: OracleDataTypes[] = await dao.getOracleDataTypesDao().readOracleDataTypesByPage(initialCount, 1, []);

	if (!(pagedOracleDataTypes.length > 0)) {
		throw new Error("Number of OracleDataTypes entities should be greater than 0");
	}

	const foundOracleDataTypesById: OracleDataTypes | null = await dao.getOracleDataTypesDao().readOracleDataTypesById(createdOracleDataTypes[0].id);

	if (!foundOracleDataTypesById) {
		throw new Error("Cannot find OracleDataTypes");
	}

	if (!isEqual(foundOracleDataTypesById, createdOracleDataTypes[0])) {
		throw new Error("Cannot find OracleDataTypes");
	}

	const foundOracleDataTypesPageAfterById: OracleDataTypes[] = await dao.getOracleDataTypesDao().readOracleDataTypesByIdPageAfter(createdOracleDataTypes[0].id, 9);
	const filteredOracleDataTypesPageAfterById: OracleDataTypes[] = foundOracleDataTypesPageAfterById.filter((entity, index) => {
		return isEqual(entity, createdOracleDataTypes[index + 1]);
	});

	if (!(filteredOracleDataTypesPageAfterById.length == 9)) {
		throw new Error("Cannot find OracleDataTypes");
	}

	for (const [index, entity] of createdOracleDataTypes.entries()) {
		const deleted: number = await dao.getOracleDataTypesDao().deleteOracleDataTypesById(entity.id);

		if (!deleted) {
			throw new Error("Cannot delete OracleDataTypes");
		}
	}
}

type DAOFunction = (dao: IDao) => Promise<void>;

const daoFunctions: DAOFunction[] = [
	testOracleDataTypes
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
async function testOracleDataTypesById(url: string) {
	const initialCount: number = await readOracleDataTypesCount(url, []);
	const oracleDataTypesInput: OracleDataTypesInput = createOracleDataTypesInput();
	const createdOracleDataTypes: OracleDataTypes | undefined = await createOracleDataTypes(url, oracleDataTypesInput, []);

	if (!createdOracleDataTypes) {
		throw new Error("Cannot create OracleDataTypes");
	}

	const postCreateCount: number = await readOracleDataTypesCount(url, []);

	if (!(postCreateCount >= initialCount + 1)) {
		throw new Error("Number of OracleDataTypes entities should be greater than " + (initialCount + 1));
	}

	const pagedOracleDataTypes: OracleDataTypes[] = await readOracleDataTypesByPage(url, initialCount, 1, [], []);

	if (!(pagedOracleDataTypes.length > 0)) {
		throw new Error("Number of OracleDataTypes entities should be greater than 0");
	}

	const foundOracleDataTypesById: OracleDataTypes | undefined = await readOracleDataTypesById(url, createdOracleDataTypes.id, []);

	if (!foundOracleDataTypesById) {
		throw new Error("Cannot find OracleDataTypes");
	}

	if (!isEqual(foundOracleDataTypesById, createdOracleDataTypes)) {
		throw new Error("Cannot find OracleDataTypes");
	}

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

	const deleted: boolean = await deleteOracleDataTypesById(url, createdOracleDataTypes.id, []);

	if (!deleted) {
		throw new Error("Cannot delete OracleDataTypes");
	}
}

type APIFunction = (url: string) => Promise<void>;

const apiFunctions: APIFunction[] = [
	testOracleDataTypesById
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

