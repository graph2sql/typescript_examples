type UserCredentials = {
	id: boolean;
	password: boolean;
}

type User = {
	email: boolean;
	name: boolean;
	credentials: UserCredentials;
	roles: boolean;
}

type UserMutation = {
	createUser: User & {
		__args: GraphQLArgs;
	};
	deleteUserByCredentials: {
		__args: GraphQLArgs;
	};
	deleteUserByEmail: {
		__args: GraphQLArgs;
	};
	updateUser: User & {
		__args: GraphQLArgs;
	};
}

type UserQuery = {
	readUserByCredentials: User & {
		__args: GraphQLArgs;
	};
	readUserByCredentialsPageAfter: User & {
		__args: GraphQLArgs;
	};
	readUserByCredentialsPageFrom: User & {
		__args: GraphQLArgs;
	};
	readUserByEmail: User & {
		__args: GraphQLArgs;
	};
	readUserByEmailPageAfter: User & {
		__args: GraphQLArgs;
	};
	readUserByEmailPageFrom: User & {
		__args: GraphQLArgs;
	};
	readUserByPage: User & {
		__args: GraphQLArgs;
	};
	readUserCount: boolean;
}

const CompleteUserCredentials: UserCredentials = {
	id: true,
	password: true,
}

const CompleteUser: User = {
	email: true,
	name: true,
	credentials: { ...CompleteUserCredentials },
	roles: true,
}

const CompleteUserMutation: UserMutation = {
	createUser: {
		__args: {
			args: [{ name: "user", value: "$user" }],
			selected: true
		},
		...CompleteUser
	},
	deleteUserByCredentials: {
		__args: {
			args: [{ name: "credentials", value: "$credentials" }],
			selected: true
		},
	},
	deleteUserByEmail: {
		__args: {
			args: [{ name: "email", value: "$email" }],
			selected: true
		},
	},
	updateUser: {
		__args: {
			args: [{ name: "user", value: "$user" }],
			selected: true
		},
		...CompleteUser
	},
}

const CompleteUserQuery: UserQuery = {
	readUserByCredentials: {
		__args: {
			args: [{ name: "credentials", value: "$credentials" }],
			selected: true
		},
		...CompleteUser
	},
	readUserByCredentialsPageAfter: {
		__args: {
			args: [{ name: "credentials", value: "$credentials" }, { name: "limit", value: "$limit" }],
			selected: true
		},
		...CompleteUser
	},
	readUserByCredentialsPageFrom: {
		__args: {
			args: [{ name: "credentials", value: "$credentials" }, { name: "limit", value: "$limit" }],
			selected: true
		},
		...CompleteUser
	},
	readUserByEmail: {
		__args: {
			args: [{ name: "email", value: "$email" }],
			selected: true
		},
		...CompleteUser
	},
	readUserByEmailPageAfter: {
		__args: {
			args: [{ name: "email", value: "$email" }, { name: "limit", value: "$limit" }],
			selected: true
		},
		...CompleteUser
	},
	readUserByEmailPageFrom: {
		__args: {
			args: [{ name: "email", value: "$email" }, { name: "limit", value: "$limit" }],
			selected: true
		},
		...CompleteUser
	},
	readUserByPage: {
		__args: {
			args: [{ name: "start", value: "$start" }, { name: "limit", value: "$limit" }, { name: "order", value: "$order" }],
			selected: true
		},
		...CompleteUser
	},
	readUserCount: true,
}

const EmptyUserCredentials: UserCredentials = {
	id: false,
	password: false,
}

const EmptyUser: User = {
	email: false,
	name: false,
	credentials: { ...EmptyUserCredentials },
	roles: false,
}

const EmptyUserMutation: UserMutation = {
	createUser: {
		__args: {
			args: [{ name: "user", value: "$user" }],
			selected: false
		},
		...EmptyUser
	},
	deleteUserByCredentials: {
		__args: {
			args: [{ name: "credentials", value: "$credentials" }],
			selected: false
		},
	},
	deleteUserByEmail: {
		__args: {
			args: [{ name: "email", value: "$email" }],
			selected: false
		},
	},
	updateUser: {
		__args: {
			args: [{ name: "user", value: "$user" }],
			selected: false
		},
		...EmptyUser
	},
}

const EmptyUserQuery: UserQuery = {
	readUserByCredentials: {
		__args: {
			args: [{ name: "credentials", value: "$credentials" }],
			selected: false
		},
		...EmptyUser
	},
	readUserByCredentialsPageAfter: {
		__args: {
			args: [{ name: "credentials", value: "$credentials" }, { name: "limit", value: "$limit" }],
			selected: false
		},
		...EmptyUser
	},
	readUserByCredentialsPageFrom: {
		__args: {
			args: [{ name: "credentials", value: "$credentials" }, { name: "limit", value: "$limit" }],
			selected: false
		},
		...EmptyUser
	},
	readUserByEmail: {
		__args: {
			args: [{ name: "email", value: "$email" }],
			selected: false
		},
		...EmptyUser
	},
	readUserByEmailPageAfter: {
		__args: {
			args: [{ name: "email", value: "$email" }, { name: "limit", value: "$limit" }],
			selected: false
		},
		...EmptyUser
	},
	readUserByEmailPageFrom: {
		__args: {
			args: [{ name: "email", value: "$email" }, { name: "limit", value: "$limit" }],
			selected: false
		},
		...EmptyUser
	},
	readUserByPage: {
		__args: {
			args: [{ name: "start", value: "$start" }, { name: "limit", value: "$limit" }, { name: "order", value: "$order" }],
			selected: false
		},
		...EmptyUser
	},
	readUserCount: false,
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
	user: UserQuery;
}

export const CompleteQuery: QueryClient = {
	user: { ...CompleteUserQuery },
}

export const EmptyQuery: QueryClient = {
	user: { ...EmptyUserQuery },
}

export type MutationClient = {
	__operation?: GraphQLOperation;
	login: {
		__args: GraphQLArgs;
	};
	logout: boolean;
	register: User & {
		__args: GraphQLArgs;
	};
	updatePassword: {
		__args: GraphQLArgs;
	};
	user: UserMutation;
}

export const CompleteMutation: MutationClient = {
	login: {
		__args: {
			args: [{ name: "email", value: "$email" }, { name: "password", value: "$password" }],
			selected: true
		},
	},
	logout: true,
	register: {
		__args: {
			args: [{ name: "user", value: "$user" }, { name: "password", value: "$password" }],
			selected: true
		},
		...CompleteUser
	},
	updatePassword: {
		__args: {
			args: [{ name: "oldPassword", value: "$oldPassword" }, { name: "newPassword", value: "$newPassword" }],
			selected: true
		},
	},
	user: { ...CompleteUserMutation },
}

export const EmptyMutation: MutationClient = {
	login: {
		__args: {
			args: [{ name: "email", value: "$email" }, { name: "password", value: "$password" }],
			selected: false
		},
	},
	logout: false,
	register: {
		__args: {
			args: [{ name: "user", value: "$user" }, { name: "password", value: "$password" }],
			selected: false
		},
		...EmptyUser
	},
	updatePassword: {
		__args: {
			args: [{ name: "oldPassword", value: "$oldPassword" }, { name: "newPassword", value: "$newPassword" }],
			selected: false
		},
	},
	user: { ...EmptyUserMutation },
}

export type SubscriptionClient = {
	__operation?: GraphQLOperation;
}

export const CompleteSubscription: SubscriptionClient = {
}

export const EmptySubscription: SubscriptionClient = {
}

