import { PubSub } from 'graphql-subscriptions';

import { Actor, ActorInfo, ActorInfoQueryReadActorInfoByPage, ActorInfoQueryResolvers, ActorMutationCreateActor, ActorMutationDeleteActorByActorId, ActorMutationDeleteActorByLastName, ActorMutationResolvers, ActorMutationUpdateActor, ActorQueryReadActorByActorId, ActorQueryReadActorByActorIdPageAfter, ActorQueryReadActorByActorIdPageFrom, ActorQueryReadActorByLastNamePageAfter, ActorQueryReadActorByLastNamePageFrom, ActorQueryReadActorByPage, ActorQueryResolvers, Address, AddressMutationCreateAddress, AddressMutationDeleteAddressByAddressId, AddressMutationDeleteAddressByCityId, AddressMutationResolvers, AddressMutationUpdateAddress, AddressQueryReadAddressByAddressId, AddressQueryReadAddressByAddressIdPageAfter, AddressQueryReadAddressByAddressIdPageFrom, AddressQueryReadAddressByCityIdPageAfter, AddressQueryReadAddressByCityIdPageFrom, AddressQueryReadAddressByPage, AddressQueryResolvers, Category, CategoryMutationCreateCategory, CategoryMutationDeleteCategoryByCategoryId, CategoryMutationResolvers, CategoryMutationUpdateCategory, CategoryQueryReadCategoryByCategoryId, CategoryQueryReadCategoryByCategoryIdPageAfter, CategoryQueryReadCategoryByCategoryIdPageFrom, CategoryQueryReadCategoryByPage, CategoryQueryResolvers, City, CityMutationCreateCity, CityMutationDeleteCityByCityId, CityMutationDeleteCityByCountryId, CityMutationResolvers, CityMutationUpdateCity, CityQueryReadCityByCityId, CityQueryReadCityByCityIdPageAfter, CityQueryReadCityByCityIdPageFrom, CityQueryReadCityByCountryIdPageAfter, CityQueryReadCityByCountryIdPageFrom, CityQueryReadCityByPage, CityQueryResolvers, Country, CountryMutationCreateCountry, CountryMutationDeleteCountryByCountryId, CountryMutationResolvers, CountryMutationUpdateCountry, CountryQueryReadCountryByCountryId, CountryQueryReadCountryByCountryIdPageAfter, CountryQueryReadCountryByCountryIdPageFrom, CountryQueryReadCountryByPage, CountryQueryResolvers, Customer, CustomerList, CustomerListQueryReadCustomerListByPage, CustomerListQueryResolvers, CustomerMutationCreateCustomer, CustomerMutationDeleteCustomerByAddressId, CustomerMutationDeleteCustomerByCustomerId, CustomerMutationDeleteCustomerByLastName, CustomerMutationDeleteCustomerByStoreId, CustomerMutationResolvers, CustomerMutationUpdateCustomer, CustomerQueryReadCustomerByAddressIdPageAfter, CustomerQueryReadCustomerByAddressIdPageFrom, CustomerQueryReadCustomerByCustomerId, CustomerQueryReadCustomerByCustomerIdPageAfter, CustomerQueryReadCustomerByCustomerIdPageFrom, CustomerQueryReadCustomerByLastNamePageAfter, CustomerQueryReadCustomerByLastNamePageFrom, CustomerQueryReadCustomerByPage, CustomerQueryReadCustomerByStoreIdPageAfter, CustomerQueryReadCustomerByStoreIdPageFrom, CustomerQueryResolvers, EntitySubscriptionPayload, EntitySubscriptionResolvers, Film, FilmActor, FilmActorMutationCreateFilmActor, FilmActorMutationDeleteFilmActorByActorId, FilmActorMutationDeleteFilmActorByActorIdFilmId, FilmActorMutationDeleteFilmActorByFilmId, FilmActorMutationResolvers, FilmActorMutationUpdateFilmActor, FilmActorQueryReadFilmActorByActorIdFilmId, FilmActorQueryReadFilmActorByActorIdFilmIdPageAfter, FilmActorQueryReadFilmActorByActorIdFilmIdPageFrom, FilmActorQueryReadFilmActorByActorIdPageAfter, FilmActorQueryReadFilmActorByActorIdPageFrom, FilmActorQueryReadFilmActorByFilmIdPageAfter, FilmActorQueryReadFilmActorByFilmIdPageFrom, FilmActorQueryReadFilmActorByPage, FilmActorQueryResolvers, FilmCategory, FilmCategoryMutationCreateFilmCategory, FilmCategoryMutationDeleteFilmCategoryByCategoryId, FilmCategoryMutationDeleteFilmCategoryByFilmId, FilmCategoryMutationDeleteFilmCategoryByFilmIdCategoryId, FilmCategoryMutationResolvers, FilmCategoryMutationUpdateFilmCategory, FilmCategoryQueryReadFilmCategoryByCategoryIdPageAfter, FilmCategoryQueryReadFilmCategoryByCategoryIdPageFrom, FilmCategoryQueryReadFilmCategoryByFilmIdCategoryId, FilmCategoryQueryReadFilmCategoryByFilmIdCategoryIdPageAfter, FilmCategoryQueryReadFilmCategoryByFilmIdCategoryIdPageFrom, FilmCategoryQueryReadFilmCategoryByFilmIdPageAfter, FilmCategoryQueryReadFilmCategoryByFilmIdPageFrom, FilmCategoryQueryReadFilmCategoryByPage, FilmCategoryQueryResolvers, FilmList, FilmListQueryReadFilmListByPage, FilmListQueryResolvers, FilmMutationCreateFilm, FilmMutationDeleteFilmByFilmId, FilmMutationDeleteFilmByLanguageId, FilmMutationDeleteFilmByOriginalLanguageId, FilmMutationDeleteFilmByTitle, FilmMutationResolvers, FilmMutationUpdateFilm, FilmQueryReadFilmByFilmId, FilmQueryReadFilmByFilmIdPageAfter, FilmQueryReadFilmByFilmIdPageFrom, FilmQueryReadFilmByLanguageIdPageAfter, FilmQueryReadFilmByLanguageIdPageFrom, FilmQueryReadFilmByOriginalLanguageIdPageAfter, FilmQueryReadFilmByOriginalLanguageIdPageFrom, FilmQueryReadFilmByPage, FilmQueryReadFilmByTitlePageAfter, FilmQueryReadFilmByTitlePageFrom, FilmQueryResolvers, FilmText, FilmTextMutationCreateFilmText, FilmTextMutationDeleteFilmTextByFilmId, FilmTextMutationDeleteFilmTextByTitleDescription, FilmTextMutationResolvers, FilmTextMutationUpdateFilmText, FilmTextQueryReadFilmTextByFilmId, FilmTextQueryReadFilmTextByFilmIdPageAfter, FilmTextQueryReadFilmTextByFilmIdPageFrom, FilmTextQueryReadFilmTextByPage, FilmTextQueryReadFilmTextByTitleDescriptionPageAfter, FilmTextQueryReadFilmTextByTitleDescriptionPageFrom, FilmTextQueryResolvers, Inventory, InventoryMutationCreateInventory, InventoryMutationDeleteInventoryByFilmId, InventoryMutationDeleteInventoryByInventoryId, InventoryMutationDeleteInventoryByStoreId, InventoryMutationDeleteInventoryByStoreIdFilmId, InventoryMutationResolvers, InventoryMutationUpdateInventory, InventoryQueryReadInventoryByFilmIdPageAfter, InventoryQueryReadInventoryByFilmIdPageFrom, InventoryQueryReadInventoryByInventoryId, InventoryQueryReadInventoryByInventoryIdPageAfter, InventoryQueryReadInventoryByInventoryIdPageFrom, InventoryQueryReadInventoryByPage, InventoryQueryReadInventoryByStoreIdFilmIdPageAfter, InventoryQueryReadInventoryByStoreIdFilmIdPageFrom, InventoryQueryReadInventoryByStoreIdPageAfter, InventoryQueryReadInventoryByStoreIdPageFrom, InventoryQueryResolvers, Language, LanguageMutationCreateLanguage, LanguageMutationDeleteLanguageByLanguageId, LanguageMutationResolvers, LanguageMutationUpdateLanguage, LanguageQueryReadLanguageByLanguageId, LanguageQueryReadLanguageByLanguageIdPageAfter, LanguageQueryReadLanguageByLanguageIdPageFrom, LanguageQueryReadLanguageByPage, LanguageQueryResolvers, NicerButSlowerFilmList, NicerButSlowerFilmListQueryReadNicerButSlowerFilmListByPage, NicerButSlowerFilmListQueryResolvers, Payment, PaymentMutationCreatePayment, PaymentMutationDeletePaymentByCustomerId, PaymentMutationDeletePaymentByPaymentId, PaymentMutationDeletePaymentByRentalId, PaymentMutationDeletePaymentByStaffId, PaymentMutationResolvers, PaymentMutationUpdatePayment, PaymentQueryReadPaymentByCustomerIdPageAfter, PaymentQueryReadPaymentByCustomerIdPageFrom, PaymentQueryReadPaymentByPage, PaymentQueryReadPaymentByPaymentId, PaymentQueryReadPaymentByPaymentIdPageAfter, PaymentQueryReadPaymentByPaymentIdPageFrom, PaymentQueryReadPaymentByRentalIdPageAfter, PaymentQueryReadPaymentByRentalIdPageFrom, PaymentQueryReadPaymentByStaffIdPageAfter, PaymentQueryReadPaymentByStaffIdPageFrom, PaymentQueryResolvers, Rental, RentalMutationCreateRental, RentalMutationDeleteRentalByCustomerId, RentalMutationDeleteRentalByInventoryId, RentalMutationDeleteRentalByRentalDateInventoryIdCustomerId, RentalMutationDeleteRentalByRentalId, RentalMutationDeleteRentalByStaffId, RentalMutationResolvers, RentalMutationUpdateRental, RentalQueryReadRentalByCustomerIdPageAfter, RentalQueryReadRentalByCustomerIdPageFrom, RentalQueryReadRentalByInventoryIdPageAfter, RentalQueryReadRentalByInventoryIdPageFrom, RentalQueryReadRentalByPage, RentalQueryReadRentalByRentalDateInventoryIdCustomerId, RentalQueryReadRentalByRentalDateInventoryIdCustomerIdPageAfter, RentalQueryReadRentalByRentalDateInventoryIdCustomerIdPageFrom, RentalQueryReadRentalByRentalId, RentalQueryReadRentalByRentalIdPageAfter, RentalQueryReadRentalByRentalIdPageFrom, RentalQueryReadRentalByStaffIdPageAfter, RentalQueryReadRentalByStaffIdPageFrom, RentalQueryResolvers, SalesByFilmCategory, SalesByFilmCategoryQueryReadSalesByFilmCategoryByPage, SalesByFilmCategoryQueryResolvers, SalesByStore, SalesByStoreQueryReadSalesByStoreByPage, SalesByStoreQueryResolvers, Staff, StaffList, StaffListQueryReadStaffListByPage, StaffListQueryResolvers, StaffMutationCreateStaff, StaffMutationDeleteStaffByAddressId, StaffMutationDeleteStaffByStaffId, StaffMutationDeleteStaffByStoreId, StaffMutationResolvers, StaffMutationUpdateStaff, StaffQueryReadStaffByAddressIdPageAfter, StaffQueryReadStaffByAddressIdPageFrom, StaffQueryReadStaffByPage, StaffQueryReadStaffByStaffId, StaffQueryReadStaffByStaffIdPageAfter, StaffQueryReadStaffByStaffIdPageFrom, StaffQueryReadStaffByStoreIdPageAfter, StaffQueryReadStaffByStoreIdPageFrom, StaffQueryResolvers, Store, StoreMutationCreateStore, StoreMutationDeleteStoreByAddressId, StoreMutationDeleteStoreByManagerStaffId, StoreMutationDeleteStoreByStoreId, StoreMutationResolvers, StoreMutationUpdateStore, StoreQueryReadStoreByAddressIdPageAfter, StoreQueryReadStoreByAddressIdPageFrom, StoreQueryReadStoreByManagerStaffId, StoreQueryReadStoreByManagerStaffIdPageAfter, StoreQueryReadStoreByManagerStaffIdPageFrom, StoreQueryReadStoreByPage, StoreQueryReadStoreByStoreId, StoreQueryReadStoreByStoreIdPageAfter, StoreQueryReadStoreByStoreIdPageFrom, StoreQueryResolvers, SubscriptionAction, SubscriptionEntityDelete } from '../model/GraphQLModel.js';
import { IAppContext } from './AppContext.js';
import { IDao } from './dao/IDao.js';

