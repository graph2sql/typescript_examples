import { SortOrder, SqlServerDataTypes, SqlServerDataTypesInput } from '../../model/GraphQLModel.js';

export default interface ISqlServerDataTypesDao {
	createSqlServerDataTypes(sqlServerDataTypesInput: SqlServerDataTypesInput): Promise<SqlServerDataTypes | null>;
	deleteSqlServerDataTypesById(id: number): Promise<number>;
	readSqlServerDataTypesById(id: number): Promise<SqlServerDataTypes | null>;
	readSqlServerDataTypesByIdPageAfter(id: number, limit: number): Promise<SqlServerDataTypes[]>;
	readSqlServerDataTypesByIdPageFrom(id: number, limit: number): Promise<SqlServerDataTypes[]>;
	readSqlServerDataTypesByPage(start: number, limit: number, order: SortOrder[]): Promise<SqlServerDataTypes[]>;
	readSqlServerDataTypesCount(): Promise<number>;
	updateSqlServerDataTypes(sqlServerDataTypesInput: SqlServerDataTypesInput): Promise<SqlServerDataTypes | null>;
}
