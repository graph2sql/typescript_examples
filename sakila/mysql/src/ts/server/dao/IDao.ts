import IActorDao from './IActorDao.js';
import IActorInfoDao from './IActorInfoDao.js';
import IAddressDao from './IAddressDao.js';
import ICategoryDao from './ICategoryDao.js';
import ICityDao from './ICityDao.js';
import ICountryDao from './ICountryDao.js';
import ICustomerDao from './ICustomerDao.js';
import ICustomerListDao from './ICustomerListDao.js';
import IFilmDao from './IFilmDao.js';
import IFilmActorDao from './IFilmActorDao.js';
import IFilmCategoryDao from './IFilmCategoryDao.js';
import IFilmListDao from './IFilmListDao.js';
import IFilmTextDao from './IFilmTextDao.js';
import IInventoryDao from './IInventoryDao.js';
import ILanguageDao from './ILanguageDao.js';
import INicerButSlowerFilmListDao from './INicerButSlowerFilmListDao.js';
import IPaymentDao from './IPaymentDao.js';
import IRentalDao from './IRentalDao.js';
import ISalesByFilmCategoryDao from './ISalesByFilmCategoryDao.js';
import ISalesByStoreDao from './ISalesByStoreDao.js';
import IStaffDao from './IStaffDao.js';
import IStaffListDao from './IStaffListDao.js';
import IStoreDao from './IStoreDao.js';

export interface IDao {
	getActorDao(): IActorDao;
	getActorInfoDao(): IActorInfoDao;
	getAddressDao(): IAddressDao;
	getCategoryDao(): ICategoryDao;
	getCityDao(): ICityDao;
	getCountryDao(): ICountryDao;
	getCustomerDao(): ICustomerDao;
	getCustomerListDao(): ICustomerListDao;
	getFilmDao(): IFilmDao;
	getFilmActorDao(): IFilmActorDao;
	getFilmCategoryDao(): IFilmCategoryDao;
	getFilmListDao(): IFilmListDao;
	getFilmTextDao(): IFilmTextDao;
	getInventoryDao(): IInventoryDao;
	getLanguageDao(): ILanguageDao;
	getNicerButSlowerFilmListDao(): INicerButSlowerFilmListDao;
	getPaymentDao(): IPaymentDao;
	getRentalDao(): IRentalDao;
	getSalesByFilmCategoryDao(): ISalesByFilmCategoryDao;
	getSalesByStoreDao(): ISalesByStoreDao;
	getStaffDao(): IStaffDao;
	getStaffListDao(): IStaffListDao;
	getStoreDao(): IStoreDao;
	shutdown(): Promise<void>;
}

export interface IDaoManager {
	getDao(): IDao;
	beginTestTransaction(): Promise<void>;
	rollbackTestTransaction(): Promise<void>;
}
