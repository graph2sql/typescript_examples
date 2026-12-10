import { DataSource, DeleteResult, EntityManager, Equal, FindManyOptions, FindOneOptions, FindOptionsRelations, MoreThan, MoreThanOrEqual, Raw } from 'typeorm';

import { CategoryRefInput, FilmCategory, FilmCategoryInput, FilmRefInput, SortOrder } from '../../model/GraphQLModel.js';

import CategoryEntity from '../entities/CategoryEntity.js';
import FilmCategoryEntity from '../entities/FilmCategoryEntity.js';
import FilmEntity from '../entities/FilmEntity.js';

import FilmCategoryMapping from '../mappings/FilmCategoryMapping.js';

import { IAppContext } from '../AppContext.js';
import IFilmCategoryDao from './IFilmCategoryDao.js';

export default class FilmCategoryDao implements IFilmCategoryDao {
	protected appContext: IAppContext;
	protected dataSource: DataSource;
	protected manager: EntityManager;

	public constructor(appContext: IAppContext, dataSource: DataSource, manager: EntityManager) {
		this.appContext = appContext;
		this.dataSource = dataSource;
		this.manager = manager;
	}

	public async createFilmCategory(filmCategoryInput: FilmCategoryInput): Promise<FilmCategory | null> {
		const repository = this.manager.getRepository(FilmCategoryEntity);
		const filmCategoryEntity: FilmCategoryEntity = this.createFilmCategoryEntity(filmCategoryInput);
		const entity: FilmCategoryEntity = await repository.save(filmCategoryEntity);
		const findEntity: FilmCategoryEntity | null = await this.findOneFilmCategoryEntityByCategoryIdFilmId(filmCategoryInput.categoryId, filmCategoryInput.filmId, false);

		if (findEntity == null) {
			return null;
		}

		return this.copyFilmCategoryEntity(findEntity);
	}

	public async deleteFilmCategoryByCategoryId(categoryId: CategoryRefInput): Promise<number> {
		const repository = this.manager.getRepository(FilmCategoryEntity);
		const result: DeleteResult = await repository.delete({
			categoryId: Equal(categoryId.categoryId)
		});

		return result.affected ?? 0;
	}

	public async deleteFilmCategoryByCategoryIdFilmId(categoryId: CategoryRefInput, filmId: FilmRefInput): Promise<number> {
		const repository = this.manager.getRepository(FilmCategoryEntity);
		const result: DeleteResult = await repository.delete({
			categoryId: Equal(categoryId.categoryId),
			filmId: Equal(filmId.filmId)
		});

		return result.affected ?? 0;
	}

	public async deleteFilmCategoryByFilmId(filmId: FilmRefInput): Promise<number> {
		const repository = this.manager.getRepository(FilmCategoryEntity);
		const result: DeleteResult = await repository.delete({
			filmId: Equal(filmId.filmId)
		});

		return result.affected ?? 0;
	}

	public async readFilmCategoryByCategoryIdFilmId(categoryId: CategoryRefInput, filmId: FilmRefInput): Promise<FilmCategory | null> {
		const entity: FilmCategoryEntity | null = await this.findOneFilmCategoryEntityByCategoryIdFilmId(categoryId, filmId, false);

		if (entity == null) {
			return null;
		}

		return this.copyFilmCategoryEntity(entity);
	}

	public async readFilmCategoryByCategoryIdFilmIdPageAfter(categoryId: CategoryRefInput, filmId: FilmRefInput, limit: number): Promise<FilmCategory[]> {

		if (limit > 100) {
			throw new Error("Page Limit exceeded");
		}

		const entities: FilmCategoryEntity[] = await this.findManyFilmCategoryEntityByCategoryIdFilmId(categoryId, filmId, limit, false);

		return entities.map(entity => this.copyFilmCategoryEntity(entity));
	}

