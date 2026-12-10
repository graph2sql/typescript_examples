import { DataSource, DeleteResult, EntityManager, Equal, FindManyOptions, FindOneOptions, FindOptionsRelations, MoreThan, MoreThanOrEqual, Raw } from 'typeorm';

import { FilmRefInput, Inventory, InventoryInput, SortOrder, StoreRefInput } from '../../model/GraphQLModel.js';

import FilmEntity from '../entities/FilmEntity.js';
import InventoryEntity from '../entities/InventoryEntity.js';
import StoreEntity from '../entities/StoreEntity.js';

import InventoryMapping from '../mappings/InventoryMapping.js';

import { IAppContext } from '../AppContext.js';
import IInventoryDao from './IInventoryDao.js';

export default class InventoryDao implements IInventoryDao {
	protected appContext: IAppContext;
	protected dataSource: DataSource;
	protected manager: EntityManager;

	public constructor(appContext: IAppContext, dataSource: DataSource, manager: EntityManager) {
		this.appContext = appContext;
		this.dataSource = dataSource;
		this.manager = manager;
	}

	public async createInventory(inventoryInput: InventoryInput): Promise<Inventory | null> {
		const repository = this.manager.getRepository(InventoryEntity);
		const inventoryEntity: InventoryEntity = this.createInventoryEntity(inventoryInput);
		const entity: InventoryEntity = await repository.save(inventoryEntity);
		const findEntity: InventoryEntity | null = await this.findOneInventoryEntityByInventoryId(entity.inventoryId, false);

		if (findEntity == null) {
			return null;
		}

		return this.copyInventoryEntity(findEntity);
	}

	public async deleteInventoryByFilmId(filmId: FilmRefInput): Promise<number> {
		const repository = this.manager.getRepository(InventoryEntity);
		const result: DeleteResult = await repository.delete({
			filmId: Equal(filmId.filmId)
		});

		return result.affected ?? 0;
	}

	public async deleteInventoryByInventoryId(inventoryId: number): Promise<number> {
		const repository = this.manager.getRepository(InventoryEntity);
		const result: DeleteResult = await repository.delete({
			inventoryId: Equal(inventoryId)
		});

		return result.affected ?? 0;
	}

	public async deleteInventoryByStoreId(storeId: StoreRefInput): Promise<number> {
		const repository = this.manager.getRepository(InventoryEntity);
		const result: DeleteResult = await repository.delete({
			storeId: Equal(storeId.storeId)
		});

		return result.affected ?? 0;
	}

	public async deleteInventoryByStoreIdFilmId(storeId: StoreRefInput, filmId: FilmRefInput): Promise<number> {
		const repository = this.manager.getRepository(InventoryEntity);
		const result: DeleteResult = await repository.delete({
			storeId: Equal(storeId.storeId),
			filmId: Equal(filmId.filmId)
		});

		return result.affected ?? 0;
	}

	public async readInventoryByFilmIdPageAfter(filmId: FilmRefInput, limit: number): Promise<Inventory[]> {

		if (limit > 100) {
			throw new Error("Page Limit exceeded");
		}

		const entities: InventoryEntity[] = await this.findManyInventoryEntityByFilmId(filmId, limit, false);

		return entities.map(entity => this.copyInventoryEntity(entity));
	}

	public async readInventoryByFilmIdPageFrom(filmId: FilmRefInput, limit: number): Promise<Inventory[]> {

		if (limit > 100) {
			throw new Error("Page Limit exceeded");
		}

		const entities: InventoryEntity[] = await this.findManyInventoryEntityByFilmId(filmId, limit, true);

		return entities.map(entity => this.copyInventoryEntity(entity));
	}

	public async readInventoryByInventoryId(inventoryId: number): Promise<Inventory | null> {
		const entity: InventoryEntity | null = await this.findOneInventoryEntityByInventoryId(inventoryId, false);

		if (entity == null) {
			return null;
		}

		return this.copyInventoryEntity(entity);
	}

