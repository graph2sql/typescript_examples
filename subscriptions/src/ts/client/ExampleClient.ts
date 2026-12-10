import { isEqual } from 'es-toolkit';

import { Credentials, CredentialsInput, Message, MessageInput, User, UserInput } from '../model/GraphQLModel.js';
import { createCredentials, createMessage, createUser, deleteCredentialsById, deleteCredentialsByUser, deleteMessageById, deleteMessageBySender, deleteUserByEmail, readCredentialsById, readCredentialsByPage, readCredentialsByUser, readCredentialsCount, readMessageById, readMessageByPage, readMessageBySenderPageAfter, readMessageBySenderPageFrom, readMessageCount, readUserByEmail, readUserByPage, readUserCount, updateCredentials, updateMessage } from '../client/EntityClient.js';
import { copyCredentialsInput, copyMessageInput, copyUserInput, createCredentialsInput, createMessageInput, createUserInput, randomBoolean, randomDecimal, randomFixed, randomFixedString, randomFloat, randomInteger, randomString, randomTiny } from '../test/TestData.js';

import ICredentialsDao from '../server/dao/ICredentialsDao.js';
import IMessageDao from '../server/dao/IMessageDao.js';
import IUserDao from '../server/dao/IUserDao.js';


import AppContext, { IAppContext } from '../server/AppContext.js';
import { IDao } from '../server/dao/IDao.js';

const appContext: IAppContext = await AppContext.getInstance();
const dao = appContext.daoManager.getDao();

async function testCredentials(dao: IDao) {
	const max: number = 10;
	const credentialsDao: ICredentialsDao = dao.getCredentialsDao();
	const initialCount: number = await credentialsDao.readCredentialsCount();
	const createdCredentials: Credentials[] = [];
	let createdUserHierarchy: User[] = [];

	for (const _ of Array(max)) {
		const userInput: UserInput = createUserInput();
		const createdUser: User | null = await dao.getUserDao().createUser(userInput);

		if (!createdUser) {
			throw new Error("Cannot create User");
		}

		createdUserHierarchy.push(createdUser);

		const credentialsInput: CredentialsInput = createCredentialsInput();

		credentialsInput.user.email = createdUser.email;

		const credentials = await credentialsDao.createCredentials(credentialsInput);

		createdCredentials.push(credentials!);
	}

	const postCreateCount: number = await credentialsDao.readCredentialsCount();

	if (!(postCreateCount >= initialCount + 1)) {
		throw new Error("Number of Credentials entities should be greater than " + (initialCount + 1));
	}

	const pagedCredentials: Credentials[] = await dao.getCredentialsDao().readCredentialsByPage(initialCount, 1, []);

	if (!(pagedCredentials.length > 0)) {
		throw new Error("Number of Credentials entities should be greater than 0");
	}

	const foundCredentialsById: Credentials | null = await dao.getCredentialsDao().readCredentialsById(createdCredentials[0].id);

	if (!foundCredentialsById) {
		throw new Error("Cannot find Credentials");
	}

	if (!isEqual(foundCredentialsById, createdCredentials[0])) {
		throw new Error("Cannot find Credentials");
	}

	const foundCredentialsPageAfterById: Credentials[] = await dao.getCredentialsDao().readCredentialsByIdPageAfter(createdCredentials[0].id, 9);
	const filteredCredentialsPageAfterById: Credentials[] = foundCredentialsPageAfterById.filter((entity, index) => {
		return isEqual(entity, createdCredentials[index + 1]);
	});

	if (!(filteredCredentialsPageAfterById.length == 9)) {
		throw new Error("Cannot find Credentials");
	}

	for (const [index, entity] of createdCredentials.entries()) {
		const deleted: number = await dao.getCredentialsDao().deleteCredentialsById(entity.id);

		if (!deleted) {
			throw new Error("Cannot delete Credentials");
		}

		await dao.getUserDao().deleteUserByEmail(createdUserHierarchy[index].email);
	}
}

