import { DataSource, DeleteResult, EntityManager, FindManyOptions, FindOneOptions, FindOptionsRelations, Raw } from 'typeorm';

import { NicerButSlowerFilmList, SortOrder } from '../../model/GraphQLModel.js';

import NicerButSlowerFilmListView from '../entities/NicerButSlowerFilmListView.js';

import NicerButSlowerFilmListMapping from '../mappings/NicerButSlowerFilmListMapping.js';

import { IAppContext } from '../AppContext.js';
import INicerButSlowerFilmListDao from './INicerButSlowerFilmListDao.js';

export default class NicerButSlowerFilmListDao implements INicerButSlowerFilmListDao {
	protected appContext: IAppContext;
	protected dataSource: DataSource;
	protected manager: EntityManager;

	public constructor(appContext: IAppContext, dataSource: DataSource, manager: EntityManager) {
		this.appContext = appContext;
		this.dataSource = dataSource;
		this.manager = manager;
	}

	public async readNicerButSlowerFilmListByPage(start: number, limit: number, order: SortOrder[]): Promise<NicerButSlowerFilmList[]> {
		const repository = this.manager.getRepository(NicerButSlowerFilmListView);
		let findOptions: FindManyOptions<NicerButSlowerFilmListView> = {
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
					case "actors":
						findOptions.order!.actors = direction;
						break
					case "category":
						findOptions.order!.category = direction;
						break
					case "description":
						findOptions.order!.description = direction;
						break
					case "fid":
						findOptions.order!.fid = direction;
						break
					case "length":
						findOptions.order!.length = direction;
						break
					case "price":
						findOptions.order!.price = direction;
						break
					case "rating":
						findOptions.order!.rating = direction;
						break
					case "title":
						findOptions.order!.title = direction;
						break
				}
			})
		}

		const [entities] = await repository.findAndCount(findOptions);

		return entities.map(entity => this.copyNicerButSlowerFilmListView(entity));
	}

	public async readNicerButSlowerFilmListCount(): Promise<number> {
		const repository = this.manager.getRepository(NicerButSlowerFilmListView);

		return await repository.count();
	}

	protected copyNicerButSlowerFilmListView(nicerButSlowerFilmListView: NicerButSlowerFilmListView): NicerButSlowerFilmListView {
		const nicerButSlowerFilmList: NicerButSlowerFilmListView = NicerButSlowerFilmListMapping.fromEntity(nicerButSlowerFilmListView);

		return nicerButSlowerFilmList;
	}

}
