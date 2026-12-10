import { Location, LocationInput } from '../../model/GraphQLModel.js';

export default class LocationMapping {
	public static fromEntity(entity: Location): Location {
		return {
			latitude: entity.latitude,
			longitude: entity.longitude
		};
	}

	public static toEntity(input: LocationInput): Location {
		return {
			latitude: input.latitude,
			longitude: input.longitude
		};
	}

	public static updateEntity(input: LocationInput, entity: Location): Location {
		entity.latitude = input.latitude;
		entity.longitude = input.longitude;

		return entity;
	}
}
