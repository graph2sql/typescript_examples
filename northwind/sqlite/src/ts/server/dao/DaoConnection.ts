import { DataSource, QueryRunner } from 'typeorm';

import CategoryEntity from '../entities/CategoryEntity.js';
import CustomerEntity from '../entities/CustomerEntity.js';
import EmployeeEntity from '../entities/EmployeeEntity.js';
import OrderDetailEntity from '../entities/OrderDetailEntity.js';
import ProductEntity from '../entities/ProductEntity.js';
import PurchaseOrderEntity from '../entities/PurchaseOrderEntity.js';
import ShipperEntity from '../entities/ShipperEntity.js';
import SupplierEntity from '../entities/SupplierEntity.js';

import Dao from './Dao.js';
import { IAppContext } from '../AppContext.js';
import { IDao, IDaoManager } from './IDao.js';

function getConnection(): DataSource {
	return new DataSource({
		type: "better-sqlite3",
		database: "/Users/james/sqlite3/northwind.sqlite",
		entities: [CategoryEntity, CustomerEntity, EmployeeEntity, OrderDetailEntity, ProductEntity, PurchaseOrderEntity, ShipperEntity, SupplierEntity],
		logging: [],
		synchronize: true
	});
}

class TypeORMDaoManager implements IDaoManager {
	protected appContext: IAppContext;
	protected dataSource: DataSource;
	protected dao: IDao;
	protected queryRunner?: QueryRunner;

	public constructor(appContext: IAppContext, dataSource: DataSource) {
		this.appContext = appContext;
		this.dataSource = dataSource;
		this.dao = new Dao(appContext, dataSource, dataSource.manager);
	}

	public getDao(): IDao {
		return this.dao;
	}

	public async beginTestTransaction(): Promise<void> {
		this.queryRunner = this.dataSource.createQueryRunner();
		await this.queryRunner.connect();
		await this.queryRunner.startTransaction();
		this.dao = new Dao(this.appContext, this.dataSource, this.queryRunner.manager);
	}

	public async rollbackTestTransaction(): Promise<void> {
		if (!this.queryRunner) {
			throw new Error("beginTestTransactionmust be called first");
		}
		await this.queryRunner.rollbackTransaction();
		await this.queryRunner.release();
	}

}

export default async function getDaoManager(appContext: IAppContext): Promise<IDaoManager> {
	const dataSource: DataSource = await getConnection().initialize();

	return new TypeORMDaoManager(appContext, dataSource);
}

