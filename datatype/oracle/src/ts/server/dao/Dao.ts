import { DataSource, EntityManager } from 'typeorm';

import { IAppContext } from '../AppContext.js';
import { IDao } from './IDao.js';

import IOracleDataTypesDao from './IOracleDataTypesDao.js';

import OracleDataTypesDao from './OracleDataTypesDao.js';

export default class Dao implements IDao {
	protected appContext: IAppContext;
	protected dataSource: DataSource;
	protected oracleDataTypesDao: IOracleDataTypesDao;

	public constructor(appContext: IAppContext, dataSource: DataSource, manager: EntityManager) {
		this.appContext = appContext;
		this.dataSource = dataSource;
		this.oracleDataTypesDao = this.createOracleDataTypesDao(appContext, dataSource, manager);
	}

	public getOracleDataTypesDao(): IOracleDataTypesDao {
		return this.oracleDataTypesDao;
	}

	public async shutdown(): Promise<void> {
		return await this.dataSource.destroy();
	}

	protected createOracleDataTypesDao(appContext: IAppContext, dataSource: DataSource, manager: EntityManager): IOracleDataTypesDao {
		return this.oracleDataTypesDao = new OracleDataTypesDao(appContext, dataSource, manager);
	}

}
