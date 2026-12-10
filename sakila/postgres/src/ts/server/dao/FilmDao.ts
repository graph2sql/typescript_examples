import { DataSource, DeleteResult, EntityManager, Equal, FindManyOptions, FindOneOptions, FindOptionsRelations, MoreThan, MoreThanOrEqual, Raw } from 'typeorm';

import { Film, FilmInput, LanguageRefInput, SortOrder } from '../../model/GraphQLModel.js';

import FilmEntity from '../entities/FilmEntity.js';
import LanguageEntity from '../entities/LanguageEntity.js';

import FilmMapping from '../mappings/FilmMapping.js';

import { IAppContext } from '../AppContext.js';
import IFilmDao from './IFilmDao.js';

export default class FilmDao implements IFilmDao {
	protected appContext: IAppContext;
	protected dataSource: DataSource;
	protected manager: EntityManager;

	public constructor(appContext: IAppContext, dataSource: DataSource, manager: EntityManager) {
		this.appContext = appContext;
		this.dataSource = dataSource;
		this.manager = manager;
	}

	public async createFilm(filmInput: FilmInput): Promise<Film | null> {
		const repository = this.manager.getRepository(FilmEntity);
		const filmEntity: FilmEntity = this.createFilmEntity(filmInput);
		const entity: FilmEntity = await repository.save(filmEntity);
		const findEntity: FilmEntity | null = await this.findOneFilmEntityByFilmId(entity.filmId, false);

		if (findEntity == null) {
			return null;
		}

		return this.copyFilmEntity(findEntity);
	}

	public async deleteFilmByFilmId(filmId: number): Promise<number> {
		const repository = this.manager.getRepository(FilmEntity);
		const result: DeleteResult = await repository.delete({
			filmId: Equal(filmId)
		});

		return result.affected ?? 0;
	}

	public async deleteFilmByFulltext(fulltext: string): Promise<number> {
		const repository = this.manager.getRepository(FilmEntity);
		const result: DeleteResult = await repository.delete({
			fulltext: Equal(fulltext)
		});

		return result.affected ?? 0;
	}

	public async deleteFilmByLanguageId(languageId: LanguageRefInput): Promise<number> {
		const repository = this.manager.getRepository(FilmEntity);
		const result: DeleteResult = await repository.delete({
			languageId: Equal(languageId.languageId)
		});

		return result.affected ?? 0;
	}

	public async deleteFilmByOriginalLanguageId(originalLanguageId: LanguageRefInput): Promise<number> {
		const repository = this.manager.getRepository(FilmEntity);
		const result: DeleteResult = await repository.delete({
			originalLanguageId: {
				languageId: Equal(originalLanguageId.languageId)
			}
		});

		return result.affected ?? 0;
	}

	public async deleteFilmByTitle(title: string): Promise<number> {
		const repository = this.manager.getRepository(FilmEntity);
		const result: DeleteResult = await repository.delete({
			title: Equal(title)
		});

		return result.affected ?? 0;
	}

	public async readFilmByFilmId(filmId: number): Promise<Film | null> {
		const entity: FilmEntity | null = await this.findOneFilmEntityByFilmId(filmId, false);

		if (entity == null) {
			return null;
		}

		return this.copyFilmEntity(entity);
	}

	public async readFilmByFilmIdPageAfter(filmId: number, limit: number): Promise<Film[]> {

		if (limit > 100) {
			throw new Error("Page Limit exceeded");
		}

		const entities: FilmEntity[] = await this.findManyFilmEntityByFilmId(filmId, limit, false);

		return entities.map(entity => this.copyFilmEntity(entity));
	}

	public async readFilmByFilmIdPageFrom(filmId: number, limit: number): Promise<Film[]> {

		if (limit > 100) {
			throw new Error("Page Limit exceeded");
		}

		const entities: FilmEntity[] = await this.findManyFilmEntityByFilmId(filmId, limit, true);

		return entities.map(entity => this.copyFilmEntity(entity));
	}

	public async readFilmByFulltextPageAfter(fulltext: string, limit: number): Promise<Film[]> {

		if (limit > 100) {
			throw new Error("Page Limit exceeded");
		}

		const entities: FilmEntity[] = await this.findManyFilmEntityByFulltext(fulltext, limit, false);

		return entities.map(entity => this.copyFilmEntity(entity));
	}

