import { DataSource, DeleteResult, EntityManager, Equal, FindManyOptions, FindOneOptions, FindOptionsRelations, MoreThan, MoreThanOrEqual, Raw } from 'typeorm';

import { Country, CountryInput, SortOrder } from '../../model/GraphQLModel.js';

import CountryEntity from '../entities/CountryEntity.js';

import CountryMapping from '../mappings/CountryMapping.js';

import { IAppContext } from '../AppContext.js';
import ICountryDao from './ICountryDao.js';

export default class CountryDao implements ICountryDao {
	protected appContext: IAppContext;
	protected dataSource: DataSource;
	protected manager: EntityManager;

	public constructor(appContext: IAppContext, dataSource: DataSource, manager: EntityManager) {
		this.appContext = appContext;
		this.dataSource = dataSource;
		this.manager = manager;
	}

	public async createCountry(countryInput: CountryInput): Promise<Country | null> {
		const repository = this.manager.getRepository(CountryEntity);
		const countryEntity: CountryEntity = this.createCountryEntity(countryInput);
		const entity: CountryEntity = await repository.save(countryEntity);
		const findEntity: CountryEntity | null = await this.findOneCountryEntityByCountryId(entity.countryId, false);

		if (findEntity == null) {
			return null;
		}

		return this.copyCountryEntity(findEntity);
	}

	public async deleteCountryByCountryId(countryId: number): Promise<number> {
		const repository = this.manager.getRepository(CountryEntity);
		const result: DeleteResult = await repository.delete({
			countryId: Equal(countryId)
		});

		return result.affected ?? 0;
	}

	public async readCountryByCountryId(countryId: number): Promise<Country | null> {
		const entity: CountryEntity | null = await this.findOneCountryEntityByCountryId(countryId, false);

		if (entity == null) {
			return null;
		}

		return this.copyCountryEntity(entity);
	}

	public async readCountryByCountryIdPageAfter(countryId: number, limit: number): Promise<Country[]> {

		if (limit > 100) {
			throw new Error("Page Limit exceeded");
		}

		const entities: CountryEntity[] = await this.findManyCountryEntityByCountryId(countryId, limit, false);

		return entities.map(entity => this.copyCountryEntity(entity));
	}

	public async readCountryByCountryIdPageFrom(countryId: number, limit: number): Promise<Country[]> {

		if (limit > 100) {
			throw new Error("Page Limit exceeded");
		}

		const entities: CountryEntity[] = await this.findManyCountryEntityByCountryId(countryId, limit, true);

		return entities.map(entity => this.copyCountryEntity(entity));
	}

	public async readCountryByPage(start: number, limit: number, order: SortOrder[]): Promise<Country[]> {
		const repository = this.manager.getRepository(CountryEntity);
		let findOptions: FindManyOptions<CountryEntity> = {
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
					case "city":
						findOptions!.order!.city = { cityId: direction };
						break;
					case "country":
						findOptions.order!.country = direction;
						break
					case "countryId":
						findOptions.order!.countryId = direction;
						break
					case "lastUpdate":
						findOptions.order!.lastUpdate = direction;
						break
				}
			})
		}

		const [entities] = await repository.findAndCount(findOptions);

		return entities.map(entity => this.copyCountryEntity(entity));
	}

	public async readCountryCount(): Promise<number> {
		const repository = this.manager.getRepository(CountryEntity);

		return await repository.count();
	}

	public async updateCountry(countryInput: CountryInput): Promise<Country | null> {
		const repository = this.manager.getRepository(CountryEntity);
		const findEntity: CountryEntity | null = await this.findOneCountryEntityByCountryId(countryInput.countryId!, true);

		if (findEntity == null) {
			return null;
		}

		const updateCountryEntity: CountryEntity = this.updateCountryEntity(countryInput, findEntity);
		const entity: CountryEntity = await repository.save(updateCountryEntity);
		const result: CountryEntity | null = await this.findOneCountryEntityByCountryId(entity.countryId, false);

		if (result == null) {
			return null;
		}

		return this.copyCountryEntity(result);
	}

	protected copyCountryEntity(countryEntity: CountryEntity): Country {
		const country: Country = CountryMapping.fromEntity(countryEntity);

		return country;
	}

	protected createCountryEntity(countryInput: CountryInput): CountryEntity {
		const countryEntity: CountryEntity = new CountryEntity();

		return this.updateCountryEntity(countryInput, countryEntity);
	}

	protected async findManyCountryEntityByCountryId(countryId: number, limit: number, from: boolean): Promise<CountryEntity[]> {
		const repository = this.manager.getRepository(CountryEntity);
		let findOptions: FindManyOptions<CountryEntity> = {
			take: limit,
			order: {
				countryId: "ASC"
			}
		};

		if (from) {
			findOptions.where = {
				countryId: MoreThanOrEqual(countryId)
			}
		}
		else {
			findOptions.where = {
				countryId: MoreThan(countryId)
			}
		}

		return await repository.find(findOptions);
	}

	protected async findOneCountryEntityByCountryId(countryId: number, includeCascade: boolean): Promise<CountryEntity | null> {
		const repository = this.manager.getRepository(CountryEntity);
		let findOptions: FindOneOptions<CountryEntity> = {
			order: {
				countryId: "ASC"
			}
		};

		findOptions.where = {
			countryId: Equal(countryId)
		}

		return await repository.findOne(findOptions);
	}

	protected getCountryRelations(): FindOptionsRelations<CountryEntity> {
		return {
		}
	}

	protected updateCountryEntity(countryInput: CountryInput, countryEntity: CountryEntity): CountryEntity {
		return CountryMapping.updateEntity(countryInput, countryEntity);
	}

}