export function getActorMutationResolvers(appContext: IAppContext): ActorMutationResolvers {
	const dao: IDao = appContext.daoManager.getDao();
	const pubsub: PubSub = appContext.pubsub;

	return {
		createActor: async (obj, args: ActorMutationCreateActor, context, info): Promise<Actor | null> => {
			const actor: Actor | null = await dao.getActorDao().createActor(args.actor);

			if (actor) {
				pubsub.publish("EntitySubscription", { entity: "Actor", action: SubscriptionAction.created, data: actor });
			}
			return actor;
		},
		deleteActorByActorId: async (obj, args: ActorMutationDeleteActorByActorId, context, info): Promise<boolean> => {
			const rowsDeleted: number = await dao.getActorDao().deleteActorByActorId(args.actorId);

			if (rowsDeleted > 0) {
				pubsub.publish("EntitySubscription", { entity: "Actor", action: SubscriptionAction.deleted, data: { entity: "Actor", rowsDeleted: rowsDeleted } });
			}
			return rowsDeleted > 0;
		},
		deleteActorByLastName: async (obj, args: ActorMutationDeleteActorByLastName, context, info): Promise<boolean> => {
			const rowsDeleted: number = await dao.getActorDao().deleteActorByLastName(args.lastName);

			if (rowsDeleted > 0) {
				pubsub.publish("EntitySubscription", { entity: "Actor", action: SubscriptionAction.deleted, data: { entity: "Actor", rowsDeleted: rowsDeleted } });
			}
			return rowsDeleted > 0;
		},
		updateActor: async (obj, args: ActorMutationUpdateActor, context, info): Promise<Actor | null> => {
			const actor: Actor | null = await dao.getActorDao().updateActor(args.actor);

			if (actor) {
				pubsub.publish("EntitySubscription", { entity: "Actor", action: SubscriptionAction.updated, data: actor });
			}
			return actor;
		},
	};
}

export function getAddressMutationResolvers(appContext: IAppContext): AddressMutationResolvers {
	const dao: IDao = appContext.daoManager.getDao();
	const pubsub: PubSub = appContext.pubsub;

	return {
		createAddress: async (obj, args: AddressMutationCreateAddress, context, info): Promise<Address | null> => {
			const address: Address | null = await dao.getAddressDao().createAddress(args.address);

			if (address) {
				pubsub.publish("EntitySubscription", { entity: "Address", action: SubscriptionAction.created, data: address });
			}
			return address;
		},
		deleteAddressByAddressId: async (obj, args: AddressMutationDeleteAddressByAddressId, context, info): Promise<boolean> => {
			const rowsDeleted: number = await dao.getAddressDao().deleteAddressByAddressId(args.addressId);

			if (rowsDeleted > 0) {
				pubsub.publish("EntitySubscription", { entity: "Address", action: SubscriptionAction.deleted, data: { entity: "Address", rowsDeleted: rowsDeleted } });
			}
			return rowsDeleted > 0;
		},
		deleteAddressByCityId: async (obj, args: AddressMutationDeleteAddressByCityId, context, info): Promise<boolean> => {
			const rowsDeleted: number = await dao.getAddressDao().deleteAddressByCityId(args.cityId);

			if (rowsDeleted > 0) {
				pubsub.publish("EntitySubscription", { entity: "Address", action: SubscriptionAction.deleted, data: { entity: "Address", rowsDeleted: rowsDeleted } });
			}
			return rowsDeleted > 0;
		},
		updateAddress: async (obj, args: AddressMutationUpdateAddress, context, info): Promise<Address | null> => {
			const address: Address | null = await dao.getAddressDao().updateAddress(args.address);

			if (address) {
				pubsub.publish("EntitySubscription", { entity: "Address", action: SubscriptionAction.updated, data: address });
			}
			return address;
		},
	};
}

export function getCategoryMutationResolvers(appContext: IAppContext): CategoryMutationResolvers {
	const dao: IDao = appContext.daoManager.getDao();
	const pubsub: PubSub = appContext.pubsub;

	return {
		createCategory: async (obj, args: CategoryMutationCreateCategory, context, info): Promise<Category | null> => {
			const category: Category | null = await dao.getCategoryDao().createCategory(args.category);

			if (category) {
				pubsub.publish("EntitySubscription", { entity: "Category", action: SubscriptionAction.created, data: category });
			}
			return category;
		},
		deleteCategoryByCategoryId: async (obj, args: CategoryMutationDeleteCategoryByCategoryId, context, info): Promise<boolean> => {
			const rowsDeleted: number = await dao.getCategoryDao().deleteCategoryByCategoryId(args.categoryId);

			if (rowsDeleted > 0) {
				pubsub.publish("EntitySubscription", { entity: "Category", action: SubscriptionAction.deleted, data: { entity: "Category", rowsDeleted: rowsDeleted } });
			}
			return rowsDeleted > 0;
		},
		updateCategory: async (obj, args: CategoryMutationUpdateCategory, context, info): Promise<Category | null> => {
			const category: Category | null = await dao.getCategoryDao().updateCategory(args.category);

			if (category) {
				pubsub.publish("EntitySubscription", { entity: "Category", action: SubscriptionAction.updated, data: category });
			}
			return category;
		},
	};
}

export function getCityMutationResolvers(appContext: IAppContext): CityMutationResolvers {
	const dao: IDao = appContext.daoManager.getDao();
	const pubsub: PubSub = appContext.pubsub;

	return {
		createCity: async (obj, args: CityMutationCreateCity, context, info): Promise<City | null> => {
			const city: City | null = await dao.getCityDao().createCity(args.city);

			if (city) {
				pubsub.publish("EntitySubscription", { entity: "City", action: SubscriptionAction.created, data: city });
			}
			return city;
		},
		deleteCityByCityId: async (obj, args: CityMutationDeleteCityByCityId, context, info): Promise<boolean> => {
			const rowsDeleted: number = await dao.getCityDao().deleteCityByCityId(args.cityId);

			if (rowsDeleted > 0) {
				pubsub.publish("EntitySubscription", { entity: "City", action: SubscriptionAction.deleted, data: { entity: "City", rowsDeleted: rowsDeleted } });
			}
			return rowsDeleted > 0;
		},
		deleteCityByCountryId: async (obj, args: CityMutationDeleteCityByCountryId, context, info): Promise<boolean> => {
			const rowsDeleted: number = await dao.getCityDao().deleteCityByCountryId(args.countryId);

			if (rowsDeleted > 0) {
				pubsub.publish("EntitySubscription", { entity: "City", action: SubscriptionAction.deleted, data: { entity: "City", rowsDeleted: rowsDeleted } });
			}
			return rowsDeleted > 0;
		},
		updateCity: async (obj, args: CityMutationUpdateCity, context, info): Promise<City | null> => {
			const city: City | null = await dao.getCityDao().updateCity(args.city);

			if (city) {
				pubsub.publish("EntitySubscription", { entity: "City", action: SubscriptionAction.updated, data: city });
			}
			return city;
		},
	};
}

export function getCountryMutationResolvers(appContext: IAppContext): CountryMutationResolvers {
	const dao: IDao = appContext.daoManager.getDao();
	const pubsub: PubSub = appContext.pubsub;

	return {
		createCountry: async (obj, args: CountryMutationCreateCountry, context, info): Promise<Country | null> => {
			const country: Country | null = await dao.getCountryDao().createCountry(args.country);

			if (country) {
				pubsub.publish("EntitySubscription", { entity: "Country", action: SubscriptionAction.created, data: country });
			}
			return country;
		},
		deleteCountryByCountryId: async (obj, args: CountryMutationDeleteCountryByCountryId, context, info): Promise<boolean> => {
			const rowsDeleted: number = await dao.getCountryDao().deleteCountryByCountryId(args.countryId);

			if (rowsDeleted > 0) {
				pubsub.publish("EntitySubscription", { entity: "Country", action: SubscriptionAction.deleted, data: { entity: "Country", rowsDeleted: rowsDeleted } });
			}
			return rowsDeleted > 0;
		},
		updateCountry: async (obj, args: CountryMutationUpdateCountry, context, info): Promise<Country | null> => {
			const country: Country | null = await dao.getCountryDao().updateCountry(args.country);

			if (country) {
				pubsub.publish("EntitySubscription", { entity: "Country", action: SubscriptionAction.updated, data: country });
			}
			return country;
		},
	};
}

export function getCustomerMutationResolvers(appContext: IAppContext): CustomerMutationResolvers {
	const dao: IDao = appContext.daoManager.getDao();
	const pubsub: PubSub = appContext.pubsub;

	return {
		createCustomer: async (obj, args: CustomerMutationCreateCustomer, context, info): Promise<Customer | null> => {
			const customer: Customer | null = await dao.getCustomerDao().createCustomer(args.customer);

			if (customer) {
				pubsub.publish("EntitySubscription", { entity: "Customer", action: SubscriptionAction.created, data: customer });
			}
			return customer;
		},
		deleteCustomerByAddressId: async (obj, args: CustomerMutationDeleteCustomerByAddressId, context, info): Promise<boolean> => {
			const rowsDeleted: number = await dao.getCustomerDao().deleteCustomerByAddressId(args.addressId);

			if (rowsDeleted > 0) {
				pubsub.publish("EntitySubscription", { entity: "Customer", action: SubscriptionAction.deleted, data: { entity: "Customer", rowsDeleted: rowsDeleted } });
			}
			return rowsDeleted > 0;
		},
		deleteCustomerByCustomerId: async (obj, args: CustomerMutationDeleteCustomerByCustomerId, context, info): Promise<boolean> => {
			const rowsDeleted: number = await dao.getCustomerDao().deleteCustomerByCustomerId(args.customerId);

			if (rowsDeleted > 0) {
				pubsub.publish("EntitySubscription", { entity: "Customer", action: SubscriptionAction.deleted, data: { entity: "Customer", rowsDeleted: rowsDeleted } });
			}
			return rowsDeleted > 0;
		},
		deleteCustomerByLastName: async (obj, args: CustomerMutationDeleteCustomerByLastName, context, info): Promise<boolean> => {
			const rowsDeleted: number = await dao.getCustomerDao().deleteCustomerByLastName(args.lastName);

			if (rowsDeleted > 0) {
				pubsub.publish("EntitySubscription", { entity: "Customer", action: SubscriptionAction.deleted, data: { entity: "Customer", rowsDeleted: rowsDeleted } });
			}
			return rowsDeleted > 0;
		},
		deleteCustomerByStoreId: async (obj, args: CustomerMutationDeleteCustomerByStoreId, context, info): Promise<boolean> => {
			const rowsDeleted: number = await dao.getCustomerDao().deleteCustomerByStoreId(args.storeId);

			if (rowsDeleted > 0) {
				pubsub.publish("EntitySubscription", { entity: "Customer", action: SubscriptionAction.deleted, data: { entity: "Customer", rowsDeleted: rowsDeleted } });
			}
			return rowsDeleted > 0;
		},
		updateCustomer: async (obj, args: CustomerMutationUpdateCustomer, context, info): Promise<Customer | null> => {
			const customer: Customer | null = await dao.getCustomerDao().updateCustomer(args.customer);

			if (customer) {
				pubsub.publish("EntitySubscription", { entity: "Customer", action: SubscriptionAction.updated, data: customer });
			}
			return customer;
		},
	};
}

export function getFilmMutationResolvers(appContext: IAppContext): FilmMutationResolvers {
	const dao: IDao = appContext.daoManager.getDao();
	const pubsub: PubSub = appContext.pubsub;

	return {
		createFilm: async (obj, args: FilmMutationCreateFilm, context, info): Promise<Film | null> => {
			const film: Film | null = await dao.getFilmDao().createFilm(args.film);

			if (film) {
				pubsub.publish("EntitySubscription", { entity: "Film", action: SubscriptionAction.created, data: film });
			}
			return film;
		},
		deleteFilmByFilmId: async (obj, args: FilmMutationDeleteFilmByFilmId, context, info): Promise<boolean> => {
			const rowsDeleted: number = await dao.getFilmDao().deleteFilmByFilmId(args.filmId);

			if (rowsDeleted > 0) {
				pubsub.publish("EntitySubscription", { entity: "Film", action: SubscriptionAction.deleted, data: { entity: "Film", rowsDeleted: rowsDeleted } });
			}
			return rowsDeleted > 0;
		},
		deleteFilmByLanguageId: async (obj, args: FilmMutationDeleteFilmByLanguageId, context, info): Promise<boolean> => {
			const rowsDeleted: number = await dao.getFilmDao().deleteFilmByLanguageId(args.languageId);

			if (rowsDeleted > 0) {
				pubsub.publish("EntitySubscription", { entity: "Film", action: SubscriptionAction.deleted, data: { entity: "Film", rowsDeleted: rowsDeleted } });
			}
			return rowsDeleted > 0;
		},
		deleteFilmByOriginalLanguageId: async (obj, args: FilmMutationDeleteFilmByOriginalLanguageId, context, info): Promise<boolean> => {
			const rowsDeleted: number = await dao.getFilmDao().deleteFilmByOriginalLanguageId(args.originalLanguageId);

			if (rowsDeleted > 0) {
				pubsub.publish("EntitySubscription", { entity: "Film", action: SubscriptionAction.deleted, data: { entity: "Film", rowsDeleted: rowsDeleted } });
			}
			return rowsDeleted > 0;
		},
		deleteFilmByTitle: async (obj, args: FilmMutationDeleteFilmByTitle, context, info): Promise<boolean> => {
			const rowsDeleted: number = await dao.getFilmDao().deleteFilmByTitle(args.title);

			if (rowsDeleted > 0) {
				pubsub.publish("EntitySubscription", { entity: "Film", action: SubscriptionAction.deleted, data: { entity: "Film", rowsDeleted: rowsDeleted } });
			}
			return rowsDeleted > 0;
		},
		updateFilm: async (obj, args: FilmMutationUpdateFilm, context, info): Promise<Film | null> => {
			const film: Film | null = await dao.getFilmDao().updateFilm(args.film);

			if (film) {
				pubsub.publish("EntitySubscription", { entity: "Film", action: SubscriptionAction.updated, data: film });
			}
			return film;
		},
	};
}

