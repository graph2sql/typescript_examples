import { Customer, CustomerInput, SortOrder } from '../../model/GraphQLModel.js';

export default interface ICustomerDao {
	createCustomer(customerInput: CustomerInput): Promise<Customer | null>;
	deleteCustomerByCustomerId(customerId: number): Promise<number>;
	readCustomerByCustomerId(customerId: number): Promise<Customer | null>;
	readCustomerByCustomerIdPageAfter(customerId: number, limit: number): Promise<Customer[]>;
	readCustomerByCustomerIdPageFrom(customerId: number, limit: number): Promise<Customer[]>;
	readCustomerByPage(start: number, limit: number, order: SortOrder[]): Promise<Customer[]>;
	readCustomerCount(): Promise<number>;
	updateCustomer(customerInput: CustomerInput): Promise<Customer | null>;
}
