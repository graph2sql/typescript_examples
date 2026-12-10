import { isEqual } from 'es-toolkit';

import { Person, PersonInput } from '../model/GraphQLModel.js';
import { createPerson, deletePersonById, deletePersonByName, readPersonById, readPersonByNamePageAfter, readPersonByNamePageFrom, readPersonByPage, readPersonCount, updatePerson } from '../client/EntityClient.js';
import { copyPersonInput, createPersonInput, randomBoolean, randomDecimal, randomFixed, randomFixedString, randomFloat, randomInteger, randomString, randomTiny } from '../test/TestData.js';

import IPersonDao from '../server/dao/IPersonDao.js';


import AppContext, { IAppContext } from '../server/AppContext.js';
import { IDao } from '../server/dao/IDao.js';

const appContext: IAppContext = await AppContext.getInstance();
const dao = appContext.daoManager.getDao();

async function testPerson(dao: IDao) {
	const max: number = 10;
	const personDao: IPersonDao = dao.getPersonDao();
	const initialCount: number = await personDao.readPersonCount();
	const createdPerson: Person[] = [];

	for (const _ of Array(max)) {
		const personInput: PersonInput = createPersonInput();
		const person = await personDao.createPerson(personInput);

		createdPerson.push(person!);
	}

	const postCreateCount: number = await personDao.readPersonCount();

	if (!(postCreateCount >= initialCount + 1)) {
		throw new Error("Number of Person entities should be greater than " + (initialCount + 1));
	}

	const pagedPerson: Person[] = await dao.getPersonDao().readPersonByPage(initialCount, 1, []);

	if (!(pagedPerson.length > 0)) {
		throw new Error("Number of Person entities should be greater than 0");
	}

	const foundPersonById: Person | null = await dao.getPersonDao().readPersonById(createdPerson[0].id);

	if (!foundPersonById) {
		throw new Error("Cannot find Person");
	}

	if (!isEqual(foundPersonById, createdPerson[0])) {
		throw new Error("Cannot find Person");
	}

	const foundPersonPageFromByName: Person[] = await dao.getPersonDao().readPersonByNamePageFrom(createdPerson[0].name, 1);
	const filteredPersonPageFromByName: Person[] = foundPersonPageFromByName.filter(entity => {
		return isEqual(entity, createdPerson[0]);
	});

	if (!(filteredPersonPageFromByName.length == 1)) {
		throw new Error("Cannot find Person");
	}

	const foundPersonPageAfterById: Person[] = await dao.getPersonDao().readPersonByIdPageAfter(createdPerson[0].id, 9);
	const filteredPersonPageAfterById: Person[] = foundPersonPageAfterById.filter((entity, index) => {
		return isEqual(entity, createdPerson[index + 1]);
	});

	if (!(filteredPersonPageAfterById.length == 9)) {
		throw new Error("Cannot find Person");
	}

	for (const [index, entity] of createdPerson.entries()) {
		const deleted: number = await dao.getPersonDao().deletePersonById(entity.id);

		if (!deleted) {
			throw new Error("Cannot delete Person");
		}
	}
}

type DAOFunction = (dao: IDao) => Promise<void>;

const daoFunctions: DAOFunction[] = [
	testPerson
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
async function testPersonById(url: string) {
	const initialCount: number = await readPersonCount(url, []);
	const personInput: PersonInput = createPersonInput();
	const createdPerson: Person | undefined = await createPerson(url, personInput, []);

	if (!createdPerson) {
		throw new Error("Cannot create Person");
	}

	const postCreateCount: number = await readPersonCount(url, []);

	if (!(postCreateCount >= initialCount + 1)) {
		throw new Error("Number of Person entities should be greater than " + (initialCount + 1));
	}

	const pagedPerson: Person[] = await readPersonByPage(url, initialCount, 1, [], []);

	if (!(pagedPerson.length > 0)) {
		throw new Error("Number of Person entities should be greater than 0");
	}

	const foundPersonById: Person | undefined = await readPersonById(url, createdPerson.id, []);

	if (!foundPersonById) {
		throw new Error("Cannot find Person");
	}

	if (!isEqual(foundPersonById, createdPerson)) {
		throw new Error("Cannot find Person");
	}

	const changePerson: PersonInput = copyPersonInput(createdPerson);

	changePerson.name = randomFixedString(25);

	const updatedPerson: Person | undefined = await updatePerson(url, changePerson, []);

	if (!updatedPerson) {
		throw new Error("Cannot update Person");
	}

	const deleted: boolean = await deletePersonById(url, createdPerson.id, []);

	if (!deleted) {
		throw new Error("Cannot delete Person");
	}
}

async function testPersonByName(url: string) {
	const initialCount: number = await readPersonCount(url, []);
	const personInput: PersonInput = createPersonInput();
	const createdPerson: Person | undefined = await createPerson(url, personInput, []);

	if (!createdPerson) {
		throw new Error("Cannot create Person");
	}

	const postCreateCount: number = await readPersonCount(url, []);

	if (!(postCreateCount >= initialCount + 1)) {
		throw new Error("Number of Person entities should be greater than " + (initialCount + 1));
	}

	const pagedPerson: Person[] = await readPersonByPage(url, initialCount, 1, [], []);

	if (!(pagedPerson.length > 0)) {
		throw new Error("Number of Person entities should be greater than 0");
	}

	const foundPersonPageFromByName: Person[] = await readPersonByNamePageFrom(url, createdPerson.name, 1, []);
	const filteredPersonPageFromByName: Person[] = foundPersonPageFromByName.filter(entity => {
		return isEqual(entity, createdPerson);
	});

	if (!(filteredPersonPageFromByName.length == 1)) {
		throw new Error("Cannot find Person");
	}

	const changePerson: PersonInput = copyPersonInput(createdPerson);
	const updatedPerson: Person | undefined = await updatePerson(url, changePerson, []);

	if (!updatedPerson) {
		throw new Error("Cannot update Person");
	}

	if (!isEqual(createdPerson, updatedPerson)) {
		throw new Error("Update failed for Person");
	}

	const deleted: boolean = await deletePersonByName(url, createdPerson.name, []);

	if (!deleted) {
		throw new Error("Cannot delete Person");
	}
}

type APIFunction = (url: string) => Promise<void>;

const apiFunctions: APIFunction[] = [
	testPersonById,
	testPersonByName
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

