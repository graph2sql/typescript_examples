import { DataSource, DeleteResult, EntityManager, Equal, FindManyOptions, FindOneOptions, FindOptionsRelations, MoreThan, MoreThanOrEqual, Raw } from 'typeorm';

import { PostgresDataTypes, PostgresDataTypesInput, SortOrder } from '../../model/GraphQLModel.js';

import PostgresDataTypesEntity from '../entities/PostgresDataTypesEntity.js';

import PostgresDataTypesMapping from '../mappings/PostgresDataTypesMapping.js';

import { IAppContext } from '../AppContext.js';
import IPostgresDataTypesDao from './IPostgresDataTypesDao.js';

export default class PostgresDataTypesDao implements IPostgresDataTypesDao {
	protected appContext: IAppContext;
	protected dataSource: DataSource;
	protected manager: EntityManager;

	public constructor(appContext: IAppContext, dataSource: DataSource, manager: EntityManager) {
		this.appContext = appContext;
		this.dataSource = dataSource;
		this.manager = manager;
	}

	public async createPostgresDataTypes(postgresDataTypesInput: PostgresDataTypesInput): Promise<PostgresDataTypes | null> {
		const repository = this.manager.getRepository(PostgresDataTypesEntity);
		const postgresDataTypesEntity: PostgresDataTypesEntity = this.createPostgresDataTypesEntity(postgresDataTypesInput);
		const entity: PostgresDataTypesEntity = await repository.save(postgresDataTypesEntity);
		const findEntity: PostgresDataTypesEntity | null = await this.findOnePostgresDataTypesEntityById(entity.id, false);

		if (findEntity == null) {
			return null;
		}

		return this.copyPostgresDataTypesEntity(findEntity);
	}

	public async deletePostgresDataTypesById(id: number): Promise<number> {
		const repository = this.manager.getRepository(PostgresDataTypesEntity);
		const result: DeleteResult = await repository.delete({
			id: Equal(id)
		});

		return result.affected ?? 0;
	}

	public async readPostgresDataTypesById(id: number): Promise<PostgresDataTypes | null> {
		const entity: PostgresDataTypesEntity | null = await this.findOnePostgresDataTypesEntityById(id, false);

		if (entity == null) {
			return null;
		}

		return this.copyPostgresDataTypesEntity(entity);
	}

	public async readPostgresDataTypesByIdPageAfter(id: number, limit: number): Promise<PostgresDataTypes[]> {

		if (limit > 100) {
			throw new Error("Page Limit exceeded");
		}

		const entities: PostgresDataTypesEntity[] = await this.findManyPostgresDataTypesEntityById(id, limit, false);

		return entities.map(entity => this.copyPostgresDataTypesEntity(entity));
	}

	public async readPostgresDataTypesByIdPageFrom(id: number, limit: number): Promise<PostgresDataTypes[]> {

		if (limit > 100) {
			throw new Error("Page Limit exceeded");
		}

		const entities: PostgresDataTypesEntity[] = await this.findManyPostgresDataTypesEntityById(id, limit, true);

		return entities.map(entity => this.copyPostgresDataTypesEntity(entity));
	}

