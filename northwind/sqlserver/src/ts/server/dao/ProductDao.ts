import { DataSource, DeleteResult, EntityManager, Equal, FindManyOptions, FindOneOptions, FindOptionsRelations, MoreThan, MoreThanOrEqual, Raw } from 'typeorm';

import { CategoryRefInput, Product, ProductInput, SortOrder, SupplierRefInput } from '../../model/GraphQLModel.js';

import CategoryEntity from '../entities/CategoryEntity.js';
import ProductEntity from '../entities/ProductEntity.js';
import SupplierEntity from '../entities/SupplierEntity.js';

import ProductMapping from '../mappings/ProductMapping.js';

import { IAppContext } from '../AppContext.js';
import IProductDao from './IProductDao.js';

export default class ProductDao implements IProductDao {
	protected appContext: IAppContext;
	protected dataSource: DataSource;
	protected manager: EntityManager;

	public constructor(appContext: IAppContext, dataSource: DataSource, manager: EntityManager) {
		this.appContext = appContext;
		this.dataSource = dataSource;
		this.manager = manager;
	}

	public async createProduct(productInput: ProductInput): Promise<Product | null> {
		const repository = this.manager.getRepository(ProductEntity);
		const productEntity: ProductEntity = this.createProductEntity(productInput);
		const entity: ProductEntity = await repository.save(productEntity);
		const findEntity: ProductEntity | null = await this.findOneProductEntityByProductId(entity.productId, false);

		if (findEntity == null) {
			return null;
		}

		return this.copyProductEntity(findEntity);
	}

	public async deleteProductByCategory(category: CategoryRefInput): Promise<number> {
		const repository = this.manager.getRepository(ProductEntity);
		const result: DeleteResult = await repository.delete({
			category: {
				categoryId: Equal(category.categoryId)
			}
		});

		return result.affected ?? 0;
	}

	public async deleteProductByProductId(productId: number): Promise<number> {
		const repository = this.manager.getRepository(ProductEntity);
		const result: DeleteResult = await repository.delete({
			productId: Equal(productId)
		});

		return result.affected ?? 0;
	}

	public async deleteProductBySupplier(supplier: SupplierRefInput): Promise<number> {
		const repository = this.manager.getRepository(ProductEntity);
		const result: DeleteResult = await repository.delete({
			supplier: {
				supplierId: Equal(supplier.supplierId)
			}
		});

		return result.affected ?? 0;
	}

	public async readProductByCategoryPageAfter(category: CategoryRefInput, limit: number): Promise<Product[]> {

		if (limit > 100) {
			throw new Error("Page Limit exceeded");
		}

		const entities: ProductEntity[] = await this.findManyProductEntityByCategory(category, limit, false);

		return entities.map(entity => this.copyProductEntity(entity));
	}

	public async readProductByCategoryPageFrom(category: CategoryRefInput, limit: number): Promise<Product[]> {

		if (limit > 100) {
			throw new Error("Page Limit exceeded");
		}

		const entities: ProductEntity[] = await this.findManyProductEntityByCategory(category, limit, true);

		return entities.map(entity => this.copyProductEntity(entity));
	}

	public async readProductByPage(start: number, limit: number, order: SortOrder[]): Promise<Product[]> {
		const repository = this.manager.getRepository(ProductEntity);
		let findOptions: FindManyOptions<ProductEntity> = {
			skip: start,
			take: limit
		};

		if (limit > 100) {
			throw new Error("Page Limit exceeded");
		}

		findOptions.relations = this.getProductRelations();

		if (order.length > 0) {
			findOptions.order = {};
			order.forEach((sortOrder: SortOrder) => {
				const key = sortOrder.columnName;
				const direction = sortOrder.ascending ? "ASC" : "DESC";

				switch (key) {
					default:
						throw new Error("Invalid sort key: " + key);
					case "category":
						findOptions!.order!.category = { categoryId: direction };
						break;
					case "orderDetail":
						findOptions!.order!.orderDetail = { orderDetailId: direction };
						break;
					case "price":
						findOptions.order!.price = direction;
						break
					case "productId":
						findOptions.order!.productId = direction;
						break
					case "productName":
						findOptions.order!.productName = direction;
						break
					case "supplier":
						findOptions!.order!.supplier = { supplierId: direction };
						break;
					case "unit":
						findOptions.order!.unit = direction;
						break
				}
			})
		}

		const [entities] = await repository.findAndCount(findOptions);

		return entities.map(entity => this.copyProductEntity(entity));
	}

	public async readProductByProductId(productId: number): Promise<Product | null> {
		const entity: ProductEntity | null = await this.findOneProductEntityByProductId(productId, false);

		if (entity == null) {
			return null;
		}

		return this.copyProductEntity(entity);
	}

	public async readProductByProductIdPageAfter(productId: number, limit: number): Promise<Product[]> {

		if (limit > 100) {
			throw new Error("Page Limit exceeded");
		}

		const entities: ProductEntity[] = await this.findManyProductEntityByProductId(productId, limit, false);

		return entities.map(entity => this.copyProductEntity(entity));
	}

