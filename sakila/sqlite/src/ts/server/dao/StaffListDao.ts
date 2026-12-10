import { DataSource, DeleteResult, EntityManager, FindManyOptions, FindOneOptions, FindOptionsRelations, Raw } from 'typeorm';

import { SortOrder, StaffList } from '../../model/GraphQLModel.js';

import StaffListView from '../entities/StaffListView.js';

import StaffListMapping from '../mappings/StaffListMapping.js';

import { IAppContext } from '../AppContext.js';
import IStaffListDao from './IStaffListDao.js';

export default class StaffListDao implements IStaffListDao {
	protected appContext: IAppContext;
	protected dataSource: DataSource;
	protected manager: EntityManager;

	public constructor(appContext: IAppContext, dataSource: DataSource, manager: EntityManager) {
		this.appContext = appContext;
		this.dataSource = dataSource;
		this.manager = manager;
	}

	public async readStaffListByPage(start: number, limit: number, order: SortOrder[]): Promise<StaffList[]> {
		const repository = this.manager.getRepository(StaffListView);
		let findOptions: FindManyOptions<StaffListView> = {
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

		return entities.map(entity => this.copyStaffListView(entity));
	}

	public async readStaffListCount(): Promise<number> {
		const repository = this.manager.getRepository(StaffListView);

		return await repository.count();
	}

	protected copyStaffListView(staffListView: StaffListView): StaffListView {
		const staffList: StaffListView = StaffListMapping.fromEntity(staffListView);

		return staffList;
	}

}
