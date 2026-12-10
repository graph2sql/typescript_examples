import { DataSource, DeleteResult, EntityManager, FindManyOptions, FindOneOptions, FindOptionsRelations, Raw } from 'typeorm';

import { ActorInfo, SortOrder } from '../../model/GraphQLModel.js';

import ActorInfoView from '../entities/ActorInfoView.js';

import ActorInfoMapping from '../mappings/ActorInfoMapping.js';

import { IAppContext } from '../AppContext.js';
import IActorInfoDao from './IActorInfoDao.js';

export default class ActorInfoDao implements IActorInfoDao {
	protected appContext: IAppContext;
	protected dataSource: DataSource;
	protected manager: EntityManager;

	public constructor(appContext: IAppContext, dataSource: DataSource, manager: EntityManager) {
		this.appContext = appContext;
		this.dataSource = dataSource;
		this.manager = manager;
	}

	public async readActorInfoByPage(start: number, limit: number, order: SortOrder[]): Promise<ActorInfo[]> {
		const repository = this.manager.getRepository(ActorInfoView);
		let findOptions: FindManyOptions<ActorInfoView> = {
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
					case "actorId":
						findOptions.order!.actorId = direction;
						break
					case "filmInfo":
						findOptions.order!.filmInfo = direction;
						break
					case "firstName":
						findOptions.order!.firstName = direction;
						break
					case "lastName":
						findOptions.order!.lastName = direction;
						break
				}
			})
		}

		const [entities] = await repository.findAndCount(findOptions);

		return entities.map(entity => this.copyActorInfoView(entity));
	}

	public async readActorInfoCount(): Promise<number> {
		const repository = this.manager.getRepository(ActorInfoView);

		return await repository.count();
	}

	protected copyActorInfoView(actorInfoView: ActorInfoView): ActorInfoView {
		const actorInfo: ActorInfoView = ActorInfoMapping.fromEntity(actorInfoView);

		return actorInfo;
	}

}
