import { DataSource, DeleteResult, EntityManager, Equal, FindManyOptions, FindOneOptions, FindOptionsRelations, MoreThan, MoreThanOrEqual, Raw } from 'typeorm';

import { CustomerRefInput, InventoryRefInput, Rental, RentalInput, SortOrder, StaffRefInput } from '../../model/GraphQLModel.js';

import CustomerEntity from '../entities/CustomerEntity.js';
import InventoryEntity from '../entities/InventoryEntity.js';
import RentalEntity from '../entities/RentalEntity.js';
import StaffEntity from '../entities/StaffEntity.js';

import RentalMapping from '../mappings/RentalMapping.js';

import { IAppContext } from '../AppContext.js';
import IRentalDao from './IRentalDao.js';

export default class RentalDao implements IRentalDao {
	protected appContext: IAppContext;
	protected dataSource: DataSource;
	protected manager: EntityManager;

	public constructor(appContext: IAppContext, dataSource: DataSource, manager: EntityManager) {
		this.appContext = appContext;
		this.dataSource = dataSource;
		this.manager = manager;
	}

	public async createRental(rentalInput: RentalInput): Promise<Rental | null> {
		const repository = this.manager.getRepository(RentalEntity);
		const rentalEntity: RentalEntity = this.createRentalEntity(rentalInput);
		const entity: RentalEntity = await repository.save(rentalEntity);
		const findEntity: RentalEntity | null = await this.findOneRentalEntityByRentalId(entity.rentalId, false);

		if (findEntity == null) {
			return null;
		}

		return this.copyRentalEntity(findEntity);
	}

	public async deleteRentalByCustomerId(customerId: CustomerRefInput): Promise<number> {
		const repository = this.manager.getRepository(RentalEntity);
		const result: DeleteResult = await repository.delete({
			customerId: Equal(customerId.customerId)
		});

		return result.affected ?? 0;
	}

	public async deleteRentalByInventoryId(inventoryId: InventoryRefInput): Promise<number> {
		const repository = this.manager.getRepository(RentalEntity);
		const result: DeleteResult = await repository.delete({
			inventoryId: Equal(inventoryId.inventoryId)
		});

		return result.affected ?? 0;
	}

	public async deleteRentalByRentalDateInventoryIdCustomerId(rentalDate: Date, inventoryId: InventoryRefInput, customerId: CustomerRefInput): Promise<number> {
		const repository = this.manager.getRepository(RentalEntity);
		const result: DeleteResult = await repository.delete({
			rentalDate: Equal(rentalDate),
			inventoryId: Equal(inventoryId.inventoryId),
			customerId: Equal(customerId.customerId)
		});

		return result.affected ?? 0;
	}

	public async deleteRentalByRentalId(rentalId: number): Promise<number> {
		const repository = this.manager.getRepository(RentalEntity);
		const result: DeleteResult = await repository.delete({
			rentalId: Equal(rentalId)
		});

		return result.affected ?? 0;
	}

	public async deleteRentalByStaffId(staffId: StaffRefInput): Promise<number> {
		const repository = this.manager.getRepository(RentalEntity);
		const result: DeleteResult = await repository.delete({
			staffId: Equal(staffId.staffId)
		});

		return result.affected ?? 0;
	}

	public async readRentalByCustomerIdPageAfter(customerId: CustomerRefInput, limit: number): Promise<Rental[]> {

		if (limit > 100) {
			throw new Error("Page Limit exceeded");
		}

		const entities: RentalEntity[] = await this.findManyRentalEntityByCustomerId(customerId, limit, false);

		return entities.map(entity => this.copyRentalEntity(entity));
	}

	public async readRentalByCustomerIdPageFrom(customerId: CustomerRefInput, limit: number): Promise<Rental[]> {

		if (limit > 100) {
			throw new Error("Page Limit exceeded");
		}

		const entities: RentalEntity[] = await this.findManyRentalEntityByCustomerId(customerId, limit, true);

		return entities.map(entity => this.copyRentalEntity(entity));
	}

