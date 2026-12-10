import { DataSource, EntityManager } from 'typeorm';

import { IAppContext } from '../AppContext.js';
import { IDao } from './IDao.js';

import IMySqlDataTypesDao from './IMySqlDataTypesDao.js';

import MySqlDataTypesDao from './MySqlDataTypesDao.js';

export default class Dao implements IDao {
	protected appContext: IAppContext;
	protected dataSource: DataSource;
	protected mySqlDataTypesDao: IMySqlDataTypesDao;

	public constructor(appContext: IAppContext, dataSource: DataSource, manager: EntityManager) {
		this.appContext = appContext;
		this.dataSource = dataSource;
		this.mySqlDataTypesDao = this.createMySqlDataTypesDao(appContext, dataSource, manager);
	}

	public getMySqlDataTypesDao(): IMySqlDataTypesDao {
		return this.mySqlDataTypesDao;
	}

	public async shutdown(): Promise<void> {
		return await this.dataSource.destroy();
	}

	protected createMySqlDataTypesDao(appContext: IAppContext, dataSource: DataSource, manager: EntityManager): IMySqlDataTypesDao {
		return this.mySqlDataTypesDao = new MySqlDataTypesDao(appContext, dataSource, manager);
	}

}
