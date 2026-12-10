import { ActorFilmActorInput, FilmActor, FilmActorInput, FilmFilmActorInput } from '../../model/GraphQLModel.js';

import FilmActorEntity from '../entities/FilmActorEntity.js';

import ActorMapping from './ActorMapping.js';
import FilmMapping from './FilmMapping.js';

export default class FilmActorMapping {
	public static fromEntity(entity: FilmActorEntity): FilmActor {
		return {
			lastUpdate: entity.lastUpdate,
			actorId: ActorMapping.fromEntity(entity.actorId),
			filmId: FilmMapping.fromEntity(entity.filmId)
		};
	}

	public static toEntity(input: FilmActorInput): FilmActorEntity {
		const entity: FilmActorEntity = new FilmActorEntity();

		entity.lastUpdate = input.lastUpdate;
		entity.actorId = ActorMapping.toEntity(input.actorId);
		entity.filmId = FilmMapping.toEntity(input.filmId);

		return entity;
	}

	public static toEntityFromActorFilmActorInput(input: ActorFilmActorInput): FilmActorEntity {
		const entity: FilmActorEntity = new FilmActorEntity();

		entity.lastUpdate = input.lastUpdate;
		entity.filmId = FilmMapping.toEntity(input.filmId);

		return entity;
	}

	public static toEntityFromFilmFilmActorInput(input: FilmFilmActorInput): FilmActorEntity {
		const entity: FilmActorEntity = new FilmActorEntity();

		entity.lastUpdate = input.lastUpdate;
		entity.actorId = ActorMapping.toEntity(input.actorId);

		return entity;
	}

	public static updateEntity(input: FilmActorInput, entity: FilmActorEntity): FilmActorEntity {
		entity.lastUpdate = input.lastUpdate;
		entity.actorId = ActorMapping.toEntity(input.actorId);
		entity.filmId = FilmMapping.toEntity(input.filmId);

		return entity;
	}
}
