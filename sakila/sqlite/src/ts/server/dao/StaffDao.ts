import { DataSource, DeleteResult, EntityManager, Equal, FindManyOptions, FindOneOptions, FindOptionsRelations, MoreThan, MoreThanOrEqual, Raw } from 'typeorm';

import { AddressRefInput, SortOrder, Staff, StaffInput, StoreRefInput } from '../../model/GraphQLModel.js';

import AddressEntity from '../entities/AddressEntity.js';
import StaffEntity from '../entities/StaffEntity.js';
import StoreEntity from '../entities/StoreEntity.js';

import StaffMapping from '../mappings/StaffMapping.js';

import { IAppContext } from '../AppContext.js';
import IStaffDao from './IStaffDao.js';

export default class StaffDao implements IStaffDao {
	protected appContext: IAppContext;
	protected dataSource: DataSource;
	protected manager: EntityManager;

	public constructor(appContext: IAppContext, dataSource: DataSource, manager: EntityManager) {
		this.appContext = appContext;
		this.dataSource = dataSource;
		this.manager = manager;
	}

	public async createStaff(staffInput: StaffInput): Promise<Staff | null> {
		const repository = this.manager.getRepository(StaffEntity);
		const staffEntity: StaffEntity = this.createStaffEntity(staffInput);
		const entity: StaffEntity = await repository.save(staffEntity);
		const findEntity: StaffEntity | null = await this.findOneStaffEntityByStaffId(entity.staffId, false);

		if (findEntity == null) {
			return null;
		}

		return this.copyStaffEntity(findEntity);
	}

	public async deleteStaffByAddressId(addressId: AddressRefInput): Promise<number> {
		const repository = this.manager.getRepository(StaffEntity);
		const result: DeleteResult = await repository.delete({
			addressId: Equal(addressId.addressId)
		});

		return result.affected ?? 0;
	}

	public async deleteStaffByStaffId(staffId: number): Promise<number> {
		const repository = this.manager.getRepository(StaffEntity);
		const result: DeleteResult = await repository.delete({
			staffId: Equal(staffId)
		});

		return result.affected ?? 0;
	}

	public async deleteStaffByStoreId(storeId: StoreRefInput): Promise<number> {
		const repository = this.manager.getRepository(StaffEntity);
		const result: DeleteResult = await repository.delete({
			storeId: Equal(storeId.storeId)
		});

		return result.affected ?? 0;
	}

	public async readStaffByAddressIdPageAfter(addressId: AddressRefInput, limit: number): Promise<Staff[]> {

		if (limit > 100) {
			throw new Error("Page Limit exceeded");
		}

		const entities: StaffEntity[] = await this.findManyStaffEntityByAddressId(addressId, limit, false);

		return entities.map(entity => this.copyStaffEntity(entity));
	}

	public async readStaffByAddressIdPageFrom(addressId: AddressRefInput, limit: number): Promise<Staff[]> {

		if (limit > 100) {
			throw new Error("Page Limit exceeded");
		}

		const entities: StaffEntity[] = await this.findManyStaffEntityByAddressId(addressId, limit, true);

		return entities.map(entity => this.copyStaffEntity(entity));
	}

