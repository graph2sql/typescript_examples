import { Person, PersonInput } from '../../model/GraphQLModel.js';

import PersonEntity from '../entities/PersonEntity.js';

import AddressMapping from './AddressMapping.js';

export default class PersonMapping {
	public static fromEntity(entity: PersonEntity): Person {
		return {
			id: entity.id,
			name: entity.name,
			address: AddressMapping.fromEntity(entity.address)
		};
	}

	public static toEntity(input: PersonInput): PersonEntity {
		const entity: PersonEntity = new PersonEntity();

		entity.id = input.id!;
		entity.name = input.name;
		entity.address = AddressMapping.toEntity(input.address);

		return entity;
	}

	public static updateEntity(input: PersonInput, entity: PersonEntity): PersonEntity {
		entity.id = input.id!;
		entity.name = input.name;
		entity.address = AddressMapping.toEntity(input.address);

		return entity;
	}
}
