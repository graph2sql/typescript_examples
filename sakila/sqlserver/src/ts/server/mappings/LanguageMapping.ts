import { Language, LanguageInput, LanguageRefInput } from '../../model/GraphQLModel.js';

import LanguageEntity from '../entities/LanguageEntity.js';

import FilmMapping from './FilmMapping.js';

export default class LanguageMapping {
	public static fromEntity(entity: LanguageEntity): Language {
		return {
			languageId: entity.languageId,
			name: entity.name,
			lastUpdate: entity.lastUpdate,
			film: (!entity.film) ? [] : entity.film.map(e => FilmMapping.fromEntity(e))
		};
	}

	public static toEntity(input: LanguageRefInput): LanguageEntity {
		const entity: LanguageEntity = new LanguageEntity();

		entity.languageId = input.languageId;

		return entity;
	}

	public static updateEntity(input: LanguageInput, entity: LanguageEntity): LanguageEntity {
		entity.languageId = input.languageId!;
		entity.name = input.name;
		entity.lastUpdate = input.lastUpdate;
		if (input.film != null) {
			entity.film = input.film.map(e => FilmMapping.toEntityFromLanguageFilmInput(e));
		}
		else {
			entity.film = [];
		}

		return entity;
	}
}
