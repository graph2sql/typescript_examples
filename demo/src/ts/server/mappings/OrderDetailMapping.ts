import { OrderDetail, OrderDetailInput, ProductOrderDetailInput, PurchaseOrderOrderDetailInput } from '../../model/GraphQLModel.js';

import OrderDetailEntity from '../entities/OrderDetailEntity.js';

import ProductMapping from './ProductMapping.js';
import PurchaseOrderMapping from './PurchaseOrderMapping.js';

export default class OrderDetailMapping {
	public static fromEntity(entity: OrderDetailEntity): OrderDetail {
		return {
			orderDetailId: entity.orderDetailId,
			quantity: entity.quantity,
			product: ProductMapping.fromEntity(entity.product),
			purchaseOrder: PurchaseOrderMapping.fromEntity(entity.purchaseOrder)
		};
	}

	public static toEntity(input: OrderDetailInput): OrderDetailEntity {
		const entity: OrderDetailEntity = new OrderDetailEntity();

		entity.orderDetailId = input.orderDetailId!;
		entity.quantity = input.quantity;
		entity.product = ProductMapping.toEntity(input.product);
		entity.purchaseOrder = PurchaseOrderMapping.toEntity(input.purchaseOrder);

		return entity;
	}

	public static toEntityFromProductOrderDetailInput(input: ProductOrderDetailInput): OrderDetailEntity {
		const entity: OrderDetailEntity = new OrderDetailEntity();

		entity.orderDetailId = input.orderDetailId!;
		entity.quantity = input.quantity;
		entity.purchaseOrder = PurchaseOrderMapping.toEntity(input.purchaseOrder);

		return entity;
	}

	public static toEntityFromPurchaseOrderOrderDetailInput(input: PurchaseOrderOrderDetailInput): OrderDetailEntity {
		const entity: OrderDetailEntity = new OrderDetailEntity();

		entity.orderDetailId = input.orderDetailId!;
		entity.quantity = input.quantity;
		entity.product = ProductMapping.toEntity(input.product);

		return entity;
	}

	public static updateEntity(input: OrderDetailInput, entity: OrderDetailEntity): OrderDetailEntity {
		entity.orderDetailId = input.orderDetailId!;
		entity.quantity = input.quantity;
		entity.product = ProductMapping.toEntity(input.product);
		entity.purchaseOrder = PurchaseOrderMapping.toEntity(input.purchaseOrder);

		return entity;
	}
}
