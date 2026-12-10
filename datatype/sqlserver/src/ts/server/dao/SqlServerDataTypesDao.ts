import { DataSource, DeleteResult, EntityManager, Equal, FindManyOptions, FindOneOptions, FindOptionsRelations, MoreThan, MoreThanOrEqual, Raw } from 'typeorm';

import { SortOrder, SqlServerDataTypes, SqlServerDataTypesInput } from '../../model/GraphQLModel.js';

import SqlServerDataTypesEntity from '../entities/SqlServerDataTypesEntity.js';

import SqlServerDataTypesMapping from '../mappings/SqlServerDataTypesMapping.js';

import { IAppContext } from '../AppContext.js';
import ISqlServerDataTypesDao from './ISqlServerDataTypesDao.js';

export default class SqlServerDataTypesDao implements ISqlServerDataTypesDao {
	protected appContext: IAppContext;
	protected dataSource: DataSource;
	protected manager: EntityManager;

	public constructor(appContext: IAppContext, dataSource: DataSource, manager: EntityManager) {
		this.appContext = appContext;
		this.dataSource = dataSource;
		this.manager = manager;
	}

	public async createSqlServerDataTypes(sqlServerDataTypesInput: SqlServerDataTypesInput): Promise<SqlServerDataTypes | null> {
		const repository = this.manager.getRepository(SqlServerDataTypesEntity);
		const sqlServerDataTypesEntity: SqlServerDataTypesEntity = this.createSqlServerDataTypesEntity(sqlServerDataTypesInput);
		const entity: SqlServerDataTypesEntity = await repository.save(sqlServerDataTypesEntity);
		const findEntity: SqlServerDataTypesEntity | null = await this.findOneSqlServerDataTypesEntityById(entity.id, false);

		if (findEntity == null) {
			return null;
		}

		return this.copySqlServerDataTypesEntity(findEntity);
	}

	public async deleteSqlServerDataTypesById(id: number): Promise<number> {
		const repository = this.manager.getRepository(SqlServerDataTypesEntity);
		const result: DeleteResult = await repository.delete({
			id: Equal(id)
		});

		return result.affected ?? 0;
	}

	public async readSqlServerDataTypesById(id: number): Promise<SqlServerDataTypes | null> {
		const entity: SqlServerDataTypesEntity | null = await this.findOneSqlServerDataTypesEntityById(id, false);

		if (entity == null) {
			return null;
		}

		return this.copySqlServerDataTypesEntity(entity);
	}

	public async readSqlServerDataTypesByIdPageAfter(id: number, limit: number): Promise<SqlServerDataTypes[]> {

		if (limit > 100) {
			throw new Error("Page Limit exceeded");
		}

		const entities: SqlServerDataTypesEntity[] = await this.findManySqlServerDataTypesEntityById(id, limit, false);

		return entities.map(entity => this.copySqlServerDataTypesEntity(entity));
	}

	public async readSqlServerDataTypesByIdPageFrom(id: number, limit: number): Promise<SqlServerDataTypes[]> {

		if (limit > 100) {
			throw new Error("Page Limit exceeded");
		}

		const entities: SqlServerDataTypesEntity[] = await this.findManySqlServerDataTypesEntityById(id, limit, true);

		return entities.map(entity => this.copySqlServerDataTypesEntity(entity));
	}

