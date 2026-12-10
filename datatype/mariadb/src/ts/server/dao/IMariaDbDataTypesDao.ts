import { MariaDbDataTypes, MariaDbDataTypesInput, SortOrder } from '../../model/GraphQLModel.js';

export default interface IMariaDbDataTypesDao {
	createMariaDbDataTypes(mariaDbDataTypesInput: MariaDbDataTypesInput): Promise<MariaDbDataTypes | null>;
	deleteMariaDbDataTypesById(id: number): Promise<number>;
	readMariaDbDataTypesById(id: number): Promise<MariaDbDataTypes | null>;
	readMariaDbDataTypesByIdPageAfter(id: number, limit: number): Promise<MariaDbDataTypes[]>;
	readMariaDbDataTypesByIdPageFrom(id: number, limit: number): Promise<MariaDbDataTypes[]>;
	readMariaDbDataTypesByPage(start: number, limit: number, order: SortOrder[]): Promise<MariaDbDataTypes[]>;
	readMariaDbDataTypesCount(): Promise<number>;
	updateMariaDbDataTypes(mariaDbDataTypesInput: MariaDbDataTypesInput): Promise<MariaDbDataTypes | null>;
}
