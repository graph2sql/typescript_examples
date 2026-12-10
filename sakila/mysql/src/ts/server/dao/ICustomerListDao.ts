import { CustomerList, SortOrder } from '../../model/GraphQLModel.js';

export default interface ICustomerListDao {
	readCustomerListByPage(start: number, limit: number, order: SortOrder[]): Promise<CustomerList[]>;
	readCustomerListCount(): Promise<number>;
}
