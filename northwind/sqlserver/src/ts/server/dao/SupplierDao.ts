import { DataSource, DeleteResult, EntityManager, Equal, FindManyOptions, FindOneOptions, FindOptionsRelations, MoreThan, MoreThanOrEqual, Raw } from 'typeorm';

import { SortOrder, Supplier, SupplierInput, SupplierProductInput } from '../../model/GraphQLModel.js';

import ProductEntity from '../entities/ProductEntity.js';
import SupplierEntity from '../entities/SupplierEntity.js';

import SupplierMapping from '../mappings/SupplierMapping.js';

import { IAppContext } from '../AppContext.js';
import ISupplierDao from './ISupplierDao.js';

export default class SupplierDao implements ISupplierDao {
	protected appContext: IAppContext;
	protected dataSource: DataSource;
	protected manager: EntityManager;

	public constructor(appContext: IAppContext, dataSource: DataSource, manager: EntityManager) {
		this.appContext = appContext;
		this.dataSource = dataSource;
		this.manager = manager;
	}

	public async createSupplier(supplierInput: SupplierInput): Promise<Supplier | null> {
		const repository = this.manager.getRepository(SupplierEntity);
		const supplierEntity: SupplierEntity = this.createSupplierEntity(supplierInput);
		const entity: SupplierEntity = await repository.save(supplierEntity);
		const findEntity: SupplierEntity | null = await this.findOneSupplierEntityBySupplierId(entity.supplierId, false);

		if (findEntity == null) {
			return null;
		}

		return this.copySupplierEntity(findEntity);
	}

	public async deleteSupplierBySupplierId(supplierId: number): Promise<number> {
		const repository = this.manager.getRepository(SupplierEntity);
		const result: DeleteResult = await repository.delete({
			supplierId: Equal(supplierId)
		});

		return result.affected ?? 0;
	}

	public async readSupplierByPage(start: number, limit: number, order: SortOrder[]): Promise<Supplier[]> {
		const repository = this.manager.getRepository(SupplierEntity);
		let findOptions: FindManyOptions<SupplierEntity> = {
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
					case "contactName":
						findOptions.order!.contactName = direction;
						break
					case "country":
						findOptions.order!.country = direction;
						break
					case "phone":
						findOptions.order!.phone = direction;
						break
					case "postalCode":
						findOptions.order!.postalCode = direction;
						break
					case "product":
						findOptions!.order!.product = { productId: direction };
						break;
					case "supplierId":
						findOptions.order!.supplierId = direction;
						break
					case "supplierName":
						findOptions.order!.supplierName = direction;
						break
				}
			})
		}

		const [entities] = await repository.findAndCount(findOptions);

		return entities.map(entity => this.copySupplierEntity(entity));
	}

	public async readSupplierBySupplierId(supplierId: number): Promise<Supplier | null> {
		const entity: SupplierEntity | null = await this.findOneSupplierEntityBySupplierId(supplierId, false);

		if (entity == null) {
			return null;
		}

		return this.copySupplierEntity(entity);
	}

	public async readSupplierBySupplierIdPageAfter(supplierId: number, limit: number): Promise<Supplier[]> {

		if (limit > 100) {
			throw new Error("Page Limit exceeded");
		}

		const entities: SupplierEntity[] = await this.findManySupplierEntityBySupplierId(supplierId, limit, false);

		return entities.map(entity => this.copySupplierEntity(entity));
	}

	public async readSupplierBySupplierIdPageFrom(supplierId: number, limit: number): Promise<Supplier[]> {

		if (limit > 100) {
			throw new Error("Page Limit exceeded");
		}

		const entities: SupplierEntity[] = await this.findManySupplierEntityBySupplierId(supplierId, limit, true);

		return entities.map(entity => this.copySupplierEntity(entity));
	}

	public async readSupplierCount(): Promise<number> {
		const repository = this.manager.getRepository(SupplierEntity);

		return await repository.count();
	}

	public async updateSupplier(supplierInput: SupplierInput): Promise<Supplier | null> {
		const repository = this.manager.getRepository(SupplierEntity);
		const findEntity: SupplierEntity | null = await this.findOneSupplierEntityBySupplierId(supplierInput.supplierId!, true);

		if (findEntity == null) {
			return null;
		}

		const productKey = (e) => `${e.productId}`;
		const productIncoming = new Set(supplierInput.product.map(productKey));
		const productRemove: ProductEntity[] = findEntity.product.filter(e => !productIncoming.has(productKey(e)));

		if (productRemove.length > 0) {
			await this.manager.getRepository(ProductEntity).remove(productRemove);
		}

		const updateSupplierEntity: SupplierEntity = this.updateSupplierEntity(supplierInput, findEntity);
		const entity: SupplierEntity = await repository.save(updateSupplierEntity);
		const result: SupplierEntity | null = await this.findOneSupplierEntityBySupplierId(entity.supplierId, false);

		if (result == null) {
			return null;
		}

		return this.copySupplierEntity(result);
	}

	protected copySupplierEntity(supplierEntity: SupplierEntity): Supplier {
		const supplier: Supplier = SupplierMapping.fromEntity(supplierEntity);

		return supplier;
	}

	protected createSupplierEntity(supplierInput: SupplierInput): SupplierEntity {
		const supplierEntity: SupplierEntity = new SupplierEntity();

		return this.updateSupplierEntity(supplierInput, supplierEntity);
	}

	protected async findManySupplierEntityBySupplierId(supplierId: number, limit: number, from: boolean): Promise<SupplierEntity[]> {
		const repository = this.manager.getRepository(SupplierEntity);
		let findOptions: FindManyOptions<SupplierEntity> = {
			take: limit,
			order: {
				supplierId: "ASC"
			}
		};

		if (from) {
			findOptions.where = {
				supplierId: MoreThanOrEqual(supplierId)
			}
		}
		else {
			findOptions.where = {
				supplierId: MoreThan(supplierId)
			}
		}

		return await repository.find(findOptions);
	}

	protected async findOneSupplierEntityBySupplierId(supplierId: number, includeCascade: boolean): Promise<SupplierEntity | null> {
		const repository = this.manager.getRepository(SupplierEntity);
		let findOptions: FindOneOptions<SupplierEntity> = {
			order: {
				supplierId: "ASC"
			}
		};

		findOptions.relations = (includeCascade) ? this.getSupplierCascadeRelations() : this.getSupplierRelations();

		findOptions.where = {
			supplierId: Equal(supplierId)
		}

		return await repository.findOne(findOptions);
	}

	protected getSupplierCascadeRelations(): FindOptionsRelations<SupplierEntity> {
		return {
			product: {
				supplier: true
			}
		}
	}

	protected getSupplierRelations(): FindOptionsRelations<SupplierEntity> {
		return {
		}
	}

	protected updateSupplierEntity(supplierInput: SupplierInput, supplierEntity: SupplierEntity): SupplierEntity {
		return SupplierMapping.updateEntity(supplierInput, supplierEntity);
	}

}
