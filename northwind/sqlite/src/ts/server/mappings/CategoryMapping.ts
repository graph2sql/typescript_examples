import { Category, CategoryInput, CategoryRefInput } from '../../model/GraphQLModel.js';

import CategoryEntity from '../entities/CategoryEntity.js';

import ProductMapping from './ProductMapping.js';

export default class CategoryMapping {
	public static fromEntity(entity: CategoryEntity): Category {
		return {
			categoryId: entity.categoryId,
			categoryName: entity.categoryName,
			description: entity.description,
			product: entity.product.map(e => ProductMapping.fromEntity(e))
		};
	}

	public static toEntity(input: CategoryRefInput): CategoryEntity {
		const entity: CategoryEntity = new CategoryEntity();

		entity.categoryId = input.categoryId;

		return entity;
	}

	public static updateEntity(input: CategoryInput, entity: CategoryEntity): CategoryEntity {
		entity.categoryId = input.categoryId!;
		entity.categoryName = input.categoryName;
		entity.description = input.description;
		entity.product = input.product.map(e => ProductMapping.toEntityFromCategoryProductInput(e));

		return entity;
	}
}
