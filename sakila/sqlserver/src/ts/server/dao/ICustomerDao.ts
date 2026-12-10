import { AddressRefInput, Customer, CustomerInput, SortOrder, StoreRefInput } from '../../model/GraphQLModel.js';

export default interface ICustomerDao {
	createCustomer(customerInput: CustomerInput): Promise<Customer | null>;
	deleteCustomerByAddressId(addressId: AddressRefInput): Promise<number>;
	deleteCustomerByCustomerId(customerId: number): Promise<number>;
	deleteCustomerByLastName(lastName: string): Promise<number>;
	deleteCustomerByStoreId(storeId: StoreRefInput): Promise<number>;
	readCustomerByAddressIdPageAfter(addressId: AddressRefInput, limit: number): Promise<Customer[]>;
	readCustomerByAddressIdPageFrom(addressId: AddressRefInput, limit: number): Promise<Customer[]>;
	readCustomerByCustomerId(customerId: number): Promise<Customer | null>;
	readCustomerByCustomerIdPageAfter(customerId: number, limit: number): Promise<Customer[]>;
	readCustomerByCustomerIdPageFrom(customerId: number, limit: number): Promise<Customer[]>;
	readCustomerByLastNamePageAfter(lastName: string, limit: number): Promise<Customer[]>;
	readCustomerByLastNamePageFrom(lastName: string, limit: number): Promise<Customer[]>;
	readCustomerByPage(start: number, limit: number, order: SortOrder[]): Promise<Customer[]>;
	readCustomerByStoreIdPageAfter(storeId: StoreRefInput, limit: number): Promise<Customer[]>;
	readCustomerByStoreIdPageFrom(storeId: StoreRefInput, limit: number): Promise<Customer[]>;
	readCustomerCount(): Promise<number>;
	updateCustomer(customerInput: CustomerInput): Promise<Customer | null>;
}
