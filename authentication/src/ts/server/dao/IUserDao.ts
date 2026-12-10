import { CredentialsRefInput, SortOrder, User, UserInput } from '../../model/GraphQLModel.js';

export default interface IUserDao {
	createUser(userInput: UserInput): Promise<User | null>;
	deleteUserByCredentials(credentials: CredentialsRefInput): Promise<number>;
	deleteUserByEmail(email: string): Promise<number>;
	readUserByCredentials(credentials: CredentialsRefInput): Promise<User | null>;
	readUserByCredentialsPageAfter(credentials: CredentialsRefInput, limit: number): Promise<User[]>;
	readUserByCredentialsPageFrom(credentials: CredentialsRefInput, limit: number): Promise<User[]>;
	readUserByEmail(email: string): Promise<User | null>;
	readUserByEmailPageAfter(email: string, limit: number): Promise<User[]>;
	readUserByEmailPageFrom(email: string, limit: number): Promise<User[]>;
	readUserByPage(start: number, limit: number, order: SortOrder[]): Promise<User[]>;
	readUserCount(): Promise<number>;
	updateUser(userInput: UserInput): Promise<User | null>;
}