	public async readPostgresDataTypesByPage(start: number, limit: number, order: SortOrder[]): Promise<PostgresDataTypes[]> {
		const repository = this.manager.getRepository(PostgresDataTypesEntity);
		let findOptions: FindManyOptions<PostgresDataTypesEntity> = {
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
					case "fieldBit":
						findOptions.order!.fieldBit = direction;
						break
					case "fieldBitvarying":
						findOptions.order!.fieldBitvarying = direction;
						break
					case "fieldBool":
						findOptions.order!.fieldBool = direction;
						break
					case "fieldBoolArray":
						findOptions.order!.fieldBoolArray = direction;
						break
					case "fieldBoolean":
						findOptions.order!.fieldBoolean = direction;
						break
					case "fieldBooleanArray":
						findOptions.order!.fieldBooleanArray = direction;
						break
					case "fieldBox":
						findOptions.order!.fieldBox = direction;
						break
					case "fieldBytea":
						findOptions.order!.fieldBytea = direction;
						break
					case "fieldChar":
						findOptions.order!.fieldChar = direction;
						break
					case "fieldCharacter":
						findOptions.order!.fieldCharacter = direction;
						break
					case "fieldCharactervarying":
						findOptions.order!.fieldCharactervarying = direction;
						break
					case "fieldCidr":
						findOptions.order!.fieldCidr = direction;
						break
					case "fieldCircle":
						findOptions.order!.fieldCircle = direction;
						break
					case "fieldDate":
						findOptions.order!.fieldDate = direction;
						break
					case "fieldDecimal":
						findOptions.order!.fieldDecimal = direction;
						break
					case "fieldDoubleprecision":
						findOptions.order!.fieldDoubleprecision = direction;
						break
					case "fieldDoubleprecisionArray":
						findOptions.order!.fieldDoubleprecisionArray = direction;
						break
					case "fieldFloat":
						findOptions.order!.fieldFloat = direction;
						break
					case "fieldFloat4":
						findOptions.order!.fieldFloat4 = direction;
						break
					case "fieldFloat4Array":
						findOptions.order!.fieldFloat4Array = direction;
						break
					case "fieldFloat8":
						findOptions.order!.fieldFloat8 = direction;
						break
					case "fieldFloat8Array":
						findOptions.order!.fieldFloat8Array = direction;
						break
					case "fieldFloatArray":
						findOptions.order!.fieldFloatArray = direction;
						break
					case "fieldInet":
						findOptions.order!.fieldInet = direction;
						break
					case "fieldInt":
						findOptions.order!.fieldInt = direction;
						break
					case "fieldInt2":
						findOptions.order!.fieldInt2 = direction;
						break
					case "fieldInt2Array":
						findOptions.order!.fieldInt2Array = direction;
						break
					case "fieldInt4":
						findOptions.order!.fieldInt4 = direction;
						break
					case "fieldInt4Array":
						findOptions.order!.fieldInt4Array = direction;
						break
					case "fieldInt8":
						findOptions.order!.fieldInt8 = direction;
						break
					case "fieldIntArray":
						findOptions.order!.fieldIntArray = direction;
						break
					case "fieldInteger":
						findOptions.order!.fieldInteger = direction;
						break
					case "fieldIntegerArray":
						findOptions.order!.fieldIntegerArray = direction;
						break
					case "fieldInterval":
						findOptions.order!.fieldInterval = direction;
						break
					case "fieldJson":
						findOptions.order!.fieldJson = direction;
						break
					case "fieldJsonb":
						findOptions.order!.fieldJsonb = direction;
						break
					case "fieldLine":
						findOptions.order!.fieldLine = direction;
						break
					case "fieldLseg":
						findOptions.order!.fieldLseg = direction;
						break
					case "fieldMacaddr":
						findOptions.order!.fieldMacaddr = direction;
						break
					case "fieldMacaddr8":
						findOptions.order!.fieldMacaddr8 = direction;
						break
					case "fieldMoney":
						findOptions.order!.fieldMoney = direction;
						break
					case "fieldNumeric":
						findOptions.order!.fieldNumeric = direction;
						break
					case "fieldPath":
						findOptions.order!.fieldPath = direction;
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
					case "fieldRealArray":
						findOptions.order!.fieldRealArray = direction;
						break
					case "fieldSmallint":
						findOptions.order!.fieldSmallint = direction;
						break
					case "fieldSmallintArray":
						findOptions.order!.fieldSmallintArray = direction;
						break
					case "fieldText":
						findOptions.order!.fieldText = direction;
						break
					case "fieldTextArray":
						findOptions.order!.fieldTextArray = direction;
						break
					case "fieldTime":
						findOptions.order!.fieldTime = direction;
						break
					case "fieldTimestamp":
						findOptions.order!.fieldTimestamp = direction;
						break
					case "fieldTimestamptz":
						findOptions.order!.fieldTimestamptz = direction;
						break
					case "fieldTimestampwithouttimezone":
						findOptions.order!.fieldTimestampwithouttimezone = direction;
						break
					case "fieldTimestampwithtimezone":
						findOptions.order!.fieldTimestampwithtimezone = direction;
						break
					case "fieldTimetz":
						findOptions.order!.fieldTimetz = direction;
						break
					case "fieldTimewithouttimezone":
						findOptions.order!.fieldTimewithouttimezone = direction;
						break
					case "fieldTimewithtimezone":
						findOptions.order!.fieldTimewithtimezone = direction;
						break
					case "fieldTypedEnum":
						findOptions.order!.fieldTypedEnum = direction;
						break
					case "fieldUuid":
						findOptions.order!.fieldUuid = direction;
						break
					case "fieldVarbit":
						findOptions.order!.fieldVarbit = direction;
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

		return entities.map(entity => this.copyPostgresDataTypesEntity(entity));
	}

	public async readPostgresDataTypesCount(): Promise<number> {
		const repository = this.manager.getRepository(PostgresDataTypesEntity);

		return await repository.count();
	}

	public async updatePostgresDataTypes(postgresDataTypesInput: PostgresDataTypesInput): Promise<PostgresDataTypes | null> {
		const repository = this.manager.getRepository(PostgresDataTypesEntity);
		const findEntity: PostgresDataTypesEntity | null = await this.findOnePostgresDataTypesEntityById(postgresDataTypesInput.id!, true);

		if (findEntity == null) {
			return null;
		}

		const updatePostgresDataTypesEntity: PostgresDataTypesEntity = this.updatePostgresDataTypesEntity(postgresDataTypesInput, findEntity);
		const entity: PostgresDataTypesEntity = await repository.save(updatePostgresDataTypesEntity);
		const result: PostgresDataTypesEntity | null = await this.findOnePostgresDataTypesEntityById(entity.id, false);

		if (result == null) {
			return null;
		}

		return this.copyPostgresDataTypesEntity(result);
	}

	protected copyPostgresDataTypesEntity(postgresDataTypesEntity: PostgresDataTypesEntity): PostgresDataTypes {
		const postgresDataTypes: PostgresDataTypes = PostgresDataTypesMapping.fromEntity(postgresDataTypesEntity);

		return postgresDataTypes;
	}

	protected createPostgresDataTypesEntity(postgresDataTypesInput: PostgresDataTypesInput): PostgresDataTypesEntity {
		const postgresDataTypesEntity: PostgresDataTypesEntity = new PostgresDataTypesEntity();

		postgresDataTypesEntity.fieldBoolArray = [];
		postgresDataTypesEntity.fieldBooleanArray = [];
		postgresDataTypesEntity.fieldDoubleprecisionArray = [];
		postgresDataTypesEntity.fieldFloatArray = [];
		postgresDataTypesEntity.fieldFloat4Array = [];
		postgresDataTypesEntity.fieldFloat8Array = [];
		postgresDataTypesEntity.fieldIntArray = [];
		postgresDataTypesEntity.fieldInt2Array = [];
		postgresDataTypesEntity.fieldInt4Array = [];
		postgresDataTypesEntity.fieldIntegerArray = [];
		postgresDataTypesEntity.fieldRealArray = [];
		postgresDataTypesEntity.fieldSmallintArray = [];
		postgresDataTypesEntity.fieldTextArray = [];

		return this.updatePostgresDataTypesEntity(postgresDataTypesInput, postgresDataTypesEntity);
	}

	protected async findManyPostgresDataTypesEntityById(id: number, limit: number, from: boolean): Promise<PostgresDataTypesEntity[]> {
		const repository = this.manager.getRepository(PostgresDataTypesEntity);
		let findOptions: FindManyOptions<PostgresDataTypesEntity> = {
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

	protected async findOnePostgresDataTypesEntityById(id: number, includeCascade: boolean): Promise<PostgresDataTypesEntity | null> {
		const repository = this.manager.getRepository(PostgresDataTypesEntity);
		let findOptions: FindOneOptions<PostgresDataTypesEntity> = {
			order: {
				id: "ASC"
			}
		};

		findOptions.where = {
			id: Equal(id)
		}

		return await repository.findOne(findOptions);
	}

	protected getPostgresDataTypesRelations(): FindOptionsRelations<PostgresDataTypesEntity> {
		return {
		}
	}

	protected updatePostgresDataTypesEntity(postgresDataTypesInput: PostgresDataTypesInput, postgresDataTypesEntity: PostgresDataTypesEntity): PostgresDataTypesEntity {
		return PostgresDataTypesMapping.updateEntity(postgresDataTypesInput, postgresDataTypesEntity);
	}

}
