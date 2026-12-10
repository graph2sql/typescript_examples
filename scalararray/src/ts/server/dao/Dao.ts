import { DataSource, EntityManager } from 'typeorm';

import { IAppContext } from '../AppContext.js';
import { IDao } from './IDao.js';

import IPersonDao from './IPersonDao.js';

import PersonDao from './PersonDao.js';

export default class Dao implements IDao {
	protected appContext: IAppContext;
	protected dataSource: DataSource;
	protected personDao: IPersonDao;

	public constructor(appContext: IAppContext, dataSource: DataSource, manager: EntityManager) {
		this.appContext = appContext;
		this.dataSource = dataSource;
		this.personDao = this.createPersonDao(appContext, dataSource, manager);
	}

	public getPersonDao(): IPersonDao {
		return this.personDao;
	}

	public async shutdown(): Promise<void> {
		return await this.dataSource.destroy();
	}

	protected createPersonDao(appContext: IAppContext, dataSource: DataSource, manager: EntityManager): IPersonDao {
		return this.personDao = new PersonDao(appContext, dataSource, manager);
	}

}
