import { DataSource, EntityManager } from 'typeorm';

import { IAppContext } from '../AppContext.js';
import { IDao } from './IDao.js';

import IPostgresDataTypesDao from './IPostgresDataTypesDao.js';

import PostgresDataTypesDao from './PostgresDataTypesDao.js';

export default class Dao implements IDao {
	protected appContext: IAppContext;
	protected dataSource: DataSource;
	protected postgresDataTypesDao: IPostgresDataTypesDao;

	public constructor(appContext: IAppContext, dataSource: DataSource, manager: EntityManager) {
		this.appContext = appContext;
		this.dataSource = dataSource;
		this.postgresDataTypesDao = this.createPostgresDataTypesDao(appContext, dataSource, manager);
	}

	public getPostgresDataTypesDao(): IPostgresDataTypesDao {
		return this.postgresDataTypesDao;
	}

	public async shutdown(): Promise<void> {
		return await this.dataSource.destroy();
	}

	protected createPostgresDataTypesDao(appContext: IAppContext, dataSource: DataSource, manager: EntityManager): IPostgresDataTypesDao {
		return this.postgresDataTypesDao = new PostgresDataTypesDao(appContext, dataSource, manager);
	}

}