	public async readFilmByFulltextPageFrom(fulltext: string, limit: number): Promise<Film[]> {

		if (limit > 100) {
			throw new Error("Page Limit exceeded");
		}

		const entities: FilmEntity[] = await this.findManyFilmEntityByFulltext(fulltext, limit, true);

		return entities.map(entity => this.copyFilmEntity(entity));
	}

	public async readFilmByLanguageIdPageAfter(languageId: LanguageRefInput, limit: number): Promise<Film[]> {

		if (limit > 100) {
			throw new Error("Page Limit exceeded");
		}

		const entities: FilmEntity[] = await this.findManyFilmEntityByLanguageId(languageId, limit, false);

		return entities.map(entity => this.copyFilmEntity(entity));
	}

	public async readFilmByLanguageIdPageFrom(languageId: LanguageRefInput, limit: number): Promise<Film[]> {

		if (limit > 100) {
			throw new Error("Page Limit exceeded");
		}

		const entities: FilmEntity[] = await this.findManyFilmEntityByLanguageId(languageId, limit, true);

		return entities.map(entity => this.copyFilmEntity(entity));
	}

	public async readFilmByOriginalLanguageIdPageAfter(originalLanguageId: LanguageRefInput, limit: number): Promise<Film[]> {

		if (limit > 100) {
			throw new Error("Page Limit exceeded");
		}

		const entities: FilmEntity[] = await this.findManyFilmEntityByOriginalLanguageId(originalLanguageId, limit, false);

		return entities.map(entity => this.copyFilmEntity(entity));
	}

	public async readFilmByOriginalLanguageIdPageFrom(originalLanguageId: LanguageRefInput, limit: number): Promise<Film[]> {

		if (limit > 100) {
			throw new Error("Page Limit exceeded");
		}

		const entities: FilmEntity[] = await this.findManyFilmEntityByOriginalLanguageId(originalLanguageId, limit, true);

		return entities.map(entity => this.copyFilmEntity(entity));
	}