export function getFilmActorMutationResolvers(appContext: IAppContext): FilmActorMutationResolvers {
	const dao: IDao = appContext.daoManager.getDao();
	const pubsub: PubSub = appContext.pubsub;

	return {
		createFilmActor: async (obj, args: FilmActorMutationCreateFilmActor, context, info): Promise<FilmActor | null> => {
			const filmActor: FilmActor | null = await dao.getFilmActorDao().createFilmActor(args.filmActor);

			if (filmActor) {
				pubsub.publish("EntitySubscription", { entity: "FilmActor", action: SubscriptionAction.created, data: filmActor });
			}
			return filmActor;
		},
		deleteFilmActorByActorId: async (obj, args: FilmActorMutationDeleteFilmActorByActorId, context, info): Promise<boolean> => {
			const rowsDeleted: number = await dao.getFilmActorDao().deleteFilmActorByActorId(args.actorId);

			if (rowsDeleted > 0) {
				pubsub.publish("EntitySubscription", { entity: "FilmActor", action: SubscriptionAction.deleted, data: { entity: "FilmActor", rowsDeleted: rowsDeleted } });
			}
			return rowsDeleted > 0;
		},
		deleteFilmActorByActorIdFilmId: async (obj, args: FilmActorMutationDeleteFilmActorByActorIdFilmId, context, info): Promise<boolean> => {
			const rowsDeleted: number = await dao.getFilmActorDao().deleteFilmActorByActorIdFilmId(args.actorId, args.filmId);

			if (rowsDeleted > 0) {
				pubsub.publish("EntitySubscription", { entity: "FilmActor", action: SubscriptionAction.deleted, data: { entity: "FilmActor", rowsDeleted: rowsDeleted } });
			}
			return rowsDeleted > 0;
		},
		deleteFilmActorByFilmId: async (obj, args: FilmActorMutationDeleteFilmActorByFilmId, context, info): Promise<boolean> => {
			const rowsDeleted: number = await dao.getFilmActorDao().deleteFilmActorByFilmId(args.filmId);

			if (rowsDeleted > 0) {
				pubsub.publish("EntitySubscription", { entity: "FilmActor", action: SubscriptionAction.deleted, data: { entity: "FilmActor", rowsDeleted: rowsDeleted } });
			}
			return rowsDeleted > 0;
		},
		updateFilmActor: async (obj, args: FilmActorMutationUpdateFilmActor, context, info): Promise<FilmActor | null> => {
			const filmActor: FilmActor | null = await dao.getFilmActorDao().updateFilmActor(args.filmActor);

			if (filmActor) {
				pubsub.publish("EntitySubscription", { entity: "FilmActor", action: SubscriptionAction.updated, data: filmActor });
			}
			return filmActor;
		},
	};
}

export function getFilmCategoryMutationResolvers(appContext: IAppContext): FilmCategoryMutationResolvers {
	const dao: IDao = appContext.daoManager.getDao();
	const pubsub: PubSub = appContext.pubsub;

	return {
		createFilmCategory: async (obj, args: FilmCategoryMutationCreateFilmCategory, context, info): Promise<FilmCategory | null> => {
			const filmCategory: FilmCategory | null = await dao.getFilmCategoryDao().createFilmCategory(args.filmCategory);

			if (filmCategory) {
				pubsub.publish("EntitySubscription", { entity: "FilmCategory", action: SubscriptionAction.created, data: filmCategory });
			}
			return filmCategory;
		},
		deleteFilmCategoryByCategoryId: async (obj, args: FilmCategoryMutationDeleteFilmCategoryByCategoryId, context, info): Promise<boolean> => {
			const rowsDeleted: number = await dao.getFilmCategoryDao().deleteFilmCategoryByCategoryId(args.categoryId);

			if (rowsDeleted > 0) {
				pubsub.publish("EntitySubscription", { entity: "FilmCategory", action: SubscriptionAction.deleted, data: { entity: "FilmCategory", rowsDeleted: rowsDeleted } });
			}
			return rowsDeleted > 0;
		},
		deleteFilmCategoryByFilmId: async (obj, args: FilmCategoryMutationDeleteFilmCategoryByFilmId, context, info): Promise<boolean> => {
			const rowsDeleted: number = await dao.getFilmCategoryDao().deleteFilmCategoryByFilmId(args.filmId);

			if (rowsDeleted > 0) {
				pubsub.publish("EntitySubscription", { entity: "FilmCategory", action: SubscriptionAction.deleted, data: { entity: "FilmCategory", rowsDeleted: rowsDeleted } });
			}
			return rowsDeleted > 0;
		},
		deleteFilmCategoryByFilmIdCategoryId: async (obj, args: FilmCategoryMutationDeleteFilmCategoryByFilmIdCategoryId, context, info): Promise<boolean> => {
			const rowsDeleted: number = await dao.getFilmCategoryDao().deleteFilmCategoryByFilmIdCategoryId(args.filmId, args.categoryId);

			if (rowsDeleted > 0) {
				pubsub.publish("EntitySubscription", { entity: "FilmCategory", action: SubscriptionAction.deleted, data: { entity: "FilmCategory", rowsDeleted: rowsDeleted } });
			}
			return rowsDeleted > 0;
		},
		updateFilmCategory: async (obj, args: FilmCategoryMutationUpdateFilmCategory, context, info): Promise<FilmCategory | null> => {
			const filmCategory: FilmCategory | null = await dao.getFilmCategoryDao().updateFilmCategory(args.filmCategory);

			if (filmCategory) {
				pubsub.publish("EntitySubscription", { entity: "FilmCategory", action: SubscriptionAction.updated, data: filmCategory });
			}
			return filmCategory;
		},
	};
}

export function getFilmTextMutationResolvers(appContext: IAppContext): FilmTextMutationResolvers {
	const dao: IDao = appContext.daoManager.getDao();
	const pubsub: PubSub = appContext.pubsub;

	return {
		createFilmText: async (obj, args: FilmTextMutationCreateFilmText, context, info): Promise<FilmText | null> => {
			const filmText: FilmText | null = await dao.getFilmTextDao().createFilmText(args.filmText);

			if (filmText) {
				pubsub.publish("EntitySubscription", { entity: "FilmText", action: SubscriptionAction.created, data: filmText });
			}
			return filmText;
		},
		deleteFilmTextByFilmId: async (obj, args: FilmTextMutationDeleteFilmTextByFilmId, context, info): Promise<boolean> => {
			const rowsDeleted: number = await dao.getFilmTextDao().deleteFilmTextByFilmId(args.filmId);

			if (rowsDeleted > 0) {
				pubsub.publish("EntitySubscription", { entity: "FilmText", action: SubscriptionAction.deleted, data: { entity: "FilmText", rowsDeleted: rowsDeleted } });
			}
			return rowsDeleted > 0;
		},
		deleteFilmTextByTitleDescription: async (obj, args: FilmTextMutationDeleteFilmTextByTitleDescription, context, info): Promise<boolean> => {
			const rowsDeleted: number = await dao.getFilmTextDao().deleteFilmTextByTitleDescription(args.title, args.description);

			if (rowsDeleted > 0) {
				pubsub.publish("EntitySubscription", { entity: "FilmText", action: SubscriptionAction.deleted, data: { entity: "FilmText", rowsDeleted: rowsDeleted } });
			}
			return rowsDeleted > 0;
		},
		updateFilmText: async (obj, args: FilmTextMutationUpdateFilmText, context, info): Promise<FilmText | null> => {
			const filmText: FilmText | null = await dao.getFilmTextDao().updateFilmText(args.filmText);

			if (filmText) {
				pubsub.publish("EntitySubscription", { entity: "FilmText", action: SubscriptionAction.updated, data: filmText });
			}
			return filmText;
		},
	};
}

export function getInventoryMutationResolvers(appContext: IAppContext): InventoryMutationResolvers {
	const dao: IDao = appContext.daoManager.getDao();
	const pubsub: PubSub = appContext.pubsub;

	return {
		createInventory: async (obj, args: InventoryMutationCreateInventory, context, info): Promise<Inventory | null> => {
			const inventory: Inventory | null = await dao.getInventoryDao().createInventory(args.inventory);

			if (inventory) {
				pubsub.publish("EntitySubscription", { entity: "Inventory", action: SubscriptionAction.created, data: inventory });
			}
			return inventory;
		},
		deleteInventoryByFilmId: async (obj, args: InventoryMutationDeleteInventoryByFilmId, context, info): Promise<boolean> => {
			const rowsDeleted: number = await dao.getInventoryDao().deleteInventoryByFilmId(args.filmId);

			if (rowsDeleted > 0) {
				pubsub.publish("EntitySubscription", { entity: "Inventory", action: SubscriptionAction.deleted, data: { entity: "Inventory", rowsDeleted: rowsDeleted } });
			}
			return rowsDeleted > 0;
		},
		deleteInventoryByInventoryId: async (obj, args: InventoryMutationDeleteInventoryByInventoryId, context, info): Promise<boolean> => {
			const rowsDeleted: number = await dao.getInventoryDao().deleteInventoryByInventoryId(args.inventoryId);

			if (rowsDeleted > 0) {
				pubsub.publish("EntitySubscription", { entity: "Inventory", action: SubscriptionAction.deleted, data: { entity: "Inventory", rowsDeleted: rowsDeleted } });
			}
			return rowsDeleted > 0;
		},
		deleteInventoryByStoreId: async (obj, args: InventoryMutationDeleteInventoryByStoreId, context, info): Promise<boolean> => {
			const rowsDeleted: number = await dao.getInventoryDao().deleteInventoryByStoreId(args.storeId);

			if (rowsDeleted > 0) {
				pubsub.publish("EntitySubscription", { entity: "Inventory", action: SubscriptionAction.deleted, data: { entity: "Inventory", rowsDeleted: rowsDeleted } });
			}
			return rowsDeleted > 0;
		},
		deleteInventoryByStoreIdFilmId: async (obj, args: InventoryMutationDeleteInventoryByStoreIdFilmId, context, info): Promise<boolean> => {
			const rowsDeleted: number = await dao.getInventoryDao().deleteInventoryByStoreIdFilmId(args.storeId, args.filmId);

			if (rowsDeleted > 0) {
				pubsub.publish("EntitySubscription", { entity: "Inventory", action: SubscriptionAction.deleted, data: { entity: "Inventory", rowsDeleted: rowsDeleted } });
			}
			return rowsDeleted > 0;
		},
		updateInventory: async (obj, args: InventoryMutationUpdateInventory, context, info): Promise<Inventory | null> => {
			const inventory: Inventory | null = await dao.getInventoryDao().updateInventory(args.inventory);

			if (inventory) {
				pubsub.publish("EntitySubscription", { entity: "Inventory", action: SubscriptionAction.updated, data: inventory });
			}
			return inventory;
		},
	};
}

export function getLanguageMutationResolvers(appContext: IAppContext): LanguageMutationResolvers {
	const dao: IDao = appContext.daoManager.getDao();
	const pubsub: PubSub = appContext.pubsub;

	return {
		createLanguage: async (obj, args: LanguageMutationCreateLanguage, context, info): Promise<Language | null> => {
			const language: Language | null = await dao.getLanguageDao().createLanguage(args.language);

			if (language) {
				pubsub.publish("EntitySubscription", { entity: "Language", action: SubscriptionAction.created, data: language });
			}
			return language;
		},
		deleteLanguageByLanguageId: async (obj, args: LanguageMutationDeleteLanguageByLanguageId, context, info): Promise<boolean> => {
			const rowsDeleted: number = await dao.getLanguageDao().deleteLanguageByLanguageId(args.languageId);

			if (rowsDeleted > 0) {
				pubsub.publish("EntitySubscription", { entity: "Language", action: SubscriptionAction.deleted, data: { entity: "Language", rowsDeleted: rowsDeleted } });
			}
			return rowsDeleted > 0;
		},
		updateLanguage: async (obj, args: LanguageMutationUpdateLanguage, context, info): Promise<Language | null> => {
			const language: Language | null = await dao.getLanguageDao().updateLanguage(args.language);

			if (language) {
				pubsub.publish("EntitySubscription", { entity: "Language", action: SubscriptionAction.updated, data: language });
			}
			return language;
		},
	};
}

