import { DataSource, DeleteResult, EntityManager, Equal, FindManyOptions, FindOneOptions, FindOptionsRelations, MoreThan, MoreThanOrEqual, Raw } from 'typeorm';

import { FilmText, FilmTextInput, SortOrder } from '../../model/GraphQLModel.js';

import FilmTextEntity from '../entities/FilmTextEntity.js';

import FilmTextMapping from '../mappings/FilmTextMapping.js';

import { IAppContext } from '../AppContext.js';
import IFilmTextDao from './IFilmTextDao.js';

export default class FilmTextDao implements IFilmTextDao {
	protected appContext: IAppContext;
	protected dataSource: DataSource;
	protected manager: EntityManager;

	public constructor(appContext: IAppContext, dataSource: DataSource, manager: EntityManager) {
		this.appContext = appContext;
		this.dataSource = dataSource;
		this.manager = manager;
	}

	public async createFilmText(filmTextInput: FilmTextInput): Promise<FilmText | null> {
		const repository = this.manager.getRepository(FilmTextEntity);
		const filmTextEntity: FilmTextEntity = this.createFilmTextEntity(filmTextInput);
		const entity: FilmTextEntity = await repository.save(filmTextEntity);
		const findEntity: FilmTextEntity | null = await this.findOneFilmTextEntityByFilmId(entity.filmId, false);

		if (findEntity == null) {
			return null;
		}

		return this.copyFilmTextEntity(findEntity);
	}

	public async deleteFilmTextByFilmId(filmId: number): Promise<number> {
		const repository = this.manager.getRepository(FilmTextEntity);
		const result: DeleteResult = await repository.delete({
			filmId: Equal(filmId)
		});

		return result.affected ?? 0;
	}

	public async deleteFilmTextByTitleDescription(title: string, description: string): Promise<number> {
		const repository = this.manager.getRepository(FilmTextEntity);
		const result: DeleteResult = await repository.delete({
			title: Equal(title),
			description: Equal(description)
		});

		return result.affected ?? 0;
	}

	public async readFilmTextByFilmId(filmId: number): Promise<FilmText | null> {
		const entity: FilmTextEntity | null = await this.findOneFilmTextEntityByFilmId(filmId, false);

		if (entity == null) {
			return null;
		}

		return this.copyFilmTextEntity(entity);
	}

	public async readFilmTextByFilmIdPageAfter(filmId: number, limit: number): Promise<FilmText[]> {

		if (limit > 100) {
			throw new Error("Page Limit exceeded");
		}

		const entities: FilmTextEntity[] = await this.findManyFilmTextEntityByFilmId(filmId, limit, false);

		return entities.map(entity => this.copyFilmTextEntity(entity));
	}

	public async readFilmTextByFilmIdPageFrom(filmId: number, limit: number): Promise<FilmText[]> {

		if (limit > 100) {
			throw new Error("Page Limit exceeded");
		}

		const entities: FilmTextEntity[] = await this.findManyFilmTextEntityByFilmId(filmId, limit, true);

		return entities.map(entity => this.copyFilmTextEntity(entity));
	}

