import { afterAll, beforeAll, describe, expect, test } from '@jest/globals';
import http from 'http';

import { ADMIN, ADMIN_PASSWORD, ADMIN_ROLE, BAD_CREDENTIALS } from '../server/CustomAuthenticator.js';
import { deleteUserByEmail, login, logout, readUserByEmail, register, updatePassword, updateUser } from '../client/EntityClient.js';
import { Forbidden } from '../server/Security.js';
import AppContext, { IAppContext } from '../server/AppContext.js';
import graphQLServer from '../server/Server.js';
import { Header } from '../client/Client.js';
import { IDao } from '../server/dao/IDao.js';
import { User, UserInput } from '../model/GraphQLModel.js';

let httpServer: http.Server;
let appContext: IAppContext;
let dao: IDao;

beforeAll(async () => {
	appContext = await AppContext.getInstance();
	dao = appContext.daoManager.getDao();

	httpServer = await graphQLServer(9000, appContext);
})

afterAll(async () => {
	if (dao != null) {
		await dao.shutdown();
	}
	if (httpServer != null) {
		await httpServer.closeAllConnections();
		await httpServer.close();
	}
})

describe("Entity Tests", () => {
	const url: string = "http://127.0.0.1:9000/api";

	test("Test Admin", async () => {

		// test login

		expect(login(url, ADMIN, "WRONG", [])).rejects.toThrow(BAD_CREDENTIALS);

		const adminToken: string = await login(url, ADMIN, ADMIN_PASSWORD, []);
		const adminHeaders: Header[] = [{ name: "Authorization", value: `Bearer ${adminToken}` }];

		// test getUser

		const user: User | undefined = await readUserByEmail(url, ADMIN, adminHeaders);

		expect(user).not.toEqual(undefined);
		expect(user!.email).toEqual(ADMIN);
		expect(user!.name).toEqual(ADMIN);
		expect(user!.roles).toEqual([ADMIN_ROLE]);

		expect(await readUserByEmail(url, "UNKNOWN", adminHeaders)).toEqual(undefined);

		// test invalid headers

		const invalidHeader1: Header[] = [{ name: "Auth", value: `Bearer ${adminToken}` }];
		const invalidHeader2: Header[] = [{ name: "Authorization", value: `Beare ${adminToken}` }];
		const invalidHeader3: Header[] = [{ name: "Authorization", value: `Bearer xxxx` }];

		await expect(readUserByEmail(url, ADMIN, invalidHeader1)).rejects.toThrow(Forbidden);
		await expect(readUserByEmail(url, ADMIN, invalidHeader2)).rejects.toThrow(Forbidden);
		await expect(readUserByEmail(url, ADMIN, invalidHeader3)).rejects.toThrow(Forbidden);

		// create a user

		const email: string = 'george@nowhere.com';
		const password = "password";
		const userInput: UserInput = {
			email: email,
			name: 'George',
			roles: [],
			credentials: {
				id: 0
			}
		};

		// test register

		const newUser: User = await register(url, userInput, password, []);

		expect(newUser).not.toEqual(undefined);
		expect(newUser.email).toEqual(userInput.email);
		expect(newUser.name).toEqual(userInput.name);
		expect(newUser.roles).toEqual(userInput.roles);

		// test updateRoles

		newUser.roles = [ADMIN_ROLE];

		const updateUserInput: UserInput = {
			email: newUser.email,
			name: newUser.name,
			roles: [ADMIN_ROLE],
			credentials: { id: newUser.credentials.id }
		};

		const updatedUser: User | undefined = await updateUser(url, updateUserInput, adminHeaders);

		expect(updatedUser).not.toEqual(undefined);
		expect(updatedUser!.roles).toEqual([ADMIN_ROLE]);

		// delete user

		const isAccountDeleted: boolean = await deleteUserByEmail(url, email, adminHeaders);

		expect(isAccountDeleted).toEqual(true);

		// logout

		const hasLoggedOut: boolean = await logout(url, adminHeaders);

		await expect(hasLoggedOut).toEqual(true);
	})

	test("Test New Account", async () => {
		const email: string = 'fred@blogg.com';
		const password = "password";
		const userInput: UserInput = {
			email: email,
			name: 'Fred Bloggs',
			roles: [],
			credentials: { id: 0 }
		};

		// test register

		const user: User = await register(url, userInput, password, []);

		expect(user.email).toEqual(userInput.email);
		expect(user.name).toEqual(userInput.name);
		expect(user.roles).toEqual(userInput.roles);

		const token: string = await login(url, email, password, []);
		const headers: Header[] = [{ name: "Authorization", value: `Bearer ${token}` }];
		const newPassword = "newPassword";

		// test updatePassword

		await expect(updatePassword(url, "WRONG PASSWORD", newPassword, headers)).rejects.toThrow(Error);

		const newToken: string = await updatePassword(url, password, newPassword, headers);
		const newHeaders: Header[] = [{ name: "Authorization", value: `Bearer ${newToken}` }];

		// test updateRoles with incorrect roles

		const updateUserInput: UserInput = {
			email: user.email,
			name: user.name,
			roles: [ADMIN_ROLE],
			credentials: { id: user.credentials.id }
		};

		await expect(updateUser(url, updateUserInput, headers)).rejects.toThrow(Forbidden);

		// test deleteUserByEmail which should fail

		await expect(deleteUserByEmail(url, email, [])).rejects.toThrow(Forbidden);

		// login in as admin and delete user

		const adminToken: string = await login(url, ADMIN, ADMIN_PASSWORD, []);
		const adminHeaders: Header[] = [{ name: "Authorization", value: `Bearer ${adminToken}` }];

		const isAccountDeleted: boolean = await deleteUserByEmail(url, email, adminHeaders);

		expect(isAccountDeleted).toEqual(true);

		// logout admin

		const hasLoggedOut: boolean = await logout(url, adminHeaders);

		await expect(hasLoggedOut).toEqual(true);
	})

})
