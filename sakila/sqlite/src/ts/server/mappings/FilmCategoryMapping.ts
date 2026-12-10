import { CategoryFilmCategoryInput, FilmCategory, FilmCategoryInput, FilmFilmCategoryInput } from '../../model/GraphQLModel.js';

import FilmCategoryEntity from '../entities/FilmCategoryEntity.js';

import CategoryMapping from './CategoryMapping.js';
import FilmMapping from './FilmMapping.js';

export default class FilmCategoryMapping {
	public static fromEntity(entity: FilmCategoryEntity): FilmCategory {
		return {
			lastUpdate: entity.lastUpdate,
			categoryId: CategoryMapping.fromEntity(entity.categoryId),
			filmId: FilmMapping.fromEntity(entity.filmId)
		};
	}

	public static toEntity(input: FilmCategoryInput): FilmCategoryEntity {
		const entity: FilmCategoryEntity = new FilmCategoryEntity();

		entity.lastUpdate = input.lastUpdate;
		entity.categoryId = CategoryMapping.toEntity(input.categoryId);
		entity.filmId = FilmMapping.toEntity(input.filmId);

		return entity;
	}

	public static toEntityFromCategoryFilmCategoryInput(input: CategoryFilmCategoryInput): FilmCategoryEntity {
		const entity: FilmCategoryEntity = new FilmCategoryEntity();

		entity.lastUpdate = input.lastUpdate;
		entity.filmId = FilmMapping.toEntity(input.filmId);

		return entity;
	}

	public static toEntityFromFilmFilmCategoryInput(input: FilmFilmCategoryInput): FilmCategoryEntity {
		const entity: FilmCategoryEntity = new FilmCategoryEntity();

		entity.lastUpdate = input.lastUpdate;
		entity.categoryId = CategoryMapping.toEntity(input.categoryId);

		return entity;
	}

	public static updateEntity(input: FilmCategoryInput, entity: FilmCategoryEntity): FilmCategoryEntity {
		entity.lastUpdate = input.lastUpdate;
		entity.categoryId = CategoryMapping.toEntity(input.categoryId);
		entity.filmId = FilmMapping.toEntity(input.filmId);

		return entity;
	}
}
