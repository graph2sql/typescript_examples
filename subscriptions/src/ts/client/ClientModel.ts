type CredentialsUserMessage = {
	id: boolean;
	content: boolean;
	title: boolean;
}

type CredentialsUser = {
	email: boolean;
	name: boolean;
	message: CredentialsUserMessage;
}

type Credentials = {
	id: boolean;
	password: boolean;
	user: CredentialsUser;
}

type CredentialsMutation = {
	createCredentials: Credentials & {
		__args: GraphQLArgs;
	};
	deleteCredentialsById: {
		__args: GraphQLArgs;
	};
	deleteCredentialsByUser: {
		__args: GraphQLArgs;
	};
	updateCredentials: Credentials & {
		__args: GraphQLArgs;
	};
}

type MessageUserCredentials = {
	id: boolean;
	password: boolean;
}

type MessageUser = {
	email: boolean;
	name: boolean;
	credentials: MessageUserCredentials;
}

type Message = {
	id: boolean;
	content: boolean;
	title: boolean;
	sender: MessageUser;
}

type MessageMutation = {
	createMessage: Message & {
		__args: GraphQLArgs;
	};
	deleteMessageById: {
		__args: GraphQLArgs;
	};
	deleteMessageBySender: {
		__args: GraphQLArgs;
	};
	updateMessage: Message & {
		__args: GraphQLArgs;
	};
}

type UserCredentials = {
	id: boolean;
	password: boolean;
}

type UserMessage = {
	id: boolean;
	content: boolean;
	title: boolean;
}

type User = {
	email: boolean;
	name: boolean;
	credentials: UserCredentials;
	message: UserMessage;
}

type UserMutation = {
	createUser: User & {
		__args: GraphQLArgs;
	};
	deleteUserByEmail: {
		__args: GraphQLArgs;
	};
}

type CredentialsQuery = {
	readCredentialsById: Credentials & {
		__args: GraphQLArgs;
	};
	readCredentialsByIdPageAfter: Credentials & {
		__args: GraphQLArgs;
	};
	readCredentialsByIdPageFrom: Credentials & {
		__args: GraphQLArgs;
	};
	readCredentialsByPage: Credentials & {
		__args: GraphQLArgs;
	};
	readCredentialsByUser: Credentials & {
		__args: GraphQLArgs;
	};
	readCredentialsByUserPageAfter: Credentials & {
		__args: GraphQLArgs;
	};
	readCredentialsByUserPageFrom: Credentials & {
		__args: GraphQLArgs;
	};
	readCredentialsCount: boolean;
}

type MessageQuery = {
	readMessageById: Message & {
		__args: GraphQLArgs;
	};
	readMessageByIdPageAfter: Message & {
		__args: GraphQLArgs;
	};
	readMessageByIdPageFrom: Message & {
		__args: GraphQLArgs;
	};
	readMessageByPage: Message & {
		__args: GraphQLArgs;
	};
	readMessageBySenderPageAfter: Message & {
		__args: GraphQLArgs;
	};
	readMessageBySenderPageFrom: Message & {
		__args: GraphQLArgs;
	};
	readMessageCount: boolean;
}

