import { DataSource, DeleteResult, EntityManager, Equal, FindManyOptions, FindOneOptions, FindOptionsRelations, MoreThan, MoreThanOrEqual, Raw } from 'typeorm';

import { AddressRefInput, SortOrder, StaffRefInput, Store, StoreInput } from '../../model/GraphQLModel.js';

import AddressEntity from '../entities/AddressEntity.js';
import StaffEntity from '../entities/StaffEntity.js';
import StoreEntity from '../entities/StoreEntity.js';

import StoreMapping from '../mappings/StoreMapping.js';

import { IAppContext } from '../AppContext.js';
import IStoreDao from './IStoreDao.js';

export default class StoreDao implements IStoreDao {
	protected appContext: IAppContext;
	protected dataSource: DataSource;
	protected manager: EntityManager;

	public constructor(appContext: IAppContext, dataSource: DataSource, manager: EntityManager) {
		this.appContext = appContext;
		this.dataSource = dataSource;
		this.manager = manager;
	}

	public async createStore(storeInput: StoreInput): Promise<Store | null> {
		const repository = this.manager.getRepository(StoreEntity);
		const storeEntity: StoreEntity = this.createStoreEntity(storeInput);
		const entity: StoreEntity = await repository.save(storeEntity);
		const findEntity: StoreEntity | null = await this.findOneStoreEntityByStoreId(entity.storeId, false);

		if (findEntity == null) {
			return null;
		}

		return this.copyStoreEntity(findEntity);
	}

	public async deleteStoreByAddressId(addressId: AddressRefInput): Promise<number> {
		const repository = this.manager.getRepository(StoreEntity);
		const result: DeleteResult = await repository.delete({
			addressId: Equal(addressId.addressId)
		});

		return result.affected ?? 0;
	}

	public async deleteStoreByManagerStaffId(managerStaffId: StaffRefInput): Promise<number> {
		const repository = this.manager.getRepository(StoreEntity);
		const result: DeleteResult = await repository.delete({
			managerStaffId: {
				staffId: Equal(managerStaffId.staffId)
			}
		});

		return result.affected ?? 0;
	}

	public async deleteStoreByStoreId(storeId: number): Promise<number> {
		const repository = this.manager.getRepository(StoreEntity);
		const result: DeleteResult = await repository.delete({
			storeId: Equal(storeId)
		});

		return result.affected ?? 0;
	}

	public async readStoreByAddressIdPageAfter(addressId: AddressRefInput, limit: number): Promise<Store[]> {

		if (limit > 100) {
			throw new Error("Page Limit exceeded");
		}

		const entities: StoreEntity[] = await this.findManyStoreEntityByAddressId(addressId, limit, false);

		return entities.map(entity => this.copyStoreEntity(entity));
	}

	public async readStoreByAddressIdPageFrom(addressId: AddressRefInput, limit: number): Promise<Store[]> {

		if (limit > 100) {
			throw new Error("Page Limit exceeded");
		}

		const entities: StoreEntity[] = await this.findManyStoreEntityByAddressId(addressId, limit, true);

		return entities.map(entity => this.copyStoreEntity(entity));
	}

	public async readStoreByManagerStaffId(managerStaffId: StaffRefInput): Promise<Store | null> {
		const entity: StoreEntity | null = await this.findOneStoreEntityByManagerStaffId(managerStaffId, false);

		if (entity == null) {
			return null;
		}

		return this.copyStoreEntity(entity);
	}

	public async readStoreByManagerStaffIdPageAfter(managerStaffId: StaffRefInput, limit: number): Promise<Store[]> {

		if (limit > 100) {
			throw new Error("Page Limit exceeded");
		}

		const entities: StoreEntity[] = await this.findManyStoreEntityByManagerStaffId(managerStaffId, limit, false);

		return entities.map(entity => this.copyStoreEntity(entity));
	}

	public async readStoreByManagerStaffIdPageFrom(managerStaffId: StaffRefInput, limit: number): Promise<Store[]> {

		if (limit > 100) {
			throw new Error("Page Limit exceeded");
		}

		const entities: StoreEntity[] = await this.findManyStoreEntityByManagerStaffId(managerStaffId, limit, true);

		return entities.map(entity => this.copyStoreEntity(entity));
	}

	public async readStoreByPage(start: number, limit: number, order: SortOrder[]): Promise<Store[]> {
		const repository = this.manager.getRepository(StoreEntity);
		let findOptions: FindManyOptions<StoreEntity> = {
			skip: start,
			take: limit
		};

		if (limit > 100) {
			throw new Error("Page Limit exceeded");
		}

		findOptions.relations = this.getStoreRelations();

		if (order.length > 0) {
			findOptions.order = {};
			order.forEach((sortOrder: SortOrder) => {
				const key = sortOrder.columnName;
				const direction = sortOrder.ascending ? "ASC" : "DESC";

				switch (key) {
					default:
						throw new Error("Invalid sort key: " + key);
					case "addressId":
						findOptions!.order!.addressId = { addressId: direction };
						break;
					case "customer":
						findOptions!.order!.customer = { customerId: direction };
						break;
					case "inventory":
						findOptions!.order!.inventory = { inventoryId: direction };
						break;
					case "lastUpdate":
						findOptions.order!.lastUpdate = direction;
						break
					case "managerStaffId":
						findOptions!.order!.managerStaffId = { staffId: direction };
						break;
					case "staff":
						findOptions!.order!.staff = { staffId: direction };
						break;
					case "storeId":
						findOptions.order!.storeId = direction;
						break
				}
			})
		}

		const [entities] = await repository.findAndCount(findOptions);

		return entities.map(entity => this.copyStoreEntity(entity));
	}

