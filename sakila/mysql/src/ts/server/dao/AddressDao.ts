import { DataSource, DeleteResult, EntityManager, Equal, FindManyOptions, FindOneOptions, FindOptionsRelations, MoreThan, MoreThanOrEqual, Raw } from 'typeorm';

import { Address, AddressInput, CityRefInput, SortOrder } from '../../model/GraphQLModel.js';

import AddressEntity from '../entities/AddressEntity.js';
import CityEntity from '../entities/CityEntity.js';

import AddressMapping from '../mappings/AddressMapping.js';

import { IAppContext } from '../AppContext.js';
import IAddressDao from './IAddressDao.js';

export default class AddressDao implements IAddressDao {
	protected appContext: IAppContext;
	protected dataSource: DataSource;
	protected manager: EntityManager;

	public constructor(appContext: IAppContext, dataSource: DataSource, manager: EntityManager) {
		this.appContext = appContext;
		this.dataSource = dataSource;
		this.manager = manager;
	}

	public async createAddress(addressInput: AddressInput): Promise<Address | null> {
		const repository = this.manager.getRepository(AddressEntity);
		const addressEntity: AddressEntity = this.createAddressEntity(addressInput);
		const entity: AddressEntity = await repository.save(addressEntity);
		const findEntity: AddressEntity | null = await this.findOneAddressEntityByAddressId(entity.addressId, false);

		if (findEntity == null) {
			return null;
		}

		return this.copyAddressEntity(findEntity);
	}

	public async deleteAddressByAddressId(addressId: number): Promise<number> {
		const repository = this.manager.getRepository(AddressEntity);
		const result: DeleteResult = await repository.delete({
			addressId: Equal(addressId)
		});

		return result.affected ?? 0;
	}

	public async deleteAddressByCityId(cityId: CityRefInput): Promise<number> {
		const repository = this.manager.getRepository(AddressEntity);
		const result: DeleteResult = await repository.delete({
			cityId: Equal(cityId.cityId)
		});

		return result.affected ?? 0;
	}

	public async readAddressByAddressId(addressId: number): Promise<Address | null> {
		const entity: AddressEntity | null = await this.findOneAddressEntityByAddressId(addressId, false);

		if (entity == null) {
			return null;
		}

		return this.copyAddressEntity(entity);
	}

	public async readAddressByAddressIdPageAfter(addressId: number, limit: number): Promise<Address[]> {

		if (limit > 100) {
			throw new Error("Page Limit exceeded");
		}

		const entities: AddressEntity[] = await this.findManyAddressEntityByAddressId(addressId, limit, false);

		return entities.map(entity => this.copyAddressEntity(entity));
	}

	public async readAddressByAddressIdPageFrom(addressId: number, limit: number): Promise<Address[]> {

		if (limit > 100) {
			throw new Error("Page Limit exceeded");
		}

		const entities: AddressEntity[] = await this.findManyAddressEntityByAddressId(addressId, limit, true);

		return entities.map(entity => this.copyAddressEntity(entity));
	}

	public async readAddressByCityIdPageAfter(cityId: CityRefInput, limit: number): Promise<Address[]> {

		if (limit > 100) {
			throw new Error("Page Limit exceeded");
		}

		const entities: AddressEntity[] = await this.findManyAddressEntityByCityId(cityId, limit, false);

		return entities.map(entity => this.copyAddressEntity(entity));
	}

	public async readAddressByCityIdPageFrom(cityId: CityRefInput, limit: number): Promise<Address[]> {

		if (limit > 100) {
			throw new Error("Page Limit exceeded");
		}

		const entities: AddressEntity[] = await this.findManyAddressEntityByCityId(cityId, limit, true);

		return entities.map(entity => this.copyAddressEntity(entity));
	}

