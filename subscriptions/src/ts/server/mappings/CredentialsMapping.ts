import { Credentials, CredentialsInput } from '../../model/GraphQLModel.js';

import CredentialsEntity from '../entities/CredentialsEntity.js';

import UserMapping from './UserMapping.js';

export default class CredentialsMapping {
	public static fromEntity(entity: CredentialsEntity): Credentials {
		return {
			id: entity.id,
			password: entity.password,
			user: UserMapping.fromEntity(entity.user)
		};
	}

	public static toEntity(input: CredentialsInput): CredentialsEntity {
		const entity: CredentialsEntity = new CredentialsEntity();

		entity.id = input.id!;
		entity.password = input.password;
		entity.user = UserMapping.toEntity(input.user);

		return entity;
	}

	public static updateEntity(input: CredentialsInput, entity: CredentialsEntity): CredentialsEntity {
		entity.id = input.id!;
		entity.password = input.password;
		entity.user = UserMapping.toEntity(input.user);

		return entity;
	}
}
