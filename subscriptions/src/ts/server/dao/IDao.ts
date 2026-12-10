import ICredentialsDao from './ICredentialsDao.js';
import IMessageDao from './IMessageDao.js';
import IUserDao from './IUserDao.js';

export interface IDao {
	getCredentialsDao(): ICredentialsDao;
	getMessageDao(): IMessageDao;
	getUserDao(): IUserDao;
	shutdown(): Promise<void>;
}

export interface IDaoManager {
	getDao(): IDao;
	beginTestTransaction(): Promise<void>;
	rollbackTestTransaction(): Promise<void>;
}
