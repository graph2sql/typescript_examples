import { DataSource, DeleteResult, EntityManager, Equal, FindManyOptions, FindOneOptions, FindOptionsRelations, MoreThan, MoreThanOrEqual, Raw } from 'typeorm';

import { Credentials, CredentialsInput, SortOrder, UserRefInput } from '../../model/GraphQLModel.js';

import CredentialsEntity from '../entities/CredentialsEntity.js';
import UserEntity from '../entities/UserEntity.js';

import CredentialsMapping from '../mappings/CredentialsMapping.js';

import { IAppContext } from '../AppContext.js';
import ICredentialsDao from './ICredentialsDao.js';

export default class CredentialsDao implements ICredentialsDao {
	protected appContext: IAppContext;
	protected dataSource: DataSource;
	protected manager: EntityManager;

	public constructor(appContext: IAppContext, dataSource: DataSource, manager: EntityManager) {
		this.appContext = appContext;
		this.dataSource = dataSource;
		this.manager = manager;
	}

	public async createCredentials(credentialsInput: CredentialsInput): Promise<Credentials | null> {
		const repository = this.manager.getRepository(CredentialsEntity);
		const credentialsEntity: CredentialsEntity = this.createCredentialsEntity(credentialsInput);
		const entity: CredentialsEntity = await repository.save(credentialsEntity);
		const findEntity: CredentialsEntity | null = await this.findOneCredentialsEntityById(entity.id, false);

		if (findEntity == null) {
			return null;
		}

		return this.copyCredentialsEntity(findEntity);
	}

	public async deleteCredentialsById(id: number): Promise<number> {
		const repository = this.manager.getRepository(CredentialsEntity);
		const result: DeleteResult = await repository.delete({
			id: Equal(id)
		});

		return result.affected ?? 0;
	}

	public async deleteCredentialsByUser(user: UserRefInput): Promise<number> {
		const repository = this.manager.getRepository(CredentialsEntity);
		const result: DeleteResult = await repository.delete({
			user: {
				email: Equal(user.email)
			}
		});

		return result.affected ?? 0;
	}

	public async readCredentialsById(id: number): Promise<Credentials | null> {
		const entity: CredentialsEntity | null = await this.findOneCredentialsEntityById(id, false);

		if (entity == null) {
			return null;
		}

		return this.copyCredentialsEntity(entity);
	}

	public async readCredentialsByIdPageAfter(id: number, limit: number): Promise<Credentials[]> {

		if (limit > 100) {
			throw new Error("Page Limit exceeded");
		}

		const entities: CredentialsEntity[] = await this.findManyCredentialsEntityById(id, limit, false);

		return entities.map(entity => this.copyCredentialsEntity(entity));
	}

	public async readCredentialsByIdPageFrom(id: number, limit: number): Promise<Credentials[]> {

		if (limit > 100) {
			throw new Error("Page Limit exceeded");
		}

		const entities: CredentialsEntity[] = await this.findManyCredentialsEntityById(id, limit, true);

		return entities.map(entity => this.copyCredentialsEntity(entity));
	}

