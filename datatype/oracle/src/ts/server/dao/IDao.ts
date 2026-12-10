import IOracleDataTypesDao from './IOracleDataTypesDao.js';

export interface IDao {
	getOracleDataTypesDao(): IOracleDataTypesDao;
	shutdown(): Promise<void>;
}

export interface IDaoManager {
	getDao(): IDao;
	beginTestTransaction(): Promise<void>;
	rollbackTestTransaction(): Promise<void>;
}
