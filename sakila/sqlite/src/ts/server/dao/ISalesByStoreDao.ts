import { SalesByStore, SortOrder } from '../../model/GraphQLModel.js';

export default interface ISalesByStoreDao {
	readSalesByStoreByPage(start: number, limit: number, order: SortOrder[]): Promise<SalesByStore[]>;
	readSalesByStoreCount(): Promise<number>;
}
