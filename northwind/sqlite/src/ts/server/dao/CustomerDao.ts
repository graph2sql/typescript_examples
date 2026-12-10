import { DataSource, DeleteResult, EntityManager, Equal, FindManyOptions, FindOneOptions, FindOptionsRelations, MoreThan, MoreThanOrEqual, Raw } from 'typeorm';

import { Customer, CustomerInput, SortOrder } from '../../model/GraphQLModel.js';

import CustomerEntity from '../entities/CustomerEntity.js';

import CustomerMapping from '../mappings/CustomerMapping.js';

import { IAppContext } from '../AppContext.js';
import ICustomerDao from './ICustomerDao.js';

export default class CustomerDao implements ICustomerDao {
	protected appContext: IAppContext;
	protected dataSource: DataSource;
	protected manager: EntityManager;

	public constructor(appContext: IAppContext, dataSource: DataSource, manager: EntityManager) {
		this.appContext = appContext;
		this.dataSource = dataSource;
		this.manager = manager;
	}

	public async createCustomer(customerInput: CustomerInput): Promise<Customer | null> {
		const repository = this.manager.getRepository(CustomerEntity);
		const customerEntity: CustomerEntity = this.createCustomerEntity(customerInput);
		const entity: CustomerEntity = await repository.save(customerEntity);
		const findEntity: CustomerEntity | null = await this.findOneCustomerEntityByCustomerId(entity.customerId, false);

		if (findEntity == null) {
			return null;
		}

		return this.copyCustomerEntity(findEntity);
	}

	public async deleteCustomerByCustomerId(customerId: number): Promise<number> {
		const repository = this.manager.getRepository(CustomerEntity);
		const result: DeleteResult = await repository.delete({
			customerId: Equal(customerId)
		});

		return result.affected ?? 0;
	}

	public async readCustomerByCustomerId(customerId: number): Promise<Customer | null> {
		const entity: CustomerEntity | null = await this.findOneCustomerEntityByCustomerId(customerId, false);

		if (entity == null) {
			return null;
		}

		return this.copyCustomerEntity(entity);
	}

	public async readCustomerByCustomerIdPageAfter(customerId: number, limit: number): Promise<Customer[]> {

		if (limit > 100) {
			throw new Error("Page Limit exceeded");
		}

		const entities: CustomerEntity[] = await this.findManyCustomerEntityByCustomerId(customerId, limit, false);

		return entities.map(entity => this.copyCustomerEntity(entity));
	}

	public async readCustomerByCustomerIdPageFrom(customerId: number, limit: number): Promise<Customer[]> {

		if (limit > 100) {
			throw new Error("Page Limit exceeded");
		}

		const entities: CustomerEntity[] = await this.findManyCustomerEntityByCustomerId(customerId, limit, true);

		return entities.map(entity => this.copyCustomerEntity(entity));
	}

	public async readCustomerByPage(start: number, limit: number, order: SortOrder[]): Promise<Customer[]> {
		const repository = this.manager.getRepository(CustomerEntity);
		let findOptions: FindManyOptions<CustomerEntity> = {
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
					case "address":
						findOptions.order!.address = direction;
						break
					case "city":
						findOptions.order!.city = direction;
						break
					case "contactName":
						findOptions.order!.contactName = direction;
						break
					case "country":
						findOptions.order!.country = direction;
						break
					case "customerId":
						findOptions.order!.customerId = direction;
						break
					case "customerName":
						findOptions.order!.customerName = direction;
						break
					case "postalCode":
						findOptions.order!.postalCode = direction;
						break
					case "purchaseOrder":
						findOptions!.order!.purchaseOrder = { orderId: direction };
						break;
				}
			})
		}

		const [entities] = await repository.findAndCount(findOptions);

		return entities.map(entity => this.copyCustomerEntity(entity));
	}

	public async readCustomerCount(): Promise<number> {
		const repository = this.manager.getRepository(CustomerEntity);

		return await repository.count();
	}

	public async updateCustomer(customerInput: CustomerInput): Promise<Customer | null> {
		const repository = this.manager.getRepository(CustomerEntity);
		const findEntity: CustomerEntity | null = await this.findOneCustomerEntityByCustomerId(customerInput.customerId!, true);

		if (findEntity == null) {
			return null;
		}

		const updateCustomerEntity: CustomerEntity = this.updateCustomerEntity(customerInput, findEntity);
		const entity: CustomerEntity = await repository.save(updateCustomerEntity);
		const result: CustomerEntity | null = await this.findOneCustomerEntityByCustomerId(entity.customerId, false);

		if (result == null) {
			return null;
		}

		return this.copyCustomerEntity(result);
	}

	protected copyCustomerEntity(customerEntity: CustomerEntity): Customer {
		const customer: Customer = CustomerMapping.fromEntity(customerEntity);

		return customer;
	}

	protected createCustomerEntity(customerInput: CustomerInput): CustomerEntity {
		const customerEntity: CustomerEntity = new CustomerEntity();

		return this.updateCustomerEntity(customerInput, customerEntity);
	}

	protected async findManyCustomerEntityByCustomerId(customerId: number, limit: number, from: boolean): Promise<CustomerEntity[]> {
		const repository = this.manager.getRepository(CustomerEntity);
		let findOptions: FindManyOptions<CustomerEntity> = {
			take: limit,
			order: {
				customerId: "ASC"
			}
		};

		if (from) {
			findOptions.where = {
				customerId: MoreThanOrEqual(customerId)
			}
		}
		else {
			findOptions.where = {
				customerId: MoreThan(customerId)
			}
		}

		return await repository.find(findOptions);
	}

	protected async findOneCustomerEntityByCustomerId(customerId: number, includeCascade: boolean): Promise<CustomerEntity | null> {
		const repository = this.manager.getRepository(CustomerEntity);
		let findOptions: FindOneOptions<CustomerEntity> = {
			order: {
				customerId: "ASC"
			}
		};

		findOptions.where = {
			customerId: Equal(customerId)
		}

		return await repository.findOne(findOptions);
	}

	protected getCustomerRelations(): FindOptionsRelations<CustomerEntity> {
		return {
		}
	}

	protected updateCustomerEntity(customerInput: CustomerInput, customerEntity: CustomerEntity): CustomerEntity {
		return CustomerMapping.updateEntity(customerInput, customerEntity);
	}

}