	public async readFilmCategoryByCategoryIdFilmIdPageFrom(categoryId: CategoryRefInput, filmId: FilmRefInput, limit: number): Promise<FilmCategory[]> {

		if (limit > 100) {
			throw new Error("Page Limit exceeded");
		}

		const entities: FilmCategoryEntity[] = await this.findManyFilmCategoryEntityByCategoryIdFilmId(categoryId, filmId, limit, true);

		return entities.map(entity => this.copyFilmCategoryEntity(entity));
	}

	public async readFilmCategoryByCategoryIdPageAfter(categoryId: CategoryRefInput, limit: number): Promise<FilmCategory[]> {

		if (limit > 100) {
			throw new Error("Page Limit exceeded");
		}

		const entities: FilmCategoryEntity[] = await this.findManyFilmCategoryEntityByCategoryId(categoryId, limit, false);

		return entities.map(entity => this.copyFilmCategoryEntity(entity));
	}

	public async readFilmCategoryByCategoryIdPageFrom(categoryId: CategoryRefInput, limit: number): Promise<FilmCategory[]> {

		if (limit > 100) {
			throw new Error("Page Limit exceeded");
		}

		const entities: FilmCategoryEntity[] = await this.findManyFilmCategoryEntityByCategoryId(categoryId, limit, true);

		return entities.map(entity => this.copyFilmCategoryEntity(entity));
	}

	public async readFilmCategoryByFilmIdPageAfter(filmId: FilmRefInput, limit: number): Promise<FilmCategory[]> {

		if (limit > 100) {
			throw new Error("Page Limit exceeded");
		}

		const entities: FilmCategoryEntity[] = await this.findManyFilmCategoryEntityByFilmId(filmId, limit, false);

		return entities.map(entity => this.copyFilmCategoryEntity(entity));
	}

	public async readFilmCategoryByFilmIdPageFrom(filmId: FilmRefInput, limit: number): Promise<FilmCategory[]> {

		if (limit > 100) {
			throw new Error("Page Limit exceeded");
		}

		const entities: FilmCategoryEntity[] = await this.findManyFilmCategoryEntityByFilmId(filmId, limit, true);

		return entities.map(entity => this.copyFilmCategoryEntity(entity));
	}