	public async readRentalByInventoryIdPageAfter(inventoryId: InventoryRefInput, limit: number): Promise<Rental[]> {

		if (limit > 100) {
			throw new Error("Page Limit exceeded");
		}

		const entities: RentalEntity[] = await this.findManyRentalEntityByInventoryId(inventoryId, limit, false);

		return entities.map(entity => this.copyRentalEntity(entity));
	}

	public async readRentalByInventoryIdPageFrom(inventoryId: InventoryRefInput, limit: number): Promise<Rental[]> {

		if (limit > 100) {
			throw new Error("Page Limit exceeded");
		}

		const entities: RentalEntity[] = await this.findManyRentalEntityByInventoryId(inventoryId, limit, true);

		return entities.map(entity => this.copyRentalEntity(entity));
	}

	public async readRentalByPage(start: number, limit: number, order: SortOrder[]): Promise<Rental[]> {
		const repository = this.manager.getRepository(RentalEntity);
		let findOptions: FindManyOptions<RentalEntity> = {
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
					case "customerId":
						findOptions!.order!.customerId = { customerId: direction };
						break;
					case "inventoryId":
						findOptions!.order!.inventoryId = { inventoryId: direction };
						break;
					case "lastUpdate":
						findOptions.order!.lastUpdate = direction;
						break
					case "payment":
						findOptions!.order!.payment = { paymentId: direction };
						break;
					case "rentalDate":
						findOptions.order!.rentalDate = direction;
						break
					case "rentalId":
						findOptions.order!.rentalId = direction;
						break
					case "returnDate":
						findOptions.order!.returnDate = direction;
						break
					case "staffId":
						findOptions!.order!.staffId = { staffId: direction };
						break;
				}
			})
		}

		const [entities] = await repository.findAndCount(findOptions);

		return entities.map(entity => this.copyRentalEntity(entity));
	}

	public async readRentalByRentalDateInventoryIdCustomerId(rentalDate: Date, inventoryId: InventoryRefInput, customerId: CustomerRefInput): Promise<Rental | null> {
		const entity: RentalEntity | null = await this.findOneRentalEntityByRentalDateInventoryIdCustomerId(rentalDate, inventoryId, customerId, false);

		if (entity == null) {
			return null;
		}

		return this.copyRentalEntity(entity);
	}

	public async readRentalByRentalDateInventoryIdCustomerIdPageAfter(rentalDate: Date, inventoryId: InventoryRefInput, customerId: CustomerRefInput, limit: number): Promise<Rental[]> {

		if (limit > 100) {
			throw new Error("Page Limit exceeded");
		}

		const entities: RentalEntity[] = await this.findManyRentalEntityByRentalDateInventoryIdCustomerId(rentalDate, inventoryId, customerId, limit, false);

		return entities.map(entity => this.copyRentalEntity(entity));
	}

	public async readRentalByRentalDateInventoryIdCustomerIdPageFrom(rentalDate: Date, inventoryId: InventoryRefInput, customerId: CustomerRefInput, limit: number): Promise<Rental[]> {

		if (limit > 100) {
			throw new Error("Page Limit exceeded");
		}

		const entities: RentalEntity[] = await this.findManyRentalEntityByRentalDateInventoryIdCustomerId(rentalDate, inventoryId, customerId, limit, true);

		return entities.map(entity => this.copyRentalEntity(entity));
	}

	public async readRentalByRentalId(rentalId: number): Promise<Rental | null> {
		const entity: RentalEntity | null = await this.findOneRentalEntityByRentalId(rentalId, false);

		if (entity == null) {
			return null;
		}

		return this.copyRentalEntity(entity);
	}

	public async readRentalByRentalIdPageAfter(rentalId: number, limit: number): Promise<Rental[]> {

		if (limit > 100) {
			throw new Error("Page Limit exceeded");
		}

		const entities: RentalEntity[] = await this.findManyRentalEntityByRentalId(rentalId, limit, false);

		return entities.map(entity => this.copyRentalEntity(entity));
	}

	public async readRentalByRentalIdPageFrom(rentalId: number, limit: number): Promise<Rental[]> {

		if (limit > 100) {
			throw new Error("Page Limit exceeded");
		}

		const entities: RentalEntity[] = await this.findManyRentalEntityByRentalId(rentalId, limit, true);

		return entities.map(entity => this.copyRentalEntity(entity));
	}

	public async readRentalByStaffIdPageAfter(staffId: StaffRefInput, limit: number): Promise<Rental[]> {

		if (limit > 100) {
			throw new Error("Page Limit exceeded");
		}

		const entities: RentalEntity[] = await this.findManyRentalEntityByStaffId(staffId, limit, false);

		return entities.map(entity => this.copyRentalEntity(entity));
	}

	public async readRentalByStaffIdPageFrom(staffId: StaffRefInput, limit: number): Promise<Rental[]> {

		if (limit > 100) {
			throw new Error("Page Limit exceeded");
		}

		const entities: RentalEntity[] = await this.findManyRentalEntityByStaffId(staffId, limit, true);

		return entities.map(entity => this.copyRentalEntity(entity));
	}

	public async readRentalCount(): Promise<number> {
		const repository = this.manager.getRepository(RentalEntity);

		return await repository.count();
	}

	public async updateRental(rentalInput: RentalInput): Promise<Rental | null> {
		const repository = this.manager.getRepository(RentalEntity);
		const findEntity: RentalEntity | null = await this.findOneRentalEntityByRentalId(rentalInput.rentalId!, true);

		if (findEntity == null) {
			return null;
		}

		const updateRentalEntity: RentalEntity = this.updateRentalEntity(rentalInput, findEntity);
		const entity: RentalEntity = await repository.save(updateRentalEntity);
		const result: RentalEntity | null = await this.findOneRentalEntityByRentalId(entity.rentalId, false);

		if (result == null) {
			return null;
		}

		return this.copyRentalEntity(result);
	}

	protected copyRentalEntity(rentalEntity: RentalEntity): Rental {
		const rental: Rental = RentalMapping.fromEntity(rentalEntity);

		return rental;
	}

	protected createRentalEntity(rentalInput: RentalInput): RentalEntity {
		const rentalEntity: RentalEntity = new RentalEntity();

		return this.updateRentalEntity(rentalInput, rentalEntity);
	}

	protected async findManyRentalEntityByCustomerId(customerId: CustomerRefInput, limit: number, from: boolean): Promise<RentalEntity[]> {
		const repository = this.manager.getRepository(RentalEntity);
		let findOptions: FindManyOptions<RentalEntity> = {
			take: limit,
			order: {
				customerId: { customerId: "ASC" }
			}
		};

		if (from) {
			findOptions.where = {
				customerId: MoreThanOrEqual(customerId.customerId)
			}
		}
		else {
			findOptions.where = {
				customerId: MoreThan(customerId.customerId)
			}
		}

		return await repository.find(findOptions);
	}

	protected async findManyRentalEntityByInventoryId(inventoryId: InventoryRefInput, limit: number, from: boolean): Promise<RentalEntity[]> {
		const repository = this.manager.getRepository(RentalEntity);
		let findOptions: FindManyOptions<RentalEntity> = {
			take: limit,
			order: {
				inventoryId: { inventoryId: "ASC" }
			}
		};

		if (from) {
			findOptions.where = {
				inventoryId: MoreThanOrEqual(inventoryId.inventoryId)
			}
		}
		else {
			findOptions.where = {
				inventoryId: MoreThan(inventoryId.inventoryId)
			}
		}

		return await repository.find(findOptions);
	}

	protected async findManyRentalEntityByRentalDateInventoryIdCustomerId(rentalDate: Date, inventoryId: InventoryRefInput, customerId: CustomerRefInput, limit: number, from: boolean): Promise<RentalEntity[]> {
		const repository = this.manager.getRepository(RentalEntity);
		let findOptions: FindManyOptions<RentalEntity> = {
			take: limit,
			order: {
				rentalDate: "ASC",
				inventoryId: { inventoryId: "ASC" },
				customerId: { customerId: "ASC" }
			}
		};

		if (from) {
			findOptions.where = [
				{
					rentalDate: MoreThan(rentalDate)
				},
				{
					rentalDate: Equal(rentalDate),
					inventoryId: MoreThan(inventoryId.inventoryId)
				},
				{
					rentalDate: Equal(rentalDate),
					inventoryId: Equal(inventoryId.inventoryId),
					customerId: MoreThanOrEqual(customerId.customerId)
				}
			]
		}
		else {
			findOptions.where = [
				{
					rentalDate: MoreThan(rentalDate)
				},
				{
					rentalDate: Equal(rentalDate),
					inventoryId: MoreThan(inventoryId.inventoryId)
				},
				{
					rentalDate: Equal(rentalDate),
					inventoryId: Equal(inventoryId.inventoryId),
					customerId: MoreThan(customerId.customerId)
				}
			]
		}

		return await repository.find(findOptions);
	}

	protected async findManyRentalEntityByRentalId(rentalId: number, limit: number, from: boolean): Promise<RentalEntity[]> {
		const repository = this.manager.getRepository(RentalEntity);
		let findOptions: FindManyOptions<RentalEntity> = {
			take: limit,
			order: {
				rentalId: "ASC"
			}
		};

		if (from) {
			findOptions.where = {
				rentalId: MoreThanOrEqual(rentalId)
			}
		}
		else {
			findOptions.where = {
				rentalId: MoreThan(rentalId)
			}
		}

		return await repository.find(findOptions);
	}

	protected async findManyRentalEntityByStaffId(staffId: StaffRefInput, limit: number, from: boolean): Promise<RentalEntity[]> {
		const repository = this.manager.getRepository(RentalEntity);
		let findOptions: FindManyOptions<RentalEntity> = {
			take: limit,
			order: {
				staffId: { staffId: "ASC" }
			}
		};

		if (from) {
			findOptions.where = {
				staffId: MoreThanOrEqual(staffId.staffId)
			}
		}
		else {
			findOptions.where = {
				staffId: MoreThan(staffId.staffId)
			}
		}

		return await repository.find(findOptions);
	}

	protected async findOneRentalEntityByRentalDateInventoryIdCustomerId(rentalDate: Date, inventoryId: InventoryRefInput, customerId: CustomerRefInput, includeCascade: boolean): Promise<RentalEntity | null> {
		const repository = this.manager.getRepository(RentalEntity);
		let findOptions: FindOneOptions<RentalEntity> = {
			order: {
				rentalDate: "ASC",
				inventoryId: { inventoryId: "ASC" },
				customerId: { customerId: "ASC" }
			}
		};

		findOptions.where = {
			rentalDate: Equal(rentalDate),
			inventoryId: Equal(inventoryId.inventoryId),
			customerId: Equal(customerId.customerId)
		}

		return await repository.findOne(findOptions);
	}

	protected async findOneRentalEntityByRentalId(rentalId: number, includeCascade: boolean): Promise<RentalEntity | null> {
		const repository = this.manager.getRepository(RentalEntity);
		let findOptions: FindOneOptions<RentalEntity> = {
			order: {
				rentalId: "ASC"
			}
		};

		findOptions.where = {
			rentalId: Equal(rentalId)
		}

		return await repository.findOne(findOptions);
	}

	protected getRentalRelations(): FindOptionsRelations<RentalEntity> {
		return {
		}
	}

	protected updateRentalEntity(rentalInput: RentalInput, rentalEntity: RentalEntity): RentalEntity {
		return RentalMapping.updateEntity(rentalInput, rentalEntity);
	}

}
