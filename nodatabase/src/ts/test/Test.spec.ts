import { afterAll, beforeAll, describe, expect, test } from '@jest/globals';
import http from 'http';
import { isEqual } from 'es-toolkit';

import { Author, AuthorInput, Category, CategoryInput, Post, PostInput } from '../model/GraphQLModel.js';
import { createAuthor, createCategory, createPost, deleteAuthorById, deleteCategoryById, deletePostById, readAuthorById, readAuthorByPage, readAuthorCount, readCategoryById, readCategoryByPage, readCategoryCount, readPostById, readPostByPage, readPostCount, updateAuthor, updateCategory, updatePost } from '../client/EntityClient.js';
import { copyAuthorInput, copyCategoryInput, copyPostInput, createAuthorInput, createCategoryInput, createPostInput, randomBoolean, randomDecimal, randomFixed, randomFixedString, randomFloat, randomInteger, randomString, randomTiny } from '../test/TestData.js';
import AppContext, { IAppContext } from '../server/AppContext.js';
import createServer from '../server/Server.js';

let httpServer: http.Server;
let appContext: IAppContext;

beforeAll(async () => {
	appContext = await AppContext.getInstance();
	httpServer = await createServer(9000, appContext);
})

afterAll(async () => {
	if (httpServer != null) {
		await httpServer.closeAllConnections();
		await httpServer.close();
	}
})

function compareAuthor(authorInput: AuthorInput, author: Author) {
	expect(author.address).toEqual(authorInput.address);
	expect(author.birthDate.toDateString()).toEqual(authorInput.birthDate.toDateString());
	expect(author.age).toEqual(authorInput.age);
	expect(author.email).toEqual(authorInput.email);
	expect(author.joined).toEqual(authorInput.joined);
	expect(author.name).toEqual(authorInput.name);
	expect(author.isAlive).toEqual(authorInput.isAlive);

	for (let postCount = 0; postCount < author.post.length; postCount++) {
		expect(author.post[postCount].content).toEqual(authorInput.post[postCount].content);
		expect(author.post[postCount].postDate.toDateString()).toEqual(authorInput.post[postCount].postDate.toDateString());
		expect(author.post[postCount].postType).toEqual(authorInput.post[postCount].postType);
	}
	expect(author.scores.length).toEqual(authorInput.scores.length);

	for (let scoresCount = 0; scoresCount < author.scores.length; scoresCount++) {
		expect(author.scores[scoresCount]).toEqual(authorInput.scores[scoresCount]);
	}
}

function compareCategory(categoryInput: CategoryInput, category: Category) {
	expect(category.name).toEqual(categoryInput.name);

	for (let postCount = 0; postCount < category.post.length; postCount++) {
		expect(category.post[postCount].content).toEqual(categoryInput.post[postCount].content);
		expect(category.post[postCount].postDate.toDateString()).toEqual(categoryInput.post[postCount].postDate.toDateString());
		expect(category.post[postCount].postType).toEqual(categoryInput.post[postCount].postType);
	}
}

function comparePost(postInput: PostInput, post: Post) {
	expect(post.content).toEqual(postInput.content);
	expect(post.postDate.toDateString()).toEqual(postInput.postDate.toDateString());
	expect(post.postType).toEqual(postInput.postType);
}