	public async readCredentialsByPage(start: number, limit: number, order: SortOrder[]): Promise<Credentials[]> {
		const repository = this.manager.getRepository(CredentialsEntity);
		let findOptions: FindManyOptions<CredentialsEntity> = {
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
					case "id":
						findOptions.order!.id = direction;
						break
					case "password":
						findOptions.order!.password = direction;
						break
					case "user":
						findOptions!.order!.user = { email: direction };
						break;
				}
			})
		}

		const [entities] = await repository.findAndCount(findOptions);

		return entities.map(entity => this.copyCredentialsEntity(entity));
	}

	public async readCredentialsByUser(user: UserRefInput): Promise<Credentials | null> {
		const entity: CredentialsEntity | null = await this.findOneCredentialsEntityByUser(user, false);

		if (entity == null) {
			return null;
		}

		return this.copyCredentialsEntity(entity);
	}

	public async readCredentialsByUserPageAfter(user: UserRefInput, limit: number): Promise<Credentials[]> {

		if (limit > 100) {
			throw new Error("Page Limit exceeded");
		}

		const entities: CredentialsEntity[] = await this.findManyCredentialsEntityByUser(user, limit, false);

		return entities.map(entity => this.copyCredentialsEntity(entity));
	}

	public async readCredentialsByUserPageFrom(user: UserRefInput, limit: number): Promise<Credentials[]> {

		if (limit > 100) {
			throw new Error("Page Limit exceeded");
		}

		const entities: CredentialsEntity[] = await this.findManyCredentialsEntityByUser(user, limit, true);

		return entities.map(entity => this.copyCredentialsEntity(entity));
	}

	public async readCredentialsCount(): Promise<number> {
		const repository = this.manager.getRepository(CredentialsEntity);

		return await repository.count();
	}

	public async updateCredentials(credentialsInput: CredentialsInput): Promise<Credentials | null> {
		const repository = this.manager.getRepository(CredentialsEntity);
		const findEntity: CredentialsEntity | null = await this.findOneCredentialsEntityById(credentialsInput.id!, true);

		if (findEntity == null) {
			return null;
		}

		const updateCredentialsEntity: CredentialsEntity = this.updateCredentialsEntity(credentialsInput, findEntity);
		const entity: CredentialsEntity = await repository.save(updateCredentialsEntity);
		const result: CredentialsEntity | null = await this.findOneCredentialsEntityById(entity.id, false);

		if (result == null) {
			return null;
		}

		return this.copyCredentialsEntity(result);
	}

	protected copyCredentialsEntity(credentialsEntity: CredentialsEntity): Credentials {
		const credentials: Credentials = CredentialsMapping.fromEntity(credentialsEntity);

		return credentials;
	}

	protected createCredentialsEntity(credentialsInput: CredentialsInput): CredentialsEntity {
		const credentialsEntity: CredentialsEntity = new CredentialsEntity();

		return this.updateCredentialsEntity(credentialsInput, credentialsEntity);
	}

	protected async findManyCredentialsEntityById(id: number, limit: number, from: boolean): Promise<CredentialsEntity[]> {
		const repository = this.manager.getRepository(CredentialsEntity);
		let findOptions: FindManyOptions<CredentialsEntity> = {
			take: limit,
			order: {
				id: "ASC"
			}
		};

		if (from) {
			findOptions.where = {
				id: MoreThanOrEqual(id)
			}
		}
		else {
			findOptions.where = {
				id: MoreThan(id)
			}
		}

		return await repository.find(findOptions);
	}

	protected async findManyCredentialsEntityByUser(user: UserRefInput, limit: number, from: boolean): Promise<CredentialsEntity[]> {
		const repository = this.manager.getRepository(CredentialsEntity);
		let findOptions: FindManyOptions<CredentialsEntity> = {
			take: limit,
			order: {
				user: { email: "ASC" }
			}
		};

		if (from) {
			findOptions.where = {
				user: {
					email: MoreThanOrEqual(user.email)
				}
			}
		}
		else {
			findOptions.where = {
				user: {
					email: MoreThan(user.email)
				}
			}
		}

		return await repository.find(findOptions);
	}

	protected async findOneCredentialsEntityById(id: number, includeCascade: boolean): Promise<CredentialsEntity | null> {
		const repository = this.manager.getRepository(CredentialsEntity);
		let findOptions: FindOneOptions<CredentialsEntity> = {
			order: {
				id: "ASC"
			}
		};

		findOptions.where = {
			id: Equal(id)
		}

		return await repository.findOne(findOptions);
	}

	protected async findOneCredentialsEntityByUser(user: UserRefInput, includeCascade: boolean): Promise<CredentialsEntity | null> {
		const repository = this.manager.getRepository(CredentialsEntity);
		let findOptions: FindOneOptions<CredentialsEntity> = {
			order: {
				user: { email: "ASC" }
			}
		};

		findOptions.where = {
			user: {
				email: Equal(user.email)
			}
		}

		return await repository.findOne(findOptions);
	}

	protected getCredentialsRelations(): FindOptionsRelations<CredentialsEntity> {
		return {
		}
	}

	protected updateCredentialsEntity(credentialsInput: CredentialsInput, credentialsEntity: CredentialsEntity): CredentialsEntity {
		return CredentialsMapping.updateEntity(credentialsInput, credentialsEntity);
	}

}