async function testMessage(dao: IDao) {
	const max: number = 10;
	const messageDao: IMessageDao = dao.getMessageDao();
	const initialCount: number = await messageDao.readMessageCount();
	const createdMessage: Message[] = [];
	let createdUserHierarchy: User[] = [];

	for (const _ of Array(max)) {
		const userInput: UserInput = createUserInput();
		const createdUser: User | null = await dao.getUserDao().createUser(userInput);

		if (!createdUser) {
			throw new Error("Cannot create User");
		}

		createdUserHierarchy.push(createdUser);

		const messageInput: MessageInput = createMessageInput();

		messageInput.sender.email = createdUser.email;

		const message = await messageDao.createMessage(messageInput);

		createdMessage.push(message!);
	}

	const postCreateCount: number = await messageDao.readMessageCount();

	if (!(postCreateCount >= initialCount + 1)) {
		throw new Error("Number of Message entities should be greater than " + (initialCount + 1));
	}

	const pagedMessage: Message[] = await dao.getMessageDao().readMessageByPage(initialCount, 1, []);

	if (!(pagedMessage.length > 0)) {
		throw new Error("Number of Message entities should be greater than 0");
	}

	const foundMessageById: Message | null = await dao.getMessageDao().readMessageById(createdMessage[0].id);

	if (!foundMessageById) {
		throw new Error("Cannot find Message");
	}

	if (!isEqual(foundMessageById, createdMessage[0])) {
		throw new Error("Cannot find Message");
	}

	const foundMessagePageFromBySender: Message[] = await dao.getMessageDao().readMessageBySenderPageFrom({ email: createdMessage[0].sender.email }, 1);
	const filteredMessagePageFromBySender: Message[] = foundMessagePageFromBySender.filter(entity => {
		return isEqual(entity, createdMessage[0]);
	});

	if (!(filteredMessagePageFromBySender.length == 1)) {
		throw new Error("Cannot find Message");
	}

	const foundMessagePageAfterById: Message[] = await dao.getMessageDao().readMessageByIdPageAfter(createdMessage[0].id, 9);
	const filteredMessagePageAfterById: Message[] = foundMessagePageAfterById.filter((entity, index) => {
		return isEqual(entity, createdMessage[index + 1]);
	});

	if (!(filteredMessagePageAfterById.length == 9)) {
		throw new Error("Cannot find Message");
	}

	for (const [index, entity] of createdMessage.entries()) {
		const deleted: number = await dao.getMessageDao().deleteMessageById(entity.id);

		if (!deleted) {
			throw new Error("Cannot delete Message");
		}

		await dao.getUserDao().deleteUserByEmail(createdUserHierarchy[index].email);
	}
}

async function testUser(dao: IDao) {
	const max: number = 10;
	const userDao: IUserDao = dao.getUserDao();
	const initialCount: number = await userDao.readUserCount();
	const createdUser: User[] = [];

	for (const _ of Array(max)) {
		const userInput: UserInput = createUserInput();
		const user = await userDao.createUser(userInput);

		createdUser.push(user!);
	}

	const postCreateCount: number = await userDao.readUserCount();

	if (!(postCreateCount >= initialCount + 1)) {
		throw new Error("Number of User entities should be greater than " + (initialCount + 1));
	}

	const pagedUser: User[] = await dao.getUserDao().readUserByPage(initialCount, 1, []);

	if (!(pagedUser.length > 0)) {
		throw new Error("Number of User entities should be greater than 0");
	}

	const foundUserByEmail: User | null = await dao.getUserDao().readUserByEmail(createdUser[0].email);

	if (!foundUserByEmail) {
		throw new Error("Cannot find User");
	}

	if (!isEqual(foundUserByEmail, createdUser[0])) {
		throw new Error("Cannot find User");
	}

	for (const [index, entity] of createdUser.entries()) {
		const deleted: number = await dao.getUserDao().deleteUserByEmail(entity.email);

		if (!deleted) {
			throw new Error("Cannot delete User");
		}
	}
}

