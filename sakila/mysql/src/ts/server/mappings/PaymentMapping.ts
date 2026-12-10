import { CustomerPaymentInput, Payment, PaymentInput, RentalPaymentInput, StaffPaymentInput } from '../../model/GraphQLModel.js';

import PaymentEntity from '../entities/PaymentEntity.js';

import CustomerMapping from './CustomerMapping.js';
import RentalMapping from './RentalMapping.js';
import StaffMapping from './StaffMapping.js';

export default class PaymentMapping {
	public static fromEntity(entity: PaymentEntity): Payment {
		return {
			paymentId: entity.paymentId,
			amount: entity.amount,
			paymentDate: entity.paymentDate,
			lastUpdate: entity.lastUpdate,
			customerId: CustomerMapping.fromEntity(entity.customerId),
			rentalId: (!entity.rentalId) ? undefined : RentalMapping.fromEntity(entity.rentalId),
			staffId: StaffMapping.fromEntity(entity.staffId)
		};
	}

	public static toEntity(input: PaymentInput): PaymentEntity {
		const entity: PaymentEntity = new PaymentEntity();

		entity.paymentId = input.paymentId!;
		entity.amount = input.amount;
		entity.paymentDate = input.paymentDate;
		entity.lastUpdate = input.lastUpdate!;
		entity.customerId = CustomerMapping.toEntity(input.customerId);
		entity.rentalId = (!input.rentalId) ? undefined : RentalMapping.toEntity(input.rentalId!);
		entity.staffId = StaffMapping.toEntity(input.staffId);

		return entity;
	}

	public static toEntityFromCustomerPaymentInput(input: CustomerPaymentInput): PaymentEntity {
		const entity: PaymentEntity = new PaymentEntity();

		entity.paymentId = input.paymentId!;
		entity.amount = input.amount;
		entity.paymentDate = input.paymentDate;
		entity.lastUpdate = input.lastUpdate!;
		entity.rentalId = (!input.rentalId) ? undefined : RentalMapping.toEntity(input.rentalId!);
		entity.staffId = StaffMapping.toEntity(input.staffId);

		return entity;
	}

	public static toEntityFromRentalPaymentInput(input: RentalPaymentInput): PaymentEntity {
		const entity: PaymentEntity = new PaymentEntity();

		entity.paymentId = input.paymentId!;
		entity.amount = input.amount;
		entity.paymentDate = input.paymentDate;
		entity.lastUpdate = input.lastUpdate!;
		entity.customerId = CustomerMapping.toEntity(input.customerId);
		entity.staffId = StaffMapping.toEntity(input.staffId);

		return entity;
	}

	public static toEntityFromStaffPaymentInput(input: StaffPaymentInput): PaymentEntity {
		const entity: PaymentEntity = new PaymentEntity();

		entity.paymentId = input.paymentId!;
		entity.amount = input.amount;
		entity.paymentDate = input.paymentDate;
		entity.lastUpdate = input.lastUpdate!;
		entity.customerId = CustomerMapping.toEntity(input.customerId);
		entity.rentalId = (!input.rentalId) ? undefined : RentalMapping.toEntity(input.rentalId!);

		return entity;
	}

	public static updateEntity(input: PaymentInput, entity: PaymentEntity): PaymentEntity {
		entity.paymentId = input.paymentId!;
		entity.amount = input.amount;
		entity.paymentDate = input.paymentDate;
		if (input.lastUpdate != null) {
			entity.lastUpdate = input.lastUpdate!;
		}
		else {
			entity.lastUpdate = null!;
		}
		entity.customerId = CustomerMapping.toEntity(input.customerId);
		if (input.rentalId != null) {
			entity.rentalId = RentalMapping.toEntity(input.rentalId);
		}
		else {
			entity.rentalId = null!;
		}
		entity.staffId = StaffMapping.toEntity(input.staffId);

		return entity;
	}
}
