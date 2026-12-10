import { afterAll, beforeAll, describe, expect, test } from '@jest/globals';
import http from 'http';
import { isEqual } from 'es-toolkit';

import { Person, PersonInput } from '../model/GraphQLModel.js';
import { createPerson, deletePersonById, readPersonById, readPersonByPage, readPersonCount, updatePerson } from '../client/EntityClient.js';
import { copyPersonInput, createPersonInput, randomBoolean, randomDecimal, randomFixed, randomFixedString, randomFloat, randomInteger, randomString, randomTiny } from '../test/TestData.js';

import IPersonDao from '../server/dao/IPersonDao.js';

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

function comparePerson(personInput: PersonInput, person: Person) {
	expect(person.name).toEqual(personInput.name);
	expect(person.nickNames.length).toEqual(personInput.nickNames.length);

	for (let nickNamesCount = 0; nickNamesCount < person.nickNames.length; nickNamesCount++) {
		expect(person.nickNames[nickNamesCount]).toEqual(personInput.nickNames[nickNamesCount]);
	}
}

describe("API Tests", () => {
	const url: string = "http://127.0.0.1:9000/api";

	test("Test Person.readPersonById", async () => {
		const initialCount: number = await readPersonCount(url, []);
		const personInput: PersonInput = createPersonInput();
		const createdPerson: Person | undefined = await createPerson(url, personInput, []);

		if (!createdPerson) {
			throw new Error("Cannot create Person");
		}

		comparePerson(personInput, createdPerson);

		const postCreateCount: number = await readPersonCount(url, []);

		expect(postCreateCount).toBeGreaterThanOrEqual(initialCount + 1);

		const pagedPerson: Person[] = await readPersonByPage(url, initialCount, 1, [], []);

		expect(pagedPerson.length).toBeGreaterThan(0);

		const foundPersonById: Person | undefined = await readPersonById(url, createdPerson.id, []);

		if (!foundPersonById) {
			throw new Error("Cannot find Person");
		}

		expect(isEqual(foundPersonById, createdPerson)).toBeTruthy();

		const changePerson: PersonInput = copyPersonInput(createdPerson);

		changePerson.name = randomString();

		const updatedPerson: Person | undefined = await updatePerson(url, changePerson, []);

		if (!updatedPerson) {
			throw new Error("Cannot update Person");
		}

		comparePerson(changePerson, updatedPerson);

		const deleted: boolean = await deletePersonById(url, createdPerson.id, []);

		expect(deleted).toBeTruthy();
	})

})
describe("DAO Tests", () => {
	test("Test Person", async () => {
		const max: number = 10;
		const personDao: IPersonDao = dao.getPersonDao();
		const initialCount: number = await personDao.readPersonCount();
		const createdPerson: Person[] = [];

		for (const _ of Array(max)) {
			const personInput: PersonInput = createPersonInput();
			const person = await personDao.createPerson(personInput);

			expect(person).not.toBeNull();

			createdPerson.push(person!);
		}

		const postCreateCount: number = await personDao.readPersonCount();

		expect(postCreateCount).toBeGreaterThanOrEqual(initialCount + max);

		const pagedPerson: Person[] = await dao.getPersonDao().readPersonByPage(initialCount, 1, []);

		expect(pagedPerson.length).toBeGreaterThan(0);

		const foundPersonById: Person | null = await dao.getPersonDao().readPersonById(createdPerson[0].id);

		if (!foundPersonById) {
			throw new Error("Cannot find Person");
		}

		expect(isEqual(foundPersonById, createdPerson[0])).toBeTruthy();

		const foundPersonPageAfterById: Person[] = await dao.getPersonDao().readPersonByIdPageAfter(createdPerson[0].id, 9);
		const filteredPersonPageAfterById: Person[] = foundPersonPageAfterById.filter((entity, index) => {
			return isEqual(entity, createdPerson[index + 1]);
		});

		expect(filteredPersonPageAfterById.length).toEqual(9);

		for (const [index, entity] of createdPerson.entries()) {
			const deleted: number = await dao.getPersonDao().deletePersonById(entity.id);

			expect(deleted).toBeTruthy();
		}
	})
})