export function getPaymentMutationResolvers(appContext: IAppContext): PaymentMutationResolvers {
	const dao: IDao = appContext.daoManager.getDao();
	const pubsub: PubSub = appContext.pubsub;

	return {
		createPayment: async (obj, args: PaymentMutationCreatePayment, context, info): Promise<Payment | null> => {
			const payment: Payment | null = await dao.getPaymentDao().createPayment(args.payment);

			if (payment) {
				pubsub.publish("EntitySubscription", { entity: "Payment", action: SubscriptionAction.created, data: payment });
			}
			return payment;
		},
		deletePaymentByCustomerId: async (obj, args: PaymentMutationDeletePaymentByCustomerId, context, info): Promise<boolean> => {
			const rowsDeleted: number = await dao.getPaymentDao().deletePaymentByCustomerId(args.customerId);

			if (rowsDeleted > 0) {
				pubsub.publish("EntitySubscription", { entity: "Payment", action: SubscriptionAction.deleted, data: { entity: "Payment", rowsDeleted: rowsDeleted } });
			}
			return rowsDeleted > 0;
		},
		deletePaymentByPaymentId: async (obj, args: PaymentMutationDeletePaymentByPaymentId, context, info): Promise<boolean> => {
			const rowsDeleted: number = await dao.getPaymentDao().deletePaymentByPaymentId(args.paymentId);

			if (rowsDeleted > 0) {
				pubsub.publish("EntitySubscription", { entity: "Payment", action: SubscriptionAction.deleted, data: { entity: "Payment", rowsDeleted: rowsDeleted } });
			}
			return rowsDeleted > 0;
		},
		deletePaymentByRentalId: async (obj, args: PaymentMutationDeletePaymentByRentalId, context, info): Promise<boolean> => {
			const rowsDeleted: number = await dao.getPaymentDao().deletePaymentByRentalId(args.rentalId);

			if (rowsDeleted > 0) {
				pubsub.publish("EntitySubscription", { entity: "Payment", action: SubscriptionAction.deleted, data: { entity: "Payment", rowsDeleted: rowsDeleted } });
			}
			return rowsDeleted > 0;
		},
		deletePaymentByStaffId: async (obj, args: PaymentMutationDeletePaymentByStaffId, context, info): Promise<boolean> => {
			const rowsDeleted: number = await dao.getPaymentDao().deletePaymentByStaffId(args.staffId);

			if (rowsDeleted > 0) {
				pubsub.publish("EntitySubscription", { entity: "Payment", action: SubscriptionAction.deleted, data: { entity: "Payment", rowsDeleted: rowsDeleted } });
			}
			return rowsDeleted > 0;
		},
		updatePayment: async (obj, args: PaymentMutationUpdatePayment, context, info): Promise<Payment | null> => {
			const payment: Payment | null = await dao.getPaymentDao().updatePayment(args.payment);

			if (payment) {
				pubsub.publish("EntitySubscription", { entity: "Payment", action: SubscriptionAction.updated, data: payment });
			}
			return payment;
		},
	};
}

export function getRentalMutationResolvers(appContext: IAppContext): RentalMutationResolvers {
	const dao: IDao = appContext.daoManager.getDao();
	const pubsub: PubSub = appContext.pubsub;

	return {
		createRental: async (obj, args: RentalMutationCreateRental, context, info): Promise<Rental | null> => {
			const rental: Rental | null = await dao.getRentalDao().createRental(args.rental);

			if (rental) {
				pubsub.publish("EntitySubscription", { entity: "Rental", action: SubscriptionAction.created, data: rental });
			}
			return rental;
		},
		deleteRentalByCustomerId: async (obj, args: RentalMutationDeleteRentalByCustomerId, context, info): Promise<boolean> => {
			const rowsDeleted: number = await dao.getRentalDao().deleteRentalByCustomerId(args.customerId);

			if (rowsDeleted > 0) {
				pubsub.publish("EntitySubscription", { entity: "Rental", action: SubscriptionAction.deleted, data: { entity: "Rental", rowsDeleted: rowsDeleted } });
			}
			return rowsDeleted > 0;
		},
		deleteRentalByInventoryId: async (obj, args: RentalMutationDeleteRentalByInventoryId, context, info): Promise<boolean> => {
			const rowsDeleted: number = await dao.getRentalDao().deleteRentalByInventoryId(args.inventoryId);

			if (rowsDeleted > 0) {
				pubsub.publish("EntitySubscription", { entity: "Rental", action: SubscriptionAction.deleted, data: { entity: "Rental", rowsDeleted: rowsDeleted } });
			}
			return rowsDeleted > 0;
		},
		deleteRentalByRentalDateInventoryIdCustomerId: async (obj, args: RentalMutationDeleteRentalByRentalDateInventoryIdCustomerId, context, info): Promise<boolean> => {
			const rowsDeleted: number = await dao.getRentalDao().deleteRentalByRentalDateInventoryIdCustomerId(args.rentalDate, args.inventoryId, args.customerId);

			if (rowsDeleted > 0) {
				pubsub.publish("EntitySubscription", { entity: "Rental", action: SubscriptionAction.deleted, data: { entity: "Rental", rowsDeleted: rowsDeleted } });
			}
			return rowsDeleted > 0;
		},
		deleteRentalByRentalId: async (obj, args: RentalMutationDeleteRentalByRentalId, context, info): Promise<boolean> => {
			const rowsDeleted: number = await dao.getRentalDao().deleteRentalByRentalId(args.rentalId);

			if (rowsDeleted > 0) {
				pubsub.publish("EntitySubscription", { entity: "Rental", action: SubscriptionAction.deleted, data: { entity: "Rental", rowsDeleted: rowsDeleted } });
			}
			return rowsDeleted > 0;
		},
		deleteRentalByStaffId: async (obj, args: RentalMutationDeleteRentalByStaffId, context, info): Promise<boolean> => {
			const rowsDeleted: number = await dao.getRentalDao().deleteRentalByStaffId(args.staffId);

			if (rowsDeleted > 0) {
				pubsub.publish("EntitySubscription", { entity: "Rental", action: SubscriptionAction.deleted, data: { entity: "Rental", rowsDeleted: rowsDeleted } });
			}
			return rowsDeleted > 0;
		},
		updateRental: async (obj, args: RentalMutationUpdateRental, context, info): Promise<Rental | null> => {
			const rental: Rental | null = await dao.getRentalDao().updateRental(args.rental);

			if (rental) {
				pubsub.publish("EntitySubscription", { entity: "Rental", action: SubscriptionAction.updated, data: rental });
			}
			return rental;
		},
	};
}

export function getStaffMutationResolvers(appContext: IAppContext): StaffMutationResolvers {
	const dao: IDao = appContext.daoManager.getDao();
	const pubsub: PubSub = appContext.pubsub;

	return {
		createStaff: async (obj, args: StaffMutationCreateStaff, context, info): Promise<Staff | null> => {
			const staff: Staff | null = await dao.getStaffDao().createStaff(args.staff);

			if (staff) {
				pubsub.publish("EntitySubscription", { entity: "Staff", action: SubscriptionAction.created, data: staff });
			}
			return staff;
		},
		deleteStaffByAddressId: async (obj, args: StaffMutationDeleteStaffByAddressId, context, info): Promise<boolean> => {
			const rowsDeleted: number = await dao.getStaffDao().deleteStaffByAddressId(args.addressId);

			if (rowsDeleted > 0) {
				pubsub.publish("EntitySubscription", { entity: "Staff", action: SubscriptionAction.deleted, data: { entity: "Staff", rowsDeleted: rowsDeleted } });
			}
			return rowsDeleted > 0;
		},
		deleteStaffByStaffId: async (obj, args: StaffMutationDeleteStaffByStaffId, context, info): Promise<boolean> => {
			const rowsDeleted: number = await dao.getStaffDao().deleteStaffByStaffId(args.staffId);

			if (rowsDeleted > 0) {
				pubsub.publish("EntitySubscription", { entity: "Staff", action: SubscriptionAction.deleted, data: { entity: "Staff", rowsDeleted: rowsDeleted } });
			}
			return rowsDeleted > 0;
		},
		deleteStaffByStoreId: async (obj, args: StaffMutationDeleteStaffByStoreId, context, info): Promise<boolean> => {
			const rowsDeleted: number = await dao.getStaffDao().deleteStaffByStoreId(args.storeId);

			if (rowsDeleted > 0) {
				pubsub.publish("EntitySubscription", { entity: "Staff", action: SubscriptionAction.deleted, data: { entity: "Staff", rowsDeleted: rowsDeleted } });
			}
			return rowsDeleted > 0;
		},
		updateStaff: async (obj, args: StaffMutationUpdateStaff, context, info): Promise<Staff | null> => {
			const staff: Staff | null = await dao.getStaffDao().updateStaff(args.staff);

			if (staff) {
				pubsub.publish("EntitySubscription", { entity: "Staff", action: SubscriptionAction.updated, data: staff });
			}
			return staff;
		},
	};
}

export function getStoreMutationResolvers(appContext: IAppContext): StoreMutationResolvers {
	const dao: IDao = appContext.daoManager.getDao();
	const pubsub: PubSub = appContext.pubsub;

	return {
		createStore: async (obj, args: StoreMutationCreateStore, context, info): Promise<Store | null> => {
			const store: Store | null = await dao.getStoreDao().createStore(args.store);

			if (store) {
				pubsub.publish("EntitySubscription", { entity: "Store", action: SubscriptionAction.created, data: store });
			}
			return store;
		},
		deleteStoreByAddressId: async (obj, args: StoreMutationDeleteStoreByAddressId, context, info): Promise<boolean> => {
			const rowsDeleted: number = await dao.getStoreDao().deleteStoreByAddressId(args.addressId);

			if (rowsDeleted > 0) {
				pubsub.publish("EntitySubscription", { entity: "Store", action: SubscriptionAction.deleted, data: { entity: "Store", rowsDeleted: rowsDeleted } });
			}
			return rowsDeleted > 0;
		},
		deleteStoreByManagerStaffId: async (obj, args: StoreMutationDeleteStoreByManagerStaffId, context, info): Promise<boolean> => {
			const rowsDeleted: number = await dao.getStoreDao().deleteStoreByManagerStaffId(args.managerStaffId);

			if (rowsDeleted > 0) {
				pubsub.publish("EntitySubscription", { entity: "Store", action: SubscriptionAction.deleted, data: { entity: "Store", rowsDeleted: rowsDeleted } });
			}
			return rowsDeleted > 0;
		},
		deleteStoreByStoreId: async (obj, args: StoreMutationDeleteStoreByStoreId, context, info): Promise<boolean> => {
			const rowsDeleted: number = await dao.getStoreDao().deleteStoreByStoreId(args.storeId);

			if (rowsDeleted > 0) {
				pubsub.publish("EntitySubscription", { entity: "Store", action: SubscriptionAction.deleted, data: { entity: "Store", rowsDeleted: rowsDeleted } });
			}
			return rowsDeleted > 0;
		},
		updateStore: async (obj, args: StoreMutationUpdateStore, context, info): Promise<Store | null> => {
			const store: Store | null = await dao.getStoreDao().updateStore(args.store);

			if (store) {
				pubsub.publish("EntitySubscription", { entity: "Store", action: SubscriptionAction.updated, data: store });
			}
			return store;
		},
	};
}

export function getActorQueryResolvers(appContext: IAppContext): ActorQueryResolvers {
	const dao: IDao = appContext.daoManager.getDao();

	return {
		readActorByActorId: async (obj, args: ActorQueryReadActorByActorId, context, info): Promise<Actor | null> => {
			return await dao.getActorDao().readActorByActorId(args.actorId);
		},
		readActorByActorIdPageAfter: async (obj, args: ActorQueryReadActorByActorIdPageAfter, context, info): Promise<Actor[]> => {
			return await dao.getActorDao().readActorByActorIdPageAfter(args.actorId, args.limit);
		},
		readActorByActorIdPageFrom: async (obj, args: ActorQueryReadActorByActorIdPageFrom, context, info): Promise<Actor[]> => {
			return await dao.getActorDao().readActorByActorIdPageFrom(args.actorId, args.limit);
		},
		readActorByLastNamePageAfter: async (obj, args: ActorQueryReadActorByLastNamePageAfter, context, info): Promise<Actor[]> => {
			return await dao.getActorDao().readActorByLastNamePageAfter(args.lastName, args.limit);
		},
		readActorByLastNamePageFrom: async (obj, args: ActorQueryReadActorByLastNamePageFrom, context, info): Promise<Actor[]> => {
			return await dao.getActorDao().readActorByLastNamePageFrom(args.lastName, args.limit);
		},
		readActorByPage: async (obj, args: ActorQueryReadActorByPage, context, info): Promise<Actor[]> => {
			return await dao.getActorDao().readActorByPage(args.start, args.limit, args.order);
		},
		readActorCount: async (obj, args, context, info): Promise<number> => {
			return await dao.getActorDao().readActorCount();
		},
	};
}

