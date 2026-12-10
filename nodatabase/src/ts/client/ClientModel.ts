type AuthorPostCategory = {
	id: boolean;
	name: boolean;
}

type AuthorPost = {
	category: AuthorPostCategory;
	content: boolean;
	id: boolean;
	postDate: boolean;
	postType: boolean;
}

type Author = {
	address: boolean;
	birthDate: boolean;
	age: boolean;
	email: boolean;
	id: boolean;
	joined: boolean;
	name: boolean;
	isAlive: boolean;
	post: AuthorPost;
	scores: boolean;
}

type AuthorMutation = {
	createAuthor: Author & {
		__args: GraphQLArgs;
	};
	deleteAuthorById: {
		__args: GraphQLArgs;
	};
	updateAuthor: Author & {
		__args: GraphQLArgs;
	};
}

type CategoryPostAuthor = {
	address: boolean;
	birthDate: boolean;
	age: boolean;
	email: boolean;
	id: boolean;
	joined: boolean;
	name: boolean;
	isAlive: boolean;
	scores: boolean;
}

type CategoryPost = {
	author: CategoryPostAuthor;
	content: boolean;
	id: boolean;
	postDate: boolean;
	postType: boolean;
}

type Category = {
	id: boolean;
	name: boolean;
	post: CategoryPost;
}

type CategoryMutation = {
	createCategory: Category & {
		__args: GraphQLArgs;
	};
	deleteCategoryById: {
		__args: GraphQLArgs;
	};
	updateCategory: Category & {
		__args: GraphQLArgs;
	};
}

type PostAuthor = {
	address: boolean;
	birthDate: boolean;
	age: boolean;
	email: boolean;
	id: boolean;
	joined: boolean;
	name: boolean;
	isAlive: boolean;
	scores: boolean;
}

type PostCategory = {
	id: boolean;
	name: boolean;
}

type Post = {
	author: PostAuthor;
	category: PostCategory;
	content: boolean;
	id: boolean;
	postDate: boolean;
	postType: boolean;
}

type PostMutation = {
	createPost: Post & {
		__args: GraphQLArgs;
	};
	deletePostById: {
		__args: GraphQLArgs;
	};
	updatePost: Post & {
		__args: GraphQLArgs;
	};
}

type AuthorQuery = {
	readAuthorById: Author & {
		__args: GraphQLArgs;
	};
	readAuthorByIdPageAfter: Author & {
		__args: GraphQLArgs;
	};
	readAuthorByIdPageFrom: Author & {
		__args: GraphQLArgs;
	};
	readAuthorByPage: Author & {
		__args: GraphQLArgs;
	};
	readAuthorCount: boolean;
}

type CategoryQuery = {
	readCategoryById: Category & {
		__args: GraphQLArgs;
	};
	readCategoryByIdPageAfter: Category & {
		__args: GraphQLArgs;
	};
	readCategoryByIdPageFrom: Category & {
		__args: GraphQLArgs;
	};
	readCategoryByPage: Category & {
		__args: GraphQLArgs;
	};
	readCategoryCount: boolean;
}

type PostQuery = {
	readPostById: Post & {
		__args: GraphQLArgs;
	};
	readPostByIdPageAfter: Post & {
		__args: GraphQLArgs;
	};
	readPostByIdPageFrom: Post & {
		__args: GraphQLArgs;
	};
	readPostByPage: Post & {
		__args: GraphQLArgs;
	};
	readPostCount: boolean;
}

type Statistics = {
	authorCount: boolean;
	categoryCount: boolean;
	postCount: boolean;
}

type SubscriptionEntityDelete = {
	entity: boolean;
	rowsDeleted: boolean;
}

type EntitySubscription = {
	createdAuthor: Author;
	createdCategory: Category;
	createdPost: Post;
	deletedAuthor: SubscriptionEntityDelete;
	deletedCategory: SubscriptionEntityDelete;
	deletedPost: SubscriptionEntityDelete;
	updatedAuthor: Author;
	updatedCategory: Category;
	updatedPost: Post;
}

const CompleteAuthorPostCategory: AuthorPostCategory = {
	id: true,
	name: true,
}

const CompleteAuthorPost: AuthorPost = {
	category: { ...CompleteAuthorPostCategory },
	content: true,
	id: true,
	postDate: true,
	postType: true,
}

const CompleteAuthor: Author = {
	address: true,
	birthDate: true,
	age: true,
	email: true,
	id: true,
	joined: true,
	name: true,
	isAlive: true,
	post: { ...CompleteAuthorPost },
	scores: true,
}

