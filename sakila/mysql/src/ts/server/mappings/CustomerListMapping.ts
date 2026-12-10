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

		entity.id = input.id;
		entity.name = input.name!;
		entity.address = input.address;
		entity.zipCode = input.zipCode!;
		entity.phone = input.phone;
		entity.city = input.city;
		entity.country = input.country;
		entity.notes = input.notes;
		entity.sid = input.sid;

		return entity;
	}

	public static updateEntity(input: CustomerListInput, entity: CustomerListView): CustomerListView {
		entity.id = input.id;
		if (input.name != null) {
			entity.name = input.name!;
		}
		else {
			entity.name = null!;
		}
		entity.address = input.address;
		if (input.zipCode != null) {
			entity.zipCode = input.zipCode!;
		}
		else {
			entity.zipCode = null!;
		}
		entity.phone = input.phone;
		entity.city = input.city;
		entity.country = input.country;
		entity.notes = input.notes;
		entity.sid = input.sid;

		return entity;
	}
}