	public async readSqlServerDataTypesByPage(start: number, limit: number, order: SortOrder[]): Promise<SqlServerDataTypes[]> {
		const repository = this.manager.getRepository(SqlServerDataTypesEntity);
		let findOptions: FindManyOptions<SqlServerDataTypesEntity> = {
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
					case "fieldChar":
						findOptions.order!.fieldChar = direction;
						break
					case "fieldDate":
						findOptions.order!.fieldDate = direction;
						break
					case "fieldDatetime":
						findOptions.order!.fieldDatetime = direction;
						break
					case "fieldDatetime2":
						findOptions.order!.fieldDatetime2 = direction;
						break
					case "fieldDatetimeoffset":
						findOptions.order!.fieldDatetimeoffset = direction;
						break
					case "fieldDec":
						findOptions.order!.fieldDec = direction;
						break
					case "fieldDecimal":
						findOptions.order!.fieldDecimal = direction;
						break
					case "fieldFloat":
						findOptions.order!.fieldFloat = direction;
						break
					case "fieldGeography":
						findOptions.order!.fieldGeography = direction;
						break
					case "fieldGeometry":
						findOptions.order!.fieldGeometry = direction;
						break
					case "fieldHierarchyid":
						findOptions.order!.fieldHierarchyid = direction;
						break
					case "fieldImage":
						findOptions.order!.fieldImage = direction;
						break
					case "fieldInt":
						findOptions.order!.fieldInt = direction;
						break
					case "fieldMoney":
						findOptions.order!.fieldMoney = direction;
						break
					case "fieldNchar":
						findOptions.order!.fieldNchar = direction;
						break
					case "fieldNtext":
						findOptions.order!.fieldNtext = direction;
						break
					case "fieldNumeric":
						findOptions.order!.fieldNumeric = direction;
						break
					case "fieldNvarchar":
						findOptions.order!.fieldNvarchar = direction;
						break
					case "fieldReal":
						findOptions.order!.fieldReal = direction;
						break
					case "fieldRowversion":
						findOptions.order!.fieldRowversion = direction;
						break
					case "fieldSmalldatetime":
						findOptions.order!.fieldSmalldatetime = direction;
						break
					case "fieldSmallint":
						findOptions.order!.fieldSmallint = direction;
						break
					case "fieldSmallmoney":
						findOptions.order!.fieldSmallmoney = direction;
						break
					case "fieldSqlVariant":
						findOptions.order!.fieldSqlVariant = direction;
						break
					case "fieldText":
						findOptions.order!.fieldText = direction;
						break
					case "fieldTime":
						findOptions.order!.fieldTime = direction;
						break
					case "fieldTinyint":
						findOptions.order!.fieldTinyint = direction;
						break
					case "fieldUniqueidentifier":
						findOptions.order!.fieldUniqueidentifier = direction;
						break
					case "fieldVarbinary":
						findOptions.order!.fieldVarbinary = direction;
						break
					case "fieldVarchar":
						findOptions.order!.fieldVarchar = direction;
						break
					case "fieldXml":
						findOptions.order!.fieldXml = direction;
						break
					case "id":
						findOptions.order!.id = direction;
						break
				}
			})
		}

		const [entities] = await repository.findAndCount(findOptions);

		return entities.map(entity => this.copySqlServerDataTypesEntity(entity));
	}

	public async readSqlServerDataTypesCount(): Promise<number> {
		const repository = this.manager.getRepository(SqlServerDataTypesEntity);

		return await repository.count();
	}

	public async updateSqlServerDataTypes(sqlServerDataTypesInput: SqlServerDataTypesInput): Promise<SqlServerDataTypes | null> {
		const repository = this.manager.getRepository(SqlServerDataTypesEntity);
		const findEntity: SqlServerDataTypesEntity | null = await this.findOneSqlServerDataTypesEntityById(sqlServerDataTypesInput.id!, true);

		if (findEntity == null) {
			return null;
		}

		const updateSqlServerDataTypesEntity: SqlServerDataTypesEntity = this.updateSqlServerDataTypesEntity(sqlServerDataTypesInput, findEntity);
		const entity: SqlServerDataTypesEntity = await repository.save(updateSqlServerDataTypesEntity);
		const result: SqlServerDataTypesEntity | null = await this.findOneSqlServerDataTypesEntityById(entity.id, false);

		if (result == null) {
			return null;
		}

		return this.copySqlServerDataTypesEntity(result);
	}

	protected copySqlServerDataTypesEntity(sqlServerDataTypesEntity: SqlServerDataTypesEntity): SqlServerDataTypes {
		const sqlServerDataTypes: SqlServerDataTypes = SqlServerDataTypesMapping.fromEntity(sqlServerDataTypesEntity);

		return sqlServerDataTypes;
	}

	protected createSqlServerDataTypesEntity(sqlServerDataTypesInput: SqlServerDataTypesInput): SqlServerDataTypesEntity {
		const sqlServerDataTypesEntity: SqlServerDataTypesEntity = new SqlServerDataTypesEntity();

		return this.updateSqlServerDataTypesEntity(sqlServerDataTypesInput, sqlServerDataTypesEntity);
	}

	protected async findManySqlServerDataTypesEntityById(id: number, limit: number, from: boolean): Promise<SqlServerDataTypesEntity[]> {
		const repository = this.manager.getRepository(SqlServerDataTypesEntity);
		let findOptions: FindManyOptions<SqlServerDataTypesEntity> = {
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

	protected async findOneSqlServerDataTypesEntityById(id: number, includeCascade: boolean): Promise<SqlServerDataTypesEntity | null> {
		const repository = this.manager.getRepository(SqlServerDataTypesEntity);
		let findOptions: FindOneOptions<SqlServerDataTypesEntity> = {
			order: {
				id: "ASC"
			}
		};

		findOptions.where = {
			id: Equal(id)
		}

		return await repository.findOne(findOptions);
	}

	protected getSqlServerDataTypesRelations(): FindOptionsRelations<SqlServerDataTypesEntity> {
		return {
		}
	}

	protected updateSqlServerDataTypesEntity(sqlServerDataTypesInput: SqlServerDataTypesInput, sqlServerDataTypesEntity: SqlServerDataTypesEntity): SqlServerDataTypesEntity {
		return SqlServerDataTypesMapping.updateEntity(sqlServerDataTypesInput, sqlServerDataTypesEntity);
	}

}
