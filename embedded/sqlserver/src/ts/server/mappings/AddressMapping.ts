import { Address, AddressInput } from '../../model/GraphQLModel.js';

import LocationMapping from './LocationMapping.js';

export default class AddressMapping {
	public static fromEntity(entity: Address): Address {
		return {
			city: entity.city,
			country: entity.country,
			street: entity.street,
			location: LocationMapping.fromEntity(entity.location)
		};
	}

	public static toEntity(input: AddressInput): Address {
		return {
			city: input.city,
			country: input.country,
			street: input.street,
			location: LocationMapping.toEntity(input.location)
		};
	}

	public static updateEntity(input: AddressInput, entity: Address): Address {
		entity.city = input.city;
		entity.country = input.country;
		entity.street = input.street;
		entity.location = LocationMapping.toEntity(input.location);

		return entity;
	}
}
