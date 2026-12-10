import { isEqual } from 'es-toolkit';

import { Author, AuthorInput, Category, CategoryInput, Post, PostInput } from '../model/GraphQLModel.js';
import { createAuthor, createCategory, createPost, deleteAuthorById, deleteCategoryById, deletePostById, readAuthorById, readAuthorByPage, readAuthorCount, readCategoryById, readCategoryByPage, readCategoryCount, readPostById, readPostByPage, readPostCount, updateAuthor, updateCategory, updatePost } from '../client/EntityClient.js';
import { copyAuthorInput, copyCategoryInput, copyPostInput, createAuthorInput, createCategoryInput, createPostInput, randomBoolean, randomDecimal, randomFixed, randomFixedString, randomFloat, randomInteger, randomString, randomTiny } from '../test/TestData.js';

async function testAuthorById(url: string) {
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

	const postCreateCount: number = await readAuthorCount(url, []);

	if (!(postCreateCount >= initialCount + 1)) {
		throw new Error("Number of Author entities should be greater than " + (initialCount + 1));
	}

	const pagedAuthor: Author[] = await readAuthorByPage(url, initialCount, 1, [], []);

	if (!(pagedAuthor.length > 0)) {
		throw new Error("Number of Author entities should be greater than 0");
	}

	const foundAuthorById: Author | undefined = await readAuthorById(url, createdAuthor.id, []);

	if (!foundAuthorById) {
		throw new Error("Cannot find Author");
	}

	if (!isEqual(foundAuthorById, createdAuthor)) {
		throw new Error("Cannot find Author");
	}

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

	const deleted: boolean = await deleteAuthorById(url, createdAuthor.id, []);

	if (!deleted) {
		throw new Error("Cannot delete Author");
	}

	await deleteCategoryById(url, createdCategory.id, []);
}

async function testCategoryById(url: string) {
	const initialCount: number = await readCategoryCount(url, []);
	const categoryInput: CategoryInput = createCategoryInput();
	const createdCategory: Category | undefined = await createCategory(url, categoryInput, []);

	if (!createdCategory) {
		throw new Error("Cannot create Category");
	}

	const postCreateCount: number = await readCategoryCount(url, []);

	if (!(postCreateCount >= initialCount + 1)) {
		throw new Error("Number of Category entities should be greater than " + (initialCount + 1));
	}

	const pagedCategory: Category[] = await readCategoryByPage(url, initialCount, 1, [], []);

	if (!(pagedCategory.length > 0)) {
		throw new Error("Number of Category entities should be greater than 0");
	}

	const foundCategoryById: Category | undefined = await readCategoryById(url, createdCategory.id, []);

	if (!foundCategoryById) {
		throw new Error("Cannot find Category");
	}

	if (!isEqual(foundCategoryById, createdCategory)) {
		throw new Error("Cannot find Category");
	}

	const changeCategory: CategoryInput = copyCategoryInput(createdCategory);

	changeCategory.name = randomFixedString(255);

	const updatedCategory: Category | undefined = await updateCategory(url, changeCategory, []);

	if (!updatedCategory) {
		throw new Error("Cannot update Category");
	}

	const deleted: boolean = await deleteCategoryById(url, createdCategory.id, []);

	if (!deleted) {
		throw new Error("Cannot delete Category");
	}
}

async function testPostById(url: string) {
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

	const postCreateCount: number = await readPostCount(url, []);

	if (!(postCreateCount >= initialCount + 1)) {
		throw new Error("Number of Post entities should be greater than " + (initialCount + 1));
	}

	const pagedPost: Post[] = await readPostByPage(url, initialCount, 1, [], []);

	if (!(pagedPost.length > 0)) {
		throw new Error("Number of Post entities should be greater than 0");
	}

	const foundPostById: Post | undefined = await readPostById(url, createdPost.id, []);

	if (!foundPostById) {
		throw new Error("Cannot find Post");
	}

	if (!isEqual(foundPostById, createdPost)) {
		throw new Error("Cannot find Post");
	}

	const changePost: PostInput = copyPostInput(createdPost);

	changePost.content = randomString();
	changePost.postType = randomString();

	const updatedPost: Post | undefined = await updatePost(url, changePost, []);

	if (!updatedPost) {
		throw new Error("Cannot update Post");
	}

	const deleted: boolean = await deletePostById(url, createdPost.id, []);

	if (!deleted) {
		throw new Error("Cannot delete Post");
	}

	await deleteCategoryById(url, createdCategory.id, []);
	await deleteAuthorById(url, createdAuthor.id, []);
}

type APIFunction = (url: string) => Promise<void>;

const apiFunctions: APIFunction[] = [
	testAuthorById,
	testCategoryById,
	testPostById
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

