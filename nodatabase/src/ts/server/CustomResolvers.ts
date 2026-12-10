
import { Author, AuthorInput, AuthorMutationCreateAuthor, AuthorMutationDeleteAuthorById, AuthorMutationUpdateAuthor, AuthorQueryReadAuthorById, AuthorQueryReadAuthorByIdPageAfter, AuthorQueryReadAuthorByIdPageFrom, AuthorQueryReadAuthorByPage, AuthorRefInput, Category, CategoryInput, CategoryMutationCreateCategory, CategoryMutationDeleteCategoryById, CategoryMutationUpdateCategory, CategoryQueryReadCategoryById, CategoryQueryReadCategoryByIdPageAfter, CategoryQueryReadCategoryByIdPageFrom, CategoryQueryReadCategoryByPage, CategoryRefInput, Post, PostInput, PostMutationCreatePost, PostMutationDeletePostById, PostMutationUpdatePost, PostQueryReadPostById, PostQueryReadPostByIdPageAfter, PostQueryReadPostByIdPageFrom, PostQueryReadPostByPage, Statistics } from '../model/GraphQLModel.js';
import { IAppContext } from './AppContext.js';
import { ResolverContext } from './Resolvers.js';

let authors: Author[] = [];
let categories: Category[] = [];
let posts: Post[] = [];

function findId(ids: number[]): number {
    const existingIds = new Set(ids.map(id => id));

    let id = 0;

    while (existingIds.has(id)) {
        id++;
    }

    return id;
}

export function createAuthor(appContext: IAppContext, args: AuthorMutationCreateAuthor, resolverContext: ResolverContext): Author {
    const authorInput: AuthorInput = args.author;
    const author: Author = {
        address: authorInput.address,
        birthDate: authorInput.birthDate,
        age: authorInput.age,
        email: authorInput.email,
        id: findId(authors.map(author => author.id)),
        joined: authorInput.joined,
        name: authorInput.name,
        isAlive: authorInput.isAlive,
        post: [],
        scores: authorInput.scores
    }

    authors.push(author);

    authorInput.post.map(postInput => createPost(appContext, { post: { ...postInput, author: { id: author.id } } }, resolverContext));

    authors = [...authors].sort((a, b) => {
        return a.id - b.id;
    })

    return author;
}

export function deleteAuthorById(appContext: IAppContext, args: AuthorMutationDeleteAuthorById, resolverContext: ResolverContext): number {
    const current: number = authors.length;

    authors = authors.filter(author => author.id != args.id);

    return current - authors.length;
}

export function queryAuthorNames(appContext: IAppContext, resolverContext: ResolverContext): string[] {
    return authors.map(author => author.name)
}

export function readAuthorById(appContext: IAppContext, args: AuthorQueryReadAuthorById, resolverContext: ResolverContext): Author {
    const find: Author[] = authors.filter(author => author.id == args.id);

    if (find.length == 0) {
        throw new Error("Cannot find Author " + args.id)
    }

    return find[0];
}

export function readAuthorCount(appContext: IAppContext, resolverContext: ResolverContext): number {
    return authors.length;
}

export function readAuthorByIdPageAfter(appContext: IAppContext, args: AuthorQueryReadAuthorByIdPageAfter, resolverContext: ResolverContext): Author[] {
    const index = authors.findIndex(author => author.id === args.id);

    if (index < 0) {
        return [];
    }

    return authors.slice(index + 1, (index + 1 + args.limit));
}

export function readAuthorByIdPageFrom(appContext: IAppContext, args: AuthorQueryReadAuthorByIdPageFrom, resolverContext: ResolverContext): Author[] {
    const index = authors.findIndex(author => author.id === args.id);

    if (index < 0) {
        return [];
    }

    return authors.slice(index, (index + args.limit));
}

export function readAuthorByPage(appContext: IAppContext, args: AuthorQueryReadAuthorByPage, resolverContext: ResolverContext): Author[] {
    const start: number = args.start;
    const total: number = args.limit;

    if (start > (authors.length - 1)) {
        throw new Error("Invalid start argument")
    }

    if (start + total > (authors.length - 1)) {
        return authors.slice(start);
    }

    return authors.slice(start, total);
}

export function updateAuthor(appContext: IAppContext, args: AuthorMutationUpdateAuthor, resolverContext: ResolverContext): Author {
    const authorInput: AuthorInput = args.author;
    let author: Author = readAuthorById(appContext, { id: authorInput.id! }, resolverContext);

    author.address = authorInput.address;
    author.age = authorInput.age;
    author.email = authorInput.email;
    author.isAlive = authorInput.isAlive;
    author.joined = authorInput.joined;
    author.name = authorInput.name;

    return author;
}

export function createCategory(appContext: IAppContext, args: CategoryMutationCreateCategory, resolverContext: ResolverContext): Category {
    const categoryInput: CategoryInput = args.category;
    const category: Category = {
        id: findId(categories.map(category => category.id)),
        name: categoryInput.name,
        post: []
    }

    categories.push(category);

    return category;
}

