import { DataSource, EntityManager } from 'typeorm';

import { IAppContext } from '../AppContext.js';
import { IDao } from './IDao.js';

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

import ActorDao from './ActorDao.js';
import ActorInfoDao from './ActorInfoDao.js';
import AddressDao from './AddressDao.js';
import CategoryDao from './CategoryDao.js';
import CityDao from './CityDao.js';
import CountryDao from './CountryDao.js';
import CustomerDao from './CustomerDao.js';
import CustomerListDao from './CustomerListDao.js';
import FilmDao from './FilmDao.js';
import FilmActorDao from './FilmActorDao.js';
import FilmCategoryDao from './FilmCategoryDao.js';
import FilmListDao from './FilmListDao.js';
import FilmTextDao from './FilmTextDao.js';
import InventoryDao from './InventoryDao.js';
import LanguageDao from './LanguageDao.js';
import NicerButSlowerFilmListDao from './NicerButSlowerFilmListDao.js';
import PaymentDao from './PaymentDao.js';
import RentalDao from './RentalDao.js';
import SalesByFilmCategoryDao from './SalesByFilmCategoryDao.js';
import SalesByStoreDao from './SalesByStoreDao.js';
import StaffDao from './StaffDao.js';
import StaffListDao from './StaffListDao.js';
import StoreDao from './StoreDao.js';

export default class Dao implements IDao {
	protected appContext: IAppContext;
	protected dataSource: DataSource;
	protected actorDao: IActorDao;
	protected actorInfoDao: IActorInfoDao;
	protected addressDao: IAddressDao;
	protected categoryDao: ICategoryDao;
	protected cityDao: ICityDao;
	protected countryDao: ICountryDao;
	protected customerDao: ICustomerDao;
	protected customerListDao: ICustomerListDao;
	protected filmDao: IFilmDao;
	protected filmActorDao: IFilmActorDao;
	protected filmCategoryDao: IFilmCategoryDao;
	protected filmListDao: IFilmListDao;
	protected filmTextDao: IFilmTextDao;
	protected inventoryDao: IInventoryDao;
	protected languageDao: ILanguageDao;
	protected nicerButSlowerFilmListDao: INicerButSlowerFilmListDao;
	protected paymentDao: IPaymentDao;
	protected rentalDao: IRentalDao;
	protected salesByFilmCategoryDao: ISalesByFilmCategoryDao;
	protected salesByStoreDao: ISalesByStoreDao;
	protected staffDao: IStaffDao;
	protected staffListDao: IStaffListDao;
	protected storeDao: IStoreDao;

	public constructor(appContext: IAppContext, dataSource: DataSource, manager: EntityManager) {
		this.appContext = appContext;
		this.dataSource = dataSource;
		this.actorDao = this.createActorDao(appContext, dataSource, manager);
		this.actorInfoDao = this.createActorInfoDao(appContext, dataSource, manager);
		this.addressDao = this.createAddressDao(appContext, dataSource, manager);
		this.categoryDao = this.createCategoryDao(appContext, dataSource, manager);
		this.cityDao = this.createCityDao(appContext, dataSource, manager);
		this.countryDao = this.createCountryDao(appContext, dataSource, manager);
		this.customerDao = this.createCustomerDao(appContext, dataSource, manager);
		this.customerListDao = this.createCustomerListDao(appContext, dataSource, manager);
		this.filmDao = this.createFilmDao(appContext, dataSource, manager);
		this.filmActorDao = this.createFilmActorDao(appContext, dataSource, manager);
		this.filmCategoryDao = this.createFilmCategoryDao(appContext, dataSource, manager);
		this.filmListDao = this.createFilmListDao(appContext, dataSource, manager);
		this.filmTextDao = this.createFilmTextDao(appContext, dataSource, manager);
		this.inventoryDao = this.createInventoryDao(appContext, dataSource, manager);
		this.languageDao = this.createLanguageDao(appContext, dataSource, manager);
		this.nicerButSlowerFilmListDao = this.createNicerButSlowerFilmListDao(appContext, dataSource, manager);
		this.paymentDao = this.createPaymentDao(appContext, dataSource, manager);
		this.rentalDao = this.createRentalDao(appContext, dataSource, manager);
		this.salesByFilmCategoryDao = this.createSalesByFilmCategoryDao(appContext, dataSource, manager);
		this.salesByStoreDao = this.createSalesByStoreDao(appContext, dataSource, manager);
		this.staffDao = this.createStaffDao(appContext, dataSource, manager);
		this.staffListDao = this.createStaffListDao(appContext, dataSource, manager);
		this.storeDao = this.createStoreDao(appContext, dataSource, manager);
	}

