import { DataSource, EntityManager } from 'typeorm';

import { IAppContext } from '../AppContext.js';
import { IDao } from './IDao.js';

import ISqLite3DataTypesDao from './ISqLite3DataTypesDao.js';

import SqLite3DataTypesDao from './SqLite3DataTypesDao.js';

export default class Dao implements IDao {
	protected appContext: IAppContext;
	protected dataSource: DataSource;
	protected sqLite3DataTypesDao: ISqLite3DataTypesDao;

	public constructor(appContext: IAppContext, dataSource: DataSource, manager: EntityManager) {
		this.appContext = appContext;
		this.dataSource = dataSource;
		this.sqLite3DataTypesDao = this.createSqLite3DataTypesDao(appContext, dataSource, manager);
	}

	public getSqLite3DataTypesDao(): ISqLite3DataTypesDao {
		return this.sqLite3DataTypesDao;
	}

	public async shutdown(): Promise<void> {
		return await this.dataSource.destroy();
	}

	protected createSqLite3DataTypesDao(appContext: IAppContext, dataSource: DataSource, manager: EntityManager): ISqLite3DataTypesDao {
		return this.sqLite3DataTypesDao = new SqLite3DataTypesDao(appContext, dataSource, manager);
	}

}
