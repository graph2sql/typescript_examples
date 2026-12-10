import { MySqlDataTypes, MySqlDataTypesInput, SortOrder } from '../../model/GraphQLModel.js';

export default interface IMySqlDataTypesDao {
	createMySqlDataTypes(mySqlDataTypesInput: MySqlDataTypesInput): Promise<MySqlDataTypes | null>;
	deleteMySqlDataTypesById(id: number): Promise<number>;
	readMySqlDataTypesById(id: number): Promise<MySqlDataTypes | null>;
	readMySqlDataTypesByIdPageAfter(id: number, limit: number): Promise<MySqlDataTypes[]>;
	readMySqlDataTypesByIdPageFrom(id: number, limit: number): Promise<MySqlDataTypes[]>;
	readMySqlDataTypesByPage(start: number, limit: number, order: SortOrder[]): Promise<MySqlDataTypes[]>;
	readMySqlDataTypesCount(): Promise<number>;
	updateMySqlDataTypes(mySqlDataTypesInput: MySqlDataTypesInput): Promise<MySqlDataTypes | null>;
}