	public async readInventoryByInventoryIdPageAfter(inventoryId: number, limit: number): Promise<Inventory[]> {

		if (limit > 100) {
			throw new Error("Page Limit exceeded");
		}

		const entities: InventoryEntity[] = await this.findManyInventoryEntityByInventoryId(inventoryId, limit, false);

		return entities.map(entity => this.copyInventoryEntity(entity));
	}

	public async readInventoryByInventoryIdPageFrom(inventoryId: number, limit: number): Promise<Inventory[]> {

		if (limit > 100) {
			throw new Error("Page Limit exceeded");
		}

		const entities: InventoryEntity[] = await this.findManyInventoryEntityByInventoryId(inventoryId, limit, true);

		return entities.map(entity => this.copyInventoryEntity(entity));
	}

	public async readInventoryByPage(start: number, limit: number, order: SortOrder[]): Promise<Inventory[]> {
		const repository = this.manager.getRepository(InventoryEntity);
		let findOptions: FindManyOptions<InventoryEntity> = {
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
					case "filmId":
						findOptions!.order!.filmId = { filmId: direction };
						break;
					case "inventoryId":
						findOptions.order!.inventoryId = direction;
						break
					case "lastUpdate":
						findOptions.order!.lastUpdate = direction;
						break
					case "rental":
						findOptions!.order!.rental = { rentalId: direction };
						break;
					case "storeId":
						findOptions!.order!.storeId = { storeId: direction };
						break;
				}
			})
		}

		const [entities] = await repository.findAndCount(findOptions);

		return entities.map(entity => this.copyInventoryEntity(entity));
	}

	public async readInventoryByStoreIdFilmIdPageAfter(storeId: StoreRefInput, filmId: FilmRefInput, limit: number): Promise<Inventory[]> {

		if (limit > 100) {
			throw new Error("Page Limit exceeded");
		}

		const entities: InventoryEntity[] = await this.findManyInventoryEntityByStoreIdFilmId(storeId, filmId, limit, false);

		return entities.map(entity => this.copyInventoryEntity(entity));
	}

	public async readInventoryByStoreIdFilmIdPageFrom(storeId: StoreRefInput, filmId: FilmRefInput, limit: number): Promise<Inventory[]> {

		if (limit > 100) {
			throw new Error("Page Limit exceeded");
		}

		const entities: InventoryEntity[] = await this.findManyInventoryEntityByStoreIdFilmId(storeId, filmId, limit, true);

		return entities.map(entity => this.copyInventoryEntity(entity));
	}

	public async readInventoryByStoreIdPageAfter(storeId: StoreRefInput, limit: number): Promise<Inventory[]> {

		if (limit > 100) {
			throw new Error("Page Limit exceeded");
		}

		const entities: InventoryEntity[] = await this.findManyInventoryEntityByStoreId(storeId, limit, false);

		return entities.map(entity => this.copyInventoryEntity(entity));
	}

	public async readInventoryByStoreIdPageFrom(storeId: StoreRefInput, limit: number): Promise<Inventory[]> {

		if (limit > 100) {
			throw new Error("Page Limit exceeded");
		}

		const entities: InventoryEntity[] = await this.findManyInventoryEntityByStoreId(storeId, limit, true);

		return entities.map(entity => this.copyInventoryEntity(entity));
	}

	public async readInventoryCount(): Promise<number> {
		const repository = this.manager.getRepository(InventoryEntity);

		return await repository.count();
	}

	public async updateInventory(inventoryInput: InventoryInput): Promise<Inventory | null> {
		const repository = this.manager.getRepository(InventoryEntity);
		const findEntity: InventoryEntity | null = await this.findOneInventoryEntityByInventoryId(inventoryInput.inventoryId!, true);

		if (findEntity == null) {
			return null;
		}

		const updateInventoryEntity: InventoryEntity = this.updateInventoryEntity(inventoryInput, findEntity);
		const entity: InventoryEntity = await repository.save(updateInventoryEntity);
		const result: InventoryEntity | null = await this.findOneInventoryEntityByInventoryId(entity.inventoryId, false);

		if (result == null) {
			return null;
		}

		return this.copyInventoryEntity(result);
	}

	protected copyInventoryEntity(inventoryEntity: InventoryEntity): Inventory {
		const inventory: Inventory = InventoryMapping.fromEntity(inventoryEntity);

		return inventory;
	}

	protected createInventoryEntity(inventoryInput: InventoryInput): InventoryEntity {
		const inventoryEntity: InventoryEntity = new InventoryEntity();

		return this.updateInventoryEntity(inventoryInput, inventoryEntity);
	}

	protected async findManyInventoryEntityByFilmId(filmId: FilmRefInput, limit: number, from: boolean): Promise<InventoryEntity[]> {
		const repository = this.manager.getRepository(InventoryEntity);
		let findOptions: FindManyOptions<InventoryEntity> = {
			take: limit,
			order: {
				filmId: { filmId: "ASC" }
			}
		};

		if (from) {
			findOptions.where = {
				filmId: MoreThanOrEqual(filmId.filmId)
			}
		}
		else {
			findOptions.where = {
				filmId: MoreThan(filmId.filmId)
			}
		}

		return await repository.find(findOptions);
	}

	protected async findManyInventoryEntityByInventoryId(inventoryId: number, limit: number, from: boolean): Promise<InventoryEntity[]> {
		const repository = this.manager.getRepository(InventoryEntity);
		let findOptions: FindManyOptions<InventoryEntity> = {
			take: limit,
			order: {
				inventoryId: "ASC"
			}
		};

		if (from) {
			findOptions.where = {
				inventoryId: MoreThanOrEqual(inventoryId)
			}
		}
		else {
			findOptions.where = {
				inventoryId: MoreThan(inventoryId)
			}
		}

		return await repository.find(findOptions);
	}

	protected async findManyInventoryEntityByStoreId(storeId: StoreRefInput, limit: number, from: boolean): Promise<InventoryEntity[]> {
		const repository = this.manager.getRepository(InventoryEntity);
		let findOptions: FindManyOptions<InventoryEntity> = {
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

	protected async findManyInventoryEntityByStoreIdFilmId(storeId: StoreRefInput, filmId: FilmRefInput, limit: number, from: boolean): Promise<InventoryEntity[]> {
		const repository = this.manager.getRepository(InventoryEntity);
		let findOptions: FindManyOptions<InventoryEntity> = {
			take: limit,
			order: {
				storeId: { storeId: "ASC" },
				filmId: { filmId: "ASC" }
			}
		};

		if (from) {
			findOptions.where = [
				{
					storeId: MoreThan(storeId.storeId)
				},
				{
					storeId: Equal(storeId.storeId),
					filmId: MoreThanOrEqual(filmId.filmId)
				}
			]
		}
		else {
			findOptions.where = [
				{
					storeId: MoreThan(storeId.storeId)
				},
				{
					storeId: Equal(storeId.storeId),
					filmId: MoreThan(filmId.filmId)
				}
			]
		}

		return await repository.find(findOptions);
	}

	protected async findOneInventoryEntityByInventoryId(inventoryId: number, includeCascade: boolean): Promise<InventoryEntity | null> {
		const repository = this.manager.getRepository(InventoryEntity);
		let findOptions: FindOneOptions<InventoryEntity> = {
			order: {
				inventoryId: "ASC"
			}
		};

		findOptions.where = {
			inventoryId: Equal(inventoryId)
		}

		return await repository.findOne(findOptions);
	}

	protected getInventoryRelations(): FindOptionsRelations<InventoryEntity> {
		return {
		}
	}

	protected updateInventoryEntity(inventoryInput: InventoryInput, inventoryEntity: InventoryEntity): InventoryEntity {
		return InventoryMapping.updateEntity(inventoryInput, inventoryEntity);
	}

}
