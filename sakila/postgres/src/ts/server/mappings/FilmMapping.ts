import { Film, FilmInput, FilmRefInput, LanguageFilmInput } from '../../model/GraphQLModel.js';

import FilmEntity from '../entities/FilmEntity.js';

import FilmActorMapping from './FilmActorMapping.js';
import FilmCategoryMapping from './FilmCategoryMapping.js';
import InventoryMapping from './InventoryMapping.js';
import LanguageMapping from './LanguageMapping.js';

export default class FilmMapping {
	public static fromEntity(entity: FilmEntity): Film {
		return {
			filmId: entity.filmId,
			title: entity.title,
			description: entity.description,
			releaseYear: entity.releaseYear,
			rentalDuration: entity.rentalDuration,
			rentalRate: entity.rentalRate,
			length: entity.length,
			replacementCost: entity.replacementCost,
			rating: entity.rating,
			lastUpdate: entity.lastUpdate,
			specialFeatures: entity.specialFeatures,
			fulltext: entity.fulltext,
			originalLanguageId: (!entity.originalLanguageId) ? undefined : LanguageMapping.fromEntity(entity.originalLanguageId),
			languageId: LanguageMapping.fromEntity(entity.languageId),
			filmActor: entity.filmActor.map(e => FilmActorMapping.fromEntity(e)),
			filmCategory: entity.filmCategory.map(e => FilmCategoryMapping.fromEntity(e)),
			inventory: entity.inventory.map(e => InventoryMapping.fromEntity(e))
		};
	}

	public static toEntity(input: FilmRefInput): FilmEntity {
		const entity: FilmEntity = new FilmEntity();

		entity.filmId = input.filmId;

		return entity;
	}

	public static toEntityFromLanguageFilmInput(input: LanguageFilmInput): FilmEntity {
		const entity: FilmEntity = new FilmEntity();

		entity.filmId = input.filmId!;
		entity.title = input.title;
		entity.description = input.description!;
		entity.releaseYear = input.releaseYear!;
		entity.rentalDuration = input.rentalDuration;
		entity.rentalRate = input.rentalRate;
		entity.length = input.length!;
		entity.replacementCost = input.replacementCost;
		entity.rating = input.rating!;
		entity.lastUpdate = input.lastUpdate;
		entity.specialFeatures = [...input.specialFeatures!];
		entity.fulltext = input.fulltext;
		entity.filmActor = input.filmActor.map(e => FilmActorMapping.toEntityFromFilmFilmActorInput(e));
		entity.filmCategory = input.filmCategory.map(e => FilmCategoryMapping.toEntityFromFilmFilmCategoryInput(e));
		entity.inventory = input.inventory.map(e => InventoryMapping.toEntityFromFilmInventoryInput(e));

		return entity;
	}

	public static updateEntity(input: FilmInput, entity: FilmEntity): FilmEntity {
		entity.filmId = input.filmId!;
		entity.title = input.title;
		if (input.description != null) {
			entity.description = input.description!;
		}
		else {
			entity.description = null!;
		}
		if (input.releaseYear != null) {
			entity.releaseYear = input.releaseYear!;
		}
		else {
			entity.releaseYear = null!;
		}
		entity.rentalDuration = input.rentalDuration;
		entity.rentalRate = input.rentalRate;
		if (input.length != null) {
			entity.length = input.length!;
		}
		else {
			entity.length = null!;
		}
		entity.replacementCost = input.replacementCost;
		if (input.rating != null) {
			entity.rating = input.rating!;
		}
		else {
			entity.rating = null!;
		}
		entity.lastUpdate = input.lastUpdate;
		if (input.specialFeatures != null) {
			entity.specialFeatures = [...input.specialFeatures];
		}
		else {
			entity.specialFeatures = [];
		}
		entity.fulltext = input.fulltext;
		if (input.originalLanguageId != null) {
			entity.originalLanguageId = LanguageMapping.toEntity(input.originalLanguageId);
		}
		else {
			entity.originalLanguageId = null!;
		}
		entity.languageId = LanguageMapping.toEntity(input.languageId);
		entity.filmActor = input.filmActor.map(e => FilmActorMapping.toEntityFromFilmFilmActorInput(e));
		entity.filmCategory = input.filmCategory.map(e => FilmCategoryMapping.toEntityFromFilmFilmCategoryInput(e));
		entity.inventory = input.inventory.map(e => InventoryMapping.toEntityFromFilmInventoryInput(e));

		return entity;
	}
}
