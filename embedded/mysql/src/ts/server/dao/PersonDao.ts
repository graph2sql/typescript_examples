import { DataSource, DeleteResult, EntityManager, Equal, FindManyOptions, FindOneOptions, FindOptionsRelations, MoreThan, MoreThanOrEqual, Raw } from 'typeorm';

import { AddressInput, LocationInput, Person, PersonInput, SortOrder } from '../../model/GraphQLModel.js';

import Address from '../entities/Address.js';
import Location from '../entities/Location.js';
import PersonEntity from '../entities/PersonEntity.js';

import PersonMapping from '../mappings/PersonMapping.js';

import { IAppContext } from '../AppContext.js';
import IPersonDao from './IPersonDao.js';

export default class PersonDao implements IPersonDao {
	protected appContext: IAppContext;
	protected dataSource: DataSource;
	protected manager: EntityManager;

	public constructor(appContext: IAppContext, dataSource: DataSource, manager: EntityManager) {
		this.appContext = appContext;
		this.dataSource = dataSource;
		this.manager = manager;
	}

	public async createPerson(personInput: PersonInput): Promise<Person | null> {
		const repository = this.manager.getRepository(PersonEntity);
		const personEntity: PersonEntity = this.createPersonEntity(personInput);
		const entity: PersonEntity = await repository.save(personEntity);
		const findEntity: PersonEntity | null = await this.findOnePersonEntityById(entity.id, false);

		if (findEntity == null) {
			return null;
		}

		return this.copyPersonEntity(findEntity);
	}

	public async deletePersonById(id: number): Promise<number> {
		const repository = this.manager.getRepository(PersonEntity);
		const result: DeleteResult = await repository.delete({
			id: Equal(id)
		});

		return result.affected ?? 0;
	}

	public async deletePersonByName(name: string): Promise<number> {
		const repository = this.manager.getRepository(PersonEntity);
		const result: DeleteResult = await repository.delete({
			name: Equal(name)
		});

		return result.affected ?? 0;
	}

	public async readPersonById(id: number): Promise<Person | null> {
		const entity: PersonEntity | null = await this.findOnePersonEntityById(id, false);

		if (entity == null) {
			return null;
		}

		return this.copyPersonEntity(entity);
	}

	public async readPersonByIdPageAfter(id: number, limit: number): Promise<Person[]> {

		if (limit > 100) {
			throw new Error("Page Limit exceeded");
		}

		const entities: PersonEntity[] = await this.findManyPersonEntityById(id, limit, false);

		return entities.map(entity => this.copyPersonEntity(entity));
	}

	public async readPersonByIdPageFrom(id: number, limit: number): Promise<Person[]> {

		if (limit > 100) {
			throw new Error("Page Limit exceeded");
		}

		const entities: PersonEntity[] = await this.findManyPersonEntityById(id, limit, true);

		return entities.map(entity => this.copyPersonEntity(entity));
	}

	public async readPersonByNamePageAfter(name: string, limit: number): Promise<Person[]> {

		if (limit > 100) {
			throw new Error("Page Limit exceeded");
		}

		const entities: PersonEntity[] = await this.findManyPersonEntityByName(name, limit, false);

		return entities.map(entity => this.copyPersonEntity(entity));
	}

	public async readPersonByNamePageFrom(name: string, limit: number): Promise<Person[]> {

		if (limit > 100) {
			throw new Error("Page Limit exceeded");
		}

		const entities: PersonEntity[] = await this.findManyPersonEntityByName(name, limit, true);

		return entities.map(entity => this.copyPersonEntity(entity));
	}

	public async readPersonByPage(start: number, limit: number, order: SortOrder[]): Promise<Person[]> {
		const repository = this.manager.getRepository(PersonEntity);
		let findOptions: FindManyOptions<PersonEntity> = {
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
					case "address":
						findOptions!.order!.address = {  };
						break;
					case "id":
						findOptions.order!.id = direction;
						break
					case "name":
						findOptions.order!.name = direction;
						break
				}
			})
		}

		const [entities] = await repository.findAndCount(findOptions);

		return entities.map(entity => this.copyPersonEntity(entity));
	}

	public async readPersonCount(): Promise<number> {
		const repository = this.manager.getRepository(PersonEntity);

		return await repository.count();
	}

	public async updatePerson(personInput: PersonInput): Promise<Person | null> {
		const repository = this.manager.getRepository(PersonEntity);
		const findEntity: PersonEntity | null = await this.findOnePersonEntityById(personInput.id!, true);

		if (findEntity == null) {
			return null;
		}

		const updatePersonEntity: PersonEntity = this.updatePersonEntity(personInput, findEntity);
		const entity: PersonEntity = await repository.save(updatePersonEntity);
		const result: PersonEntity | null = await this.findOnePersonEntityById(entity.id, false);

		if (result == null) {
			return null;
		}

		return this.copyPersonEntity(result);
	}

	protected copyPersonEntity(personEntity: PersonEntity): Person {
		const person: Person = PersonMapping.fromEntity(personEntity);

		return person;
	}

	protected createPersonEntity(personInput: PersonInput): PersonEntity {
		const personEntity: PersonEntity = new PersonEntity();

		return this.updatePersonEntity(personInput, personEntity);
	}

	protected async findManyPersonEntityById(id: number, limit: number, from: boolean): Promise<PersonEntity[]> {
		const repository = this.manager.getRepository(PersonEntity);
		let findOptions: FindManyOptions<PersonEntity> = {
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

	protected async findManyPersonEntityByName(name: string, limit: number, from: boolean): Promise<PersonEntity[]> {
		const repository = this.manager.getRepository(PersonEntity);
		let findOptions: FindManyOptions<PersonEntity> = {
			take: limit,
			order: {
				name: "ASC"
			}
		};

		if (from) {
			findOptions.where = {
				name: MoreThanOrEqual(name)
			}
		}
		else {
			findOptions.where = {
				name: MoreThan(name)
			}
		}

		return await repository.find(findOptions);
	}

	protected async findOnePersonEntityById(id: number, includeCascade: boolean): Promise<PersonEntity | null> {
		const repository = this.manager.getRepository(PersonEntity);
		let findOptions: FindOneOptions<PersonEntity> = {
			order: {
				id: "ASC"
			}
		};

		findOptions.where = {
			id: Equal(id)
		}

		return await repository.findOne(findOptions);
	}

	protected getPersonRelations(): FindOptionsRelations<PersonEntity> {
		return {
		}
	}

	protected updatePersonEntity(personInput: PersonInput, personEntity: PersonEntity): PersonEntity {
		return PersonMapping.updateEntity(personInput, personEntity);
	}

}
