import { DataSource, EntityManager } from 'typeorm';

import { IAppContext } from '../AppContext.js';
import { IDao } from './IDao.js';

import ICredentialsDao from './ICredentialsDao.js';
import IMessageDao from './IMessageDao.js';
import IUserDao from './IUserDao.js';

import CredentialsDao from './CredentialsDao.js';
import MessageDao from './MessageDao.js';
import UserDao from './UserDao.js';

export default class Dao implements IDao {
	protected appContext: IAppContext;
	protected dataSource: DataSource;
	protected credentialsDao: ICredentialsDao;
	protected messageDao: IMessageDao;
	protected userDao: IUserDao;

	public constructor(appContext: IAppContext, dataSource: DataSource, manager: EntityManager) {
		this.appContext = appContext;
		this.dataSource = dataSource;
		this.credentialsDao = this.createCredentialsDao(appContext, dataSource, manager);
		this.messageDao = this.createMessageDao(appContext, dataSource, manager);
		this.userDao = this.createUserDao(appContext, dataSource, manager);
	}

	public getCredentialsDao(): ICredentialsDao {
		return this.credentialsDao;
	}

	public getMessageDao(): IMessageDao {
		return this.messageDao;
	}

	public getUserDao(): IUserDao {
		return this.userDao;
	}

	public async shutdown(): Promise<void> {
		return await this.dataSource.destroy();
	}

	protected createCredentialsDao(appContext: IAppContext, dataSource: DataSource, manager: EntityManager): ICredentialsDao {
		return this.credentialsDao = new CredentialsDao(appContext, dataSource, manager);
	}

	protected createMessageDao(appContext: IAppContext, dataSource: DataSource, manager: EntityManager): IMessageDao {
		return this.messageDao = new MessageDao(appContext, dataSource, manager);
	}

	protected createUserDao(appContext: IAppContext, dataSource: DataSource, manager: EntityManager): IUserDao {
		return this.userDao = new UserDao(appContext, dataSource, manager);
	}

}