	public async readStoreByStoreId(storeId: number): Promise<Store | null> {
		const entity: StoreEntity | null = await this.findOneStoreEntityByStoreId(storeId, false);

		if (entity == null) {
			return null;
		}

		return this.copyStoreEntity(entity);
	}

	public async readStoreByStoreIdPageAfter(storeId: number, limit: number): Promise<Store[]> {

		if (limit > 100) {
			throw new Error("Page Limit exceeded");
		}

		const entities: StoreEntity[] = await this.findManyStoreEntityByStoreId(storeId, limit, false);

		return entities.map(entity => this.copyStoreEntity(entity));
	}

	public async readStoreByStoreIdPageFrom(storeId: number, limit: number): Promise<Store[]> {

		if (limit > 100) {
			throw new Error("Page Limit exceeded");
		}

		const entities: StoreEntity[] = await this.findManyStoreEntityByStoreId(storeId, limit, true);

		return entities.map(entity => this.copyStoreEntity(entity));
	}

	public async readStoreCount(): Promise<number> {
		const repository = this.manager.getRepository(StoreEntity);

		return await repository.count();
	}

	public async updateStore(storeInput: StoreInput): Promise<Store | null> {
		const repository = this.manager.getRepository(StoreEntity);
		const findEntity: StoreEntity | null = await this.findOneStoreEntityByStoreId(storeInput.storeId!, true);

		if (findEntity == null) {
			return null;
		}

		const updateStoreEntity: StoreEntity = this.updateStoreEntity(storeInput, findEntity);
		const entity: StoreEntity = await repository.save(updateStoreEntity);
		const result: StoreEntity | null = await this.findOneStoreEntityByStoreId(entity.storeId, false);

		if (result == null) {
			return null;
		}

		return this.copyStoreEntity(result);
	}

	protected copyStoreEntity(storeEntity: StoreEntity): Store {
		const store: Store = StoreMapping.fromEntity(storeEntity);

		return store;
	}

	protected createStoreEntity(storeInput: StoreInput): StoreEntity {
		const storeEntity: StoreEntity = new StoreEntity();

		return this.updateStoreEntity(storeInput, storeEntity);
	}

	protected async findManyStoreEntityByAddressId(addressId: AddressRefInput, limit: number, from: boolean): Promise<StoreEntity[]> {
		const repository = this.manager.getRepository(StoreEntity);
		let findOptions: FindManyOptions<StoreEntity> = {
			take: limit,
			order: {
				addressId: { addressId: "ASC" }
			}
		};

		findOptions.relations = this.getStoreRelations();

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

	protected async findManyStoreEntityByManagerStaffId(managerStaffId: StaffRefInput, limit: number, from: boolean): Promise<StoreEntity[]> {
		const repository = this.manager.getRepository(StoreEntity);
		let findOptions: FindManyOptions<StoreEntity> = {
			take: limit,
			order: {
				managerStaffId: { staffId: "ASC" }
			}
		};

		findOptions.relations = this.getStoreRelations();

		if (from) {
			findOptions.where = {
				managerStaffId: {
					staffId: MoreThanOrEqual(managerStaffId.staffId)
				}
			}
		}
		else {
			findOptions.where = {
				managerStaffId: {
					staffId: MoreThan(managerStaffId.staffId)
				}
			}
		}

		return await repository.find(findOptions);
	}

	protected async findManyStoreEntityByStoreId(storeId: number, limit: number, from: boolean): Promise<StoreEntity[]> {
		const repository = this.manager.getRepository(StoreEntity);
		let findOptions: FindManyOptions<StoreEntity> = {
			take: limit,
			order: {
				storeId: "ASC"
			}
		};

		findOptions.relations = this.getStoreRelations();

		if (from) {
			findOptions.where = {
				storeId: MoreThanOrEqual(storeId)
			}
		}
		else {
			findOptions.where = {
				storeId: MoreThan(storeId)
			}
		}

		return await repository.find(findOptions);
	}

	protected async findOneStoreEntityByManagerStaffId(managerStaffId: StaffRefInput, includeCascade: boolean): Promise<StoreEntity | null> {
		const repository = this.manager.getRepository(StoreEntity);
		let findOptions: FindOneOptions<StoreEntity> = {
			order: {
				managerStaffId: { staffId: "ASC" }
			}
		};

		findOptions.relations = (includeCascade) ? this.getStoreCascadeRelations() : this.getStoreRelations();

		findOptions.where = {
			managerStaffId: {
				staffId: Equal(managerStaffId.staffId)
			}
		}

		return await repository.findOne(findOptions);
	}

	protected async findOneStoreEntityByStoreId(storeId: number, includeCascade: boolean): Promise<StoreEntity | null> {
		const repository = this.manager.getRepository(StoreEntity);
		let findOptions: FindOneOptions<StoreEntity> = {
			order: {
				storeId: "ASC"
			}
		};

		findOptions.relations = (includeCascade) ? this.getStoreCascadeRelations() : this.getStoreRelations();

		findOptions.where = {
			storeId: Equal(storeId)
		}

		return await repository.findOne(findOptions);
	}

	protected getStoreCascadeRelations(): FindOptionsRelations<StoreEntity> {
		return {
			managerStaffId: true
		}
	}

	protected getStoreRelations(): FindOptionsRelations<StoreEntity> {
		return {
			managerStaffId: true
		}
	}

	protected updateStoreEntity(storeInput: StoreInput, storeEntity: StoreEntity): StoreEntity {
		return StoreMapping.updateEntity(storeInput, storeEntity);
	}

}
