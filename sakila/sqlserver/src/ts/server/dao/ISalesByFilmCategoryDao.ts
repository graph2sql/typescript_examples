import { SalesByFilmCategory, SortOrder } from '../../model/GraphQLModel.js';

export default interface ISalesByFilmCategoryDao {
	readSalesByFilmCategoryByPage(start: number, limit: number, order: SortOrder[]): Promise<SalesByFilmCategory[]>;
	readSalesByFilmCategoryCount(): Promise<number>;
}
