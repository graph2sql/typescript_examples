import { Person, PersonInput } from '../../model/GraphQLModel.js';

import PersonEntity from '../entities/PersonEntity.js';

import PersonNickNamesMapping from './PersonNickNamesMapping.js';

export default class PersonMapping {
	public static fromEntity(entity: PersonEntity): Person {
		return {
			id: entity.id,
			name: entity.name,
			nickNames: PersonNickNamesMapping.fromEntity(entity.nickNames)
		};
	}

	public static toEntity(input: PersonInput): PersonEntity {
		const entity: PersonEntity = new PersonEntity();

		entity.id = input.id!;
		entity.name = input.name;
		entity.nickNames = PersonNickNamesMapping.toEntity(input.nickNames, entity);

		return entity;
	}

	public static updateEntity(input: PersonInput, entity: PersonEntity): PersonEntity {
		entity.id = input.id!;
		entity.name = input.name;
		entity.nickNames = PersonNickNamesMapping.toEntity(input.nickNames, entity)
		return entity;
	}
}
