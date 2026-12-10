import { DataSource, DeleteResult, EntityManager, Equal, FindManyOptions, FindOneOptions, FindOptionsRelations, MoreThan, MoreThanOrEqual, Raw } from 'typeorm';

import { CustomerRefInput, EmployeeRefInput, PurchaseOrder, PurchaseOrderInput, PurchaseOrderOrderDetailInput, ShipperRefInput, SortOrder } from '../../model/GraphQLModel.js';

import CustomerEntity from '../entities/CustomerEntity.js';
import EmployeeEntity from '../entities/EmployeeEntity.js';
import OrderDetailEntity from '../entities/OrderDetailEntity.js';
import PurchaseOrderEntity from '../entities/PurchaseOrderEntity.js';
import ShipperEntity from '../entities/ShipperEntity.js';

import PurchaseOrderMapping from '../mappings/PurchaseOrderMapping.js';

import { IAppContext } from '../AppContext.js';
import IPurchaseOrderDao from './IPurchaseOrderDao.js';

export default class PurchaseOrderDao implements IPurchaseOrderDao {
	protected appContext: IAppContext;
	protected dataSource: DataSource;
	protected manager: EntityManager;

	public constructor(appContext: IAppContext, dataSource: DataSource, manager: EntityManager) {
		this.appContext = appContext;
		this.dataSource = dataSource;
		this.manager = manager;
	}

	public async createPurchaseOrder(purchaseOrderInput: PurchaseOrderInput): Promise<PurchaseOrder | null> {
		const repository = this.manager.getRepository(PurchaseOrderEntity);
		const purchaseOrderEntity: PurchaseOrderEntity = this.createPurchaseOrderEntity(purchaseOrderInput);
		const entity: PurchaseOrderEntity = await repository.save(purchaseOrderEntity);
		const findEntity: PurchaseOrderEntity | null = await this.findOnePurchaseOrderEntityByOrderId(entity.orderId, false);

		if (findEntity == null) {
			return null;
		}

		return this.copyPurchaseOrderEntity(findEntity);
	}

	public async deletePurchaseOrderByCustomer(customer: CustomerRefInput): Promise<number> {
		const repository = this.manager.getRepository(PurchaseOrderEntity);
		const result: DeleteResult = await repository.delete({
			customer: {
				customerId: Equal(customer.customerId)
			}
		});

		return result.affected ?? 0;
	}

	public async deletePurchaseOrderByEmployee(employee: EmployeeRefInput): Promise<number> {
		const repository = this.manager.getRepository(PurchaseOrderEntity);
		const result: DeleteResult = await repository.delete({
			employee: {
				employeeId: Equal(employee.employeeId)
			}
		});

		return result.affected ?? 0;
	}

	public async deletePurchaseOrderByOrderId(orderId: number): Promise<number> {
		const repository = this.manager.getRepository(PurchaseOrderEntity);
		const result: DeleteResult = await repository.delete({
			orderId: Equal(orderId)
		});

		return result.affected ?? 0;
	}

	public async deletePurchaseOrderByShipper(shipper: ShipperRefInput): Promise<number> {
		const repository = this.manager.getRepository(PurchaseOrderEntity);
		const result: DeleteResult = await repository.delete({
			shipper: {
				shipperId: Equal(shipper.shipperId)
			}
		});

		return result.affected ?? 0;
	}

	public async readPurchaseOrderByCustomerPageAfter(customer: CustomerRefInput, limit: number): Promise<PurchaseOrder[]> {

		if (limit > 100) {
			throw new Error("Page Limit exceeded");
		}

		const entities: PurchaseOrderEntity[] = await this.findManyPurchaseOrderEntityByCustomer(customer, limit, false);

		return entities.map(entity => this.copyPurchaseOrderEntity(entity));
	}

	public async readPurchaseOrderByCustomerPageFrom(customer: CustomerRefInput, limit: number): Promise<PurchaseOrder[]> {

		if (limit > 100) {
			throw new Error("Page Limit exceeded");
		}

		const entities: PurchaseOrderEntity[] = await this.findManyPurchaseOrderEntityByCustomer(customer, limit, true);

		return entities.map(entity => this.copyPurchaseOrderEntity(entity));
	}

	public async readPurchaseOrderByEmployeePageAfter(employee: EmployeeRefInput, limit: number): Promise<PurchaseOrder[]> {

		if (limit > 100) {
			throw new Error("Page Limit exceeded");
		}

		const entities: PurchaseOrderEntity[] = await this.findManyPurchaseOrderEntityByEmployee(employee, limit, false);

		return entities.map(entity => this.copyPurchaseOrderEntity(entity));
	}

