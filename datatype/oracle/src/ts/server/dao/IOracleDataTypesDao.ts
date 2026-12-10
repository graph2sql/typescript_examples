import { OracleDataTypes, OracleDataTypesInput, SortOrder } from '../../model/GraphQLModel.js';

export default interface IOracleDataTypesDao {
	createOracleDataTypes(oracleDataTypesInput: OracleDataTypesInput): Promise<OracleDataTypes | null>;
	deleteOracleDataTypesById(id: number): Promise<number>;
	readOracleDataTypesById(id: number): Promise<OracleDataTypes | null>;
	readOracleDataTypesByIdPageAfter(id: number, limit: number): Promise<OracleDataTypes[]>;
	readOracleDataTypesByIdPageFrom(id: number, limit: number): Promise<OracleDataTypes[]>;
	readOracleDataTypesByPage(start: number, limit: number, order: SortOrder[]): Promise<OracleDataTypes[]>;
	readOracleDataTypesCount(): Promise<number>;
	updateOracleDataTypes(oracleDataTypesInput: OracleDataTypesInput): Promise<OracleDataTypes | null>;
}
