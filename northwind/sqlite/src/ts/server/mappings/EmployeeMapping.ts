import { Employee, EmployeeInput, EmployeeRefInput } from '../../model/GraphQLModel.js';

import EmployeeEntity from '../entities/EmployeeEntity.js';

import PurchaseOrderMapping from './PurchaseOrderMapping.js';

export default class EmployeeMapping {
	public static fromEntity(entity: EmployeeEntity): Employee {
		return {
			employeeId: entity.employeeId,
			lastName: entity.lastName,
			firstName: entity.firstName,
			birthDate: entity.birthDate,
			photo: entity.photo,
			notes: entity.notes,
			purchaseOrder: entity.purchaseOrder.map(e => PurchaseOrderMapping.fromEntity(e))
		};
	}

	public static toEntity(input: EmployeeRefInput): EmployeeEntity {
		const entity: EmployeeEntity = new EmployeeEntity();

		entity.employeeId = input.employeeId;

		return entity;
	}

	public static updateEntity(input: EmployeeInput, entity: EmployeeEntity): EmployeeEntity {
		entity.employeeId = input.employeeId!;
		entity.lastName = input.lastName;
		entity.firstName = input.firstName;
		entity.birthDate = input.birthDate;
		entity.photo = input.photo;
		entity.notes = input.notes;
		entity.purchaseOrder = input.purchaseOrder.map(e => PurchaseOrderMapping.toEntityFromEmployeePurchaseOrderInput(e));

		return entity;
	}
}
