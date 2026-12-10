import { DataSource, DeleteResult, EntityManager, Equal, FindManyOptions, FindOneOptions, FindOptionsRelations, MoreThan, MoreThanOrEqual, Raw } from 'typeorm';

import { CredentialsRefInput, SortOrder, User, UserInput } from '../../model/GraphQLModel.js';

import CredentialsEntity from '../entities/CredentialsEntity.js';
import UserEntity from '../entities/UserEntity.js';
import UserRolesEntity from '../entities/UserRolesEntity.js';

import UserMapping from '../mappings/UserMapping.js';

import { IAppContext } from '../AppContext.js';
import IUserDao from './IUserDao.js';

export default class UserDao implements IUserDao {
	protected appContext: IAppContext;
	protected dataSource: DataSource;
	protected manager: EntityManager;

	public constructor(appContext: IAppContext, dataSource: DataSource, manager: EntityManager) {
		this.appContext = appContext;
		this.dataSource = dataSource;
		this.manager = manager;
	}

	public async createUser(userInput: UserInput): Promise<User | null> {
		const repository = this.manager.getRepository(UserEntity);
		const userEntity: UserEntity = this.createUserEntity(userInput);
		const entity: UserEntity = await repository.save(userEntity);
		const findEntity: UserEntity | null = await this.findOneUserEntityByEmail(entity.email, false);

		if (findEntity == null) {
			return null;
		}

		return this.copyUserEntity(findEntity);
	}

	public async deleteUserByCredentials(credentials: CredentialsRefInput): Promise<number> {
		const repository = this.manager.getRepository(UserEntity);
		const result: DeleteResult = await repository.delete({
			credentials: {
				id: Equal(credentials.id)
			}
		});

		return result.affected ?? 0;
	}

	public async deleteUserByEmail(email: string): Promise<number> {
		const repository = this.manager.getRepository(UserEntity);
		const result: DeleteResult = await repository.delete({
			email: Equal(email)
		});

		return result.affected ?? 0;
	}

	public async readUserByCredentials(credentials: CredentialsRefInput): Promise<User | null> {
		const entity: UserEntity | null = await this.findOneUserEntityByCredentials(credentials, false);

		if (entity == null) {
			return null;
		}

		return this.copyUserEntity(entity);
	}

	public async readUserByCredentialsPageAfter(credentials: CredentialsRefInput, limit: number): Promise<User[]> {

		if (limit > 20) {
			throw new Error("Page Limit exceeded");
		}

		const entities: UserEntity[] = await this.findManyUserEntityByCredentials(credentials, limit, false);

		return entities.map(entity => this.copyUserEntity(entity));
	}

	public async readUserByCredentialsPageFrom(credentials: CredentialsRefInput, limit: number): Promise<User[]> {

		if (limit > 20) {
			throw new Error("Page Limit exceeded");
		}

		const entities: UserEntity[] = await this.findManyUserEntityByCredentials(credentials, limit, true);

		return entities.map(entity => this.copyUserEntity(entity));
	}

	public async readUserByEmail(email: string): Promise<User | null> {
		const entity: UserEntity | null = await this.findOneUserEntityByEmail(email, false);

		if (entity == null) {
			return null;
		}

		return this.copyUserEntity(entity);
	}

	public async readUserByEmailPageAfter(email: string, limit: number): Promise<User[]> {

		if (limit > 20) {
			throw new Error("Page Limit exceeded");
		}

		const entities: UserEntity[] = await this.findManyUserEntityByEmail(email, limit, false);

		return entities.map(entity => this.copyUserEntity(entity));
	}

	public async readUserByEmailPageFrom(email: string, limit: number): Promise<User[]> {

		if (limit > 20) {
			throw new Error("Page Limit exceeded");
		}

		const entities: UserEntity[] = await this.findManyUserEntityByEmail(email, limit, true);

		return entities.map(entity => this.copyUserEntity(entity));
	}