export function getActorInfoQueryResolvers(appContext: IAppContext): ActorInfoQueryResolvers {
	const dao: IDao = appContext.daoManager.getDao();

	return {
		readActorInfoByPage: async (obj, args: ActorInfoQueryReadActorInfoByPage, context, info): Promise<ActorInfo[]> => {
			return await dao.getActorInfoDao().readActorInfoByPage(args.start, args.limit, args.order);
		},
		readActorInfoCount: async (obj, args, context, info): Promise<number> => {
			return await dao.getActorInfoDao().readActorInfoCount();
		},
	};
}

export function getAddressQueryResolvers(appContext: IAppContext): AddressQueryResolvers {
	const dao: IDao = appContext.daoManager.getDao();

	return {
		readAddressByAddressId: async (obj, args: AddressQueryReadAddressByAddressId, context, info): Promise<Address | null> => {
			return await dao.getAddressDao().readAddressByAddressId(args.addressId);
		},
		readAddressByAddressIdPageAfter: async (obj, args: AddressQueryReadAddressByAddressIdPageAfter, context, info): Promise<Address[]> => {
			return await dao.getAddressDao().readAddressByAddressIdPageAfter(args.addressId, args.limit);
		},
		readAddressByAddressIdPageFrom: async (obj, args: AddressQueryReadAddressByAddressIdPageFrom, context, info): Promise<Address[]> => {
			return await dao.getAddressDao().readAddressByAddressIdPageFrom(args.addressId, args.limit);
		},
		readAddressByCityIdPageAfter: async (obj, args: AddressQueryReadAddressByCityIdPageAfter, context, info): Promise<Address[]> => {
			return await dao.getAddressDao().readAddressByCityIdPageAfter(args.cityId, args.limit);
		},
		readAddressByCityIdPageFrom: async (obj, args: AddressQueryReadAddressByCityIdPageFrom, context, info): Promise<Address[]> => {
			return await dao.getAddressDao().readAddressByCityIdPageFrom(args.cityId, args.limit);
		},
		readAddressByPage: async (obj, args: AddressQueryReadAddressByPage, context, info): Promise<Address[]> => {
			return await dao.getAddressDao().readAddressByPage(args.start, args.limit, args.order);
		},
		readAddressCount: async (obj, args, context, info): Promise<number> => {
			return await dao.getAddressDao().readAddressCount();
		},
	};
}

export function getCategoryQueryResolvers(appContext: IAppContext): CategoryQueryResolvers {
	const dao: IDao = appContext.daoManager.getDao();

	return {
		readCategoryByCategoryId: async (obj, args: CategoryQueryReadCategoryByCategoryId, context, info): Promise<Category | null> => {
			return await dao.getCategoryDao().readCategoryByCategoryId(args.categoryId);
		},
		readCategoryByCategoryIdPageAfter: async (obj, args: CategoryQueryReadCategoryByCategoryIdPageAfter, context, info): Promise<Category[]> => {
			return await dao.getCategoryDao().readCategoryByCategoryIdPageAfter(args.categoryId, args.limit);
		},
		readCategoryByCategoryIdPageFrom: async (obj, args: CategoryQueryReadCategoryByCategoryIdPageFrom, context, info): Promise<Category[]> => {
			return await dao.getCategoryDao().readCategoryByCategoryIdPageFrom(args.categoryId, args.limit);
		},
		readCategoryByPage: async (obj, args: CategoryQueryReadCategoryByPage, context, info): Promise<Category[]> => {
			return await dao.getCategoryDao().readCategoryByPage(args.start, args.limit, args.order);
		},
		readCategoryCount: async (obj, args, context, info): Promise<number> => {
			return await dao.getCategoryDao().readCategoryCount();
		},
	};
}

export function getCityQueryResolvers(appContext: IAppContext): CityQueryResolvers {
	const dao: IDao = appContext.daoManager.getDao();

	return {
		readCityByCityId: async (obj, args: CityQueryReadCityByCityId, context, info): Promise<City | null> => {
			return await dao.getCityDao().readCityByCityId(args.cityId);
		},
		readCityByCityIdPageAfter: async (obj, args: CityQueryReadCityByCityIdPageAfter, context, info): Promise<City[]> => {
			return await dao.getCityDao().readCityByCityIdPageAfter(args.cityId, args.limit);
		},
		readCityByCityIdPageFrom: async (obj, args: CityQueryReadCityByCityIdPageFrom, context, info): Promise<City[]> => {
			return await dao.getCityDao().readCityByCityIdPageFrom(args.cityId, args.limit);
		},
		readCityByCountryIdPageAfter: async (obj, args: CityQueryReadCityByCountryIdPageAfter, context, info): Promise<City[]> => {
			return await dao.getCityDao().readCityByCountryIdPageAfter(args.countryId, args.limit);
		},
		readCityByCountryIdPageFrom: async (obj, args: CityQueryReadCityByCountryIdPageFrom, context, info): Promise<City[]> => {
			return await dao.getCityDao().readCityByCountryIdPageFrom(args.countryId, args.limit);
		},
		readCityByPage: async (obj, args: CityQueryReadCityByPage, context, info): Promise<City[]> => {
			return await dao.getCityDao().readCityByPage(args.start, args.limit, args.order);
		},
		readCityCount: async (obj, args, context, info): Promise<number> => {
			return await dao.getCityDao().readCityCount();
		},
	};
}

export function getCountryQueryResolvers(appContext: IAppContext): CountryQueryResolvers {
	const dao: IDao = appContext.daoManager.getDao();

	return {
		readCountryByCountryId: async (obj, args: CountryQueryReadCountryByCountryId, context, info): Promise<Country | null> => {
			return await dao.getCountryDao().readCountryByCountryId(args.countryId);
		},
		readCountryByCountryIdPageAfter: async (obj, args: CountryQueryReadCountryByCountryIdPageAfter, context, info): Promise<Country[]> => {
			return await dao.getCountryDao().readCountryByCountryIdPageAfter(args.countryId, args.limit);
		},
		readCountryByCountryIdPageFrom: async (obj, args: CountryQueryReadCountryByCountryIdPageFrom, context, info): Promise<Country[]> => {
			return await dao.getCountryDao().readCountryByCountryIdPageFrom(args.countryId, args.limit);
		},
		readCountryByPage: async (obj, args: CountryQueryReadCountryByPage, context, info): Promise<Country[]> => {
			return await dao.getCountryDao().readCountryByPage(args.start, args.limit, args.order);
		},
		readCountryCount: async (obj, args, context, info): Promise<number> => {
			return await dao.getCountryDao().readCountryCount();
		},
	};
}

export function getCustomerQueryResolvers(appContext: IAppContext): CustomerQueryResolvers {
	const dao: IDao = appContext.daoManager.getDao();

	return {
		readCustomerByAddressIdPageAfter: async (obj, args: CustomerQueryReadCustomerByAddressIdPageAfter, context, info): Promise<Customer[]> => {
			return await dao.getCustomerDao().readCustomerByAddressIdPageAfter(args.addressId, args.limit);
		},
		readCustomerByAddressIdPageFrom: async (obj, args: CustomerQueryReadCustomerByAddressIdPageFrom, context, info): Promise<Customer[]> => {
			return await dao.getCustomerDao().readCustomerByAddressIdPageFrom(args.addressId, args.limit);
		},
		readCustomerByCustomerId: async (obj, args: CustomerQueryReadCustomerByCustomerId, context, info): Promise<Customer | null> => {
			return await dao.getCustomerDao().readCustomerByCustomerId(args.customerId);
		},
		readCustomerByCustomerIdPageAfter: async (obj, args: CustomerQueryReadCustomerByCustomerIdPageAfter, context, info): Promise<Customer[]> => {
			return await dao.getCustomerDao().readCustomerByCustomerIdPageAfter(args.customerId, args.limit);
		},
		readCustomerByCustomerIdPageFrom: async (obj, args: CustomerQueryReadCustomerByCustomerIdPageFrom, context, info): Promise<Customer[]> => {
			return await dao.getCustomerDao().readCustomerByCustomerIdPageFrom(args.customerId, args.limit);
		},
		readCustomerByLastNamePageAfter: async (obj, args: CustomerQueryReadCustomerByLastNamePageAfter, context, info): Promise<Customer[]> => {
			return await dao.getCustomerDao().readCustomerByLastNamePageAfter(args.lastName, args.limit);
		},
		readCustomerByLastNamePageFrom: async (obj, args: CustomerQueryReadCustomerByLastNamePageFrom, context, info): Promise<Customer[]> => {
			return await dao.getCustomerDao().readCustomerByLastNamePageFrom(args.lastName, args.limit);
		},
		readCustomerByPage: async (obj, args: CustomerQueryReadCustomerByPage, context, info): Promise<Customer[]> => {
			return await dao.getCustomerDao().readCustomerByPage(args.start, args.limit, args.order);
		},
		readCustomerByStoreIdPageAfter: async (obj, args: CustomerQueryReadCustomerByStoreIdPageAfter, context, info): Promise<Customer[]> => {
			return await dao.getCustomerDao().readCustomerByStoreIdPageAfter(args.storeId, args.limit);
		},
		readCustomerByStoreIdPageFrom: async (obj, args: CustomerQueryReadCustomerByStoreIdPageFrom, context, info): Promise<Customer[]> => {
			return await dao.getCustomerDao().readCustomerByStoreIdPageFrom(args.storeId, args.limit);
		},
		readCustomerCount: async (obj, args, context, info): Promise<number> => {
			return await dao.getCustomerDao().readCustomerCount();
		},
	};
}

export function getCustomerListQueryResolvers(appContext: IAppContext): CustomerListQueryResolvers {
	const dao: IDao = appContext.daoManager.getDao();

	return {
		readCustomerListByPage: async (obj, args: CustomerListQueryReadCustomerListByPage, context, info): Promise<CustomerList[]> => {
			return await dao.getCustomerListDao().readCustomerListByPage(args.start, args.limit, args.order);
		},
		readCustomerListCount: async (obj, args, context, info): Promise<number> => {
			return await dao.getCustomerListDao().readCustomerListCount();
		},
	};
}

export function getFilmQueryResolvers(appContext: IAppContext): FilmQueryResolvers {
	const dao: IDao = appContext.daoManager.getDao();

	return {
		readFilmByFilmId: async (obj, args: FilmQueryReadFilmByFilmId, context, info): Promise<Film | null> => {
			return await dao.getFilmDao().readFilmByFilmId(args.filmId);
		},
		readFilmByFilmIdPageAfter: async (obj, args: FilmQueryReadFilmByFilmIdPageAfter, context, info): Promise<Film[]> => {
			return await dao.getFilmDao().readFilmByFilmIdPageAfter(args.filmId, args.limit);
		},
		readFilmByFilmIdPageFrom: async (obj, args: FilmQueryReadFilmByFilmIdPageFrom, context, info): Promise<Film[]> => {
			return await dao.getFilmDao().readFilmByFilmIdPageFrom(args.filmId, args.limit);
		},
		readFilmByLanguageIdPageAfter: async (obj, args: FilmQueryReadFilmByLanguageIdPageAfter, context, info): Promise<Film[]> => {
			return await dao.getFilmDao().readFilmByLanguageIdPageAfter(args.languageId, args.limit);
		},
		readFilmByLanguageIdPageFrom: async (obj, args: FilmQueryReadFilmByLanguageIdPageFrom, context, info): Promise<Film[]> => {
			return await dao.getFilmDao().readFilmByLanguageIdPageFrom(args.languageId, args.limit);
		},
		readFilmByOriginalLanguageIdPageAfter: async (obj, args: FilmQueryReadFilmByOriginalLanguageIdPageAfter, context, info): Promise<Film[]> => {
			return await dao.getFilmDao().readFilmByOriginalLanguageIdPageAfter(args.originalLanguageId, args.limit);
		},
		readFilmByOriginalLanguageIdPageFrom: async (obj, args: FilmQueryReadFilmByOriginalLanguageIdPageFrom, context, info): Promise<Film[]> => {
			return await dao.getFilmDao().readFilmByOriginalLanguageIdPageFrom(args.originalLanguageId, args.limit);
		},
		readFilmByPage: async (obj, args: FilmQueryReadFilmByPage, context, info): Promise<Film[]> => {
			return await dao.getFilmDao().readFilmByPage(args.start, args.limit, args.order);
		},
		readFilmByTitlePageAfter: async (obj, args: FilmQueryReadFilmByTitlePageAfter, context, info): Promise<Film[]> => {
			return await dao.getFilmDao().readFilmByTitlePageAfter(args.title, args.limit);
		},
		readFilmByTitlePageFrom: async (obj, args: FilmQueryReadFilmByTitlePageFrom, context, info): Promise<Film[]> => {
			return await dao.getFilmDao().readFilmByTitlePageFrom(args.title, args.limit);
		},
		readFilmCount: async (obj, args, context, info): Promise<number> => {
			return await dao.getFilmDao().readFilmCount();
		},
	};
}

