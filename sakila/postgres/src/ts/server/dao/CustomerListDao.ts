import { DataSource, DeleteResult, EntityManager, FindManyOptions, FindOneOptions, FindOptionsRelations, Raw } from 'typeorm';

import { CustomerList, SortOrder } from '../../model/GraphQLModel.js';

import CustomerListView from '../entities/CustomerListView.js';

import CustomerListMapping from '../mappings/CustomerListMapping.js';

import { IAppContext } from '../AppContext.js';
import ICustomerListDao from './ICustomerListDao.js';

export default class CustomerListDao implements ICustomerListDao {
	protected appContext: IAppContext;
	protected dataSource: DataSource;
	protected manager: EntityManager;

	public constructor(appContext: IAppContext, dataSource: DataSource, manager: EntityManager) {
		this.appContext = appContext;
		this.dataSource = dataSource;
		this.manager = manager;
	}

	public async readCustomerListByPage(start: number, limit: number, order: SortOrder[]): Promise<CustomerList[]> {
		const repository = this.manager.getRepository(CustomerListView);
		let findOptions: FindManyOptions<CustomerListView> = {
			skip: start,
			take: limit
		};

		if (limit > 100) {
			throw new Error("Page Limit exceeded");
		}

		if (order.length > 0) {
			findOptions.order = {};
			order.forEach((sortOrder: SortOrder) => {
				const key = sortOrder.columnName;
				const direction = sortOrder.ascending ? "ASC" : "DESC";

				switch (key) {
					default:
						throw new Error("Invalid sort key: " + key);
					case "address":
						findOptions.order!.address = direction;
						break
					case "city":
						findOptions.order!.city = direction;
						break
					case "country":
						findOptions.order!.country = direction;
						break
					case "id":
						findOptions.order!.id = direction;
						break
					case "name":
						findOptions.order!.name = direction;
						break
					case "notes":
						findOptions.order!.notes = direction;
						break
					case "phone":
						findOptions.order!.phone = direction;
						break
					case "sid":
						findOptions.order!.sid = direction;
						break
					case "zipCode":
						findOptions.order!.zipCode = direction;
						break
				}
			})
		}

		const [entities] = await repository.findAndCount(findOptions);

		return entities.map(entity => this.copyCustomerListView(entity));
	}

	public async readCustomerListCount(): Promise<number> {
		const repository = this.manager.getRepository(CustomerListView);

		return await repository.count();
	}

	protected copyCustomerListView(customerListView: CustomerListView): CustomerListView {
		const customerList: CustomerListView = CustomerListMapping.fromEntity(customerListView);

		return customerList;
	}

}
