import IMariaDbDataTypesDao from './IMariaDbDataTypesDao.js';

export interface IDao {
	getMariaDbDataTypesDao(): IMariaDbDataTypesDao;
	shutdown(): Promise<void>;
}

export interface IDaoManager {
	getDao(): IDao;
	beginTestTransaction(): Promise<void>;
	rollbackTestTransaction(): Promise<void>;
}
