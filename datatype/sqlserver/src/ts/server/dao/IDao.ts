import ISqlServerDataTypesDao from './ISqlServerDataTypesDao.js';

export interface IDao {
	getSqlServerDataTypesDao(): ISqlServerDataTypesDao;
	shutdown(): Promise<void>;
}

export interface IDaoManager {
	getDao(): IDao;
	beginTestTransaction(): Promise<void>;
	rollbackTestTransaction(): Promise<void>;
}