	public async readFilmCategoryByPage(start: number, limit: number, order: SortOrder[]): Promise<FilmCategory[]> {
		const repository = this.manager.getRepository(FilmCategoryEntity);
		let findOptions: FindManyOptions<FilmCategoryEntity> = {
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
					case "categoryId":
						findOptions!.order!.categoryId = { categoryId: direction };
						break;
					case "filmId":
						findOptions!.order!.filmId = { filmId: direction };
						break;
					case "lastUpdate":
						findOptions.order!.lastUpdate = direction;
						break
				}
			})
		}

		const [entities] = await repository.findAndCount(findOptions);

		return entities.map(entity => this.copyFilmCategoryEntity(entity));
	}

	public async readFilmCategoryCount(): Promise<number> {
		const repository = this.manager.getRepository(FilmCategoryEntity);

		return await repository.count();
	}

	public async updateFilmCategory(filmCategoryInput: FilmCategoryInput): Promise<FilmCategory | null> {
		const repository = this.manager.getRepository(FilmCategoryEntity);
		const findEntity: FilmCategoryEntity | null = await this.findOneFilmCategoryEntityByCategoryIdFilmId(filmCategoryInput.categoryId, filmCategoryInput.filmId, true);

		if (findEntity == null) {
			return null;
		}

		const updateFilmCategoryEntity: FilmCategoryEntity = this.updateFilmCategoryEntity(filmCategoryInput, findEntity);
		const entity: FilmCategoryEntity = await repository.save(updateFilmCategoryEntity);
		const result: FilmCategoryEntity | null = await this.findOneFilmCategoryEntityByCategoryIdFilmId(filmCategoryInput.categoryId, filmCategoryInput.filmId, false);

		if (result == null) {
			return null;
		}

		return this.copyFilmCategoryEntity(result);
	}

	protected copyFilmCategoryEntity(filmCategoryEntity: FilmCategoryEntity): FilmCategory {
		const filmCategory: FilmCategory = FilmCategoryMapping.fromEntity(filmCategoryEntity);

		return filmCategory;
	}

	protected createFilmCategoryEntity(filmCategoryInput: FilmCategoryInput): FilmCategoryEntity {
		const filmCategoryEntity: FilmCategoryEntity = new FilmCategoryEntity();

		return this.updateFilmCategoryEntity(filmCategoryInput, filmCategoryEntity);
	}

	protected async findManyFilmCategoryEntityByCategoryId(categoryId: CategoryRefInput, limit: number, from: boolean): Promise<FilmCategoryEntity[]> {
		const repository = this.manager.getRepository(FilmCategoryEntity);
		let findOptions: FindManyOptions<FilmCategoryEntity> = {
			take: limit,
			order: {
				categoryId: { categoryId: "ASC" }
			}
		};

		if (from) {
			findOptions.where = {
				categoryId: MoreThanOrEqual(categoryId.categoryId)
			}
		}
		else {
			findOptions.where = {
				categoryId: MoreThan(categoryId.categoryId)
			}
		}

		return await repository.find(findOptions);
	}

	protected async findManyFilmCategoryEntityByCategoryIdFilmId(categoryId: CategoryRefInput, filmId: FilmRefInput, limit: number, from: boolean): Promise<FilmCategoryEntity[]> {
		const repository = this.manager.getRepository(FilmCategoryEntity);
		let findOptions: FindManyOptions<FilmCategoryEntity> = {
			take: limit,
			order: {
				categoryId: { categoryId: "ASC" },
				filmId: { filmId: "ASC" }
			}
		};

		if (from) {
			findOptions.where = [
				{
					categoryId: MoreThan(categoryId.categoryId)
				},
				{
					categoryId: Equal(categoryId.categoryId),
					filmId: MoreThanOrEqual(filmId.filmId)
				}
			]
		}
		else {
			findOptions.where = [
				{
					categoryId: MoreThan(categoryId.categoryId)
				},
				{
					categoryId: Equal(categoryId.categoryId),
					filmId: MoreThan(filmId.filmId)
				}
			]
		}

		return await repository.find(findOptions);
	}

	protected async findManyFilmCategoryEntityByFilmId(filmId: FilmRefInput, limit: number, from: boolean): Promise<FilmCategoryEntity[]> {
		const repository = this.manager.getRepository(FilmCategoryEntity);
		let findOptions: FindManyOptions<FilmCategoryEntity> = {
			take: limit,
			order: {
				filmId: { filmId: "ASC" }
			}
		};

		if (from) {
			findOptions.where = {
				filmId: MoreThanOrEqual(filmId.filmId)
			}
		}
		else {
			findOptions.where = {
				filmId: MoreThan(filmId.filmId)
			}
		}

		return await repository.find(findOptions);
	}

	protected async findOneFilmCategoryEntityByCategoryIdFilmId(categoryId: CategoryRefInput, filmId: FilmRefInput, includeCascade: boolean): Promise<FilmCategoryEntity | null> {
		const repository = this.manager.getRepository(FilmCategoryEntity);
		let findOptions: FindOneOptions<FilmCategoryEntity> = {
			order: {
				categoryId: { categoryId: "ASC" },
				filmId: { filmId: "ASC" }
			}
		};

		findOptions.where = {
			categoryId: Equal(categoryId.categoryId),
			filmId: Equal(filmId.filmId)
		}

		return await repository.findOne(findOptions);
	}

	protected getFilmCategoryRelations(): FindOptionsRelations<FilmCategoryEntity> {
		return {
		}
	}

	protected updateFilmCategoryEntity(filmCategoryInput: FilmCategoryInput, filmCategoryEntity: FilmCategoryEntity): FilmCategoryEntity {
		return FilmCategoryMapping.updateEntity(filmCategoryInput, filmCategoryEntity);
	}

}
