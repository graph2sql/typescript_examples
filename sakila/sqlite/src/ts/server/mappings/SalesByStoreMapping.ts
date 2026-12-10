import { SalesByStore, SalesByStoreInput } from '../../model/GraphQLModel.js';

import SalesByStoreView from '../entities/SalesByStoreView.js';

export default class SalesByStoreMapping {
	public static fromEntity(entity: SalesByStoreView): SalesByStore {
		return {
			storeId: entity.storeId,
			store: entity.store,
			manager: entity.manager,
			totalSales: entity.totalSales
		};
	}

	public static toEntity(input: SalesByStoreInput): SalesByStoreView {
		const entity: SalesByStoreView = new SalesByStoreView();

		entity.storeId = input.storeId!;
		entity.store = input.store!;
		entity.manager = input.manager!;
		entity.totalSales = input.totalSales!;

		return entity;
	}

	public static updateEntity(input: SalesByStoreInput, entity: SalesByStoreView): SalesByStoreView {
		if (input.storeId != null) {
			entity.storeId = input.storeId!;
		}
		else {
			entity.storeId = null!;
		}
		if (input.store != null) {
			entity.store = input.store!;
		}
		else {
			entity.store = null!;
		}
		if (input.manager != null) {
			entity.manager = input.manager!;
		}
		else {
			entity.manager = null!;
		}
		if (input.totalSales != null) {
			entity.totalSales = input.totalSales!;
		}
		else {
			entity.totalSales = null!;
		}

		return entity;
	}
}
