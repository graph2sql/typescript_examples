import { Employee, EmployeeInput, EmployeeRefInput } from '../../model/GraphQLModel.js';

import EmployeeEntity from '../entities/EmployeeEntity.js';

import PurchaseOrderMapping from './PurchaseOrderMapping.js';

export default class EmployeeMapping {
	public static fromEntity(entity: EmployeeEntity): Employee {
		return {
			employeeId: entity.employeeId,
			lastName: entity.lastName,
			firstName: entity.firstName,
			photo: entity.photo,
			notes: entity.notes,
			birthDate: entity.birthDate,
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
		entity.photo = input.photo;
		entity.notes = input.notes;
		entity.birthDate = input.birthDate;
		entity.purchaseOrder = input.purchaseOrder.map(e => PurchaseOrderMapping.toEntityFromEmployeePurchaseOrderInput(e));

		return entity;
	}
}
