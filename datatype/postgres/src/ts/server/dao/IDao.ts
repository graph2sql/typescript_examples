import IPostgresDataTypesDao from './IPostgresDataTypesDao.js';

export interface IDao {
	getPostgresDataTypesDao(): IPostgresDataTypesDao;
	shutdown(): Promise<void>;
}

export interface IDaoManager {
	getDao(): IDao;
	beginTestTransaction(): Promise<void>;
	rollbackTestTransaction(): Promise<void>;
}
