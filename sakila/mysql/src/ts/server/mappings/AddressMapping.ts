import { Address, AddressInput, AddressRefInput, CityAddressInput } from '../../model/GraphQLModel.js';

import AddressEntity from '../entities/AddressEntity.js';

import CityMapping from './CityMapping.js';
import CustomerMapping from './CustomerMapping.js';
import StaffMapping from './StaffMapping.js';
import StoreMapping from './StoreMapping.js';

export default class AddressMapping {
	public static fromEntity(entity: AddressEntity): Address {
		return {
			addressId: entity.addressId,
			address: entity.address,
			address2: entity.address2,
			district: entity.district,
			postalCode: entity.postalCode,
			phone: entity.phone,
			lastUpdate: entity.lastUpdate,
			cityId: CityMapping.fromEntity(entity.cityId),
			customer: entity.customer.map(e => CustomerMapping.fromEntity(e)),
			staff: entity.staff.map(e => StaffMapping.fromEntity(e)),
			store: entity.store.map(e => StoreMapping.fromEntity(e))
		};
	}

	public static toEntity(input: AddressRefInput): AddressEntity {
		const entity: AddressEntity = new AddressEntity();

		entity.addressId = input.addressId;

		return entity;
	}

	public static toEntityFromCityAddressInput(input: CityAddressInput): AddressEntity {
		const entity: AddressEntity = new AddressEntity();

		entity.addressId = input.addressId!;
		entity.address = input.address;
		entity.address2 = input.address2!;
		entity.district = input.district;
		entity.postalCode = input.postalCode!;
		entity.phone = input.phone;
		entity.lastUpdate = input.lastUpdate;
		entity.customer = input.customer.map(e => CustomerMapping.toEntityFromAddressCustomerInput(e));
		entity.staff = input.staff.map(e => StaffMapping.toEntityFromAddressStaffInput(e));
		entity.store = input.store.map(e => StoreMapping.toEntityFromAddressStoreInput(e));

		return entity;
	}

	public static updateEntity(input: AddressInput, entity: AddressEntity): AddressEntity {
		entity.addressId = input.addressId!;
		entity.address = input.address;
		if (input.address2 != null) {
			entity.address2 = input.address2!;
		}
		else {
			entity.address2 = null!;
		}
		entity.district = input.district;
		if (input.postalCode != null) {
			entity.postalCode = input.postalCode!;
		}
		else {
			entity.postalCode = null!;
		}
		entity.phone = input.phone;
		entity.lastUpdate = input.lastUpdate;
		entity.cityId = CityMapping.toEntity(input.cityId);
		entity.customer = input.customer.map(e => CustomerMapping.toEntityFromAddressCustomerInput(e));
		entity.staff = input.staff.map(e => StaffMapping.toEntityFromAddressStaffInput(e));
		entity.store = input.store.map(e => StoreMapping.toEntityFromAddressStoreInput(e));

		return entity;
	}
}
