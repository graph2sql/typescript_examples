import { AddressRefInput, SortOrder, StaffRefInput, Store, StoreInput } from '../../model/GraphQLModel.js';

export default interface IStoreDao {
	createStore(storeInput: StoreInput): Promise<Store | null>;
	deleteStoreByAddressId(addressId: AddressRefInput): Promise<number>;
	deleteStoreByManagerStaffId(managerStaffId: StaffRefInput): Promise<number>;
	deleteStoreByStoreId(storeId: number): Promise<number>;
	readStoreByAddressIdPageAfter(addressId: AddressRefInput, limit: number): Promise<Store[]>;
	readStoreByAddressIdPageFrom(addressId: AddressRefInput, limit: number): Promise<Store[]>;
	readStoreByManagerStaffId(managerStaffId: StaffRefInput): Promise<Store | null>;
	readStoreByManagerStaffIdPageAfter(managerStaffId: StaffRefInput, limit: number): Promise<Store[]>;
	readStoreByManagerStaffIdPageFrom(managerStaffId: StaffRefInput, limit: number): Promise<Store[]>;
	readStoreByPage(start: number, limit: number, order: SortOrder[]): Promise<Store[]>;
	readStoreByStoreId(storeId: number): Promise<Store | null>;
	readStoreByStoreIdPageAfter(storeId: number, limit: number): Promise<Store[]>;
	readStoreByStoreIdPageFrom(storeId: number, limit: number): Promise<Store[]>;
	readStoreCount(): Promise<number>;
	updateStore(storeInput: StoreInput): Promise<Store | null>;
}
