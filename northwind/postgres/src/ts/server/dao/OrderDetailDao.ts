import { DataSource, DeleteResult, EntityManager, Equal, FindManyOptions, FindOneOptions, FindOptionsRelations, MoreThan, MoreThanOrEqual, Raw } from 'typeorm';

import { OrderDetail, OrderDetailInput, ProductRefInput, PurchaseOrderRefInput, SortOrder } from '../../model/GraphQLModel.js';

import OrderDetailEntity from '../entities/OrderDetailEntity.js';
import ProductEntity from '../entities/ProductEntity.js';
import PurchaseOrderEntity from '../entities/PurchaseOrderEntity.js';

import OrderDetailMapping from '../mappings/OrderDetailMapping.js';

import { IAppContext } from '../AppContext.js';
import IOrderDetailDao from './IOrderDetailDao.js';

export default class OrderDetailDao implements IOrderDetailDao {
	protected appContext: IAppContext;
	protected dataSource: DataSource;
	protected manager: EntityManager;

	public constructor(appContext: IAppContext, dataSource: DataSource, manager: EntityManager) {
		this.appContext = appContext;
		this.dataSource = dataSource;
		this.manager = manager;
	}

	public async createOrderDetail(orderDetailInput: OrderDetailInput): Promise<OrderDetail | null> {
		const repository = this.manager.getRepository(OrderDetailEntity);
		const orderDetailEntity: OrderDetailEntity = this.createOrderDetailEntity(orderDetailInput);
		const entity: OrderDetailEntity = await repository.save(orderDetailEntity);
		const findEntity: OrderDetailEntity | null = await this.findOneOrderDetailEntityByOrderDetailId(entity.orderDetailId, false);

		if (findEntity == null) {
			return null;
		}

		return this.copyOrderDetailEntity(findEntity);
	}

	public async deleteOrderDetailByOrderDetailId(orderDetailId: number): Promise<number> {
		const repository = this.manager.getRepository(OrderDetailEntity);
		const result: DeleteResult = await repository.delete({
			orderDetailId: Equal(orderDetailId)
		});

		return result.affected ?? 0;
	}

	public async deleteOrderDetailByProduct(product: ProductRefInput): Promise<number> {
		const repository = this.manager.getRepository(OrderDetailEntity);
		const result: DeleteResult = await repository.delete({
			product: {
				productId: Equal(product.productId)
			}
		});

		return result.affected ?? 0;
	}

	public async deleteOrderDetailByPurchaseOrder(purchaseOrder: PurchaseOrderRefInput): Promise<number> {
		const repository = this.manager.getRepository(OrderDetailEntity);
		const result: DeleteResult = await repository.delete({
			purchaseOrder: {
				orderId: Equal(purchaseOrder.orderId)
			}
		});

		return result.affected ?? 0;
	}

	public async readOrderDetailByOrderDetailId(orderDetailId: number): Promise<OrderDetail | null> {
		const entity: OrderDetailEntity | null = await this.findOneOrderDetailEntityByOrderDetailId(orderDetailId, false);

		if (entity == null) {
			return null;
		}

		return this.copyOrderDetailEntity(entity);
	}

	public async readOrderDetailByOrderDetailIdPageAfter(orderDetailId: number, limit: number): Promise<OrderDetail[]> {

		if (limit > 100) {
			throw new Error("Page Limit exceeded");
		}

		const entities: OrderDetailEntity[] = await this.findManyOrderDetailEntityByOrderDetailId(orderDetailId, limit, false);

		return entities.map(entity => this.copyOrderDetailEntity(entity));
	}

	public async readOrderDetailByOrderDetailIdPageFrom(orderDetailId: number, limit: number): Promise<OrderDetail[]> {

		if (limit > 100) {
			throw new Error("Page Limit exceeded");
		}

		const entities: OrderDetailEntity[] = await this.findManyOrderDetailEntityByOrderDetailId(orderDetailId, limit, true);

		return entities.map(entity => this.copyOrderDetailEntity(entity));
	}

