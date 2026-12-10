import { CustomerPurchaseOrderInput, EmployeePurchaseOrderInput, PurchaseOrder, PurchaseOrderInput, PurchaseOrderRefInput, ShipperPurchaseOrderInput } from '../../model/GraphQLModel.js';

import PurchaseOrderEntity from '../entities/PurchaseOrderEntity.js';

import CustomerMapping from './CustomerMapping.js';
import EmployeeMapping from './EmployeeMapping.js';
import OrderDetailMapping from './OrderDetailMapping.js';
import ShipperMapping from './ShipperMapping.js';

export default class PurchaseOrderMapping {
	public static fromEntity(entity: PurchaseOrderEntity): PurchaseOrder {
		return {
			orderId: entity.orderId,
			orderDate: entity.orderDate,
			orderDetail: entity.orderDetail.map(e => OrderDetailMapping.fromEntity(e)),
			shipper: ShipperMapping.fromEntity(entity.shipper),
			customer: CustomerMapping.fromEntity(entity.customer),
			employee: EmployeeMapping.fromEntity(entity.employee)
		};
	}

	public static toEntity(input: PurchaseOrderRefInput): PurchaseOrderEntity {
		const entity: PurchaseOrderEntity = new PurchaseOrderEntity();

		entity.orderId = input.orderId;

		return entity;
	}

	public static toEntityFromCustomerPurchaseOrderInput(input: CustomerPurchaseOrderInput): PurchaseOrderEntity {
		const entity: PurchaseOrderEntity = new PurchaseOrderEntity();

		entity.orderId = input.orderId!;
		entity.orderDate = input.orderDate;
		entity.orderDetail = input.orderDetail.map(e => OrderDetailMapping.toEntityFromPurchaseOrderOrderDetailInput(e));
		entity.shipper = ShipperMapping.toEntity(input.shipper);
		entity.employee = EmployeeMapping.toEntity(input.employee);

		return entity;
	}

	public static toEntityFromEmployeePurchaseOrderInput(input: EmployeePurchaseOrderInput): PurchaseOrderEntity {
		const entity: PurchaseOrderEntity = new PurchaseOrderEntity();

		entity.orderId = input.orderId!;
		entity.orderDate = input.orderDate;
		entity.orderDetail = input.orderDetail.map(e => OrderDetailMapping.toEntityFromPurchaseOrderOrderDetailInput(e));
		entity.shipper = ShipperMapping.toEntity(input.shipper);
		entity.customer = CustomerMapping.toEntity(input.customer);

		return entity;
	}

	public static toEntityFromShipperPurchaseOrderInput(input: ShipperPurchaseOrderInput): PurchaseOrderEntity {
		const entity: PurchaseOrderEntity = new PurchaseOrderEntity();

		entity.orderId = input.orderId!;
		entity.orderDate = input.orderDate;
		entity.orderDetail = input.orderDetail.map(e => OrderDetailMapping.toEntityFromPurchaseOrderOrderDetailInput(e));
		entity.customer = CustomerMapping.toEntity(input.customer);
		entity.employee = EmployeeMapping.toEntity(input.employee);

		return entity;
	}

	public static updateEntity(input: PurchaseOrderInput, entity: PurchaseOrderEntity): PurchaseOrderEntity {
		entity.orderId = input.orderId!;
		entity.orderDate = input.orderDate;
		entity.orderDetail = input.orderDetail.map(e => OrderDetailMapping.toEntityFromPurchaseOrderOrderDetailInput(e));
		entity.shipper = ShipperMapping.toEntity(input.shipper);
		entity.customer = CustomerMapping.toEntity(input.customer);
		entity.employee = EmployeeMapping.toEntity(input.employee);

		return entity;
	}
}
