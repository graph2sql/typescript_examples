import { AddressCustomerInput, Customer, CustomerInput, CustomerRefInput, StoreCustomerInput } from '../../model/GraphQLModel.js';

import CustomerEntity from '../entities/CustomerEntity.js';

import AddressMapping from './AddressMapping.js';
import PaymentMapping from './PaymentMapping.js';
import RentalMapping from './RentalMapping.js';
import StoreMapping from './StoreMapping.js';

export default class CustomerMapping {
	public static fromEntity(entity: CustomerEntity): Customer {
		return {
			customerId: entity.customerId,
			firstName: entity.firstName,
			lastName: entity.lastName,
			email: entity.email,
			activebool: entity.activebool,
			createDate: entity.createDate,
			lastUpdate: entity.lastUpdate,
			active: entity.active,
			addressId: AddressMapping.fromEntity(entity.addressId),
			storeId: StoreMapping.fromEntity(entity.storeId),
			payment: entity.payment.map(e => PaymentMapping.fromEntity(e)),
			rental: entity.rental.map(e => RentalMapping.fromEntity(e))
		};
	}

	public static toEntity(input: CustomerRefInput): CustomerEntity {
		const entity: CustomerEntity = new CustomerEntity();

		entity.customerId = input.customerId;

		return entity;
	}

	public static toEntityFromAddressCustomerInput(input: AddressCustomerInput): CustomerEntity {
		const entity: CustomerEntity = new CustomerEntity();

		entity.customerId = input.customerId!;
		entity.firstName = input.firstName;
		entity.lastName = input.lastName;
		entity.email = input.email!;
		entity.activebool = input.activebool;
		entity.createDate = input.createDate;
		entity.lastUpdate = input.lastUpdate!;
		entity.active = input.active!;
		entity.storeId = StoreMapping.toEntity(input.storeId);
		entity.payment = input.payment.map(e => PaymentMapping.toEntityFromCustomerPaymentInput(e));
		entity.rental = input.rental.map(e => RentalMapping.toEntityFromCustomerRentalInput(e));

		return entity;
	}

	public static toEntityFromStoreCustomerInput(input: StoreCustomerInput): CustomerEntity {
		const entity: CustomerEntity = new CustomerEntity();

		entity.customerId = input.customerId!;
		entity.firstName = input.firstName;
		entity.lastName = input.lastName;
		entity.email = input.email!;
		entity.activebool = input.activebool;
		entity.createDate = input.createDate;
		entity.lastUpdate = input.lastUpdate!;
		entity.active = input.active!;
		entity.addressId = AddressMapping.toEntity(input.addressId);
		entity.payment = input.payment.map(e => PaymentMapping.toEntityFromCustomerPaymentInput(e));
		entity.rental = input.rental.map(e => RentalMapping.toEntityFromCustomerRentalInput(e));

		return entity;
	}

	public static updateEntity(input: CustomerInput, entity: CustomerEntity): CustomerEntity {
		entity.customerId = input.customerId!;
		entity.firstName = input.firstName;
		entity.lastName = input.lastName;
		if (input.email != null) {
			entity.email = input.email!;
		}
		else {
			entity.email = null!;
		}
		entity.activebool = input.activebool;
		entity.createDate = input.createDate;
		if (input.lastUpdate != null) {
			entity.lastUpdate = input.lastUpdate!;
		}
		else {
			entity.lastUpdate = null!;
		}
		if (input.active != null) {
			entity.active = input.active!;
		}
		else {
			entity.active = null!;
		}
		entity.addressId = AddressMapping.toEntity(input.addressId);
		entity.storeId = StoreMapping.toEntity(input.storeId);
		entity.payment = input.payment.map(e => PaymentMapping.toEntityFromCustomerPaymentInput(e));
		entity.rental = input.rental.map(e => RentalMapping.toEntityFromCustomerRentalInput(e));

		return entity;
	}
}
