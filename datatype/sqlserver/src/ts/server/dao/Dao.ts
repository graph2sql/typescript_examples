import { DataSource, EntityManager } from 'typeorm';

import { IAppContext } from '../AppContext.js';
import { IDao } from './IDao.js';

import ISqlServerDataTypesDao from './ISqlServerDataTypesDao.js';

import SqlServerDataTypesDao from './SqlServerDataTypesDao.js';

export default class Dao implements IDao {
	protected appContext: IAppContext;
	protected dataSource: DataSource;
	protected sqlServerDataTypesDao: ISqlServerDataTypesDao;

	public constructor(appContext: IAppContext, dataSource: DataSource, manager: EntityManager) {
		this.appContext = appContext;
		this.dataSource = dataSource;
		this.sqlServerDataTypesDao = this.createSqlServerDataTypesDao(appContext, dataSource, manager);
	}

	public getSqlServerDataTypesDao(): ISqlServerDataTypesDao {
		return this.sqlServerDataTypesDao;
	}

	public async shutdown(): Promise<void> {
		return await this.dataSource.destroy();
	}

	protected createSqlServerDataTypesDao(appContext: IAppContext, dataSource: DataSource, manager: EntityManager): ISqlServerDataTypesDao {
		return this.sqlServerDataTypesDao = new SqlServerDataTypesDao(appContext, dataSource, manager);
	}

}