export function deleteCategoryById(appContext: IAppContext, args: CategoryMutationDeleteCategoryById, resolverContext: ResolverContext): number {
    const current: number = categories.length;

    categories = categories.filter(category => category.id != args.id);

    return current - categories.length;
}

export function readCategoryById(appContext: IAppContext, args: CategoryQueryReadCategoryById, resolverContext: ResolverContext): Category {
    const find: Category[] = categories.filter(author => author.id == args.id);

    if (find.length == 0) {
        throw new Error("Cannot find Category " + args.id)
    }

    return find[0];
}

export function readCategoryByIdPageAfter(appContext: IAppContext, args: CategoryQueryReadCategoryByIdPageAfter, resolverContext: ResolverContext): Category[] {
    const index = categories.findIndex(author => author.id === args.id);

    if (index < 0) {
        return [];
    }

    return categories.slice(index + 1, (index + 1 + args.limit));
}

export function readCategoryByIdPageFrom(appContext: IAppContext, args: CategoryQueryReadCategoryByIdPageFrom, resolverContext: ResolverContext): Category[] {
    const index = categories.findIndex(author => author.id === args.id);

    if (index < 0) {
        return [];
    }

    return categories.slice(index, (index + args.limit));
}

export function readCategoryByPage(appContext: IAppContext, args: CategoryQueryReadCategoryByPage, resolverContext: ResolverContext): Category[] {
    const start: number = args.start;
    const total: number = args.limit;

    if (start > (categories.length - 1)) {
        throw new Error("Invalid start argument")
    }

    if (start + total > (categories.length - 1)) {
        return categories.slice(start);
    }

    return categories.slice(start, total);
}

export function readCategoryCount(appContext: IAppContext, resolverContext: ResolverContext): number {
    return categories.length;
}

export function updateCategory(appContext: IAppContext, args: CategoryMutationUpdateCategory, resolverContext: ResolverContext): Category {
    const categoryInput: CategoryInput = args.category;
    let category: Category = readCategoryById(appContext, { id: args.category.id! }, resolverContext);

    category.name = categoryInput.name;
    category.post = categoryInput.post.map(postInput => createPost(appContext, { post: { ...postInput, category: { id: category.id } } }, resolverContext));

    return category;
}

export function createPost(appContext: IAppContext, args: PostMutationCreatePost, resolverContext: ResolverContext): Post {
    const postInput: PostInput = args.post;
    const post: Post = {
        author: readAuthorById(appContext, postInput.author, resolverContext),
        category: readCategoryById(appContext, postInput.category, resolverContext),
        content: postInput.content,
        id: findId(posts.map(post => post.id)),
        postDate: postInput.postDate,
        postType: postInput.postType
    }

    posts.push(post);

    return post;
}

export function deletePostById(appContext: IAppContext, args: PostMutationDeletePostById, resolverContext: ResolverContext): number {
    const current: number = posts.length;

    posts = posts.filter(post => post.id != args.id);

    return current - posts.length;
}

export function readPostById(appContext: IAppContext, args: PostQueryReadPostById, resolverContext: ResolverContext): Post {
    const find: Post[] = posts.filter(author => author.id == args.id);

    if (find.length == 0) {
        throw new Error("Cannot find Post " + args.id)
    }

    return find[0];
}

export function readPostByIdPageAfter(appContext: IAppContext, args: PostQueryReadPostByIdPageAfter, resolverContext: ResolverContext): Post[] {
    const index = posts.findIndex(post => post.id === args.id);

    if (index < 0) {
        return [];
    }

    return posts.slice(index + 1, (index + 1 + args.limit));
}

export function readPostByIdPageFrom(appContext: IAppContext, args: PostQueryReadPostByIdPageFrom, resolverContext: ResolverContext): Post[] {
    const index = posts.findIndex(post => post.id === args.id);

    if (index < 0) {
        return [];
    }

    return posts.slice(index, (index + args.limit));
}

export function readPostByPage(appContext: IAppContext, args: PostQueryReadPostByPage, resolverContext: ResolverContext): Post[] {
    const start: number = args.start;
    const total: number = args.limit;

    if (start > (posts.length - 1)) {
        throw new Error("Invalid start argument")
    }

    if (start + total > (posts.length - 1)) {
        return posts.slice(start);
    }

    return posts.slice(start, total);
}

export function readPostCount(appContext: IAppContext, resolverContext: ResolverContext): number {
    return posts.length;
}

export function updatePost(appContext: IAppContext, args: PostMutationUpdatePost, resolverContext: ResolverContext): Post {
    const postInput: PostInput = args.post;
    let post: Post = readPostById(appContext, { id: postInput.id! }, resolverContext);

    post.author = readAuthorById(appContext, postInput.author, resolverContext);
    post.category = readCategoryById(appContext, postInput.category, resolverContext);
    post.content = postInput.content;
    post.postDate = postInput.postDate;
    post.postType = postInput.postType;

    return post;
}

export function getStatistics(appContext: IAppContext, resolverContext: ResolverContext): Statistics {
    return {
        authorCount: authors.length,
        categoryCount: categories.length,
        postCount: posts.length
    };
}
