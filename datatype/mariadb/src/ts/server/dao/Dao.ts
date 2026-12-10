import { DataSource, EntityManager } from 'typeorm';

import { IAppContext } from '../AppContext.js';
import { IDao } from './IDao.js';

import IMariaDbDataTypesDao from './IMariaDbDataTypesDao.js';

import MariaDbDataTypesDao from './MariaDbDataTypesDao.js';

export default class Dao implements IDao {
	protected appContext: IAppContext;
	protected dataSource: DataSource;
	protected mariaDbDataTypesDao: IMariaDbDataTypesDao;

	public constructor(appContext: IAppContext, dataSource: DataSource, manager: EntityManager) {
		this.appContext = appContext;
		this.dataSource = dataSource;
		this.mariaDbDataTypesDao = this.createMariaDbDataTypesDao(appContext, dataSource, manager);
	}

	public getMariaDbDataTypesDao(): IMariaDbDataTypesDao {
		return this.mariaDbDataTypesDao;
	}

	public async shutdown(): Promise<void> {
		return await this.dataSource.destroy();
	}

	protected createMariaDbDataTypesDao(appContext: IAppContext, dataSource: DataSource, manager: EntityManager): IMariaDbDataTypesDao {
		return this.mariaDbDataTypesDao = new MariaDbDataTypesDao(appContext, dataSource, manager);
	}

}
