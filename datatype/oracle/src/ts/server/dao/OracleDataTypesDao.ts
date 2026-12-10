import { DataSource, DeleteResult, EntityManager, Equal, FindManyOptions, FindOneOptions, FindOptionsRelations, MoreThan, MoreThanOrEqual, Raw } from 'typeorm';

import { OracleDataTypes, OracleDataTypesInput, SortOrder } from '../../model/GraphQLModel.js';

import OracleDataTypesEntity from '../entities/OracleDataTypesEntity.js';

import OracleDataTypesMapping from '../mappings/OracleDataTypesMapping.js';

import { IAppContext } from '../AppContext.js';
import IOracleDataTypesDao from './IOracleDataTypesDao.js';

export default class OracleDataTypesDao implements IOracleDataTypesDao {
	protected appContext: IAppContext;
	protected dataSource: DataSource;
	protected manager: EntityManager;

	public constructor(appContext: IAppContext, dataSource: DataSource, manager: EntityManager) {
		this.appContext = appContext;
		this.dataSource = dataSource;
		this.manager = manager;
	}

	public async createOracleDataTypes(oracleDataTypesInput: OracleDataTypesInput): Promise<OracleDataTypes | null> {
		const repository = this.manager.getRepository(OracleDataTypesEntity);
		const oracleDataTypesEntity: OracleDataTypesEntity = this.createOracleDataTypesEntity(oracleDataTypesInput);
		const entity: OracleDataTypesEntity = await repository.save(oracleDataTypesEntity);
		const findEntity: OracleDataTypesEntity | null = await this.findOneOracleDataTypesEntityById(entity.id, false);

		if (findEntity == null) {
			return null;
		}

		return this.copyOracleDataTypesEntity(findEntity);
	}

	public async deleteOracleDataTypesById(id: number): Promise<number> {
		const repository = this.manager.getRepository(OracleDataTypesEntity);
		const result: DeleteResult = await repository.delete({
			id: Equal(id)
		});

		return result.affected ?? 0;
	}

	public async readOracleDataTypesById(id: number): Promise<OracleDataTypes | null> {
		const entity: OracleDataTypesEntity | null = await this.findOneOracleDataTypesEntityById(id, false);

		if (entity == null) {
			return null;
		}

		return this.copyOracleDataTypesEntity(entity);
	}

	public async readOracleDataTypesByIdPageAfter(id: number, limit: number): Promise<OracleDataTypes[]> {

		if (limit > 100) {
			throw new Error("Page Limit exceeded");
		}

		const entities: OracleDataTypesEntity[] = await this.findManyOracleDataTypesEntityById(id, limit, false);

		return entities.map(entity => this.copyOracleDataTypesEntity(entity));
	}

	public async readOracleDataTypesByIdPageFrom(id: number, limit: number): Promise<OracleDataTypes[]> {

		if (limit > 100) {
			throw new Error("Page Limit exceeded");
		}

		const entities: OracleDataTypesEntity[] = await this.findManyOracleDataTypesEntityById(id, limit, true);

		return entities.map(entity => this.copyOracleDataTypesEntity(entity));
	}

