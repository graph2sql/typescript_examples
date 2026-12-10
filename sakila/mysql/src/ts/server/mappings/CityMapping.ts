import { City, CityInput, CityRefInput, CountryCityInput } from '../../model/GraphQLModel.js';

import CityEntity from '../entities/CityEntity.js';

import AddressMapping from './AddressMapping.js';
import CountryMapping from './CountryMapping.js';

export default class CityMapping {
	public static fromEntity(entity: CityEntity): City {
		return {
			cityId: entity.cityId,
			city: entity.city,
			lastUpdate: entity.lastUpdate,
			address: entity.address.map(e => AddressMapping.fromEntity(e)),
			countryId: CountryMapping.fromEntity(entity.countryId)
		};
	}

	public static toEntity(input: CityRefInput): CityEntity {
		const entity: CityEntity = new CityEntity();

		entity.cityId = input.cityId;

		return entity;
	}

	public static toEntityFromCountryCityInput(input: CountryCityInput): CityEntity {
		const entity: CityEntity = new CityEntity();

		entity.cityId = input.cityId!;
		entity.city = input.city;
		entity.lastUpdate = input.lastUpdate;
		entity.address = input.address.map(e => AddressMapping.toEntityFromCityAddressInput(e));

		return entity;
	}

	public static updateEntity(input: CityInput, entity: CityEntity): CityEntity {
		entity.cityId = input.cityId!;
		entity.city = input.city;
		entity.lastUpdate = input.lastUpdate;
		entity.address = input.address.map(e => AddressMapping.toEntityFromCityAddressInput(e));
		entity.countryId = CountryMapping.toEntity(input.countryId);

		return entity;
	}
}