	public async readPurchaseOrderByEmployeePageFrom(employee: EmployeeRefInput, limit: number): Promise<PurchaseOrder[]> {

		if (limit > 100) {
			throw new Error("Page Limit exceeded");
		}

		const entities: PurchaseOrderEntity[] = await this.findManyPurchaseOrderEntityByEmployee(employee, limit, true);

		return entities.map(entity => this.copyPurchaseOrderEntity(entity));
	}

	public async readPurchaseOrderByOrderId(orderId: number): Promise<PurchaseOrder | null> {
		const entity: PurchaseOrderEntity | null = await this.findOnePurchaseOrderEntityByOrderId(orderId, false);

		if (entity == null) {
			return null;
		}

		return this.copyPurchaseOrderEntity(entity);
	}

	public async readPurchaseOrderByOrderIdPageAfter(orderId: number, limit: number): Promise<PurchaseOrder[]> {

		if (limit > 100) {
			throw new Error("Page Limit exceeded");
		}

		const entities: PurchaseOrderEntity[] = await this.findManyPurchaseOrderEntityByOrderId(orderId, limit, false);

		return entities.map(entity => this.copyPurchaseOrderEntity(entity));
	}

	public async readPurchaseOrderByOrderIdPageFrom(orderId: number, limit: number): Promise<PurchaseOrder[]> {

		if (limit > 100) {
			throw new Error("Page Limit exceeded");
		}

		const entities: PurchaseOrderEntity[] = await this.findManyPurchaseOrderEntityByOrderId(orderId, limit, true);

		return entities.map(entity => this.copyPurchaseOrderEntity(entity));
	}

