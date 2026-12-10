import { CustomerRefInput, EmployeeRefInput, PurchaseOrder, PurchaseOrderInput, ShipperRefInput, SortOrder } from '../../model/GraphQLModel.js';

export default interface IPurchaseOrderDao {
	createPurchaseOrder(purchaseOrderInput: PurchaseOrderInput): Promise<PurchaseOrder | null>;
	deletePurchaseOrderByCustomer(customer: CustomerRefInput): Promise<number>;
	deletePurchaseOrderByEmployee(employee: EmployeeRefInput): Promise<number>;
	deletePurchaseOrderByOrderId(orderId: number): Promise<number>;
	deletePurchaseOrderByShipper(shipper: ShipperRefInput): Promise<number>;
	readPurchaseOrderByCustomerPageAfter(customer: CustomerRefInput, limit: number): Promise<PurchaseOrder[]>;
	readPurchaseOrderByCustomerPageFrom(customer: CustomerRefInput, limit: number): Promise<PurchaseOrder[]>;
	readPurchaseOrderByEmployeePageAfter(employee: EmployeeRefInput, limit: number): Promise<PurchaseOrder[]>;
	readPurchaseOrderByEmployeePageFrom(employee: EmployeeRefInput, limit: number): Promise<PurchaseOrder[]>;
	readPurchaseOrderByOrderId(orderId: number): Promise<PurchaseOrder | null>;
	readPurchaseOrderByOrderIdPageAfter(orderId: number, limit: number): Promise<PurchaseOrder[]>;
	readPurchaseOrderByOrderIdPageFrom(orderId: number, limit: number): Promise<PurchaseOrder[]>;
	readPurchaseOrderByPage(start: number, limit: number, order: SortOrder[]): Promise<PurchaseOrder[]>;
	readPurchaseOrderByShipperPageAfter(shipper: ShipperRefInput, limit: number): Promise<PurchaseOrder[]>;
	readPurchaseOrderByShipperPageFrom(shipper: ShipperRefInput, limit: number): Promise<PurchaseOrder[]>;
	readPurchaseOrderCount(): Promise<number>;
	updatePurchaseOrder(purchaseOrderInput: PurchaseOrderInput): Promise<PurchaseOrder | null>;
}
