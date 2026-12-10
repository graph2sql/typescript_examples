import ICredentialsDao from './ICredentialsDao.js';
import IUserDao from './IUserDao.js';

export interface IDao {
	getCredentialsDao(): ICredentialsDao;
	getUserDao(): IUserDao;
	shutdown(): Promise<void>;
}

export interface IDaoManager {
	getDao(): IDao;
	beginTestTransaction(): Promise<void>;
	rollbackTestTransaction(): Promise<void>;
}