const CompleteAuthorMutation: AuthorMutation = {
	createAuthor: {
		__args: {
			args: [{ name: "author", value: "$author" }],
			selected: true
		},
		...CompleteAuthor
	},
	deleteAuthorById: {
		__args: {
			args: [{ name: "id", value: "$id" }],
			selected: true
		},
	},
	updateAuthor: {
		__args: {
			args: [{ name: "author", value: "$author" }],
			selected: true
		},
		...CompleteAuthor
	},
}

const CompleteCategoryPostAuthor: CategoryPostAuthor = {
	address: true,
	birthDate: true,
	age: true,
	email: true,
	id: true,
	joined: true,
	name: true,
	isAlive: true,
	scores: true,
}

const CompleteCategoryPost: CategoryPost = {
	author: { ...CompleteCategoryPostAuthor },
	content: true,
	id: true,
	postDate: true,
	postType: true,
}

const CompleteCategory: Category = {
	id: true,
	name: true,
	post: { ...CompleteCategoryPost },
}

const CompleteCategoryMutation: CategoryMutation = {
	createCategory: {
		__args: {
			args: [{ name: "category", value: "$category" }],
			selected: true
		},
		...CompleteCategory
	},
	deleteCategoryById: {
		__args: {
			args: [{ name: "id", value: "$id" }],
			selected: true
		},
	},
	updateCategory: {
		__args: {
			args: [{ name: "category", value: "$category" }],
			selected: true
		},
		...CompleteCategory
	},
}

const CompletePostAuthor: PostAuthor = {
	address: true,
	birthDate: true,
	age: true,
	email: true,
	id: true,
	joined: true,
	name: true,
	isAlive: true,
	scores: true,
}

const CompletePostCategory: PostCategory = {
	id: true,
	name: true,
}

const CompletePost: Post = {
	author: { ...CompletePostAuthor },
	category: { ...CompletePostCategory },
	content: true,
	id: true,
	postDate: true,
	postType: true,
}

const CompletePostMutation: PostMutation = {
	createPost: {
		__args: {
			args: [{ name: "post", value: "$post" }],
			selected: true
		},
		...CompletePost
	},
	deletePostById: {
		__args: {
			args: [{ name: "id", value: "$id" }],
			selected: true
		},
	},
	updatePost: {
		__args: {
			args: [{ name: "post", value: "$post" }],
			selected: true
		},
		...CompletePost
	},
}

const CompleteAuthorQuery: AuthorQuery = {
	readAuthorById: {
		__args: {
			args: [{ name: "id", value: "$id" }],
			selected: true
		},
		...CompleteAuthor
	},
	readAuthorByIdPageAfter: {
		__args: {
			args: [{ name: "id", value: "$id" }, { name: "limit", value: "$limit" }],
			selected: true
		},
		...CompleteAuthor
	},
	readAuthorByIdPageFrom: {
		__args: {
			args: [{ name: "id", value: "$id" }, { name: "limit", value: "$limit" }],
			selected: true
		},
		...CompleteAuthor
	},
	readAuthorByPage: {
		__args: {
			args: [{ name: "start", value: "$start" }, { name: "limit", value: "$limit" }, { name: "order", value: "$order" }],
			selected: true
		},
		...CompleteAuthor
	},
	readAuthorCount: true,
}

const CompleteCategoryQuery: CategoryQuery = {
	readCategoryById: {
		__args: {
			args: [{ name: "id", value: "$id" }],
			selected: true
		},
		...CompleteCategory
	},
	readCategoryByIdPageAfter: {
		__args: {
			args: [{ name: "id", value: "$id" }, { name: "limit", value: "$limit" }],
			selected: true
		},
		...CompleteCategory
	},
	readCategoryByIdPageFrom: {
		__args: {
			args: [{ name: "id", value: "$id" }, { name: "limit", value: "$limit" }],
			selected: true
		},
		...CompleteCategory
	},
	readCategoryByPage: {
		__args: {
			args: [{ name: "start", value: "$start" }, { name: "limit", value: "$limit" }, { name: "order", value: "$order" }],
			selected: true
		},
		...CompleteCategory
	},
	readCategoryCount: true,
}

const CompletePostQuery: PostQuery = {
	readPostById: {
		__args: {
			args: [{ name: "id", value: "$id" }],
			selected: true
		},
		...CompletePost
	},
	readPostByIdPageAfter: {
		__args: {
			args: [{ name: "id", value: "$id" }, { name: "limit", value: "$limit" }],
			selected: true
		},
		...CompletePost
	},
	readPostByIdPageFrom: {
		__args: {
			args: [{ name: "id", value: "$id" }, { name: "limit", value: "$limit" }],
			selected: true
		},
		...CompletePost
	},
	readPostByPage: {
		__args: {
			args: [{ name: "start", value: "$start" }, { name: "limit", value: "$limit" }, { name: "order", value: "$order" }],
			selected: true
		},
		...CompletePost
	},
	readPostCount: true,
}

