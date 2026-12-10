import { FilmRefInput, Inventory, InventoryInput, SortOrder, StoreRefInput } from '../../model/GraphQLModel.js';

export default interface IInventoryDao {
	createInventory(inventoryInput: InventoryInput): Promise<Inventory | null>;
	deleteInventoryByFilmId(filmId: FilmRefInput): Promise<number>;
	deleteInventoryByInventoryId(inventoryId: number): Promise<number>;
	deleteInventoryByStoreId(storeId: StoreRefInput): Promise<number>;
	deleteInventoryByStoreIdFilmId(storeId: StoreRefInput, filmId: FilmRefInput): Promise<number>;
	readInventoryByFilmIdPageAfter(filmId: FilmRefInput, limit: number): Promise<Inventory[]>;
	readInventoryByFilmIdPageFrom(filmId: FilmRefInput, limit: number): Promise<Inventory[]>;
	readInventoryByInventoryId(inventoryId: number): Promise<Inventory | null>;
	readInventoryByInventoryIdPageAfter(inventoryId: number, limit: number): Promise<Inventory[]>;
	readInventoryByInventoryIdPageFrom(inventoryId: number, limit: number): Promise<Inventory[]>;
	readInventoryByPage(start: number, limit: number, order: SortOrder[]): Promise<Inventory[]>;
	readInventoryByStoreIdFilmIdPageAfter(storeId: StoreRefInput, filmId: FilmRefInput, limit: number): Promise<Inventory[]>;
	readInventoryByStoreIdFilmIdPageFrom(storeId: StoreRefInput, filmId: FilmRefInput, limit: number): Promise<Inventory[]>;
	readInventoryByStoreIdPageAfter(storeId: StoreRefInput, limit: number): Promise<Inventory[]>;
	readInventoryByStoreIdPageFrom(storeId: StoreRefInput, limit: number): Promise<Inventory[]>;
	readInventoryCount(): Promise<number>;
	updateInventory(inventoryInput: InventoryInput): Promise<Inventory | null>;
}
