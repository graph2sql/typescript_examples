import { afterAll, beforeAll, describe, expect, test } from '@jest/globals';
import http from 'http';

import { ADMIN, ADMIN_PASSWORD } from '../server/CustomAuthenticator.js';
import { createUser, deleteUserByEmail, getMessageById, login, messageListener, register, sendMessage } from '../client/EntityClient.js';
import AppContext, { IAppContext } from '../server/AppContext.js';
import createServer from '../server/Server.js';
import { GQLSubscriptionResult, Header } from '../client/Client.js';
import { IDao } from '../server/dao/IDao.js';
import { Message, MessageInput, User, UserInput } from '../model/GraphQLModel.js';

let httpServer: http.Server;
let appContext: IAppContext;
let dao: IDao;

beforeAll(async () => {
	appContext = await AppContext.getInstance();
	dao = appContext.daoManager.getDao();

	httpServer = await createServer(9000, appContext);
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

const END = "END";

describe("Entity Tests", () => {
	const url: string = "http://127.0.0.1:9000/api";
	const wsUrl: string = "ws://127.0.0.1:9000/api";

	test("Test Messages", async () => {

		return new Promise<void>(async (resolve, reject) => {
			const adminToken: string = await login(url, ADMIN, ADMIN_PASSWORD, []);
			const adminHeaders: Header[] = [{ name: "Authorization", value: `Bearer ${adminToken}` }];
			const userInput: UserInput = {
				email: 'fred@bloggs.com',
				message: [],
				name: 'Fred Bloggs'
			};
			const password: string = "password";
			const user: User = await register(url, userInput, "password", adminHeaders);
			const MAX_MESSAGES = 5;
			let receivedMessages: Message[] = [];
			let sentMessages: Message[] = [];

			expect(user.email).toEqual(userInput.email);

			const token: string = await login(url, userInput.email, password, []);
			const headers: Header[] = [{ name: "Authorization", value: `Bearer ${token}` }];

			const webSocketHeaders: Header[] = [{ name: "authorization", value: `Bearer ${token}` }];

			const subscriptionResult: GQLSubscriptionResult = await messageListener(wsUrl, webSocketHeaders, {
				next: async function (value: any): Promise<void> {

					if (value.errors && value.errors.length > 0) {
						throw new Error(value.errors[0].message)
					}

					const message: Message = value.data.messageListener;

					if (message.title == END) {

						expect(receivedMessages).toEqual(sentMessages);

						const deleteResult: boolean = await deleteUserByEmail(url, userInput.email, headers)

						expect(deleteResult).toEqual(true);

						await subscriptionResult.cleanup();

						if (subscriptionResult.client) {
							await subscriptionResult.client.dispose();
						}
					}
					else {
						receivedMessages.push(message);
					}
				},
				error: function (error): void {
					throw new Error("WebSocket error " + error);
				},
				complete: function (): void {
					resolve();
				}
			});

			if (subscriptionResult.error != "") {
				reject(subscriptionResult.error);
			}

			for (let sentCount = 0; sentCount < MAX_MESSAGES; sentCount++) {
				const messageInput: MessageInput = {
					content: "Content" + sentCount,
					sender: {
						email: user.email
					},
					title: 'Title' + sentCount
				};
				const message: Message = await sendMessage(url, messageInput, headers);

				sentMessages.push(message);
				expect(message.content).toEqual(messageInput.content);
				expect(message.sender.email).toEqual(messageInput.sender.email);

				const readMessage: Message | null = await getMessageById(url, message.id, headers);

				expect(readMessage).toEqual(message);
			}

			const messageInput: MessageInput = {
				content: END,
				sender: {
					email: user.email
				},
				title: END
			};
			const message: Message = await sendMessage(url, messageInput, headers);
		})
	})
})


