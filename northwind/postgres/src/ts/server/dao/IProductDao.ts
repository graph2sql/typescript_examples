import { CategoryRefInput, Product, ProductInput, SortOrder, SupplierRefInput } from '../../model/GraphQLModel.js';

export default interface IProductDao {
	createProduct(productInput: ProductInput): Promise<Product | null>;
	deleteProductByCategory(category: CategoryRefInput): Promise<number>;
	deleteProductByProductId(productId: number): Promise<number>;
	deleteProductBySupplier(supplier: SupplierRefInput): Promise<number>;
	readProductByCategoryPageAfter(category: CategoryRefInput, limit: number): Promise<Product[]>;
	readProductByCategoryPageFrom(category: CategoryRefInput, limit: number): Promise<Product[]>;
	readProductByPage(start: number, limit: number, order: SortOrder[]): Promise<Product[]>;
	readProductByProductId(productId: number): Promise<Product | null>;
	readProductByProductIdPageAfter(productId: number, limit: number): Promise<Product[]>;
	readProductByProductIdPageFrom(productId: number, limit: number): Promise<Product[]>;
	readProductBySupplierPageAfter(supplier: SupplierRefInput, limit: number): Promise<Product[]>;
	readProductBySupplierPageFrom(supplier: SupplierRefInput, limit: number): Promise<Product[]>;
	readProductCount(): Promise<number>;
	updateProduct(productInput: ProductInput): Promise<Product | null>;
}
