import { FilmInventoryInput, Inventory, InventoryInput, InventoryRefInput, StoreInventoryInput } from '../../model/GraphQLModel.js';

import InventoryEntity from '../entities/InventoryEntity.js';

import FilmMapping from './FilmMapping.js';
import RentalMapping from './RentalMapping.js';
import StoreMapping from './StoreMapping.js';

export default class InventoryMapping {
	public static fromEntity(entity: InventoryEntity): Inventory {
		return {
			inventoryId: entity.inventoryId,
			lastUpdate: entity.lastUpdate,
			filmId: FilmMapping.fromEntity(entity.filmId),
			storeId: StoreMapping.fromEntity(entity.storeId),
			rental: entity.rental.map(e => RentalMapping.fromEntity(e))
		};
	}

	public static toEntity(input: InventoryRefInput): InventoryEntity {
		const entity: InventoryEntity = new InventoryEntity();

		entity.inventoryId = input.inventoryId;

		return entity;
	}

	public static toEntityFromFilmInventoryInput(input: FilmInventoryInput): InventoryEntity {
		const entity: InventoryEntity = new InventoryEntity();

		entity.inventoryId = input.inventoryId!;
		entity.lastUpdate = input.lastUpdate;
		entity.storeId = StoreMapping.toEntity(input.storeId);
		entity.rental = input.rental.map(e => RentalMapping.toEntityFromInventoryRentalInput(e));

		return entity;
	}

	public static toEntityFromStoreInventoryInput(input: StoreInventoryInput): InventoryEntity {
		const entity: InventoryEntity = new InventoryEntity();

		entity.inventoryId = input.inventoryId!;
		entity.lastUpdate = input.lastUpdate;
		entity.filmId = FilmMapping.toEntity(input.filmId);
		entity.rental = input.rental.map(e => RentalMapping.toEntityFromInventoryRentalInput(e));

		return entity;
	}

	public static updateEntity(input: InventoryInput, entity: InventoryEntity): InventoryEntity {
		entity.inventoryId = input.inventoryId!;
		entity.lastUpdate = input.lastUpdate;
		entity.filmId = FilmMapping.toEntity(input.filmId);
		entity.storeId = StoreMapping.toEntity(input.storeId);
		entity.rental = input.rental.map(e => RentalMapping.toEntityFromInventoryRentalInput(e));

		return entity;
	}
}
