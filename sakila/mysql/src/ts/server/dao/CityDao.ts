import { DataSource, DeleteResult, EntityManager, Equal, FindManyOptions, FindOneOptions, FindOptionsRelations, MoreThan, MoreThanOrEqual, Raw } from 'typeorm';

import { City, CityInput, CountryRefInput, SortOrder } from '../../model/GraphQLModel.js';

import CityEntity from '../entities/CityEntity.js';
import CountryEntity from '../entities/CountryEntity.js';

import CityMapping from '../mappings/CityMapping.js';

import { IAppContext } from '../AppContext.js';
import ICityDao from './ICityDao.js';

export default class CityDao implements ICityDao {
	protected appContext: IAppContext;
	protected dataSource: DataSource;
	protected manager: EntityManager;

	public constructor(appContext: IAppContext, dataSource: DataSource, manager: EntityManager) {
		this.appContext = appContext;
		this.dataSource = dataSource;
		this.manager = manager;
	}

	public async createCity(cityInput: CityInput): Promise<City | null> {
		const repository = this.manager.getRepository(CityEntity);
		const cityEntity: CityEntity = this.createCityEntity(cityInput);
		const entity: CityEntity = await repository.save(cityEntity);
		const findEntity: CityEntity | null = await this.findOneCityEntityByCityId(entity.cityId, false);

		if (findEntity == null) {
			return null;
		}

		return this.copyCityEntity(findEntity);
	}

	public async deleteCityByCityId(cityId: number): Promise<number> {
		const repository = this.manager.getRepository(CityEntity);
		const result: DeleteResult = await repository.delete({
			cityId: Equal(cityId)
		});

		return result.affected ?? 0;
	}

	public async deleteCityByCountryId(countryId: CountryRefInput): Promise<number> {
		const repository = this.manager.getRepository(CityEntity);
		const result: DeleteResult = await repository.delete({
			countryId: Equal(countryId.countryId)
		});

		return result.affected ?? 0;
	}

	public async readCityByCityId(cityId: number): Promise<City | null> {
		const entity: CityEntity | null = await this.findOneCityEntityByCityId(cityId, false);

		if (entity == null) {
			return null;
		}

		return this.copyCityEntity(entity);
	}

	public async readCityByCityIdPageAfter(cityId: number, limit: number): Promise<City[]> {

		if (limit > 100) {
			throw new Error("Page Limit exceeded");
		}

		const entities: CityEntity[] = await this.findManyCityEntityByCityId(cityId, limit, false);

		return entities.map(entity => this.copyCityEntity(entity));
	}

	public async readCityByCityIdPageFrom(cityId: number, limit: number): Promise<City[]> {

		if (limit > 100) {
			throw new Error("Page Limit exceeded");
		}

		const entities: CityEntity[] = await this.findManyCityEntityByCityId(cityId, limit, true);

		return entities.map(entity => this.copyCityEntity(entity));
	}

	public async readCityByCountryIdPageAfter(countryId: CountryRefInput, limit: number): Promise<City[]> {

		if (limit > 100) {
			throw new Error("Page Limit exceeded");
		}

		const entities: CityEntity[] = await this.findManyCityEntityByCountryId(countryId, limit, false);

		return entities.map(entity => this.copyCityEntity(entity));
	}

	public async readCityByCountryIdPageFrom(countryId: CountryRefInput, limit: number): Promise<City[]> {

		if (limit > 100) {
			throw new Error("Page Limit exceeded");
		}

		const entities: CityEntity[] = await this.findManyCityEntityByCountryId(countryId, limit, true);

		return entities.map(entity => this.copyCityEntity(entity));
	}

	public async readCityByPage(start: number, limit: number, order: SortOrder[]): Promise<City[]> {
		const repository = this.manager.getRepository(CityEntity);
		let findOptions: FindManyOptions<CityEntity> = {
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
						findOptions!.order!.address = { addressId: direction };
						break;
					case "city":
						findOptions.order!.city = direction;
						break
					case "cityId":
						findOptions.order!.cityId = direction;
						break
					case "countryId":
						findOptions!.order!.countryId = { countryId: direction };
						break;
					case "lastUpdate":
						findOptions.order!.lastUpdate = direction;
						break
				}
			})
		}

		const [entities] = await repository.findAndCount(findOptions);

		return entities.map(entity => this.copyCityEntity(entity));
	}

	public async readCityCount(): Promise<number> {
		const repository = this.manager.getRepository(CityEntity);

		return await repository.count();
	}

	public async updateCity(cityInput: CityInput): Promise<City | null> {
		const repository = this.manager.getRepository(CityEntity);
		const findEntity: CityEntity | null = await this.findOneCityEntityByCityId(cityInput.cityId!, true);

		if (findEntity == null) {
			return null;
		}

		const updateCityEntity: CityEntity = this.updateCityEntity(cityInput, findEntity);
		const entity: CityEntity = await repository.save(updateCityEntity);
		const result: CityEntity | null = await this.findOneCityEntityByCityId(entity.cityId, false);

		if (result == null) {
			return null;
		}

		return this.copyCityEntity(result);
	}

	protected copyCityEntity(cityEntity: CityEntity): City {
		const city: City = CityMapping.fromEntity(cityEntity);

		return city;
	}

	protected createCityEntity(cityInput: CityInput): CityEntity {
		const cityEntity: CityEntity = new CityEntity();

		return this.updateCityEntity(cityInput, cityEntity);
	}

	protected async findManyCityEntityByCityId(cityId: number, limit: number, from: boolean): Promise<CityEntity[]> {
		const repository = this.manager.getRepository(CityEntity);
		let findOptions: FindManyOptions<CityEntity> = {
			take: limit,
			order: {
				cityId: "ASC"
			}
		};

		if (from) {
			findOptions.where = {
				cityId: MoreThanOrEqual(cityId)
			}
		}
		else {
			findOptions.where = {
				cityId: MoreThan(cityId)
			}
		}

		return await repository.find(findOptions);
	}

	protected async findManyCityEntityByCountryId(countryId: CountryRefInput, limit: number, from: boolean): Promise<CityEntity[]> {
		const repository = this.manager.getRepository(CityEntity);
		let findOptions: FindManyOptions<CityEntity> = {
			take: limit,
			order: {
				countryId: { countryId: "ASC" }
			}
		};

		if (from) {
			findOptions.where = {
				countryId: MoreThanOrEqual(countryId.countryId)
			}
		}
		else {
			findOptions.where = {
				countryId: MoreThan(countryId.countryId)
			}
		}

		return await repository.find(findOptions);
	}

	protected async findOneCityEntityByCityId(cityId: number, includeCascade: boolean): Promise<CityEntity | null> {
		const repository = this.manager.getRepository(CityEntity);
		let findOptions: FindOneOptions<CityEntity> = {
			order: {
				cityId: "ASC"
			}
		};

		findOptions.where = {
			cityId: Equal(cityId)
		}

		return await repository.findOne(findOptions);
	}

	protected getCityRelations(): FindOptionsRelations<CityEntity> {
		return {
		}
	}

	protected updateCityEntity(cityInput: CityInput, cityEntity: CityEntity): CityEntity {
		return CityMapping.updateEntity(cityInput, cityEntity);
	}

}