describe("API Tests", () => {
	const url: string = "http://127.0.0.1:9000/api";

	test("Test Author.readAuthorById", async () => {
		const initialCount: number = await readAuthorCount(url, []);
		const categoryInput: CategoryInput = createCategoryInput();
		const createdCategory: Category | undefined = await createCategory(url, categoryInput, []);

		if (!createdCategory) {
			throw new Error("Cannot create Category");
		}

		const authorInput: AuthorInput = createAuthorInput(true);

		authorInput.post[0].category.id = createdCategory.id;

		const createdAuthor: Author | undefined = await createAuthor(url, authorInput, []);

		if (!createdAuthor) {
			throw new Error("Cannot create Author");
		}

		compareAuthor(authorInput, createdAuthor);

		const postCreateCount: number = await readAuthorCount(url, []);

		expect(postCreateCount).toBeGreaterThanOrEqual(initialCount + 1);

		const pagedAuthor: Author[] = await readAuthorByPage(url, initialCount, 1, [], []);

		expect(pagedAuthor.length).toBeGreaterThan(0);

		const foundAuthorById: Author | undefined = await readAuthorById(url, createdAuthor.id, []);

		if (!foundAuthorById) {
			throw new Error("Cannot find Author");
		}

		expect(isEqual(foundAuthorById, createdAuthor)).toBeTruthy();

		const changeAuthor: AuthorInput = copyAuthorInput(createdAuthor);

		changeAuthor.address = randomString();
		changeAuthor.age = randomInteger();
		changeAuthor.email = randomFixedString(255);
		changeAuthor.joined = randomInteger();
		changeAuthor.name = randomFixedString(255);
		changeAuthor.isAlive = randomBoolean();

		const updatedAuthor: Author | undefined = await updateAuthor(url, changeAuthor, []);

		if (!updatedAuthor) {
			throw new Error("Cannot update Author");
		}

		compareAuthor(changeAuthor, updatedAuthor);

		const deleted: boolean = await deleteAuthorById(url, createdAuthor.id, []);

		expect(deleted).toBeTruthy();

		await deleteCategoryById(url, createdCategory.id, []);
	})

	test("Test Category.readCategoryById", async () => {
		const initialCount: number = await readCategoryCount(url, []);
		const categoryInput: CategoryInput = createCategoryInput();
		const createdCategory: Category | undefined = await createCategory(url, categoryInput, []);

		if (!createdCategory) {
			throw new Error("Cannot create Category");
		}

		compareCategory(categoryInput, createdCategory);

		const postCreateCount: number = await readCategoryCount(url, []);

		expect(postCreateCount).toBeGreaterThanOrEqual(initialCount + 1);

		const pagedCategory: Category[] = await readCategoryByPage(url, initialCount, 1, [], []);

		expect(pagedCategory.length).toBeGreaterThan(0);

		const foundCategoryById: Category | undefined = await readCategoryById(url, createdCategory.id, []);

		if (!foundCategoryById) {
			throw new Error("Cannot find Category");
		}

		expect(isEqual(foundCategoryById, createdCategory)).toBeTruthy();

		const changeCategory: CategoryInput = copyCategoryInput(createdCategory);

		changeCategory.name = randomFixedString(255);

		const updatedCategory: Category | undefined = await updateCategory(url, changeCategory, []);

		if (!updatedCategory) {
			throw new Error("Cannot update Category");
		}

		compareCategory(changeCategory, updatedCategory);

		const deleted: boolean = await deleteCategoryById(url, createdCategory.id, []);

		expect(deleted).toBeTruthy();
	})

	test("Test Post.readPostById", async () => {
		const initialCount: number = await readPostCount(url, []);
		const authorInput: AuthorInput = createAuthorInput(false);
		const createdAuthor: Author | undefined = await createAuthor(url, authorInput, []);

		if (!createdAuthor) {
			throw new Error("Cannot create Author");
		}

		const categoryInput: CategoryInput = createCategoryInput();
		const createdCategory: Category | undefined = await createCategory(url, categoryInput, []);

		if (!createdCategory) {
			throw new Error("Cannot create Category");
		}

		const postInput: PostInput = createPostInput();

		postInput.author.id = createdAuthor.id;
		postInput.category.id = createdCategory.id;

		const createdPost: Post | undefined = await createPost(url, postInput, []);

		if (!createdPost) {
			throw new Error("Cannot create Post");
		}

		comparePost(postInput, createdPost);

		const postCreateCount: number = await readPostCount(url, []);

		expect(postCreateCount).toBeGreaterThanOrEqual(initialCount + 1);

		const pagedPost: Post[] = await readPostByPage(url, initialCount, 1, [], []);

		expect(pagedPost.length).toBeGreaterThan(0);

		const foundPostById: Post | undefined = await readPostById(url, createdPost.id, []);

		if (!foundPostById) {
			throw new Error("Cannot find Post");
		}

		expect(isEqual(foundPostById, createdPost)).toBeTruthy();

		const changePost: PostInput = copyPostInput(createdPost);

		changePost.content = randomString();
		changePost.postType = randomString();

		const updatedPost: Post | undefined = await updatePost(url, changePost, []);

		if (!updatedPost) {
			throw new Error("Cannot update Post");
		}

		comparePost(changePost, updatedPost);

		const deleted: boolean = await deletePostById(url, createdPost.id, []);

		expect(deleted).toBeTruthy();

		await deleteCategoryById(url, createdCategory.id, []);
		await deleteAuthorById(url, createdAuthor.id, []);
	})

})
