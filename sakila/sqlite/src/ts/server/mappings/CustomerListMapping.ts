import { CustomerList, CustomerListInput } from '../../model/GraphQLModel.js';

import CustomerListView from '../entities/CustomerListView.js';

export default class CustomerListMapping {
	public static fromEntity(entity: CustomerListView): CustomerList {
		return {
			id: entity.id,
			name: entity.name,
			address: entity.address,
			zipCode: entity.zipCode,
			phone: entity.phone,
			city: entity.city,
			country: entity.country,
			notes: entity.notes,
			sid: entity.sid
		};
	}

	public static toEntity(input: CustomerListInput): CustomerListView {
		const entity: CustomerListView = new CustomerListView();

		entity.id = input.id!;
		entity.name = input.name!;
		entity.address = input.address!;
		entity.zipCode = input.zipCode!;
		entity.phone = input.phone!;
		entity.city = input.city!;
		entity.country = input.country!;
		entity.notes = input.notes!;
		entity.sid = input.sid!;

		return entity;
	}

	public static updateEntity(input: CustomerListInput, entity: CustomerListView): CustomerListView {
		if (input.id != null) {
			entity.id = input.id!;
		}
		else {
			entity.id = null!;
		}
		if (input.name != null) {
			entity.name = input.name!;
		}
		else {
			entity.name = null!;
		}
		if (input.address != null) {
			entity.address = input.address!;
		}
		else {
			entity.address = null!;
		}
		if (input.zipCode != null) {
			entity.zipCode = input.zipCode!;
		}
		else {
			entity.zipCode = null!;
		}
		if (input.phone != null) {
			entity.phone = input.phone!;
		}
		else {
			entity.phone = null!;
		}
		if (input.city != null) {
			entity.city = input.city!;
		}
		else {
			entity.city = null!;
		}
		if (input.country != null) {
			entity.country = input.country!;
		}
		else {
			entity.country = null!;
		}
		if (input.notes != null) {
			entity.notes = input.notes!;
		}
		else {
			entity.notes = null!;
		}
		if (input.sid != null) {
			entity.sid = input.sid!;
		}
		else {
			entity.sid = null!;
		}

		return entity;
	}
}