export function getFilmActorQueryResolvers(appContext: IAppContext): FilmActorQueryResolvers {
	const dao: IDao = appContext.daoManager.getDao();

	return {
		readFilmActorByActorIdFilmId: async (obj, args: FilmActorQueryReadFilmActorByActorIdFilmId, context, info): Promise<FilmActor | null> => {
			return await dao.getFilmActorDao().readFilmActorByActorIdFilmId(args.actorId, args.filmId);
		},
		readFilmActorByActorIdFilmIdPageAfter: async (obj, args: FilmActorQueryReadFilmActorByActorIdFilmIdPageAfter, context, info): Promise<FilmActor[]> => {
			return await dao.getFilmActorDao().readFilmActorByActorIdFilmIdPageAfter(args.actorId, args.filmId, args.limit);
		},
		readFilmActorByActorIdFilmIdPageFrom: async (obj, args: FilmActorQueryReadFilmActorByActorIdFilmIdPageFrom, context, info): Promise<FilmActor[]> => {
			return await dao.getFilmActorDao().readFilmActorByActorIdFilmIdPageFrom(args.actorId, args.filmId, args.limit);
		},
		readFilmActorByActorIdPageAfter: async (obj, args: FilmActorQueryReadFilmActorByActorIdPageAfter, context, info): Promise<FilmActor[]> => {
			return await dao.getFilmActorDao().readFilmActorByActorIdPageAfter(args.actorId, args.limit);
		},
		readFilmActorByActorIdPageFrom: async (obj, args: FilmActorQueryReadFilmActorByActorIdPageFrom, context, info): Promise<FilmActor[]> => {
			return await dao.getFilmActorDao().readFilmActorByActorIdPageFrom(args.actorId, args.limit);
		},
		readFilmActorByFilmIdPageAfter: async (obj, args: FilmActorQueryReadFilmActorByFilmIdPageAfter, context, info): Promise<FilmActor[]> => {
			return await dao.getFilmActorDao().readFilmActorByFilmIdPageAfter(args.filmId, args.limit);
		},
		readFilmActorByFilmIdPageFrom: async (obj, args: FilmActorQueryReadFilmActorByFilmIdPageFrom, context, info): Promise<FilmActor[]> => {
			return await dao.getFilmActorDao().readFilmActorByFilmIdPageFrom(args.filmId, args.limit);
		},
		readFilmActorByPage: async (obj, args: FilmActorQueryReadFilmActorByPage, context, info): Promise<FilmActor[]> => {
			return await dao.getFilmActorDao().readFilmActorByPage(args.start, args.limit, args.order);
		},
		readFilmActorCount: async (obj, args, context, info): Promise<number> => {
			return await dao.getFilmActorDao().readFilmActorCount();
		},
	};
}

export function getFilmCategoryQueryResolvers(appContext: IAppContext): FilmCategoryQueryResolvers {
	const dao: IDao = appContext.daoManager.getDao();

	return {
		readFilmCategoryByCategoryIdPageAfter: async (obj, args: FilmCategoryQueryReadFilmCategoryByCategoryIdPageAfter, context, info): Promise<FilmCategory[]> => {
			return await dao.getFilmCategoryDao().readFilmCategoryByCategoryIdPageAfter(args.categoryId, args.limit);
		},
		readFilmCategoryByCategoryIdPageFrom: async (obj, args: FilmCategoryQueryReadFilmCategoryByCategoryIdPageFrom, context, info): Promise<FilmCategory[]> => {
			return await dao.getFilmCategoryDao().readFilmCategoryByCategoryIdPageFrom(args.categoryId, args.limit);
		},
		readFilmCategoryByFilmIdCategoryId: async (obj, args: FilmCategoryQueryReadFilmCategoryByFilmIdCategoryId, context, info): Promise<FilmCategory | null> => {
			return await dao.getFilmCategoryDao().readFilmCategoryByFilmIdCategoryId(args.filmId, args.categoryId);
		},
		readFilmCategoryByFilmIdCategoryIdPageAfter: async (obj, args: FilmCategoryQueryReadFilmCategoryByFilmIdCategoryIdPageAfter, context, info): Promise<FilmCategory[]> => {
			return await dao.getFilmCategoryDao().readFilmCategoryByFilmIdCategoryIdPageAfter(args.filmId, args.categoryId, args.limit);
		},
		readFilmCategoryByFilmIdCategoryIdPageFrom: async (obj, args: FilmCategoryQueryReadFilmCategoryByFilmIdCategoryIdPageFrom, context, info): Promise<FilmCategory[]> => {
			return await dao.getFilmCategoryDao().readFilmCategoryByFilmIdCategoryIdPageFrom(args.filmId, args.categoryId, args.limit);
		},
		readFilmCategoryByFilmIdPageAfter: async (obj, args: FilmCategoryQueryReadFilmCategoryByFilmIdPageAfter, context, info): Promise<FilmCategory[]> => {
			return await dao.getFilmCategoryDao().readFilmCategoryByFilmIdPageAfter(args.filmId, args.limit);
		},
		readFilmCategoryByFilmIdPageFrom: async (obj, args: FilmCategoryQueryReadFilmCategoryByFilmIdPageFrom, context, info): Promise<FilmCategory[]> => {
			return await dao.getFilmCategoryDao().readFilmCategoryByFilmIdPageFrom(args.filmId, args.limit);
		},
		readFilmCategoryByPage: async (obj, args: FilmCategoryQueryReadFilmCategoryByPage, context, info): Promise<FilmCategory[]> => {
			return await dao.getFilmCategoryDao().readFilmCategoryByPage(args.start, args.limit, args.order);
		},
		readFilmCategoryCount: async (obj, args, context, info): Promise<number> => {
			return await dao.getFilmCategoryDao().readFilmCategoryCount();
		},
	};
}

export function getFilmListQueryResolvers(appContext: IAppContext): FilmListQueryResolvers {
	const dao: IDao = appContext.daoManager.getDao();

	return {
		readFilmListByPage: async (obj, args: FilmListQueryReadFilmListByPage, context, info): Promise<FilmList[]> => {
			return await dao.getFilmListDao().readFilmListByPage(args.start, args.limit, args.order);
		},
		readFilmListCount: async (obj, args, context, info): Promise<number> => {
			return await dao.getFilmListDao().readFilmListCount();
		},
	};
}

export function getFilmTextQueryResolvers(appContext: IAppContext): FilmTextQueryResolvers {
	const dao: IDao = appContext.daoManager.getDao();

	return {
		readFilmTextByFilmId: async (obj, args: FilmTextQueryReadFilmTextByFilmId, context, info): Promise<FilmText | null> => {
			return await dao.getFilmTextDao().readFilmTextByFilmId(args.filmId);
		},
		readFilmTextByFilmIdPageAfter: async (obj, args: FilmTextQueryReadFilmTextByFilmIdPageAfter, context, info): Promise<FilmText[]> => {
			return await dao.getFilmTextDao().readFilmTextByFilmIdPageAfter(args.filmId, args.limit);
		},
		readFilmTextByFilmIdPageFrom: async (obj, args: FilmTextQueryReadFilmTextByFilmIdPageFrom, context, info): Promise<FilmText[]> => {
			return await dao.getFilmTextDao().readFilmTextByFilmIdPageFrom(args.filmId, args.limit);
		},
		readFilmTextByPage: async (obj, args: FilmTextQueryReadFilmTextByPage, context, info): Promise<FilmText[]> => {
			return await dao.getFilmTextDao().readFilmTextByPage(args.start, args.limit, args.order);
		},
		readFilmTextByTitleDescriptionPageAfter: async (obj, args: FilmTextQueryReadFilmTextByTitleDescriptionPageAfter, context, info): Promise<FilmText[]> => {
			return await dao.getFilmTextDao().readFilmTextByTitleDescriptionPageAfter(args.title, args.description, args.limit);
		},
		readFilmTextByTitleDescriptionPageFrom: async (obj, args: FilmTextQueryReadFilmTextByTitleDescriptionPageFrom, context, info): Promise<FilmText[]> => {
			return await dao.getFilmTextDao().readFilmTextByTitleDescriptionPageFrom(args.title, args.description, args.limit);
		},
		readFilmTextCount: async (obj, args, context, info): Promise<number> => {
			return await dao.getFilmTextDao().readFilmTextCount();
		},
	};
}

export function getInventoryQueryResolvers(appContext: IAppContext): InventoryQueryResolvers {
	const dao: IDao = appContext.daoManager.getDao();

	return {
		readInventoryByFilmIdPageAfter: async (obj, args: InventoryQueryReadInventoryByFilmIdPageAfter, context, info): Promise<Inventory[]> => {
			return await dao.getInventoryDao().readInventoryByFilmIdPageAfter(args.filmId, args.limit);
		},
		readInventoryByFilmIdPageFrom: async (obj, args: InventoryQueryReadInventoryByFilmIdPageFrom, context, info): Promise<Inventory[]> => {
			return await dao.getInventoryDao().readInventoryByFilmIdPageFrom(args.filmId, args.limit);
		},
		readInventoryByInventoryId: async (obj, args: InventoryQueryReadInventoryByInventoryId, context, info): Promise<Inventory | null> => {
			return await dao.getInventoryDao().readInventoryByInventoryId(args.inventoryId);
		},
		readInventoryByInventoryIdPageAfter: async (obj, args: InventoryQueryReadInventoryByInventoryIdPageAfter, context, info): Promise<Inventory[]> => {
			return await dao.getInventoryDao().readInventoryByInventoryIdPageAfter(args.inventoryId, args.limit);
		},
		readInventoryByInventoryIdPageFrom: async (obj, args: InventoryQueryReadInventoryByInventoryIdPageFrom, context, info): Promise<Inventory[]> => {
			return await dao.getInventoryDao().readInventoryByInventoryIdPageFrom(args.inventoryId, args.limit);
		},
		readInventoryByPage: async (obj, args: InventoryQueryReadInventoryByPage, context, info): Promise<Inventory[]> => {
			return await dao.getInventoryDao().readInventoryByPage(args.start, args.limit, args.order);
		},
		readInventoryByStoreIdFilmIdPageAfter: async (obj, args: InventoryQueryReadInventoryByStoreIdFilmIdPageAfter, context, info): Promise<Inventory[]> => {
			return await dao.getInventoryDao().readInventoryByStoreIdFilmIdPageAfter(args.storeId, args.filmId, args.limit);
		},
		readInventoryByStoreIdFilmIdPageFrom: async (obj, args: InventoryQueryReadInventoryByStoreIdFilmIdPageFrom, context, info): Promise<Inventory[]> => {
			return await dao.getInventoryDao().readInventoryByStoreIdFilmIdPageFrom(args.storeId, args.filmId, args.limit);
		},
		readInventoryByStoreIdPageAfter: async (obj, args: InventoryQueryReadInventoryByStoreIdPageAfter, context, info): Promise<Inventory[]> => {
			return await dao.getInventoryDao().readInventoryByStoreIdPageAfter(args.storeId, args.limit);
		},
		readInventoryByStoreIdPageFrom: async (obj, args: InventoryQueryReadInventoryByStoreIdPageFrom, context, info): Promise<Inventory[]> => {
			return await dao.getInventoryDao().readInventoryByStoreIdPageFrom(args.storeId, args.limit);
		},
		readInventoryCount: async (obj, args, context, info): Promise<number> => {
			return await dao.getInventoryDao().readInventoryCount();
		},
	};
}

export function getLanguageQueryResolvers(appContext: IAppContext): LanguageQueryResolvers {
	const dao: IDao = appContext.daoManager.getDao();

	return {
		readLanguageByLanguageId: async (obj, args: LanguageQueryReadLanguageByLanguageId, context, info): Promise<Language | null> => {
			return await dao.getLanguageDao().readLanguageByLanguageId(args.languageId);
		},
		readLanguageByLanguageIdPageAfter: async (obj, args: LanguageQueryReadLanguageByLanguageIdPageAfter, context, info): Promise<Language[]> => {
			return await dao.getLanguageDao().readLanguageByLanguageIdPageAfter(args.languageId, args.limit);
		},
		readLanguageByLanguageIdPageFrom: async (obj, args: LanguageQueryReadLanguageByLanguageIdPageFrom, context, info): Promise<Language[]> => {
			return await dao.getLanguageDao().readLanguageByLanguageIdPageFrom(args.languageId, args.limit);
		},
		readLanguageByPage: async (obj, args: LanguageQueryReadLanguageByPage, context, info): Promise<Language[]> => {
			return await dao.getLanguageDao().readLanguageByPage(args.start, args.limit, args.order);
		},
		readLanguageCount: async (obj, args, context, info): Promise<number> => {
			return await dao.getLanguageDao().readLanguageCount();
		},
	};
}

