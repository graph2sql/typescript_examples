export enum SubscriptionAction {
	created = 'created',
	deleted = 'deleted',
	updated = 'updated'
}

// types

export type Credentials = {
	id: number;
	password: string;
	user: User;
}

export type EntitySubscriptionPayload = {
	entity: string;
	action: SubscriptionAction;
	data: SubscriptionData;
}

export type Message = {
	id: number;
	content: string;
	title: string;
	sender: User;
}

export type SubscriptionEntityDelete = {
	entity: string;
	rowsDeleted: number;
}

export type User = {
	email: string;
	name: string;
	credentials?: Credentials;
	message: Message[];
}

// input types

export type CredentialsInput = {
	id?: number;
	password: string;
	user: UserRefInput;
}

export type MessageInput = {
	id?: number;
	content: string;
	title: string;
	sender: UserRefInput;
}

export type SortOrder = {
	columnName: string;
	ascending: boolean;
}

export type UserInput = {
	email: string;
	name: string;
	message: UserMessageInput[];
}

export type UserMessageInput = {
	id?: number;
	content: string;
	title: string;
}

export type UserRefInput = {
	email: string;
}

// Unions

export type SubscriptionData = Credentials | Message | User | SubscriptionEntityDelete;

// Mutation Entity types

export type CredentialsMutation = {
	createCredentials?: Credentials;
	deleteCredentialsById: boolean;
	deleteCredentialsByUser: boolean;
	updateCredentials?: Credentials;
}

export type MessageMutation = {
	createMessage?: Message;
	deleteMessageById: boolean;
	deleteMessageBySender: boolean;
	updateMessage?: Message;
}

export type UserMutation = {
	createUser?: User;
	deleteUserByEmail: boolean;
}

export type Mutation = {
	credentials: CredentialsMutation;
	login: string;
	logout: boolean;
	message: MessageMutation;
	register: User;
	sendMessage: Message;
	user: UserMutation;
}

// Query Entity types

export type CredentialsQuery = {
	readCredentialsById?: Credentials;
	readCredentialsByIdPageAfter: Credentials[];
	readCredentialsByIdPageFrom: Credentials[];
	readCredentialsByPage: Credentials[];
	readCredentialsByUser?: Credentials;
	readCredentialsByUserPageAfter: Credentials[];
	readCredentialsByUserPageFrom: Credentials[];
	readCredentialsCount: number;
}

export type MessageQuery = {
	readMessageById?: Message;
	readMessageByIdPageAfter: Message[];
	readMessageByIdPageFrom: Message[];
	readMessageByPage: Message[];
	readMessageBySenderPageAfter: Message[];
	readMessageBySenderPageFrom: Message[];
	readMessageCount: number;
}

export type UserQuery = {
	readUserByEmail?: User;
	readUserByEmailPageAfter: User[];
	readUserByEmailPageFrom: User[];
	readUserByPage: User[];
	readUserCount: number;
}

export type Query = {
	credentials: CredentialsQuery;
	message: MessageQuery;
	getMessageById: Message;
	user: UserQuery;
}

// Subscription Entity types

export type EntitySubscription = {
	createdCredentials?: Credentials;
	createdMessage?: Message;
	createdUser?: User;
	deletedCredentials?: SubscriptionEntityDelete;
	deletedMessage?: SubscriptionEntityDelete;
	deletedUser?: SubscriptionEntityDelete;
	updatedCredentials?: Credentials;
	updatedMessage?: Message;
}

export type Subscription = {
	entitySubscription: EntitySubscription;
	messageListener: Message;
}

// Resolver Argument types

export type CredentialsMutationCreateCredentials = {
	credentials: CredentialsInput;
}

export type CredentialsMutationDeleteCredentialsById = {
	id: number;
}

export type CredentialsMutationDeleteCredentialsByUser = {
	user: UserRefInput;
}

export type CredentialsMutationUpdateCredentials = {
	credentials: CredentialsInput;
}

export type MutationLogin = {
	email: string;
	password: string;
}

export type MessageMutationCreateMessage = {
	message: MessageInput;
}

export type MessageMutationDeleteMessageById = {
	id: number;
}

export type MessageMutationDeleteMessageBySender = {
	sender: UserRefInput;
}

export type MessageMutationUpdateMessage = {
	message: MessageInput;
}

