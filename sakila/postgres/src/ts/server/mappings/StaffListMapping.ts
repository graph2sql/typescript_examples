import { StaffList, StaffListInput } from '../../model/GraphQLModel.js';

import StaffListView from '../entities/StaffListView.js';

export default class StaffListMapping {
	public static fromEntity(entity: StaffListView): StaffList {
		return {
			id: entity.id,
			name: entity.name,
			address: entity.address,
			zipCode: entity.zipCode,
			phone: entity.phone,
			city: entity.city,
			country: entity.country,
			sid: entity.sid
		};
	}

	public static toEntity(input: StaffListInput): StaffListView {
		const entity: StaffListView = new StaffListView();

		entity.id = input.id!;
		entity.name = input.name!;
		entity.address = input.address!;
		entity.zipCode = input.zipCode!;
		entity.phone = input.phone!;
		entity.city = input.city!;
		entity.country = input.country!;
		entity.sid = input.sid!;

		return entity;
	}

	public static updateEntity(input: StaffListInput, entity: StaffListView): StaffListView {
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
		if (input.sid != null) {
			entity.sid = input.sid!;
		}
		else {
			entity.sid = null!;
		}

		return entity;
	}
}
