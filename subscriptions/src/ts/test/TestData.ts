import * as crypto from 'crypto';

import { Credentials, CredentialsInput, Message, MessageInput, SortOrder, User, UserInput, UserMessageInput, UserRefInput } from '../model/GraphQLModel.js';

export function randomBoolean(): boolean {
	return Math.random() >= 0.5;
}

function randomDate(): Date {
	const now = Date.now();
	const oneDayMS = 24 * 60 * 60 * 1000;
	const randomTime = Math.floor(randomNumber(now - (oneDayMS * 365), now));

	return new Date(randomTime);
}

export function randomDecimal(precision: number, scale: number): number {
	const max = Math.pow(10, precision - scale) - 1;

	return Number(randomNumber(1, max).toFixed(scale));
}

export function randomFixed(precision: number, scale: number): number {
	const safePrecision = precision > 15 ? 15 : precision;
	const safeScale = Math.max(0, Math.min(scale, safePrecision - 1));
	const min = 10 ** -safeScale;
	const max = 10 ** (safePrecision - safeScale);

	return Number(randomNumber(min, max).toFixed(safeScale));
}

export function randomFloat(): number {
	return randomNumber(1, 10000);
}

export function randomInteger(): number {
	return Math.floor(randomNumber(1, 1000));
}

export function randomTiny(): number {
	return Math.floor(randomNumber(1, 127));
}

function randomNumber(min: number, max: number): number {
	return Math.random() * (max - min) + min;
}

export function randomFixedString(length: number): string {
	const chars: string[] = [...new Array(26)].map((x, index) => String.fromCharCode(97 + index));
	let result = "";

	[...Array(length)].forEach(x => {
		result += chars[(Math.floor(Math.random() * chars.length))];
	})
	return result;
}

export function randomString(): string {
	return randomFixedString(10);
}

function randomUUID(): string {
	return crypto.randomUUID();
}

export function copyCredentialsInput(credentials: Credentials): CredentialsInput {
	const credentialsInput: CredentialsInput = {
		id: credentials.id,
		password: credentials.password,
		user: {
			email: credentials.user.email
		}
	};

	return credentialsInput;
}

export function copyMessageInput(message: Message): MessageInput {
	const messageInput: MessageInput = {
		id: message.id,
		content: message.content,
		title: message.title,
		sender: {
			email: message.sender.email
		}
	};

	return messageInput;
}

export function copyUserInput(user: User): UserInput {
	const userInput: UserInput = {
		email: user.email,
		name: user.name,
		message: user.message.map(message => {
			return {
				id: message.id,
				content: message.content,
				title: message.title
			}
		})
	};

	return userInput;
}

export function createCredentialsInput(): CredentialsInput {
	return {
		id: undefined,
		password: randomString(),
		user: {
			email: randomString()
		}
	};
}

export function createMessageInput(): MessageInput {
	return {
		id: undefined,
		content: randomString(),
		title: randomString(),
		sender: {
			email: randomString()
		}
	};
}

export function createUserInput(): UserInput {
	return {
		email: randomString(),
		name: randomString(),
		message: []
	};
}