export type MutationRegister = {
	user: UserInput;
	password: string;
}

export type MutationSendMessage = {
	message: MessageInput;
}

export type UserMutationCreateUser = {
	user: UserInput;
}

export type UserMutationDeleteUserByEmail = {
	email: string;
}

export type CredentialsQueryReadCredentialsById = {
	id: number;
}

export type CredentialsQueryReadCredentialsByIdPageAfter = {
	id: number;
	limit: number;
}

export type CredentialsQueryReadCredentialsByIdPageFrom = {
	id: number;
	limit: number;
}

export type CredentialsQueryReadCredentialsByPage = {
	start: number;
	limit: number;
	order: SortOrder[];
}

export type CredentialsQueryReadCredentialsByUser = {
	user: UserRefInput;
}

export type CredentialsQueryReadCredentialsByUserPageAfter = {
	user: UserRefInput;
	limit: number;
}

export type CredentialsQueryReadCredentialsByUserPageFrom = {
	user: UserRefInput;
	limit: number;
}

export type MessageQueryReadMessageById = {
	id: number;
}

export type MessageQueryReadMessageByIdPageAfter = {
	id: number;
	limit: number;
}

export type MessageQueryReadMessageByIdPageFrom = {
	id: number;
	limit: number;
}

export type MessageQueryReadMessageByPage = {
	start: number;
	limit: number;
	order: SortOrder[];
}

export type MessageQueryReadMessageBySenderPageAfter = {
	sender: UserRefInput;
	limit: number;
}

export type MessageQueryReadMessageBySenderPageFrom = {
	sender: UserRefInput;
	limit: number;
}

export type QueryGetMessageById = {
	id: number;
}

export type UserQueryReadUserByEmail = {
	email: string;
}

export type UserQueryReadUserByEmailPageAfter = {
	email: string;
	limit: number;
}

export type UserQueryReadUserByEmailPageFrom = {
	email: string;
	limit: number;
}

export type UserQueryReadUserByPage = {
	start: number;
	limit: number;
	order: SortOrder[];
}

export type CredentialsMutationResolvers = {
	createCredentials(obj, args: CredentialsMutationCreateCredentials, context, info): Promise<Credentials | null>;
	deleteCredentialsById(obj, args: CredentialsMutationDeleteCredentialsById, context, info): Promise<boolean>;
	deleteCredentialsByUser(obj, args: CredentialsMutationDeleteCredentialsByUser, context, info): Promise<boolean>;
	updateCredentials(obj, args: CredentialsMutationUpdateCredentials, context, info): Promise<Credentials | null>;
}

export type MessageMutationResolvers = {
	createMessage(obj, args: MessageMutationCreateMessage, context, info): Promise<Message | null>;
	deleteMessageById(obj, args: MessageMutationDeleteMessageById, context, info): Promise<boolean>;
	deleteMessageBySender(obj, args: MessageMutationDeleteMessageBySender, context, info): Promise<boolean>;
	updateMessage(obj, args: MessageMutationUpdateMessage, context, info): Promise<Message | null>;
}

export type UserMutationResolvers = {
	createUser(obj, args: UserMutationCreateUser, context, info): Promise<User | null>;
	deleteUserByEmail(obj, args: UserMutationDeleteUserByEmail, context, info): Promise<boolean>;
}

export type CredentialsQueryResolvers = {
	readCredentialsById(obj, args: CredentialsQueryReadCredentialsById, context, info): Promise<Credentials | null>;
	readCredentialsByIdPageAfter(obj, args: CredentialsQueryReadCredentialsByIdPageAfter, context, info): Promise<Credentials[]>;
	readCredentialsByIdPageFrom(obj, args: CredentialsQueryReadCredentialsByIdPageFrom, context, info): Promise<Credentials[]>;
	readCredentialsByPage(obj, args: CredentialsQueryReadCredentialsByPage, context, info): Promise<Credentials[]>;
	readCredentialsByUser(obj, args: CredentialsQueryReadCredentialsByUser, context, info): Promise<Credentials | null>;
	readCredentialsByUserPageAfter(obj, args: CredentialsQueryReadCredentialsByUserPageAfter, context, info): Promise<Credentials[]>;
	readCredentialsByUserPageFrom(obj, args: CredentialsQueryReadCredentialsByUserPageFrom, context, info): Promise<Credentials[]>;
	readCredentialsCount(obj, args, context, info): Promise<number>;
}

