import { DataSource, DeleteResult, EntityManager, Equal, FindManyOptions, FindOneOptions, FindOptionsRelations, MoreThan, MoreThanOrEqual, Raw } from 'typeorm';

import { ActorRefInput, FilmActor, FilmActorInput, FilmRefInput, SortOrder } from '../../model/GraphQLModel.js';

import ActorEntity from '../entities/ActorEntity.js';
import FilmActorEntity from '../entities/FilmActorEntity.js';
import FilmEntity from '../entities/FilmEntity.js';

import FilmActorMapping from '../mappings/FilmActorMapping.js';

import { IAppContext } from '../AppContext.js';
import IFilmActorDao from './IFilmActorDao.js';

export default class FilmActorDao implements IFilmActorDao {
	protected appContext: IAppContext;
	protected dataSource: DataSource;
	protected manager: EntityManager;

	public constructor(appContext: IAppContext, dataSource: DataSource, manager: EntityManager) {
		this.appContext = appContext;
		this.dataSource = dataSource;
		this.manager = manager;
	}

	public async createFilmActor(filmActorInput: FilmActorInput): Promise<FilmActor | null> {
		const repository = this.manager.getRepository(FilmActorEntity);
		const filmActorEntity: FilmActorEntity = this.createFilmActorEntity(filmActorInput);
		const entity: FilmActorEntity = await repository.save(filmActorEntity);
		const findEntity: FilmActorEntity | null = await this.findOneFilmActorEntityByActorIdFilmId(filmActorInput.actorId, filmActorInput.filmId, false);

		if (findEntity == null) {
			return null;
		}

		return this.copyFilmActorEntity(findEntity);
	}

	public async deleteFilmActorByActorId(actorId: ActorRefInput): Promise<number> {
		const repository = this.manager.getRepository(FilmActorEntity);
		const result: DeleteResult = await repository.delete({
			actorId: Equal(actorId.actorId)
		});

		return result.affected ?? 0;
	}

	public async deleteFilmActorByActorIdFilmId(actorId: ActorRefInput, filmId: FilmRefInput): Promise<number> {
		const repository = this.manager.getRepository(FilmActorEntity);
		const result: DeleteResult = await repository.delete({
			actorId: Equal(actorId.actorId),
			filmId: Equal(filmId.filmId)
		});

		return result.affected ?? 0;
	}

	public async deleteFilmActorByFilmId(filmId: FilmRefInput): Promise<number> {
		const repository = this.manager.getRepository(FilmActorEntity);
		const result: DeleteResult = await repository.delete({
			filmId: Equal(filmId.filmId)
		});

		return result.affected ?? 0;
	}

	public async readFilmActorByActorIdFilmId(actorId: ActorRefInput, filmId: FilmRefInput): Promise<FilmActor | null> {
		const entity: FilmActorEntity | null = await this.findOneFilmActorEntityByActorIdFilmId(actorId, filmId, false);

		if (entity == null) {
			return null;
		}

		return this.copyFilmActorEntity(entity);
	}

	public async readFilmActorByActorIdFilmIdPageAfter(actorId: ActorRefInput, filmId: FilmRefInput, limit: number): Promise<FilmActor[]> {

		if (limit > 100) {
			throw new Error("Page Limit exceeded");
		}

		const entities: FilmActorEntity[] = await this.findManyFilmActorEntityByActorIdFilmId(actorId, filmId, limit, false);

		return entities.map(entity => this.copyFilmActorEntity(entity));
	}

	public async readFilmActorByActorIdFilmIdPageFrom(actorId: ActorRefInput, filmId: FilmRefInput, limit: number): Promise<FilmActor[]> {

		if (limit > 100) {
			throw new Error("Page Limit exceeded");
		}

		const entities: FilmActorEntity[] = await this.findManyFilmActorEntityByActorIdFilmId(actorId, filmId, limit, true);

		return entities.map(entity => this.copyFilmActorEntity(entity));
	}

	public async readFilmActorByActorIdPageAfter(actorId: ActorRefInput, limit: number): Promise<FilmActor[]> {

		if (limit > 100) {
			throw new Error("Page Limit exceeded");
		}

		const entities: FilmActorEntity[] = await this.findManyFilmActorEntityByActorId(actorId, limit, false);

		return entities.map(entity => this.copyFilmActorEntity(entity));
	}

	public async readFilmActorByActorIdPageFrom(actorId: ActorRefInput, limit: number): Promise<FilmActor[]> {

		if (limit > 100) {
			throw new Error("Page Limit exceeded");
		}

		const entities: FilmActorEntity[] = await this.findManyFilmActorEntityByActorId(actorId, limit, true);

		return entities.map(entity => this.copyFilmActorEntity(entity));
	}

	public async readFilmActorByFilmIdPageAfter(filmId: FilmRefInput, limit: number): Promise<FilmActor[]> {

		if (limit > 100) {
			throw new Error("Page Limit exceeded");
		}

		const entities: FilmActorEntity[] = await this.findManyFilmActorEntityByFilmId(filmId, limit, false);

		return entities.map(entity => this.copyFilmActorEntity(entity));
	}