export function getNicerButSlowerFilmListQueryResolvers(appContext: IAppContext): NicerButSlowerFilmListQueryResolvers {
	const dao: IDao = appContext.daoManager.getDao();

	return {
		readNicerButSlowerFilmListByPage: async (obj, args: NicerButSlowerFilmListQueryReadNicerButSlowerFilmListByPage, context, info): Promise<NicerButSlowerFilmList[]> => {
			return await dao.getNicerButSlowerFilmListDao().readNicerButSlowerFilmListByPage(args.start, args.limit, args.order);
		},
		readNicerButSlowerFilmListCount: async (obj, args, context, info): Promise<number> => {
			return await dao.getNicerButSlowerFilmListDao().readNicerButSlowerFilmListCount();
		},
	};
}

export function getPaymentQueryResolvers(appContext: IAppContext): PaymentQueryResolvers {
	const dao: IDao = appContext.daoManager.getDao();

	return {
		readPaymentByCustomerIdPageAfter: async (obj, args: PaymentQueryReadPaymentByCustomerIdPageAfter, context, info): Promise<Payment[]> => {
			return await dao.getPaymentDao().readPaymentByCustomerIdPageAfter(args.customerId, args.limit);
		},
		readPaymentByCustomerIdPageFrom: async (obj, args: PaymentQueryReadPaymentByCustomerIdPageFrom, context, info): Promise<Payment[]> => {
			return await dao.getPaymentDao().readPaymentByCustomerIdPageFrom(args.customerId, args.limit);
		},
		readPaymentByPage: async (obj, args: PaymentQueryReadPaymentByPage, context, info): Promise<Payment[]> => {
			return await dao.getPaymentDao().readPaymentByPage(args.start, args.limit, args.order);
		},
		readPaymentByPaymentId: async (obj, args: PaymentQueryReadPaymentByPaymentId, context, info): Promise<Payment | null> => {
			return await dao.getPaymentDao().readPaymentByPaymentId(args.paymentId);
		},
		readPaymentByPaymentIdPageAfter: async (obj, args: PaymentQueryReadPaymentByPaymentIdPageAfter, context, info): Promise<Payment[]> => {
			return await dao.getPaymentDao().readPaymentByPaymentIdPageAfter(args.paymentId, args.limit);
		},
		readPaymentByPaymentIdPageFrom: async (obj, args: PaymentQueryReadPaymentByPaymentIdPageFrom, context, info): Promise<Payment[]> => {
			return await dao.getPaymentDao().readPaymentByPaymentIdPageFrom(args.paymentId, args.limit);
		},
		readPaymentByRentalIdPageAfter: async (obj, args: PaymentQueryReadPaymentByRentalIdPageAfter, context, info): Promise<Payment[]> => {
			return await dao.getPaymentDao().readPaymentByRentalIdPageAfter(args.rentalId, args.limit);
		},
		readPaymentByRentalIdPageFrom: async (obj, args: PaymentQueryReadPaymentByRentalIdPageFrom, context, info): Promise<Payment[]> => {
			return await dao.getPaymentDao().readPaymentByRentalIdPageFrom(args.rentalId, args.limit);
		},
		readPaymentByStaffIdPageAfter: async (obj, args: PaymentQueryReadPaymentByStaffIdPageAfter, context, info): Promise<Payment[]> => {
			return await dao.getPaymentDao().readPaymentByStaffIdPageAfter(args.staffId, args.limit);
		},
		readPaymentByStaffIdPageFrom: async (obj, args: PaymentQueryReadPaymentByStaffIdPageFrom, context, info): Promise<Payment[]> => {
			return await dao.getPaymentDao().readPaymentByStaffIdPageFrom(args.staffId, args.limit);
		},
		readPaymentCount: async (obj, args, context, info): Promise<number> => {
			return await dao.getPaymentDao().readPaymentCount();
		},
	};
}

export function getRentalQueryResolvers(appContext: IAppContext): RentalQueryResolvers {
	const dao: IDao = appContext.daoManager.getDao();

	return {
		readRentalByCustomerIdPageAfter: async (obj, args: RentalQueryReadRentalByCustomerIdPageAfter, context, info): Promise<Rental[]> => {
			return await dao.getRentalDao().readRentalByCustomerIdPageAfter(args.customerId, args.limit);
		},
		readRentalByCustomerIdPageFrom: async (obj, args: RentalQueryReadRentalByCustomerIdPageFrom, context, info): Promise<Rental[]> => {
			return await dao.getRentalDao().readRentalByCustomerIdPageFrom(args.customerId, args.limit);
		},
		readRentalByInventoryIdPageAfter: async (obj, args: RentalQueryReadRentalByInventoryIdPageAfter, context, info): Promise<Rental[]> => {
			return await dao.getRentalDao().readRentalByInventoryIdPageAfter(args.inventoryId, args.limit);
		},
		readRentalByInventoryIdPageFrom: async (obj, args: RentalQueryReadRentalByInventoryIdPageFrom, context, info): Promise<Rental[]> => {
			return await dao.getRentalDao().readRentalByInventoryIdPageFrom(args.inventoryId, args.limit);
		},
		readRentalByPage: async (obj, args: RentalQueryReadRentalByPage, context, info): Promise<Rental[]> => {
			return await dao.getRentalDao().readRentalByPage(args.start, args.limit, args.order);
		},
		readRentalByRentalDateInventoryIdCustomerId: async (obj, args: RentalQueryReadRentalByRentalDateInventoryIdCustomerId, context, info): Promise<Rental | null> => {
			return await dao.getRentalDao().readRentalByRentalDateInventoryIdCustomerId(args.rentalDate, args.inventoryId, args.customerId);
		},
		readRentalByRentalDateInventoryIdCustomerIdPageAfter: async (obj, args: RentalQueryReadRentalByRentalDateInventoryIdCustomerIdPageAfter, context, info): Promise<Rental[]> => {
			return await dao.getRentalDao().readRentalByRentalDateInventoryIdCustomerIdPageAfter(args.rentalDate, args.inventoryId, args.customerId, args.limit);
		},
		readRentalByRentalDateInventoryIdCustomerIdPageFrom: async (obj, args: RentalQueryReadRentalByRentalDateInventoryIdCustomerIdPageFrom, context, info): Promise<Rental[]> => {
			return await dao.getRentalDao().readRentalByRentalDateInventoryIdCustomerIdPageFrom(args.rentalDate, args.inventoryId, args.customerId, args.limit);
		},
		readRentalByRentalId: async (obj, args: RentalQueryReadRentalByRentalId, context, info): Promise<Rental | null> => {
			return await dao.getRentalDao().readRentalByRentalId(args.rentalId);
		},
		readRentalByRentalIdPageAfter: async (obj, args: RentalQueryReadRentalByRentalIdPageAfter, context, info): Promise<Rental[]> => {
			return await dao.getRentalDao().readRentalByRentalIdPageAfter(args.rentalId, args.limit);
		},
		readRentalByRentalIdPageFrom: async (obj, args: RentalQueryReadRentalByRentalIdPageFrom, context, info): Promise<Rental[]> => {
			return await dao.getRentalDao().readRentalByRentalIdPageFrom(args.rentalId, args.limit);
		},
		readRentalByStaffIdPageAfter: async (obj, args: RentalQueryReadRentalByStaffIdPageAfter, context, info): Promise<Rental[]> => {
			return await dao.getRentalDao().readRentalByStaffIdPageAfter(args.staffId, args.limit);
		},
		readRentalByStaffIdPageFrom: async (obj, args: RentalQueryReadRentalByStaffIdPageFrom, context, info): Promise<Rental[]> => {
			return await dao.getRentalDao().readRentalByStaffIdPageFrom(args.staffId, args.limit);
		},
		readRentalCount: async (obj, args, context, info): Promise<number> => {
			return await dao.getRentalDao().readRentalCount();
		},
	};
}

export function getSalesByFilmCategoryQueryResolvers(appContext: IAppContext): SalesByFilmCategoryQueryResolvers {
	const dao: IDao = appContext.daoManager.getDao();

	return {
		readSalesByFilmCategoryByPage: async (obj, args: SalesByFilmCategoryQueryReadSalesByFilmCategoryByPage, context, info): Promise<SalesByFilmCategory[]> => {
			return await dao.getSalesByFilmCategoryDao().readSalesByFilmCategoryByPage(args.start, args.limit, args.order);
		},
		readSalesByFilmCategoryCount: async (obj, args, context, info): Promise<number> => {
			return await dao.getSalesByFilmCategoryDao().readSalesByFilmCategoryCount();
		},
	};
}

export function getSalesByStoreQueryResolvers(appContext: IAppContext): SalesByStoreQueryResolvers {
	const dao: IDao = appContext.daoManager.getDao();

	return {
		readSalesByStoreByPage: async (obj, args: SalesByStoreQueryReadSalesByStoreByPage, context, info): Promise<SalesByStore[]> => {
			return await dao.getSalesByStoreDao().readSalesByStoreByPage(args.start, args.limit, args.order);
		},
		readSalesByStoreCount: async (obj, args, context, info): Promise<number> => {
			return await dao.getSalesByStoreDao().readSalesByStoreCount();
		},
	};
}

export function getStaffQueryResolvers(appContext: IAppContext): StaffQueryResolvers {
	const dao: IDao = appContext.daoManager.getDao();

	return {
		readStaffByAddressIdPageAfter: async (obj, args: StaffQueryReadStaffByAddressIdPageAfter, context, info): Promise<Staff[]> => {
			return await dao.getStaffDao().readStaffByAddressIdPageAfter(args.addressId, args.limit);
		},
		readStaffByAddressIdPageFrom: async (obj, args: StaffQueryReadStaffByAddressIdPageFrom, context, info): Promise<Staff[]> => {
			return await dao.getStaffDao().readStaffByAddressIdPageFrom(args.addressId, args.limit);
		},
		readStaffByPage: async (obj, args: StaffQueryReadStaffByPage, context, info): Promise<Staff[]> => {
			return await dao.getStaffDao().readStaffByPage(args.start, args.limit, args.order);
		},
		readStaffByStaffId: async (obj, args: StaffQueryReadStaffByStaffId, context, info): Promise<Staff | null> => {
			return await dao.getStaffDao().readStaffByStaffId(args.staffId);
		},
		readStaffByStaffIdPageAfter: async (obj, args: StaffQueryReadStaffByStaffIdPageAfter, context, info): Promise<Staff[]> => {
			return await dao.getStaffDao().readStaffByStaffIdPageAfter(args.staffId, args.limit);
		},
		readStaffByStaffIdPageFrom: async (obj, args: StaffQueryReadStaffByStaffIdPageFrom, context, info): Promise<Staff[]> => {
			return await dao.getStaffDao().readStaffByStaffIdPageFrom(args.staffId, args.limit);
		},
		readStaffByStoreIdPageAfter: async (obj, args: StaffQueryReadStaffByStoreIdPageAfter, context, info): Promise<Staff[]> => {
			return await dao.getStaffDao().readStaffByStoreIdPageAfter(args.storeId, args.limit);
		},
		readStaffByStoreIdPageFrom: async (obj, args: StaffQueryReadStaffByStoreIdPageFrom, context, info): Promise<Staff[]> => {
			return await dao.getStaffDao().readStaffByStoreIdPageFrom(args.storeId, args.limit);
		},
		readStaffCount: async (obj, args, context, info): Promise<number> => {
			return await dao.getStaffDao().readStaffCount();
		},
	};
}

export function getStaffListQueryResolvers(appContext: IAppContext): StaffListQueryResolvers {
	const dao: IDao = appContext.daoManager.getDao();

	return {
		readStaffListByPage: async (obj, args: StaffListQueryReadStaffListByPage, context, info): Promise<StaffList[]> => {
			return await dao.getStaffListDao().readStaffListByPage(args.start, args.limit, args.order);
		},
		readStaffListCount: async (obj, args, context, info): Promise<number> => {
			return await dao.getStaffListDao().readStaffListCount();
		},
	};
}