	public async readFilmTextByPage(start: number, limit: number, order: SortOrder[]): Promise<FilmText[]> {
		const repository = this.manager.getRepository(FilmTextEntity);
		let findOptions: FindManyOptions<FilmTextEntity> = {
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
					case "description":
						findOptions.order!.description = direction;
						break
					case "filmId":
						findOptions.order!.filmId = direction;
						break
					case "title":
						findOptions.order!.title = direction;
						break
				}
			})
		}

		const [entities] = await repository.findAndCount(findOptions);

		return entities.map(entity => this.copyFilmTextEntity(entity));
	}

	public async readFilmTextByTitleDescriptionPageAfter(title: string, description: string, limit: number): Promise<FilmText[]> {

		if (limit > 100) {
			throw new Error("Page Limit exceeded");
		}

		const entities: FilmTextEntity[] = await this.findManyFilmTextEntityByTitleDescription(title, description, limit, false);

		return entities.map(entity => this.copyFilmTextEntity(entity));
	}

	public async readFilmTextByTitleDescriptionPageFrom(title: string, description: string, limit: number): Promise<FilmText[]> {

		if (limit > 100) {
			throw new Error("Page Limit exceeded");
		}

		const entities: FilmTextEntity[] = await this.findManyFilmTextEntityByTitleDescription(title, description, limit, true);

		return entities.map(entity => this.copyFilmTextEntity(entity));
	}

	public async readFilmTextCount(): Promise<number> {
		const repository = this.manager.getRepository(FilmTextEntity);

		return await repository.count();
	}

	public async updateFilmText(filmTextInput: FilmTextInput): Promise<FilmText | null> {
		const repository = this.manager.getRepository(FilmTextEntity);
		const findEntity: FilmTextEntity | null = await this.findOneFilmTextEntityByFilmId(filmTextInput.filmId, true);

		if (findEntity == null) {
			return null;
		}

		const updateFilmTextEntity: FilmTextEntity = this.updateFilmTextEntity(filmTextInput, findEntity);
		const entity: FilmTextEntity = await repository.save(updateFilmTextEntity);
		const result: FilmTextEntity | null = await this.findOneFilmTextEntityByFilmId(entity.filmId, false);

		if (result == null) {
			return null;
		}

		return this.copyFilmTextEntity(result);
	}

	protected copyFilmTextEntity(filmTextEntity: FilmTextEntity): FilmText {
		const filmText: FilmText = FilmTextMapping.fromEntity(filmTextEntity);

		return filmText;
	}

	protected createFilmTextEntity(filmTextInput: FilmTextInput): FilmTextEntity {
		const filmTextEntity: FilmTextEntity = new FilmTextEntity();

		return this.updateFilmTextEntity(filmTextInput, filmTextEntity);
	}

	protected async findManyFilmTextEntityByFilmId(filmId: number, limit: number, from: boolean): Promise<FilmTextEntity[]> {
		const repository = this.manager.getRepository(FilmTextEntity);
		let findOptions: FindManyOptions<FilmTextEntity> = {
			take: limit,
			order: {
				filmId: "ASC"
			}
		};

		if (from) {
			findOptions.where = {
				filmId: MoreThanOrEqual(filmId)
			}
		}
		else {
			findOptions.where = {
				filmId: MoreThan(filmId)
			}
		}

		return await repository.find(findOptions);
	}

	protected async findManyFilmTextEntityByTitleDescription(title: string, description: string, limit: number, from: boolean): Promise<FilmTextEntity[]> {
		const repository = this.manager.getRepository(FilmTextEntity);
		let findOptions: FindManyOptions<FilmTextEntity> = {
			take: limit,
			order: {
				title: "ASC",
				description: "ASC"
			}
		};

		if (from) {
			findOptions.where = [
				{
					title: MoreThan(title)
				},
				{
					title: Equal(title),
					description: MoreThanOrEqual(description)
				}
			]
		}
		else {
			findOptions.where = [
				{
					title: MoreThan(title)
				},
				{
					title: Equal(title),
					description: MoreThan(description)
				}
			]
		}

		return await repository.find(findOptions);
	}

	protected async findOneFilmTextEntityByFilmId(filmId: number, includeCascade: boolean): Promise<FilmTextEntity | null> {
		const repository = this.manager.getRepository(FilmTextEntity);
		let findOptions: FindOneOptions<FilmTextEntity> = {
			order: {
				filmId: "ASC"
			}
		};

		findOptions.where = {
			filmId: Equal(filmId)
		}

		return await repository.findOne(findOptions);
	}

	protected getFilmTextRelations(): FindOptionsRelations<FilmTextEntity> {
		return {
		}
	}

	protected updateFilmTextEntity(filmTextInput: FilmTextInput, filmTextEntity: FilmTextEntity): FilmTextEntity {
		return FilmTextMapping.updateEntity(filmTextInput, filmTextEntity);
	}

}
