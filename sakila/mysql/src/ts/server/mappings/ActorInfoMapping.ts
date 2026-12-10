import { ActorInfo, ActorInfoInput } from '../../model/GraphQLModel.js';

import ActorInfoView from '../entities/ActorInfoView.js';

export default class ActorInfoMapping {
	public static fromEntity(entity: ActorInfoView): ActorInfo {
		return {
			actorId: entity.actorId,
			firstName: entity.firstName,
			lastName: entity.lastName,
			filmInfo: entity.filmInfo
		};
	}

	public static toEntity(input: ActorInfoInput): ActorInfoView {
		const entity: ActorInfoView = new ActorInfoView();

		entity.actorId = input.actorId;
		entity.firstName = input.firstName;
		entity.lastName = input.lastName;
		entity.filmInfo = input.filmInfo!;

		return entity;
	}

	public static updateEntity(input: ActorInfoInput, entity: ActorInfoView): ActorInfoView {
		entity.actorId = input.actorId;
		entity.firstName = input.firstName;
		entity.lastName = input.lastName;
		if (input.filmInfo != null) {
			entity.filmInfo = input.filmInfo!;
		}
		else {
			entity.filmInfo = null!;
		}

		return entity;
	}
}
