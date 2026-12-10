import { SortOrder, StaffList } from '../../model/GraphQLModel.js';

export default interface IStaffListDao {
	readStaffListByPage(start: number, limit: number, order: SortOrder[]): Promise<StaffList[]>;
	readStaffListCount(): Promise<number>;
}
