import { PostgresDataTypes, PostgresDataTypesInput, SortOrder } from '../../model/GraphQLModel.js';

export default interface IPostgresDataTypesDao {
	createPostgresDataTypes(postgresDataTypesInput: PostgresDataTypesInput): Promise<PostgresDataTypes | null>;
	deletePostgresDataTypesById(id: number): Promise<number>;
	readPostgresDataTypesById(id: number): Promise<PostgresDataTypes | null>;
	readPostgresDataTypesByIdPageAfter(id: number, limit: number): Promise<PostgresDataTypes[]>;
	readPostgresDataTypesByIdPageFrom(id: number, limit: number): Promise<PostgresDataTypes[]>;
	readPostgresDataTypesByPage(start: number, limit: number, order: SortOrder[]): Promise<PostgresDataTypes[]>;
	readPostgresDataTypesCount(): Promise<number>;
	updatePostgresDataTypes(postgresDataTypesInput: PostgresDataTypesInput): Promise<PostgresDataTypes | null>;
}
