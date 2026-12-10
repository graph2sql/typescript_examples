import { AddressStaffInput, Staff, StaffInput, StaffRefInput, StoreStaffInput } from '../../model/GraphQLModel.js';

import StaffEntity from '../entities/StaffEntity.js';

import AddressMapping from './AddressMapping.js';
import PaymentMapping from './PaymentMapping.js';
import RentalMapping from './RentalMapping.js';
import StoreMapping from './StoreMapping.js';

export default class StaffMapping {
	public static fromEntity(entity: StaffEntity): Staff {
		return {
			staffId: entity.staffId,
			firstName: entity.firstName,
			lastName: entity.lastName,
			email: entity.email,
			active: entity.active,
			username: entity.username,
			password: entity.password,
			lastUpdate: entity.lastUpdate,
			picture: entity.picture,
			payment: entity.payment.map(e => PaymentMapping.fromEntity(e)),
			rental: entity.rental.map(e => RentalMapping.fromEntity(e)),
			addressId: AddressMapping.fromEntity(entity.addressId),
			storeId: StoreMapping.fromEntity(entity.storeId),
			managerStore: (!entity.managerStore) ? undefined : StoreMapping.fromEntity(entity.managerStore)
		};
	}

	public static toEntity(input: StaffRefInput): StaffEntity {
		const entity: StaffEntity = new StaffEntity();

		entity.staffId = input.staffId;

		return entity;
	}

	public static toEntityFromAddressStaffInput(input: AddressStaffInput): StaffEntity {
		const entity: StaffEntity = new StaffEntity();

		entity.staffId = input.staffId!;
		entity.firstName = input.firstName;
		entity.lastName = input.lastName;
		entity.email = input.email!;
		entity.active = input.active;
		entity.username = input.username;
		entity.password = input.password!;
		entity.lastUpdate = input.lastUpdate;
		entity.picture = input.picture!;
		entity.payment = input.payment.map(e => PaymentMapping.toEntityFromStaffPaymentInput(e));
		entity.rental = input.rental.map(e => RentalMapping.toEntityFromStaffRentalInput(e));
		entity.storeId = StoreMapping.toEntity(input.storeId);

		return entity;
	}

	public static toEntityFromStoreStaffInput(input: StoreStaffInput): StaffEntity {
		const entity: StaffEntity = new StaffEntity();

		entity.staffId = input.staffId!;
		entity.firstName = input.firstName;
		entity.lastName = input.lastName;
		entity.email = input.email!;
		entity.active = input.active;
		entity.username = input.username;
		entity.password = input.password!;
		entity.lastUpdate = input.lastUpdate;
		entity.picture = input.picture!;
		entity.payment = input.payment.map(e => PaymentMapping.toEntityFromStaffPaymentInput(e));
		entity.rental = input.rental.map(e => RentalMapping.toEntityFromStaffRentalInput(e));
		entity.addressId = AddressMapping.toEntity(input.addressId);

		return entity;
	}

	public static updateEntity(input: StaffInput, entity: StaffEntity): StaffEntity {
		entity.staffId = input.staffId!;
		entity.firstName = input.firstName;
		entity.lastName = input.lastName;
		if (input.email != null) {
			entity.email = input.email!;
		}
		else {
			entity.email = null!;
		}
		entity.active = input.active;
		entity.username = input.username;
		if (input.password != null) {
			entity.password = input.password!;
		}
		else {
			entity.password = null!;
		}
		entity.lastUpdate = input.lastUpdate;
		if (input.picture != null) {
			entity.picture = input.picture!;
		}
		else {
			entity.picture = null!;
		}
		entity.payment = input.payment.map(e => PaymentMapping.toEntityFromStaffPaymentInput(e));
		entity.rental = input.rental.map(e => RentalMapping.toEntityFromStaffRentalInput(e));
		entity.addressId = AddressMapping.toEntity(input.addressId);
		entity.storeId = StoreMapping.toEntity(input.storeId);

		return entity;
	}
}
