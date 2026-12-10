import { AddressRefInput, SortOrder, Staff, StaffInput, StoreRefInput } from '../../model/GraphQLModel.js';

export default interface IStaffDao {
	createStaff(staffInput: StaffInput): Promise<Staff | null>;
	deleteStaffByAddressId(addressId: AddressRefInput): Promise<number>;
	deleteStaffByStaffId(staffId: number): Promise<number>;
	deleteStaffByStoreId(storeId: StoreRefInput): Promise<number>;
	readStaffByAddressIdPageAfter(addressId: AddressRefInput, limit: number): Promise<Staff[]>;
	readStaffByAddressIdPageFrom(addressId: AddressRefInput, limit: number): Promise<Staff[]>;
	readStaffByPage(start: number, limit: number, order: SortOrder[]): Promise<Staff[]>;
	readStaffByStaffId(staffId: number): Promise<Staff | null>;
	readStaffByStaffIdPageAfter(staffId: number, limit: number): Promise<Staff[]>;
	readStaffByStaffIdPageFrom(staffId: number, limit: number): Promise<Staff[]>;
	readStaffByStoreIdPageAfter(storeId: StoreRefInput, limit: number): Promise<Staff[]>;
	readStaffByStoreIdPageFrom(storeId: StoreRefInput, limit: number): Promise<Staff[]>;
	readStaffCount(): Promise<number>;
	updateStaff(staffInput: StaffInput): Promise<Staff | null>;
}
