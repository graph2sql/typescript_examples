import { CategoryProductInput, Product, ProductInput, ProductRefInput, SupplierProductInput } from '../../model/GraphQLModel.js';

import ProductEntity from '../entities/ProductEntity.js';

import CategoryMapping from './CategoryMapping.js';
import OrderDetailMapping from './OrderDetailMapping.js';
import SupplierMapping from './SupplierMapping.js';

export default class ProductMapping {
	public static fromEntity(entity: ProductEntity): Product {
		return {
			productId: entity.productId,
			productName: entity.productName,
			unit: entity.unit,
			price: entity.price,
			orderDetail: entity.orderDetail.map(e => OrderDetailMapping.fromEntity(e)),
			category: CategoryMapping.fromEntity(entity.category),
			supplier: SupplierMapping.fromEntity(entity.supplier)
		};
	}

	public static toEntity(input: ProductRefInput): ProductEntity {
		const entity: ProductEntity = new ProductEntity();

		entity.productId = input.productId;

		return entity;
	}

	public static toEntityFromCategoryProductInput(input: CategoryProductInput): ProductEntity {
		const entity: ProductEntity = new ProductEntity();

		entity.productId = input.productId!;
		entity.productName = input.productName;
		entity.unit = input.unit;
		entity.price = input.price;
		entity.orderDetail = input.orderDetail.map(e => OrderDetailMapping.toEntityFromProductOrderDetailInput(e));
		entity.supplier = SupplierMapping.toEntity(input.supplier);

		return entity;
	}

	public static toEntityFromSupplierProductInput(input: SupplierProductInput): ProductEntity {
		const entity: ProductEntity = new ProductEntity();

		entity.productId = input.productId!;
		entity.productName = input.productName;
		entity.unit = input.unit;
		entity.price = input.price;
		entity.orderDetail = input.orderDetail.map(e => OrderDetailMapping.toEntityFromProductOrderDetailInput(e));
		entity.category = CategoryMapping.toEntity(input.category);

		return entity;
	}

	public static updateEntity(input: ProductInput, entity: ProductEntity): ProductEntity {
		entity.productId = input.productId!;
		entity.productName = input.productName;
		entity.unit = input.unit;
		entity.price = input.price;
		entity.orderDetail = input.orderDetail.map(e => OrderDetailMapping.toEntityFromProductOrderDetailInput(e));
		entity.category = CategoryMapping.toEntity(input.category);
		entity.supplier = SupplierMapping.toEntity(input.supplier);

		return entity;
	}
}
