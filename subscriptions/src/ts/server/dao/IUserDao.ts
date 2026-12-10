import { SortOrder, User, UserInput } from '../../model/GraphQLModel.js';

export default interface IUserDao {
	createUser(userInput: UserInput): Promise<User | null>;
	deleteUserByEmail(email: string): Promise<number>;
	readUserByEmail(email: string): Promise<User | null>;
	readUserByEmailPageAfter(email: string, limit: number): Promise<User[]>;
	readUserByEmailPageFrom(email: string, limit: number): Promise<User[]>;
	readUserByPage(start: number, limit: number, order: SortOrder[]): Promise<User[]>;
	readUserCount(): Promise<number>;
	updateUser(userInput: UserInput): Promise<User | null>;
}
