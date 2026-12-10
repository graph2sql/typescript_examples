import { DataSource, DeleteResult, EntityManager, Equal, FindManyOptions, FindOneOptions, FindOptionsRelations, MoreThan, MoreThanOrEqual, Raw } from 'typeorm';

import { MySqlDataTypes, MySqlDataTypesInput, SortOrder } from '../../model/GraphQLModel.js';

import MySqlDataTypesEntity from '../entities/MySqlDataTypesEntity.js';

import MySqlDataTypesMapping from '../mappings/MySqlDataTypesMapping.js';

import { IAppContext } from '../AppContext.js';
import IMySqlDataTypesDao from './IMySqlDataTypesDao.js';

export default class MySqlDataTypesDao implements IMySqlDataTypesDao {
	protected appContext: IAppContext;
	protected dataSource: DataSource;
	protected manager: EntityManager;

	public constructor(appContext: IAppContext, dataSource: DataSource, manager: EntityManager) {
		this.appContext = appContext;
		this.dataSource = dataSource;
		this.manager = manager;
	}

	public async createMySqlDataTypes(mySqlDataTypesInput: MySqlDataTypesInput): Promise<MySqlDataTypes | null> {
		const repository = this.manager.getRepository(MySqlDataTypesEntity);
		const mySqlDataTypesEntity: MySqlDataTypesEntity = this.createMySqlDataTypesEntity(mySqlDataTypesInput);
		const entity: MySqlDataTypesEntity = await repository.save(mySqlDataTypesEntity);
		const findEntity: MySqlDataTypesEntity | null = await this.findOneMySqlDataTypesEntityById(entity.id, false);

		if (findEntity == null) {
			return null;
		}

		return this.copyMySqlDataTypesEntity(findEntity);
	}

	public async deleteMySqlDataTypesById(id: number): Promise<number> {
		const repository = this.manager.getRepository(MySqlDataTypesEntity);
		const result: DeleteResult = await repository.delete({
			id: Equal(id)
		});

		return result.affected ?? 0;
	}

	public async readMySqlDataTypesById(id: number): Promise<MySqlDataTypes | null> {
		const entity: MySqlDataTypesEntity | null = await this.findOneMySqlDataTypesEntityById(id, false);

		if (entity == null) {
			return null;
		}

		return this.copyMySqlDataTypesEntity(entity);
	}

	public async readMySqlDataTypesByIdPageAfter(id: number, limit: number): Promise<MySqlDataTypes[]> {

		if (limit > 100) {
			throw new Error("Page Limit exceeded");
		}

		const entities: MySqlDataTypesEntity[] = await this.findManyMySqlDataTypesEntityById(id, limit, false);

		return entities.map(entity => this.copyMySqlDataTypesEntity(entity));
	}

	public async readMySqlDataTypesByIdPageFrom(id: number, limit: number): Promise<MySqlDataTypes[]> {

		if (limit > 100) {
			throw new Error("Page Limit exceeded");
		}

		const entities: MySqlDataTypesEntity[] = await this.findManyMySqlDataTypesEntityById(id, limit, true);

		return entities.map(entity => this.copyMySqlDataTypesEntity(entity));
	}

	public async readMySqlDataTypesByPage(start: number, limit: number, order: SortOrder[]): Promise<MySqlDataTypes[]> {
		const repository = this.manager.getRepository(MySqlDataTypesEntity);
		let findOptions: FindManyOptions<MySqlDataTypesEntity> = {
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

		return entities.map(entity => this.copyMySqlDataTypesEntity(entity));
	}

	public async readMySqlDataTypesCount(): Promise<number> {
		const repository = this.manager.getRepository(MySqlDataTypesEntity);

		return await repository.count();
	}

	public async updateMySqlDataTypes(mySqlDataTypesInput: MySqlDataTypesInput): Promise<MySqlDataTypes | null> {
		const repository = this.manager.getRepository(MySqlDataTypesEntity);
		const findEntity: MySqlDataTypesEntity | null = await this.findOneMySqlDataTypesEntityById(mySqlDataTypesInput.id!, true);

		if (findEntity == null) {
			return null;
		}

		const updateMySqlDataTypesEntity: MySqlDataTypesEntity = this.updateMySqlDataTypesEntity(mySqlDataTypesInput, findEntity);
		const entity: MySqlDataTypesEntity = await repository.save(updateMySqlDataTypesEntity);
		const result: MySqlDataTypesEntity | null = await this.findOneMySqlDataTypesEntityById(entity.id, false);

		if (result == null) {
			return null;
		}

		return this.copyMySqlDataTypesEntity(result);
	}

	protected copyMySqlDataTypesEntity(mySqlDataTypesEntity: MySqlDataTypesEntity): MySqlDataTypes {
		const mySqlDataTypes: MySqlDataTypes = MySqlDataTypesMapping.fromEntity(mySqlDataTypesEntity);

		return mySqlDataTypes;
	}

	protected createMySqlDataTypesEntity(mySqlDataTypesInput: MySqlDataTypesInput): MySqlDataTypesEntity {
		const mySqlDataTypesEntity: MySqlDataTypesEntity = new MySqlDataTypesEntity();

		mySqlDataTypesEntity.fieldSet = [];

		return this.updateMySqlDataTypesEntity(mySqlDataTypesInput, mySqlDataTypesEntity);
	}

	protected async findManyMySqlDataTypesEntityById(id: number, limit: number, from: boolean): Promise<MySqlDataTypesEntity[]> {
		const repository = this.manager.getRepository(MySqlDataTypesEntity);
		let findOptions: FindManyOptions<MySqlDataTypesEntity> = {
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

	protected async findOneMySqlDataTypesEntityById(id: number, includeCascade: boolean): Promise<MySqlDataTypesEntity | null> {
		const repository = this.manager.getRepository(MySqlDataTypesEntity);
		let findOptions: FindOneOptions<MySqlDataTypesEntity> = {
			order: {
				id: "ASC"
			}
		};

		findOptions.where = {
			id: Equal(id)
		}

		return await repository.findOne(findOptions);
	}

	protected getMySqlDataTypesRelations(): FindOptionsRelations<MySqlDataTypesEntity> {
		return {
		}
	}

	protected updateMySqlDataTypesEntity(mySqlDataTypesInput: MySqlDataTypesInput, mySqlDataTypesEntity: MySqlDataTypesEntity): MySqlDataTypesEntity {
		return MySqlDataTypesMapping.updateEntity(mySqlDataTypesInput, mySqlDataTypesEntity);
	}

}
