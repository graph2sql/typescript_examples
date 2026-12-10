import { Category, CategoryInput, CategoryRefInput } from '../../model/GraphQLModel.js';

import CategoryEntity from '../entities/CategoryEntity.js';

import FilmCategoryMapping from './FilmCategoryMapping.js';

export default class CategoryMapping {
	public static fromEntity(entity: CategoryEntity): Category {
		return {
			categoryId: entity.categoryId,
			name: entity.name,
			lastUpdate: entity.lastUpdate,
			filmCategory: entity.filmCategory.map(e => FilmCategoryMapping.fromEntity(e))
		};
	}

	public static toEntity(input: CategoryRefInput): CategoryEntity {
		const entity: CategoryEntity = new CategoryEntity();

		entity.categoryId = input.categoryId;

		return entity;
	}

	public static updateEntity(input: CategoryInput, entity: CategoryEntity): CategoryEntity {
		entity.categoryId = input.categoryId!;
		entity.name = input.name;
		entity.lastUpdate = input.lastUpdate;
		entity.filmCategory = input.filmCategory.map(e => FilmCategoryMapping.toEntityFromCategoryFilmCategoryInput(e));

		return entity;
	}
}
