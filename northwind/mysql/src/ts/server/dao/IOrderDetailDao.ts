import { OrderDetail, OrderDetailInput, ProductRefInput, PurchaseOrderRefInput, SortOrder } from '../../model/GraphQLModel.js';

export default interface IOrderDetailDao {
	createOrderDetail(orderDetailInput: OrderDetailInput): Promise<OrderDetail | null>;
	deleteOrderDetailByOrderDetailId(orderDetailId: number): Promise<number>;
	deleteOrderDetailByProduct(product: ProductRefInput): Promise<number>;
	deleteOrderDetailByPurchaseOrder(purchaseOrder: PurchaseOrderRefInput): Promise<number>;
	readOrderDetailByOrderDetailId(orderDetailId: number): Promise<OrderDetail | null>;
	readOrderDetailByOrderDetailIdPageAfter(orderDetailId: number, limit: number): Promise<OrderDetail[]>;
	readOrderDetailByOrderDetailIdPageFrom(orderDetailId: number, limit: number): Promise<OrderDetail[]>;
	readOrderDetailByPage(start: number, limit: number, order: SortOrder[]): Promise<OrderDetail[]>;
	readOrderDetailByProductPageAfter(product: ProductRefInput, limit: number): Promise<OrderDetail[]>;
	readOrderDetailByProductPageFrom(product: ProductRefInput, limit: number): Promise<OrderDetail[]>;
	readOrderDetailByPurchaseOrderPageAfter(purchaseOrder: PurchaseOrderRefInput, limit: number): Promise<OrderDetail[]>;
	readOrderDetailByPurchaseOrderPageFrom(purchaseOrder: PurchaseOrderRefInput, limit: number): Promise<OrderDetail[]>;
	readOrderDetailCount(): Promise<number>;
	updateOrderDetail(orderDetailInput: OrderDetailInput): Promise<OrderDetail | null>;
}
