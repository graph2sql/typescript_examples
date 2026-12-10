import { FilmText, FilmTextInput } from '../../model/GraphQLModel.js';

import FilmTextEntity from '../entities/FilmTextEntity.js';

export default class FilmTextMapping {
	public static fromEntity(entity: FilmTextEntity): FilmText {
		return {
			filmId: entity.filmId,
			title: entity.title,
			description: entity.description
		};
	}

	public static toEntity(input: FilmTextInput): FilmTextEntity {
		const entity: FilmTextEntity = new FilmTextEntity();

		entity.filmId = input.filmId!;
		entity.title = input.title;
		entity.description = input.description!;

		return entity;
	}

	public static updateEntity(input: FilmTextInput, entity: FilmTextEntity): FilmTextEntity {
		entity.filmId = input.filmId!;
		entity.title = input.title;
		if (input.description != null) {
			entity.description = input.description!;
		}
		else {
			entity.description = null!;
		}

		return entity;
	}
}