	public async readStaffByPage(start: number, limit: number, order: SortOrder[]): Promise<Staff[]> {
		const repository = this.manager.getRepository(StaffEntity);
		let findOptions: FindManyOptions<StaffEntity> = {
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
					case "active":
						findOptions.order!.active = direction;
						break
					case "addressId":
						findOptions!.order!.addressId = { addressId: direction };
						break;
					case "email":
						findOptions.order!.email = direction;
						break
					case "firstName":
						findOptions.order!.firstName = direction;
						break
					case "lastName":
						findOptions.order!.lastName = direction;
						break
					case "lastUpdate":
						findOptions.order!.lastUpdate = direction;
						break
					case "managerStore":
						findOptions!.order!.managerStore = { storeId: direction };
						break;
					case "password":
						findOptions.order!.password = direction;
						break
					case "payment":
						findOptions!.order!.payment = { paymentId: direction };
						break;
					case "picture":
						findOptions.order!.picture = direction;
						break
					case "rental":
						findOptions!.order!.rental = { rentalId: direction };
						break;
					case "staffId":
						findOptions.order!.staffId = direction;
						break
					case "storeId":
						findOptions!.order!.storeId = { storeId: direction };
						break;
					case "username":
						findOptions.order!.username = direction;
						break
				}
			})
		}

		const [entities] = await repository.findAndCount(findOptions);

		return entities.map(entity => this.copyStaffEntity(entity));
	}

	public async readStaffByStaffId(staffId: number): Promise<Staff | null> {
		const entity: StaffEntity | null = await this.findOneStaffEntityByStaffId(staffId, false);

		if (entity == null) {
			return null;
		}

		return this.copyStaffEntity(entity);
	}

	public async readStaffByStaffIdPageAfter(staffId: number, limit: number): Promise<Staff[]> {

		if (limit > 100) {
			throw new Error("Page Limit exceeded");
		}

		const entities: StaffEntity[] = await this.findManyStaffEntityByStaffId(staffId, limit, false);

		return entities.map(entity => this.copyStaffEntity(entity));
	}

	public async readStaffByStaffIdPageFrom(staffId: number, limit: number): Promise<Staff[]> {

		if (limit > 100) {
			throw new Error("Page Limit exceeded");
		}

		const entities: StaffEntity[] = await this.findManyStaffEntityByStaffId(staffId, limit, true);

		return entities.map(entity => this.copyStaffEntity(entity));
	}

	public async readStaffByStoreIdPageAfter(storeId: StoreRefInput, limit: number): Promise<Staff[]> {

		if (limit > 100) {
			throw new Error("Page Limit exceeded");
		}

		const entities: StaffEntity[] = await this.findManyStaffEntityByStoreId(storeId, limit, false);

		return entities.map(entity => this.copyStaffEntity(entity));
	}

	public async readStaffByStoreIdPageFrom(storeId: StoreRefInput, limit: number): Promise<Staff[]> {

		if (limit > 100) {
			throw new Error("Page Limit exceeded");
		}

		const entities: StaffEntity[] = await this.findManyStaffEntityByStoreId(storeId, limit, true);

		return entities.map(entity => this.copyStaffEntity(entity));
	}

	public async readStaffCount(): Promise<number> {
		const repository = this.manager.getRepository(StaffEntity);

		return await repository.count();
	}

	public async updateStaff(staffInput: StaffInput): Promise<Staff | null> {
		const repository = this.manager.getRepository(StaffEntity);
		const findEntity: StaffEntity | null = await this.findOneStaffEntityByStaffId(staffInput.staffId!, true);

		if (findEntity == null) {
			return null;
		}

		const updateStaffEntity: StaffEntity = this.updateStaffEntity(staffInput, findEntity);
		const entity: StaffEntity = await repository.save(updateStaffEntity);
		const result: StaffEntity | null = await this.findOneStaffEntityByStaffId(entity.staffId, false);

		if (result == null) {
			return null;
		}

		return this.copyStaffEntity(result);
	}

	protected copyStaffEntity(staffEntity: StaffEntity): Staff {
		const staff: Staff = StaffMapping.fromEntity(staffEntity);

		return staff;
	}

	protected createStaffEntity(staffInput: StaffInput): StaffEntity {
		const staffEntity: StaffEntity = new StaffEntity();

		return this.updateStaffEntity(staffInput, staffEntity);
	}

	protected async findManyStaffEntityByAddressId(addressId: AddressRefInput, limit: number, from: boolean): Promise<StaffEntity[]> {
		const repository = this.manager.getRepository(StaffEntity);
		let findOptions: FindManyOptions<StaffEntity> = {
			take: limit,
			order: {
				addressId: { addressId: "ASC" }
			}
		};

		if (from) {
			findOptions.where = {
				addressId: MoreThanOrEqual(addressId.addressId)
			}
		}
		else {
			findOptions.where = {
				addressId: MoreThan(addressId.addressId)
			}
		}

		return await repository.find(findOptions);
	}

	protected async findManyStaffEntityByStaffId(staffId: number, limit: number, from: boolean): Promise<StaffEntity[]> {
		const repository = this.manager.getRepository(StaffEntity);
		let findOptions: FindManyOptions<StaffEntity> = {
			take: limit,
			order: {
				staffId: "ASC"
			}
		};

		if (from) {
			findOptions.where = {
				staffId: MoreThanOrEqual(staffId)
			}
		}
		else {
			findOptions.where = {
				staffId: MoreThan(staffId)
			}
		}

		return await repository.find(findOptions);
	}

	protected async findManyStaffEntityByStoreId(storeId: StoreRefInput, limit: number, from: boolean): Promise<StaffEntity[]> {
		const repository = this.manager.getRepository(StaffEntity);
		let findOptions: FindManyOptions<StaffEntity> = {
			take: limit,
			order: {
				storeId: { storeId: "ASC" }
			}
		};

		if (from) {
			findOptions.where = {
				storeId: MoreThanOrEqual(storeId.storeId)
			}
		}
		else {
			findOptions.where = {
				storeId: MoreThan(storeId.storeId)
			}
		}

		return await repository.find(findOptions);
	}

	protected async findOneStaffEntityByStaffId(staffId: number, includeCascade: boolean): Promise<StaffEntity | null> {
		const repository = this.manager.getRepository(StaffEntity);
		let findOptions: FindOneOptions<StaffEntity> = {
			order: {
				staffId: "ASC"
			}
		};

		findOptions.where = {
			staffId: Equal(staffId)
		}

		return await repository.findOne(findOptions);
	}

	protected getStaffRelations(): FindOptionsRelations<StaffEntity> {
		return {
		}
	}

	protected updateStaffEntity(staffInput: StaffInput, staffEntity: StaffEntity): StaffEntity {
		return StaffMapping.updateEntity(staffInput, staffEntity);
	}

}
