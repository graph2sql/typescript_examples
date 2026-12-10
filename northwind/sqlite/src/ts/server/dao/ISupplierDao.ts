import { SortOrder, Supplier, SupplierInput } from '../../model/GraphQLModel.js';

export default interface ISupplierDao {
	createSupplier(supplierInput: SupplierInput): Promise<Supplier | null>;
	deleteSupplierBySupplierId(supplierId: number): Promise<number>;
	readSupplierByPage(start: number, limit: number, order: SortOrder[]): Promise<Supplier[]>;
	readSupplierBySupplierId(supplierId: number): Promise<Supplier | null>;
	readSupplierBySupplierIdPageAfter(supplierId: number, limit: number): Promise<Supplier[]>;
	readSupplierBySupplierIdPageFrom(supplierId: number, limit: number): Promise<Supplier[]>;
	readSupplierCount(): Promise<number>;
	updateSupplier(supplierInput: SupplierInput): Promise<Supplier | null>;
}
