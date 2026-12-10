import { DataSource, DeleteResult, EntityManager, Equal, FindManyOptions, FindOneOptions, FindOptionsRelations, MoreThan, MoreThanOrEqual, Raw } from 'typeorm';

import { Employee, EmployeeInput, SortOrder } from '../../model/GraphQLModel.js';

import EmployeeEntity from '../entities/EmployeeEntity.js';

import EmployeeMapping from '../mappings/EmployeeMapping.js';

import { IAppContext } from '../AppContext.js';
import IEmployeeDao from './IEmployeeDao.js';

export default class EmployeeDao implements IEmployeeDao {
	protected appContext: IAppContext;
	protected dataSource: DataSource;
	protected manager: EntityManager;

	public constructor(appContext: IAppContext, dataSource: DataSource, manager: EntityManager) {
		this.appContext = appContext;
		this.dataSource = dataSource;
		this.manager = manager;
	}

	public async createEmployee(employeeInput: EmployeeInput): Promise<Employee | null> {
		const repository = this.manager.getRepository(EmployeeEntity);
		const employeeEntity: EmployeeEntity = this.createEmployeeEntity(employeeInput);
		const entity: EmployeeEntity = await repository.save(employeeEntity);
		const findEntity: EmployeeEntity | null = await this.findOneEmployeeEntityByEmployeeId(entity.employeeId, false);

		if (findEntity == null) {
			return null;
		}

		return this.copyEmployeeEntity(findEntity);
	}

	public async deleteEmployeeByEmployeeId(employeeId: number): Promise<number> {
		const repository = this.manager.getRepository(EmployeeEntity);
		const result: DeleteResult = await repository.delete({
			employeeId: Equal(employeeId)
		});

		return result.affected ?? 0;
	}

	public async readEmployeeByEmployeeId(employeeId: number): Promise<Employee | null> {
		const entity: EmployeeEntity | null = await this.findOneEmployeeEntityByEmployeeId(employeeId, false);

		if (entity == null) {
			return null;
		}

		return this.copyEmployeeEntity(entity);
	}

	public async readEmployeeByEmployeeIdPageAfter(employeeId: number, limit: number): Promise<Employee[]> {

		if (limit > 100) {
			throw new Error("Page Limit exceeded");
		}

		const entities: EmployeeEntity[] = await this.findManyEmployeeEntityByEmployeeId(employeeId, limit, false);

		return entities.map(entity => this.copyEmployeeEntity(entity));
	}

	public async readEmployeeByEmployeeIdPageFrom(employeeId: number, limit: number): Promise<Employee[]> {

		if (limit > 100) {
			throw new Error("Page Limit exceeded");
		}

		const entities: EmployeeEntity[] = await this.findManyEmployeeEntityByEmployeeId(employeeId, limit, true);

		return entities.map(entity => this.copyEmployeeEntity(entity));
	}

	public async readEmployeeByPage(start: number, limit: number, order: SortOrder[]): Promise<Employee[]> {
		const repository = this.manager.getRepository(EmployeeEntity);
		let findOptions: FindManyOptions<EmployeeEntity> = {
			skip: start,
			take: limit
		};

		if (limit > 100) {
			throw new Error("Page Limit exceeded");
		}

		if (order.length > 0) {
			findOptions.order = {};
			order.forEach((sortOrder: SortOrder) => {
				const key = sortOrder.columnName;
				const direction = sortOrder.ascending ? "ASC" : "DESC";

				switch (key) {
					default:
						throw new Error("Invalid sort key: " + key);
					case "birthDate":
						findOptions.order!.birthDate = direction;
						break
					case "employeeId":
						findOptions.order!.employeeId = direction;
						break
					case "firstName":
						findOptions.order!.firstName = direction;
						break
					case "lastName":
						findOptions.order!.lastName = direction;
						break
					case "notes":
						findOptions.order!.notes = direction;
						break
					case "photo":
						findOptions.order!.photo = direction;
						break
					case "purchaseOrder":
						findOptions!.order!.purchaseOrder = { orderId: direction };
						break;
				}
			})
		}

		const [entities] = await repository.findAndCount(findOptions);

		return entities.map(entity => this.copyEmployeeEntity(entity));
	}

	public async readEmployeeCount(): Promise<number> {
		const repository = this.manager.getRepository(EmployeeEntity);

		return await repository.count();
	}

	public async updateEmployee(employeeInput: EmployeeInput): Promise<Employee | null> {
		const repository = this.manager.getRepository(EmployeeEntity);
		const findEntity: EmployeeEntity | null = await this.findOneEmployeeEntityByEmployeeId(employeeInput.employeeId!, true);

		if (findEntity == null) {
			return null;
		}

		const updateEmployeeEntity: EmployeeEntity = this.updateEmployeeEntity(employeeInput, findEntity);
		const entity: EmployeeEntity = await repository.save(updateEmployeeEntity);
		const result: EmployeeEntity | null = await this.findOneEmployeeEntityByEmployeeId(entity.employeeId, false);

		if (result == null) {
			return null;
		}

		return this.copyEmployeeEntity(result);
	}

	protected copyEmployeeEntity(employeeEntity: EmployeeEntity): Employee {
		const employee: Employee = EmployeeMapping.fromEntity(employeeEntity);

		return employee;
	}

	protected createEmployeeEntity(employeeInput: EmployeeInput): EmployeeEntity {
		const employeeEntity: EmployeeEntity = new EmployeeEntity();

		return this.updateEmployeeEntity(employeeInput, employeeEntity);
	}

	protected async findManyEmployeeEntityByEmployeeId(employeeId: number, limit: number, from: boolean): Promise<EmployeeEntity[]> {
		const repository = this.manager.getRepository(EmployeeEntity);
		let findOptions: FindManyOptions<EmployeeEntity> = {
			take: limit,
			order: {
				employeeId: "ASC"
			}
		};

		if (from) {
			findOptions.where = {
				employeeId: MoreThanOrEqual(employeeId)
			}
		}
		else {
			findOptions.where = {
				employeeId: MoreThan(employeeId)
			}
		}

		return await repository.find(findOptions);
	}

	protected async findOneEmployeeEntityByEmployeeId(employeeId: number, includeCascade: boolean): Promise<EmployeeEntity | null> {
		const repository = this.manager.getRepository(EmployeeEntity);
		let findOptions: FindOneOptions<EmployeeEntity> = {
			order: {
				employeeId: "ASC"
			}
		};

		findOptions.where = {
			employeeId: Equal(employeeId)
		}

		return await repository.findOne(findOptions);
	}

	protected getEmployeeRelations(): FindOptionsRelations<EmployeeEntity> {
		return {
		}
	}

	protected updateEmployeeEntity(employeeInput: EmployeeInput, employeeEntity: EmployeeEntity): EmployeeEntity {
		return EmployeeMapping.updateEntity(employeeInput, employeeEntity);
	}

}
