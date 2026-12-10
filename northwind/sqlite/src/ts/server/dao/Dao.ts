import { DataSource, EntityManager } from 'typeorm';

import { IAppContext } from '../AppContext.js';
import { IDao } from './IDao.js';

import ICategoryDao from './ICategoryDao.js';
import ICustomerDao from './ICustomerDao.js';
import IEmployeeDao from './IEmployeeDao.js';
import IOrderDetailDao from './IOrderDetailDao.js';
import IProductDao from './IProductDao.js';
import IPurchaseOrderDao from './IPurchaseOrderDao.js';
import IShipperDao from './IShipperDao.js';
import ISupplierDao from './ISupplierDao.js';

import CategoryDao from './CategoryDao.js';
import CustomerDao from './CustomerDao.js';
import EmployeeDao from './EmployeeDao.js';
import OrderDetailDao from './OrderDetailDao.js';
import ProductDao from './ProductDao.js';
import PurchaseOrderDao from './PurchaseOrderDao.js';
import ShipperDao from './ShipperDao.js';
import SupplierDao from './SupplierDao.js';

export default class Dao implements IDao {
	protected appContext: IAppContext;
	protected dataSource: DataSource;
	protected categoryDao: ICategoryDao;
	protected customerDao: ICustomerDao;
	protected employeeDao: IEmployeeDao;
	protected orderDetailDao: IOrderDetailDao;
	protected productDao: IProductDao;
	protected purchaseOrderDao: IPurchaseOrderDao;
	protected shipperDao: IShipperDao;
	protected supplierDao: ISupplierDao;

	public constructor(appContext: IAppContext, dataSource: DataSource, manager: EntityManager) {
		this.appContext = appContext;
		this.dataSource = dataSource;
		this.categoryDao = this.createCategoryDao(appContext, dataSource, manager);
		this.customerDao = this.createCustomerDao(appContext, dataSource, manager);
		this.employeeDao = this.createEmployeeDao(appContext, dataSource, manager);
		this.orderDetailDao = this.createOrderDetailDao(appContext, dataSource, manager);
		this.productDao = this.createProductDao(appContext, dataSource, manager);
		this.purchaseOrderDao = this.createPurchaseOrderDao(appContext, dataSource, manager);
		this.shipperDao = this.createShipperDao(appContext, dataSource, manager);
		this.supplierDao = this.createSupplierDao(appContext, dataSource, manager);
	}

	public getCategoryDao(): ICategoryDao {
		return this.categoryDao;
	}

	public getCustomerDao(): ICustomerDao {
		return this.customerDao;
	}

	public getEmployeeDao(): IEmployeeDao {
		return this.employeeDao;
	}

	public getOrderDetailDao(): IOrderDetailDao {
		return this.orderDetailDao;
	}

	public getProductDao(): IProductDao {
		return this.productDao;
	}

	public getPurchaseOrderDao(): IPurchaseOrderDao {
		return this.purchaseOrderDao;
	}

	public getShipperDao(): IShipperDao {
		return this.shipperDao;
	}

	public getSupplierDao(): ISupplierDao {
		return this.supplierDao;
	}

	public async shutdown(): Promise<void> {
		return await this.dataSource.destroy();
	}

	protected createCategoryDao(appContext: IAppContext, dataSource: DataSource, manager: EntityManager): ICategoryDao {
		return this.categoryDao = new CategoryDao(appContext, dataSource, manager);
	}

	protected createCustomerDao(appContext: IAppContext, dataSource: DataSource, manager: EntityManager): ICustomerDao {
		return this.customerDao = new CustomerDao(appContext, dataSource, manager);
	}

	protected createEmployeeDao(appContext: IAppContext, dataSource: DataSource, manager: EntityManager): IEmployeeDao {
		return this.employeeDao = new EmployeeDao(appContext, dataSource, manager);
	}

	protected createOrderDetailDao(appContext: IAppContext, dataSource: DataSource, manager: EntityManager): IOrderDetailDao {
		return this.orderDetailDao = new OrderDetailDao(appContext, dataSource, manager);
	}

	protected createProductDao(appContext: IAppContext, dataSource: DataSource, manager: EntityManager): IProductDao {
		return this.productDao = new ProductDao(appContext, dataSource, manager);
	}

	protected createPurchaseOrderDao(appContext: IAppContext, dataSource: DataSource, manager: EntityManager): IPurchaseOrderDao {
		return this.purchaseOrderDao = new PurchaseOrderDao(appContext, dataSource, manager);
	}

	protected createShipperDao(appContext: IAppContext, dataSource: DataSource, manager: EntityManager): IShipperDao {
		return this.shipperDao = new ShipperDao(appContext, dataSource, manager);
	}

	protected createSupplierDao(appContext: IAppContext, dataSource: DataSource, manager: EntityManager): ISupplierDao {
		return this.supplierDao = new SupplierDao(appContext, dataSource, manager);
	}

}