export type MessageQueryResolvers = {
	readMessageById(obj, args: MessageQueryReadMessageById, context, info): Promise<Message | null>;
	readMessageByIdPageAfter(obj, args: MessageQueryReadMessageByIdPageAfter, context, info): Promise<Message[]>;
	readMessageByIdPageFrom(obj, args: MessageQueryReadMessageByIdPageFrom, context, info): Promise<Message[]>;
	readMessageByPage(obj, args: MessageQueryReadMessageByPage, context, info): Promise<Message[]>;
	readMessageBySenderPageAfter(obj, args: MessageQueryReadMessageBySenderPageAfter, context, info): Promise<Message[]>;
	readMessageBySenderPageFrom(obj, args: MessageQueryReadMessageBySenderPageFrom, context, info): Promise<Message[]>;
	readMessageCount(obj, args, context, info): Promise<number>;
}

export type UserQueryResolvers = {
	readUserByEmail(obj, args: UserQueryReadUserByEmail, context, info): Promise<User | null>;
	readUserByEmailPageAfter(obj, args: UserQueryReadUserByEmailPageAfter, context, info): Promise<User[]>;
	readUserByEmailPageFrom(obj, args: UserQueryReadUserByEmailPageFrom, context, info): Promise<User[]>;
	readUserByPage(obj, args: UserQueryReadUserByPage, context, info): Promise<User[]>;
	readUserCount(obj, args, context, info): Promise<number>;
}

export type EntitySubscriptionResolvers = {
	createdCredentials: { resolve(payload: EntitySubscriptionPayload): Credentials | null };
	createdMessage: { resolve(payload: EntitySubscriptionPayload): Message | null };
	createdUser: { resolve(payload: EntitySubscriptionPayload): User | null };
	deletedCredentials: { resolve(payload: EntitySubscriptionPayload): SubscriptionEntityDelete | null };
	deletedMessage: { resolve(payload: EntitySubscriptionPayload): SubscriptionEntityDelete | null };
	deletedUser: { resolve(payload: EntitySubscriptionPayload): SubscriptionEntityDelete | null };
	updatedCredentials: { resolve(payload: EntitySubscriptionPayload): Credentials | null };
	updatedMessage: { resolve(payload: EntitySubscriptionPayload): Message | null };
}

export type Resolvers = {
	Mutation: {
		credentials(obj, args, context, info): CredentialsMutationResolvers | Promise<CredentialsMutationResolvers>;
		login(obj, args: MutationLogin, context, info): Promise<string>;
		logout(obj, args, context, info): Promise<boolean>;
		message(obj, args, context, info): MessageMutationResolvers | Promise<MessageMutationResolvers>;
		register(obj, args: MutationRegister, context, info): Promise<User>;
		sendMessage(obj, args: MutationSendMessage, context, info): Promise<Message>;
		user(obj, args, context, info): UserMutationResolvers | Promise<UserMutationResolvers>;
	};
	CredentialsMutation: CredentialsMutationResolvers;
	MessageMutation: MessageMutationResolvers;
	UserMutation: UserMutationResolvers;
	Query: {
		credentials(obj, args, context, info): CredentialsQueryResolvers | Promise<CredentialsQueryResolvers>;
		message(obj, args, context, info): MessageQueryResolvers | Promise<MessageQueryResolvers>;
		getMessageById(obj, args: QueryGetMessageById, context, info): Promise<Message>;
		user(obj, args, context, info): UserQueryResolvers | Promise<UserQueryResolvers>;
	};
	CredentialsQuery: CredentialsQueryResolvers;
	MessageQuery: MessageQueryResolvers;
	UserQuery: UserQueryResolvers;
	Subscription: {
		entitySubscription: {
			resolve(payload: EntitySubscription): EntitySubscription;
			subscribe(obj, args, context, info): Promise<AsyncIterator<EntitySubscription>>;
		};
		messageListener: {
			resolve(payload: Message): Message;
			subscribe(obj, args, context, info): Promise<AsyncIterator<Message>>;
		};
	};
	EntitySubscription: EntitySubscriptionResolvers;
}