	public async readFilmActorByFilmIdPageFrom(filmId: FilmRefInput, limit: number): Promise<FilmActor[]> {

		if (limit > 100) {
			throw new Error("Page Limit exceeded");
		}

		const entities: FilmActorEntity[] = await this.findManyFilmActorEntityByFilmId(filmId, limit, true);

		return entities.map(entity => this.copyFilmActorEntity(entity));
	}

	public async readFilmActorByPage(start: number, limit: number, order: SortOrder[]): Promise<FilmActor[]> {
		const repository = this.manager.getRepository(FilmActorEntity);
		let findOptions: FindManyOptions<FilmActorEntity> = {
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
						findOptions!.order!.actorId = { actorId: direction };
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

		return entities.map(entity => this.copyFilmActorEntity(entity));
	}

	public async readFilmActorCount(): Promise<number> {
		const repository = this.manager.getRepository(FilmActorEntity);

		return await repository.count();
	}

	public async updateFilmActor(filmActorInput: FilmActorInput): Promise<FilmActor | null> {
		const repository = this.manager.getRepository(FilmActorEntity);
		const findEntity: FilmActorEntity | null = await this.findOneFilmActorEntityByActorIdFilmId(filmActorInput.actorId, filmActorInput.filmId, true);

		if (findEntity == null) {
			return null;
		}

		const updateFilmActorEntity: FilmActorEntity = this.updateFilmActorEntity(filmActorInput, findEntity);
		const entity: FilmActorEntity = await repository.save(updateFilmActorEntity);
		const result: FilmActorEntity | null = await this.findOneFilmActorEntityByActorIdFilmId(filmActorInput.actorId, filmActorInput.filmId, false);

		if (result == null) {
			return null;
		}

		return this.copyFilmActorEntity(result);
	}

	protected copyFilmActorEntity(filmActorEntity: FilmActorEntity): FilmActor {
		const filmActor: FilmActor = FilmActorMapping.fromEntity(filmActorEntity);

		return filmActor;
	}

	protected createFilmActorEntity(filmActorInput: FilmActorInput): FilmActorEntity {
		const filmActorEntity: FilmActorEntity = new FilmActorEntity();

		return this.updateFilmActorEntity(filmActorInput, filmActorEntity);
	}

	protected async findManyFilmActorEntityByActorId(actorId: ActorRefInput, limit: number, from: boolean): Promise<FilmActorEntity[]> {
		const repository = this.manager.getRepository(FilmActorEntity);
		let findOptions: FindManyOptions<FilmActorEntity> = {
			take: limit,
			order: {
				actorId: { actorId: "ASC" }
			}
		};

		if (from) {
			findOptions.where = {
				actorId: MoreThanOrEqual(actorId.actorId)
			}
		}
		else {
			findOptions.where = {
				actorId: MoreThan(actorId.actorId)
			}
		}

		return await repository.find(findOptions);
	}

	protected async findManyFilmActorEntityByActorIdFilmId(actorId: ActorRefInput, filmId: FilmRefInput, limit: number, from: boolean): Promise<FilmActorEntity[]> {
		const repository = this.manager.getRepository(FilmActorEntity);
		let findOptions: FindManyOptions<FilmActorEntity> = {
			take: limit,
			order: {
				actorId: { actorId: "ASC" },
				filmId: { filmId: "ASC" }
			}
		};

		if (from) {
			findOptions.where = [
				{
					actorId: MoreThan(actorId.actorId)
				},
				{
					actorId: Equal(actorId.actorId),
					filmId: MoreThanOrEqual(filmId.filmId)
				}
			]
		}
		else {
			findOptions.where = [
				{
					actorId: MoreThan(actorId.actorId)
				},
				{
					actorId: Equal(actorId.actorId),
					filmId: MoreThan(filmId.filmId)
				}
			]
		}

		return await repository.find(findOptions);
	}

	protected async findManyFilmActorEntityByFilmId(filmId: FilmRefInput, limit: number, from: boolean): Promise<FilmActorEntity[]> {
		const repository = this.manager.getRepository(FilmActorEntity);
		let findOptions: FindManyOptions<FilmActorEntity> = {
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

	protected async findOneFilmActorEntityByActorIdFilmId(actorId: ActorRefInput, filmId: FilmRefInput, includeCascade: boolean): Promise<FilmActorEntity | null> {
		const repository = this.manager.getRepository(FilmActorEntity);
		let findOptions: FindOneOptions<FilmActorEntity> = {
			order: {
				actorId: { actorId: "ASC" },
				filmId: { filmId: "ASC" }
			}
		};

		findOptions.where = {
			actorId: Equal(actorId.actorId),
			filmId: Equal(filmId.filmId)
		}

		return await repository.findOne(findOptions);
	}

	protected getFilmActorRelations(): FindOptionsRelations<FilmActorEntity> {
		return {
		}
	}

	protected updateFilmActorEntity(filmActorInput: FilmActorInput, filmActorEntity: FilmActorEntity): FilmActorEntity {
		return FilmActorMapping.updateEntity(filmActorInput, filmActorEntity);
	}

}