type UserQuery = {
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

type SubscriptionEntityDelete = {
	entity: boolean;
	rowsDeleted: boolean;
}

type EntitySubscription = {
	createdCredentials: Credentials;
	createdMessage: Message;
	createdUser: User;
	deletedCredentials: SubscriptionEntityDelete;
	deletedMessage: SubscriptionEntityDelete;
	deletedUser: SubscriptionEntityDelete;
	updatedCredentials: Credentials;
	updatedMessage: Message;
}

const CompleteCredentialsUserMessage: CredentialsUserMessage = {
	id: true,
	content: true,
	title: true,
}

const CompleteCredentialsUser: CredentialsUser = {
	email: true,
	name: true,
	message: { ...CompleteCredentialsUserMessage },
}

const CompleteCredentials: Credentials = {
	id: true,
	password: true,
	user: { ...CompleteCredentialsUser },
}

const CompleteCredentialsMutation: CredentialsMutation = {
	createCredentials: {
		__args: {
			args: [{ name: "credentials", value: "$credentials" }],
			selected: true
		},
		...CompleteCredentials
	},
	deleteCredentialsById: {
		__args: {
			args: [{ name: "id", value: "$id" }],
			selected: true
		},
	},
	deleteCredentialsByUser: {
		__args: {
			args: [{ name: "user", value: "$user" }],
			selected: true
		},
	},
	updateCredentials: {
		__args: {
			args: [{ name: "credentials", value: "$credentials" }],
			selected: true
		},
		...CompleteCredentials
	},
}

const CompleteMessageUserCredentials: MessageUserCredentials = {
	id: true,
	password: true,
}

const CompleteMessageUser: MessageUser = {
	email: true,
	name: true,
	credentials: { ...CompleteMessageUserCredentials },
}

const CompleteMessage: Message = {
	id: true,
	content: true,
	title: true,
	sender: { ...CompleteMessageUser },
}

const CompleteMessageMutation: MessageMutation = {
	createMessage: {
		__args: {
			args: [{ name: "message", value: "$message" }],
			selected: true
		},
		...CompleteMessage
	},
	deleteMessageById: {
		__args: {
			args: [{ name: "id", value: "$id" }],
			selected: true
		},
	},
	deleteMessageBySender: {
		__args: {
			args: [{ name: "sender", value: "$sender" }],
			selected: true
		},
	},
	updateMessage: {
		__args: {
			args: [{ name: "message", value: "$message" }],
			selected: true
		},
		...CompleteMessage
	},
}

const CompleteUserCredentials: UserCredentials = {
	id: true,
	password: true,
}

const CompleteUserMessage: UserMessage = {
	id: true,
	content: true,
	title: true,
}

const CompleteUser: User = {
	email: true,
	name: true,
	credentials: { ...CompleteUserCredentials },
	message: { ...CompleteUserMessage },
}

const CompleteUserMutation: UserMutation = {
	createUser: {
		__args: {
			args: [{ name: "user", value: "$user" }],
			selected: true
		},
		...CompleteUser
	},
	deleteUserByEmail: {
		__args: {
			args: [{ name: "email", value: "$email" }],
			selected: true
		},
	},
}

const CompleteCredentialsQuery: CredentialsQuery = {
	readCredentialsById: {
		__args: {
			args: [{ name: "id", value: "$id" }],
			selected: true
		},
		...CompleteCredentials
	},
	readCredentialsByIdPageAfter: {
		__args: {
			args: [{ name: "id", value: "$id" }, { name: "limit", value: "$limit" }],
			selected: true
		},
		...CompleteCredentials
	},
	readCredentialsByIdPageFrom: {
		__args: {
			args: [{ name: "id", value: "$id" }, { name: "limit", value: "$limit" }],
			selected: true
		},
		...CompleteCredentials
	},
	readCredentialsByPage: {
		__args: {
			args: [{ name: "start", value: "$start" }, { name: "limit", value: "$limit" }, { name: "order", value: "$order" }],
			selected: true
		},
		...CompleteCredentials
	},
	readCredentialsByUser: {
		__args: {
			args: [{ name: "user", value: "$user" }],
			selected: true
		},
		...CompleteCredentials
	},
	readCredentialsByUserPageAfter: {
		__args: {
			args: [{ name: "user", value: "$user" }, { name: "limit", value: "$limit" }],
			selected: true
		},
		...CompleteCredentials
	},
	readCredentialsByUserPageFrom: {
		__args: {
			args: [{ name: "user", value: "$user" }, { name: "limit", value: "$limit" }],
			selected: true
		},
		...CompleteCredentials
	},
	readCredentialsCount: true,
}

const CompleteMessageQuery: MessageQuery = {
	readMessageById: {
		__args: {
			args: [{ name: "id", value: "$id" }],
			selected: true
		},
		...CompleteMessage
	},
	readMessageByIdPageAfter: {
		__args: {
			args: [{ name: "id", value: "$id" }, { name: "limit", value: "$limit" }],
			selected: true
		},
		...CompleteMessage
	},
	readMessageByIdPageFrom: {
		__args: {
			args: [{ name: "id", value: "$id" }, { name: "limit", value: "$limit" }],
			selected: true
		},
		...CompleteMessage
	},
	readMessageByPage: {
		__args: {
			args: [{ name: "start", value: "$start" }, { name: "limit", value: "$limit" }, { name: "order", value: "$order" }],
			selected: true
		},
		...CompleteMessage
	},
	readMessageBySenderPageAfter: {
		__args: {
			args: [{ name: "sender", value: "$sender" }, { name: "limit", value: "$limit" }],
			selected: true
		},
		...CompleteMessage
	},
	readMessageBySenderPageFrom: {
		__args: {
			args: [{ name: "sender", value: "$sender" }, { name: "limit", value: "$limit" }],
			selected: true
		},
		...CompleteMessage
	},
	readMessageCount: true,
}

const CompleteUserQuery: UserQuery = {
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

const CompleteSubscriptionEntityDelete: SubscriptionEntityDelete = {
	entity: true,
	rowsDeleted: true,
}

const CompleteEntitySubscription: EntitySubscription = {
	createdCredentials: { ...CompleteCredentials },
	createdMessage: { ...CompleteMessage },
	createdUser: { ...CompleteUser },
	deletedCredentials: { ...CompleteSubscriptionEntityDelete },
	deletedMessage: { ...CompleteSubscriptionEntityDelete },
	deletedUser: { ...CompleteSubscriptionEntityDelete },
	updatedCredentials: { ...CompleteCredentials },
	updatedMessage: { ...CompleteMessage },
}

const EmptyCredentialsUserMessage: CredentialsUserMessage = {
	id: false,
	content: false,
	title: false,
}

const EmptyCredentialsUser: CredentialsUser = {
	email: false,
	name: false,
	message: { ...EmptyCredentialsUserMessage },
}

const EmptyCredentials: Credentials = {
	id: false,
	password: false,
	user: { ...EmptyCredentialsUser },
}

const EmptyCredentialsMutation: CredentialsMutation = {
	createCredentials: {
		__args: {
			args: [{ name: "credentials", value: "$credentials" }],
			selected: false
		},
		...EmptyCredentials
	},
	deleteCredentialsById: {
		__args: {
			args: [{ name: "id", value: "$id" }],
			selected: false
		},
	},
	deleteCredentialsByUser: {
		__args: {
			args: [{ name: "user", value: "$user" }],
			selected: false
		},
	},
	updateCredentials: {
		__args: {
			args: [{ name: "credentials", value: "$credentials" }],
			selected: false
		},
		...EmptyCredentials
	},
}

const EmptyMessageUserCredentials: MessageUserCredentials = {
	id: false,
	password: false,
}

const EmptyMessageUser: MessageUser = {
	email: false,
	name: false,
	credentials: { ...EmptyMessageUserCredentials },
}

const EmptyMessage: Message = {
	id: false,
	content: false,
	title: false,
	sender: { ...EmptyMessageUser },
}

const EmptyMessageMutation: MessageMutation = {
	createMessage: {
		__args: {
			args: [{ name: "message", value: "$message" }],
			selected: false
		},
		...EmptyMessage
	},
	deleteMessageById: {
		__args: {
			args: [{ name: "id", value: "$id" }],
			selected: false
		},
	},
	deleteMessageBySender: {
		__args: {
			args: [{ name: "sender", value: "$sender" }],
			selected: false
		},
	},
	updateMessage: {
		__args: {
			args: [{ name: "message", value: "$message" }],
			selected: false
		},
		...EmptyMessage
	},
}

const EmptyUserCredentials: UserCredentials = {
	id: false,
	password: false,
}

const EmptyUserMessage: UserMessage = {
	id: false,
	content: false,
	title: false,
}

const EmptyUser: User = {
	email: false,
	name: false,
	credentials: { ...EmptyUserCredentials },
	message: { ...EmptyUserMessage },
}

const EmptyUserMutation: UserMutation = {
	createUser: {
		__args: {
			args: [{ name: "user", value: "$user" }],
			selected: false
		},
		...EmptyUser
	},
	deleteUserByEmail: {
		__args: {
			args: [{ name: "email", value: "$email" }],
			selected: false
		},
	},
}

const EmptyCredentialsQuery: CredentialsQuery = {
	readCredentialsById: {
		__args: {
			args: [{ name: "id", value: "$id" }],
			selected: false
		},
		...EmptyCredentials
	},
	readCredentialsByIdPageAfter: {
		__args: {
			args: [{ name: "id", value: "$id" }, { name: "limit", value: "$limit" }],
			selected: false
		},
		...EmptyCredentials
	},
	readCredentialsByIdPageFrom: {
		__args: {
			args: [{ name: "id", value: "$id" }, { name: "limit", value: "$limit" }],
			selected: false
		},
		...EmptyCredentials
	},
	readCredentialsByPage: {
		__args: {
			args: [{ name: "start", value: "$start" }, { name: "limit", value: "$limit" }, { name: "order", value: "$order" }],
			selected: false
		},
		...EmptyCredentials
	},
	readCredentialsByUser: {
		__args: {
			args: [{ name: "user", value: "$user" }],
			selected: false
		},
		...EmptyCredentials
	},
	readCredentialsByUserPageAfter: {
		__args: {
			args: [{ name: "user", value: "$user" }, { name: "limit", value: "$limit" }],
			selected: false
		},
		...EmptyCredentials
	},
	readCredentialsByUserPageFrom: {
		__args: {
			args: [{ name: "user", value: "$user" }, { name: "limit", value: "$limit" }],
			selected: false
		},
		...EmptyCredentials
	},
	readCredentialsCount: false,
}

const EmptyMessageQuery: MessageQuery = {
	readMessageById: {
		__args: {
			args: [{ name: "id", value: "$id" }],
			selected: false
		},
		...EmptyMessage
	},
	readMessageByIdPageAfter: {
		__args: {
			args: [{ name: "id", value: "$id" }, { name: "limit", value: "$limit" }],
			selected: false
		},
		...EmptyMessage
	},
	readMessageByIdPageFrom: {
		__args: {
			args: [{ name: "id", value: "$id" }, { name: "limit", value: "$limit" }],
			selected: false
		},
		...EmptyMessage
	},
	readMessageByPage: {
		__args: {
			args: [{ name: "start", value: "$start" }, { name: "limit", value: "$limit" }, { name: "order", value: "$order" }],
			selected: false
		},
		...EmptyMessage
	},
	readMessageBySenderPageAfter: {
		__args: {
			args: [{ name: "sender", value: "$sender" }, { name: "limit", value: "$limit" }],
			selected: false
		},
		...EmptyMessage
	},
	readMessageBySenderPageFrom: {
		__args: {
			args: [{ name: "sender", value: "$sender" }, { name: "limit", value: "$limit" }],
			selected: false
		},
		...EmptyMessage
	},
	readMessageCount: false,
}

const EmptyUserQuery: UserQuery = {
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

const EmptySubscriptionEntityDelete: SubscriptionEntityDelete = {
	entity: false,
	rowsDeleted: false,
}

const EmptyEntitySubscription: EntitySubscription = {
	createdCredentials: { ...EmptyCredentials },
	createdMessage: { ...EmptyMessage },
	createdUser: { ...EmptyUser },
	deletedCredentials: { ...EmptySubscriptionEntityDelete },
	deletedMessage: { ...EmptySubscriptionEntityDelete },
	deletedUser: { ...EmptySubscriptionEntityDelete },
	updatedCredentials: { ...EmptyCredentials },
	updatedMessage: { ...EmptyMessage },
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
	credentials: CredentialsQuery;
	message: MessageQuery;
	getMessageById: Message & {
		__args: GraphQLArgs;
	};
	user: UserQuery;
}

export const CompleteQuery: QueryClient = {
	credentials: { ...CompleteCredentialsQuery },
	message: { ...CompleteMessageQuery },
	getMessageById: {
		__args: {
			args: [{ name: "id", value: "$id" }],
			selected: true
		},
		...CompleteMessage
	},
	user: { ...CompleteUserQuery },
}

export const EmptyQuery: QueryClient = {
	credentials: { ...EmptyCredentialsQuery },
	message: { ...EmptyMessageQuery },
	getMessageById: {
		__args: {
			args: [{ name: "id", value: "$id" }],
			selected: false
		},
		...EmptyMessage
	},
	user: { ...EmptyUserQuery },
}

export type MutationClient = {
	__operation?: GraphQLOperation;
	credentials: CredentialsMutation;
	login: {
		__args: GraphQLArgs;
	};
	logout: boolean;
	message: MessageMutation;
	register: User & {
		__args: GraphQLArgs;
	};
	sendMessage: Message & {
		__args: GraphQLArgs;
	};
	user: UserMutation;
}

export const CompleteMutation: MutationClient = {
	credentials: { ...CompleteCredentialsMutation },
	login: {
		__args: {
			args: [{ name: "email", value: "$email" }, { name: "password", value: "$password" }],
			selected: true
		},
	},
	logout: true,
	message: { ...CompleteMessageMutation },
	register: {
		__args: {
			args: [{ name: "user", value: "$user" }, { name: "password", value: "$password" }],
			selected: true
		},
		...CompleteUser
	},
	sendMessage: {
		__args: {
			args: [{ name: "message", value: "$message" }],
			selected: true
		},
		...CompleteMessage
	},
	user: { ...CompleteUserMutation },
}

export const EmptyMutation: MutationClient = {
	credentials: { ...EmptyCredentialsMutation },
	login: {
		__args: {
			args: [{ name: "email", value: "$email" }, { name: "password", value: "$password" }],
			selected: false
		},
	},
	logout: false,
	message: { ...EmptyMessageMutation },
	register: {
		__args: {
			args: [{ name: "user", value: "$user" }, { name: "password", value: "$password" }],
			selected: false
		},
		...EmptyUser
	},
	sendMessage: {
		__args: {
			args: [{ name: "message", value: "$message" }],
			selected: false
		},
		...EmptyMessage
	},
	user: { ...EmptyUserMutation },
}

export type SubscriptionClient = {
	__operation?: GraphQLOperation;
	entitySubscription: EntitySubscription;
	messageListener: Message;
}

export const CompleteSubscription: SubscriptionClient = {
	entitySubscription: { ...CompleteEntitySubscription },
	messageListener: { ...CompleteMessage },
}

export const EmptySubscription: SubscriptionClient = {
	entitySubscription: { ...EmptyEntitySubscription },
	messageListener: { ...EmptyMessage },
}