	public async readUserByPage(start: number, limit: number, order: SortOrder[]): Promise<User[]> {
		const repository = this.manager.getRepository(UserEntity);
		let findOptions: FindManyOptions<UserEntity> = {
			skip: start,
			take: limit
		};

		if (limit > 20) {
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
					case "credentials":
						findOptions!.order!.credentials = { id: direction };
						break;
					case "email":
						findOptions.order!.email = direction;
						break
					case "name":
						findOptions.order!.name = direction;
						break
					case "roles":
						findOptions.order!.roles = direction;
						break
				}
			})
		}

		const [entities] = await repository.findAndCount(findOptions);

		return entities.map(entity => this.copyUserEntity(entity));
	}

	public async readUserCount(): Promise<number> {
		const repository = this.manager.getRepository(UserEntity);

		return await repository.count();
	}

	public async updateUser(userInput: UserInput): Promise<User | null> {
		const repository = this.manager.getRepository(UserEntity);
		const findEntity: UserEntity | null = await this.findOneUserEntityByEmail(userInput.email, true);

		if (findEntity == null) {
			return null;
		}

		const updateUserEntity: UserEntity = this.updateUserEntity(userInput, findEntity);
		const entity: UserEntity = await repository.save(updateUserEntity);
		const result: UserEntity | null = await this.findOneUserEntityByEmail(entity.email, false);

		if (result == null) {
			return null;
		}

		return this.copyUserEntity(result);
	}

	protected copyUserEntity(userEntity: UserEntity): User {
		const user: User = UserMapping.fromEntity(userEntity);

		return user;
	}

	protected createUserEntity(userInput: UserInput): UserEntity {
		const userEntity: UserEntity = new UserEntity();

		userEntity.roles = [];

		return this.updateUserEntity(userInput, userEntity);
	}

	protected async findManyUserEntityByCredentials(credentials: CredentialsRefInput, limit: number, from: boolean): Promise<UserEntity[]> {
		const repository = this.manager.getRepository(UserEntity);
		let findOptions: FindManyOptions<UserEntity> = {
			take: limit,
			order: {
				credentials: { id: "ASC" }
			}
		};

		if (from) {
			findOptions.where = {
				credentials: {
					id: MoreThanOrEqual(credentials.id)
				}
			}
		}
		else {
			findOptions.where = {
				credentials: {
					id: MoreThan(credentials.id)
				}
			}
		}

		return await repository.find(findOptions);
	}

	protected async findManyUserEntityByEmail(email: string, limit: number, from: boolean): Promise<UserEntity[]> {
		const repository = this.manager.getRepository(UserEntity);
		let findOptions: FindManyOptions<UserEntity> = {
			take: limit,
			order: {
				email: "ASC"
			}
		};

		if (from) {
			findOptions.where = {
				email: MoreThanOrEqual(email)
			}
		}
		else {
			findOptions.where = {
				email: MoreThan(email)
			}
		}

		return await repository.find(findOptions);
	}

	protected async findOneUserEntityByCredentials(credentials: CredentialsRefInput, includeCascade: boolean): Promise<UserEntity | null> {
		const repository = this.manager.getRepository(UserEntity);
		let findOptions: FindOneOptions<UserEntity> = {
			order: {
				credentials: { id: "ASC" }
			}
		};

		findOptions.where = {
			credentials: {
				id: Equal(credentials.id)
			}
		}

		return await repository.findOne(findOptions);
	}

	protected async findOneUserEntityByEmail(email: string, includeCascade: boolean): Promise<UserEntity | null> {
		const repository = this.manager.getRepository(UserEntity);
		let findOptions: FindOneOptions<UserEntity> = {
			order: {
				email: "ASC"
			}
		};

		findOptions.where = {
			email: Equal(email)
		}

		return await repository.findOne(findOptions);
	}

	protected getUserRelations(): FindOptionsRelations<UserEntity> {
		return {
		}
	}

	protected updateUserEntity(userInput: UserInput, userEntity: UserEntity): UserEntity {
		return UserMapping.updateEntity(userInput, userEntity);
	}

}