	public getActorDao(): IActorDao {
		return this.actorDao;
	}

	public getActorInfoDao(): IActorInfoDao {
		return this.actorInfoDao;
	}

	public getAddressDao(): IAddressDao {
		return this.addressDao;
	}

	public getCategoryDao(): ICategoryDao {
		return this.categoryDao;
	}

	public getCityDao(): ICityDao {
		return this.cityDao;
	}

	public getCountryDao(): ICountryDao {
		return this.countryDao;
	}

	public getCustomerDao(): ICustomerDao {
		return this.customerDao;
	}

	public getCustomerListDao(): ICustomerListDao {
		return this.customerListDao;
	}

	public getFilmDao(): IFilmDao {
		return this.filmDao;
	}

	public getFilmActorDao(): IFilmActorDao {
		return this.filmActorDao;
	}

	public getFilmCategoryDao(): IFilmCategoryDao {
		return this.filmCategoryDao;
	}

	public getFilmListDao(): IFilmListDao {
		return this.filmListDao;
	}

	public getFilmTextDao(): IFilmTextDao {
		return this.filmTextDao;
	}

	public getInventoryDao(): IInventoryDao {
		return this.inventoryDao;
	}

	public getLanguageDao(): ILanguageDao {
		return this.languageDao;
	}

	public getNicerButSlowerFilmListDao(): INicerButSlowerFilmListDao {
		return this.nicerButSlowerFilmListDao;
	}

	public getPaymentDao(): IPaymentDao {
		return this.paymentDao;
	}

	public getRentalDao(): IRentalDao {
		return this.rentalDao;
	}

	public getSalesByFilmCategoryDao(): ISalesByFilmCategoryDao {
		return this.salesByFilmCategoryDao;
	}

	public getSalesByStoreDao(): ISalesByStoreDao {
		return this.salesByStoreDao;
	}

	public getStaffDao(): IStaffDao {
		return this.staffDao;
	}

	public getStaffListDao(): IStaffListDao {
		return this.staffListDao;
	}

	public getStoreDao(): IStoreDao {
		return this.storeDao;
	}

	public async shutdown(): Promise<void> {
		return await this.dataSource.destroy();
	}

	protected createActorDao(appContext: IAppContext, dataSource: DataSource, manager: EntityManager): IActorDao {
		return this.actorDao = new ActorDao(appContext, dataSource, manager);
	}

	protected createActorInfoDao(appContext: IAppContext, dataSource: DataSource, manager: EntityManager): IActorInfoDao {
		return this.actorInfoDao = new ActorInfoDao(appContext, dataSource, manager);
	}

	protected createAddressDao(appContext: IAppContext, dataSource: DataSource, manager: EntityManager): IAddressDao {
		return this.addressDao = new AddressDao(appContext, dataSource, manager);
	}

	protected createCategoryDao(appContext: IAppContext, dataSource: DataSource, manager: EntityManager): ICategoryDao {
		return this.categoryDao = new CategoryDao(appContext, dataSource, manager);
	}

	protected createCityDao(appContext: IAppContext, dataSource: DataSource, manager: EntityManager): ICityDao {
		return this.cityDao = new CityDao(appContext, dataSource, manager);
	}

