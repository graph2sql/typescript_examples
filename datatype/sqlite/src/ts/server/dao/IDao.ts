import ISqLite3DataTypesDao from './ISqLite3DataTypesDao.js';

export interface IDao {
	getSqLite3DataTypesDao(): ISqLite3DataTypesDao;
	shutdown(): Promise<void>;
}

export interface IDaoManager {
	getDao(): IDao;
	beginTestTransaction(): Promise<void>;
	rollbackTestTransaction(): Promise<void>;
}
