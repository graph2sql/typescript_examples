import * as crypto from 'crypto';

import { Author, AuthorInput, AuthorMutation, AuthorPostInput, AuthorQuery, AuthorRefInput, Category, CategoryInput, CategoryMutation, CategoryPostInput, CategoryQuery, CategoryRefInput, EntitySubscription, EntitySubscriptionPayload, Post, PostInput, PostMutation, PostQuery, SortOrder, Statistics, SubscriptionAction, SubscriptionEntityDelete } from '../model/GraphQLModel.js';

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

export function copyAuthorInput(author: Author): AuthorInput {
	const authorInput: AuthorInput = {
		address: author.address,
		birthDate: author.birthDate,
		age: author.age,
		email: author.email,
		id: author.id,
		joined: author.joined,
		name: author.name,
		isAlive: author.isAlive,
		post: author.post.map(post => {
			return {
				category: {
					id: post.category.id
				},
				content: post.content,
				id: post.id,
				postDate: post.postDate,
				postType: post.postType
			}
		}),
		scores: [...author.scores]
	};

	return authorInput;
}

export function copyCategoryInput(category: Category): CategoryInput {
	const categoryInput: CategoryInput = {
		id: category.id,
		name: category.name,
		post: category.post.map(post => {
			return {
				author: {
					id: post.author.id
				},
				content: post.content,
				id: post.id,
				postDate: post.postDate,
				postType: post.postType
			}
		})
	};

	return categoryInput;
}

export function copyPostInput(post: Post): PostInput {
	const postInput: PostInput = {
		author: {
			id: post.author.id
		},
		category: {
			id: post.category.id
		},
		content: post.content,
		id: post.id,
		postDate: post.postDate,
		postType: post.postType
	};

	return postInput;
}

export function createAuthorPostInput(): AuthorPostInput {
	return {
		category: {
			id: randomInteger()
		},
		content: randomString(),
		id: undefined,
		postDate: new Date(new Date().setMilliseconds(0)),
		postType: randomString()
	};
}

export function createAuthorInput(addChildren: boolean): AuthorInput {
	return {
		address: randomString(),
		birthDate: new Date(new Date().setMilliseconds(0)),
		age: randomInteger(),
		email: randomFixedString(255),
		id: undefined,
		joined: randomInteger(),
		name: randomFixedString(255),
		isAlive: randomBoolean(),
		post: (addChildren) ? [createAuthorPostInput()] : [],
		scores: [ randomInteger()]
	};
}

export function createCategoryInput(): CategoryInput {
	return {
		id: undefined,
		name: randomFixedString(255),
		post: []
	};
}

export function createPostInput(): PostInput {
	return {
		author: {
			id: randomInteger()
		},
		category: {
			id: randomInteger()
		},
		content: randomString(),
		id: undefined,
		postDate: new Date(new Date().setMilliseconds(0)),
		postType: randomString()
	};
}