	public async readProductByProductIdPageFrom(productId: number, limit: number): Promise<Product[]> {

		if (limit > 100) {
			throw new Error("Page Limit exceeded");
		}

		const entities: ProductEntity[] = await this.findManyProductEntityByProductId(productId, limit, true);

		return entities.map(entity => this.copyProductEntity(entity));
	}

	public async readProductBySupplierPageAfter(supplier: SupplierRefInput, limit: number): Promise<Product[]> {

		if (limit > 100) {
			throw new Error("Page Limit exceeded");
		}

		const entities: ProductEntity[] = await this.findManyProductEntityBySupplier(supplier, limit, false);

		return entities.map(entity => this.copyProductEntity(entity));
	}

	public async readProductBySupplierPageFrom(supplier: SupplierRefInput, limit: number): Promise<Product[]> {

		if (limit > 100) {
			throw new Error("Page Limit exceeded");
		}

		const entities: ProductEntity[] = await this.findManyProductEntityBySupplier(supplier, limit, true);

		return entities.map(entity => this.copyProductEntity(entity));
	}

	public async readProductCount(): Promise<number> {
		const repository = this.manager.getRepository(ProductEntity);

		return await repository.count();
	}

	public async updateProduct(productInput: ProductInput): Promise<Product | null> {
		const repository = this.manager.getRepository(ProductEntity);
		const findEntity: ProductEntity | null = await this.findOneProductEntityByProductId(productInput.productId!, true);

		if (findEntity == null) {
			return null;
		}

		const updateProductEntity: ProductEntity = this.updateProductEntity(productInput, findEntity);
		const entity: ProductEntity = await repository.save(updateProductEntity);
		const result: ProductEntity | null = await this.findOneProductEntityByProductId(entity.productId, false);

		if (result == null) {
			return null;
		}

		return this.copyProductEntity(result);
	}

	protected copyProductEntity(productEntity: ProductEntity): Product {
		const product: Product = ProductMapping.fromEntity(productEntity);

		return product;
	}

	protected createProductEntity(productInput: ProductInput): ProductEntity {
		const productEntity: ProductEntity = new ProductEntity();

		return this.updateProductEntity(productInput, productEntity);
	}

	protected async findManyProductEntityByCategory(category: CategoryRefInput, limit: number, from: boolean): Promise<ProductEntity[]> {
		const repository = this.manager.getRepository(ProductEntity);
		let findOptions: FindManyOptions<ProductEntity> = {
			take: limit,
			order: {
				category: { categoryId: "ASC" }
			}
		};

		findOptions.relations = this.getProductRelations();

		if (from) {
			findOptions.where = {
				category: {
					categoryId: MoreThanOrEqual(category.categoryId)
				}
			}
		}
		else {
			findOptions.where = {
				category: {
					categoryId: MoreThan(category.categoryId)
				}
			}
		}

		return await repository.find(findOptions);
	}

	protected async findManyProductEntityByProductId(productId: number, limit: number, from: boolean): Promise<ProductEntity[]> {
		const repository = this.manager.getRepository(ProductEntity);
		let findOptions: FindManyOptions<ProductEntity> = {
			take: limit,
			order: {
				productId: "ASC"
			}
		};

		findOptions.relations = this.getProductRelations();

		if (from) {
			findOptions.where = {
				productId: MoreThanOrEqual(productId)
			}
		}
		else {
			findOptions.where = {
				productId: MoreThan(productId)
			}
		}

		return await repository.find(findOptions);
	}

	protected async findManyProductEntityBySupplier(supplier: SupplierRefInput, limit: number, from: boolean): Promise<ProductEntity[]> {
		const repository = this.manager.getRepository(ProductEntity);
		let findOptions: FindManyOptions<ProductEntity> = {
			take: limit,
			order: {
				supplier: { supplierId: "ASC" }
			}
		};

		findOptions.relations = this.getProductRelations();

		if (from) {
			findOptions.where = {
				supplier: {
					supplierId: MoreThanOrEqual(supplier.supplierId)
				}
			}
		}
		else {
			findOptions.where = {
				supplier: {
					supplierId: MoreThan(supplier.supplierId)
				}
			}
		}

		return await repository.find(findOptions);
	}

	protected async findOneProductEntityByProductId(productId: number, includeCascade: boolean): Promise<ProductEntity | null> {
		const repository = this.manager.getRepository(ProductEntity);
		let findOptions: FindOneOptions<ProductEntity> = {
			order: {
				productId: "ASC"
			}
		};

		findOptions.relations = (includeCascade) ? this.getProductCascadeRelations() : this.getProductRelations();

		findOptions.where = {
			productId: Equal(productId)
		}

		return await repository.findOne(findOptions);
	}

	protected getProductCascadeRelations(): FindOptionsRelations<ProductEntity> {
		return {
			supplier: true
		}
	}

	protected getProductRelations(): FindOptionsRelations<ProductEntity> {
		return {
			supplier: true
		}
	}

	protected updateProductEntity(productInput: ProductInput, productEntity: ProductEntity): ProductEntity {
		return ProductMapping.updateEntity(productInput, productEntity);
	}

}