	protected createCountryDao(appContext: IAppContext, dataSource: DataSource, manager: EntityManager): ICountryDao {
		return this.countryDao = new CountryDao(appContext, dataSource, manager);
	}

	protected createCustomerDao(appContext: IAppContext, dataSource: DataSource, manager: EntityManager): ICustomerDao {
		return this.customerDao = new CustomerDao(appContext, dataSource, manager);
	}

	protected createCustomerListDao(appContext: IAppContext, dataSource: DataSource, manager: EntityManager): ICustomerListDao {
		return this.customerListDao = new CustomerListDao(appContext, dataSource, manager);
	}

	protected createFilmDao(appContext: IAppContext, dataSource: DataSource, manager: EntityManager): IFilmDao {
		return this.filmDao = new FilmDao(appContext, dataSource, manager);
	}

	protected createFilmActorDao(appContext: IAppContext, dataSource: DataSource, manager: EntityManager): IFilmActorDao {
		return this.filmActorDao = new FilmActorDao(appContext, dataSource, manager);
	}

	protected createFilmCategoryDao(appContext: IAppContext, dataSource: DataSource, manager: EntityManager): IFilmCategoryDao {
		return this.filmCategoryDao = new FilmCategoryDao(appContext, dataSource, manager);
	}

	protected createFilmListDao(appContext: IAppContext, dataSource: DataSource, manager: EntityManager): IFilmListDao {
		return this.filmListDao = new FilmListDao(appContext, dataSource, manager);
	}

	protected createFilmTextDao(appContext: IAppContext, dataSource: DataSource, manager: EntityManager): IFilmTextDao {
		return this.filmTextDao = new FilmTextDao(appContext, dataSource, manager);
	}

	protected createInventoryDao(appContext: IAppContext, dataSource: DataSource, manager: EntityManager): IInventoryDao {
		return this.inventoryDao = new InventoryDao(appContext, dataSource, manager);
	}

	protected createLanguageDao(appContext: IAppContext, dataSource: DataSource, manager: EntityManager): ILanguageDao {
		return this.languageDao = new LanguageDao(appContext, dataSource, manager);
	}

	protected createNicerButSlowerFilmListDao(appContext: IAppContext, dataSource: DataSource, manager: EntityManager): INicerButSlowerFilmListDao {
		return this.nicerButSlowerFilmListDao = new NicerButSlowerFilmListDao(appContext, dataSource, manager);
	}

	protected createPaymentDao(appContext: IAppContext, dataSource: DataSource, manager: EntityManager): IPaymentDao {
		return this.paymentDao = new PaymentDao(appContext, dataSource, manager);
	}

	protected createRentalDao(appContext: IAppContext, dataSource: DataSource, manager: EntityManager): IRentalDao {
		return this.rentalDao = new RentalDao(appContext, dataSource, manager);
	}

	protected createSalesByFilmCategoryDao(appContext: IAppContext, dataSource: DataSource, manager: EntityManager): ISalesByFilmCategoryDao {
		return this.salesByFilmCategoryDao = new SalesByFilmCategoryDao(appContext, dataSource, manager);
	}

	protected createSalesByStoreDao(appContext: IAppContext, dataSource: DataSource, manager: EntityManager): ISalesByStoreDao {
		return this.salesByStoreDao = new SalesByStoreDao(appContext, dataSource, manager);
	}

	protected createStaffDao(appContext: IAppContext, dataSource: DataSource, manager: EntityManager): IStaffDao {
		return this.staffDao = new StaffDao(appContext, dataSource, manager);
	}

	protected createStaffListDao(appContext: IAppContext, dataSource: DataSource, manager: EntityManager): IStaffListDao {
		return this.staffListDao = new StaffListDao(appContext, dataSource, manager);
	}

	protected createStoreDao(appContext: IAppContext, dataSource: DataSource, manager: EntityManager): IStoreDao {
		return this.storeDao = new StoreDao(appContext, dataSource, manager);
	}

}