	public async readFilmByPage(start: number, limit: number, order: SortOrder[]): Promise<Film[]> {
		const repository = this.manager.getRepository(FilmEntity);
		let findOptions: FindManyOptions<FilmEntity> = {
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
					case "filmActor":
						findOptions!.order!.filmActor = { actorId: direction, filmId: direction };
						break;
					case "filmCategory":
						findOptions!.order!.filmCategory = { filmId: direction, categoryId: direction };
						break;
					case "filmId":
						findOptions.order!.filmId = direction;
						break
					case "fulltext":
						findOptions.order!.fulltext = direction;
						break
					case "inventory":
						findOptions!.order!.inventory = { inventoryId: direction };
						break;
					case "languageId":
						findOptions!.order!.languageId = { languageId: direction };
						break;
					case "lastUpdate":
						findOptions.order!.lastUpdate = direction;
						break
					case "length":
						findOptions.order!.length = direction;
						break
					case "originalLanguageId":
						findOptions!.order!.originalLanguageId = { languageId: direction };
						break;
					case "rating":
						findOptions.order!.rating = direction;
						break
					case "releaseYear":
						findOptions.order!.releaseYear = direction;
						break
					case "rentalDuration":
						findOptions.order!.rentalDuration = direction;
						break
					case "rentalRate":
						findOptions.order!.rentalRate = direction;
						break
					case "replacementCost":
						findOptions.order!.replacementCost = direction;
						break
					case "specialFeatures":
						findOptions.order!.specialFeatures = direction;
						break
					case "title":
						findOptions.order!.title = direction;
						break
				}
			})
		}

		const [entities] = await repository.findAndCount(findOptions);

		return entities.map(entity => this.copyFilmEntity(entity));
	}

	public async readFilmByTitlePageAfter(title: string, limit: number): Promise<Film[]> {

		if (limit > 100) {
			throw new Error("Page Limit exceeded");
		}

		const entities: FilmEntity[] = await this.findManyFilmEntityByTitle(title, limit, false);

		return entities.map(entity => this.copyFilmEntity(entity));
	}

	public async readFilmByTitlePageFrom(title: string, limit: number): Promise<Film[]> {

		if (limit > 100) {
			throw new Error("Page Limit exceeded");
		}

		const entities: FilmEntity[] = await this.findManyFilmEntityByTitle(title, limit, true);

		return entities.map(entity => this.copyFilmEntity(entity));
	}

	public async readFilmCount(): Promise<number> {
		const repository = this.manager.getRepository(FilmEntity);

		return await repository.count();
	}

	public async updateFilm(filmInput: FilmInput): Promise<Film | null> {
		const repository = this.manager.getRepository(FilmEntity);
		const findEntity: FilmEntity | null = await this.findOneFilmEntityByFilmId(filmInput.filmId!, true);

		if (findEntity == null) {
			return null;
		}

		const updateFilmEntity: FilmEntity = this.updateFilmEntity(filmInput, findEntity);
		const entity: FilmEntity = await repository.save(updateFilmEntity);
		const result: FilmEntity | null = await this.findOneFilmEntityByFilmId(entity.filmId, false);

		if (result == null) {
			return null;
		}

		return this.copyFilmEntity(result);
	}

	protected copyFilmEntity(filmEntity: FilmEntity): Film {
		const film: Film = FilmMapping.fromEntity(filmEntity);

		return film;
	}

	protected createFilmEntity(filmInput: FilmInput): FilmEntity {
		const filmEntity: FilmEntity = new FilmEntity();

		filmEntity.specialFeatures = [];

		return this.updateFilmEntity(filmInput, filmEntity);
	}

	protected async findManyFilmEntityByFilmId(filmId: number, limit: number, from: boolean): Promise<FilmEntity[]> {
		const repository = this.manager.getRepository(FilmEntity);
		let findOptions: FindManyOptions<FilmEntity> = {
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

	protected async findManyFilmEntityByFulltext(fulltext: string, limit: number, from: boolean): Promise<FilmEntity[]> {
		const repository = this.manager.getRepository(FilmEntity);
		let findOptions: FindManyOptions<FilmEntity> = {
			take: limit,
			order: {
				fulltext: "ASC"
			}
		};

		if (from) {
			findOptions.where = {
				fulltext: MoreThanOrEqual(fulltext)
			}
		}
		else {
			findOptions.where = {
				fulltext: MoreThan(fulltext)
			}
		}

		return await repository.find(findOptions);
	}

	protected async findManyFilmEntityByLanguageId(languageId: LanguageRefInput, limit: number, from: boolean): Promise<FilmEntity[]> {
		const repository = this.manager.getRepository(FilmEntity);
		let findOptions: FindManyOptions<FilmEntity> = {
			take: limit,
			order: {
				languageId: { languageId: "ASC" }
			}
		};

		if (from) {
			findOptions.where = {
				languageId: MoreThanOrEqual(languageId.languageId)
			}
		}
		else {
			findOptions.where = {
				languageId: MoreThan(languageId.languageId)
			}
		}

		return await repository.find(findOptions);
	}

	protected async findManyFilmEntityByOriginalLanguageId(originalLanguageId: LanguageRefInput, limit: number, from: boolean): Promise<FilmEntity[]> {
		const repository = this.manager.getRepository(FilmEntity);
		let findOptions: FindManyOptions<FilmEntity> = {
			take: limit,
			order: {
				originalLanguageId: { languageId: "ASC" }
			}
		};

		if (from) {
			findOptions.where = {
				originalLanguageId: {
					languageId: MoreThanOrEqual(originalLanguageId.languageId)
				}
			}
		}
		else {
			findOptions.where = {
				originalLanguageId: {
					languageId: MoreThan(originalLanguageId.languageId)
				}
			}
		}

		return await repository.find(findOptions);
	}

	protected async findManyFilmEntityByTitle(title: string, limit: number, from: boolean): Promise<FilmEntity[]> {
		const repository = this.manager.getRepository(FilmEntity);
		let findOptions: FindManyOptions<FilmEntity> = {
			take: limit,
			order: {
				title: "ASC"
			}
		};

		if (from) {
			findOptions.where = {
				title: MoreThanOrEqual(title)
			}
		}
		else {
			findOptions.where = {
				title: MoreThan(title)
			}
		}

		return await repository.find(findOptions);
	}

	protected async findOneFilmEntityByFilmId(filmId: number, includeCascade: boolean): Promise<FilmEntity | null> {
		const repository = this.manager.getRepository(FilmEntity);
		let findOptions: FindOneOptions<FilmEntity> = {
			order: {
				filmId: "ASC"
			}
		};

		findOptions.where = {
			filmId: Equal(filmId)
		}

		return await repository.findOne(findOptions);
	}

	protected getFilmRelations(): FindOptionsRelations<FilmEntity> {
		return {
		}
	}

	protected updateFilmEntity(filmInput: FilmInput, filmEntity: FilmEntity): FilmEntity {
		return FilmMapping.updateEntity(filmInput, filmEntity);
	}

}
