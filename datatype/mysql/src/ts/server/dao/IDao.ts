import IMySqlDataTypesDao from './IMySqlDataTypesDao.js';

export interface IDao {
	getMySqlDataTypesDao(): IMySqlDataTypesDao;
	shutdown(): Promise<void>;
}

export interface IDaoManager {
	getDao(): IDao;
	beginTestTransaction(): Promise<void>;
	rollbackTestTransaction(): Promise<void>;
}
