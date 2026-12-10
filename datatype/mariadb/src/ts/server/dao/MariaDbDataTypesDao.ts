import { DataSource, DeleteResult, EntityManager, Equal, FindManyOptions, FindOneOptions, FindOptionsRelations, MoreThan, MoreThanOrEqual, Raw } from 'typeorm';

import { MariaDbDataTypes, MariaDbDataTypesInput, SortOrder } from '../../model/GraphQLModel.js';

import MariaDbDataTypesEntity from '../entities/MariaDbDataTypesEntity.js';

import MariaDbDataTypesMapping from '../mappings/MariaDbDataTypesMapping.js';

import { IAppContext } from '../AppContext.js';
import IMariaDbDataTypesDao from './IMariaDbDataTypesDao.js';

export default class MariaDbDataTypesDao implements IMariaDbDataTypesDao {
	protected appContext: IAppContext;
	protected dataSource: DataSource;
	protected manager: EntityManager;

	public constructor(appContext: IAppContext, dataSource: DataSource, manager: EntityManager) {
		this.appContext = appContext;
		this.dataSource = dataSource;
		this.manager = manager;
	}

	public async createMariaDbDataTypes(mariaDbDataTypesInput: MariaDbDataTypesInput): Promise<MariaDbDataTypes | null> {
		const repository = this.manager.getRepository(MariaDbDataTypesEntity);
		const mariaDbDataTypesEntity: MariaDbDataTypesEntity = this.createMariaDbDataTypesEntity(mariaDbDataTypesInput);
		const entity: MariaDbDataTypesEntity = await repository.save(mariaDbDataTypesEntity);
		const findEntity: MariaDbDataTypesEntity | null = await this.findOneMariaDbDataTypesEntityById(entity.id, false);

		if (findEntity == null) {
			return null;
		}

		return this.copyMariaDbDataTypesEntity(findEntity);
	}

	public async deleteMariaDbDataTypesById(id: number): Promise<number> {
		const repository = this.manager.getRepository(MariaDbDataTypesEntity);
		const result: DeleteResult = await repository.delete({
			id: Equal(id)
		});

		return result.affected ?? 0;
	}

	public async readMariaDbDataTypesById(id: number): Promise<MariaDbDataTypes | null> {
		const entity: MariaDbDataTypesEntity | null = await this.findOneMariaDbDataTypesEntityById(id, false);

		if (entity == null) {
			return null;
		}

		return this.copyMariaDbDataTypesEntity(entity);
	}

	public async readMariaDbDataTypesByIdPageAfter(id: number, limit: number): Promise<MariaDbDataTypes[]> {

		if (limit > 100) {
			throw new Error("Page Limit exceeded");
		}

		const entities: MariaDbDataTypesEntity[] = await this.findManyMariaDbDataTypesEntityById(id, limit, false);

		return entities.map(entity => this.copyMariaDbDataTypesEntity(entity));
	}

	public async readMariaDbDataTypesByIdPageFrom(id: number, limit: number): Promise<MariaDbDataTypes[]> {

		if (limit > 100) {
			throw new Error("Page Limit exceeded");
		}

		const entities: MariaDbDataTypesEntity[] = await this.findManyMariaDbDataTypesEntityById(id, limit, true);

		return entities.map(entity => this.copyMariaDbDataTypesEntity(entity));
	}

