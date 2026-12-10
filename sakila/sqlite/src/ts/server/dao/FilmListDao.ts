import { DataSource, DeleteResult, EntityManager, FindManyOptions, FindOneOptions, FindOptionsRelations, Raw } from 'typeorm';

import { FilmList, SortOrder } from '../../model/GraphQLModel.js';

import FilmListView from '../entities/FilmListView.js';

import FilmListMapping from '../mappings/FilmListMapping.js';

import { IAppContext } from '../AppContext.js';
import IFilmListDao from './IFilmListDao.js';

export default class FilmListDao implements IFilmListDao {
	protected appContext: IAppContext;
	protected dataSource: DataSource;
	protected manager: EntityManager;

	public constructor(appContext: IAppContext, dataSource: DataSource, manager: EntityManager) {
		this.appContext = appContext;
		this.dataSource = dataSource;
		this.manager = manager;
	}

	public async readFilmListByPage(start: number, limit: number, order: SortOrder[]): Promise<FilmList[]> {
		const repository = this.manager.getRepository(FilmListView);
		let findOptions: FindManyOptions<FilmListView> = {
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

		return entities.map(entity => this.copyFilmListView(entity));
	}

	public async readFilmListCount(): Promise<number> {
		const repository = this.manager.getRepository(FilmListView);

		return await repository.count();
	}

	protected copyFilmListView(filmListView: FilmListView): FilmListView {
		const filmList: FilmListView = FilmListMapping.fromEntity(filmListView);

		return filmList;
	}

}