	public async readAddressByPage(start: number, limit: number, order: SortOrder[]): Promise<Address[]> {
		const repository = this.manager.getRepository(AddressEntity);
		let findOptions: FindManyOptions<AddressEntity> = {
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
					case "address2":
						findOptions.order!.address2 = direction;
						break
					case "addressId":
						findOptions.order!.addressId = direction;
						break
					case "cityId":
						findOptions!.order!.cityId = { cityId: direction };
						break;
					case "customer":
						findOptions!.order!.customer = { customerId: direction };
						break;
					case "district":
						findOptions.order!.district = direction;
						break
					case "lastUpdate":
						findOptions.order!.lastUpdate = direction;
						break
					case "phone":
						findOptions.order!.phone = direction;
						break
					case "postalCode":
						findOptions.order!.postalCode = direction;
						break
					case "staff":
						findOptions!.order!.staff = { staffId: direction };
						break;
					case "store":
						findOptions!.order!.store = { storeId: direction };
						break;
				}
			})
		}

		const [entities] = await repository.findAndCount(findOptions);

		return entities.map(entity => this.copyAddressEntity(entity));
	}

	public async readAddressCount(): Promise<number> {
		const repository = this.manager.getRepository(AddressEntity);

		return await repository.count();
	}

	public async updateAddress(addressInput: AddressInput): Promise<Address | null> {
		const repository = this.manager.getRepository(AddressEntity);
		const findEntity: AddressEntity | null = await this.findOneAddressEntityByAddressId(addressInput.addressId!, true);

		if (findEntity == null) {
			return null;
		}

		const updateAddressEntity: AddressEntity = this.updateAddressEntity(addressInput, findEntity);
		const entity: AddressEntity = await repository.save(updateAddressEntity);
		const result: AddressEntity | null = await this.findOneAddressEntityByAddressId(entity.addressId, false);

		if (result == null) {
			return null;
		}

		return this.copyAddressEntity(result);
	}

	protected copyAddressEntity(addressEntity: AddressEntity): Address {
		const address: Address = AddressMapping.fromEntity(addressEntity);

		return address;
	}

	protected createAddressEntity(addressInput: AddressInput): AddressEntity {
		const addressEntity: AddressEntity = new AddressEntity();

		return this.updateAddressEntity(addressInput, addressEntity);
	}

	protected async findManyAddressEntityByAddressId(addressId: number, limit: number, from: boolean): Promise<AddressEntity[]> {
		const repository = this.manager.getRepository(AddressEntity);
		let findOptions: FindManyOptions<AddressEntity> = {
			take: limit,
			order: {
				addressId: "ASC"
			}
		};

		if (from) {
			findOptions.where = {
				addressId: MoreThanOrEqual(addressId)
			}
		}
		else {
			findOptions.where = {
				addressId: MoreThan(addressId)
			}
		}

		return await repository.find(findOptions);
	}

	protected async findManyAddressEntityByCityId(cityId: CityRefInput, limit: number, from: boolean): Promise<AddressEntity[]> {
		const repository = this.manager.getRepository(AddressEntity);
		let findOptions: FindManyOptions<AddressEntity> = {
			take: limit,
			order: {
				cityId: { cityId: "ASC" }
			}
		};

		if (from) {
			findOptions.where = {
				cityId: MoreThanOrEqual(cityId.cityId)
			}
		}
		else {
			findOptions.where = {
				cityId: MoreThan(cityId.cityId)
			}
		}

		return await repository.find(findOptions);
	}

	protected async findOneAddressEntityByAddressId(addressId: number, includeCascade: boolean): Promise<AddressEntity | null> {
		const repository = this.manager.getRepository(AddressEntity);
		let findOptions: FindOneOptions<AddressEntity> = {
			order: {
				addressId: "ASC"
			}
		};

		findOptions.where = {
			addressId: Equal(addressId)
		}

		return await repository.findOne(findOptions);
	}

	protected getAddressRelations(): FindOptionsRelations<AddressEntity> {
		return {
		}
	}

	protected updateAddressEntity(addressInput: AddressInput, addressEntity: AddressEntity): AddressEntity {
		return AddressMapping.updateEntity(addressInput, addressEntity);
	}

}