	public async readOrderDetailByPage(start: number, limit: number, order: SortOrder[]): Promise<OrderDetail[]> {
		const repository = this.manager.getRepository(OrderDetailEntity);
		let findOptions: FindManyOptions<OrderDetailEntity> = {
			skip: start,
			take: limit
		};

		if (limit > 100) {
			throw new Error("Page Limit exceeded");
		}

		findOptions.relations = this.getOrderDetailRelations();

		if (order.length > 0) {
			findOptions.order = {};
			order.forEach((sortOrder: SortOrder) => {
				const key = sortOrder.columnName;
				const direction = sortOrder.ascending ? "ASC" : "DESC";

				switch (key) {
					default:
						throw new Error("Invalid sort key: " + key);
					case "orderDetailId":
						findOptions.order!.orderDetailId = direction;
						break
					case "product":
						findOptions!.order!.product = { productId: direction };
						break;
					case "purchaseOrder":
						findOptions!.order!.purchaseOrder = { orderId: direction };
						break;
					case "quantity":
						findOptions.order!.quantity = direction;
						break
				}
			})
		}

		const [entities] = await repository.findAndCount(findOptions);

		return entities.map(entity => this.copyOrderDetailEntity(entity));
	}

	public async readOrderDetailByProductPageAfter(product: ProductRefInput, limit: number): Promise<OrderDetail[]> {

		if (limit > 100) {
			throw new Error("Page Limit exceeded");
		}

		const entities: OrderDetailEntity[] = await this.findManyOrderDetailEntityByProduct(product, limit, false);

		return entities.map(entity => this.copyOrderDetailEntity(entity));
	}

	public async readOrderDetailByProductPageFrom(product: ProductRefInput, limit: number): Promise<OrderDetail[]> {

		if (limit > 100) {
			throw new Error("Page Limit exceeded");
		}

		const entities: OrderDetailEntity[] = await this.findManyOrderDetailEntityByProduct(product, limit, true);

		return entities.map(entity => this.copyOrderDetailEntity(entity));
	}

	public async readOrderDetailByPurchaseOrderPageAfter(purchaseOrder: PurchaseOrderRefInput, limit: number): Promise<OrderDetail[]> {

		if (limit > 100) {
			throw new Error("Page Limit exceeded");
		}

		const entities: OrderDetailEntity[] = await this.findManyOrderDetailEntityByPurchaseOrder(purchaseOrder, limit, false);

		return entities.map(entity => this.copyOrderDetailEntity(entity));
	}

	public async readOrderDetailByPurchaseOrderPageFrom(purchaseOrder: PurchaseOrderRefInput, limit: number): Promise<OrderDetail[]> {

		if (limit > 100) {
			throw new Error("Page Limit exceeded");
		}

		const entities: OrderDetailEntity[] = await this.findManyOrderDetailEntityByPurchaseOrder(purchaseOrder, limit, true);

		return entities.map(entity => this.copyOrderDetailEntity(entity));
	}

	public async readOrderDetailCount(): Promise<number> {
		const repository = this.manager.getRepository(OrderDetailEntity);

		return await repository.count();
	}

	public async updateOrderDetail(orderDetailInput: OrderDetailInput): Promise<OrderDetail | null> {
		const repository = this.manager.getRepository(OrderDetailEntity);
		const findEntity: OrderDetailEntity | null = await this.findOneOrderDetailEntityByOrderDetailId(orderDetailInput.orderDetailId!, true);

		if (findEntity == null) {
			return null;
		}

		const updateOrderDetailEntity: OrderDetailEntity = this.updateOrderDetailEntity(orderDetailInput, findEntity);
		const entity: OrderDetailEntity = await repository.save(updateOrderDetailEntity);
		const result: OrderDetailEntity | null = await this.findOneOrderDetailEntityByOrderDetailId(entity.orderDetailId, false);

		if (result == null) {
			return null;
		}

		return this.copyOrderDetailEntity(result);
	}

