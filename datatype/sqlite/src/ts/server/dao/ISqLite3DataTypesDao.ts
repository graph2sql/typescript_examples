import { SortOrder, SqLite3DataTypes, SqLite3DataTypesInput } from '../../model/GraphQLModel.js';

export default interface ISqLite3DataTypesDao {
	createSqLite3DataTypes(sqLite3DataTypesInput: SqLite3DataTypesInput): Promise<SqLite3DataTypes | null>;
	deleteSqLite3DataTypesById(id: number): Promise<number>;
	readSqLite3DataTypesById(id: number): Promise<SqLite3DataTypes | null>;
	readSqLite3DataTypesByIdPageAfter(id: number, limit: number): Promise<SqLite3DataTypes[]>;
	readSqLite3DataTypesByIdPageFrom(id: number, limit: number): Promise<SqLite3DataTypes[]>;
	readSqLite3DataTypesByPage(start: number, limit: number, order: SortOrder[]): Promise<SqLite3DataTypes[]>;
	readSqLite3DataTypesCount(): Promise<number>;
	updateSqLite3DataTypes(sqLite3DataTypesInput: SqLite3DataTypesInput): Promise<SqLite3DataTypes | null>;
}
