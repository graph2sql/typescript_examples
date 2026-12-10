import { Country, CountryInput, CountryRefInput } from '../../model/GraphQLModel.js';

import CountryEntity from '../entities/CountryEntity.js';

import CityMapping from './CityMapping.js';

export default class CountryMapping {
	public static fromEntity(entity: CountryEntity): Country {
		return {
			countryId: entity.countryId,
			country: entity.country,
			lastUpdate: entity.lastUpdate,
			city: entity.city.map(e => CityMapping.fromEntity(e))
		};
	}

	public static toEntity(input: CountryRefInput): CountryEntity {
		const entity: CountryEntity = new CountryEntity();

		entity.countryId = input.countryId;

		return entity;
	}

	public static updateEntity(input: CountryInput, entity: CountryEntity): CountryEntity {
		entity.countryId = input.countryId!;
		entity.country = input.country;
		if (input.lastUpdate != null) {
			entity.lastUpdate = input.lastUpdate!;
		}
		else {
			entity.lastUpdate = null!;
		}
		entity.city = input.city.map(e => CityMapping.toEntityFromCountryCityInput(e));

		return entity;
	}
}
