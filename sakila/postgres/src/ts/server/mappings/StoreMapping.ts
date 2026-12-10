import { AddressStoreInput, Store, StoreInput, StoreRefInput } from '../../model/GraphQLModel.js';

import StoreEntity from '../entities/StoreEntity.js';

import AddressMapping from './AddressMapping.js';
import CustomerMapping from './CustomerMapping.js';
import InventoryMapping from './InventoryMapping.js';
import StaffMapping from './StaffMapping.js';

export default class StoreMapping {
	public static fromEntity(entity: StoreEntity): Store {
		return {
			storeId: entity.storeId,
			lastUpdate: entity.lastUpdate,
			customer: entity.customer.map(e => CustomerMapping.fromEntity(e)),
			inventory: entity.inventory.map(e => InventoryMapping.fromEntity(e)),
			staff: entity.staff.map(e => StaffMapping.fromEntity(e)),
			managerStaffId: (!entity.managerStaffId) ? undefined : StaffMapping.fromEntity(entity.managerStaffId),
			addressId: AddressMapping.fromEntity(entity.addressId)
		};
	}

	public static toEntity(input: StoreRefInput): StoreEntity {
		const entity: StoreEntity = new StoreEntity();

		entity.storeId = input.storeId;

		return entity;
	}

	public static toEntityFromAddressStoreInput(input: AddressStoreInput): StoreEntity {
		const entity: StoreEntity = new StoreEntity();

		entity.storeId = input.storeId!;
		entity.lastUpdate = input.lastUpdate;
		entity.customer = input.customer.map(e => CustomerMapping.toEntityFromStoreCustomerInput(e));
		entity.inventory = input.inventory.map(e => InventoryMapping.toEntityFromStoreInventoryInput(e));
		entity.staff = input.staff.map(e => StaffMapping.toEntityFromStoreStaffInput(e));
		entity.managerStaffId = (!input.managerStaffId) ? undefined : StaffMapping.toEntity(input.managerStaffId!);

		return entity;
	}

	public static updateEntity(input: StoreInput, entity: StoreEntity): StoreEntity {
		entity.storeId = input.storeId!;
		entity.lastUpdate = input.lastUpdate;
		entity.customer = input.customer.map(e => CustomerMapping.toEntityFromStoreCustomerInput(e));
		entity.inventory = input.inventory.map(e => InventoryMapping.toEntityFromStoreInventoryInput(e));
		entity.staff = input.staff.map(e => StaffMapping.toEntityFromStoreStaffInput(e));
		if (input.managerStaffId != null) {
			entity.managerStaffId = StaffMapping.toEntity(input.managerStaffId);
		}
		else {
			entity.managerStaffId = null!;
		}
		entity.addressId = AddressMapping.toEntity(input.addressId);

		return entity;
	}
}
