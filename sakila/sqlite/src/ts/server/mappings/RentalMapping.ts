import { CustomerRentalInput, InventoryRentalInput, Rental, RentalInput, RentalRefInput, StaffRentalInput } from '../../model/GraphQLModel.js';

import RentalEntity from '../entities/RentalEntity.js';

import CustomerMapping from './CustomerMapping.js';
import InventoryMapping from './InventoryMapping.js';
import PaymentMapping from './PaymentMapping.js';
import StaffMapping from './StaffMapping.js';

export default class RentalMapping {
	public static fromEntity(entity: RentalEntity): Rental {
		return {
			rentalId: entity.rentalId,
			rentalDate: entity.rentalDate,
			returnDate: entity.returnDate,
			lastUpdate: entity.lastUpdate,
			payment: (!entity.payment) ? [] : entity.payment.map(e => PaymentMapping.fromEntity(e)),
			customerId: CustomerMapping.fromEntity(entity.customerId),
			inventoryId: InventoryMapping.fromEntity(entity.inventoryId),
			staffId: StaffMapping.fromEntity(entity.staffId)
		};
	}

	public static toEntity(input: RentalRefInput): RentalEntity {
		const entity: RentalEntity = new RentalEntity();

		entity.rentalId = input.rentalId;

		return entity;
	}

	public static toEntityFromCustomerRentalInput(input: CustomerRentalInput): RentalEntity {
		const entity: RentalEntity = new RentalEntity();

		entity.rentalId = input.rentalId!;
		entity.rentalDate = input.rentalDate;
		entity.returnDate = input.returnDate!;
		entity.lastUpdate = input.lastUpdate;
		entity.payment = (!input.payment) ? [] : input.payment.map(e => PaymentMapping.toEntityFromRentalPaymentInput(e));
		entity.inventoryId = InventoryMapping.toEntity(input.inventoryId);
		entity.staffId = StaffMapping.toEntity(input.staffId);

		return entity;
	}

	public static toEntityFromInventoryRentalInput(input: InventoryRentalInput): RentalEntity {
		const entity: RentalEntity = new RentalEntity();

		entity.rentalId = input.rentalId!;
		entity.rentalDate = input.rentalDate;
		entity.returnDate = input.returnDate!;
		entity.lastUpdate = input.lastUpdate;
		entity.payment = (!input.payment) ? [] : input.payment.map(e => PaymentMapping.toEntityFromRentalPaymentInput(e));
		entity.customerId = CustomerMapping.toEntity(input.customerId);
		entity.staffId = StaffMapping.toEntity(input.staffId);

		return entity;
	}

	public static toEntityFromStaffRentalInput(input: StaffRentalInput): RentalEntity {
		const entity: RentalEntity = new RentalEntity();

		entity.rentalId = input.rentalId!;
		entity.rentalDate = input.rentalDate;
		entity.returnDate = input.returnDate!;
		entity.lastUpdate = input.lastUpdate;
		entity.payment = (!input.payment) ? [] : input.payment.map(e => PaymentMapping.toEntityFromRentalPaymentInput(e));
		entity.customerId = CustomerMapping.toEntity(input.customerId);
		entity.inventoryId = InventoryMapping.toEntity(input.inventoryId);

		return entity;
	}

	public static updateEntity(input: RentalInput, entity: RentalEntity): RentalEntity {
		entity.rentalId = input.rentalId!;
		entity.rentalDate = input.rentalDate;
		if (input.returnDate != null) {
			entity.returnDate = input.returnDate!;
		}
		else {
			entity.returnDate = null!;
		}
		entity.lastUpdate = input.lastUpdate;
		if (input.payment != null) {
			entity.payment = input.payment.map(e => PaymentMapping.toEntityFromRentalPaymentInput(e));
		}
		else {
			entity.payment = [];
		}
		entity.customerId = CustomerMapping.toEntity(input.customerId);
		entity.inventoryId = InventoryMapping.toEntity(input.inventoryId);
		entity.staffId = StaffMapping.toEntity(input.staffId);

		return entity;
	}
}
