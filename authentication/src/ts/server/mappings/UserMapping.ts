import { User, UserInput } from '../../model/GraphQLModel.js';

import UserEntity from '../entities/UserEntity.js';

import CredentialsMapping from './CredentialsMapping.js';
import UserRolesMapping from './UserRolesMapping.js';

export default class UserMapping {
	public static fromEntity(entity: UserEntity): User {
		return {
			email: entity.email,
			name: entity.name,
			credentials: CredentialsMapping.fromEntity(entity.credentials),
			roles: UserRolesMapping.fromEntity(entity.roles)
		};
	}

	public static toEntity(input: UserInput): UserEntity {
		const entity: UserEntity = new UserEntity();

		entity.email = input.email;
		entity.name = input.name;
		entity.credentials = CredentialsMapping.toEntity(input.credentials);
		entity.roles = UserRolesMapping.toEntity(input.roles, entity);

		return entity;
	}

	public static updateEntity(input: UserInput, entity: UserEntity): UserEntity {
		entity.email = input.email;
		entity.name = input.name;
		entity.credentials = CredentialsMapping.toEntity(input.credentials);
		entity.roles = UserRolesMapping.toEntity(input.roles, entity)
		return entity;
	}
}