type DAOFunction = (dao: IDao) => Promise<void>;

const daoFunctions: DAOFunction[] = [
	testCredentials,
	testMessage,
	testUser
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
async function testCredentialsById(url: string) {
	const initialCount: number = await readCredentialsCount(url, []);
	const userInput: UserInput = createUserInput();
	const createdUser: User | undefined = await createUser(url, userInput, []);

	if (!createdUser) {
		throw new Error("Cannot create User");
	}

	const credentialsInput: CredentialsInput = createCredentialsInput();

	credentialsInput.user.email = createdUser.email;

	const createdCredentials: Credentials | undefined = await createCredentials(url, credentialsInput, []);

	if (!createdCredentials) {
		throw new Error("Cannot create Credentials");
	}

	const postCreateCount: number = await readCredentialsCount(url, []);

	if (!(postCreateCount >= initialCount + 1)) {
		throw new Error("Number of Credentials entities should be greater than " + (initialCount + 1));
	}

	const pagedCredentials: Credentials[] = await readCredentialsByPage(url, initialCount, 1, [], []);

	if (!(pagedCredentials.length > 0)) {
		throw new Error("Number of Credentials entities should be greater than 0");
	}

	const foundCredentialsById: Credentials | undefined = await readCredentialsById(url, createdCredentials.id, []);

	if (!foundCredentialsById) {
		throw new Error("Cannot find Credentials");
	}

	if (!isEqual(foundCredentialsById, createdCredentials)) {
		throw new Error("Cannot find Credentials");
	}

	const changeCredentials: CredentialsInput = copyCredentialsInput(createdCredentials);

	changeCredentials.password = randomString();

	const updatedCredentials: Credentials | undefined = await updateCredentials(url, changeCredentials, []);

	if (!updatedCredentials) {
		throw new Error("Cannot update Credentials");
	}

	const deleted: boolean = await deleteCredentialsById(url, createdCredentials.id, []);

	if (!deleted) {
		throw new Error("Cannot delete Credentials");
	}

	await deleteUserByEmail(url, createdUser.email, []);
}

async function testCredentialsByUser(url: string) {
	const initialCount: number = await readCredentialsCount(url, []);
	const userInput: UserInput = createUserInput();
	const createdUser: User | undefined = await createUser(url, userInput, []);

	if (!createdUser) {
		throw new Error("Cannot create User");
	}

	const credentialsInput: CredentialsInput = createCredentialsInput();

	credentialsInput.user.email = createdUser.email;

	const createdCredentials: Credentials | undefined = await createCredentials(url, credentialsInput, []);

	if (!createdCredentials) {
		throw new Error("Cannot create Credentials");
	}

	const postCreateCount: number = await readCredentialsCount(url, []);

	if (!(postCreateCount >= initialCount + 1)) {
		throw new Error("Number of Credentials entities should be greater than " + (initialCount + 1));
	}

	const pagedCredentials: Credentials[] = await readCredentialsByPage(url, initialCount, 1, [], []);

	if (!(pagedCredentials.length > 0)) {
		throw new Error("Number of Credentials entities should be greater than 0");
	}

	const foundCredentialsByUser: Credentials | undefined = await readCredentialsByUser(url, { email: createdCredentials.user.email }, []);

	if (!foundCredentialsByUser) {
		throw new Error("Cannot find Credentials");
	}

	if (!isEqual(foundCredentialsByUser, createdCredentials)) {
		throw new Error("Cannot find Credentials");
	}

	const changeCredentials: CredentialsInput = copyCredentialsInput(createdCredentials);

	changeCredentials.password = randomString();

	const updatedCredentials: Credentials | undefined = await updateCredentials(url, changeCredentials, []);

	if (!updatedCredentials) {
		throw new Error("Cannot update Credentials");
	}

	const deleted: boolean = await deleteCredentialsByUser(url, { email: createdCredentials.user.email }, []);

	if (!deleted) {
		throw new Error("Cannot delete Credentials");
	}

	await deleteUserByEmail(url, createdUser.email, []);
}

async function testMessageById(url: string) {
	const initialCount: number = await readMessageCount(url, []);
	const userInput: UserInput = createUserInput();
	const createdUser: User | undefined = await createUser(url, userInput, []);

	if (!createdUser) {
		throw new Error("Cannot create User");
	}

	const messageInput: MessageInput = createMessageInput();

	messageInput.sender.email = createdUser.email;

	const createdMessage: Message | undefined = await createMessage(url, messageInput, []);

	if (!createdMessage) {
		throw new Error("Cannot create Message");
	}

	const postCreateCount: number = await readMessageCount(url, []);

	if (!(postCreateCount >= initialCount + 1)) {
		throw new Error("Number of Message entities should be greater than " + (initialCount + 1));
	}

	const pagedMessage: Message[] = await readMessageByPage(url, initialCount, 1, [], []);

	if (!(pagedMessage.length > 0)) {
		throw new Error("Number of Message entities should be greater than 0");
	}

	const foundMessageById: Message | undefined = await readMessageById(url, createdMessage.id, []);

	if (!foundMessageById) {
		throw new Error("Cannot find Message");
	}

	if (!isEqual(foundMessageById, createdMessage)) {
		throw new Error("Cannot find Message");
	}

	const changeMessage: MessageInput = copyMessageInput(createdMessage);

	changeMessage.content = randomString();
	changeMessage.title = randomString();

	const updatedMessage: Message | undefined = await updateMessage(url, changeMessage, []);

	if (!updatedMessage) {
		throw new Error("Cannot update Message");
	}

	const deleted: boolean = await deleteMessageById(url, createdMessage.id, []);

	if (!deleted) {
		throw new Error("Cannot delete Message");
	}

	await deleteUserByEmail(url, createdUser.email, []);
}

async function testMessageBySender(url: string) {
	const initialCount: number = await readMessageCount(url, []);
	const userInput: UserInput = createUserInput();
	const createdUser: User | undefined = await createUser(url, userInput, []);

	if (!createdUser) {
		throw new Error("Cannot create User");
	}

	const messageInput: MessageInput = createMessageInput();

	messageInput.sender.email = createdUser.email;

	const createdMessage: Message | undefined = await createMessage(url, messageInput, []);

	if (!createdMessage) {
		throw new Error("Cannot create Message");
	}

	const postCreateCount: number = await readMessageCount(url, []);

	if (!(postCreateCount >= initialCount + 1)) {
		throw new Error("Number of Message entities should be greater than " + (initialCount + 1));
	}

	const pagedMessage: Message[] = await readMessageByPage(url, initialCount, 1, [], []);

	if (!(pagedMessage.length > 0)) {
		throw new Error("Number of Message entities should be greater than 0");
	}

	const foundMessagePageFromBySender: Message[] = await readMessageBySenderPageFrom(url, { email: createdMessage.sender.email }, 1, []);
	const filteredMessagePageFromBySender: Message[] = foundMessagePageFromBySender.filter(entity => {
		return isEqual(entity, createdMessage);
	});

	if (!(filteredMessagePageFromBySender.length == 1)) {
		throw new Error("Cannot find Message");
	}

	const changeMessage: MessageInput = copyMessageInput(createdMessage);

	changeMessage.content = randomString();
	changeMessage.title = randomString();

	const updatedMessage: Message | undefined = await updateMessage(url, changeMessage, []);

	if (!updatedMessage) {
		throw new Error("Cannot update Message");
	}

	const deleted: boolean = await deleteMessageBySender(url, { email: createdMessage.sender.email }, []);

	if (!deleted) {
		throw new Error("Cannot delete Message");
	}

	await deleteUserByEmail(url, createdUser.email, []);
}

type APIFunction = (url: string) => Promise<void>;

const apiFunctions: APIFunction[] = [
	testCredentialsById,
	testCredentialsByUser,
	testMessageById,
	testMessageBySender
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