	protected copyOrderDetailEntity(orderDetailEntity: OrderDetailEntity): OrderDetail {
		const orderDetail: OrderDetail = OrderDetailMapping.fromEntity(orderDetailEntity);

		return orderDetail;
	}

	protected createOrderDetailEntity(orderDetailInput: OrderDetailInput): OrderDetailEntity {
		const orderDetailEntity: OrderDetailEntity = new OrderDetailEntity();

		return this.updateOrderDetailEntity(orderDetailInput, orderDetailEntity);
	}

	protected async findManyOrderDetailEntityByOrderDetailId(orderDetailId: number, limit: number, from: boolean): Promise<OrderDetailEntity[]> {
		const repository = this.manager.getRepository(OrderDetailEntity);
		let findOptions: FindManyOptions<OrderDetailEntity> = {
			take: limit,
			order: {
				orderDetailId: "ASC"
			}
		};

		findOptions.relations = this.getOrderDetailRelations();

		if (from) {
			findOptions.where = {
				orderDetailId: MoreThanOrEqual(orderDetailId)
			}
		}
		else {
			findOptions.where = {
				orderDetailId: MoreThan(orderDetailId)
			}
		}

		return await repository.find(findOptions);
	}

	protected async findManyOrderDetailEntityByProduct(product: ProductRefInput, limit: number, from: boolean): Promise<OrderDetailEntity[]> {
		const repository = this.manager.getRepository(OrderDetailEntity);
		let findOptions: FindManyOptions<OrderDetailEntity> = {
			take: limit,
			order: {
				product: { productId: "ASC" }
			}
		};

		findOptions.relations = this.getOrderDetailRelations();

		if (from) {
			findOptions.where = {
				product: {
					productId: MoreThanOrEqual(product.productId)
				}
			}
		}
		else {
			findOptions.where = {
				product: {
					productId: MoreThan(product.productId)
				}
			}
		}

		return await repository.find(findOptions);
	}

	protected async findManyOrderDetailEntityByPurchaseOrder(purchaseOrder: PurchaseOrderRefInput, limit: number, from: boolean): Promise<OrderDetailEntity[]> {
		const repository = this.manager.getRepository(OrderDetailEntity);
		let findOptions: FindManyOptions<OrderDetailEntity> = {
			take: limit,
			order: {
				purchaseOrder: { orderId: "ASC" }
			}
		};

		findOptions.relations = this.getOrderDetailRelations();

		if (from) {
			findOptions.where = {
				purchaseOrder: {
					orderId: MoreThanOrEqual(purchaseOrder.orderId)
				}
			}
		}
		else {
			findOptions.where = {
				purchaseOrder: {
					orderId: MoreThan(purchaseOrder.orderId)
				}
			}
		}

		return await repository.find(findOptions);
	}

	protected async findOneOrderDetailEntityByOrderDetailId(orderDetailId: number, includeCascade: boolean): Promise<OrderDetailEntity | null> {
		const repository = this.manager.getRepository(OrderDetailEntity);
		let findOptions: FindOneOptions<OrderDetailEntity> = {
			order: {
				orderDetailId: "ASC"
			}
		};

		findOptions.relations = (includeCascade) ? this.getOrderDetailCascadeRelations() : this.getOrderDetailRelations();

		findOptions.where = {
			orderDetailId: Equal(orderDetailId)
		}

		return await repository.findOne(findOptions);
	}

	protected getOrderDetailCascadeRelations(): FindOptionsRelations<OrderDetailEntity> {
		return {
			product: {
				supplier: true
			},
			purchaseOrder: true
		}
	}

	protected getOrderDetailRelations(): FindOptionsRelations<OrderDetailEntity> {
		return {
			purchaseOrder: true,
			product: {
				supplier: true
			}
		}
	}

	protected updateOrderDetailEntity(orderDetailInput: OrderDetailInput, orderDetailEntity: OrderDetailEntity): OrderDetailEntity {
		return OrderDetailMapping.updateEntity(orderDetailInput, orderDetailEntity);
	}

}
