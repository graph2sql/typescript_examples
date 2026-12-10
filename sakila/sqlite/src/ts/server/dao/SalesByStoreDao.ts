import { DataSource, DeleteResult, EntityManager, FindManyOptions, FindOneOptions, FindOptionsRelations, Raw } from 'typeorm';

import { SalesByStore, SortOrder } from '../../model/GraphQLModel.js';

import SalesByStoreView from '../entities/SalesByStoreView.js';

import SalesByStoreMapping from '../mappings/SalesByStoreMapping.js';

import { IAppContext } from '../AppContext.js';
import ISalesByStoreDao from './ISalesByStoreDao.js';

export default class SalesByStoreDao implements ISalesByStoreDao {
	protected appContext: IAppContext;
	protected dataSource: DataSource;
	protected manager: EntityManager;

	public constructor(appContext: IAppContext, dataSource: DataSource, manager: EntityManager) {
		this.appContext = appContext;
		this.dataSource = dataSource;
		this.manager = manager;
	}

	public async readSalesByStoreByPage(start: number, limit: number, order: SortOrder[]): Promise<SalesByStore[]> {
		const repository = this.manager.getRepository(SalesByStoreView);
		let findOptions: FindManyOptions<SalesByStoreView> = {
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
					case "manager":
						findOptions.order!.manager = direction;
						break
					case "store":
						findOptions.order!.store = direction;
						break
					case "storeId":
						findOptions.order!.storeId = direction;
						break
					case "totalSales":
						findOptions.order!.totalSales = direction;
						break
				}
			})
		}

		const [entities] = await repository.findAndCount(findOptions);

		return entities.map(entity => this.copySalesByStoreView(entity));
	}

	public async readSalesByStoreCount(): Promise<number> {
		const repository = this.manager.getRepository(SalesByStoreView);

		return await repository.count();
	}

	protected copySalesByStoreView(salesByStoreView: SalesByStoreView): SalesByStoreView {
		const salesByStore: SalesByStoreView = SalesByStoreMapping.fromEntity(salesByStoreView);

		return salesByStore;
	}

}
