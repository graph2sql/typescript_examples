import { DataSource, DeleteResult, EntityManager, Equal, FindManyOptions, FindOneOptions, FindOptionsRelations, MoreThan, MoreThanOrEqual, Raw } from 'typeorm';

import { SortOrder, SqLite3DataTypes, SqLite3DataTypesInput } from '../../model/GraphQLModel.js';

import SqLite3DataTypesEntity from '../entities/SqLite3DataTypesEntity.js';

import SqLite3DataTypesMapping from '../mappings/SqLite3DataTypesMapping.js';

import { IAppContext } from '../AppContext.js';
import ISqLite3DataTypesDao from './ISqLite3DataTypesDao.js';

export default class SqLite3DataTypesDao implements ISqLite3DataTypesDao {
	protected appContext: IAppContext;
	protected dataSource: DataSource;
	protected manager: EntityManager;

	public constructor(appContext: IAppContext, dataSource: DataSource, manager: EntityManager) {
		this.appContext = appContext;
		this.dataSource = dataSource;
		this.manager = manager;
	}

	public async createSqLite3DataTypes(sqLite3DataTypesInput: SqLite3DataTypesInput): Promise<SqLite3DataTypes | null> {
		const repository = this.manager.getRepository(SqLite3DataTypesEntity);
		const sqLite3DataTypesEntity: SqLite3DataTypesEntity = this.createSqLite3DataTypesEntity(sqLite3DataTypesInput);
		const entity: SqLite3DataTypesEntity = await repository.save(sqLite3DataTypesEntity);
		const findEntity: SqLite3DataTypesEntity | null = await this.findOneSqLite3DataTypesEntityById(entity.id, false);

		if (findEntity == null) {
			return null;
		}

		return this.copySqLite3DataTypesEntity(findEntity);
	}

	public async deleteSqLite3DataTypesById(id: number): Promise<number> {
		const repository = this.manager.getRepository(SqLite3DataTypesEntity);
		const result: DeleteResult = await repository.delete({
			id: Equal(id)
		});

		return result.affected ?? 0;
	}

	public async readSqLite3DataTypesById(id: number): Promise<SqLite3DataTypes | null> {
		const entity: SqLite3DataTypesEntity | null = await this.findOneSqLite3DataTypesEntityById(id, false);

		if (entity == null) {
			return null;
		}

		return this.copySqLite3DataTypesEntity(entity);
	}

	public async readSqLite3DataTypesByIdPageAfter(id: number, limit: number): Promise<SqLite3DataTypes[]> {

		if (limit > 100) {
			throw new Error("Page Limit exceeded");
		}

		const entities: SqLite3DataTypesEntity[] = await this.findManySqLite3DataTypesEntityById(id, limit, false);

		return entities.map(entity => this.copySqLite3DataTypesEntity(entity));
	}

	public async readSqLite3DataTypesByIdPageFrom(id: number, limit: number): Promise<SqLite3DataTypes[]> {

		if (limit > 100) {
			throw new Error("Page Limit exceeded");
		}

		const entities: SqLite3DataTypesEntity[] = await this.findManySqLite3DataTypesEntityById(id, limit, true);

		return entities.map(entity => this.copySqLite3DataTypesEntity(entity));
	}