	public async readPurchaseOrderByPage(start: number, limit: number, order: SortOrder[]): Promise<PurchaseOrder[]> {
		const repository = this.manager.getRepository(PurchaseOrderEntity);
		let findOptions: FindManyOptions<PurchaseOrderEntity> = {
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
					case "customer":
						findOptions!.order!.customer = { customerId: direction };
						break;
					case "employee":
						findOptions!.order!.employee = { employeeId: direction };
						break;
					case "orderDate":
						findOptions.order!.orderDate = direction;
						break
					case "orderDetail":
						findOptions!.order!.orderDetail = { orderDetailId: direction };
						break;
					case "orderId":
						findOptions.order!.orderId = direction;
						break
					case "shipper":
						findOptions!.order!.shipper = { shipperId: direction };
						break;
				}
			})
		}

		const [entities] = await repository.findAndCount(findOptions);

		return entities.map(entity => this.copyPurchaseOrderEntity(entity));
	}

	public async readPurchaseOrderByShipperPageAfter(shipper: ShipperRefInput, limit: number): Promise<PurchaseOrder[]> {

		if (limit > 100) {
			throw new Error("Page Limit exceeded");
		}

		const entities: PurchaseOrderEntity[] = await this.findManyPurchaseOrderEntityByShipper(shipper, limit, false);

		return entities.map(entity => this.copyPurchaseOrderEntity(entity));
	}

	public async readPurchaseOrderByShipperPageFrom(shipper: ShipperRefInput, limit: number): Promise<PurchaseOrder[]> {

		if (limit > 100) {
			throw new Error("Page Limit exceeded");
		}

		const entities: PurchaseOrderEntity[] = await this.findManyPurchaseOrderEntityByShipper(shipper, limit, true);

		return entities.map(entity => this.copyPurchaseOrderEntity(entity));
	}

	public async readPurchaseOrderCount(): Promise<number> {
		const repository = this.manager.getRepository(PurchaseOrderEntity);

		return await repository.count();
	}

	public async updatePurchaseOrder(purchaseOrderInput: PurchaseOrderInput): Promise<PurchaseOrder | null> {
		const repository = this.manager.getRepository(PurchaseOrderEntity);
		const findEntity: PurchaseOrderEntity | null = await this.findOnePurchaseOrderEntityByOrderId(purchaseOrderInput.orderId!, true);

		if (findEntity == null) {
			return null;
		}

		const orderDetailKey = (e) => `${e.orderDetailId}`;
		const orderDetailIncoming = new Set(purchaseOrderInput.orderDetail.map(orderDetailKey));
		const orderDetailRemove: OrderDetailEntity[] = findEntity.orderDetail.filter(e => !orderDetailIncoming.has(orderDetailKey(e)));

		if (orderDetailRemove.length > 0) {
			await this.manager.getRepository(OrderDetailEntity).remove(orderDetailRemove);
		}

		const updatePurchaseOrderEntity: PurchaseOrderEntity = this.updatePurchaseOrderEntity(purchaseOrderInput, findEntity);
		const entity: PurchaseOrderEntity = await repository.save(updatePurchaseOrderEntity);
		const result: PurchaseOrderEntity | null = await this.findOnePurchaseOrderEntityByOrderId(entity.orderId, false);

		if (result == null) {
			return null;
		}

		return this.copyPurchaseOrderEntity(result);
	}

	protected copyPurchaseOrderEntity(purchaseOrderEntity: PurchaseOrderEntity): PurchaseOrder {
		const purchaseOrder: PurchaseOrder = PurchaseOrderMapping.fromEntity(purchaseOrderEntity);

		return purchaseOrder;
	}

	protected createPurchaseOrderEntity(purchaseOrderInput: PurchaseOrderInput): PurchaseOrderEntity {
		const purchaseOrderEntity: PurchaseOrderEntity = new PurchaseOrderEntity();

		return this.updatePurchaseOrderEntity(purchaseOrderInput, purchaseOrderEntity);
	}

	protected async findManyPurchaseOrderEntityByCustomer(customer: CustomerRefInput, limit: number, from: boolean): Promise<PurchaseOrderEntity[]> {
		const repository = this.manager.getRepository(PurchaseOrderEntity);
		let findOptions: FindManyOptions<PurchaseOrderEntity> = {
			take: limit,
			order: {
				customer: { customerId: "ASC" }
			}
		};

		if (from) {
			findOptions.where = {
				customer: {
					customerId: MoreThanOrEqual(customer.customerId)
				}
			}
		}
		else {
			findOptions.where = {
				customer: {
					customerId: MoreThan(customer.customerId)
				}
			}
		}

		return await repository.find(findOptions);
	}

	protected async findManyPurchaseOrderEntityByEmployee(employee: EmployeeRefInput, limit: number, from: boolean): Promise<PurchaseOrderEntity[]> {
		const repository = this.manager.getRepository(PurchaseOrderEntity);
		let findOptions: FindManyOptions<PurchaseOrderEntity> = {
			take: limit,
			order: {
				employee: { employeeId: "ASC" }
			}
		};

		if (from) {
			findOptions.where = {
				employee: {
					employeeId: MoreThanOrEqual(employee.employeeId)
				}
			}
		}
		else {
			findOptions.where = {
				employee: {
					employeeId: MoreThan(employee.employeeId)
				}
			}
		}

		return await repository.find(findOptions);
	}

	protected async findManyPurchaseOrderEntityByOrderId(orderId: number, limit: number, from: boolean): Promise<PurchaseOrderEntity[]> {
		const repository = this.manager.getRepository(PurchaseOrderEntity);
		let findOptions: FindManyOptions<PurchaseOrderEntity> = {
			take: limit,
			order: {
				orderId: "ASC"
			}
		};

		if (from) {
			findOptions.where = {
				orderId: MoreThanOrEqual(orderId)
			}
		}
		else {
			findOptions.where = {
				orderId: MoreThan(orderId)
			}
		}

		return await repository.find(findOptions);
	}

	protected async findManyPurchaseOrderEntityByShipper(shipper: ShipperRefInput, limit: number, from: boolean): Promise<PurchaseOrderEntity[]> {
		const repository = this.manager.getRepository(PurchaseOrderEntity);
		let findOptions: FindManyOptions<PurchaseOrderEntity> = {
			take: limit,
			order: {
				shipper: { shipperId: "ASC" }
			}
		};

		if (from) {
			findOptions.where = {
				shipper: {
					shipperId: MoreThanOrEqual(shipper.shipperId)
				}
			}
		}
		else {
			findOptions.where = {
				shipper: {
					shipperId: MoreThan(shipper.shipperId)
				}
			}
		}

		return await repository.find(findOptions);
	}

	protected async findOnePurchaseOrderEntityByOrderId(orderId: number, includeCascade: boolean): Promise<PurchaseOrderEntity | null> {
		const repository = this.manager.getRepository(PurchaseOrderEntity);
		let findOptions: FindOneOptions<PurchaseOrderEntity> = {
			order: {
				orderId: "ASC"
			}
		};

		findOptions.relations = (includeCascade) ? this.getPurchaseOrderCascadeRelations() : this.getPurchaseOrderRelations();

		findOptions.where = {
			orderId: Equal(orderId)
		}

		return await repository.findOne(findOptions);
	}

	protected getPurchaseOrderCascadeRelations(): FindOptionsRelations<PurchaseOrderEntity> {
		return {
			orderDetail: {
				purchaseOrder: true,
				product: {
					supplier: true
				}
			}
		}
	}

	protected getPurchaseOrderRelations(): FindOptionsRelations<PurchaseOrderEntity> {
		return {
		}
	}

	protected updatePurchaseOrderEntity(purchaseOrderInput: PurchaseOrderInput, purchaseOrderEntity: PurchaseOrderEntity): PurchaseOrderEntity {
		return PurchaseOrderMapping.updateEntity(purchaseOrderInput, purchaseOrderEntity);
	}

}
