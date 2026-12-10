import { DataSource, DeleteResult, EntityManager, FindManyOptions, FindOneOptions, FindOptionsRelations, Raw } from 'typeorm';

import { SalesByFilmCategory, SortOrder } from '../../model/GraphQLModel.js';

import SalesByFilmCategoryView from '../entities/SalesByFilmCategoryView.js';

import SalesByFilmCategoryMapping from '../mappings/SalesByFilmCategoryMapping.js';

import { IAppContext } from '../AppContext.js';
import ISalesByFilmCategoryDao from './ISalesByFilmCategoryDao.js';

export default class SalesByFilmCategoryDao implements ISalesByFilmCategoryDao {
	protected appContext: IAppContext;
	protected dataSource: DataSource;
	protected manager: EntityManager;

	public constructor(appContext: IAppContext, dataSource: DataSource, manager: EntityManager) {
		this.appContext = appContext;
		this.dataSource = dataSource;
		this.manager = manager;
	}

	public async readSalesByFilmCategoryByPage(start: number, limit: number, order: SortOrder[]): Promise<SalesByFilmCategory[]> {
		const repository = this.manager.getRepository(SalesByFilmCategoryView);
		let findOptions: FindManyOptions<SalesByFilmCategoryView> = {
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
					case "category":
						findOptions.order!.category = direction;
						break
					case "totalSales":
						findOptions.order!.totalSales = direction;
						break
				}
			})
		}

		const [entities] = await repository.findAndCount(findOptions);

		return entities.map(entity => this.copySalesByFilmCategoryView(entity));
	}

	public async readSalesByFilmCategoryCount(): Promise<number> {
		const repository = this.manager.getRepository(SalesByFilmCategoryView);

		return await repository.count();
	}

	protected copySalesByFilmCategoryView(salesByFilmCategoryView: SalesByFilmCategoryView): SalesByFilmCategoryView {
		const salesByFilmCategory: SalesByFilmCategoryView = SalesByFilmCategoryMapping.fromEntity(salesByFilmCategoryView);

		return salesByFilmCategory;
	}

}
