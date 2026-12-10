import { Category, CategoryInput, SortOrder } from '../../model/GraphQLModel.js';

export default interface ICategoryDao {
	createCategory(categoryInput: CategoryInput): Promise<Category | null>;
	deleteCategoryByCategoryId(categoryId: number): Promise<number>;
	readCategoryByCategoryId(categoryId: number): Promise<Category | null>;
	readCategoryByCategoryIdPageAfter(categoryId: number, limit: number): Promise<Category[]>;
	readCategoryByCategoryIdPageFrom(categoryId: number, limit: number): Promise<Category[]>;
	readCategoryByPage(start: number, limit: number, order: SortOrder[]): Promise<Category[]>;
	readCategoryCount(): Promise<number>;
	updateCategory(categoryInput: CategoryInput): Promise<Category | null>;
}
