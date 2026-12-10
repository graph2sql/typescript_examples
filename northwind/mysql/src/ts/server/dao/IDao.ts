import ICategoryDao from './ICategoryDao.js';
import ICustomerDao from './ICustomerDao.js';
import IEmployeeDao from './IEmployeeDao.js';
import IOrderDetailDao from './IOrderDetailDao.js';
import IProductDao from './IProductDao.js';
import IPurchaseOrderDao from './IPurchaseOrderDao.js';
import IShipperDao from './IShipperDao.js';
import ISupplierDao from './ISupplierDao.js';

export interface IDao {
	getCategoryDao(): ICategoryDao;
	getCustomerDao(): ICustomerDao;
	getEmployeeDao(): IEmployeeDao;
	getOrderDetailDao(): IOrderDetailDao;
	getProductDao(): IProductDao;
	getPurchaseOrderDao(): IPurchaseOrderDao;
	getShipperDao(): IShipperDao;
	getSupplierDao(): ISupplierDao;
	shutdown(): Promise<void>;
}

export interface IDaoManager {
	getDao(): IDao;
	beginTestTransaction(): Promise<void>;
	rollbackTestTransaction(): Promise<void>;
}