const CompleteStatistics: Statistics = {
	authorCount: true,
	categoryCount: true,
	postCount: true,
}

const CompleteSubscriptionEntityDelete: SubscriptionEntityDelete = {
	entity: true,
	rowsDeleted: true,
}

const CompleteEntitySubscription: EntitySubscription = {
	createdAuthor: { ...CompleteAuthor },
	createdCategory: { ...CompleteCategory },
	createdPost: { ...CompletePost },
	deletedAuthor: { ...CompleteSubscriptionEntityDelete },
	deletedCategory: { ...CompleteSubscriptionEntityDelete },
	deletedPost: { ...CompleteSubscriptionEntityDelete },
	updatedAuthor: { ...CompleteAuthor },
	updatedCategory: { ...CompleteCategory },
	updatedPost: { ...CompletePost },
}

const EmptyAuthorPostCategory: AuthorPostCategory = {
	id: false,
	name: false,
}

const EmptyAuthorPost: AuthorPost = {
	category: { ...EmptyAuthorPostCategory },
	content: false,
	id: false,
	postDate: false,
	postType: false,
}

const EmptyAuthor: Author = {
	address: false,
	birthDate: false,
	age: false,
	email: false,
	id: false,
	joined: false,
	name: false,
	isAlive: false,
	post: { ...EmptyAuthorPost },
	scores: false,
}

const EmptyAuthorMutation: AuthorMutation = {
	createAuthor: {
		__args: {
			args: [{ name: "author", value: "$author" }],
			selected: false
		},
		...EmptyAuthor
	},
	deleteAuthorById: {
		__args: {
			args: [{ name: "id", value: "$id" }],
			selected: false
		},
	},
	updateAuthor: {
		__args: {
			args: [{ name: "author", value: "$author" }],
			selected: false
		},
		...EmptyAuthor
	},
}

const EmptyCategoryPostAuthor: CategoryPostAuthor = {
	address: false,
	birthDate: false,
	age: false,
	email: false,
	id: false,
	joined: false,
	name: false,
	isAlive: false,
	scores: false,
}

const EmptyCategoryPost: CategoryPost = {
	author: { ...EmptyCategoryPostAuthor },
	content: false,
	id: false,
	postDate: false,
	postType: false,
}

const EmptyCategory: Category = {
	id: false,
	name: false,
	post: { ...EmptyCategoryPost },
}

const EmptyCategoryMutation: CategoryMutation = {
	createCategory: {
		__args: {
			args: [{ name: "category", value: "$category" }],
			selected: false
		},
		...EmptyCategory
	},
	deleteCategoryById: {
		__args: {
			args: [{ name: "id", value: "$id" }],
			selected: false
		},
	},
	updateCategory: {
		__args: {
			args: [{ name: "category", value: "$category" }],
			selected: false
		},
		...EmptyCategory
	},
}

const EmptyPostAuthor: PostAuthor = {
	address: false,
	birthDate: false,
	age: false,
	email: false,
	id: false,
	joined: false,
	name: false,
	isAlive: false,
	scores: false,
}

const EmptyPostCategory: PostCategory = {
	id: false,
	name: false,
}

const EmptyPost: Post = {
	author: { ...EmptyPostAuthor },
	category: { ...EmptyPostCategory },
	content: false,
	id: false,
	postDate: false,
	postType: false,
}

const EmptyPostMutation: PostMutation = {
	createPost: {
		__args: {
			args: [{ name: "post", value: "$post" }],
			selected: false
		},
		...EmptyPost
	},
	deletePostById: {
		__args: {
			args: [{ name: "id", value: "$id" }],
			selected: false
		},
	},
	updatePost: {
		__args: {
			args: [{ name: "post", value: "$post" }],
			selected: false
		},
		...EmptyPost
	},
}

const EmptyAuthorQuery: AuthorQuery = {
	readAuthorById: {
		__args: {
			args: [{ name: "id", value: "$id" }],
			selected: false
		},
		...EmptyAuthor
	},
	readAuthorByIdPageAfter: {
		__args: {
			args: [{ name: "id", value: "$id" }, { name: "limit", value: "$limit" }],
			selected: false
		},
		...EmptyAuthor
	},
	readAuthorByIdPageFrom: {
		__args: {
			args: [{ name: "id", value: "$id" }, { name: "limit", value: "$limit" }],
			selected: false
		},
		...EmptyAuthor
	},
	readAuthorByPage: {
		__args: {
			args: [{ name: "start", value: "$start" }, { name: "limit", value: "$limit" }, { name: "order", value: "$order" }],
			selected: false
		},
		...EmptyAuthor
	},
	readAuthorCount: false,
}

