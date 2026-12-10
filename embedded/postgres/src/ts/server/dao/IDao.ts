import IPersonDao from './IPersonDao.js';

export interface IDao {
	getPersonDao(): IPersonDao;
	shutdown(): Promise<void>;
}

export interface IDaoManager {
	getDao(): IDao;
	beginTestTransaction(): Promise<void>;
	rollbackTestTransaction(): Promise<void>;
}