	public async readOracleDataTypesByPage(start: number, limit: number, order: SortOrder[]): Promise<OracleDataTypes[]> {
		const repository = this.manager.getRepository(OracleDataTypesEntity);
		let findOptions: FindManyOptions<OracleDataTypesEntity> = {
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
					case "fieldBlob":
						findOptions.order!.fieldBlob = direction;
						break
					case "fieldBoolean":
						findOptions.order!.fieldBoolean = direction;
						break
					case "fieldChar":
						findOptions.order!.fieldChar = direction;
						break
					case "fieldClob":
						findOptions.order!.fieldClob = direction;
						break
					case "fieldDate":
						findOptions.order!.fieldDate = direction;
						break
					case "fieldDec":
						findOptions.order!.fieldDec = direction;
						break
					case "fieldDecimal":
						findOptions.order!.fieldDecimal = direction;
						break
					case "fieldDoublePrecision":
						findOptions.order!.fieldDoublePrecision = direction;
						break
					case "fieldFloat":
						findOptions.order!.fieldFloat = direction;
						break
					case "fieldInt":
						findOptions.order!.fieldInt = direction;
						break
					case "fieldInteger":
						findOptions.order!.fieldInteger = direction;
						break
					case "fieldLongRaw":
						findOptions.order!.fieldLongRaw = direction;
						break
					case "fieldNChar":
						findOptions.order!.fieldNChar = direction;
						break
					case "fieldNClob":
						findOptions.order!.fieldNClob = direction;
						break
					case "fieldNumber":
						findOptions.order!.fieldNumber = direction;
						break
					case "fieldNumeric":
						findOptions.order!.fieldNumeric = direction;
						break
					case "fieldNVarChar2":
						findOptions.order!.fieldNVarChar2 = direction;
						break
					case "fieldRaw":
						findOptions.order!.fieldRaw = direction;
						break
					case "fieldReal":
						findOptions.order!.fieldReal = direction;
						break
					case "fieldSmallInt":
						findOptions.order!.fieldSmallInt = direction;
						break
					case "fieldTimestamp":
						findOptions.order!.fieldTimestamp = direction;
						break
					case "fieldTimestampWithLocalTimeZone":
						findOptions.order!.fieldTimestampWithLocalTimeZone = direction;
						break
					case "fieldTimestampWithTimeZone":
						findOptions.order!.fieldTimestampWithTimeZone = direction;
						break
					case "fieldVarChar2":
						findOptions.order!.fieldVarChar2 = direction;
						break
					case "id":
						findOptions.order!.id = direction;
						break
				}
			})
		}

		const [entities] = await repository.findAndCount(findOptions);

		return entities.map(entity => this.copyOracleDataTypesEntity(entity));
	}

	public async readOracleDataTypesCount(): Promise<number> {
		const repository = this.manager.getRepository(OracleDataTypesEntity);

		return await repository.count();
	}

	public async updateOracleDataTypes(oracleDataTypesInput: OracleDataTypesInput): Promise<OracleDataTypes | null> {
		const repository = this.manager.getRepository(OracleDataTypesEntity);
		const findEntity: OracleDataTypesEntity | null = await this.findOneOracleDataTypesEntityById(oracleDataTypesInput.id!, true);

		if (findEntity == null) {
			return null;
		}

		const updateOracleDataTypesEntity: OracleDataTypesEntity = this.updateOracleDataTypesEntity(oracleDataTypesInput, findEntity);
		const entity: OracleDataTypesEntity = await repository.save(updateOracleDataTypesEntity);
		const result: OracleDataTypesEntity | null = await this.findOneOracleDataTypesEntityById(entity.id, false);

		if (result == null) {
			return null;
		}

		return this.copyOracleDataTypesEntity(result);
	}

	protected copyOracleDataTypesEntity(oracleDataTypesEntity: OracleDataTypesEntity): OracleDataTypes {
		const oracleDataTypes: OracleDataTypes = OracleDataTypesMapping.fromEntity(oracleDataTypesEntity);

		return oracleDataTypes;
	}

	protected createOracleDataTypesEntity(oracleDataTypesInput: OracleDataTypesInput): OracleDataTypesEntity {
		const oracleDataTypesEntity: OracleDataTypesEntity = new OracleDataTypesEntity();

		return this.updateOracleDataTypesEntity(oracleDataTypesInput, oracleDataTypesEntity);
	}

	protected async findManyOracleDataTypesEntityById(id: number, limit: number, from: boolean): Promise<OracleDataTypesEntity[]> {
		const repository = this.manager.getRepository(OracleDataTypesEntity);
		let findOptions: FindManyOptions<OracleDataTypesEntity> = {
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

	protected async findOneOracleDataTypesEntityById(id: number, includeCascade: boolean): Promise<OracleDataTypesEntity | null> {
		const repository = this.manager.getRepository(OracleDataTypesEntity);
		let findOptions: FindOneOptions<OracleDataTypesEntity> = {
			order: {
				id: "ASC"
			}
		};

		findOptions.where = {
			id: Equal(id)
		}

		return await repository.findOne(findOptions);
	}

	protected getOracleDataTypesRelations(): FindOptionsRelations<OracleDataTypesEntity> {
		return {
		}
	}

	protected updateOracleDataTypesEntity(oracleDataTypesInput: OracleDataTypesInput, oracleDataTypesEntity: OracleDataTypesEntity): OracleDataTypesEntity {
		return OracleDataTypesMapping.updateEntity(oracleDataTypesInput, oracleDataTypesEntity);
	}

}
