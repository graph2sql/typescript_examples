import { Shipper, ShipperInput, ShipperRefInput } from '../../model/GraphQLModel.js';

import ShipperEntity from '../entities/ShipperEntity.js';

import PurchaseOrderMapping from './PurchaseOrderMapping.js';

export default class ShipperMapping {
	public static fromEntity(entity: ShipperEntity): Shipper {
		return {
			shipperId: entity.shipperId,
			shipperName: entity.shipperName,
			phone: entity.phone,
			purchaseOrder: entity.purchaseOrder.map(e => PurchaseOrderMapping.fromEntity(e))
		};
	}

	public static toEntity(input: ShipperRefInput): ShipperEntity {
		const entity: ShipperEntity = new ShipperEntity();

		entity.shipperId = input.shipperId;

		return entity;
	}

	public static updateEntity(input: ShipperInput, entity: ShipperEntity): ShipperEntity {
		entity.shipperId = input.shipperId!;
		entity.shipperName = input.shipperName;
		entity.phone = input.phone;
		entity.purchaseOrder = input.purchaseOrder.map(e => PurchaseOrderMapping.toEntityFromShipperPurchaseOrderInput(e));

		return entity;
	}
}
