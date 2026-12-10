import { Supplier, SupplierInput, SupplierRefInput } from '../../model/GraphQLModel.js';

import SupplierEntity from '../entities/SupplierEntity.js';

import ProductMapping from './ProductMapping.js';

export default class SupplierMapping {
	public static fromEntity(entity: SupplierEntity): Supplier {
		return {
			supplierId: entity.supplierId,
			supplierName: entity.supplierName,
			contactName: entity.contactName,
			address: entity.address,
			city: entity.city,
			postalCode: entity.postalCode,
			country: entity.country,
			phone: entity.phone,
			product: entity.product.map(e => ProductMapping.fromEntity(e))
		};
	}

	public static toEntity(input: SupplierRefInput): SupplierEntity {
		const entity: SupplierEntity = new SupplierEntity();

		entity.supplierId = input.supplierId;

		return entity;
	}

	public static updateEntity(input: SupplierInput, entity: SupplierEntity): SupplierEntity {
		entity.supplierId = input.supplierId!;
		entity.supplierName = input.supplierName;
		entity.contactName = input.contactName;
		entity.address = input.address;
		entity.city = input.city;
		entity.postalCode = input.postalCode;
		entity.country = input.country;
		entity.phone = input.phone;
		entity.product = input.product.map(e => ProductMapping.toEntityFromSupplierProductInput(e));

		return entity;
	}
}
