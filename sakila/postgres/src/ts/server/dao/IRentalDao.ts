import { CustomerRefInput, InventoryRefInput, Rental, RentalInput, SortOrder, StaffRefInput } from '../../model/GraphQLModel.js';

export default interface IRentalDao {
	createRental(rentalInput: RentalInput): Promise<Rental | null>;
	deleteRentalByCustomerId(customerId: CustomerRefInput): Promise<number>;
	deleteRentalByInventoryId(inventoryId: InventoryRefInput): Promise<number>;
	deleteRentalByRentalDateInventoryIdCustomerId(rentalDate: Date, inventoryId: InventoryRefInput, customerId: CustomerRefInput): Promise<number>;
	deleteRentalByRentalId(rentalId: number): Promise<number>;
	deleteRentalByStaffId(staffId: StaffRefInput): Promise<number>;
	readRentalByCustomerIdPageAfter(customerId: CustomerRefInput, limit: number): Promise<Rental[]>;
	readRentalByCustomerIdPageFrom(customerId: CustomerRefInput, limit: number): Promise<Rental[]>;
	readRentalByInventoryIdPageAfter(inventoryId: InventoryRefInput, limit: number): Promise<Rental[]>;
	readRentalByInventoryIdPageFrom(inventoryId: InventoryRefInput, limit: number): Promise<Rental[]>;
	readRentalByPage(start: number, limit: number, order: SortOrder[]): Promise<Rental[]>;
	readRentalByRentalDateInventoryIdCustomerId(rentalDate: Date, inventoryId: InventoryRefInput, customerId: CustomerRefInput): Promise<Rental | null>;
	readRentalByRentalDateInventoryIdCustomerIdPageAfter(rentalDate: Date, inventoryId: InventoryRefInput, customerId: CustomerRefInput, limit: number): Promise<Rental[]>;
	readRentalByRentalDateInventoryIdCustomerIdPageFrom(rentalDate: Date, inventoryId: InventoryRefInput, customerId: CustomerRefInput, limit: number): Promise<Rental[]>;
	readRentalByRentalId(rentalId: number): Promise<Rental | null>;
	readRentalByRentalIdPageAfter(rentalId: number, limit: number): Promise<Rental[]>;
	readRentalByRentalIdPageFrom(rentalId: number, limit: number): Promise<Rental[]>;
	readRentalByStaffIdPageAfter(staffId: StaffRefInput, limit: number): Promise<Rental[]>;
	readRentalByStaffIdPageFrom(staffId: StaffRefInput, limit: number): Promise<Rental[]>;
	readRentalCount(): Promise<number>;
	updateRental(rentalInput: RentalInput): Promise<Rental | null>;
}
