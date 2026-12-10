import { DataSource, DeleteResult, EntityManager, Equal, FindManyOptions, FindOneOptions, FindOptionsRelations, MoreThan, MoreThanOrEqual, Raw } from 'typeorm';

import { AddressRefInput, Customer, CustomerInput, SortOrder, StoreRefInput } from '../../model/GraphQLModel.js';

import AddressEntity from '../entities/AddressEntity.js';
import CustomerEntity from '../entities/CustomerEntity.js';
import StoreEntity from '../entities/StoreEntity.js';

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

	public async deleteCustomerByAddressId(addressId: AddressRefInput): Promise<number> {
		const repository = this.manager.getRepository(CustomerEntity);
		const result: DeleteResult = await repository.delete({
			addressId: Equal(addressId.addressId)
		});

		return result.affected ?? 0;
	}

	public async deleteCustomerByCustomerId(customerId: number): Promise<number> {
		const repository = this.manager.getRepository(CustomerEntity);
		const result: DeleteResult = await repository.delete({
			customerId: Equal(customerId)
		});

		return result.affected ?? 0;
	}

	public async deleteCustomerByLastName(lastName: string): Promise<number> {
		const repository = this.manager.getRepository(CustomerEntity);
		const result: DeleteResult = await repository.delete({
			lastName: Equal(lastName)
		});

		return result.affected ?? 0;
	}

	public async deleteCustomerByStoreId(storeId: StoreRefInput): Promise<number> {
		const repository = this.manager.getRepository(CustomerEntity);
		const result: DeleteResult = await repository.delete({
			storeId: Equal(storeId.storeId)
		});

		return result.affected ?? 0;
	}

	public async readCustomerByAddressIdPageAfter(addressId: AddressRefInput, limit: number): Promise<Customer[]> {

		if (limit > 100) {
			throw new Error("Page Limit exceeded");
		}

		const entities: CustomerEntity[] = await this.findManyCustomerEntityByAddressId(addressId, limit, false);

		return entities.map(entity => this.copyCustomerEntity(entity));
	}

	public async readCustomerByAddressIdPageFrom(addressId: AddressRefInput, limit: number): Promise<Customer[]> {

		if (limit > 100) {
			throw new Error("Page Limit exceeded");
		}

		const entities: CustomerEntity[] = await this.findManyCustomerEntityByAddressId(addressId, limit, true);

		return entities.map(entity => this.copyCustomerEntity(entity));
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

	public async readCustomerByLastNamePageAfter(lastName: string, limit: number): Promise<Customer[]> {

		if (limit > 100) {
			throw new Error("Page Limit exceeded");
		}

		const entities: CustomerEntity[] = await this.findManyCustomerEntityByLastName(lastName, limit, false);

		return entities.map(entity => this.copyCustomerEntity(entity));
	}

	public async readCustomerByLastNamePageFrom(lastName: string, limit: number): Promise<Customer[]> {

		if (limit > 100) {
			throw new Error("Page Limit exceeded");
		}

		const entities: CustomerEntity[] = await this.findManyCustomerEntityByLastName(lastName, limit, true);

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
					case "active":
						findOptions.order!.active = direction;
						break
					case "activebool":
						findOptions.order!.activebool = direction;
						break
					case "addressId":
						findOptions!.order!.addressId = { addressId: direction };
						break;
					case "createDate":
						findOptions.order!.createDate = direction;
						break
					case "customerId":
						findOptions.order!.customerId = direction;
						break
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
					case "payment":
						findOptions!.order!.payment = { paymentId: direction };
						break;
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

		return entities.map(entity => this.copyCustomerEntity(entity));
	}

	public async readCustomerByStoreIdPageAfter(storeId: StoreRefInput, limit: number): Promise<Customer[]> {

		if (limit > 100) {
			throw new Error("Page Limit exceeded");
		}

		const entities: CustomerEntity[] = await this.findManyCustomerEntityByStoreId(storeId, limit, false);

		return entities.map(entity => this.copyCustomerEntity(entity));
	}

	public async readCustomerByStoreIdPageFrom(storeId: StoreRefInput, limit: number): Promise<Customer[]> {

		if (limit > 100) {
			throw new Error("Page Limit exceeded");
		}

		const entities: CustomerEntity[] = await this.findManyCustomerEntityByStoreId(storeId, limit, true);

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

	protected async findManyCustomerEntityByAddressId(addressId: AddressRefInput, limit: number, from: boolean): Promise<CustomerEntity[]> {
		const repository = this.manager.getRepository(CustomerEntity);
		let findOptions: FindManyOptions<CustomerEntity> = {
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

	protected async findManyCustomerEntityByLastName(lastName: string, limit: number, from: boolean): Promise<CustomerEntity[]> {
		const repository = this.manager.getRepository(CustomerEntity);
		let findOptions: FindManyOptions<CustomerEntity> = {
			take: limit,
			order: {
				lastName: "ASC"
			}
		};

		if (from) {
			findOptions.where = {
				lastName: MoreThanOrEqual(lastName)
			}
		}
		else {
			findOptions.where = {
				lastName: MoreThan(lastName)
			}
		}

		return await repository.find(findOptions);
	}

	protected async findManyCustomerEntityByStoreId(storeId: StoreRefInput, limit: number, from: boolean): Promise<CustomerEntity[]> {
		const repository = this.manager.getRepository(CustomerEntity);
		let findOptions: FindManyOptions<CustomerEntity> = {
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
