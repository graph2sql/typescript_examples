import { DataSource, DeleteResult, EntityManager, Equal, FindManyOptions, FindOneOptions, FindOptionsRelations, MoreThan, MoreThanOrEqual, Raw } from 'typeorm';

import { Language, LanguageInput, SortOrder } from '../../model/GraphQLModel.js';

import LanguageEntity from '../entities/LanguageEntity.js';

import LanguageMapping from '../mappings/LanguageMapping.js';

import { IAppContext } from '../AppContext.js';
import ILanguageDao from './ILanguageDao.js';

export default class LanguageDao implements ILanguageDao {
	protected appContext: IAppContext;
	protected dataSource: DataSource;
	protected manager: EntityManager;

	public constructor(appContext: IAppContext, dataSource: DataSource, manager: EntityManager) {
		this.appContext = appContext;
		this.dataSource = dataSource;
		this.manager = manager;
	}

	public async createLanguage(languageInput: LanguageInput): Promise<Language | null> {
		const repository = this.manager.getRepository(LanguageEntity);
		const languageEntity: LanguageEntity = this.createLanguageEntity(languageInput);
		const entity: LanguageEntity = await repository.save(languageEntity);
		const findEntity: LanguageEntity | null = await this.findOneLanguageEntityByLanguageId(entity.languageId, false);

		if (findEntity == null) {
			return null;
		}

		return this.copyLanguageEntity(findEntity);
	}

	public async deleteLanguageByLanguageId(languageId: number): Promise<number> {
		const repository = this.manager.getRepository(LanguageEntity);
		const result: DeleteResult = await repository.delete({
			languageId: Equal(languageId)
		});

		return result.affected ?? 0;
	}

	public async readLanguageByLanguageId(languageId: number): Promise<Language | null> {
		const entity: LanguageEntity | null = await this.findOneLanguageEntityByLanguageId(languageId, false);

		if (entity == null) {
			return null;
		}

		return this.copyLanguageEntity(entity);
	}

	public async readLanguageByLanguageIdPageAfter(languageId: number, limit: number): Promise<Language[]> {

		if (limit > 100) {
			throw new Error("Page Limit exceeded");
		}

		const entities: LanguageEntity[] = await this.findManyLanguageEntityByLanguageId(languageId, limit, false);

		return entities.map(entity => this.copyLanguageEntity(entity));
	}

	public async readLanguageByLanguageIdPageFrom(languageId: number, limit: number): Promise<Language[]> {

		if (limit > 100) {
			throw new Error("Page Limit exceeded");
		}

		const entities: LanguageEntity[] = await this.findManyLanguageEntityByLanguageId(languageId, limit, true);

		return entities.map(entity => this.copyLanguageEntity(entity));
	}

	public async readLanguageByPage(start: number, limit: number, order: SortOrder[]): Promise<Language[]> {
		const repository = this.manager.getRepository(LanguageEntity);
		let findOptions: FindManyOptions<LanguageEntity> = {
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
					case "film":
						findOptions!.order!.film = { filmId: direction };
						break;
					case "languageId":
						findOptions.order!.languageId = direction;
						break
					case "lastUpdate":
						findOptions.order!.lastUpdate = direction;
						break
					case "name":
						findOptions.order!.name = direction;
						break
				}
			})
		}

		const [entities] = await repository.findAndCount(findOptions);

		return entities.map(entity => this.copyLanguageEntity(entity));
	}

	public async readLanguageCount(): Promise<number> {
		const repository = this.manager.getRepository(LanguageEntity);

		return await repository.count();
	}

	public async updateLanguage(languageInput: LanguageInput): Promise<Language | null> {
		const repository = this.manager.getRepository(LanguageEntity);
		const findEntity: LanguageEntity | null = await this.findOneLanguageEntityByLanguageId(languageInput.languageId!, true);

		if (findEntity == null) {
			return null;
		}

		const updateLanguageEntity: LanguageEntity = this.updateLanguageEntity(languageInput, findEntity);
		const entity: LanguageEntity = await repository.save(updateLanguageEntity);
		const result: LanguageEntity | null = await this.findOneLanguageEntityByLanguageId(entity.languageId, false);

		if (result == null) {
			return null;
		}

		return this.copyLanguageEntity(result);
	}

	protected copyLanguageEntity(languageEntity: LanguageEntity): Language {
		const language: Language = LanguageMapping.fromEntity(languageEntity);

		return language;
	}

	protected createLanguageEntity(languageInput: LanguageInput): LanguageEntity {
		const languageEntity: LanguageEntity = new LanguageEntity();

		return this.updateLanguageEntity(languageInput, languageEntity);
	}

	protected async findManyLanguageEntityByLanguageId(languageId: number, limit: number, from: boolean): Promise<LanguageEntity[]> {
		const repository = this.manager.getRepository(LanguageEntity);
		let findOptions: FindManyOptions<LanguageEntity> = {
			take: limit,
			order: {
				languageId: "ASC"
			}
		};

		if (from) {
			findOptions.where = {
				languageId: MoreThanOrEqual(languageId)
			}
		}
		else {
			findOptions.where = {
				languageId: MoreThan(languageId)
			}
		}

		return await repository.find(findOptions);
	}

	protected async findOneLanguageEntityByLanguageId(languageId: number, includeCascade: boolean): Promise<LanguageEntity | null> {
		const repository = this.manager.getRepository(LanguageEntity);
		let findOptions: FindOneOptions<LanguageEntity> = {
			order: {
				languageId: "ASC"
			}
		};

		findOptions.where = {
			languageId: Equal(languageId)
		}

		return await repository.findOne(findOptions);
	}

	protected getLanguageRelations(): FindOptionsRelations<LanguageEntity> {
		return {
		}
	}

	protected updateLanguageEntity(languageInput: LanguageInput, languageEntity: LanguageEntity): LanguageEntity {
		return LanguageMapping.updateEntity(languageInput, languageEntity);
	}

}
