import { DataSource, DeleteResult, EntityManager, Equal, FindManyOptions, FindOneOptions, FindOptionsRelations, MoreThan, MoreThanOrEqual, Raw } from 'typeorm';

import { Shipper, ShipperInput, SortOrder } from '../../model/GraphQLModel.js';

import ShipperEntity from '../entities/ShipperEntity.js';

import ShipperMapping from '../mappings/ShipperMapping.js';

import { IAppContext } from '../AppContext.js';
import IShipperDao from './IShipperDao.js';

export default class ShipperDao implements IShipperDao {
	protected appContext: IAppContext;
	protected dataSource: DataSource;
	protected manager: EntityManager;

	public constructor(appContext: IAppContext, dataSource: DataSource, manager: EntityManager) {
		this.appContext = appContext;
		this.dataSource = dataSource;
		this.manager = manager;
	}

	public async createShipper(shipperInput: ShipperInput): Promise<Shipper | null> {
		const repository = this.manager.getRepository(ShipperEntity);
		const shipperEntity: ShipperEntity = this.createShipperEntity(shipperInput);
		const entity: ShipperEntity = await repository.save(shipperEntity);
		const findEntity: ShipperEntity | null = await this.findOneShipperEntityByShipperId(entity.shipperId, false);

		if (findEntity == null) {
			return null;
		}

		return this.copyShipperEntity(findEntity);
	}

	public async deleteShipperByShipperId(shipperId: number): Promise<number> {
		const repository = this.manager.getRepository(ShipperEntity);
		const result: DeleteResult = await repository.delete({
			shipperId: Equal(shipperId)
		});

		return result.affected ?? 0;
	}

	public async readShipperByPage(start: number, limit: number, order: SortOrder[]): Promise<Shipper[]> {
		const repository = this.manager.getRepository(ShipperEntity);
		let findOptions: FindManyOptions<ShipperEntity> = {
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
					case "phone":
						findOptions.order!.phone = direction;
						break
					case "purchaseOrder":
						findOptions!.order!.purchaseOrder = { orderId: direction };
						break;
					case "shipperId":
						findOptions.order!.shipperId = direction;
						break
					case "shipperName":
						findOptions.order!.shipperName = direction;
						break
				}
			})
		}

		const [entities] = await repository.findAndCount(findOptions);

		return entities.map(entity => this.copyShipperEntity(entity));
	}

	public async readShipperByShipperId(shipperId: number): Promise<Shipper | null> {
		const entity: ShipperEntity | null = await this.findOneShipperEntityByShipperId(shipperId, false);

		if (entity == null) {
			return null;
		}

		return this.copyShipperEntity(entity);
	}

	public async readShipperByShipperIdPageAfter(shipperId: number, limit: number): Promise<Shipper[]> {

		if (limit > 100) {
			throw new Error("Page Limit exceeded");
		}

		const entities: ShipperEntity[] = await this.findManyShipperEntityByShipperId(shipperId, limit, false);

		return entities.map(entity => this.copyShipperEntity(entity));
	}

	public async readShipperByShipperIdPageFrom(shipperId: number, limit: number): Promise<Shipper[]> {

		if (limit > 100) {
			throw new Error("Page Limit exceeded");
		}

		const entities: ShipperEntity[] = await this.findManyShipperEntityByShipperId(shipperId, limit, true);

		return entities.map(entity => this.copyShipperEntity(entity));
	}

	public async readShipperCount(): Promise<number> {
		const repository = this.manager.getRepository(ShipperEntity);

		return await repository.count();
	}

	public async updateShipper(shipperInput: ShipperInput): Promise<Shipper | null> {
		const repository = this.manager.getRepository(ShipperEntity);
		const findEntity: ShipperEntity | null = await this.findOneShipperEntityByShipperId(shipperInput.shipperId!, true);

		if (findEntity == null) {
			return null;
		}

		const updateShipperEntity: ShipperEntity = this.updateShipperEntity(shipperInput, findEntity);
		const entity: ShipperEntity = await repository.save(updateShipperEntity);
		const result: ShipperEntity | null = await this.findOneShipperEntityByShipperId(entity.shipperId, false);

		if (result == null) {
			return null;
		}

		return this.copyShipperEntity(result);
	}

	protected copyShipperEntity(shipperEntity: ShipperEntity): Shipper {
		const shipper: Shipper = ShipperMapping.fromEntity(shipperEntity);

		return shipper;
	}

	protected createShipperEntity(shipperInput: ShipperInput): ShipperEntity {
		const shipperEntity: ShipperEntity = new ShipperEntity();

		return this.updateShipperEntity(shipperInput, shipperEntity);
	}

	protected async findManyShipperEntityByShipperId(shipperId: number, limit: number, from: boolean): Promise<ShipperEntity[]> {
		const repository = this.manager.getRepository(ShipperEntity);
		let findOptions: FindManyOptions<ShipperEntity> = {
			take: limit,
			order: {
				shipperId: "ASC"
			}
		};

		if (from) {
			findOptions.where = {
				shipperId: MoreThanOrEqual(shipperId)
			}
		}
		else {
			findOptions.where = {
				shipperId: MoreThan(shipperId)
			}
		}

		return await repository.find(findOptions);
	}

	protected async findOneShipperEntityByShipperId(shipperId: number, includeCascade: boolean): Promise<ShipperEntity | null> {
		const repository = this.manager.getRepository(ShipperEntity);
		let findOptions: FindOneOptions<ShipperEntity> = {
			order: {
				shipperId: "ASC"
			}
		};

		findOptions.where = {
			shipperId: Equal(shipperId)
		}

		return await repository.findOne(findOptions);
	}

	protected getShipperRelations(): FindOptionsRelations<ShipperEntity> {
		return {
		}
	}

	protected updateShipperEntity(shipperInput: ShipperInput, shipperEntity: ShipperEntity): ShipperEntity {
		return ShipperMapping.updateEntity(shipperInput, shipperEntity);
	}

}