export function getStoreQueryResolvers(appContext: IAppContext): StoreQueryResolvers {
	const dao: IDao = appContext.daoManager.getDao();

	return {
		readStoreByAddressIdPageAfter: async (obj, args: StoreQueryReadStoreByAddressIdPageAfter, context, info): Promise<Store[]> => {
			return await dao.getStoreDao().readStoreByAddressIdPageAfter(args.addressId, args.limit);
		},
		readStoreByAddressIdPageFrom: async (obj, args: StoreQueryReadStoreByAddressIdPageFrom, context, info): Promise<Store[]> => {
			return await dao.getStoreDao().readStoreByAddressIdPageFrom(args.addressId, args.limit);
		},
		readStoreByManagerStaffId: async (obj, args: StoreQueryReadStoreByManagerStaffId, context, info): Promise<Store | null> => {
			return await dao.getStoreDao().readStoreByManagerStaffId(args.managerStaffId);
		},
		readStoreByManagerStaffIdPageAfter: async (obj, args: StoreQueryReadStoreByManagerStaffIdPageAfter, context, info): Promise<Store[]> => {
			return await dao.getStoreDao().readStoreByManagerStaffIdPageAfter(args.managerStaffId, args.limit);
		},
		readStoreByManagerStaffIdPageFrom: async (obj, args: StoreQueryReadStoreByManagerStaffIdPageFrom, context, info): Promise<Store[]> => {
			return await dao.getStoreDao().readStoreByManagerStaffIdPageFrom(args.managerStaffId, args.limit);
		},
		readStoreByPage: async (obj, args: StoreQueryReadStoreByPage, context, info): Promise<Store[]> => {
			return await dao.getStoreDao().readStoreByPage(args.start, args.limit, args.order);
		},
		readStoreByStoreId: async (obj, args: StoreQueryReadStoreByStoreId, context, info): Promise<Store | null> => {
			return await dao.getStoreDao().readStoreByStoreId(args.storeId);
		},
		readStoreByStoreIdPageAfter: async (obj, args: StoreQueryReadStoreByStoreIdPageAfter, context, info): Promise<Store[]> => {
			return await dao.getStoreDao().readStoreByStoreIdPageAfter(args.storeId, args.limit);
		},
		readStoreByStoreIdPageFrom: async (obj, args: StoreQueryReadStoreByStoreIdPageFrom, context, info): Promise<Store[]> => {
			return await dao.getStoreDao().readStoreByStoreIdPageFrom(args.storeId, args.limit);
		},
		readStoreCount: async (obj, args, context, info): Promise<number> => {
			return await dao.getStoreDao().readStoreCount();
		},
	};
}

export function getEntitySubscriptionResolvers(appContext: IAppContext): EntitySubscriptionResolvers {

	return {
		createdActor: {
			resolve: (payload: EntitySubscriptionPayload): Actor | null => {
				return payload.entity === "Actor" && payload.action === SubscriptionAction.created ? payload.data as Actor : null;
			}
		},
		createdAddress: {
			resolve: (payload: EntitySubscriptionPayload): Address | null => {
				return payload.entity === "Address" && payload.action === SubscriptionAction.created ? payload.data as Address : null;
			}
		},
		createdCategory: {
			resolve: (payload: EntitySubscriptionPayload): Category | null => {
				return payload.entity === "Category" && payload.action === SubscriptionAction.created ? payload.data as Category : null;
			}
		},
		createdCity: {
			resolve: (payload: EntitySubscriptionPayload): City | null => {
				return payload.entity === "City" && payload.action === SubscriptionAction.created ? payload.data as City : null;
			}
		},
		createdCountry: {
			resolve: (payload: EntitySubscriptionPayload): Country | null => {
				return payload.entity === "Country" && payload.action === SubscriptionAction.created ? payload.data as Country : null;
			}
		},
		createdCustomer: {
			resolve: (payload: EntitySubscriptionPayload): Customer | null => {
				return payload.entity === "Customer" && payload.action === SubscriptionAction.created ? payload.data as Customer : null;
			}
		},
		createdFilm: {
			resolve: (payload: EntitySubscriptionPayload): Film | null => {
				return payload.entity === "Film" && payload.action === SubscriptionAction.created ? payload.data as Film : null;
			}
		},
		createdFilmActor: {
			resolve: (payload: EntitySubscriptionPayload): FilmActor | null => {
				return payload.entity === "FilmActor" && payload.action === SubscriptionAction.created ? payload.data as FilmActor : null;
			}
		},
		createdFilmCategory: {
			resolve: (payload: EntitySubscriptionPayload): FilmCategory | null => {
				return payload.entity === "FilmCategory" && payload.action === SubscriptionAction.created ? payload.data as FilmCategory : null;
			}
		},
		createdFilmText: {
			resolve: (payload: EntitySubscriptionPayload): FilmText | null => {
				return payload.entity === "FilmText" && payload.action === SubscriptionAction.created ? payload.data as FilmText : null;
			}
		},
		createdInventory: {
			resolve: (payload: EntitySubscriptionPayload): Inventory | null => {
				return payload.entity === "Inventory" && payload.action === SubscriptionAction.created ? payload.data as Inventory : null;
			}
		},
		createdLanguage: {
			resolve: (payload: EntitySubscriptionPayload): Language | null => {
				return payload.entity === "Language" && payload.action === SubscriptionAction.created ? payload.data as Language : null;
			}
		},
		createdPayment: {
			resolve: (payload: EntitySubscriptionPayload): Payment | null => {
				return payload.entity === "Payment" && payload.action === SubscriptionAction.created ? payload.data as Payment : null;
			}
		},
		createdRental: {
			resolve: (payload: EntitySubscriptionPayload): Rental | null => {
				return payload.entity === "Rental" && payload.action === SubscriptionAction.created ? payload.data as Rental : null;
			}
		},
		createdStaff: {
			resolve: (payload: EntitySubscriptionPayload): Staff | null => {
				return payload.entity === "Staff" && payload.action === SubscriptionAction.created ? payload.data as Staff : null;
			}
		},
		createdStore: {
			resolve: (payload: EntitySubscriptionPayload): Store | null => {
				return payload.entity === "Store" && payload.action === SubscriptionAction.created ? payload.data as Store : null;
			}
		},
		deletedActor: {
			resolve: (payload: EntitySubscriptionPayload): SubscriptionEntityDelete | null => {
				return payload.entity === "Actor" && payload.action === SubscriptionAction.deleted ? payload.data as SubscriptionEntityDelete : null;
			}
		},
		deletedAddress: {
			resolve: (payload: EntitySubscriptionPayload): SubscriptionEntityDelete | null => {
				return payload.entity === "Address" && payload.action === SubscriptionAction.deleted ? payload.data as SubscriptionEntityDelete : null;
			}
		},
		deletedCategory: {
			resolve: (payload: EntitySubscriptionPayload): SubscriptionEntityDelete | null => {
				return payload.entity === "Category" && payload.action === SubscriptionAction.deleted ? payload.data as SubscriptionEntityDelete : null;
			}
		},
		deletedCity: {
			resolve: (payload: EntitySubscriptionPayload): SubscriptionEntityDelete | null => {
				return payload.entity === "City" && payload.action === SubscriptionAction.deleted ? payload.data as SubscriptionEntityDelete : null;
			}
		},
		deletedCountry: {
			resolve: (payload: EntitySubscriptionPayload): SubscriptionEntityDelete | null => {
				return payload.entity === "Country" && payload.action === SubscriptionAction.deleted ? payload.data as SubscriptionEntityDelete : null;
			}
		},
		deletedCustomer: {
			resolve: (payload: EntitySubscriptionPayload): SubscriptionEntityDelete | null => {
				return payload.entity === "Customer" && payload.action === SubscriptionAction.deleted ? payload.data as SubscriptionEntityDelete : null;
			}
		},
		deletedFilm: {
			resolve: (payload: EntitySubscriptionPayload): SubscriptionEntityDelete | null => {
				return payload.entity === "Film" && payload.action === SubscriptionAction.deleted ? payload.data as SubscriptionEntityDelete : null;
			}
		},
		deletedFilmActor: {
			resolve: (payload: EntitySubscriptionPayload): SubscriptionEntityDelete | null => {
				return payload.entity === "FilmActor" && payload.action === SubscriptionAction.deleted ? payload.data as SubscriptionEntityDelete : null;
			}
		},
		deletedFilmCategory: {
			resolve: (payload: EntitySubscriptionPayload): SubscriptionEntityDelete | null => {
				return payload.entity === "FilmCategory" && payload.action === SubscriptionAction.deleted ? payload.data as SubscriptionEntityDelete : null;
			}
		},
		deletedFilmText: {
			resolve: (payload: EntitySubscriptionPayload): SubscriptionEntityDelete | null => {
				return payload.entity === "FilmText" && payload.action === SubscriptionAction.deleted ? payload.data as SubscriptionEntityDelete : null;
			}
		},
		deletedInventory: {
			resolve: (payload: EntitySubscriptionPayload): SubscriptionEntityDelete | null => {
				return payload.entity === "Inventory" && payload.action === SubscriptionAction.deleted ? payload.data as SubscriptionEntityDelete : null;
			}
		},
		deletedLanguage: {
			resolve: (payload: EntitySubscriptionPayload): SubscriptionEntityDelete | null => {
				return payload.entity === "Language" && payload.action === SubscriptionAction.deleted ? payload.data as SubscriptionEntityDelete : null;
			}
		},
		deletedPayment: {
			resolve: (payload: EntitySubscriptionPayload): SubscriptionEntityDelete | null => {
				return payload.entity === "Payment" && payload.action === SubscriptionAction.deleted ? payload.data as SubscriptionEntityDelete : null;
			}
		},
		deletedRental: {
			resolve: (payload: EntitySubscriptionPayload): SubscriptionEntityDelete | null => {
				return payload.entity === "Rental" && payload.action === SubscriptionAction.deleted ? payload.data as SubscriptionEntityDelete : null;
			}
		},
		deletedStaff: {
			resolve: (payload: EntitySubscriptionPayload): SubscriptionEntityDelete | null => {
				return payload.entity === "Staff" && payload.action === SubscriptionAction.deleted ? payload.data as SubscriptionEntityDelete : null;
			}
		},
		deletedStore: {
			resolve: (payload: EntitySubscriptionPayload): SubscriptionEntityDelete | null => {
				return payload.entity === "Store" && payload.action === SubscriptionAction.deleted ? payload.data as SubscriptionEntityDelete : null;
			}
		},
		updatedActor: {
			resolve: (payload: EntitySubscriptionPayload): Actor | null => {
				return payload.entity === "Actor" && payload.action === SubscriptionAction.updated ? payload.data as Actor : null;
			}
		},
		updatedAddress: {
			resolve: (payload: EntitySubscriptionPayload): Address | null => {
				return payload.entity === "Address" && payload.action === SubscriptionAction.updated ? payload.data as Address : null;
			}
		},
		updatedCategory: {
			resolve: (payload: EntitySubscriptionPayload): Category | null => {
				return payload.entity === "Category" && payload.action === SubscriptionAction.updated ? payload.data as Category : null;
			}
		},
		updatedCity: {
			resolve: (payload: EntitySubscriptionPayload): City | null => {
				return payload.entity === "City" && payload.action === SubscriptionAction.updated ? payload.data as City : null;
			}
		},
		updatedCountry: {
			resolve: (payload: EntitySubscriptionPayload): Country | null => {
				return payload.entity === "Country" && payload.action === SubscriptionAction.updated ? payload.data as Country : null;
			}
		},
		updatedCustomer: {
			resolve: (payload: EntitySubscriptionPayload): Customer | null => {
				return payload.entity === "Customer" && payload.action === SubscriptionAction.updated ? payload.data as Customer : null;
			}
		},
		updatedFilm: {
			resolve: (payload: EntitySubscriptionPayload): Film | null => {
				return payload.entity === "Film" && payload.action === SubscriptionAction.updated ? payload.data as Film : null;
			}
		},
		updatedFilmActor: {
			resolve: (payload: EntitySubscriptionPayload): FilmActor | null => {
				return payload.entity === "FilmActor" && payload.action === SubscriptionAction.updated ? payload.data as FilmActor : null;
			}
		},
		updatedFilmCategory: {
			resolve: (payload: EntitySubscriptionPayload): FilmCategory | null => {
				return payload.entity === "FilmCategory" && payload.action === SubscriptionAction.updated ? payload.data as FilmCategory : null;
			}
		},
		updatedFilmText: {
			resolve: (payload: EntitySubscriptionPayload): FilmText | null => {
				return payload.entity === "FilmText" && payload.action === SubscriptionAction.updated ? payload.data as FilmText : null;
			}
		},
		updatedInventory: {
			resolve: (payload: EntitySubscriptionPayload): Inventory | null => {
				return payload.entity === "Inventory" && payload.action === SubscriptionAction.updated ? payload.data as Inventory : null;
			}
		},
		updatedLanguage: {
			resolve: (payload: EntitySubscriptionPayload): Language | null => {
				return payload.entity === "Language" && payload.action === SubscriptionAction.updated ? payload.data as Language : null;
			}
		},
		updatedPayment: {
			resolve: (payload: EntitySubscriptionPayload): Payment | null => {
				return payload.entity === "Payment" && payload.action === SubscriptionAction.updated ? payload.data as Payment : null;
			}
		},
		updatedRental: {
			resolve: (payload: EntitySubscriptionPayload): Rental | null => {
				return payload.entity === "Rental" && payload.action === SubscriptionAction.updated ? payload.data as Rental : null;
			}
		},
		updatedStaff: {
			resolve: (payload: EntitySubscriptionPayload): Staff | null => {
				return payload.entity === "Staff" && payload.action === SubscriptionAction.updated ? payload.data as Staff : null;
			}
		},
		updatedStore: {
			resolve: (payload: EntitySubscriptionPayload): Store | null => {
				return payload.entity === "Store" && payload.action === SubscriptionAction.updated ? payload.data as Store : null;
			}
		}
	}
}

