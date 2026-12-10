import { DataSource, QueryRunner } from 'typeorm';
import fs from 'fs';

import ActorEntity from '../entities/ActorEntity.js';
import ActorInfoView from '../entities/ActorInfoView.js';
import AddressEntity from '../entities/AddressEntity.js';
import CategoryEntity from '../entities/CategoryEntity.js';
import CityEntity from '../entities/CityEntity.js';
import CountryEntity from '../entities/CountryEntity.js';
import CustomerEntity from '../entities/CustomerEntity.js';
import CustomerListView from '../entities/CustomerListView.js';
import FilmActorEntity from '../entities/FilmActorEntity.js';
import FilmCategoryEntity from '../entities/FilmCategoryEntity.js';
import FilmEntity from '../entities/FilmEntity.js';
import FilmListView from '../entities/FilmListView.js';
import InventoryEntity from '../entities/InventoryEntity.js';
import LanguageEntity from '../entities/LanguageEntity.js';
import NicerButSlowerFilmListView from '../entities/NicerButSlowerFilmListView.js';
import PaymentEntity from '../entities/PaymentEntity.js';
import RentalEntity from '../entities/RentalEntity.js';
import SalesByFilmCategoryView from '../entities/SalesByFilmCategoryView.js';
import SalesByStoreView from '../entities/SalesByStoreView.js';
import StaffEntity from '../entities/StaffEntity.js';
import StaffListView from '../entities/StaffListView.js';
import StoreEntity from '../entities/StoreEntity.js';

import Dao from './Dao.js';
import { IAppContext } from '../AppContext.js';
import { IDao, IDaoManager } from './IDao.js';

function getConnection(): DataSource {
	return new DataSource({
		type: "postgres",
		database: "sakila",
		schema: "public",
		entities: [ActorEntity, ActorInfoView, AddressEntity, CategoryEntity, CityEntity, CountryEntity, CustomerEntity, CustomerListView, FilmEntity, FilmActorEntity, FilmCategoryEntity, FilmListView, InventoryEntity, LanguageEntity, NicerButSlowerFilmListView, PaymentEntity, RentalEntity, SalesByFilmCategoryView, SalesByStoreView, StaffEntity, StaffListView, StoreEntity],
		synchronize: true,
		logging: [],
		host: "localhost",
		port: 5432,
		username: process.env.DB_USER,
		password: process.env.DB_PASSWORD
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
	if (!fs.existsSync('.env')) {
		throw new Error("Missing environment file: .env");
	}

	const dataSource: DataSource = await getConnection().initialize();

	return new TypeORMDaoManager(appContext, dataSource);
}

