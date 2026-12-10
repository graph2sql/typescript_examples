import { DataSource, DeleteResult, EntityManager, Equal, FindManyOptions, FindOneOptions, FindOptionsRelations, MoreThan, MoreThanOrEqual, Raw } from 'typeorm';

import { Actor, ActorInput, SortOrder } from '../../model/GraphQLModel.js';

import ActorEntity from '../entities/ActorEntity.js';

import ActorMapping from '../mappings/ActorMapping.js';

import { IAppContext } from '../AppContext.js';
import IActorDao from './IActorDao.js';

export default class ActorDao implements IActorDao {
	protected appContext: IAppContext;
	protected dataSource: DataSource;
	protected manager: EntityManager;

	public constructor(appContext: IAppContext, dataSource: DataSource, manager: EntityManager) {
		this.appContext = appContext;
		this.dataSource = dataSource;
		this.manager = manager;
	}

	public async createActor(actorInput: ActorInput): Promise<Actor | null> {
		const repository = this.manager.getRepository(ActorEntity);
		const actorEntity: ActorEntity = this.createActorEntity(actorInput);
		const entity: ActorEntity = await repository.save(actorEntity);
		const findEntity: ActorEntity | null = await this.findOneActorEntityByActorId(entity.actorId, false);

		if (findEntity == null) {
			return null;
		}

		return this.copyActorEntity(findEntity);
	}

	public async deleteActorByActorId(actorId: number): Promise<number> {
		const repository = this.manager.getRepository(ActorEntity);
		const result: DeleteResult = await repository.delete({
			actorId: Equal(actorId)
		});

		return result.affected ?? 0;
	}

	public async deleteActorByLastName(lastName: string): Promise<number> {
		const repository = this.manager.getRepository(ActorEntity);
		const result: DeleteResult = await repository.delete({
			lastName: Equal(lastName)
		});

		return result.affected ?? 0;
	}

	public async readActorByActorId(actorId: number): Promise<Actor | null> {
		const entity: ActorEntity | null = await this.findOneActorEntityByActorId(actorId, false);

		if (entity == null) {
			return null;
		}

		return this.copyActorEntity(entity);
	}

	public async readActorByActorIdPageAfter(actorId: number, limit: number): Promise<Actor[]> {

		if (limit > 100) {
			throw new Error("Page Limit exceeded");
		}

		const entities: ActorEntity[] = await this.findManyActorEntityByActorId(actorId, limit, false);

		return entities.map(entity => this.copyActorEntity(entity));
	}

	public async readActorByActorIdPageFrom(actorId: number, limit: number): Promise<Actor[]> {

		if (limit > 100) {
			throw new Error("Page Limit exceeded");
		}

		const entities: ActorEntity[] = await this.findManyActorEntityByActorId(actorId, limit, true);

		return entities.map(entity => this.copyActorEntity(entity));
	}

	public async readActorByLastNamePageAfter(lastName: string, limit: number): Promise<Actor[]> {

		if (limit > 100) {
			throw new Error("Page Limit exceeded");
		}

		const entities: ActorEntity[] = await this.findManyActorEntityByLastName(lastName, limit, false);

		return entities.map(entity => this.copyActorEntity(entity));
	}

	public async readActorByLastNamePageFrom(lastName: string, limit: number): Promise<Actor[]> {

		if (limit > 100) {
			throw new Error("Page Limit exceeded");
		}

		const entities: ActorEntity[] = await this.findManyActorEntityByLastName(lastName, limit, true);

		return entities.map(entity => this.copyActorEntity(entity));
	}

	public async readActorByPage(start: number, limit: number, order: SortOrder[]): Promise<Actor[]> {
		const repository = this.manager.getRepository(ActorEntity);
		let findOptions: FindManyOptions<ActorEntity> = {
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
					case "filmActor":
						findOptions!.order!.filmActor = { actorId: direction, filmId: direction };
						break;
					case "firstName":
						findOptions.order!.firstName = direction;
						break
					case "lastName":
						findOptions.order!.lastName = direction;
						break
					case "lastUpdate":
						findOptions.order!.lastUpdate = direction;
						break
				}
			})
		}

		const [entities] = await repository.findAndCount(findOptions);

		return entities.map(entity => this.copyActorEntity(entity));
	}

	public async readActorCount(): Promise<number> {
		const repository = this.manager.getRepository(ActorEntity);

		return await repository.count();
	}

	public async updateActor(actorInput: ActorInput): Promise<Actor | null> {
		const repository = this.manager.getRepository(ActorEntity);
		const findEntity: ActorEntity | null = await this.findOneActorEntityByActorId(actorInput.actorId!, true);

		if (findEntity == null) {
			return null;
		}

		const updateActorEntity: ActorEntity = this.updateActorEntity(actorInput, findEntity);
		const entity: ActorEntity = await repository.save(updateActorEntity);
		const result: ActorEntity | null = await this.findOneActorEntityByActorId(entity.actorId, false);

		if (result == null) {
			return null;
		}

		return this.copyActorEntity(result);
	}

	protected copyActorEntity(actorEntity: ActorEntity): Actor {
		const actor: Actor = ActorMapping.fromEntity(actorEntity);

		return actor;
	}

	protected createActorEntity(actorInput: ActorInput): ActorEntity {
		const actorEntity: ActorEntity = new ActorEntity();

		return this.updateActorEntity(actorInput, actorEntity);
	}

	protected async findManyActorEntityByActorId(actorId: number, limit: number, from: boolean): Promise<ActorEntity[]> {
		const repository = this.manager.getRepository(ActorEntity);
		let findOptions: FindManyOptions<ActorEntity> = {
			take: limit,
			order: {
				actorId: "ASC"
			}
		};

		if (from) {
			findOptions.where = {
				actorId: MoreThanOrEqual(actorId)
			}
		}
		else {
			findOptions.where = {
				actorId: MoreThan(actorId)
			}
		}

		return await repository.find(findOptions);
	}

	protected async findManyActorEntityByLastName(lastName: string, limit: number, from: boolean): Promise<ActorEntity[]> {
		const repository = this.manager.getRepository(ActorEntity);
		let findOptions: FindManyOptions<ActorEntity> = {
			take: limit,
			order: {
				lastName: "ASC"
			}
		};

		if (from) {
			findOptions.where = {
				lastName: MoreThanOrEqual(lastName)
			}
		}
		else {
			findOptions.where = {
				lastName: MoreThan(lastName)
			}
		}

		return await repository.find(findOptions);
	}

	protected async findOneActorEntityByActorId(actorId: number, includeCascade: boolean): Promise<ActorEntity | null> {
		const repository = this.manager.getRepository(ActorEntity);
		let findOptions: FindOneOptions<ActorEntity> = {
			order: {
				actorId: "ASC"
			}
		};

		findOptions.where = {
			actorId: Equal(actorId)
		}

		return await repository.findOne(findOptions);
	}

	protected getActorRelations(): FindOptionsRelations<ActorEntity> {
		return {
		}
	}

	protected updateActorEntity(actorInput: ActorInput, actorEntity: ActorEntity): ActorEntity {
		return ActorMapping.updateEntity(actorInput, actorEntity);
	}

}
