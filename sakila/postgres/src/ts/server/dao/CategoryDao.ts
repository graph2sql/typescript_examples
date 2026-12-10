import { DataSource, DeleteResult, EntityManager, Equal, FindManyOptions, FindOneOptions, FindOptionsRelations, MoreThan, MoreThanOrEqual, Raw } from 'typeorm';

import { Category, CategoryInput, SortOrder } from '../../model/GraphQLModel.js';

import CategoryEntity from '../entities/CategoryEntity.js';

import CategoryMapping from '../mappings/CategoryMapping.js';

import { IAppContext } from '../AppContext.js';
import ICategoryDao from './ICategoryDao.js';

export default class CategoryDao implements ICategoryDao {
	protected appContext: IAppContext;
	protected dataSource: DataSource;
	protected manager: EntityManager;

	public constructor(appContext: IAppContext, dataSource: DataSource, manager: EntityManager) {
		this.appContext = appContext;
		this.dataSource = dataSource;
		this.manager = manager;
	}

	public async createCategory(categoryInput: CategoryInput): Promise<Category | null> {
		const repository = this.manager.getRepository(CategoryEntity);
		const categoryEntity: CategoryEntity = this.createCategoryEntity(categoryInput);
		const entity: CategoryEntity = await repository.save(categoryEntity);
		const findEntity: CategoryEntity | null = await this.findOneCategoryEntityByCategoryId(entity.categoryId, false);

		if (findEntity == null) {
			return null;
		}

		return this.copyCategoryEntity(findEntity);
	}

	public async deleteCategoryByCategoryId(categoryId: number): Promise<number> {
		const repository = this.manager.getRepository(CategoryEntity);
		const result: DeleteResult = await repository.delete({
			categoryId: Equal(categoryId)
		});

		return result.affected ?? 0;
	}

	public async readCategoryByCategoryId(categoryId: number): Promise<Category | null> {
		const entity: CategoryEntity | null = await this.findOneCategoryEntityByCategoryId(categoryId, false);

		if (entity == null) {
			return null;
		}

		return this.copyCategoryEntity(entity);
	}

	public async readCategoryByCategoryIdPageAfter(categoryId: number, limit: number): Promise<Category[]> {

		if (limit > 100) {
			throw new Error("Page Limit exceeded");
		}

		const entities: CategoryEntity[] = await this.findManyCategoryEntityByCategoryId(categoryId, limit, false);

		return entities.map(entity => this.copyCategoryEntity(entity));
	}

	public async readCategoryByCategoryIdPageFrom(categoryId: number, limit: number): Promise<Category[]> {

		if (limit > 100) {
			throw new Error("Page Limit exceeded");
		}

		const entities: CategoryEntity[] = await this.findManyCategoryEntityByCategoryId(categoryId, limit, true);

		return entities.map(entity => this.copyCategoryEntity(entity));
	}

	public async readCategoryByPage(start: number, limit: number, order: SortOrder[]): Promise<Category[]> {
		const repository = this.manager.getRepository(CategoryEntity);
		let findOptions: FindManyOptions<CategoryEntity> = {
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
						findOptions.order!.categoryId = direction;
						break
					case "filmCategory":
						findOptions!.order!.filmCategory = { filmId: direction, categoryId: direction };
						break;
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

		return entities.map(entity => this.copyCategoryEntity(entity));
	}

	public async readCategoryCount(): Promise<number> {
		const repository = this.manager.getRepository(CategoryEntity);

		return await repository.count();
	}

	public async updateCategory(categoryInput: CategoryInput): Promise<Category | null> {
		const repository = this.manager.getRepository(CategoryEntity);
		const findEntity: CategoryEntity | null = await this.findOneCategoryEntityByCategoryId(categoryInput.categoryId!, true);

		if (findEntity == null) {
			return null;
		}

		const updateCategoryEntity: CategoryEntity = this.updateCategoryEntity(categoryInput, findEntity);
		const entity: CategoryEntity = await repository.save(updateCategoryEntity);
		const result: CategoryEntity | null = await this.findOneCategoryEntityByCategoryId(entity.categoryId, false);

		if (result == null) {
			return null;
		}

		return this.copyCategoryEntity(result);
	}

	protected copyCategoryEntity(categoryEntity: CategoryEntity): Category {
		const category: Category = CategoryMapping.fromEntity(categoryEntity);

		return category;
	}

	protected createCategoryEntity(categoryInput: CategoryInput): CategoryEntity {
		const categoryEntity: CategoryEntity = new CategoryEntity();

		return this.updateCategoryEntity(categoryInput, categoryEntity);
	}

	protected async findManyCategoryEntityByCategoryId(categoryId: number, limit: number, from: boolean): Promise<CategoryEntity[]> {
		const repository = this.manager.getRepository(CategoryEntity);
		let findOptions: FindManyOptions<CategoryEntity> = {
			take: limit,
			order: {
				categoryId: "ASC"
			}
		};

		if (from) {
			findOptions.where = {
				categoryId: MoreThanOrEqual(categoryId)
			}
		}
		else {
			findOptions.where = {
				categoryId: MoreThan(categoryId)
			}
		}

		return await repository.find(findOptions);
	}

	protected async findOneCategoryEntityByCategoryId(categoryId: number, includeCascade: boolean): Promise<CategoryEntity | null> {
		const repository = this.manager.getRepository(CategoryEntity);
		let findOptions: FindOneOptions<CategoryEntity> = {
			order: {
				categoryId: "ASC"
			}
		};

		findOptions.where = {
			categoryId: Equal(categoryId)
		}

		return await repository.findOne(findOptions);
	}

	protected getCategoryRelations(): FindOptionsRelations<CategoryEntity> {
		return {
		}
	}

	protected updateCategoryEntity(categoryInput: CategoryInput, categoryEntity: CategoryEntity): CategoryEntity {
		return CategoryMapping.updateEntity(categoryInput, categoryEntity);
	}

}