	public async readSqLite3DataTypesByPage(start: number, limit: number, order: SortOrder[]): Promise<SqLite3DataTypes[]> {
		const repository = this.manager.getRepository(SqLite3DataTypesEntity);
		let findOptions: FindManyOptions<SqLite3DataTypesEntity> = {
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
					case "fieldBlob":
						findOptions.order!.fieldBlob = direction;
						break
					case "fieldBoolean":
						findOptions.order!.fieldBoolean = direction;
						break
					case "fieldCharacter":
						findOptions.order!.fieldCharacter = direction;
						break
					case "fieldClob":
						findOptions.order!.fieldClob = direction;
						break
					case "fieldDate":
						findOptions.order!.fieldDate = direction;
						break
					case "fieldDatetime":
						findOptions.order!.fieldDatetime = direction;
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
					case "fieldFloat":
						findOptions.order!.fieldFloat = direction;
						break
					case "fieldInt":
						findOptions.order!.fieldInt = direction;
						break
					case "fieldInt2":
						findOptions.order!.fieldInt2 = direction;
						break
					case "fieldInt8":
						findOptions.order!.fieldInt8 = direction;
						break
					case "fieldInteger":
						findOptions.order!.fieldInteger = direction;
						break
					case "fieldMediumint":
						findOptions.order!.fieldMediumint = direction;
						break
					case "fieldNativecharacter":
						findOptions.order!.fieldNativecharacter = direction;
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
					case "fieldReal":
						findOptions.order!.fieldReal = direction;
						break
					case "fieldSmallint":
						findOptions.order!.fieldSmallint = direction;
						break
					case "fieldText":
						findOptions.order!.fieldText = direction;
						break
					case "fieldTinyint":
						findOptions.order!.fieldTinyint = direction;
						break
					case "fieldUnsignedbigint":
						findOptions.order!.fieldUnsignedbigint = direction;
						break
					case "fieldVarchar":
						findOptions.order!.fieldVarchar = direction;
						break
					case "fieldVaryingcharacter":
						findOptions.order!.fieldVaryingcharacter = direction;
						break
					case "id":
						findOptions.order!.id = direction;
						break
				}
			})
		}

		const [entities] = await repository.findAndCount(findOptions);

		return entities.map(entity => this.copySqLite3DataTypesEntity(entity));
	}

	public async readSqLite3DataTypesCount(): Promise<number> {
		const repository = this.manager.getRepository(SqLite3DataTypesEntity);

		return await repository.count();
	}

	public async updateSqLite3DataTypes(sqLite3DataTypesInput: SqLite3DataTypesInput): Promise<SqLite3DataTypes | null> {
		const repository = this.manager.getRepository(SqLite3DataTypesEntity);
		const findEntity: SqLite3DataTypesEntity | null = await this.findOneSqLite3DataTypesEntityById(sqLite3DataTypesInput.id!, true);

		if (findEntity == null) {
			return null;
		}

		const updateSqLite3DataTypesEntity: SqLite3DataTypesEntity = this.updateSqLite3DataTypesEntity(sqLite3DataTypesInput, findEntity);
		const entity: SqLite3DataTypesEntity = await repository.save(updateSqLite3DataTypesEntity);
		const result: SqLite3DataTypesEntity | null = await this.findOneSqLite3DataTypesEntityById(entity.id, false);

		if (result == null) {
			return null;
		}

		return this.copySqLite3DataTypesEntity(result);
	}

	protected copySqLite3DataTypesEntity(sqLite3DataTypesEntity: SqLite3DataTypesEntity): SqLite3DataTypes {
		const sqLite3DataTypes: SqLite3DataTypes = SqLite3DataTypesMapping.fromEntity(sqLite3DataTypesEntity);

		return sqLite3DataTypes;
	}

	protected createSqLite3DataTypesEntity(sqLite3DataTypesInput: SqLite3DataTypesInput): SqLite3DataTypesEntity {
		const sqLite3DataTypesEntity: SqLite3DataTypesEntity = new SqLite3DataTypesEntity();

		return this.updateSqLite3DataTypesEntity(sqLite3DataTypesInput, sqLite3DataTypesEntity);
	}

	protected async findManySqLite3DataTypesEntityById(id: number, limit: number, from: boolean): Promise<SqLite3DataTypesEntity[]> {
		const repository = this.manager.getRepository(SqLite3DataTypesEntity);
		let findOptions: FindManyOptions<SqLite3DataTypesEntity> = {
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

	protected async findOneSqLite3DataTypesEntityById(id: number, includeCascade: boolean): Promise<SqLite3DataTypesEntity | null> {
		const repository = this.manager.getRepository(SqLite3DataTypesEntity);
		let findOptions: FindOneOptions<SqLite3DataTypesEntity> = {
			order: {
				id: "ASC"
			}
		};

		findOptions.where = {
			id: Equal(id)
		}

		return await repository.findOne(findOptions);
	}

	protected getSqLite3DataTypesRelations(): FindOptionsRelations<SqLite3DataTypesEntity> {
		return {
		}
	}

	protected updateSqLite3DataTypesEntity(sqLite3DataTypesInput: SqLite3DataTypesInput, sqLite3DataTypesEntity: SqLite3DataTypesEntity): SqLite3DataTypesEntity {
		return SqLite3DataTypesMapping.updateEntity(sqLite3DataTypesInput, sqLite3DataTypesEntity);
	}

}
