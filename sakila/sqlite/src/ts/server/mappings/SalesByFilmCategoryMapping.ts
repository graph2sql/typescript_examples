import { SalesByFilmCategory, SalesByFilmCategoryInput } from '../../model/GraphQLModel.js';

import SalesByFilmCategoryView from '../entities/SalesByFilmCategoryView.js';

export default class SalesByFilmCategoryMapping {
	public static fromEntity(entity: SalesByFilmCategoryView): SalesByFilmCategory {
		return {
			category: entity.category,
			totalSales: entity.totalSales
		};
	}

	public static toEntity(input: SalesByFilmCategoryInput): SalesByFilmCategoryView {
		const entity: SalesByFilmCategoryView = new SalesByFilmCategoryView();

		entity.category = input.category!;
		entity.totalSales = input.totalSales!;

		return entity;
	}

	public static updateEntity(input: SalesByFilmCategoryInput, entity: SalesByFilmCategoryView): SalesByFilmCategoryView {
		if (input.category != null) {
			entity.category = input.category!;
		}
		else {
			entity.category = null!;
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
