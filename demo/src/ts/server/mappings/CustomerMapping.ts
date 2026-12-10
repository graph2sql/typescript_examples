import { Customer, CustomerInput, CustomerRefInput } from '../../model/GraphQLModel.js';

import CustomerEntity from '../entities/CustomerEntity.js';

import PurchaseOrderMapping from './PurchaseOrderMapping.js';

export default class CustomerMapping {
	public static fromEntity(entity: CustomerEntity): Customer {
		return {
			customerId: entity.customerId,
			customerName: entity.customerName,
			contactName: entity.contactName,
			address: entity.address,
			city: entity.city,
			postalCode: entity.postalCode,
			country: entity.country,
			purchaseOrder: entity.purchaseOrder.map(e => PurchaseOrderMapping.fromEntity(e))
		};
	}

	public static toEntity(input: CustomerRefInput): CustomerEntity {
		const entity: CustomerEntity = new CustomerEntity();

		entity.customerId = input.customerId;

		return entity;
	}

	public static updateEntity(input: CustomerInput, entity: CustomerEntity): CustomerEntity {
		entity.customerId = input.customerId!;
		entity.customerName = input.customerName;
		entity.contactName = input.contactName;
		entity.address = input.address;
		entity.city = input.city;
		entity.postalCode = input.postalCode;
		entity.country = input.country;
		entity.purchaseOrder = input.purchaseOrder.map(e => PurchaseOrderMapping.toEntityFromCustomerPurchaseOrderInput(e));

		return entity;
	}
}
