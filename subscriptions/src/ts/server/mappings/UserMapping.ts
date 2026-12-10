import { User, UserInput, UserRefInput } from '../../model/GraphQLModel.js';

import UserEntity from '../entities/UserEntity.js';

import CredentialsMapping from './CredentialsMapping.js';
import MessageMapping from './MessageMapping.js';

export default class UserMapping {
	public static fromEntity(entity: UserEntity): User {
		return {
			email: entity.email,
			name: entity.name,
			credentials: (!entity.credentials) ? undefined : CredentialsMapping.fromEntity(entity.credentials),
			message: entity.message.map(e => MessageMapping.fromEntity(e))
		};
	}

	public static toEntity(input: UserRefInput): UserEntity {
		const entity: UserEntity = new UserEntity();

		entity.email = input.email;

		return entity;
	}

	public static updateEntity(input: UserInput, entity: UserEntity): UserEntity {
		entity.email = input.email;
		entity.name = input.name;
		entity.message = input.message.map(e => MessageMapping.toEntityFromUserMessageInput(e));

		return entity;
	}
}
