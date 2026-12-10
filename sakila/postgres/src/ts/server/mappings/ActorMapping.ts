import { Actor, ActorInput, ActorRefInput } from '../../model/GraphQLModel.js';

import ActorEntity from '../entities/ActorEntity.js';

import FilmActorMapping from './FilmActorMapping.js';

export default class ActorMapping {
	public static fromEntity(entity: ActorEntity): Actor {
		return {
			actorId: entity.actorId,
			firstName: entity.firstName,
			lastName: entity.lastName,
			lastUpdate: entity.lastUpdate,
			filmActor: entity.filmActor.map(e => FilmActorMapping.fromEntity(e))
		};
	}

	public static toEntity(input: ActorRefInput): ActorEntity {
		const entity: ActorEntity = new ActorEntity();

		entity.actorId = input.actorId;

		return entity;
	}

	public static updateEntity(input: ActorInput, entity: ActorEntity): ActorEntity {
		entity.actorId = input.actorId!;
		entity.firstName = input.firstName;
		entity.lastName = input.lastName;
		entity.lastUpdate = input.lastUpdate;
		entity.filmActor = input.filmActor.map(e => FilmActorMapping.toEntityFromActorFilmActorInput(e));

		return entity;
	}
}