const EmptyCategoryQuery: CategoryQuery = {
	readCategoryById: {
		__args: {
			args: [{ name: "id", value: "$id" }],
			selected: false
		},
		...EmptyCategory
	},
	readCategoryByIdPageAfter: {
		__args: {
			args: [{ name: "id", value: "$id" }, { name: "limit", value: "$limit" }],
			selected: false
		},
		...EmptyCategory
	},
	readCategoryByIdPageFrom: {
		__args: {
			args: [{ name: "id", value: "$id" }, { name: "limit", value: "$limit" }],
			selected: false
		},
		...EmptyCategory
	},
	readCategoryByPage: {
		__args: {
			args: [{ name: "start", value: "$start" }, { name: "limit", value: "$limit" }, { name: "order", value: "$order" }],
			selected: false
		},
		...EmptyCategory
	},
	readCategoryCount: false,
}

const EmptyPostQuery: PostQuery = {
	readPostById: {
		__args: {
			args: [{ name: "id", value: "$id" }],
			selected: false
		},
		...EmptyPost
	},
	readPostByIdPageAfter: {
		__args: {
			args: [{ name: "id", value: "$id" }, { name: "limit", value: "$limit" }],
			selected: false
		},
		...EmptyPost
	},
	readPostByIdPageFrom: {
		__args: {
			args: [{ name: "id", value: "$id" }, { name: "limit", value: "$limit" }],
			selected: false
		},
		...EmptyPost
	},
	readPostByPage: {
		__args: {
			args: [{ name: "start", value: "$start" }, { name: "limit", value: "$limit" }, { name: "order", value: "$order" }],
			selected: false
		},
		...EmptyPost
	},
	readPostCount: false,
}

const EmptyStatistics: Statistics = {
	authorCount: false,
	categoryCount: false,
	postCount: false,
}

const EmptySubscriptionEntityDelete: SubscriptionEntityDelete = {
	entity: false,
	rowsDeleted: false,
}

const EmptyEntitySubscription: EntitySubscription = {
	createdAuthor: { ...EmptyAuthor },
	createdCategory: { ...EmptyCategory },
	createdPost: { ...EmptyPost },
	deletedAuthor: { ...EmptySubscriptionEntityDelete },
	deletedCategory: { ...EmptySubscriptionEntityDelete },
	deletedPost: { ...EmptySubscriptionEntityDelete },
	updatedAuthor: { ...EmptyAuthor },
	updatedCategory: { ...EmptyCategory },
	updatedPost: { ...EmptyPost },
}

export type GraphQLOperationArg = {
	argName: string;
	typeName: string;
}

export type GraphQLOperation = {
	name: string;
	arguments: GraphQLOperationArg[];
}

export type GraphQLArg = {
	name: string;
	value: string;
}

export type GraphQLArgs = {
	args: GraphQLArg[];
	selected: boolean;
}

export const GRAPHQL_ARGS = "__args";

export const GRAPHQL_OPERATION_NAME = "__operation";

export const GRAPHQL_UNION = "__on";

export type QueryClient = {
	__operation?: GraphQLOperation;
	author: AuthorQuery;
	category: CategoryQuery;
	post: PostQuery;
	getStatistics: Statistics;
}

export const CompleteQuery: QueryClient = {
	author: { ...CompleteAuthorQuery },
	category: { ...CompleteCategoryQuery },
	post: { ...CompletePostQuery },
	getStatistics: { ...CompleteStatistics },
}

export const EmptyQuery: QueryClient = {
	author: { ...EmptyAuthorQuery },
	category: { ...EmptyCategoryQuery },
	post: { ...EmptyPostQuery },
	getStatistics: { ...EmptyStatistics },
}

export type MutationClient = {
	__operation?: GraphQLOperation;
	author: AuthorMutation;
	category: CategoryMutation;
	post: PostMutation;
}

export const CompleteMutation: MutationClient = {
	author: { ...CompleteAuthorMutation },
	category: { ...CompleteCategoryMutation },
	post: { ...CompletePostMutation },
}

export const EmptyMutation: MutationClient = {
	author: { ...EmptyAuthorMutation },
	category: { ...EmptyCategoryMutation },
	post: { ...EmptyPostMutation },
}

export type SubscriptionClient = {
	__operation?: GraphQLOperation;
	entitySubscription: EntitySubscription;
}

export const CompleteSubscription: SubscriptionClient = {
	entitySubscription: { ...CompleteEntitySubscription },
}

export const EmptySubscription: SubscriptionClient = {
	entitySubscription: { ...EmptyEntitySubscription },
}