	public async readMariaDbDataTypesByPage(start: number, limit: number, order: SortOrder[]): Promise<MariaDbDataTypes[]> {
		const repository = this.manager.getRepository(MariaDbDataTypesEntity);
		let findOptions: FindManyOptions<MariaDbDataTypesEntity> = {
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
					case "fieldBigint":
						findOptions.order!.fieldBigint = direction;
						break
					case "fieldBinary":
						findOptions.order!.fieldBinary = direction;
						break
					case "fieldBit":
						findOptions.order!.fieldBit = direction;
						break
					case "fieldBlob":
						findOptions.order!.fieldBlob = direction;
						break
					case "fieldBool":
						findOptions.order!.fieldBool = direction;
						break
					case "fieldBoolean":
						findOptions.order!.fieldBoolean = direction;
						break
					case "fieldChar":
						findOptions.order!.fieldChar = direction;
						break
					case "fieldDate":
						findOptions.order!.fieldDate = direction;
						break
					case "fieldDatetime":
						findOptions.order!.fieldDatetime = direction;
						break
					case "fieldDec":
						findOptions.order!.fieldDec = direction;
						break
					case "fieldDecimal":
						findOptions.order!.fieldDecimal = direction;
						break
					case "fieldDouble":
						findOptions.order!.fieldDouble = direction;
						break
					case "fieldDoubleprecision":
						findOptions.order!.fieldDoubleprecision = direction;
						break
					case "fieldEnum":
						findOptions.order!.fieldEnum = direction;
						break
					case "fieldFixed":
						findOptions.order!.fieldFixed = direction;
						break
					case "fieldFloat":
						findOptions.order!.fieldFloat = direction;
						break
					case "fieldGeomcollection":
						findOptions.order!.fieldGeomcollection = direction;
						break
					case "fieldGeometry":
						findOptions.order!.fieldGeometry = direction;
						break
					case "fieldGeometrycollection":
						findOptions.order!.fieldGeometrycollection = direction;
						break
					case "fieldInet4":
						findOptions.order!.fieldInet4 = direction;
						break
					case "fieldInet6":
						findOptions.order!.fieldInet6 = direction;
						break
					case "fieldInt":
						findOptions.order!.fieldInt = direction;
						break
					case "fieldInteger":
						findOptions.order!.fieldInteger = direction;
						break
					case "fieldJson":
						findOptions.order!.fieldJson = direction;
						break
					case "fieldLinestring":
						findOptions.order!.fieldLinestring = direction;
						break
					case "fieldLongblob":
						findOptions.order!.fieldLongblob = direction;
						break
					case "fieldLongtext":
						findOptions.order!.fieldLongtext = direction;
						break
					case "fieldMediumblob":
						findOptions.order!.fieldMediumblob = direction;
						break
					case "fieldMediumint":
						findOptions.order!.fieldMediumint = direction;
						break
					case "fieldMediumtext":
						findOptions.order!.fieldMediumtext = direction;
						break
					case "fieldMultilinestring":
						findOptions.order!.fieldMultilinestring = direction;
						break
					case "fieldMultipoint":
						findOptions.order!.fieldMultipoint = direction;
						break
					case "fieldMultipolygon":
						findOptions.order!.fieldMultipolygon = direction;
						break
					case "fieldNationalchar":
						findOptions.order!.fieldNationalchar = direction;
						break
					case "fieldNationalvarchar":
						findOptions.order!.fieldNationalvarchar = direction;
						break
					case "fieldNchar":
						findOptions.order!.fieldNchar = direction;
						break
					case "fieldNumeric":
						findOptions.order!.fieldNumeric = direction;
						break
					case "fieldNvarchar":
						findOptions.order!.fieldNvarchar = direction;
						break
					case "fieldPoint":
						findOptions.order!.fieldPoint = direction;
						break
					case "fieldPolygon":
						findOptions.order!.fieldPolygon = direction;
						break
					case "fieldReal":
						findOptions.order!.fieldReal = direction;
						break
					case "fieldSet":
						findOptions.order!.fieldSet = direction;
						break
					case "fieldSmallint":
						findOptions.order!.fieldSmallint = direction;
						break
					case "fieldText":
						findOptions.order!.fieldText = direction;
						break
					case "fieldTime":
						findOptions.order!.fieldTime = direction;
						break
					case "fieldTimestamp":
						findOptions.order!.fieldTimestamp = direction;
						break
					case "fieldTinyblob":
						findOptions.order!.fieldTinyblob = direction;
						break
					case "fieldTinyint":
						findOptions.order!.fieldTinyint = direction;
						break
					case "fieldTinytext":
						findOptions.order!.fieldTinytext = direction;
						break
					case "fieldUuid":
						findOptions.order!.fieldUuid = direction;
						break
					case "fieldVarbinary":
						findOptions.order!.fieldVarbinary = direction;
						break
					case "fieldVarchar":
						findOptions.order!.fieldVarchar = direction;
						break
					case "fieldYear":
						findOptions.order!.fieldYear = direction;
						break
					case "id":
						findOptions.order!.id = direction;
						break
				}
			})
		}

		const [entities] = await repository.findAndCount(findOptions);

		return entities.map(entity => this.copyMariaDbDataTypesEntity(entity));
	}

	public async readMariaDbDataTypesCount(): Promise<number> {
		const repository = this.manager.getRepository(MariaDbDataTypesEntity);

		return await repository.count();
	}

	public async updateMariaDbDataTypes(mariaDbDataTypesInput: MariaDbDataTypesInput): Promise<MariaDbDataTypes | null> {
		const repository = this.manager.getRepository(MariaDbDataTypesEntity);
		const findEntity: MariaDbDataTypesEntity | null = await this.findOneMariaDbDataTypesEntityById(mariaDbDataTypesInput.id!, true);

		if (findEntity == null) {
			return null;
		}

		const updateMariaDbDataTypesEntity: MariaDbDataTypesEntity = this.updateMariaDbDataTypesEntity(mariaDbDataTypesInput, findEntity);
		const entity: MariaDbDataTypesEntity = await repository.save(updateMariaDbDataTypesEntity);
		const result: MariaDbDataTypesEntity | null = await this.findOneMariaDbDataTypesEntityById(entity.id, false);

		if (result == null) {
			return null;
		}

		return this.copyMariaDbDataTypesEntity(result);
	}

	protected copyMariaDbDataTypesEntity(mariaDbDataTypesEntity: MariaDbDataTypesEntity): MariaDbDataTypes {
		const mariaDbDataTypes: MariaDbDataTypes = MariaDbDataTypesMapping.fromEntity(mariaDbDataTypesEntity);

		return mariaDbDataTypes;
	}

	protected createMariaDbDataTypesEntity(mariaDbDataTypesInput: MariaDbDataTypesInput): MariaDbDataTypesEntity {
		const mariaDbDataTypesEntity: MariaDbDataTypesEntity = new MariaDbDataTypesEntity();

		mariaDbDataTypesEntity.fieldSet = [];

		return this.updateMariaDbDataTypesEntity(mariaDbDataTypesInput, mariaDbDataTypesEntity);
	}

	protected async findManyMariaDbDataTypesEntityById(id: number, limit: number, from: boolean): Promise<MariaDbDataTypesEntity[]> {
		const repository = this.manager.getRepository(MariaDbDataTypesEntity);
		let findOptions: FindManyOptions<MariaDbDataTypesEntity> = {
			take: limit,
			order: {
				id: "ASC"
			}
		};

		if (from) {
			findOptions.where = {
				id: MoreThanOrEqual(id)
			}
		}
		else {
			findOptions.where = {
				id: MoreThan(id)
			}
		}

		return await repository.find(findOptions);
	}

	protected async findOneMariaDbDataTypesEntityById(id: number, includeCascade: boolean): Promise<MariaDbDataTypesEntity | null> {
		const repository = this.manager.getRepository(MariaDbDataTypesEntity);
		let findOptions: FindOneOptions<MariaDbDataTypesEntity> = {
			order: {
				id: "ASC"
			}
		};

		findOptions.where = {
			id: Equal(id)
		}

		return await repository.findOne(findOptions);
	}

	protected getMariaDbDataTypesRelations(): FindOptionsRelations<MariaDbDataTypesEntity> {
		return {
		}
	}

	protected updateMariaDbDataTypesEntity(mariaDbDataTypesInput: MariaDbDataTypesInput, mariaDbDataTypesEntity: MariaDbDataTypesEntity): MariaDbDataTypesEntity {
		return MariaDbDataTypesMapping.updateEntity(mariaDbDataTypesInput, mariaDbDataTypesEntity);
	}

}
