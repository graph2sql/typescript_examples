// types

export type Credentials = {
	id: number;
	password: string;
	user?: User;
}

export type User = {
	email: string;
	name: string;
	credentials: Credentials;
	roles: string[];
}

// input types

export type CredentialsInput = {
	id?: number;
	password: string;
}

export type CredentialsRefInput = {
	id: number;
}

export type SortOrder = {
	columnName: string;
	ascending: boolean;
}

export type UserInput = {
	email: string;
	name: string;
	credentials: CredentialsRefInput;
	roles: string[];
}

// Mutation Entity types

export type UserMutation = {
	createUser?: User;
	deleteUserByCredentials: boolean;
	deleteUserByEmail: boolean;
	updateUser?: User;
}

export type Mutation = {
	login: string;
	logout: boolean;
	register: User;
	updatePassword: string;
	user: UserMutation;
}

// Query Entity types

export type UserQuery = {
	readUserByCredentials?: User;
	readUserByCredentialsPageAfter: User[];
	readUserByCredentialsPageFrom: User[];
	readUserByEmail?: User;
	readUserByEmailPageAfter: User[];
	readUserByEmailPageFrom: User[];
	readUserByPage: User[];
	readUserCount: number;
}

export type Query = {
	user: UserQuery;
}

// Resolver Argument types

export type MutationLogin = {
	email: string;
	password: string;
}

export type MutationRegister = {
	user: UserInput;
	password: string;
}

export type MutationUpdatePassword = {
	oldPassword: string;
	newPassword: string;
}

export type UserMutationCreateUser = {
	user: UserInput;
}

export type UserMutationDeleteUserByCredentials = {
	credentials: CredentialsRefInput;
}

export type UserMutationDeleteUserByEmail = {
	email: string;
}

export type UserMutationUpdateUser = {
	user: UserInput;
}

export type UserQueryReadUserByCredentials = {
	credentials: CredentialsRefInput;
}

export type UserQueryReadUserByCredentialsPageAfter = {
	credentials: CredentialsRefInput;
	limit: number;
}

export type UserQueryReadUserByCredentialsPageFrom = {
	credentials: CredentialsRefInput;
	limit: number;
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

export type UserMutationResolvers = {
	createUser(obj, args: UserMutationCreateUser, context, info): Promise<User | null>;
	deleteUserByCredentials(obj, args: UserMutationDeleteUserByCredentials, context, info): Promise<boolean>;
	deleteUserByEmail(obj, args: UserMutationDeleteUserByEmail, context, info): Promise<boolean>;
	updateUser(obj, args: UserMutationUpdateUser, context, info): Promise<User | null>;
}

export type UserQueryResolvers = {
	readUserByCredentials(obj, args: UserQueryReadUserByCredentials, context, info): Promise<User | null>;
	readUserByCredentialsPageAfter(obj, args: UserQueryReadUserByCredentialsPageAfter, context, info): Promise<User[]>;
	readUserByCredentialsPageFrom(obj, args: UserQueryReadUserByCredentialsPageFrom, context, info): Promise<User[]>;
	readUserByEmail(obj, args: UserQueryReadUserByEmail, context, info): Promise<User | null>;
	readUserByEmailPageAfter(obj, args: UserQueryReadUserByEmailPageAfter, context, info): Promise<User[]>;
	readUserByEmailPageFrom(obj, args: UserQueryReadUserByEmailPageFrom, context, info): Promise<User[]>;
	readUserByPage(obj, args: UserQueryReadUserByPage, context, info): Promise<User[]>;
	readUserCount(obj, args, context, info): Promise<number>;
}

export type Resolvers = {
	Mutation: {
		login(obj, args: MutationLogin, context, info): Promise<string>;
		logout(obj, args, context, info): Promise<boolean>;
		register(obj, args: MutationRegister, context, info): Promise<User>;
		updatePassword(obj, args: MutationUpdatePassword, context, info): Promise<string>;
		user(obj, args, context, info): UserMutationResolvers | Promise<UserMutationResolvers>;
	};
	UserMutation: UserMutationResolvers;
	Query: {
		user(obj, args, context, info): UserQueryResolvers | Promise<UserQueryResolvers>;
	};
	UserQuery: UserQueryResolvers;
}
