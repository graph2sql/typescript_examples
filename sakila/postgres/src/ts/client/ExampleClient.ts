import { isEqual } from 'es-toolkit';

import { Actor, ActorInput, Address, AddressInput, Category, CategoryInput, City, CityInput, Country, CountryInput, Customer, CustomerInput, Film, FilmActor, FilmActorInput, FilmCategory, FilmCategoryInput, FilmInput, Inventory, InventoryInput, Language, LanguageInput, Payment, PaymentInput, Rental, RentalInput, Staff, StaffInput, Store, StoreInput } from '../model/GraphQLModel.js';
import { createActor, createAddress, createCategory, createCity, createCountry, createCustomer, createFilm, createFilmActor, createFilmCategory, createInventory, createLanguage, createPayment, createRental, createStaff, createStore, deleteActorByActorId, deleteActorByLastName, deleteAddressByAddressId, deleteAddressByCityId, deleteCategoryByCategoryId, deleteCityByCityId, deleteCityByCountryId, deleteCountryByCountryId, deleteCustomerByAddressId, deleteCustomerByCustomerId, deleteCustomerByLastName, deleteCustomerByStoreId, deleteFilmActorByActorId, deleteFilmActorByActorIdFilmId, deleteFilmActorByFilmId, deleteFilmByFilmId, deleteFilmByFulltext, deleteFilmByLanguageId, deleteFilmByOriginalLanguageId, deleteFilmByTitle, deleteFilmCategoryByCategoryId, deleteFilmCategoryByFilmId, deleteFilmCategoryByFilmIdCategoryId, deleteInventoryByFilmId, deleteInventoryByInventoryId, deleteInventoryByStoreId, deleteInventoryByStoreIdFilmId, deleteLanguageByLanguageId, deletePaymentByCustomerId, deletePaymentByPaymentId, deletePaymentByRentalId, deletePaymentByStaffId, deleteRentalByCustomerId, deleteRentalByInventoryId, deleteRentalByRentalDateInventoryIdCustomerId, deleteRentalByRentalId, deleteRentalByStaffId, deleteStaffByAddressId, deleteStaffByStaffId, deleteStaffByStoreId, deleteStoreByAddressId, deleteStoreByManagerStaffId, deleteStoreByStoreId, readActorByActorId, readActorByLastNamePageAfter, readActorByLastNamePageFrom, readActorByPage, readActorCount, readAddressByAddressId, readAddressByCityIdPageAfter, readAddressByCityIdPageFrom, readAddressByPage, readAddressCount, readCategoryByCategoryId, readCategoryByPage, readCategoryCount, readCityByCityId, readCityByCountryIdPageAfter, readCityByCountryIdPageFrom, readCityByPage, readCityCount, readCountryByCountryId, readCountryByPage, readCountryCount, readCustomerByAddressIdPageAfter, readCustomerByAddressIdPageFrom, readCustomerByCustomerId, readCustomerByLastNamePageAfter, readCustomerByLastNamePageFrom, readCustomerByPage, readCustomerByStoreIdPageAfter, readCustomerByStoreIdPageFrom, readCustomerCount, readFilmActorByActorIdFilmId, readFilmActorByActorIdPageAfter, readFilmActorByActorIdPageFrom, readFilmActorByFilmIdPageAfter, readFilmActorByFilmIdPageFrom, readFilmActorByPage, readFilmActorCount, readFilmByFilmId, readFilmByFulltextPageAfter, readFilmByFulltextPageFrom, readFilmByLanguageIdPageAfter, readFilmByLanguageIdPageFrom, readFilmByOriginalLanguageIdPageAfter, readFilmByOriginalLanguageIdPageFrom, readFilmByPage, readFilmByTitlePageAfter, readFilmByTitlePageFrom, readFilmCategoryByCategoryIdPageAfter, readFilmCategoryByCategoryIdPageFrom, readFilmCategoryByFilmIdCategoryId, readFilmCategoryByFilmIdPageAfter, readFilmCategoryByFilmIdPageFrom, readFilmCategoryByPage, readFilmCategoryCount, readFilmCount, readInventoryByFilmIdPageAfter, readInventoryByFilmIdPageFrom, readInventoryByInventoryId, readInventoryByPage, readInventoryByStoreIdFilmIdPageAfter, readInventoryByStoreIdFilmIdPageFrom, readInventoryByStoreIdPageAfter, readInventoryByStoreIdPageFrom, readInventoryCount, readLanguageByLanguageId, readLanguageByPage, readLanguageCount, readPaymentByCustomerIdPageAfter, readPaymentByCustomerIdPageFrom, readPaymentByPage, readPaymentByPaymentId, readPaymentByRentalIdPageAfter, readPaymentByRentalIdPageFrom, readPaymentByStaffIdPageAfter, readPaymentByStaffIdPageFrom, readPaymentCount, readRentalByCustomerIdPageAfter, readRentalByCustomerIdPageFrom, readRentalByInventoryIdPageAfter, readRentalByInventoryIdPageFrom, readRentalByPage, readRentalByRentalDateInventoryIdCustomerId, readRentalByRentalId, readRentalByStaffIdPageAfter, readRentalByStaffIdPageFrom, readRentalCount, readStaffByAddressIdPageAfter, readStaffByAddressIdPageFrom, readStaffByPage, readStaffByStaffId, readStaffByStoreIdPageAfter, readStaffByStoreIdPageFrom, readStaffCount, readStoreByAddressIdPageAfter, readStoreByAddressIdPageFrom, readStoreByManagerStaffId, readStoreByPage, readStoreByStoreId, readStoreCount, updateActor, updateAddress, updateCategory, updateCity, updateCountry, updateCustomer, updateFilm, updateFilmActor, updateFilmCategory, updateInventory, updateLanguage, updatePayment, updateRental, updateStaff, updateStore } from '../client/EntityClient.js';
import { copyActorInput, copyAddressInput, copyCategoryInput, copyCityInput, copyCountryInput, copyCustomerInput, copyFilmActorInput, copyFilmCategoryInput, copyFilmInput, copyInventoryInput, copyLanguageInput, copyPaymentInput, copyRentalInput, copyStaffInput, copyStoreInput, createActorInput, createAddressInput, createCategoryInput, createCityInput, createCountryInput, createCustomerInput, createFilmActorInput, createFilmCategoryInput, createFilmInput, createInventoryInput, createLanguageInput, createPaymentInput, createRentalInput, createStaffInput, createStoreInput, randomBoolean, randomDecimal, randomFixed, randomFixedString, randomFloat, randomInteger, randomString, randomTiny } from '../test/TestData.js';

import IActorDao from '../server/dao/IActorDao.js';
import IAddressDao from '../server/dao/IAddressDao.js';
import ICategoryDao from '../server/dao/ICategoryDao.js';
import ICityDao from '../server/dao/ICityDao.js';
import ICountryDao from '../server/dao/ICountryDao.js';
import ICustomerDao from '../server/dao/ICustomerDao.js';
import IFilmActorDao from '../server/dao/IFilmActorDao.js';
import IFilmCategoryDao from '../server/dao/IFilmCategoryDao.js';
import IFilmDao from '../server/dao/IFilmDao.js';
import IInventoryDao from '../server/dao/IInventoryDao.js';
import ILanguageDao from '../server/dao/ILanguageDao.js';
import IPaymentDao from '../server/dao/IPaymentDao.js';
import IRentalDao from '../server/dao/IRentalDao.js';
import IStaffDao from '../server/dao/IStaffDao.js';
import IStoreDao from '../server/dao/IStoreDao.js';


import AppContext, { IAppContext } from '../server/AppContext.js';
import { IDao } from '../server/dao/IDao.js';

const appContext: IAppContext = await AppContext.getInstance();
const dao = appContext.daoManager.getDao();

async function testActor(dao: IDao) {
	const max: number = 10;
	const actorDao: IActorDao = dao.getActorDao();
	const initialCount: number = await actorDao.readActorCount();
	const createdActor: Actor[] = [];

	for (const _ of Array(max)) {
		const actorInput: ActorInput = createActorInput();
		const actor = await actorDao.createActor(actorInput);

		createdActor.push(actor!);
	}

	const postCreateCount: number = await actorDao.readActorCount();

	if (!(postCreateCount >= initialCount + 1)) {
		throw new Error("Number of Actor entities should be greater than " + (initialCount + 1));
	}

	const pagedActor: Actor[] = await dao.getActorDao().readActorByPage(initialCount, 1, []);

	if (!(pagedActor.length > 0)) {
		throw new Error("Number of Actor entities should be greater than 0");
	}

	const foundActorByActorId: Actor | null = await dao.getActorDao().readActorByActorId(createdActor[0].actorId);

	if (!foundActorByActorId) {
		throw new Error("Cannot find Actor");
	}

	if (!isEqual(foundActorByActorId, createdActor[0])) {
		throw new Error("Cannot find Actor");
	}

	const foundActorPageFromByLastName: Actor[] = await dao.getActorDao().readActorByLastNamePageFrom(createdActor[0].lastName, 1);
	const filteredActorPageFromByLastName: Actor[] = foundActorPageFromByLastName.filter(entity => {
		return isEqual(entity, createdActor[0]);
	});

	if (!(filteredActorPageFromByLastName.length == 1)) {
		throw new Error("Cannot find Actor");
	}

	const foundActorPageAfterByActorId: Actor[] = await dao.getActorDao().readActorByActorIdPageAfter(createdActor[0].actorId, 9);
	const filteredActorPageAfterByActorId: Actor[] = foundActorPageAfterByActorId.filter((entity, index) => {
		return isEqual(entity, createdActor[index + 1]);
	});

	if (!(filteredActorPageAfterByActorId.length == 9)) {
		throw new Error("Cannot find Actor");
	}

	for (const [index, entity] of createdActor.entries()) {
		const deleted: number = await dao.getActorDao().deleteActorByActorId(entity.actorId);

		if (!deleted) {
			throw new Error("Cannot delete Actor");
		}
	}
}

async function testAddress(dao: IDao) {
	const max: number = 10;
	const addressDao: IAddressDao = dao.getAddressDao();
	const initialCount: number = await addressDao.readAddressCount();
	const createdAddress: Address[] = [];
	let createdCountryHierarchy: Country[] = [];
	let createdCityHierarchy: City[] = [];

	for (const _ of Array(max)) {
		const countryInput: CountryInput = createCountryInput();
		const createdCountry: Country | null = await dao.getCountryDao().createCountry(countryInput);

		if (!createdCountry) {
			throw new Error("Cannot create Country");
		}

		createdCountryHierarchy.push(createdCountry);

		const cityInput: CityInput = createCityInput();

		cityInput.countryId.countryId = createdCountry.countryId;

		const createdCity: City | null = await dao.getCityDao().createCity(cityInput);

		if (!createdCity) {
			throw new Error("Cannot create City");
		}

		createdCityHierarchy.push(createdCity);

		const addressInput: AddressInput = createAddressInput();

		addressInput.cityId.cityId = createdCity.cityId;

		const address = await addressDao.createAddress(addressInput);

		createdAddress.push(address!);
	}

	const postCreateCount: number = await addressDao.readAddressCount();

	if (!(postCreateCount >= initialCount + 1)) {
		throw new Error("Number of Address entities should be greater than " + (initialCount + 1));
	}

	const pagedAddress: Address[] = await dao.getAddressDao().readAddressByPage(initialCount, 1, []);

	if (!(pagedAddress.length > 0)) {
		throw new Error("Number of Address entities should be greater than 0");
	}

	const foundAddressByAddressId: Address | null = await dao.getAddressDao().readAddressByAddressId(createdAddress[0].addressId);

	if (!foundAddressByAddressId) {
		throw new Error("Cannot find Address");
	}

	if (!isEqual(foundAddressByAddressId, createdAddress[0])) {
		throw new Error("Cannot find Address");
	}

	const foundAddressPageFromByCityId: Address[] = await dao.getAddressDao().readAddressByCityIdPageFrom({ cityId: createdAddress[0].cityId.cityId }, 1);
	const filteredAddressPageFromByCityId: Address[] = foundAddressPageFromByCityId.filter(entity => {
		return isEqual(entity, createdAddress[0]);
	});

	if (!(filteredAddressPageFromByCityId.length == 1)) {
		throw new Error("Cannot find Address");
	}

	const foundAddressPageAfterByAddressId: Address[] = await dao.getAddressDao().readAddressByAddressIdPageAfter(createdAddress[0].addressId, 9);
	const filteredAddressPageAfterByAddressId: Address[] = foundAddressPageAfterByAddressId.filter((entity, index) => {
		return isEqual(entity, createdAddress[index + 1]);
	});

	if (!(filteredAddressPageAfterByAddressId.length == 9)) {
		throw new Error("Cannot find Address");
	}

	for (const [index, entity] of createdAddress.entries()) {
		const deleted: number = await dao.getAddressDao().deleteAddressByAddressId(entity.addressId);

		if (!deleted) {
			throw new Error("Cannot delete Address");
		}

		await dao.getCountryDao().deleteCountryByCountryId(createdCountryHierarchy[index].countryId);
		await dao.getCityDao().deleteCityByCityId(createdCityHierarchy[index].cityId);
	}
}

async function testCategory(dao: IDao) {
	const max: number = 10;
	const categoryDao: ICategoryDao = dao.getCategoryDao();
	const initialCount: number = await categoryDao.readCategoryCount();
	const createdCategory: Category[] = [];

	for (const _ of Array(max)) {
		const categoryInput: CategoryInput = createCategoryInput();
		const category = await categoryDao.createCategory(categoryInput);

		createdCategory.push(category!);
	}

	const postCreateCount: number = await categoryDao.readCategoryCount();

	if (!(postCreateCount >= initialCount + 1)) {
		throw new Error("Number of Category entities should be greater than " + (initialCount + 1));
	}

	const pagedCategory: Category[] = await dao.getCategoryDao().readCategoryByPage(initialCount, 1, []);

	if (!(pagedCategory.length > 0)) {
		throw new Error("Number of Category entities should be greater than 0");
	}

	const foundCategoryByCategoryId: Category | null = await dao.getCategoryDao().readCategoryByCategoryId(createdCategory[0].categoryId);

	if (!foundCategoryByCategoryId) {
		throw new Error("Cannot find Category");
	}

	if (!isEqual(foundCategoryByCategoryId, createdCategory[0])) {
		throw new Error("Cannot find Category");
	}

	const foundCategoryPageAfterByCategoryId: Category[] = await dao.getCategoryDao().readCategoryByCategoryIdPageAfter(createdCategory[0].categoryId, 9);
	const filteredCategoryPageAfterByCategoryId: Category[] = foundCategoryPageAfterByCategoryId.filter((entity, index) => {
		return isEqual(entity, createdCategory[index + 1]);
	});

	if (!(filteredCategoryPageAfterByCategoryId.length == 9)) {
		throw new Error("Cannot find Category");
	}

	for (const [index, entity] of createdCategory.entries()) {
		const deleted: number = await dao.getCategoryDao().deleteCategoryByCategoryId(entity.categoryId);

		if (!deleted) {
			throw new Error("Cannot delete Category");
		}
	}
}

async function testCity(dao: IDao) {
	const max: number = 10;
	const cityDao: ICityDao = dao.getCityDao();
	const initialCount: number = await cityDao.readCityCount();
	const createdCity: City[] = [];
	let createdCountryHierarchy: Country[] = [];

	for (const _ of Array(max)) {
		const countryInput: CountryInput = createCountryInput();
		const createdCountry: Country | null = await dao.getCountryDao().createCountry(countryInput);

		if (!createdCountry) {
			throw new Error("Cannot create Country");
		}

		createdCountryHierarchy.push(createdCountry);

		const cityInput: CityInput = createCityInput();

		cityInput.countryId.countryId = createdCountry.countryId;

		const city = await cityDao.createCity(cityInput);

		createdCity.push(city!);
	}

	const postCreateCount: number = await cityDao.readCityCount();

	if (!(postCreateCount >= initialCount + 1)) {
		throw new Error("Number of City entities should be greater than " + (initialCount + 1));
	}

	const pagedCity: City[] = await dao.getCityDao().readCityByPage(initialCount, 1, []);

	if (!(pagedCity.length > 0)) {
		throw new Error("Number of City entities should be greater than 0");
	}

	const foundCityByCityId: City | null = await dao.getCityDao().readCityByCityId(createdCity[0].cityId);

	if (!foundCityByCityId) {
		throw new Error("Cannot find City");
	}

	if (!isEqual(foundCityByCityId, createdCity[0])) {
		throw new Error("Cannot find City");
	}

	const foundCityPageFromByCountryId: City[] = await dao.getCityDao().readCityByCountryIdPageFrom({ countryId: createdCity[0].countryId.countryId }, 1);
	const filteredCityPageFromByCountryId: City[] = foundCityPageFromByCountryId.filter(entity => {
		return isEqual(entity, createdCity[0]);
	});

	if (!(filteredCityPageFromByCountryId.length == 1)) {
		throw new Error("Cannot find City");
	}

	const foundCityPageAfterByCityId: City[] = await dao.getCityDao().readCityByCityIdPageAfter(createdCity[0].cityId, 9);
	const filteredCityPageAfterByCityId: City[] = foundCityPageAfterByCityId.filter((entity, index) => {
		return isEqual(entity, createdCity[index + 1]);
	});

	if (!(filteredCityPageAfterByCityId.length == 9)) {
		throw new Error("Cannot find City");
	}

	for (const [index, entity] of createdCity.entries()) {
		const deleted: number = await dao.getCityDao().deleteCityByCityId(entity.cityId);

		if (!deleted) {
			throw new Error("Cannot delete City");
		}

		await dao.getCountryDao().deleteCountryByCountryId(createdCountryHierarchy[index].countryId);
	}
}

async function testCountry(dao: IDao) {
	const max: number = 10;
	const countryDao: ICountryDao = dao.getCountryDao();
	const initialCount: number = await countryDao.readCountryCount();
	const createdCountry: Country[] = [];

	for (const _ of Array(max)) {
		const countryInput: CountryInput = createCountryInput();
		const country = await countryDao.createCountry(countryInput);

		createdCountry.push(country!);
	}

	const postCreateCount: number = await countryDao.readCountryCount();

	if (!(postCreateCount >= initialCount + 1)) {
		throw new Error("Number of Country entities should be greater than " + (initialCount + 1));
	}

	const pagedCountry: Country[] = await dao.getCountryDao().readCountryByPage(initialCount, 1, []);

	if (!(pagedCountry.length > 0)) {
		throw new Error("Number of Country entities should be greater than 0");
	}

	const foundCountryByCountryId: Country | null = await dao.getCountryDao().readCountryByCountryId(createdCountry[0].countryId);

	if (!foundCountryByCountryId) {
		throw new Error("Cannot find Country");
	}

	if (!isEqual(foundCountryByCountryId, createdCountry[0])) {
		throw new Error("Cannot find Country");
	}

	const foundCountryPageAfterByCountryId: Country[] = await dao.getCountryDao().readCountryByCountryIdPageAfter(createdCountry[0].countryId, 9);
	const filteredCountryPageAfterByCountryId: Country[] = foundCountryPageAfterByCountryId.filter((entity, index) => {
		return isEqual(entity, createdCountry[index + 1]);
	});

	if (!(filteredCountryPageAfterByCountryId.length == 9)) {
		throw new Error("Cannot find Country");
	}

	for (const [index, entity] of createdCountry.entries()) {
		const deleted: number = await dao.getCountryDao().deleteCountryByCountryId(entity.countryId);

		if (!deleted) {
			throw new Error("Cannot delete Country");
		}
	}
}

async function testCustomer(dao: IDao) {
	const max: number = 10;
	const customerDao: ICustomerDao = dao.getCustomerDao();
	const initialCount: number = await customerDao.readCustomerCount();
	const createdCustomer: Customer[] = [];
	let createdCountryHierarchy: Country[] = [];
	let createdCityHierarchy: City[] = [];
	let createdAddressHierarchy: Address[] = [];
	let createdStoreHierarchy: Store[] = [];

	for (const _ of Array(max)) {
		const countryInput: CountryInput = createCountryInput();
		const createdCountry: Country | null = await dao.getCountryDao().createCountry(countryInput);

		if (!createdCountry) {
			throw new Error("Cannot create Country");
		}

		createdCountryHierarchy.push(createdCountry);

		const cityInput: CityInput = createCityInput();

		cityInput.countryId.countryId = createdCountry.countryId;

		const createdCity: City | null = await dao.getCityDao().createCity(cityInput);

		if (!createdCity) {
			throw new Error("Cannot create City");
		}

		createdCityHierarchy.push(createdCity);

		const addressInput: AddressInput = createAddressInput();

		addressInput.cityId.cityId = createdCity.cityId;

		const createdAddress: Address | null = await dao.getAddressDao().createAddress(addressInput);

		if (!createdAddress) {
			throw new Error("Cannot create Address");
		}

		createdAddressHierarchy.push(createdAddress);

		const storeInput: StoreInput = createStoreInput();

		storeInput.addressId.addressId = createdAddress.addressId;

		const createdStore: Store | null = await dao.getStoreDao().createStore(storeInput);

		if (!createdStore) {
			throw new Error("Cannot create Store");
		}

		createdStoreHierarchy.push(createdStore);

		const customerInput: CustomerInput = createCustomerInput();

		customerInput.addressId.addressId = createdAddress.addressId;
		customerInput.storeId.storeId = createdStore.storeId;

		const customer = await customerDao.createCustomer(customerInput);

		createdCustomer.push(customer!);
	}

	const postCreateCount: number = await customerDao.readCustomerCount();

	if (!(postCreateCount >= initialCount + 1)) {
		throw new Error("Number of Customer entities should be greater than " + (initialCount + 1));
	}

	const pagedCustomer: Customer[] = await dao.getCustomerDao().readCustomerByPage(initialCount, 1, []);

	if (!(pagedCustomer.length > 0)) {
		throw new Error("Number of Customer entities should be greater than 0");
	}

	const foundCustomerByCustomerId: Customer | null = await dao.getCustomerDao().readCustomerByCustomerId(createdCustomer[0].customerId);

	if (!foundCustomerByCustomerId) {
		throw new Error("Cannot find Customer");
	}

	if (!isEqual(foundCustomerByCustomerId, createdCustomer[0])) {
		throw new Error("Cannot find Customer");
	}

	const foundCustomerPageFromByAddressId: Customer[] = await dao.getCustomerDao().readCustomerByAddressIdPageFrom({ addressId: createdCustomer[0].addressId.addressId }, 1);
	const filteredCustomerPageFromByAddressId: Customer[] = foundCustomerPageFromByAddressId.filter(entity => {
		return isEqual(entity, createdCustomer[0]);
	});

	if (!(filteredCustomerPageFromByAddressId.length == 1)) {
		throw new Error("Cannot find Customer");
	}

	const foundCustomerPageFromByStoreId: Customer[] = await dao.getCustomerDao().readCustomerByStoreIdPageFrom({ storeId: createdCustomer[0].storeId.storeId }, 1);
	const filteredCustomerPageFromByStoreId: Customer[] = foundCustomerPageFromByStoreId.filter(entity => {
		return isEqual(entity, createdCustomer[0]);
	});

	if (!(filteredCustomerPageFromByStoreId.length == 1)) {
		throw new Error("Cannot find Customer");
	}

	const foundCustomerPageFromByLastName: Customer[] = await dao.getCustomerDao().readCustomerByLastNamePageFrom(createdCustomer[0].lastName, 1);
	const filteredCustomerPageFromByLastName: Customer[] = foundCustomerPageFromByLastName.filter(entity => {
		return isEqual(entity, createdCustomer[0]);
	});

	if (!(filteredCustomerPageFromByLastName.length == 1)) {
		throw new Error("Cannot find Customer");
	}

	const foundCustomerPageAfterByCustomerId: Customer[] = await dao.getCustomerDao().readCustomerByCustomerIdPageAfter(createdCustomer[0].customerId, 9);
	const filteredCustomerPageAfterByCustomerId: Customer[] = foundCustomerPageAfterByCustomerId.filter((entity, index) => {
		return isEqual(entity, createdCustomer[index + 1]);
	});

	if (!(filteredCustomerPageAfterByCustomerId.length == 9)) {
		throw new Error("Cannot find Customer");
	}

	for (const [index, entity] of createdCustomer.entries()) {
		const deleted: number = await dao.getCustomerDao().deleteCustomerByCustomerId(entity.customerId);

		if (!deleted) {
			throw new Error("Cannot delete Customer");
		}

		await dao.getCountryDao().deleteCountryByCountryId(createdCountryHierarchy[index].countryId);
		await dao.getCityDao().deleteCityByCityId(createdCityHierarchy[index].cityId);
		await dao.getAddressDao().deleteAddressByAddressId(createdAddressHierarchy[index].addressId);
		await dao.getStoreDao().deleteStoreByStoreId(createdStoreHierarchy[index].storeId);
	}
}

async function testFilm(dao: IDao) {
	const max: number = 10;
	const filmDao: IFilmDao = dao.getFilmDao();
	const initialCount: number = await filmDao.readFilmCount();
	const createdFilm: Film[] = [];
	let createdLanguageHierarchy: Language[] = [];

	for (const _ of Array(max)) {
		const languageInput: LanguageInput = createLanguageInput();
		const createdLanguage: Language | null = await dao.getLanguageDao().createLanguage(languageInput);

		if (!createdLanguage) {
			throw new Error("Cannot create Language");
		}

		createdLanguageHierarchy.push(createdLanguage);

		const filmInput: FilmInput = createFilmInput();

		filmInput.originalLanguageId!.languageId = createdLanguage.languageId;
		filmInput.languageId.languageId = createdLanguage.languageId;

		const film = await filmDao.createFilm(filmInput);

		createdFilm.push(film!);
	}

	const postCreateCount: number = await filmDao.readFilmCount();

	if (!(postCreateCount >= initialCount + 1)) {
		throw new Error("Number of Film entities should be greater than " + (initialCount + 1));
	}

	const pagedFilm: Film[] = await dao.getFilmDao().readFilmByPage(initialCount, 1, []);

	if (!(pagedFilm.length > 0)) {
		throw new Error("Number of Film entities should be greater than 0");
	}

	const foundFilmByFilmId: Film | null = await dao.getFilmDao().readFilmByFilmId(createdFilm[0].filmId);

	if (!foundFilmByFilmId) {
		throw new Error("Cannot find Film");
	}

	if (!isEqual(foundFilmByFilmId, createdFilm[0])) {
		throw new Error("Cannot find Film");
	}

	const foundFilmPageFromByFulltext: Film[] = await dao.getFilmDao().readFilmByFulltextPageFrom(createdFilm[0].fulltext, 1);
	const filteredFilmPageFromByFulltext: Film[] = foundFilmPageFromByFulltext.filter(entity => {
		return isEqual(entity, createdFilm[0]);
	});

	if (!(filteredFilmPageFromByFulltext.length == 1)) {
		throw new Error("Cannot find Film");
	}

	const foundFilmPageFromByLanguageId: Film[] = await dao.getFilmDao().readFilmByLanguageIdPageFrom({ languageId: createdFilm[0].languageId.languageId }, 1);
	const filteredFilmPageFromByLanguageId: Film[] = foundFilmPageFromByLanguageId.filter(entity => {
		return isEqual(entity, createdFilm[0]);
	});

	if (!(filteredFilmPageFromByLanguageId.length == 1)) {
		throw new Error("Cannot find Film");
	}

	if (createdFilm[0].originalLanguageId) {
		const foundFilmPageFromByOriginalLanguageId: Film[] = await dao.getFilmDao().readFilmByOriginalLanguageIdPageFrom({ languageId: createdFilm[0].originalLanguageId!.languageId }, 1);
		const filteredFilmPageFromByOriginalLanguageId: Film[] = foundFilmPageFromByOriginalLanguageId.filter(entity => {
			return isEqual(entity, createdFilm[0]);
		});

		if (!(filteredFilmPageFromByOriginalLanguageId.length == 1)) {
			throw new Error("Cannot find Film");
		}
	}

	const foundFilmPageFromByTitle: Film[] = await dao.getFilmDao().readFilmByTitlePageFrom(createdFilm[0].title, 1);
	const filteredFilmPageFromByTitle: Film[] = foundFilmPageFromByTitle.filter(entity => {
		return isEqual(entity, createdFilm[0]);
	});

	if (!(filteredFilmPageFromByTitle.length == 1)) {
		throw new Error("Cannot find Film");
	}

	const foundFilmPageAfterByFilmId: Film[] = await dao.getFilmDao().readFilmByFilmIdPageAfter(createdFilm[0].filmId, 9);
	const filteredFilmPageAfterByFilmId: Film[] = foundFilmPageAfterByFilmId.filter((entity, index) => {
		return isEqual(entity, createdFilm[index + 1]);
	});

	if (!(filteredFilmPageAfterByFilmId.length == 9)) {
		throw new Error("Cannot find Film");
	}

	for (const [index, entity] of createdFilm.entries()) {
		const deleted: number = await dao.getFilmDao().deleteFilmByFilmId(entity.filmId);

		if (!deleted) {
			throw new Error("Cannot delete Film");
		}

		await dao.getLanguageDao().deleteLanguageByLanguageId(createdLanguageHierarchy[index].languageId);
	}
}

async function testFilmActor(dao: IDao) {
	const max: number = 10;
	const filmActorDao: IFilmActorDao = dao.getFilmActorDao();
	const initialCount: number = await filmActorDao.readFilmActorCount();
	const createdFilmActor: FilmActor[] = [];
	let createdActorHierarchy: Actor[] = [];
	let createdLanguageHierarchy: Language[] = [];
	let createdFilmHierarchy: Film[] = [];

	for (const _ of Array(max)) {
		const actorInput: ActorInput = createActorInput();
		const createdActor: Actor | null = await dao.getActorDao().createActor(actorInput);

		if (!createdActor) {
			throw new Error("Cannot create Actor");
		}

		createdActorHierarchy.push(createdActor);

		const languageInput: LanguageInput = createLanguageInput();
		const createdLanguage: Language | null = await dao.getLanguageDao().createLanguage(languageInput);

		if (!createdLanguage) {
			throw new Error("Cannot create Language");
		}

		createdLanguageHierarchy.push(createdLanguage);

		const filmInput: FilmInput = createFilmInput();

		filmInput.originalLanguageId!.languageId = createdLanguage.languageId;
		filmInput.languageId.languageId = createdLanguage.languageId;

		const createdFilm: Film | null = await dao.getFilmDao().createFilm(filmInput);

		if (!createdFilm) {
			throw new Error("Cannot create Film");
		}

		createdFilmHierarchy.push(createdFilm);

		const filmActorInput: FilmActorInput = createFilmActorInput();

		filmActorInput.actorId.actorId = createdActor.actorId;
		filmActorInput.filmId.filmId = createdFilm.filmId;

		const filmActor = await filmActorDao.createFilmActor(filmActorInput);

		createdFilmActor.push(filmActor!);
	}

	const postCreateCount: number = await filmActorDao.readFilmActorCount();

	if (!(postCreateCount >= initialCount + 1)) {
		throw new Error("Number of FilmActor entities should be greater than " + (initialCount + 1));
	}

	const pagedFilmActor: FilmActor[] = await dao.getFilmActorDao().readFilmActorByPage(initialCount, 1, []);

	if (!(pagedFilmActor.length > 0)) {
		throw new Error("Number of FilmActor entities should be greater than 0");
	}

	const foundFilmActorByActorIdFilmId: FilmActor | null = await dao.getFilmActorDao().readFilmActorByActorIdFilmId({ actorId: createdFilmActor[0].actorId.actorId }, { filmId: createdFilmActor[0].filmId.filmId });

	if (!foundFilmActorByActorIdFilmId) {
		throw new Error("Cannot find FilmActor");
	}

	if (!isEqual(foundFilmActorByActorIdFilmId, createdFilmActor[0])) {
		throw new Error("Cannot find FilmActor");
	}

	const foundFilmActorPageFromByActorId: FilmActor[] = await dao.getFilmActorDao().readFilmActorByActorIdPageFrom({ actorId: createdFilmActor[0].actorId.actorId }, 1);
	const filteredFilmActorPageFromByActorId: FilmActor[] = foundFilmActorPageFromByActorId.filter(entity => {
		return isEqual(entity, createdFilmActor[0]);
	});

	if (!(filteredFilmActorPageFromByActorId.length == 1)) {
		throw new Error("Cannot find FilmActor");
	}

	const foundFilmActorPageFromByFilmId: FilmActor[] = await dao.getFilmActorDao().readFilmActorByFilmIdPageFrom({ filmId: createdFilmActor[0].filmId.filmId }, 1);
	const filteredFilmActorPageFromByFilmId: FilmActor[] = foundFilmActorPageFromByFilmId.filter(entity => {
		return isEqual(entity, createdFilmActor[0]);
	});

	if (!(filteredFilmActorPageFromByFilmId.length == 1)) {
		throw new Error("Cannot find FilmActor");
	}

	for (const [index, entity] of createdFilmActor.entries()) {
		const deleted: number = await dao.getFilmActorDao().deleteFilmActorByActorIdFilmId({ actorId: entity.actorId.actorId }, { filmId: entity.filmId.filmId });

		if (!deleted) {
			throw new Error("Cannot delete FilmActor");
		}

		await dao.getActorDao().deleteActorByActorId(createdActorHierarchy[index].actorId);
		await dao.getLanguageDao().deleteLanguageByLanguageId(createdLanguageHierarchy[index].languageId);
		await dao.getFilmDao().deleteFilmByFilmId(createdFilmHierarchy[index].filmId);
	}
}

async function testFilmCategory(dao: IDao) {
	const max: number = 10;
	const filmCategoryDao: IFilmCategoryDao = dao.getFilmCategoryDao();
	const initialCount: number = await filmCategoryDao.readFilmCategoryCount();
	const createdFilmCategory: FilmCategory[] = [];
	let createdLanguageHierarchy: Language[] = [];
	let createdFilmHierarchy: Film[] = [];
	let createdCategoryHierarchy: Category[] = [];

	for (const _ of Array(max)) {
		const languageInput: LanguageInput = createLanguageInput();
		const createdLanguage: Language | null = await dao.getLanguageDao().createLanguage(languageInput);

		if (!createdLanguage) {
			throw new Error("Cannot create Language");
		}

		createdLanguageHierarchy.push(createdLanguage);

		const filmInput: FilmInput = createFilmInput();

		filmInput.originalLanguageId!.languageId = createdLanguage.languageId;
		filmInput.languageId.languageId = createdLanguage.languageId;

		const createdFilm: Film | null = await dao.getFilmDao().createFilm(filmInput);

		if (!createdFilm) {
			throw new Error("Cannot create Film");
		}

		createdFilmHierarchy.push(createdFilm);

		const categoryInput: CategoryInput = createCategoryInput();
		const createdCategory: Category | null = await dao.getCategoryDao().createCategory(categoryInput);

		if (!createdCategory) {
			throw new Error("Cannot create Category");
		}

		createdCategoryHierarchy.push(createdCategory);

		const filmCategoryInput: FilmCategoryInput = createFilmCategoryInput();

		filmCategoryInput.filmId.filmId = createdFilm.filmId;
		filmCategoryInput.categoryId.categoryId = createdCategory.categoryId;

		const filmCategory = await filmCategoryDao.createFilmCategory(filmCategoryInput);

		createdFilmCategory.push(filmCategory!);
	}

	const postCreateCount: number = await filmCategoryDao.readFilmCategoryCount();

	if (!(postCreateCount >= initialCount + 1)) {
		throw new Error("Number of FilmCategory entities should be greater than " + (initialCount + 1));
	}

	const pagedFilmCategory: FilmCategory[] = await dao.getFilmCategoryDao().readFilmCategoryByPage(initialCount, 1, []);

	if (!(pagedFilmCategory.length > 0)) {
		throw new Error("Number of FilmCategory entities should be greater than 0");
	}

	const foundFilmCategoryByFilmIdCategoryId: FilmCategory | null = await dao.getFilmCategoryDao().readFilmCategoryByFilmIdCategoryId({ filmId: createdFilmCategory[0].filmId.filmId }, { categoryId: createdFilmCategory[0].categoryId.categoryId });

	if (!foundFilmCategoryByFilmIdCategoryId) {
		throw new Error("Cannot find FilmCategory");
	}

	if (!isEqual(foundFilmCategoryByFilmIdCategoryId, createdFilmCategory[0])) {
		throw new Error("Cannot find FilmCategory");
	}

	const foundFilmCategoryPageFromByCategoryId: FilmCategory[] = await dao.getFilmCategoryDao().readFilmCategoryByCategoryIdPageFrom({ categoryId: createdFilmCategory[0].categoryId.categoryId }, 1);
	const filteredFilmCategoryPageFromByCategoryId: FilmCategory[] = foundFilmCategoryPageFromByCategoryId.filter(entity => {
		return isEqual(entity, createdFilmCategory[0]);
	});

	if (!(filteredFilmCategoryPageFromByCategoryId.length == 1)) {
		throw new Error("Cannot find FilmCategory");
	}

	const foundFilmCategoryPageFromByFilmId: FilmCategory[] = await dao.getFilmCategoryDao().readFilmCategoryByFilmIdPageFrom({ filmId: createdFilmCategory[0].filmId.filmId }, 1);
	const filteredFilmCategoryPageFromByFilmId: FilmCategory[] = foundFilmCategoryPageFromByFilmId.filter(entity => {
		return isEqual(entity, createdFilmCategory[0]);
	});

	if (!(filteredFilmCategoryPageFromByFilmId.length == 1)) {
		throw new Error("Cannot find FilmCategory");
	}

	for (const [index, entity] of createdFilmCategory.entries()) {
		const deleted: number = await dao.getFilmCategoryDao().deleteFilmCategoryByFilmIdCategoryId({ filmId: entity.filmId.filmId }, { categoryId: entity.categoryId.categoryId });

		if (!deleted) {
			throw new Error("Cannot delete FilmCategory");
		}

		await dao.getLanguageDao().deleteLanguageByLanguageId(createdLanguageHierarchy[index].languageId);
		await dao.getFilmDao().deleteFilmByFilmId(createdFilmHierarchy[index].filmId);
		await dao.getCategoryDao().deleteCategoryByCategoryId(createdCategoryHierarchy[index].categoryId);
	}
}

async function testInventory(dao: IDao) {
	const max: number = 10;
	const inventoryDao: IInventoryDao = dao.getInventoryDao();
	const initialCount: number = await inventoryDao.readInventoryCount();
	const createdInventory: Inventory[] = [];
	let createdCountryHierarchy: Country[] = [];
	let createdCityHierarchy: City[] = [];
	let createdAddressHierarchy: Address[] = [];
	let createdStoreHierarchy: Store[] = [];
	let createdLanguageHierarchy: Language[] = [];
	let createdFilmHierarchy: Film[] = [];

	for (const _ of Array(max)) {
		const countryInput: CountryInput = createCountryInput();
		const createdCountry: Country | null = await dao.getCountryDao().createCountry(countryInput);

		if (!createdCountry) {
			throw new Error("Cannot create Country");
		}

		createdCountryHierarchy.push(createdCountry);

		const cityInput: CityInput = createCityInput();

		cityInput.countryId.countryId = createdCountry.countryId;

		const createdCity: City | null = await dao.getCityDao().createCity(cityInput);

		if (!createdCity) {
			throw new Error("Cannot create City");
		}

		createdCityHierarchy.push(createdCity);

		const addressInput: AddressInput = createAddressInput();

		addressInput.cityId.cityId = createdCity.cityId;

		const createdAddress: Address | null = await dao.getAddressDao().createAddress(addressInput);

		if (!createdAddress) {
			throw new Error("Cannot create Address");
		}

		createdAddressHierarchy.push(createdAddress);

		const storeInput: StoreInput = createStoreInput();

		storeInput.addressId.addressId = createdAddress.addressId;

		const createdStore: Store | null = await dao.getStoreDao().createStore(storeInput);

		if (!createdStore) {
			throw new Error("Cannot create Store");
		}

		createdStoreHierarchy.push(createdStore);

		const languageInput: LanguageInput = createLanguageInput();
		const createdLanguage: Language | null = await dao.getLanguageDao().createLanguage(languageInput);

		if (!createdLanguage) {
			throw new Error("Cannot create Language");
		}

		createdLanguageHierarchy.push(createdLanguage);

		const filmInput: FilmInput = createFilmInput();

		filmInput.originalLanguageId!.languageId = createdLanguage.languageId;
		filmInput.languageId.languageId = createdLanguage.languageId;

		const createdFilm: Film | null = await dao.getFilmDao().createFilm(filmInput);

		if (!createdFilm) {
			throw new Error("Cannot create Film");
		}

		createdFilmHierarchy.push(createdFilm);

		const inventoryInput: InventoryInput = createInventoryInput();

		inventoryInput.storeId.storeId = createdStore.storeId;
		inventoryInput.filmId.filmId = createdFilm.filmId;

		const inventory = await inventoryDao.createInventory(inventoryInput);

		createdInventory.push(inventory!);
	}

	const postCreateCount: number = await inventoryDao.readInventoryCount();

	if (!(postCreateCount >= initialCount + 1)) {
		throw new Error("Number of Inventory entities should be greater than " + (initialCount + 1));
	}

	const pagedInventory: Inventory[] = await dao.getInventoryDao().readInventoryByPage(initialCount, 1, []);

	if (!(pagedInventory.length > 0)) {
		throw new Error("Number of Inventory entities should be greater than 0");
	}

	const foundInventoryByInventoryId: Inventory | null = await dao.getInventoryDao().readInventoryByInventoryId(createdInventory[0].inventoryId);

	if (!foundInventoryByInventoryId) {
		throw new Error("Cannot find Inventory");
	}

	if (!isEqual(foundInventoryByInventoryId, createdInventory[0])) {
		throw new Error("Cannot find Inventory");
	}

	const foundInventoryPageFromByFilmId: Inventory[] = await dao.getInventoryDao().readInventoryByFilmIdPageFrom({ filmId: createdInventory[0].filmId.filmId }, 1);
	const filteredInventoryPageFromByFilmId: Inventory[] = foundInventoryPageFromByFilmId.filter(entity => {
		return isEqual(entity, createdInventory[0]);
	});

	if (!(filteredInventoryPageFromByFilmId.length == 1)) {
		throw new Error("Cannot find Inventory");
	}

	const foundInventoryPageFromByStoreId: Inventory[] = await dao.getInventoryDao().readInventoryByStoreIdPageFrom({ storeId: createdInventory[0].storeId.storeId }, 1);
	const filteredInventoryPageFromByStoreId: Inventory[] = foundInventoryPageFromByStoreId.filter(entity => {
		return isEqual(entity, createdInventory[0]);
	});

	if (!(filteredInventoryPageFromByStoreId.length == 1)) {
		throw new Error("Cannot find Inventory");
	}

	const foundInventoryPageFromByStoreIdFilmId: Inventory[] = await dao.getInventoryDao().readInventoryByStoreIdFilmIdPageFrom({ storeId: createdInventory[0].storeId.storeId }, { filmId: createdInventory[0].filmId.filmId }, 1);
	const filteredInventoryPageFromByStoreIdFilmId: Inventory[] = foundInventoryPageFromByStoreIdFilmId.filter(entity => {
		return isEqual(entity, createdInventory[0]);
	});

	if (!(filteredInventoryPageFromByStoreIdFilmId.length == 1)) {
		throw new Error("Cannot find Inventory");
	}

	const foundInventoryPageAfterByInventoryId: Inventory[] = await dao.getInventoryDao().readInventoryByInventoryIdPageAfter(createdInventory[0].inventoryId, 9);
	const filteredInventoryPageAfterByInventoryId: Inventory[] = foundInventoryPageAfterByInventoryId.filter((entity, index) => {
		return isEqual(entity, createdInventory[index + 1]);
	});

	if (!(filteredInventoryPageAfterByInventoryId.length == 9)) {
		throw new Error("Cannot find Inventory");
	}

	for (const [index, entity] of createdInventory.entries()) {
		const deleted: number = await dao.getInventoryDao().deleteInventoryByInventoryId(entity.inventoryId);

		if (!deleted) {
			throw new Error("Cannot delete Inventory");
		}

		await dao.getCountryDao().deleteCountryByCountryId(createdCountryHierarchy[index].countryId);
		await dao.getCityDao().deleteCityByCityId(createdCityHierarchy[index].cityId);
		await dao.getAddressDao().deleteAddressByAddressId(createdAddressHierarchy[index].addressId);
		await dao.getStoreDao().deleteStoreByStoreId(createdStoreHierarchy[index].storeId);
		await dao.getLanguageDao().deleteLanguageByLanguageId(createdLanguageHierarchy[index].languageId);
		await dao.getFilmDao().deleteFilmByFilmId(createdFilmHierarchy[index].filmId);
	}
}

async function testLanguage(dao: IDao) {
	const max: number = 10;
	const languageDao: ILanguageDao = dao.getLanguageDao();
	const initialCount: number = await languageDao.readLanguageCount();
	const createdLanguage: Language[] = [];

	for (const _ of Array(max)) {
		const languageInput: LanguageInput = createLanguageInput();
		const language = await languageDao.createLanguage(languageInput);

		createdLanguage.push(language!);
	}

	const postCreateCount: number = await languageDao.readLanguageCount();

	if (!(postCreateCount >= initialCount + 1)) {
		throw new Error("Number of Language entities should be greater than " + (initialCount + 1));
	}

	const pagedLanguage: Language[] = await dao.getLanguageDao().readLanguageByPage(initialCount, 1, []);

	if (!(pagedLanguage.length > 0)) {
		throw new Error("Number of Language entities should be greater than 0");
	}

	const foundLanguageByLanguageId: Language | null = await dao.getLanguageDao().readLanguageByLanguageId(createdLanguage[0].languageId);

	if (!foundLanguageByLanguageId) {
		throw new Error("Cannot find Language");
	}

	if (!isEqual(foundLanguageByLanguageId, createdLanguage[0])) {
		throw new Error("Cannot find Language");
	}

	const foundLanguagePageAfterByLanguageId: Language[] = await dao.getLanguageDao().readLanguageByLanguageIdPageAfter(createdLanguage[0].languageId, 9);
	const filteredLanguagePageAfterByLanguageId: Language[] = foundLanguagePageAfterByLanguageId.filter((entity, index) => {
		return isEqual(entity, createdLanguage[index + 1]);
	});

	if (!(filteredLanguagePageAfterByLanguageId.length == 9)) {
		throw new Error("Cannot find Language");
	}

	for (const [index, entity] of createdLanguage.entries()) {
		const deleted: number = await dao.getLanguageDao().deleteLanguageByLanguageId(entity.languageId);

		if (!deleted) {
			throw new Error("Cannot delete Language");
		}
	}
}

async function testPayment(dao: IDao) {
	const max: number = 10;
	const paymentDao: IPaymentDao = dao.getPaymentDao();
	const initialCount: number = await paymentDao.readPaymentCount();
	const createdPayment: Payment[] = [];
	let createdCountryHierarchy: Country[] = [];
	let createdCityHierarchy: City[] = [];
	let createdAddressHierarchy: Address[] = [];
	let createdStoreHierarchy: Store[] = [];
	let createdCustomerHierarchy: Customer[] = [];
	let createdLanguageHierarchy: Language[] = [];
	let createdFilmHierarchy: Film[] = [];
	let createdInventoryHierarchy: Inventory[] = [];
	let createdStaffHierarchy: Staff[] = [];
	let createdRentalHierarchy: Rental[] = [];

	for (const _ of Array(max)) {
		const countryInput: CountryInput = createCountryInput();
		const createdCountry: Country | null = await dao.getCountryDao().createCountry(countryInput);

		if (!createdCountry) {
			throw new Error("Cannot create Country");
		}

		createdCountryHierarchy.push(createdCountry);

		const cityInput: CityInput = createCityInput();

		cityInput.countryId.countryId = createdCountry.countryId;

		const createdCity: City | null = await dao.getCityDao().createCity(cityInput);

		if (!createdCity) {
			throw new Error("Cannot create City");
		}

		createdCityHierarchy.push(createdCity);

		const addressInput: AddressInput = createAddressInput();

		addressInput.cityId.cityId = createdCity.cityId;

		const createdAddress: Address | null = await dao.getAddressDao().createAddress(addressInput);

		if (!createdAddress) {
			throw new Error("Cannot create Address");
		}

		createdAddressHierarchy.push(createdAddress);

		const storeInput: StoreInput = createStoreInput();

		storeInput.addressId.addressId = createdAddress.addressId;

		const createdStore: Store | null = await dao.getStoreDao().createStore(storeInput);

		if (!createdStore) {
			throw new Error("Cannot create Store");
		}

		createdStoreHierarchy.push(createdStore);

		const customerInput: CustomerInput = createCustomerInput();

		customerInput.addressId.addressId = createdAddress.addressId;
		customerInput.storeId.storeId = createdStore.storeId;

		const createdCustomer: Customer | null = await dao.getCustomerDao().createCustomer(customerInput);

		if (!createdCustomer) {
			throw new Error("Cannot create Customer");
		}

		createdCustomerHierarchy.push(createdCustomer);

		const languageInput: LanguageInput = createLanguageInput();
		const createdLanguage: Language | null = await dao.getLanguageDao().createLanguage(languageInput);

		if (!createdLanguage) {
			throw new Error("Cannot create Language");
		}

		createdLanguageHierarchy.push(createdLanguage);

		const filmInput: FilmInput = createFilmInput();

		filmInput.originalLanguageId!.languageId = createdLanguage.languageId;
		filmInput.languageId.languageId = createdLanguage.languageId;

		const createdFilm: Film | null = await dao.getFilmDao().createFilm(filmInput);

		if (!createdFilm) {
			throw new Error("Cannot create Film");
		}

		createdFilmHierarchy.push(createdFilm);

		const inventoryInput: InventoryInput = createInventoryInput();

		inventoryInput.storeId.storeId = createdStore.storeId;
		inventoryInput.filmId.filmId = createdFilm.filmId;

		const createdInventory: Inventory | null = await dao.getInventoryDao().createInventory(inventoryInput);

		if (!createdInventory) {
			throw new Error("Cannot create Inventory");
		}

		createdInventoryHierarchy.push(createdInventory);

		const staffInput: StaffInput = createStaffInput();

		staffInput.addressId.addressId = createdAddress.addressId;
		staffInput.storeId.storeId = createdStore.storeId;

		const createdStaff: Staff | null = await dao.getStaffDao().createStaff(staffInput);

		if (!createdStaff) {
			throw new Error("Cannot create Staff");
		}

		createdStaffHierarchy.push(createdStaff);

		const rentalInput: RentalInput = createRentalInput();

		rentalInput.customerId.customerId = createdCustomer.customerId;
		rentalInput.inventoryId.inventoryId = createdInventory.inventoryId;
		rentalInput.staffId.staffId = createdStaff.staffId;

		const createdRental: Rental | null = await dao.getRentalDao().createRental(rentalInput);

		if (!createdRental) {
			throw new Error("Cannot create Rental");
		}

		createdRentalHierarchy.push(createdRental);

		const paymentInput: PaymentInput = createPaymentInput();

		paymentInput.customerId.customerId = createdCustomer.customerId;
		paymentInput.rentalId.rentalId = createdRental.rentalId;
		paymentInput.staffId.staffId = createdStaff.staffId;

		const payment = await paymentDao.createPayment(paymentInput);

		createdPayment.push(payment!);
	}

	const postCreateCount: number = await paymentDao.readPaymentCount();

	if (!(postCreateCount >= initialCount + 1)) {
		throw new Error("Number of Payment entities should be greater than " + (initialCount + 1));
	}

	const pagedPayment: Payment[] = await dao.getPaymentDao().readPaymentByPage(initialCount, 1, []);

	if (!(pagedPayment.length > 0)) {
		throw new Error("Number of Payment entities should be greater than 0");
	}

	const foundPaymentByPaymentId: Payment | null = await dao.getPaymentDao().readPaymentByPaymentId(createdPayment[0].paymentId);

	if (!foundPaymentByPaymentId) {
		throw new Error("Cannot find Payment");
	}

	if (!isEqual(foundPaymentByPaymentId, createdPayment[0])) {
		throw new Error("Cannot find Payment");
	}

	const foundPaymentPageFromByCustomerId: Payment[] = await dao.getPaymentDao().readPaymentByCustomerIdPageFrom({ customerId: createdPayment[0].customerId.customerId }, 1);
	const filteredPaymentPageFromByCustomerId: Payment[] = foundPaymentPageFromByCustomerId.filter(entity => {
		return isEqual(entity, createdPayment[0]);
	});

	if (!(filteredPaymentPageFromByCustomerId.length == 1)) {
		throw new Error("Cannot find Payment");
	}

	const foundPaymentPageFromByStaffId: Payment[] = await dao.getPaymentDao().readPaymentByStaffIdPageFrom({ staffId: createdPayment[0].staffId.staffId }, 1);
	const filteredPaymentPageFromByStaffId: Payment[] = foundPaymentPageFromByStaffId.filter(entity => {
		return isEqual(entity, createdPayment[0]);
	});

	if (!(filteredPaymentPageFromByStaffId.length == 1)) {
		throw new Error("Cannot find Payment");
	}

	const foundPaymentPageFromByRentalId: Payment[] = await dao.getPaymentDao().readPaymentByRentalIdPageFrom({ rentalId: createdPayment[0].rentalId.rentalId }, 1);
	const filteredPaymentPageFromByRentalId: Payment[] = foundPaymentPageFromByRentalId.filter(entity => {
		return isEqual(entity, createdPayment[0]);
	});

	if (!(filteredPaymentPageFromByRentalId.length == 1)) {
		throw new Error("Cannot find Payment");
	}

	const foundPaymentPageAfterByPaymentId: Payment[] = await dao.getPaymentDao().readPaymentByPaymentIdPageAfter(createdPayment[0].paymentId, 9);
	const filteredPaymentPageAfterByPaymentId: Payment[] = foundPaymentPageAfterByPaymentId.filter((entity, index) => {
		return isEqual(entity, createdPayment[index + 1]);
	});

	if (!(filteredPaymentPageAfterByPaymentId.length == 9)) {
		throw new Error("Cannot find Payment");
	}

	for (const [index, entity] of createdPayment.entries()) {
		const deleted: number = await dao.getPaymentDao().deletePaymentByPaymentId(entity.paymentId);

		if (!deleted) {
			throw new Error("Cannot delete Payment");
		}

		await dao.getCountryDao().deleteCountryByCountryId(createdCountryHierarchy[index].countryId);
		await dao.getCityDao().deleteCityByCityId(createdCityHierarchy[index].cityId);
		await dao.getAddressDao().deleteAddressByAddressId(createdAddressHierarchy[index].addressId);
		await dao.getStoreDao().deleteStoreByStoreId(createdStoreHierarchy[index].storeId);
		await dao.getCustomerDao().deleteCustomerByCustomerId(createdCustomerHierarchy[index].customerId);
		await dao.getLanguageDao().deleteLanguageByLanguageId(createdLanguageHierarchy[index].languageId);
		await dao.getFilmDao().deleteFilmByFilmId(createdFilmHierarchy[index].filmId);
		await dao.getInventoryDao().deleteInventoryByInventoryId(createdInventoryHierarchy[index].inventoryId);
		await dao.getStaffDao().deleteStaffByStaffId(createdStaffHierarchy[index].staffId);
		await dao.getRentalDao().deleteRentalByRentalId(createdRentalHierarchy[index].rentalId);
	}
}

async function testRental(dao: IDao) {
	const max: number = 10;
	const rentalDao: IRentalDao = dao.getRentalDao();
	const initialCount: number = await rentalDao.readRentalCount();
	const createdRental: Rental[] = [];
	let createdCountryHierarchy: Country[] = [];
	let createdCityHierarchy: City[] = [];
	let createdAddressHierarchy: Address[] = [];
	let createdStoreHierarchy: Store[] = [];
	let createdCustomerHierarchy: Customer[] = [];
	let createdLanguageHierarchy: Language[] = [];
	let createdFilmHierarchy: Film[] = [];
	let createdInventoryHierarchy: Inventory[] = [];
	let createdStaffHierarchy: Staff[] = [];

	for (const _ of Array(max)) {
		const countryInput: CountryInput = createCountryInput();
		const createdCountry: Country | null = await dao.getCountryDao().createCountry(countryInput);

		if (!createdCountry) {
			throw new Error("Cannot create Country");
		}

		createdCountryHierarchy.push(createdCountry);

		const cityInput: CityInput = createCityInput();

		cityInput.countryId.countryId = createdCountry.countryId;

		const createdCity: City | null = await dao.getCityDao().createCity(cityInput);

		if (!createdCity) {
			throw new Error("Cannot create City");
		}

		createdCityHierarchy.push(createdCity);

		const addressInput: AddressInput = createAddressInput();

		addressInput.cityId.cityId = createdCity.cityId;

		const createdAddress: Address | null = await dao.getAddressDao().createAddress(addressInput);

		if (!createdAddress) {
			throw new Error("Cannot create Address");
		}

		createdAddressHierarchy.push(createdAddress);

		const storeInput: StoreInput = createStoreInput();

		storeInput.addressId.addressId = createdAddress.addressId;

		const createdStore: Store | null = await dao.getStoreDao().createStore(storeInput);

		if (!createdStore) {
			throw new Error("Cannot create Store");
		}

		createdStoreHierarchy.push(createdStore);

		const customerInput: CustomerInput = createCustomerInput();

		customerInput.addressId.addressId = createdAddress.addressId;
		customerInput.storeId.storeId = createdStore.storeId;

		const createdCustomer: Customer | null = await dao.getCustomerDao().createCustomer(customerInput);

		if (!createdCustomer) {
			throw new Error("Cannot create Customer");
		}

		createdCustomerHierarchy.push(createdCustomer);

		const languageInput: LanguageInput = createLanguageInput();
		const createdLanguage: Language | null = await dao.getLanguageDao().createLanguage(languageInput);

		if (!createdLanguage) {
			throw new Error("Cannot create Language");
		}

		createdLanguageHierarchy.push(createdLanguage);

		const filmInput: FilmInput = createFilmInput();

		filmInput.originalLanguageId!.languageId = createdLanguage.languageId;
		filmInput.languageId.languageId = createdLanguage.languageId;

		const createdFilm: Film | null = await dao.getFilmDao().createFilm(filmInput);

		if (!createdFilm) {
			throw new Error("Cannot create Film");
		}

		createdFilmHierarchy.push(createdFilm);

		const inventoryInput: InventoryInput = createInventoryInput();

		inventoryInput.storeId.storeId = createdStore.storeId;
		inventoryInput.filmId.filmId = createdFilm.filmId;

		const createdInventory: Inventory | null = await dao.getInventoryDao().createInventory(inventoryInput);

		if (!createdInventory) {
			throw new Error("Cannot create Inventory");
		}

		createdInventoryHierarchy.push(createdInventory);

		const staffInput: StaffInput = createStaffInput();

		staffInput.addressId.addressId = createdAddress.addressId;
		staffInput.storeId.storeId = createdStore.storeId;

		const createdStaff: Staff | null = await dao.getStaffDao().createStaff(staffInput);

		if (!createdStaff) {
			throw new Error("Cannot create Staff");
		}

		createdStaffHierarchy.push(createdStaff);

		const rentalInput: RentalInput = createRentalInput();

		rentalInput.customerId.customerId = createdCustomer.customerId;
		rentalInput.inventoryId.inventoryId = createdInventory.inventoryId;
		rentalInput.staffId.staffId = createdStaff.staffId;

		const rental = await rentalDao.createRental(rentalInput);

		createdRental.push(rental!);
	}

	const postCreateCount: number = await rentalDao.readRentalCount();

	if (!(postCreateCount >= initialCount + 1)) {
		throw new Error("Number of Rental entities should be greater than " + (initialCount + 1));
	}

	const pagedRental: Rental[] = await dao.getRentalDao().readRentalByPage(initialCount, 1, []);

	if (!(pagedRental.length > 0)) {
		throw new Error("Number of Rental entities should be greater than 0");
	}

	const foundRentalByRentalId: Rental | null = await dao.getRentalDao().readRentalByRentalId(createdRental[0].rentalId);

	if (!foundRentalByRentalId) {
		throw new Error("Cannot find Rental");
	}

	if (!isEqual(foundRentalByRentalId, createdRental[0])) {
		throw new Error("Cannot find Rental");
	}

	const foundRentalPageFromByInventoryId: Rental[] = await dao.getRentalDao().readRentalByInventoryIdPageFrom({ inventoryId: createdRental[0].inventoryId.inventoryId }, 1);
	const filteredRentalPageFromByInventoryId: Rental[] = foundRentalPageFromByInventoryId.filter(entity => {
		return isEqual(entity, createdRental[0]);
	});

	if (!(filteredRentalPageFromByInventoryId.length == 1)) {
		throw new Error("Cannot find Rental");
	}

	const foundRentalPageFromByCustomerId: Rental[] = await dao.getRentalDao().readRentalByCustomerIdPageFrom({ customerId: createdRental[0].customerId.customerId }, 1);
	const filteredRentalPageFromByCustomerId: Rental[] = foundRentalPageFromByCustomerId.filter(entity => {
		return isEqual(entity, createdRental[0]);
	});

	if (!(filteredRentalPageFromByCustomerId.length == 1)) {
		throw new Error("Cannot find Rental");
	}

	const foundRentalPageFromByStaffId: Rental[] = await dao.getRentalDao().readRentalByStaffIdPageFrom({ staffId: createdRental[0].staffId.staffId }, 1);
	const filteredRentalPageFromByStaffId: Rental[] = foundRentalPageFromByStaffId.filter(entity => {
		return isEqual(entity, createdRental[0]);
	});

	if (!(filteredRentalPageFromByStaffId.length == 1)) {
		throw new Error("Cannot find Rental");
	}

	const foundRentalPageAfterByRentalId: Rental[] = await dao.getRentalDao().readRentalByRentalIdPageAfter(createdRental[0].rentalId, 9);
	const filteredRentalPageAfterByRentalId: Rental[] = foundRentalPageAfterByRentalId.filter((entity, index) => {
		return isEqual(entity, createdRental[index + 1]);
	});

	if (!(filteredRentalPageAfterByRentalId.length == 9)) {
		throw new Error("Cannot find Rental");
	}

	for (const [index, entity] of createdRental.entries()) {
		const deleted: number = await dao.getRentalDao().deleteRentalByRentalId(entity.rentalId);

		if (!deleted) {
			throw new Error("Cannot delete Rental");
		}

		await dao.getCountryDao().deleteCountryByCountryId(createdCountryHierarchy[index].countryId);
		await dao.getCityDao().deleteCityByCityId(createdCityHierarchy[index].cityId);
		await dao.getAddressDao().deleteAddressByAddressId(createdAddressHierarchy[index].addressId);
		await dao.getStoreDao().deleteStoreByStoreId(createdStoreHierarchy[index].storeId);
		await dao.getCustomerDao().deleteCustomerByCustomerId(createdCustomerHierarchy[index].customerId);
		await dao.getLanguageDao().deleteLanguageByLanguageId(createdLanguageHierarchy[index].languageId);
		await dao.getFilmDao().deleteFilmByFilmId(createdFilmHierarchy[index].filmId);
		await dao.getInventoryDao().deleteInventoryByInventoryId(createdInventoryHierarchy[index].inventoryId);
		await dao.getStaffDao().deleteStaffByStaffId(createdStaffHierarchy[index].staffId);
	}
}

async function testStaff(dao: IDao) {
	const max: number = 10;
	const staffDao: IStaffDao = dao.getStaffDao();
	const initialCount: number = await staffDao.readStaffCount();
	const createdStaff: Staff[] = [];
	let createdCountryHierarchy: Country[] = [];
	let createdCityHierarchy: City[] = [];
	let createdAddressHierarchy: Address[] = [];
	let createdStoreHierarchy: Store[] = [];

	for (const _ of Array(max)) {
		const countryInput: CountryInput = createCountryInput();
		const createdCountry: Country | null = await dao.getCountryDao().createCountry(countryInput);

		if (!createdCountry) {
			throw new Error("Cannot create Country");
		}

		createdCountryHierarchy.push(createdCountry);

		const cityInput: CityInput = createCityInput();

		cityInput.countryId.countryId = createdCountry.countryId;

		const createdCity: City | null = await dao.getCityDao().createCity(cityInput);

		if (!createdCity) {
			throw new Error("Cannot create City");
		}

		createdCityHierarchy.push(createdCity);

		const addressInput: AddressInput = createAddressInput();

		addressInput.cityId.cityId = createdCity.cityId;

		const createdAddress: Address | null = await dao.getAddressDao().createAddress(addressInput);

		if (!createdAddress) {
			throw new Error("Cannot create Address");
		}

		createdAddressHierarchy.push(createdAddress);

		const storeInput: StoreInput = createStoreInput();

		storeInput.addressId.addressId = createdAddress.addressId;

		const createdStore: Store | null = await dao.getStoreDao().createStore(storeInput);

		if (!createdStore) {
			throw new Error("Cannot create Store");
		}

		createdStoreHierarchy.push(createdStore);

		const staffInput: StaffInput = createStaffInput();

		staffInput.addressId.addressId = createdAddress.addressId;
		staffInput.storeId.storeId = createdStore.storeId;

		const staff = await staffDao.createStaff(staffInput);

		createdStaff.push(staff!);
	}

	const postCreateCount: number = await staffDao.readStaffCount();

	if (!(postCreateCount >= initialCount + 1)) {
		throw new Error("Number of Staff entities should be greater than " + (initialCount + 1));
	}

	const pagedStaff: Staff[] = await dao.getStaffDao().readStaffByPage(initialCount, 1, []);

	if (!(pagedStaff.length > 0)) {
		throw new Error("Number of Staff entities should be greater than 0");
	}

	const foundStaffByStaffId: Staff | null = await dao.getStaffDao().readStaffByStaffId(createdStaff[0].staffId);

	if (!foundStaffByStaffId) {
		throw new Error("Cannot find Staff");
	}

	if (!isEqual(foundStaffByStaffId, createdStaff[0])) {
		throw new Error("Cannot find Staff");
	}

	const foundStaffPageFromByAddressId: Staff[] = await dao.getStaffDao().readStaffByAddressIdPageFrom({ addressId: createdStaff[0].addressId.addressId }, 1);
	const filteredStaffPageFromByAddressId: Staff[] = foundStaffPageFromByAddressId.filter(entity => {
		return isEqual(entity, createdStaff[0]);
	});

	if (!(filteredStaffPageFromByAddressId.length == 1)) {
		throw new Error("Cannot find Staff");
	}

	const foundStaffPageFromByStoreId: Staff[] = await dao.getStaffDao().readStaffByStoreIdPageFrom({ storeId: createdStaff[0].storeId.storeId }, 1);
	const filteredStaffPageFromByStoreId: Staff[] = foundStaffPageFromByStoreId.filter(entity => {
		return isEqual(entity, createdStaff[0]);
	});

	if (!(filteredStaffPageFromByStoreId.length == 1)) {
		throw new Error("Cannot find Staff");
	}

	const foundStaffPageAfterByStaffId: Staff[] = await dao.getStaffDao().readStaffByStaffIdPageAfter(createdStaff[0].staffId, 9);
	const filteredStaffPageAfterByStaffId: Staff[] = foundStaffPageAfterByStaffId.filter((entity, index) => {
		return isEqual(entity, createdStaff[index + 1]);
	});

	if (!(filteredStaffPageAfterByStaffId.length == 9)) {
		throw new Error("Cannot find Staff");
	}

	for (const [index, entity] of createdStaff.entries()) {
		const deleted: number = await dao.getStaffDao().deleteStaffByStaffId(entity.staffId);

		if (!deleted) {
			throw new Error("Cannot delete Staff");
		}

		await dao.getCountryDao().deleteCountryByCountryId(createdCountryHierarchy[index].countryId);
		await dao.getCityDao().deleteCityByCityId(createdCityHierarchy[index].cityId);
		await dao.getAddressDao().deleteAddressByAddressId(createdAddressHierarchy[index].addressId);
		await dao.getStoreDao().deleteStoreByStoreId(createdStoreHierarchy[index].storeId);
	}
}

async function testStore(dao: IDao) {
	const max: number = 10;
	const storeDao: IStoreDao = dao.getStoreDao();
	const initialCount: number = await storeDao.readStoreCount();
	const createdStore: Store[] = [];
	let createdCountryHierarchy: Country[] = [];
	let createdCityHierarchy: City[] = [];
	let createdAddressHierarchy: Address[] = [];

	for (const _ of Array(max)) {
		const countryInput: CountryInput = createCountryInput();
		const createdCountry: Country | null = await dao.getCountryDao().createCountry(countryInput);

		if (!createdCountry) {
			throw new Error("Cannot create Country");
		}

		createdCountryHierarchy.push(createdCountry);

		const cityInput: CityInput = createCityInput();

		cityInput.countryId.countryId = createdCountry.countryId;

		const createdCity: City | null = await dao.getCityDao().createCity(cityInput);

		if (!createdCity) {
			throw new Error("Cannot create City");
		}

		createdCityHierarchy.push(createdCity);

		const addressInput: AddressInput = createAddressInput();

		addressInput.cityId.cityId = createdCity.cityId;

		const createdAddress: Address | null = await dao.getAddressDao().createAddress(addressInput);

		if (!createdAddress) {
			throw new Error("Cannot create Address");
		}

		createdAddressHierarchy.push(createdAddress);

		const storeInput: StoreInput = createStoreInput();

		storeInput.addressId.addressId = createdAddress.addressId;

		const store = await storeDao.createStore(storeInput);

		createdStore.push(store!);
	}

	const postCreateCount: number = await storeDao.readStoreCount();

	if (!(postCreateCount >= initialCount + 1)) {
		throw new Error("Number of Store entities should be greater than " + (initialCount + 1));
	}

	const pagedStore: Store[] = await dao.getStoreDao().readStoreByPage(initialCount, 1, []);

	if (!(pagedStore.length > 0)) {
		throw new Error("Number of Store entities should be greater than 0");
	}

	const foundStoreByStoreId: Store | null = await dao.getStoreDao().readStoreByStoreId(createdStore[0].storeId);

	if (!foundStoreByStoreId) {
		throw new Error("Cannot find Store");
	}

	if (!isEqual(foundStoreByStoreId, createdStore[0])) {
		throw new Error("Cannot find Store");
	}

	const foundStorePageFromByAddressId: Store[] = await dao.getStoreDao().readStoreByAddressIdPageFrom({ addressId: createdStore[0].addressId.addressId }, 1);
	const filteredStorePageFromByAddressId: Store[] = foundStorePageFromByAddressId.filter(entity => {
		return isEqual(entity, createdStore[0]);
	});

	if (!(filteredStorePageFromByAddressId.length == 1)) {
		throw new Error("Cannot find Store");
	}

	const foundStorePageAfterByStoreId: Store[] = await dao.getStoreDao().readStoreByStoreIdPageAfter(createdStore[0].storeId, 9);
	const filteredStorePageAfterByStoreId: Store[] = foundStorePageAfterByStoreId.filter((entity, index) => {
		return isEqual(entity, createdStore[index + 1]);
	});

	if (!(filteredStorePageAfterByStoreId.length == 9)) {
		throw new Error("Cannot find Store");
	}

	for (const [index, entity] of createdStore.entries()) {
		const deleted: number = await dao.getStoreDao().deleteStoreByStoreId(entity.storeId);

		if (!deleted) {
			throw new Error("Cannot delete Store");
		}

		await dao.getCountryDao().deleteCountryByCountryId(createdCountryHierarchy[index].countryId);
		await dao.getCityDao().deleteCityByCityId(createdCityHierarchy[index].cityId);
		await dao.getAddressDao().deleteAddressByAddressId(createdAddressHierarchy[index].addressId);
	}
}

type DAOFunction = (dao: IDao) => Promise<void>;

const daoFunctions: DAOFunction[] = [
	testActor,
	testAddress,
	testCategory,
	testCity,
	testCountry,
	testCustomer,
	testFilm,
	testFilmActor,
	testFilmCategory,
	testInventory,
	testLanguage,
	testPayment,
	testRental,
	testStaff,
	testStore
];
try {
	for (const daoFunction of daoFunctions) {
		console.log(`Calling ${daoFunction.name}`);
		await daoFunction(dao);
	}

	console.log("\nNo DAO Errors");
}
catch (e: any) {
	console.log("DAO Error:" + e.message);
}
async function testActorByActorId(url: string) {
	const initialCount: number = await readActorCount(url, []);
	const actorInput: ActorInput = createActorInput();
	const createdActor: Actor | undefined = await createActor(url, actorInput, []);

	if (!createdActor) {
		throw new Error("Cannot create Actor");
	}

	const postCreateCount: number = await readActorCount(url, []);

	if (!(postCreateCount >= initialCount + 1)) {
		throw new Error("Number of Actor entities should be greater than " + (initialCount + 1));
	}

	const pagedActor: Actor[] = await readActorByPage(url, initialCount, 1, [], []);

	if (!(pagedActor.length > 0)) {
		throw new Error("Number of Actor entities should be greater than 0");
	}

	const foundActorByActorId: Actor | undefined = await readActorByActorId(url, createdActor.actorId, []);

	if (!foundActorByActorId) {
		throw new Error("Cannot find Actor");
	}

	if (!isEqual(foundActorByActorId, createdActor)) {
		throw new Error("Cannot find Actor");
	}

	const changeActor: ActorInput = copyActorInput(createdActor);

	changeActor.firstName = randomFixedString(45);
	changeActor.lastName = randomFixedString(45);

	const updatedActor: Actor | undefined = await updateActor(url, changeActor, []);

	if (!updatedActor) {
		throw new Error("Cannot update Actor");
	}

	const deleted: boolean = await deleteActorByActorId(url, createdActor.actorId, []);

	if (!deleted) {
		throw new Error("Cannot delete Actor");
	}
}

async function testActorByLastName(url: string) {
	const initialCount: number = await readActorCount(url, []);
	const actorInput: ActorInput = createActorInput();
	const createdActor: Actor | undefined = await createActor(url, actorInput, []);

	if (!createdActor) {
		throw new Error("Cannot create Actor");
	}

	const postCreateCount: number = await readActorCount(url, []);

	if (!(postCreateCount >= initialCount + 1)) {
		throw new Error("Number of Actor entities should be greater than " + (initialCount + 1));
	}

	const pagedActor: Actor[] = await readActorByPage(url, initialCount, 1, [], []);

	if (!(pagedActor.length > 0)) {
		throw new Error("Number of Actor entities should be greater than 0");
	}

	const foundActorPageFromByLastName: Actor[] = await readActorByLastNamePageFrom(url, createdActor.lastName, 1, []);
	const filteredActorPageFromByLastName: Actor[] = foundActorPageFromByLastName.filter(entity => {
		return isEqual(entity, createdActor);
	});

	if (!(filteredActorPageFromByLastName.length == 1)) {
		throw new Error("Cannot find Actor");
	}

	const changeActor: ActorInput = copyActorInput(createdActor);

	changeActor.firstName = randomFixedString(45);

	const updatedActor: Actor | undefined = await updateActor(url, changeActor, []);

	if (!updatedActor) {
		throw new Error("Cannot update Actor");
	}

	const deleted: boolean = await deleteActorByLastName(url, createdActor.lastName, []);

	if (!deleted) {
		throw new Error("Cannot delete Actor");
	}
}

async function testAddressByAddressId(url: string) {
	const initialCount: number = await readAddressCount(url, []);
	const countryInput: CountryInput = createCountryInput();
	const createdCountry: Country | undefined = await createCountry(url, countryInput, []);

	if (!createdCountry) {
		throw new Error("Cannot create Country");
	}

	const cityInput: CityInput = createCityInput();

	cityInput.countryId.countryId = createdCountry.countryId;

	const createdCity: City | undefined = await createCity(url, cityInput, []);

	if (!createdCity) {
		throw new Error("Cannot create City");
	}

	const addressInput: AddressInput = createAddressInput();

	addressInput.cityId.cityId = createdCity.cityId;

	const createdAddress: Address | undefined = await createAddress(url, addressInput, []);

	if (!createdAddress) {
		throw new Error("Cannot create Address");
	}

	const postCreateCount: number = await readAddressCount(url, []);

	if (!(postCreateCount >= initialCount + 1)) {
		throw new Error("Number of Address entities should be greater than " + (initialCount + 1));
	}

	const pagedAddress: Address[] = await readAddressByPage(url, initialCount, 1, [], []);

	if (!(pagedAddress.length > 0)) {
		throw new Error("Number of Address entities should be greater than 0");
	}

	const foundAddressByAddressId: Address | undefined = await readAddressByAddressId(url, createdAddress.addressId, []);

	if (!foundAddressByAddressId) {
		throw new Error("Cannot find Address");
	}

	if (!isEqual(foundAddressByAddressId, createdAddress)) {
		throw new Error("Cannot find Address");
	}

	const changeAddress: AddressInput = copyAddressInput(createdAddress);

	changeAddress.address = randomFixedString(50);
	changeAddress.address2 = randomFixedString(50);
	changeAddress.district = randomFixedString(20);
	changeAddress.postalCode = randomFixedString(10);
	changeAddress.phone = randomFixedString(20);

	const updatedAddress: Address | undefined = await updateAddress(url, changeAddress, []);

	if (!updatedAddress) {
		throw new Error("Cannot update Address");
	}

	const deleted: boolean = await deleteAddressByAddressId(url, createdAddress.addressId, []);

	if (!deleted) {
		throw new Error("Cannot delete Address");
	}

	await deleteCityByCityId(url, createdCity.cityId, []);
	await deleteCountryByCountryId(url, createdCountry.countryId, []);
}

async function testAddressByCityId(url: string) {
	const initialCount: number = await readAddressCount(url, []);
	const countryInput: CountryInput = createCountryInput();
	const createdCountry: Country | undefined = await createCountry(url, countryInput, []);

	if (!createdCountry) {
		throw new Error("Cannot create Country");
	}

	const cityInput: CityInput = createCityInput();

	cityInput.countryId.countryId = createdCountry.countryId;

	const createdCity: City | undefined = await createCity(url, cityInput, []);

	if (!createdCity) {
		throw new Error("Cannot create City");
	}

	const addressInput: AddressInput = createAddressInput();

	addressInput.cityId.cityId = createdCity.cityId;

	const createdAddress: Address | undefined = await createAddress(url, addressInput, []);

	if (!createdAddress) {
		throw new Error("Cannot create Address");
	}

	const postCreateCount: number = await readAddressCount(url, []);

	if (!(postCreateCount >= initialCount + 1)) {
		throw new Error("Number of Address entities should be greater than " + (initialCount + 1));
	}

	const pagedAddress: Address[] = await readAddressByPage(url, initialCount, 1, [], []);

	if (!(pagedAddress.length > 0)) {
		throw new Error("Number of Address entities should be greater than 0");
	}

	const foundAddressPageFromByCityId: Address[] = await readAddressByCityIdPageFrom(url, { cityId: createdAddress.cityId.cityId }, 1, []);
	const filteredAddressPageFromByCityId: Address[] = foundAddressPageFromByCityId.filter(entity => {
		return isEqual(entity, createdAddress);
	});

	if (!(filteredAddressPageFromByCityId.length == 1)) {
		throw new Error("Cannot find Address");
	}

	const changeAddress: AddressInput = copyAddressInput(createdAddress);

	changeAddress.address = randomFixedString(50);
	changeAddress.address2 = randomFixedString(50);
	changeAddress.district = randomFixedString(20);
	changeAddress.postalCode = randomFixedString(10);
	changeAddress.phone = randomFixedString(20);

	const updatedAddress: Address | undefined = await updateAddress(url, changeAddress, []);

	if (!updatedAddress) {
		throw new Error("Cannot update Address");
	}

	const deleted: boolean = await deleteAddressByCityId(url, { cityId: createdAddress.cityId.cityId }, []);

	if (!deleted) {
		throw new Error("Cannot delete Address");
	}

	await deleteCityByCityId(url, createdCity.cityId, []);
	await deleteCountryByCountryId(url, createdCountry.countryId, []);
}

async function testCategoryByCategoryId(url: string) {
	const initialCount: number = await readCategoryCount(url, []);
	const categoryInput: CategoryInput = createCategoryInput();
	const createdCategory: Category | undefined = await createCategory(url, categoryInput, []);

	if (!createdCategory) {
		throw new Error("Cannot create Category");
	}

	const postCreateCount: number = await readCategoryCount(url, []);

	if (!(postCreateCount >= initialCount + 1)) {
		throw new Error("Number of Category entities should be greater than " + (initialCount + 1));
	}

	const pagedCategory: Category[] = await readCategoryByPage(url, initialCount, 1, [], []);

	if (!(pagedCategory.length > 0)) {
		throw new Error("Number of Category entities should be greater than 0");
	}

	const foundCategoryByCategoryId: Category | undefined = await readCategoryByCategoryId(url, createdCategory.categoryId, []);

	if (!foundCategoryByCategoryId) {
		throw new Error("Cannot find Category");
	}

	if (!isEqual(foundCategoryByCategoryId, createdCategory)) {
		throw new Error("Cannot find Category");
	}

	const changeCategory: CategoryInput = copyCategoryInput(createdCategory);

	changeCategory.name = randomFixedString(25);

	const updatedCategory: Category | undefined = await updateCategory(url, changeCategory, []);

	if (!updatedCategory) {
		throw new Error("Cannot update Category");
	}

	const deleted: boolean = await deleteCategoryByCategoryId(url, createdCategory.categoryId, []);

	if (!deleted) {
		throw new Error("Cannot delete Category");
	}
}

async function testCityByCityId(url: string) {
	const initialCount: number = await readCityCount(url, []);
	const countryInput: CountryInput = createCountryInput();
	const createdCountry: Country | undefined = await createCountry(url, countryInput, []);

	if (!createdCountry) {
		throw new Error("Cannot create Country");
	}

	const cityInput: CityInput = createCityInput();

	cityInput.countryId.countryId = createdCountry.countryId;

	const createdCity: City | undefined = await createCity(url, cityInput, []);

	if (!createdCity) {
		throw new Error("Cannot create City");
	}

	const postCreateCount: number = await readCityCount(url, []);

	if (!(postCreateCount >= initialCount + 1)) {
		throw new Error("Number of City entities should be greater than " + (initialCount + 1));
	}

	const pagedCity: City[] = await readCityByPage(url, initialCount, 1, [], []);

	if (!(pagedCity.length > 0)) {
		throw new Error("Number of City entities should be greater than 0");
	}

	const foundCityByCityId: City | undefined = await readCityByCityId(url, createdCity.cityId, []);

	if (!foundCityByCityId) {
		throw new Error("Cannot find City");
	}

	if (!isEqual(foundCityByCityId, createdCity)) {
		throw new Error("Cannot find City");
	}

	const changeCity: CityInput = copyCityInput(createdCity);

	changeCity.city = randomFixedString(50);

	const updatedCity: City | undefined = await updateCity(url, changeCity, []);

	if (!updatedCity) {
		throw new Error("Cannot update City");
	}

	const deleted: boolean = await deleteCityByCityId(url, createdCity.cityId, []);

	if (!deleted) {
		throw new Error("Cannot delete City");
	}

	await deleteCountryByCountryId(url, createdCountry.countryId, []);
}

async function testCityByCountryId(url: string) {
	const initialCount: number = await readCityCount(url, []);
	const countryInput: CountryInput = createCountryInput();
	const createdCountry: Country | undefined = await createCountry(url, countryInput, []);

	if (!createdCountry) {
		throw new Error("Cannot create Country");
	}

	const cityInput: CityInput = createCityInput();

	cityInput.countryId.countryId = createdCountry.countryId;

	const createdCity: City | undefined = await createCity(url, cityInput, []);

	if (!createdCity) {
		throw new Error("Cannot create City");
	}

	const postCreateCount: number = await readCityCount(url, []);

	if (!(postCreateCount >= initialCount + 1)) {
		throw new Error("Number of City entities should be greater than " + (initialCount + 1));
	}

	const pagedCity: City[] = await readCityByPage(url, initialCount, 1, [], []);

	if (!(pagedCity.length > 0)) {
		throw new Error("Number of City entities should be greater than 0");
	}

	const foundCityPageFromByCountryId: City[] = await readCityByCountryIdPageFrom(url, { countryId: createdCity.countryId.countryId }, 1, []);
	const filteredCityPageFromByCountryId: City[] = foundCityPageFromByCountryId.filter(entity => {
		return isEqual(entity, createdCity);
	});

	if (!(filteredCityPageFromByCountryId.length == 1)) {
		throw new Error("Cannot find City");
	}

	const changeCity: CityInput = copyCityInput(createdCity);

	changeCity.city = randomFixedString(50);

	const updatedCity: City | undefined = await updateCity(url, changeCity, []);

	if (!updatedCity) {
		throw new Error("Cannot update City");
	}

	const deleted: boolean = await deleteCityByCountryId(url, { countryId: createdCity.countryId.countryId }, []);

	if (!deleted) {
		throw new Error("Cannot delete City");
	}

	await deleteCountryByCountryId(url, createdCountry.countryId, []);
}

async function testCountryByCountryId(url: string) {
	const initialCount: number = await readCountryCount(url, []);
	const countryInput: CountryInput = createCountryInput();
	const createdCountry: Country | undefined = await createCountry(url, countryInput, []);

	if (!createdCountry) {
		throw new Error("Cannot create Country");
	}

	const postCreateCount: number = await readCountryCount(url, []);

	if (!(postCreateCount >= initialCount + 1)) {
		throw new Error("Number of Country entities should be greater than " + (initialCount + 1));
	}

	const pagedCountry: Country[] = await readCountryByPage(url, initialCount, 1, [], []);

	if (!(pagedCountry.length > 0)) {
		throw new Error("Number of Country entities should be greater than 0");
	}

	const foundCountryByCountryId: Country | undefined = await readCountryByCountryId(url, createdCountry.countryId, []);

	if (!foundCountryByCountryId) {
		throw new Error("Cannot find Country");
	}

	if (!isEqual(foundCountryByCountryId, createdCountry)) {
		throw new Error("Cannot find Country");
	}

	const changeCountry: CountryInput = copyCountryInput(createdCountry);

	changeCountry.country = randomFixedString(50);

	const updatedCountry: Country | undefined = await updateCountry(url, changeCountry, []);

	if (!updatedCountry) {
		throw new Error("Cannot update Country");
	}

	const deleted: boolean = await deleteCountryByCountryId(url, createdCountry.countryId, []);

	if (!deleted) {
		throw new Error("Cannot delete Country");
	}
}

async function testCustomerByCustomerId(url: string) {
	const initialCount: number = await readCustomerCount(url, []);
	const countryInput: CountryInput = createCountryInput();
	const createdCountry: Country | undefined = await createCountry(url, countryInput, []);

	if (!createdCountry) {
		throw new Error("Cannot create Country");
	}

	const cityInput: CityInput = createCityInput();

	cityInput.countryId.countryId = createdCountry.countryId;

	const createdCity: City | undefined = await createCity(url, cityInput, []);

	if (!createdCity) {
		throw new Error("Cannot create City");
	}

	const addressInput: AddressInput = createAddressInput();

	addressInput.cityId.cityId = createdCity.cityId;

	const createdAddress: Address | undefined = await createAddress(url, addressInput, []);

	if (!createdAddress) {
		throw new Error("Cannot create Address");
	}

	const storeInput: StoreInput = createStoreInput();

	storeInput.addressId.addressId = createdAddress.addressId;

	const createdStore: Store | undefined = await createStore(url, storeInput, []);

	if (!createdStore) {
		throw new Error("Cannot create Store");
	}

	const customerInput: CustomerInput = createCustomerInput();

	customerInput.addressId.addressId = createdAddress.addressId;
	customerInput.storeId.storeId = createdStore.storeId;

	const createdCustomer: Customer | undefined = await createCustomer(url, customerInput, []);

	if (!createdCustomer) {
		throw new Error("Cannot create Customer");
	}

	const postCreateCount: number = await readCustomerCount(url, []);

	if (!(postCreateCount >= initialCount + 1)) {
		throw new Error("Number of Customer entities should be greater than " + (initialCount + 1));
	}

	const pagedCustomer: Customer[] = await readCustomerByPage(url, initialCount, 1, [], []);

	if (!(pagedCustomer.length > 0)) {
		throw new Error("Number of Customer entities should be greater than 0");
	}

	const foundCustomerByCustomerId: Customer | undefined = await readCustomerByCustomerId(url, createdCustomer.customerId, []);

	if (!foundCustomerByCustomerId) {
		throw new Error("Cannot find Customer");
	}

	if (!isEqual(foundCustomerByCustomerId, createdCustomer)) {
		throw new Error("Cannot find Customer");
	}

	const changeCustomer: CustomerInput = copyCustomerInput(createdCustomer);

	changeCustomer.firstName = randomFixedString(45);
	changeCustomer.lastName = randomFixedString(45);
	changeCustomer.email = randomFixedString(50);
	changeCustomer.activebool = randomBoolean();
	changeCustomer.active = randomInteger();

	const updatedCustomer: Customer | undefined = await updateCustomer(url, changeCustomer, []);

	if (!updatedCustomer) {
		throw new Error("Cannot update Customer");
	}

	const deleted: boolean = await deleteCustomerByCustomerId(url, createdCustomer.customerId, []);

	if (!deleted) {
		throw new Error("Cannot delete Customer");
	}

	await deleteStoreByStoreId(url, createdStore.storeId, []);
	await deleteAddressByAddressId(url, createdAddress.addressId, []);
	await deleteCityByCityId(url, createdCity.cityId, []);
	await deleteCountryByCountryId(url, createdCountry.countryId, []);
}

async function testCustomerByAddressId(url: string) {
	const initialCount: number = await readCustomerCount(url, []);
	const countryInput: CountryInput = createCountryInput();
	const createdCountry: Country | undefined = await createCountry(url, countryInput, []);

	if (!createdCountry) {
		throw new Error("Cannot create Country");
	}

	const cityInput: CityInput = createCityInput();

	cityInput.countryId.countryId = createdCountry.countryId;

	const createdCity: City | undefined = await createCity(url, cityInput, []);

	if (!createdCity) {
		throw new Error("Cannot create City");
	}

	const addressInput: AddressInput = createAddressInput();

	addressInput.cityId.cityId = createdCity.cityId;

	const createdAddress: Address | undefined = await createAddress(url, addressInput, []);

	if (!createdAddress) {
		throw new Error("Cannot create Address");
	}

	const storeInput: StoreInput = createStoreInput();

	storeInput.addressId.addressId = createdAddress.addressId;

	const createdStore: Store | undefined = await createStore(url, storeInput, []);

	if (!createdStore) {
		throw new Error("Cannot create Store");
	}

	const customerInput: CustomerInput = createCustomerInput();

	customerInput.addressId.addressId = createdAddress.addressId;
	customerInput.storeId.storeId = createdStore.storeId;

	const createdCustomer: Customer | undefined = await createCustomer(url, customerInput, []);

	if (!createdCustomer) {
		throw new Error("Cannot create Customer");
	}

	const postCreateCount: number = await readCustomerCount(url, []);

	if (!(postCreateCount >= initialCount + 1)) {
		throw new Error("Number of Customer entities should be greater than " + (initialCount + 1));
	}

	const pagedCustomer: Customer[] = await readCustomerByPage(url, initialCount, 1, [], []);

	if (!(pagedCustomer.length > 0)) {
		throw new Error("Number of Customer entities should be greater than 0");
	}

	const foundCustomerPageFromByAddressId: Customer[] = await readCustomerByAddressIdPageFrom(url, { addressId: createdCustomer.addressId.addressId }, 1, []);
	const filteredCustomerPageFromByAddressId: Customer[] = foundCustomerPageFromByAddressId.filter(entity => {
		return isEqual(entity, createdCustomer);
	});

	if (!(filteredCustomerPageFromByAddressId.length == 1)) {
		throw new Error("Cannot find Customer");
	}

	const changeCustomer: CustomerInput = copyCustomerInput(createdCustomer);

	changeCustomer.firstName = randomFixedString(45);
	changeCustomer.lastName = randomFixedString(45);
	changeCustomer.email = randomFixedString(50);
	changeCustomer.activebool = randomBoolean();
	changeCustomer.active = randomInteger();

	const updatedCustomer: Customer | undefined = await updateCustomer(url, changeCustomer, []);

	if (!updatedCustomer) {
		throw new Error("Cannot update Customer");
	}

	const deleted: boolean = await deleteCustomerByAddressId(url, { addressId: createdCustomer.addressId.addressId }, []);

	if (!deleted) {
		throw new Error("Cannot delete Customer");
	}

	await deleteStoreByStoreId(url, createdStore.storeId, []);
	await deleteAddressByAddressId(url, createdAddress.addressId, []);
	await deleteCityByCityId(url, createdCity.cityId, []);
	await deleteCountryByCountryId(url, createdCountry.countryId, []);
}

async function testCustomerByStoreId(url: string) {
	const initialCount: number = await readCustomerCount(url, []);
	const countryInput: CountryInput = createCountryInput();
	const createdCountry: Country | undefined = await createCountry(url, countryInput, []);

	if (!createdCountry) {
		throw new Error("Cannot create Country");
	}

	const cityInput: CityInput = createCityInput();

	cityInput.countryId.countryId = createdCountry.countryId;

	const createdCity: City | undefined = await createCity(url, cityInput, []);

	if (!createdCity) {
		throw new Error("Cannot create City");
	}

	const addressInput: AddressInput = createAddressInput();

	addressInput.cityId.cityId = createdCity.cityId;

	const createdAddress: Address | undefined = await createAddress(url, addressInput, []);

	if (!createdAddress) {
		throw new Error("Cannot create Address");
	}

	const storeInput: StoreInput = createStoreInput();

	storeInput.addressId.addressId = createdAddress.addressId;

	const createdStore: Store | undefined = await createStore(url, storeInput, []);

	if (!createdStore) {
		throw new Error("Cannot create Store");
	}

	const customerInput: CustomerInput = createCustomerInput();

	customerInput.addressId.addressId = createdAddress.addressId;
	customerInput.storeId.storeId = createdStore.storeId;

	const createdCustomer: Customer | undefined = await createCustomer(url, customerInput, []);

	if (!createdCustomer) {
		throw new Error("Cannot create Customer");
	}

	const postCreateCount: number = await readCustomerCount(url, []);

	if (!(postCreateCount >= initialCount + 1)) {
		throw new Error("Number of Customer entities should be greater than " + (initialCount + 1));
	}

	const pagedCustomer: Customer[] = await readCustomerByPage(url, initialCount, 1, [], []);

	if (!(pagedCustomer.length > 0)) {
		throw new Error("Number of Customer entities should be greater than 0");
	}

	const foundCustomerPageFromByStoreId: Customer[] = await readCustomerByStoreIdPageFrom(url, { storeId: createdCustomer.storeId.storeId }, 1, []);
	const filteredCustomerPageFromByStoreId: Customer[] = foundCustomerPageFromByStoreId.filter(entity => {
		return isEqual(entity, createdCustomer);
	});

	if (!(filteredCustomerPageFromByStoreId.length == 1)) {
		throw new Error("Cannot find Customer");
	}

	const changeCustomer: CustomerInput = copyCustomerInput(createdCustomer);

	changeCustomer.firstName = randomFixedString(45);
	changeCustomer.lastName = randomFixedString(45);
	changeCustomer.email = randomFixedString(50);
	changeCustomer.activebool = randomBoolean();
	changeCustomer.active = randomInteger();

	const updatedCustomer: Customer | undefined = await updateCustomer(url, changeCustomer, []);

	if (!updatedCustomer) {
		throw new Error("Cannot update Customer");
	}

	const deleted: boolean = await deleteCustomerByStoreId(url, { storeId: createdCustomer.storeId.storeId }, []);

	if (!deleted) {
		throw new Error("Cannot delete Customer");
	}

	await deleteStoreByStoreId(url, createdStore.storeId, []);
	await deleteAddressByAddressId(url, createdAddress.addressId, []);
	await deleteCityByCityId(url, createdCity.cityId, []);
	await deleteCountryByCountryId(url, createdCountry.countryId, []);
}

async function testCustomerByLastName(url: string) {
	const initialCount: number = await readCustomerCount(url, []);
	const countryInput: CountryInput = createCountryInput();
	const createdCountry: Country | undefined = await createCountry(url, countryInput, []);

	if (!createdCountry) {
		throw new Error("Cannot create Country");
	}

	const cityInput: CityInput = createCityInput();

	cityInput.countryId.countryId = createdCountry.countryId;

	const createdCity: City | undefined = await createCity(url, cityInput, []);

	if (!createdCity) {
		throw new Error("Cannot create City");
	}

	const addressInput: AddressInput = createAddressInput();

	addressInput.cityId.cityId = createdCity.cityId;

	const createdAddress: Address | undefined = await createAddress(url, addressInput, []);

	if (!createdAddress) {
		throw new Error("Cannot create Address");
	}

	const storeInput: StoreInput = createStoreInput();

	storeInput.addressId.addressId = createdAddress.addressId;

	const createdStore: Store | undefined = await createStore(url, storeInput, []);

	if (!createdStore) {
		throw new Error("Cannot create Store");
	}

	const customerInput: CustomerInput = createCustomerInput();

	customerInput.addressId.addressId = createdAddress.addressId;
	customerInput.storeId.storeId = createdStore.storeId;

	const createdCustomer: Customer | undefined = await createCustomer(url, customerInput, []);

	if (!createdCustomer) {
		throw new Error("Cannot create Customer");
	}

	const postCreateCount: number = await readCustomerCount(url, []);

	if (!(postCreateCount >= initialCount + 1)) {
		throw new Error("Number of Customer entities should be greater than " + (initialCount + 1));
	}

	const pagedCustomer: Customer[] = await readCustomerByPage(url, initialCount, 1, [], []);

	if (!(pagedCustomer.length > 0)) {
		throw new Error("Number of Customer entities should be greater than 0");
	}

	const foundCustomerPageFromByLastName: Customer[] = await readCustomerByLastNamePageFrom(url, createdCustomer.lastName, 1, []);
	const filteredCustomerPageFromByLastName: Customer[] = foundCustomerPageFromByLastName.filter(entity => {
		return isEqual(entity, createdCustomer);
	});

	if (!(filteredCustomerPageFromByLastName.length == 1)) {
		throw new Error("Cannot find Customer");
	}

	const changeCustomer: CustomerInput = copyCustomerInput(createdCustomer);

	changeCustomer.firstName = randomFixedString(45);
	changeCustomer.email = randomFixedString(50);
	changeCustomer.activebool = randomBoolean();
	changeCustomer.active = randomInteger();

	const updatedCustomer: Customer | undefined = await updateCustomer(url, changeCustomer, []);

	if (!updatedCustomer) {
		throw new Error("Cannot update Customer");
	}

	const deleted: boolean = await deleteCustomerByLastName(url, createdCustomer.lastName, []);

	if (!deleted) {
		throw new Error("Cannot delete Customer");
	}

	await deleteStoreByStoreId(url, createdStore.storeId, []);
	await deleteAddressByAddressId(url, createdAddress.addressId, []);
	await deleteCityByCityId(url, createdCity.cityId, []);
	await deleteCountryByCountryId(url, createdCountry.countryId, []);
}

async function testFilmByFilmId(url: string) {
	const initialCount: number = await readFilmCount(url, []);
	const languageInput: LanguageInput = createLanguageInput();
	const createdLanguage: Language | undefined = await createLanguage(url, languageInput, []);

	if (!createdLanguage) {
		throw new Error("Cannot create Language");
	}

	const filmInput: FilmInput = createFilmInput();

	filmInput.originalLanguageId!.languageId = createdLanguage.languageId;
	filmInput.languageId.languageId = createdLanguage.languageId;

	const createdFilm: Film | undefined = await createFilm(url, filmInput, []);

	if (!createdFilm) {
		throw new Error("Cannot create Film");
	}

	const postCreateCount: number = await readFilmCount(url, []);

	if (!(postCreateCount >= initialCount + 1)) {
		throw new Error("Number of Film entities should be greater than " + (initialCount + 1));
	}

	const pagedFilm: Film[] = await readFilmByPage(url, initialCount, 1, [], []);

	if (!(pagedFilm.length > 0)) {
		throw new Error("Number of Film entities should be greater than 0");
	}

	const foundFilmByFilmId: Film | undefined = await readFilmByFilmId(url, createdFilm.filmId, []);

	if (!foundFilmByFilmId) {
		throw new Error("Cannot find Film");
	}

	if (!isEqual(foundFilmByFilmId, createdFilm)) {
		throw new Error("Cannot find Film");
	}

	const changeFilm: FilmInput = copyFilmInput(createdFilm);

	changeFilm.title = randomFixedString(255);
	changeFilm.description = randomString();
	changeFilm.releaseYear = randomInteger();
	changeFilm.rentalDuration = randomInteger();
	changeFilm.rentalRate = randomFixed(4, 2);
	changeFilm.length = randomInteger();
	changeFilm.replacementCost = randomFixed(5, 2);
	changeFilm.rating = "G";

	const updatedFilm: Film | undefined = await updateFilm(url, changeFilm, []);

	if (!updatedFilm) {
		throw new Error("Cannot update Film");
	}

	const deleted: boolean = await deleteFilmByFilmId(url, createdFilm.filmId, []);

	if (!deleted) {
		throw new Error("Cannot delete Film");
	}

	await deleteLanguageByLanguageId(url, createdLanguage.languageId, []);
}

async function testFilmByFulltext(url: string) {
	const initialCount: number = await readFilmCount(url, []);
	const languageInput: LanguageInput = createLanguageInput();
	const createdLanguage: Language | undefined = await createLanguage(url, languageInput, []);

	if (!createdLanguage) {
		throw new Error("Cannot create Language");
	}

	const filmInput: FilmInput = createFilmInput();

	filmInput.originalLanguageId!.languageId = createdLanguage.languageId;
	filmInput.languageId.languageId = createdLanguage.languageId;

	const createdFilm: Film | undefined = await createFilm(url, filmInput, []);

	if (!createdFilm) {
		throw new Error("Cannot create Film");
	}

	const postCreateCount: number = await readFilmCount(url, []);

	if (!(postCreateCount >= initialCount + 1)) {
		throw new Error("Number of Film entities should be greater than " + (initialCount + 1));
	}

	const pagedFilm: Film[] = await readFilmByPage(url, initialCount, 1, [], []);

	if (!(pagedFilm.length > 0)) {
		throw new Error("Number of Film entities should be greater than 0");
	}

	const foundFilmPageFromByFulltext: Film[] = await readFilmByFulltextPageFrom(url, createdFilm.fulltext, 1, []);
	const filteredFilmPageFromByFulltext: Film[] = foundFilmPageFromByFulltext.filter(entity => {
		return isEqual(entity, createdFilm);
	});

	if (!(filteredFilmPageFromByFulltext.length == 1)) {
		throw new Error("Cannot find Film");
	}

	const changeFilm: FilmInput = copyFilmInput(createdFilm);

	changeFilm.title = randomFixedString(255);
	changeFilm.description = randomString();
	changeFilm.releaseYear = randomInteger();
	changeFilm.rentalDuration = randomInteger();
	changeFilm.rentalRate = randomFixed(4, 2);
	changeFilm.length = randomInteger();
	changeFilm.replacementCost = randomFixed(5, 2);
	changeFilm.rating = "G";

	const updatedFilm: Film | undefined = await updateFilm(url, changeFilm, []);

	if (!updatedFilm) {
		throw new Error("Cannot update Film");
	}

	const deleted: boolean = await deleteFilmByFulltext(url, createdFilm.fulltext, []);

	if (!deleted) {
		throw new Error("Cannot delete Film");
	}

	await deleteLanguageByLanguageId(url, createdLanguage.languageId, []);
}

async function testFilmByLanguageId(url: string) {
	const initialCount: number = await readFilmCount(url, []);
	const languageInput: LanguageInput = createLanguageInput();
	const createdLanguage: Language | undefined = await createLanguage(url, languageInput, []);

	if (!createdLanguage) {
		throw new Error("Cannot create Language");
	}

	const filmInput: FilmInput = createFilmInput();

	filmInput.originalLanguageId!.languageId = createdLanguage.languageId;
	filmInput.languageId.languageId = createdLanguage.languageId;

	const createdFilm: Film | undefined = await createFilm(url, filmInput, []);

	if (!createdFilm) {
		throw new Error("Cannot create Film");
	}

	const postCreateCount: number = await readFilmCount(url, []);

	if (!(postCreateCount >= initialCount + 1)) {
		throw new Error("Number of Film entities should be greater than " + (initialCount + 1));
	}

	const pagedFilm: Film[] = await readFilmByPage(url, initialCount, 1, [], []);

	if (!(pagedFilm.length > 0)) {
		throw new Error("Number of Film entities should be greater than 0");
	}

	const foundFilmPageFromByLanguageId: Film[] = await readFilmByLanguageIdPageFrom(url, { languageId: createdFilm.languageId.languageId }, 1, []);
	const filteredFilmPageFromByLanguageId: Film[] = foundFilmPageFromByLanguageId.filter(entity => {
		return isEqual(entity, createdFilm);
	});

	if (!(filteredFilmPageFromByLanguageId.length == 1)) {
		throw new Error("Cannot find Film");
	}

	const changeFilm: FilmInput = copyFilmInput(createdFilm);

	changeFilm.title = randomFixedString(255);
	changeFilm.description = randomString();
	changeFilm.releaseYear = randomInteger();
	changeFilm.rentalDuration = randomInteger();
	changeFilm.rentalRate = randomFixed(4, 2);
	changeFilm.length = randomInteger();
	changeFilm.replacementCost = randomFixed(5, 2);
	changeFilm.rating = "G";

	const updatedFilm: Film | undefined = await updateFilm(url, changeFilm, []);

	if (!updatedFilm) {
		throw new Error("Cannot update Film");
	}

	const deleted: boolean = await deleteFilmByLanguageId(url, { languageId: createdFilm.languageId.languageId }, []);

	if (!deleted) {
		throw new Error("Cannot delete Film");
	}

	await deleteLanguageByLanguageId(url, createdLanguage.languageId, []);
}

async function testFilmByTitle(url: string) {
	const initialCount: number = await readFilmCount(url, []);
	const languageInput: LanguageInput = createLanguageInput();
	const createdLanguage: Language | undefined = await createLanguage(url, languageInput, []);

	if (!createdLanguage) {
		throw new Error("Cannot create Language");
	}

	const filmInput: FilmInput = createFilmInput();

	filmInput.originalLanguageId!.languageId = createdLanguage.languageId;
	filmInput.languageId.languageId = createdLanguage.languageId;

	const createdFilm: Film | undefined = await createFilm(url, filmInput, []);

	if (!createdFilm) {
		throw new Error("Cannot create Film");
	}

	const postCreateCount: number = await readFilmCount(url, []);

	if (!(postCreateCount >= initialCount + 1)) {
		throw new Error("Number of Film entities should be greater than " + (initialCount + 1));
	}

	const pagedFilm: Film[] = await readFilmByPage(url, initialCount, 1, [], []);

	if (!(pagedFilm.length > 0)) {
		throw new Error("Number of Film entities should be greater than 0");
	}

	const foundFilmPageFromByTitle: Film[] = await readFilmByTitlePageFrom(url, createdFilm.title, 1, []);
	const filteredFilmPageFromByTitle: Film[] = foundFilmPageFromByTitle.filter(entity => {
		return isEqual(entity, createdFilm);
	});

	if (!(filteredFilmPageFromByTitle.length == 1)) {
		throw new Error("Cannot find Film");
	}

	const changeFilm: FilmInput = copyFilmInput(createdFilm);

	changeFilm.description = randomString();
	changeFilm.releaseYear = randomInteger();
	changeFilm.rentalDuration = randomInteger();
	changeFilm.rentalRate = randomFixed(4, 2);
	changeFilm.length = randomInteger();
	changeFilm.replacementCost = randomFixed(5, 2);
	changeFilm.rating = "G";

	const updatedFilm: Film | undefined = await updateFilm(url, changeFilm, []);

	if (!updatedFilm) {
		throw new Error("Cannot update Film");
	}

	const deleted: boolean = await deleteFilmByTitle(url, createdFilm.title, []);

	if (!deleted) {
		throw new Error("Cannot delete Film");
	}

	await deleteLanguageByLanguageId(url, createdLanguage.languageId, []);
}

async function testFilmActorByActorIdFilmId(url: string) {
	const initialCount: number = await readFilmActorCount(url, []);
	const actorInput: ActorInput = createActorInput();
	const createdActor: Actor | undefined = await createActor(url, actorInput, []);

	if (!createdActor) {
		throw new Error("Cannot create Actor");
	}

	const languageInput: LanguageInput = createLanguageInput();
	const createdLanguage: Language | undefined = await createLanguage(url, languageInput, []);

	if (!createdLanguage) {
		throw new Error("Cannot create Language");
	}

	const filmInput: FilmInput = createFilmInput();

	filmInput.originalLanguageId!.languageId = createdLanguage.languageId;
	filmInput.languageId.languageId = createdLanguage.languageId;

	const createdFilm: Film | undefined = await createFilm(url, filmInput, []);

	if (!createdFilm) {
		throw new Error("Cannot create Film");
	}

	const filmActorInput: FilmActorInput = createFilmActorInput();

	filmActorInput.actorId.actorId = createdActor.actorId;
	filmActorInput.filmId.filmId = createdFilm.filmId;

	const createdFilmActor: FilmActor | undefined = await createFilmActor(url, filmActorInput, []);

	if (!createdFilmActor) {
		throw new Error("Cannot create FilmActor");
	}

	const postCreateCount: number = await readFilmActorCount(url, []);

	if (!(postCreateCount >= initialCount + 1)) {
		throw new Error("Number of FilmActor entities should be greater than " + (initialCount + 1));
	}

	const pagedFilmActor: FilmActor[] = await readFilmActorByPage(url, initialCount, 1, [], []);

	if (!(pagedFilmActor.length > 0)) {
		throw new Error("Number of FilmActor entities should be greater than 0");
	}

	const foundFilmActorByActorIdFilmId: FilmActor | undefined = await readFilmActorByActorIdFilmId(url, { actorId: createdFilmActor.actorId.actorId }, { filmId: createdFilmActor.filmId.filmId }, []);

	if (!foundFilmActorByActorIdFilmId) {
		throw new Error("Cannot find FilmActor");
	}

	if (!isEqual(foundFilmActorByActorIdFilmId, createdFilmActor)) {
		throw new Error("Cannot find FilmActor");
	}

	const changeFilmActor: FilmActorInput = copyFilmActorInput(createdFilmActor);
	const updatedFilmActor: FilmActor | undefined = await updateFilmActor(url, changeFilmActor, []);

	if (!updatedFilmActor) {
		throw new Error("Cannot update FilmActor");
	}

	if (!isEqual(createdFilmActor, updatedFilmActor)) {
		throw new Error("Update failed for FilmActor");
	}

	const deleted: boolean = await deleteFilmActorByActorIdFilmId(url, { actorId: createdFilmActor.actorId.actorId }, { filmId: createdFilmActor.filmId.filmId }, []);

	if (!deleted) {
		throw new Error("Cannot delete FilmActor");
	}

	await deleteFilmByFilmId(url, createdFilm.filmId, []);
	await deleteLanguageByLanguageId(url, createdLanguage.languageId, []);
	await deleteActorByActorId(url, createdActor.actorId, []);
}

async function testFilmActorByActorId(url: string) {
	const initialCount: number = await readFilmActorCount(url, []);
	const actorInput: ActorInput = createActorInput();
	const createdActor: Actor | undefined = await createActor(url, actorInput, []);

	if (!createdActor) {
		throw new Error("Cannot create Actor");
	}

	const languageInput: LanguageInput = createLanguageInput();
	const createdLanguage: Language | undefined = await createLanguage(url, languageInput, []);

	if (!createdLanguage) {
		throw new Error("Cannot create Language");
	}

	const filmInput: FilmInput = createFilmInput();

	filmInput.originalLanguageId!.languageId = createdLanguage.languageId;
	filmInput.languageId.languageId = createdLanguage.languageId;

	const createdFilm: Film | undefined = await createFilm(url, filmInput, []);

	if (!createdFilm) {
		throw new Error("Cannot create Film");
	}

	const filmActorInput: FilmActorInput = createFilmActorInput();

	filmActorInput.actorId.actorId = createdActor.actorId;
	filmActorInput.filmId.filmId = createdFilm.filmId;

	const createdFilmActor: FilmActor | undefined = await createFilmActor(url, filmActorInput, []);

	if (!createdFilmActor) {
		throw new Error("Cannot create FilmActor");
	}

	const postCreateCount: number = await readFilmActorCount(url, []);

	if (!(postCreateCount >= initialCount + 1)) {
		throw new Error("Number of FilmActor entities should be greater than " + (initialCount + 1));
	}

	const pagedFilmActor: FilmActor[] = await readFilmActorByPage(url, initialCount, 1, [], []);

	if (!(pagedFilmActor.length > 0)) {
		throw new Error("Number of FilmActor entities should be greater than 0");
	}

	const foundFilmActorPageFromByActorId: FilmActor[] = await readFilmActorByActorIdPageFrom(url, { actorId: createdFilmActor.actorId.actorId }, 1, []);
	const filteredFilmActorPageFromByActorId: FilmActor[] = foundFilmActorPageFromByActorId.filter(entity => {
		return isEqual(entity, createdFilmActor);
	});

	if (!(filteredFilmActorPageFromByActorId.length == 1)) {
		throw new Error("Cannot find FilmActor");
	}

	const changeFilmActor: FilmActorInput = copyFilmActorInput(createdFilmActor);
	const updatedFilmActor: FilmActor | undefined = await updateFilmActor(url, changeFilmActor, []);

	if (!updatedFilmActor) {
		throw new Error("Cannot update FilmActor");
	}

	if (!isEqual(createdFilmActor, updatedFilmActor)) {
		throw new Error("Update failed for FilmActor");
	}

	const deleted: boolean = await deleteFilmActorByActorId(url, { actorId: createdFilmActor.actorId.actorId }, []);

	if (!deleted) {
		throw new Error("Cannot delete FilmActor");
	}

	await deleteFilmByFilmId(url, createdFilm.filmId, []);
	await deleteLanguageByLanguageId(url, createdLanguage.languageId, []);
	await deleteActorByActorId(url, createdActor.actorId, []);
}

async function testFilmActorByFilmId(url: string) {
	const initialCount: number = await readFilmActorCount(url, []);
	const actorInput: ActorInput = createActorInput();
	const createdActor: Actor | undefined = await createActor(url, actorInput, []);

	if (!createdActor) {
		throw new Error("Cannot create Actor");
	}

	const languageInput: LanguageInput = createLanguageInput();
	const createdLanguage: Language | undefined = await createLanguage(url, languageInput, []);

	if (!createdLanguage) {
		throw new Error("Cannot create Language");
	}

	const filmInput: FilmInput = createFilmInput();

	filmInput.originalLanguageId!.languageId = createdLanguage.languageId;
	filmInput.languageId.languageId = createdLanguage.languageId;

	const createdFilm: Film | undefined = await createFilm(url, filmInput, []);

	if (!createdFilm) {
		throw new Error("Cannot create Film");
	}

	const filmActorInput: FilmActorInput = createFilmActorInput();

	filmActorInput.actorId.actorId = createdActor.actorId;
	filmActorInput.filmId.filmId = createdFilm.filmId;

	const createdFilmActor: FilmActor | undefined = await createFilmActor(url, filmActorInput, []);

	if (!createdFilmActor) {
		throw new Error("Cannot create FilmActor");
	}

	const postCreateCount: number = await readFilmActorCount(url, []);

	if (!(postCreateCount >= initialCount + 1)) {
		throw new Error("Number of FilmActor entities should be greater than " + (initialCount + 1));
	}

	const pagedFilmActor: FilmActor[] = await readFilmActorByPage(url, initialCount, 1, [], []);

	if (!(pagedFilmActor.length > 0)) {
		throw new Error("Number of FilmActor entities should be greater than 0");
	}

	const foundFilmActorPageFromByFilmId: FilmActor[] = await readFilmActorByFilmIdPageFrom(url, { filmId: createdFilmActor.filmId.filmId }, 1, []);
	const filteredFilmActorPageFromByFilmId: FilmActor[] = foundFilmActorPageFromByFilmId.filter(entity => {
		return isEqual(entity, createdFilmActor);
	});

	if (!(filteredFilmActorPageFromByFilmId.length == 1)) {
		throw new Error("Cannot find FilmActor");
	}

	const changeFilmActor: FilmActorInput = copyFilmActorInput(createdFilmActor);
	const updatedFilmActor: FilmActor | undefined = await updateFilmActor(url, changeFilmActor, []);

	if (!updatedFilmActor) {
		throw new Error("Cannot update FilmActor");
	}

	if (!isEqual(createdFilmActor, updatedFilmActor)) {
		throw new Error("Update failed for FilmActor");
	}

	const deleted: boolean = await deleteFilmActorByFilmId(url, { filmId: createdFilmActor.filmId.filmId }, []);

	if (!deleted) {
		throw new Error("Cannot delete FilmActor");
	}

	await deleteFilmByFilmId(url, createdFilm.filmId, []);
	await deleteLanguageByLanguageId(url, createdLanguage.languageId, []);
	await deleteActorByActorId(url, createdActor.actorId, []);
}

async function testFilmCategoryByFilmIdCategoryId(url: string) {
	const initialCount: number = await readFilmCategoryCount(url, []);
	const languageInput: LanguageInput = createLanguageInput();
	const createdLanguage: Language | undefined = await createLanguage(url, languageInput, []);

	if (!createdLanguage) {
		throw new Error("Cannot create Language");
	}

	const filmInput: FilmInput = createFilmInput();

	filmInput.originalLanguageId!.languageId = createdLanguage.languageId;
	filmInput.languageId.languageId = createdLanguage.languageId;

	const createdFilm: Film | undefined = await createFilm(url, filmInput, []);

	if (!createdFilm) {
		throw new Error("Cannot create Film");
	}

	const categoryInput: CategoryInput = createCategoryInput();
	const createdCategory: Category | undefined = await createCategory(url, categoryInput, []);

	if (!createdCategory) {
		throw new Error("Cannot create Category");
	}

	const filmCategoryInput: FilmCategoryInput = createFilmCategoryInput();

	filmCategoryInput.filmId.filmId = createdFilm.filmId;
	filmCategoryInput.categoryId.categoryId = createdCategory.categoryId;

	const createdFilmCategory: FilmCategory | undefined = await createFilmCategory(url, filmCategoryInput, []);

	if (!createdFilmCategory) {
		throw new Error("Cannot create FilmCategory");
	}

	const postCreateCount: number = await readFilmCategoryCount(url, []);

	if (!(postCreateCount >= initialCount + 1)) {
		throw new Error("Number of FilmCategory entities should be greater than " + (initialCount + 1));
	}

	const pagedFilmCategory: FilmCategory[] = await readFilmCategoryByPage(url, initialCount, 1, [], []);

	if (!(pagedFilmCategory.length > 0)) {
		throw new Error("Number of FilmCategory entities should be greater than 0");
	}

	const foundFilmCategoryByFilmIdCategoryId: FilmCategory | undefined = await readFilmCategoryByFilmIdCategoryId(url, { filmId: createdFilmCategory.filmId.filmId }, { categoryId: createdFilmCategory.categoryId.categoryId }, []);

	if (!foundFilmCategoryByFilmIdCategoryId) {
		throw new Error("Cannot find FilmCategory");
	}

	if (!isEqual(foundFilmCategoryByFilmIdCategoryId, createdFilmCategory)) {
		throw new Error("Cannot find FilmCategory");
	}

	const changeFilmCategory: FilmCategoryInput = copyFilmCategoryInput(createdFilmCategory);
	const updatedFilmCategory: FilmCategory | undefined = await updateFilmCategory(url, changeFilmCategory, []);

	if (!updatedFilmCategory) {
		throw new Error("Cannot update FilmCategory");
	}

	if (!isEqual(createdFilmCategory, updatedFilmCategory)) {
		throw new Error("Update failed for FilmCategory");
	}

	const deleted: boolean = await deleteFilmCategoryByFilmIdCategoryId(url, { filmId: createdFilmCategory.filmId.filmId }, { categoryId: createdFilmCategory.categoryId.categoryId }, []);

	if (!deleted) {
		throw new Error("Cannot delete FilmCategory");
	}

	await deleteCategoryByCategoryId(url, createdCategory.categoryId, []);
	await deleteFilmByFilmId(url, createdFilm.filmId, []);
	await deleteLanguageByLanguageId(url, createdLanguage.languageId, []);
}

async function testFilmCategoryByCategoryId(url: string) {
	const initialCount: number = await readFilmCategoryCount(url, []);
	const languageInput: LanguageInput = createLanguageInput();
	const createdLanguage: Language | undefined = await createLanguage(url, languageInput, []);

	if (!createdLanguage) {
		throw new Error("Cannot create Language");
	}

	const filmInput: FilmInput = createFilmInput();

	filmInput.originalLanguageId!.languageId = createdLanguage.languageId;
	filmInput.languageId.languageId = createdLanguage.languageId;

	const createdFilm: Film | undefined = await createFilm(url, filmInput, []);

	if (!createdFilm) {
		throw new Error("Cannot create Film");
	}

	const categoryInput: CategoryInput = createCategoryInput();
	const createdCategory: Category | undefined = await createCategory(url, categoryInput, []);

	if (!createdCategory) {
		throw new Error("Cannot create Category");
	}

	const filmCategoryInput: FilmCategoryInput = createFilmCategoryInput();

	filmCategoryInput.filmId.filmId = createdFilm.filmId;
	filmCategoryInput.categoryId.categoryId = createdCategory.categoryId;

	const createdFilmCategory: FilmCategory | undefined = await createFilmCategory(url, filmCategoryInput, []);

	if (!createdFilmCategory) {
		throw new Error("Cannot create FilmCategory");
	}

	const postCreateCount: number = await readFilmCategoryCount(url, []);

	if (!(postCreateCount >= initialCount + 1)) {
		throw new Error("Number of FilmCategory entities should be greater than " + (initialCount + 1));
	}

	const pagedFilmCategory: FilmCategory[] = await readFilmCategoryByPage(url, initialCount, 1, [], []);

	if (!(pagedFilmCategory.length > 0)) {
		throw new Error("Number of FilmCategory entities should be greater than 0");
	}

	const foundFilmCategoryPageFromByCategoryId: FilmCategory[] = await readFilmCategoryByCategoryIdPageFrom(url, { categoryId: createdFilmCategory.categoryId.categoryId }, 1, []);
	const filteredFilmCategoryPageFromByCategoryId: FilmCategory[] = foundFilmCategoryPageFromByCategoryId.filter(entity => {
		return isEqual(entity, createdFilmCategory);
	});

	if (!(filteredFilmCategoryPageFromByCategoryId.length == 1)) {
		throw new Error("Cannot find FilmCategory");
	}

	const changeFilmCategory: FilmCategoryInput = copyFilmCategoryInput(createdFilmCategory);
	const updatedFilmCategory: FilmCategory | undefined = await updateFilmCategory(url, changeFilmCategory, []);

	if (!updatedFilmCategory) {
		throw new Error("Cannot update FilmCategory");
	}

	if (!isEqual(createdFilmCategory, updatedFilmCategory)) {
		throw new Error("Update failed for FilmCategory");
	}

	const deleted: boolean = await deleteFilmCategoryByCategoryId(url, { categoryId: createdFilmCategory.categoryId.categoryId }, []);

	if (!deleted) {
		throw new Error("Cannot delete FilmCategory");
	}

	await deleteCategoryByCategoryId(url, createdCategory.categoryId, []);
	await deleteFilmByFilmId(url, createdFilm.filmId, []);
	await deleteLanguageByLanguageId(url, createdLanguage.languageId, []);
}

async function testFilmCategoryByFilmId(url: string) {
	const initialCount: number = await readFilmCategoryCount(url, []);
	const languageInput: LanguageInput = createLanguageInput();
	const createdLanguage: Language | undefined = await createLanguage(url, languageInput, []);

	if (!createdLanguage) {
		throw new Error("Cannot create Language");
	}

	const filmInput: FilmInput = createFilmInput();

	filmInput.originalLanguageId!.languageId = createdLanguage.languageId;
	filmInput.languageId.languageId = createdLanguage.languageId;

	const createdFilm: Film | undefined = await createFilm(url, filmInput, []);

	if (!createdFilm) {
		throw new Error("Cannot create Film");
	}

	const categoryInput: CategoryInput = createCategoryInput();
	const createdCategory: Category | undefined = await createCategory(url, categoryInput, []);

	if (!createdCategory) {
		throw new Error("Cannot create Category");
	}

	const filmCategoryInput: FilmCategoryInput = createFilmCategoryInput();

	filmCategoryInput.filmId.filmId = createdFilm.filmId;
	filmCategoryInput.categoryId.categoryId = createdCategory.categoryId;

	const createdFilmCategory: FilmCategory | undefined = await createFilmCategory(url, filmCategoryInput, []);

	if (!createdFilmCategory) {
		throw new Error("Cannot create FilmCategory");
	}

	const postCreateCount: number = await readFilmCategoryCount(url, []);

	if (!(postCreateCount >= initialCount + 1)) {
		throw new Error("Number of FilmCategory entities should be greater than " + (initialCount + 1));
	}

	const pagedFilmCategory: FilmCategory[] = await readFilmCategoryByPage(url, initialCount, 1, [], []);

	if (!(pagedFilmCategory.length > 0)) {
		throw new Error("Number of FilmCategory entities should be greater than 0");
	}

	const foundFilmCategoryPageFromByFilmId: FilmCategory[] = await readFilmCategoryByFilmIdPageFrom(url, { filmId: createdFilmCategory.filmId.filmId }, 1, []);
	const filteredFilmCategoryPageFromByFilmId: FilmCategory[] = foundFilmCategoryPageFromByFilmId.filter(entity => {
		return isEqual(entity, createdFilmCategory);
	});

	if (!(filteredFilmCategoryPageFromByFilmId.length == 1)) {
		throw new Error("Cannot find FilmCategory");
	}

	const changeFilmCategory: FilmCategoryInput = copyFilmCategoryInput(createdFilmCategory);
	const updatedFilmCategory: FilmCategory | undefined = await updateFilmCategory(url, changeFilmCategory, []);

	if (!updatedFilmCategory) {
		throw new Error("Cannot update FilmCategory");
	}

	if (!isEqual(createdFilmCategory, updatedFilmCategory)) {
		throw new Error("Update failed for FilmCategory");
	}

	const deleted: boolean = await deleteFilmCategoryByFilmId(url, { filmId: createdFilmCategory.filmId.filmId }, []);

	if (!deleted) {
		throw new Error("Cannot delete FilmCategory");
	}

	await deleteCategoryByCategoryId(url, createdCategory.categoryId, []);
	await deleteFilmByFilmId(url, createdFilm.filmId, []);
	await deleteLanguageByLanguageId(url, createdLanguage.languageId, []);
}

async function testInventoryByInventoryId(url: string) {
	const initialCount: number = await readInventoryCount(url, []);
	const countryInput: CountryInput = createCountryInput();
	const createdCountry: Country | undefined = await createCountry(url, countryInput, []);

	if (!createdCountry) {
		throw new Error("Cannot create Country");
	}

	const cityInput: CityInput = createCityInput();

	cityInput.countryId.countryId = createdCountry.countryId;

	const createdCity: City | undefined = await createCity(url, cityInput, []);

	if (!createdCity) {
		throw new Error("Cannot create City");
	}

	const addressInput: AddressInput = createAddressInput();

	addressInput.cityId.cityId = createdCity.cityId;

	const createdAddress: Address | undefined = await createAddress(url, addressInput, []);

	if (!createdAddress) {
		throw new Error("Cannot create Address");
	}

	const storeInput: StoreInput = createStoreInput();

	storeInput.addressId.addressId = createdAddress.addressId;

	const createdStore: Store | undefined = await createStore(url, storeInput, []);

	if (!createdStore) {
		throw new Error("Cannot create Store");
	}

	const languageInput: LanguageInput = createLanguageInput();
	const createdLanguage: Language | undefined = await createLanguage(url, languageInput, []);

	if (!createdLanguage) {
		throw new Error("Cannot create Language");
	}

	const filmInput: FilmInput = createFilmInput();

	filmInput.originalLanguageId!.languageId = createdLanguage.languageId;
	filmInput.languageId.languageId = createdLanguage.languageId;

	const createdFilm: Film | undefined = await createFilm(url, filmInput, []);

	if (!createdFilm) {
		throw new Error("Cannot create Film");
	}

	const inventoryInput: InventoryInput = createInventoryInput();

	inventoryInput.storeId.storeId = createdStore.storeId;
	inventoryInput.filmId.filmId = createdFilm.filmId;

	const createdInventory: Inventory | undefined = await createInventory(url, inventoryInput, []);

	if (!createdInventory) {
		throw new Error("Cannot create Inventory");
	}

	const postCreateCount: number = await readInventoryCount(url, []);

	if (!(postCreateCount >= initialCount + 1)) {
		throw new Error("Number of Inventory entities should be greater than " + (initialCount + 1));
	}

	const pagedInventory: Inventory[] = await readInventoryByPage(url, initialCount, 1, [], []);

	if (!(pagedInventory.length > 0)) {
		throw new Error("Number of Inventory entities should be greater than 0");
	}

	const foundInventoryByInventoryId: Inventory | undefined = await readInventoryByInventoryId(url, createdInventory.inventoryId, []);

	if (!foundInventoryByInventoryId) {
		throw new Error("Cannot find Inventory");
	}

	if (!isEqual(foundInventoryByInventoryId, createdInventory)) {
		throw new Error("Cannot find Inventory");
	}

	const changeInventory: InventoryInput = copyInventoryInput(createdInventory);
	const updatedInventory: Inventory | undefined = await updateInventory(url, changeInventory, []);

	if (!updatedInventory) {
		throw new Error("Cannot update Inventory");
	}

	if (!isEqual(createdInventory, updatedInventory)) {
		throw new Error("Update failed for Inventory");
	}

	const deleted: boolean = await deleteInventoryByInventoryId(url, createdInventory.inventoryId, []);

	if (!deleted) {
		throw new Error("Cannot delete Inventory");
	}

	await deleteFilmByFilmId(url, createdFilm.filmId, []);
	await deleteLanguageByLanguageId(url, createdLanguage.languageId, []);
	await deleteStoreByStoreId(url, createdStore.storeId, []);
	await deleteAddressByAddressId(url, createdAddress.addressId, []);
	await deleteCityByCityId(url, createdCity.cityId, []);
	await deleteCountryByCountryId(url, createdCountry.countryId, []);
}

async function testInventoryByFilmId(url: string) {
	const initialCount: number = await readInventoryCount(url, []);
	const countryInput: CountryInput = createCountryInput();
	const createdCountry: Country | undefined = await createCountry(url, countryInput, []);

	if (!createdCountry) {
		throw new Error("Cannot create Country");
	}

	const cityInput: CityInput = createCityInput();

	cityInput.countryId.countryId = createdCountry.countryId;

	const createdCity: City | undefined = await createCity(url, cityInput, []);

	if (!createdCity) {
		throw new Error("Cannot create City");
	}

	const addressInput: AddressInput = createAddressInput();

	addressInput.cityId.cityId = createdCity.cityId;

	const createdAddress: Address | undefined = await createAddress(url, addressInput, []);

	if (!createdAddress) {
		throw new Error("Cannot create Address");
	}

	const storeInput: StoreInput = createStoreInput();

	storeInput.addressId.addressId = createdAddress.addressId;

	const createdStore: Store | undefined = await createStore(url, storeInput, []);

	if (!createdStore) {
		throw new Error("Cannot create Store");
	}

	const languageInput: LanguageInput = createLanguageInput();
	const createdLanguage: Language | undefined = await createLanguage(url, languageInput, []);

	if (!createdLanguage) {
		throw new Error("Cannot create Language");
	}

	const filmInput: FilmInput = createFilmInput();

	filmInput.originalLanguageId!.languageId = createdLanguage.languageId;
	filmInput.languageId.languageId = createdLanguage.languageId;

	const createdFilm: Film | undefined = await createFilm(url, filmInput, []);

	if (!createdFilm) {
		throw new Error("Cannot create Film");
	}

	const inventoryInput: InventoryInput = createInventoryInput();

	inventoryInput.storeId.storeId = createdStore.storeId;
	inventoryInput.filmId.filmId = createdFilm.filmId;

	const createdInventory: Inventory | undefined = await createInventory(url, inventoryInput, []);

	if (!createdInventory) {
		throw new Error("Cannot create Inventory");
	}

	const postCreateCount: number = await readInventoryCount(url, []);

	if (!(postCreateCount >= initialCount + 1)) {
		throw new Error("Number of Inventory entities should be greater than " + (initialCount + 1));
	}

	const pagedInventory: Inventory[] = await readInventoryByPage(url, initialCount, 1, [], []);

	if (!(pagedInventory.length > 0)) {
		throw new Error("Number of Inventory entities should be greater than 0");
	}

	const foundInventoryPageFromByFilmId: Inventory[] = await readInventoryByFilmIdPageFrom(url, { filmId: createdInventory.filmId.filmId }, 1, []);
	const filteredInventoryPageFromByFilmId: Inventory[] = foundInventoryPageFromByFilmId.filter(entity => {
		return isEqual(entity, createdInventory);
	});

	if (!(filteredInventoryPageFromByFilmId.length == 1)) {
		throw new Error("Cannot find Inventory");
	}

	const changeInventory: InventoryInput = copyInventoryInput(createdInventory);
	const updatedInventory: Inventory | undefined = await updateInventory(url, changeInventory, []);

	if (!updatedInventory) {
		throw new Error("Cannot update Inventory");
	}

	if (!isEqual(createdInventory, updatedInventory)) {
		throw new Error("Update failed for Inventory");
	}

	const deleted: boolean = await deleteInventoryByFilmId(url, { filmId: createdInventory.filmId.filmId }, []);

	if (!deleted) {
		throw new Error("Cannot delete Inventory");
	}

	await deleteFilmByFilmId(url, createdFilm.filmId, []);
	await deleteLanguageByLanguageId(url, createdLanguage.languageId, []);
	await deleteStoreByStoreId(url, createdStore.storeId, []);
	await deleteAddressByAddressId(url, createdAddress.addressId, []);
	await deleteCityByCityId(url, createdCity.cityId, []);
	await deleteCountryByCountryId(url, createdCountry.countryId, []);
}

async function testInventoryByStoreId(url: string) {
	const initialCount: number = await readInventoryCount(url, []);
	const countryInput: CountryInput = createCountryInput();
	const createdCountry: Country | undefined = await createCountry(url, countryInput, []);

	if (!createdCountry) {
		throw new Error("Cannot create Country");
	}

	const cityInput: CityInput = createCityInput();

	cityInput.countryId.countryId = createdCountry.countryId;

	const createdCity: City | undefined = await createCity(url, cityInput, []);

	if (!createdCity) {
		throw new Error("Cannot create City");
	}

	const addressInput: AddressInput = createAddressInput();

	addressInput.cityId.cityId = createdCity.cityId;

	const createdAddress: Address | undefined = await createAddress(url, addressInput, []);

	if (!createdAddress) {
		throw new Error("Cannot create Address");
	}

	const storeInput: StoreInput = createStoreInput();

	storeInput.addressId.addressId = createdAddress.addressId;

	const createdStore: Store | undefined = await createStore(url, storeInput, []);

	if (!createdStore) {
		throw new Error("Cannot create Store");
	}

	const languageInput: LanguageInput = createLanguageInput();
	const createdLanguage: Language | undefined = await createLanguage(url, languageInput, []);

	if (!createdLanguage) {
		throw new Error("Cannot create Language");
	}

	const filmInput: FilmInput = createFilmInput();

	filmInput.originalLanguageId!.languageId = createdLanguage.languageId;
	filmInput.languageId.languageId = createdLanguage.languageId;

	const createdFilm: Film | undefined = await createFilm(url, filmInput, []);

	if (!createdFilm) {
		throw new Error("Cannot create Film");
	}

	const inventoryInput: InventoryInput = createInventoryInput();

	inventoryInput.storeId.storeId = createdStore.storeId;
	inventoryInput.filmId.filmId = createdFilm.filmId;

	const createdInventory: Inventory | undefined = await createInventory(url, inventoryInput, []);

	if (!createdInventory) {
		throw new Error("Cannot create Inventory");
	}

	const postCreateCount: number = await readInventoryCount(url, []);

	if (!(postCreateCount >= initialCount + 1)) {
		throw new Error("Number of Inventory entities should be greater than " + (initialCount + 1));
	}

	const pagedInventory: Inventory[] = await readInventoryByPage(url, initialCount, 1, [], []);

	if (!(pagedInventory.length > 0)) {
		throw new Error("Number of Inventory entities should be greater than 0");
	}

	const foundInventoryPageFromByStoreId: Inventory[] = await readInventoryByStoreIdPageFrom(url, { storeId: createdInventory.storeId.storeId }, 1, []);
	const filteredInventoryPageFromByStoreId: Inventory[] = foundInventoryPageFromByStoreId.filter(entity => {
		return isEqual(entity, createdInventory);
	});

	if (!(filteredInventoryPageFromByStoreId.length == 1)) {
		throw new Error("Cannot find Inventory");
	}

	const changeInventory: InventoryInput = copyInventoryInput(createdInventory);
	const updatedInventory: Inventory | undefined = await updateInventory(url, changeInventory, []);

	if (!updatedInventory) {
		throw new Error("Cannot update Inventory");
	}

	if (!isEqual(createdInventory, updatedInventory)) {
		throw new Error("Update failed for Inventory");
	}

	const deleted: boolean = await deleteInventoryByStoreId(url, { storeId: createdInventory.storeId.storeId }, []);

	if (!deleted) {
		throw new Error("Cannot delete Inventory");
	}

	await deleteFilmByFilmId(url, createdFilm.filmId, []);
	await deleteLanguageByLanguageId(url, createdLanguage.languageId, []);
	await deleteStoreByStoreId(url, createdStore.storeId, []);
	await deleteAddressByAddressId(url, createdAddress.addressId, []);
	await deleteCityByCityId(url, createdCity.cityId, []);
	await deleteCountryByCountryId(url, createdCountry.countryId, []);
}

async function testInventoryByStoreIdFilmId(url: string) {
	const initialCount: number = await readInventoryCount(url, []);
	const countryInput: CountryInput = createCountryInput();
	const createdCountry: Country | undefined = await createCountry(url, countryInput, []);

	if (!createdCountry) {
		throw new Error("Cannot create Country");
	}

	const cityInput: CityInput = createCityInput();

	cityInput.countryId.countryId = createdCountry.countryId;

	const createdCity: City | undefined = await createCity(url, cityInput, []);

	if (!createdCity) {
		throw new Error("Cannot create City");
	}

	const addressInput: AddressInput = createAddressInput();

	addressInput.cityId.cityId = createdCity.cityId;

	const createdAddress: Address | undefined = await createAddress(url, addressInput, []);

	if (!createdAddress) {
		throw new Error("Cannot create Address");
	}

	const storeInput: StoreInput = createStoreInput();

	storeInput.addressId.addressId = createdAddress.addressId;

	const createdStore: Store | undefined = await createStore(url, storeInput, []);

	if (!createdStore) {
		throw new Error("Cannot create Store");
	}

	const languageInput: LanguageInput = createLanguageInput();
	const createdLanguage: Language | undefined = await createLanguage(url, languageInput, []);

	if (!createdLanguage) {
		throw new Error("Cannot create Language");
	}

	const filmInput: FilmInput = createFilmInput();

	filmInput.originalLanguageId!.languageId = createdLanguage.languageId;
	filmInput.languageId.languageId = createdLanguage.languageId;

	const createdFilm: Film | undefined = await createFilm(url, filmInput, []);

	if (!createdFilm) {
		throw new Error("Cannot create Film");
	}

	const inventoryInput: InventoryInput = createInventoryInput();

	inventoryInput.storeId.storeId = createdStore.storeId;
	inventoryInput.filmId.filmId = createdFilm.filmId;

	const createdInventory: Inventory | undefined = await createInventory(url, inventoryInput, []);

	if (!createdInventory) {
		throw new Error("Cannot create Inventory");
	}

	const postCreateCount: number = await readInventoryCount(url, []);

	if (!(postCreateCount >= initialCount + 1)) {
		throw new Error("Number of Inventory entities should be greater than " + (initialCount + 1));
	}

	const pagedInventory: Inventory[] = await readInventoryByPage(url, initialCount, 1, [], []);

	if (!(pagedInventory.length > 0)) {
		throw new Error("Number of Inventory entities should be greater than 0");
	}

	const foundInventoryPageFromByStoreIdFilmId: Inventory[] = await readInventoryByStoreIdFilmIdPageFrom(url, { storeId: createdInventory.storeId.storeId }, { filmId: createdInventory.filmId.filmId }, 1, []);
	const filteredInventoryPageFromByStoreIdFilmId: Inventory[] = foundInventoryPageFromByStoreIdFilmId.filter(entity => {
		return isEqual(entity, createdInventory);
	});

	if (!(filteredInventoryPageFromByStoreIdFilmId.length == 1)) {
		throw new Error("Cannot find Inventory");
	}

	const changeInventory: InventoryInput = copyInventoryInput(createdInventory);
	const updatedInventory: Inventory | undefined = await updateInventory(url, changeInventory, []);

	if (!updatedInventory) {
		throw new Error("Cannot update Inventory");
	}

	if (!isEqual(createdInventory, updatedInventory)) {
		throw new Error("Update failed for Inventory");
	}

	const deleted: boolean = await deleteInventoryByStoreIdFilmId(url, { storeId: createdInventory.storeId.storeId }, { filmId: createdInventory.filmId.filmId }, []);

	if (!deleted) {
		throw new Error("Cannot delete Inventory");
	}

	await deleteFilmByFilmId(url, createdFilm.filmId, []);
	await deleteLanguageByLanguageId(url, createdLanguage.languageId, []);
	await deleteStoreByStoreId(url, createdStore.storeId, []);
	await deleteAddressByAddressId(url, createdAddress.addressId, []);
	await deleteCityByCityId(url, createdCity.cityId, []);
	await deleteCountryByCountryId(url, createdCountry.countryId, []);
}

async function testLanguageByLanguageId(url: string) {
	const initialCount: number = await readLanguageCount(url, []);
	const languageInput: LanguageInput = createLanguageInput();
	const createdLanguage: Language | undefined = await createLanguage(url, languageInput, []);

	if (!createdLanguage) {
		throw new Error("Cannot create Language");
	}

	const postCreateCount: number = await readLanguageCount(url, []);

	if (!(postCreateCount >= initialCount + 1)) {
		throw new Error("Number of Language entities should be greater than " + (initialCount + 1));
	}

	const pagedLanguage: Language[] = await readLanguageByPage(url, initialCount, 1, [], []);

	if (!(pagedLanguage.length > 0)) {
		throw new Error("Number of Language entities should be greater than 0");
	}

	const foundLanguageByLanguageId: Language | undefined = await readLanguageByLanguageId(url, createdLanguage.languageId, []);

	if (!foundLanguageByLanguageId) {
		throw new Error("Cannot find Language");
	}

	if (!isEqual(foundLanguageByLanguageId, createdLanguage)) {
		throw new Error("Cannot find Language");
	}

	const changeLanguage: LanguageInput = copyLanguageInput(createdLanguage);

	changeLanguage.name = randomFixedString(20);

	const updatedLanguage: Language | undefined = await updateLanguage(url, changeLanguage, []);

	if (!updatedLanguage) {
		throw new Error("Cannot update Language");
	}

	const deleted: boolean = await deleteLanguageByLanguageId(url, createdLanguage.languageId, []);

	if (!deleted) {
		throw new Error("Cannot delete Language");
	}
}

async function testPaymentByPaymentId(url: string) {
	const initialCount: number = await readPaymentCount(url, []);
	const countryInput: CountryInput = createCountryInput();
	const createdCountry: Country | undefined = await createCountry(url, countryInput, []);

	if (!createdCountry) {
		throw new Error("Cannot create Country");
	}

	const cityInput: CityInput = createCityInput();

	cityInput.countryId.countryId = createdCountry.countryId;

	const createdCity: City | undefined = await createCity(url, cityInput, []);

	if (!createdCity) {
		throw new Error("Cannot create City");
	}

	const addressInput: AddressInput = createAddressInput();

	addressInput.cityId.cityId = createdCity.cityId;

	const createdAddress: Address | undefined = await createAddress(url, addressInput, []);

	if (!createdAddress) {
		throw new Error("Cannot create Address");
	}

	const storeInput: StoreInput = createStoreInput();

	storeInput.addressId.addressId = createdAddress.addressId;

	const createdStore: Store | undefined = await createStore(url, storeInput, []);

	if (!createdStore) {
		throw new Error("Cannot create Store");
	}

	const customerInput: CustomerInput = createCustomerInput();

	customerInput.addressId.addressId = createdAddress.addressId;
	customerInput.storeId.storeId = createdStore.storeId;

	const createdCustomer: Customer | undefined = await createCustomer(url, customerInput, []);

	if (!createdCustomer) {
		throw new Error("Cannot create Customer");
	}

	const languageInput: LanguageInput = createLanguageInput();
	const createdLanguage: Language | undefined = await createLanguage(url, languageInput, []);

	if (!createdLanguage) {
		throw new Error("Cannot create Language");
	}

	const filmInput: FilmInput = createFilmInput();

	filmInput.originalLanguageId!.languageId = createdLanguage.languageId;
	filmInput.languageId.languageId = createdLanguage.languageId;

	const createdFilm: Film | undefined = await createFilm(url, filmInput, []);

	if (!createdFilm) {
		throw new Error("Cannot create Film");
	}

	const inventoryInput: InventoryInput = createInventoryInput();

	inventoryInput.storeId.storeId = createdStore.storeId;
	inventoryInput.filmId.filmId = createdFilm.filmId;

	const createdInventory: Inventory | undefined = await createInventory(url, inventoryInput, []);

	if (!createdInventory) {
		throw new Error("Cannot create Inventory");
	}

	const staffInput: StaffInput = createStaffInput();

	staffInput.addressId.addressId = createdAddress.addressId;
	staffInput.storeId.storeId = createdStore.storeId;

	const createdStaff: Staff | undefined = await createStaff(url, staffInput, []);

	if (!createdStaff) {
		throw new Error("Cannot create Staff");
	}

	const rentalInput: RentalInput = createRentalInput();

	rentalInput.customerId.customerId = createdCustomer.customerId;
	rentalInput.inventoryId.inventoryId = createdInventory.inventoryId;
	rentalInput.staffId.staffId = createdStaff.staffId;

	const createdRental: Rental | undefined = await createRental(url, rentalInput, []);

	if (!createdRental) {
		throw new Error("Cannot create Rental");
	}

	const paymentInput: PaymentInput = createPaymentInput();

	paymentInput.customerId.customerId = createdCustomer.customerId;
	paymentInput.rentalId.rentalId = createdRental.rentalId;
	paymentInput.staffId.staffId = createdStaff.staffId;

	const createdPayment: Payment | undefined = await createPayment(url, paymentInput, []);

	if (!createdPayment) {
		throw new Error("Cannot create Payment");
	}

	const postCreateCount: number = await readPaymentCount(url, []);

	if (!(postCreateCount >= initialCount + 1)) {
		throw new Error("Number of Payment entities should be greater than " + (initialCount + 1));
	}

	const pagedPayment: Payment[] = await readPaymentByPage(url, initialCount, 1, [], []);

	if (!(pagedPayment.length > 0)) {
		throw new Error("Number of Payment entities should be greater than 0");
	}

	const foundPaymentByPaymentId: Payment | undefined = await readPaymentByPaymentId(url, createdPayment.paymentId, []);

	if (!foundPaymentByPaymentId) {
		throw new Error("Cannot find Payment");
	}

	if (!isEqual(foundPaymentByPaymentId, createdPayment)) {
		throw new Error("Cannot find Payment");
	}

	const changePayment: PaymentInput = copyPaymentInput(createdPayment);

	changePayment.amount = randomFixed(5, 2);

	const updatedPayment: Payment | undefined = await updatePayment(url, changePayment, []);

	if (!updatedPayment) {
		throw new Error("Cannot update Payment");
	}

	const deleted: boolean = await deletePaymentByPaymentId(url, createdPayment.paymentId, []);

	if (!deleted) {
		throw new Error("Cannot delete Payment");
	}

	await deleteRentalByRentalId(url, createdRental.rentalId, []);
	await deleteStaffByStaffId(url, createdStaff.staffId, []);
	await deleteInventoryByInventoryId(url, createdInventory.inventoryId, []);
	await deleteFilmByFilmId(url, createdFilm.filmId, []);
	await deleteLanguageByLanguageId(url, createdLanguage.languageId, []);
	await deleteCustomerByCustomerId(url, createdCustomer.customerId, []);
	await deleteStoreByStoreId(url, createdStore.storeId, []);
	await deleteAddressByAddressId(url, createdAddress.addressId, []);
	await deleteCityByCityId(url, createdCity.cityId, []);
	await deleteCountryByCountryId(url, createdCountry.countryId, []);
}

async function testPaymentByCustomerId(url: string) {
	const initialCount: number = await readPaymentCount(url, []);
	const countryInput: CountryInput = createCountryInput();
	const createdCountry: Country | undefined = await createCountry(url, countryInput, []);

	if (!createdCountry) {
		throw new Error("Cannot create Country");
	}

	const cityInput: CityInput = createCityInput();

	cityInput.countryId.countryId = createdCountry.countryId;

	const createdCity: City | undefined = await createCity(url, cityInput, []);

	if (!createdCity) {
		throw new Error("Cannot create City");
	}

	const addressInput: AddressInput = createAddressInput();

	addressInput.cityId.cityId = createdCity.cityId;

	const createdAddress: Address | undefined = await createAddress(url, addressInput, []);

	if (!createdAddress) {
		throw new Error("Cannot create Address");
	}

	const storeInput: StoreInput = createStoreInput();

	storeInput.addressId.addressId = createdAddress.addressId;

	const createdStore: Store | undefined = await createStore(url, storeInput, []);

	if (!createdStore) {
		throw new Error("Cannot create Store");
	}

	const customerInput: CustomerInput = createCustomerInput();

	customerInput.addressId.addressId = createdAddress.addressId;
	customerInput.storeId.storeId = createdStore.storeId;

	const createdCustomer: Customer | undefined = await createCustomer(url, customerInput, []);

	if (!createdCustomer) {
		throw new Error("Cannot create Customer");
	}

	const languageInput: LanguageInput = createLanguageInput();
	const createdLanguage: Language | undefined = await createLanguage(url, languageInput, []);

	if (!createdLanguage) {
		throw new Error("Cannot create Language");
	}

	const filmInput: FilmInput = createFilmInput();

	filmInput.originalLanguageId!.languageId = createdLanguage.languageId;
	filmInput.languageId.languageId = createdLanguage.languageId;

	const createdFilm: Film | undefined = await createFilm(url, filmInput, []);

	if (!createdFilm) {
		throw new Error("Cannot create Film");
	}

	const inventoryInput: InventoryInput = createInventoryInput();

	inventoryInput.storeId.storeId = createdStore.storeId;
	inventoryInput.filmId.filmId = createdFilm.filmId;

	const createdInventory: Inventory | undefined = await createInventory(url, inventoryInput, []);

	if (!createdInventory) {
		throw new Error("Cannot create Inventory");
	}

	const staffInput: StaffInput = createStaffInput();

	staffInput.addressId.addressId = createdAddress.addressId;
	staffInput.storeId.storeId = createdStore.storeId;

	const createdStaff: Staff | undefined = await createStaff(url, staffInput, []);

	if (!createdStaff) {
		throw new Error("Cannot create Staff");
	}

	const rentalInput: RentalInput = createRentalInput();

	rentalInput.customerId.customerId = createdCustomer.customerId;
	rentalInput.inventoryId.inventoryId = createdInventory.inventoryId;
	rentalInput.staffId.staffId = createdStaff.staffId;

	const createdRental: Rental | undefined = await createRental(url, rentalInput, []);

	if (!createdRental) {
		throw new Error("Cannot create Rental");
	}

	const paymentInput: PaymentInput = createPaymentInput();

	paymentInput.customerId.customerId = createdCustomer.customerId;
	paymentInput.rentalId.rentalId = createdRental.rentalId;
	paymentInput.staffId.staffId = createdStaff.staffId;

	const createdPayment: Payment | undefined = await createPayment(url, paymentInput, []);

	if (!createdPayment) {
		throw new Error("Cannot create Payment");
	}

	const postCreateCount: number = await readPaymentCount(url, []);

	if (!(postCreateCount >= initialCount + 1)) {
		throw new Error("Number of Payment entities should be greater than " + (initialCount + 1));
	}

	const pagedPayment: Payment[] = await readPaymentByPage(url, initialCount, 1, [], []);

	if (!(pagedPayment.length > 0)) {
		throw new Error("Number of Payment entities should be greater than 0");
	}

	const foundPaymentPageFromByCustomerId: Payment[] = await readPaymentByCustomerIdPageFrom(url, { customerId: createdPayment.customerId.customerId }, 1, []);
	const filteredPaymentPageFromByCustomerId: Payment[] = foundPaymentPageFromByCustomerId.filter(entity => {
		return isEqual(entity, createdPayment);
	});

	if (!(filteredPaymentPageFromByCustomerId.length == 1)) {
		throw new Error("Cannot find Payment");
	}

	const changePayment: PaymentInput = copyPaymentInput(createdPayment);

	changePayment.amount = randomFixed(5, 2);

	const updatedPayment: Payment | undefined = await updatePayment(url, changePayment, []);

	if (!updatedPayment) {
		throw new Error("Cannot update Payment");
	}

	const deleted: boolean = await deletePaymentByCustomerId(url, { customerId: createdPayment.customerId.customerId }, []);

	if (!deleted) {
		throw new Error("Cannot delete Payment");
	}

	await deleteRentalByRentalId(url, createdRental.rentalId, []);
	await deleteStaffByStaffId(url, createdStaff.staffId, []);
	await deleteInventoryByInventoryId(url, createdInventory.inventoryId, []);
	await deleteFilmByFilmId(url, createdFilm.filmId, []);
	await deleteLanguageByLanguageId(url, createdLanguage.languageId, []);
	await deleteCustomerByCustomerId(url, createdCustomer.customerId, []);
	await deleteStoreByStoreId(url, createdStore.storeId, []);
	await deleteAddressByAddressId(url, createdAddress.addressId, []);
	await deleteCityByCityId(url, createdCity.cityId, []);
	await deleteCountryByCountryId(url, createdCountry.countryId, []);
}

async function testPaymentByStaffId(url: string) {
	const initialCount: number = await readPaymentCount(url, []);
	const countryInput: CountryInput = createCountryInput();
	const createdCountry: Country | undefined = await createCountry(url, countryInput, []);

	if (!createdCountry) {
		throw new Error("Cannot create Country");
	}

	const cityInput: CityInput = createCityInput();

	cityInput.countryId.countryId = createdCountry.countryId;

	const createdCity: City | undefined = await createCity(url, cityInput, []);

	if (!createdCity) {
		throw new Error("Cannot create City");
	}

	const addressInput: AddressInput = createAddressInput();

	addressInput.cityId.cityId = createdCity.cityId;

	const createdAddress: Address | undefined = await createAddress(url, addressInput, []);

	if (!createdAddress) {
		throw new Error("Cannot create Address");
	}

	const storeInput: StoreInput = createStoreInput();

	storeInput.addressId.addressId = createdAddress.addressId;

	const createdStore: Store | undefined = await createStore(url, storeInput, []);

	if (!createdStore) {
		throw new Error("Cannot create Store");
	}

	const customerInput: CustomerInput = createCustomerInput();

	customerInput.addressId.addressId = createdAddress.addressId;
	customerInput.storeId.storeId = createdStore.storeId;

	const createdCustomer: Customer | undefined = await createCustomer(url, customerInput, []);

	if (!createdCustomer) {
		throw new Error("Cannot create Customer");
	}

	const languageInput: LanguageInput = createLanguageInput();
	const createdLanguage: Language | undefined = await createLanguage(url, languageInput, []);

	if (!createdLanguage) {
		throw new Error("Cannot create Language");
	}

	const filmInput: FilmInput = createFilmInput();

	filmInput.originalLanguageId!.languageId = createdLanguage.languageId;
	filmInput.languageId.languageId = createdLanguage.languageId;

	const createdFilm: Film | undefined = await createFilm(url, filmInput, []);

	if (!createdFilm) {
		throw new Error("Cannot create Film");
	}

	const inventoryInput: InventoryInput = createInventoryInput();

	inventoryInput.storeId.storeId = createdStore.storeId;
	inventoryInput.filmId.filmId = createdFilm.filmId;

	const createdInventory: Inventory | undefined = await createInventory(url, inventoryInput, []);

	if (!createdInventory) {
		throw new Error("Cannot create Inventory");
	}

	const staffInput: StaffInput = createStaffInput();

	staffInput.addressId.addressId = createdAddress.addressId;
	staffInput.storeId.storeId = createdStore.storeId;

	const createdStaff: Staff | undefined = await createStaff(url, staffInput, []);

	if (!createdStaff) {
		throw new Error("Cannot create Staff");
	}

	const rentalInput: RentalInput = createRentalInput();

	rentalInput.customerId.customerId = createdCustomer.customerId;
	rentalInput.inventoryId.inventoryId = createdInventory.inventoryId;
	rentalInput.staffId.staffId = createdStaff.staffId;

	const createdRental: Rental | undefined = await createRental(url, rentalInput, []);

	if (!createdRental) {
		throw new Error("Cannot create Rental");
	}

	const paymentInput: PaymentInput = createPaymentInput();

	paymentInput.customerId.customerId = createdCustomer.customerId;
	paymentInput.rentalId.rentalId = createdRental.rentalId;
	paymentInput.staffId.staffId = createdStaff.staffId;

	const createdPayment: Payment | undefined = await createPayment(url, paymentInput, []);

	if (!createdPayment) {
		throw new Error("Cannot create Payment");
	}

	const postCreateCount: number = await readPaymentCount(url, []);

	if (!(postCreateCount >= initialCount + 1)) {
		throw new Error("Number of Payment entities should be greater than " + (initialCount + 1));
	}

	const pagedPayment: Payment[] = await readPaymentByPage(url, initialCount, 1, [], []);

	if (!(pagedPayment.length > 0)) {
		throw new Error("Number of Payment entities should be greater than 0");
	}

	const foundPaymentPageFromByStaffId: Payment[] = await readPaymentByStaffIdPageFrom(url, { staffId: createdPayment.staffId.staffId }, 1, []);
	const filteredPaymentPageFromByStaffId: Payment[] = foundPaymentPageFromByStaffId.filter(entity => {
		return isEqual(entity, createdPayment);
	});

	if (!(filteredPaymentPageFromByStaffId.length == 1)) {
		throw new Error("Cannot find Payment");
	}

	const changePayment: PaymentInput = copyPaymentInput(createdPayment);

	changePayment.amount = randomFixed(5, 2);

	const updatedPayment: Payment | undefined = await updatePayment(url, changePayment, []);

	if (!updatedPayment) {
		throw new Error("Cannot update Payment");
	}

	const deleted: boolean = await deletePaymentByStaffId(url, { staffId: createdPayment.staffId.staffId }, []);

	if (!deleted) {
		throw new Error("Cannot delete Payment");
	}

	await deleteRentalByRentalId(url, createdRental.rentalId, []);
	await deleteStaffByStaffId(url, createdStaff.staffId, []);
	await deleteInventoryByInventoryId(url, createdInventory.inventoryId, []);
	await deleteFilmByFilmId(url, createdFilm.filmId, []);
	await deleteLanguageByLanguageId(url, createdLanguage.languageId, []);
	await deleteCustomerByCustomerId(url, createdCustomer.customerId, []);
	await deleteStoreByStoreId(url, createdStore.storeId, []);
	await deleteAddressByAddressId(url, createdAddress.addressId, []);
	await deleteCityByCityId(url, createdCity.cityId, []);
	await deleteCountryByCountryId(url, createdCountry.countryId, []);
}

async function testPaymentByRentalId(url: string) {
	const initialCount: number = await readPaymentCount(url, []);
	const countryInput: CountryInput = createCountryInput();
	const createdCountry: Country | undefined = await createCountry(url, countryInput, []);

	if (!createdCountry) {
		throw new Error("Cannot create Country");
	}

	const cityInput: CityInput = createCityInput();

	cityInput.countryId.countryId = createdCountry.countryId;

	const createdCity: City | undefined = await createCity(url, cityInput, []);

	if (!createdCity) {
		throw new Error("Cannot create City");
	}

	const addressInput: AddressInput = createAddressInput();

	addressInput.cityId.cityId = createdCity.cityId;

	const createdAddress: Address | undefined = await createAddress(url, addressInput, []);

	if (!createdAddress) {
		throw new Error("Cannot create Address");
	}

	const storeInput: StoreInput = createStoreInput();

	storeInput.addressId.addressId = createdAddress.addressId;

	const createdStore: Store | undefined = await createStore(url, storeInput, []);

	if (!createdStore) {
		throw new Error("Cannot create Store");
	}

	const customerInput: CustomerInput = createCustomerInput();

	customerInput.addressId.addressId = createdAddress.addressId;
	customerInput.storeId.storeId = createdStore.storeId;

	const createdCustomer: Customer | undefined = await createCustomer(url, customerInput, []);

	if (!createdCustomer) {
		throw new Error("Cannot create Customer");
	}

	const languageInput: LanguageInput = createLanguageInput();
	const createdLanguage: Language | undefined = await createLanguage(url, languageInput, []);

	if (!createdLanguage) {
		throw new Error("Cannot create Language");
	}

	const filmInput: FilmInput = createFilmInput();

	filmInput.originalLanguageId!.languageId = createdLanguage.languageId;
	filmInput.languageId.languageId = createdLanguage.languageId;

	const createdFilm: Film | undefined = await createFilm(url, filmInput, []);

	if (!createdFilm) {
		throw new Error("Cannot create Film");
	}

	const inventoryInput: InventoryInput = createInventoryInput();

	inventoryInput.storeId.storeId = createdStore.storeId;
	inventoryInput.filmId.filmId = createdFilm.filmId;

	const createdInventory: Inventory | undefined = await createInventory(url, inventoryInput, []);

	if (!createdInventory) {
		throw new Error("Cannot create Inventory");
	}

	const staffInput: StaffInput = createStaffInput();

	staffInput.addressId.addressId = createdAddress.addressId;
	staffInput.storeId.storeId = createdStore.storeId;

	const createdStaff: Staff | undefined = await createStaff(url, staffInput, []);

	if (!createdStaff) {
		throw new Error("Cannot create Staff");
	}

	const rentalInput: RentalInput = createRentalInput();

	rentalInput.customerId.customerId = createdCustomer.customerId;
	rentalInput.inventoryId.inventoryId = createdInventory.inventoryId;
	rentalInput.staffId.staffId = createdStaff.staffId;

	const createdRental: Rental | undefined = await createRental(url, rentalInput, []);

	if (!createdRental) {
		throw new Error("Cannot create Rental");
	}

	const paymentInput: PaymentInput = createPaymentInput();

	paymentInput.customerId.customerId = createdCustomer.customerId;
	paymentInput.rentalId.rentalId = createdRental.rentalId;
	paymentInput.staffId.staffId = createdStaff.staffId;

	const createdPayment: Payment | undefined = await createPayment(url, paymentInput, []);

	if (!createdPayment) {
		throw new Error("Cannot create Payment");
	}

	const postCreateCount: number = await readPaymentCount(url, []);

	if (!(postCreateCount >= initialCount + 1)) {
		throw new Error("Number of Payment entities should be greater than " + (initialCount + 1));
	}

	const pagedPayment: Payment[] = await readPaymentByPage(url, initialCount, 1, [], []);

	if (!(pagedPayment.length > 0)) {
		throw new Error("Number of Payment entities should be greater than 0");
	}

	const foundPaymentPageFromByRentalId: Payment[] = await readPaymentByRentalIdPageFrom(url, { rentalId: createdPayment.rentalId.rentalId }, 1, []);
	const filteredPaymentPageFromByRentalId: Payment[] = foundPaymentPageFromByRentalId.filter(entity => {
		return isEqual(entity, createdPayment);
	});

	if (!(filteredPaymentPageFromByRentalId.length == 1)) {
		throw new Error("Cannot find Payment");
	}

	const changePayment: PaymentInput = copyPaymentInput(createdPayment);

	changePayment.amount = randomFixed(5, 2);

	const updatedPayment: Payment | undefined = await updatePayment(url, changePayment, []);

	if (!updatedPayment) {
		throw new Error("Cannot update Payment");
	}

	const deleted: boolean = await deletePaymentByRentalId(url, { rentalId: createdPayment.rentalId.rentalId }, []);

	if (!deleted) {
		throw new Error("Cannot delete Payment");
	}

	await deleteRentalByRentalId(url, createdRental.rentalId, []);
	await deleteStaffByStaffId(url, createdStaff.staffId, []);
	await deleteInventoryByInventoryId(url, createdInventory.inventoryId, []);
	await deleteFilmByFilmId(url, createdFilm.filmId, []);
	await deleteLanguageByLanguageId(url, createdLanguage.languageId, []);
	await deleteCustomerByCustomerId(url, createdCustomer.customerId, []);
	await deleteStoreByStoreId(url, createdStore.storeId, []);
	await deleteAddressByAddressId(url, createdAddress.addressId, []);
	await deleteCityByCityId(url, createdCity.cityId, []);
	await deleteCountryByCountryId(url, createdCountry.countryId, []);
}

async function testRentalByRentalId(url: string) {
	const initialCount: number = await readRentalCount(url, []);
	const countryInput: CountryInput = createCountryInput();
	const createdCountry: Country | undefined = await createCountry(url, countryInput, []);

	if (!createdCountry) {
		throw new Error("Cannot create Country");
	}

	const cityInput: CityInput = createCityInput();

	cityInput.countryId.countryId = createdCountry.countryId;

	const createdCity: City | undefined = await createCity(url, cityInput, []);

	if (!createdCity) {
		throw new Error("Cannot create City");
	}

	const addressInput: AddressInput = createAddressInput();

	addressInput.cityId.cityId = createdCity.cityId;

	const createdAddress: Address | undefined = await createAddress(url, addressInput, []);

	if (!createdAddress) {
		throw new Error("Cannot create Address");
	}

	const storeInput: StoreInput = createStoreInput();

	storeInput.addressId.addressId = createdAddress.addressId;

	const createdStore: Store | undefined = await createStore(url, storeInput, []);

	if (!createdStore) {
		throw new Error("Cannot create Store");
	}

	const customerInput: CustomerInput = createCustomerInput();

	customerInput.addressId.addressId = createdAddress.addressId;
	customerInput.storeId.storeId = createdStore.storeId;

	const createdCustomer: Customer | undefined = await createCustomer(url, customerInput, []);

	if (!createdCustomer) {
		throw new Error("Cannot create Customer");
	}

	const languageInput: LanguageInput = createLanguageInput();
	const createdLanguage: Language | undefined = await createLanguage(url, languageInput, []);

	if (!createdLanguage) {
		throw new Error("Cannot create Language");
	}

	const filmInput: FilmInput = createFilmInput();

	filmInput.originalLanguageId!.languageId = createdLanguage.languageId;
	filmInput.languageId.languageId = createdLanguage.languageId;

	const createdFilm: Film | undefined = await createFilm(url, filmInput, []);

	if (!createdFilm) {
		throw new Error("Cannot create Film");
	}

	const inventoryInput: InventoryInput = createInventoryInput();

	inventoryInput.storeId.storeId = createdStore.storeId;
	inventoryInput.filmId.filmId = createdFilm.filmId;

	const createdInventory: Inventory | undefined = await createInventory(url, inventoryInput, []);

	if (!createdInventory) {
		throw new Error("Cannot create Inventory");
	}

	const staffInput: StaffInput = createStaffInput();

	staffInput.addressId.addressId = createdAddress.addressId;
	staffInput.storeId.storeId = createdStore.storeId;

	const createdStaff: Staff | undefined = await createStaff(url, staffInput, []);

	if (!createdStaff) {
		throw new Error("Cannot create Staff");
	}

	const rentalInput: RentalInput = createRentalInput();

	rentalInput.customerId.customerId = createdCustomer.customerId;
	rentalInput.inventoryId.inventoryId = createdInventory.inventoryId;
	rentalInput.staffId.staffId = createdStaff.staffId;

	const createdRental: Rental | undefined = await createRental(url, rentalInput, []);

	if (!createdRental) {
		throw new Error("Cannot create Rental");
	}

	const postCreateCount: number = await readRentalCount(url, []);

	if (!(postCreateCount >= initialCount + 1)) {
		throw new Error("Number of Rental entities should be greater than " + (initialCount + 1));
	}

	const pagedRental: Rental[] = await readRentalByPage(url, initialCount, 1, [], []);

	if (!(pagedRental.length > 0)) {
		throw new Error("Number of Rental entities should be greater than 0");
	}

	const foundRentalByRentalId: Rental | undefined = await readRentalByRentalId(url, createdRental.rentalId, []);

	if (!foundRentalByRentalId) {
		throw new Error("Cannot find Rental");
	}

	if (!isEqual(foundRentalByRentalId, createdRental)) {
		throw new Error("Cannot find Rental");
	}

	const changeRental: RentalInput = copyRentalInput(createdRental);
	const updatedRental: Rental | undefined = await updateRental(url, changeRental, []);

	if (!updatedRental) {
		throw new Error("Cannot update Rental");
	}

	if (!isEqual(createdRental, updatedRental)) {
		throw new Error("Update failed for Rental");
	}

	const deleted: boolean = await deleteRentalByRentalId(url, createdRental.rentalId, []);

	if (!deleted) {
		throw new Error("Cannot delete Rental");
	}

	await deleteStaffByStaffId(url, createdStaff.staffId, []);
	await deleteInventoryByInventoryId(url, createdInventory.inventoryId, []);
	await deleteFilmByFilmId(url, createdFilm.filmId, []);
	await deleteLanguageByLanguageId(url, createdLanguage.languageId, []);
	await deleteCustomerByCustomerId(url, createdCustomer.customerId, []);
	await deleteStoreByStoreId(url, createdStore.storeId, []);
	await deleteAddressByAddressId(url, createdAddress.addressId, []);
	await deleteCityByCityId(url, createdCity.cityId, []);
	await deleteCountryByCountryId(url, createdCountry.countryId, []);
}

async function testRentalByRentalDateInventoryIdCustomerId(url: string) {
	const initialCount: number = await readRentalCount(url, []);
	const countryInput: CountryInput = createCountryInput();
	const createdCountry: Country | undefined = await createCountry(url, countryInput, []);

	if (!createdCountry) {
		throw new Error("Cannot create Country");
	}

	const cityInput: CityInput = createCityInput();

	cityInput.countryId.countryId = createdCountry.countryId;

	const createdCity: City | undefined = await createCity(url, cityInput, []);

	if (!createdCity) {
		throw new Error("Cannot create City");
	}

	const addressInput: AddressInput = createAddressInput();

	addressInput.cityId.cityId = createdCity.cityId;

	const createdAddress: Address | undefined = await createAddress(url, addressInput, []);

	if (!createdAddress) {
		throw new Error("Cannot create Address");
	}

	const storeInput: StoreInput = createStoreInput();

	storeInput.addressId.addressId = createdAddress.addressId;

	const createdStore: Store | undefined = await createStore(url, storeInput, []);

	if (!createdStore) {
		throw new Error("Cannot create Store");
	}

	const customerInput: CustomerInput = createCustomerInput();

	customerInput.addressId.addressId = createdAddress.addressId;
	customerInput.storeId.storeId = createdStore.storeId;

	const createdCustomer: Customer | undefined = await createCustomer(url, customerInput, []);

	if (!createdCustomer) {
		throw new Error("Cannot create Customer");
	}

	const languageInput: LanguageInput = createLanguageInput();
	const createdLanguage: Language | undefined = await createLanguage(url, languageInput, []);

	if (!createdLanguage) {
		throw new Error("Cannot create Language");
	}

	const filmInput: FilmInput = createFilmInput();

	filmInput.originalLanguageId!.languageId = createdLanguage.languageId;
	filmInput.languageId.languageId = createdLanguage.languageId;

	const createdFilm: Film | undefined = await createFilm(url, filmInput, []);

	if (!createdFilm) {
		throw new Error("Cannot create Film");
	}

	const inventoryInput: InventoryInput = createInventoryInput();

	inventoryInput.storeId.storeId = createdStore.storeId;
	inventoryInput.filmId.filmId = createdFilm.filmId;

	const createdInventory: Inventory | undefined = await createInventory(url, inventoryInput, []);

	if (!createdInventory) {
		throw new Error("Cannot create Inventory");
	}

	const staffInput: StaffInput = createStaffInput();

	staffInput.addressId.addressId = createdAddress.addressId;
	staffInput.storeId.storeId = createdStore.storeId;

	const createdStaff: Staff | undefined = await createStaff(url, staffInput, []);

	if (!createdStaff) {
		throw new Error("Cannot create Staff");
	}

	const rentalInput: RentalInput = createRentalInput();

	rentalInput.customerId.customerId = createdCustomer.customerId;
	rentalInput.inventoryId.inventoryId = createdInventory.inventoryId;
	rentalInput.staffId.staffId = createdStaff.staffId;

	const createdRental: Rental | undefined = await createRental(url, rentalInput, []);

	if (!createdRental) {
		throw new Error("Cannot create Rental");
	}

	const postCreateCount: number = await readRentalCount(url, []);

	if (!(postCreateCount >= initialCount + 1)) {
		throw new Error("Number of Rental entities should be greater than " + (initialCount + 1));
	}

	const pagedRental: Rental[] = await readRentalByPage(url, initialCount, 1, [], []);

	if (!(pagedRental.length > 0)) {
		throw new Error("Number of Rental entities should be greater than 0");
	}

	const foundRentalByRentalDateInventoryIdCustomerId: Rental | undefined = await readRentalByRentalDateInventoryIdCustomerId(url, createdRental.rentalDate, { inventoryId: createdRental.inventoryId.inventoryId }, { customerId: createdRental.customerId.customerId }, []);

	if (!foundRentalByRentalDateInventoryIdCustomerId) {
		throw new Error("Cannot find Rental");
	}

	if (!isEqual(foundRentalByRentalDateInventoryIdCustomerId, createdRental)) {
		throw new Error("Cannot find Rental");
	}

	const changeRental: RentalInput = copyRentalInput(createdRental);
	const updatedRental: Rental | undefined = await updateRental(url, changeRental, []);

	if (!updatedRental) {
		throw new Error("Cannot update Rental");
	}

	if (!isEqual(createdRental, updatedRental)) {
		throw new Error("Update failed for Rental");
	}

	const deleted: boolean = await deleteRentalByRentalDateInventoryIdCustomerId(url, createdRental.rentalDate, { inventoryId: createdRental.inventoryId.inventoryId }, { customerId: createdRental.customerId.customerId }, []);

	if (!deleted) {
		throw new Error("Cannot delete Rental");
	}

	await deleteStaffByStaffId(url, createdStaff.staffId, []);
	await deleteInventoryByInventoryId(url, createdInventory.inventoryId, []);
	await deleteFilmByFilmId(url, createdFilm.filmId, []);
	await deleteLanguageByLanguageId(url, createdLanguage.languageId, []);
	await deleteCustomerByCustomerId(url, createdCustomer.customerId, []);
	await deleteStoreByStoreId(url, createdStore.storeId, []);
	await deleteAddressByAddressId(url, createdAddress.addressId, []);
	await deleteCityByCityId(url, createdCity.cityId, []);
	await deleteCountryByCountryId(url, createdCountry.countryId, []);
}

async function testRentalByInventoryId(url: string) {
	const initialCount: number = await readRentalCount(url, []);
	const countryInput: CountryInput = createCountryInput();
	const createdCountry: Country | undefined = await createCountry(url, countryInput, []);

	if (!createdCountry) {
		throw new Error("Cannot create Country");
	}

	const cityInput: CityInput = createCityInput();

	cityInput.countryId.countryId = createdCountry.countryId;

	const createdCity: City | undefined = await createCity(url, cityInput, []);

	if (!createdCity) {
		throw new Error("Cannot create City");
	}

	const addressInput: AddressInput = createAddressInput();

	addressInput.cityId.cityId = createdCity.cityId;

	const createdAddress: Address | undefined = await createAddress(url, addressInput, []);

	if (!createdAddress) {
		throw new Error("Cannot create Address");
	}

	const storeInput: StoreInput = createStoreInput();

	storeInput.addressId.addressId = createdAddress.addressId;

	const createdStore: Store | undefined = await createStore(url, storeInput, []);

	if (!createdStore) {
		throw new Error("Cannot create Store");
	}

	const customerInput: CustomerInput = createCustomerInput();

	customerInput.addressId.addressId = createdAddress.addressId;
	customerInput.storeId.storeId = createdStore.storeId;

	const createdCustomer: Customer | undefined = await createCustomer(url, customerInput, []);

	if (!createdCustomer) {
		throw new Error("Cannot create Customer");
	}

	const languageInput: LanguageInput = createLanguageInput();
	const createdLanguage: Language | undefined = await createLanguage(url, languageInput, []);

	if (!createdLanguage) {
		throw new Error("Cannot create Language");
	}

	const filmInput: FilmInput = createFilmInput();

	filmInput.originalLanguageId!.languageId = createdLanguage.languageId;
	filmInput.languageId.languageId = createdLanguage.languageId;

	const createdFilm: Film | undefined = await createFilm(url, filmInput, []);

	if (!createdFilm) {
		throw new Error("Cannot create Film");
	}

	const inventoryInput: InventoryInput = createInventoryInput();

	inventoryInput.storeId.storeId = createdStore.storeId;
	inventoryInput.filmId.filmId = createdFilm.filmId;

	const createdInventory: Inventory | undefined = await createInventory(url, inventoryInput, []);

	if (!createdInventory) {
		throw new Error("Cannot create Inventory");
	}

	const staffInput: StaffInput = createStaffInput();

	staffInput.addressId.addressId = createdAddress.addressId;
	staffInput.storeId.storeId = createdStore.storeId;

	const createdStaff: Staff | undefined = await createStaff(url, staffInput, []);

	if (!createdStaff) {
		throw new Error("Cannot create Staff");
	}

	const rentalInput: RentalInput = createRentalInput();

	rentalInput.customerId.customerId = createdCustomer.customerId;
	rentalInput.inventoryId.inventoryId = createdInventory.inventoryId;
	rentalInput.staffId.staffId = createdStaff.staffId;

	const createdRental: Rental | undefined = await createRental(url, rentalInput, []);

	if (!createdRental) {
		throw new Error("Cannot create Rental");
	}

	const postCreateCount: number = await readRentalCount(url, []);

	if (!(postCreateCount >= initialCount + 1)) {
		throw new Error("Number of Rental entities should be greater than " + (initialCount + 1));
	}

	const pagedRental: Rental[] = await readRentalByPage(url, initialCount, 1, [], []);

	if (!(pagedRental.length > 0)) {
		throw new Error("Number of Rental entities should be greater than 0");
	}

	const foundRentalPageFromByInventoryId: Rental[] = await readRentalByInventoryIdPageFrom(url, { inventoryId: createdRental.inventoryId.inventoryId }, 1, []);
	const filteredRentalPageFromByInventoryId: Rental[] = foundRentalPageFromByInventoryId.filter(entity => {
		return isEqual(entity, createdRental);
	});

	if (!(filteredRentalPageFromByInventoryId.length == 1)) {
		throw new Error("Cannot find Rental");
	}

	const changeRental: RentalInput = copyRentalInput(createdRental);
	const updatedRental: Rental | undefined = await updateRental(url, changeRental, []);

	if (!updatedRental) {
		throw new Error("Cannot update Rental");
	}

	if (!isEqual(createdRental, updatedRental)) {
		throw new Error("Update failed for Rental");
	}

	const deleted: boolean = await deleteRentalByInventoryId(url, { inventoryId: createdRental.inventoryId.inventoryId }, []);

	if (!deleted) {
		throw new Error("Cannot delete Rental");
	}

	await deleteStaffByStaffId(url, createdStaff.staffId, []);
	await deleteInventoryByInventoryId(url, createdInventory.inventoryId, []);
	await deleteFilmByFilmId(url, createdFilm.filmId, []);
	await deleteLanguageByLanguageId(url, createdLanguage.languageId, []);
	await deleteCustomerByCustomerId(url, createdCustomer.customerId, []);
	await deleteStoreByStoreId(url, createdStore.storeId, []);
	await deleteAddressByAddressId(url, createdAddress.addressId, []);
	await deleteCityByCityId(url, createdCity.cityId, []);
	await deleteCountryByCountryId(url, createdCountry.countryId, []);
}

async function testRentalByCustomerId(url: string) {
	const initialCount: number = await readRentalCount(url, []);
	const countryInput: CountryInput = createCountryInput();
	const createdCountry: Country | undefined = await createCountry(url, countryInput, []);

	if (!createdCountry) {
		throw new Error("Cannot create Country");
	}

	const cityInput: CityInput = createCityInput();

	cityInput.countryId.countryId = createdCountry.countryId;

	const createdCity: City | undefined = await createCity(url, cityInput, []);

	if (!createdCity) {
		throw new Error("Cannot create City");
	}

	const addressInput: AddressInput = createAddressInput();

	addressInput.cityId.cityId = createdCity.cityId;

	const createdAddress: Address | undefined = await createAddress(url, addressInput, []);

	if (!createdAddress) {
		throw new Error("Cannot create Address");
	}

	const storeInput: StoreInput = createStoreInput();

	storeInput.addressId.addressId = createdAddress.addressId;

	const createdStore: Store | undefined = await createStore(url, storeInput, []);

	if (!createdStore) {
		throw new Error("Cannot create Store");
	}

	const customerInput: CustomerInput = createCustomerInput();

	customerInput.addressId.addressId = createdAddress.addressId;
	customerInput.storeId.storeId = createdStore.storeId;

	const createdCustomer: Customer | undefined = await createCustomer(url, customerInput, []);

	if (!createdCustomer) {
		throw new Error("Cannot create Customer");
	}

	const languageInput: LanguageInput = createLanguageInput();
	const createdLanguage: Language | undefined = await createLanguage(url, languageInput, []);

	if (!createdLanguage) {
		throw new Error("Cannot create Language");
	}

	const filmInput: FilmInput = createFilmInput();

	filmInput.originalLanguageId!.languageId = createdLanguage.languageId;
	filmInput.languageId.languageId = createdLanguage.languageId;

	const createdFilm: Film | undefined = await createFilm(url, filmInput, []);

	if (!createdFilm) {
		throw new Error("Cannot create Film");
	}

	const inventoryInput: InventoryInput = createInventoryInput();

	inventoryInput.storeId.storeId = createdStore.storeId;
	inventoryInput.filmId.filmId = createdFilm.filmId;

	const createdInventory: Inventory | undefined = await createInventory(url, inventoryInput, []);

	if (!createdInventory) {
		throw new Error("Cannot create Inventory");
	}

	const staffInput: StaffInput = createStaffInput();

	staffInput.addressId.addressId = createdAddress.addressId;
	staffInput.storeId.storeId = createdStore.storeId;

	const createdStaff: Staff | undefined = await createStaff(url, staffInput, []);

	if (!createdStaff) {
		throw new Error("Cannot create Staff");
	}

	const rentalInput: RentalInput = createRentalInput();

	rentalInput.customerId.customerId = createdCustomer.customerId;
	rentalInput.inventoryId.inventoryId = createdInventory.inventoryId;
	rentalInput.staffId.staffId = createdStaff.staffId;

	const createdRental: Rental | undefined = await createRental(url, rentalInput, []);

	if (!createdRental) {
		throw new Error("Cannot create Rental");
	}

	const postCreateCount: number = await readRentalCount(url, []);

	if (!(postCreateCount >= initialCount + 1)) {
		throw new Error("Number of Rental entities should be greater than " + (initialCount + 1));
	}

	const pagedRental: Rental[] = await readRentalByPage(url, initialCount, 1, [], []);

	if (!(pagedRental.length > 0)) {
		throw new Error("Number of Rental entities should be greater than 0");
	}

	const foundRentalPageFromByCustomerId: Rental[] = await readRentalByCustomerIdPageFrom(url, { customerId: createdRental.customerId.customerId }, 1, []);
	const filteredRentalPageFromByCustomerId: Rental[] = foundRentalPageFromByCustomerId.filter(entity => {
		return isEqual(entity, createdRental);
	});

	if (!(filteredRentalPageFromByCustomerId.length == 1)) {
		throw new Error("Cannot find Rental");
	}

	const changeRental: RentalInput = copyRentalInput(createdRental);
	const updatedRental: Rental | undefined = await updateRental(url, changeRental, []);

	if (!updatedRental) {
		throw new Error("Cannot update Rental");
	}

	if (!isEqual(createdRental, updatedRental)) {
		throw new Error("Update failed for Rental");
	}

	const deleted: boolean = await deleteRentalByCustomerId(url, { customerId: createdRental.customerId.customerId }, []);

	if (!deleted) {
		throw new Error("Cannot delete Rental");
	}

	await deleteStaffByStaffId(url, createdStaff.staffId, []);
	await deleteInventoryByInventoryId(url, createdInventory.inventoryId, []);
	await deleteFilmByFilmId(url, createdFilm.filmId, []);
	await deleteLanguageByLanguageId(url, createdLanguage.languageId, []);
	await deleteCustomerByCustomerId(url, createdCustomer.customerId, []);
	await deleteStoreByStoreId(url, createdStore.storeId, []);
	await deleteAddressByAddressId(url, createdAddress.addressId, []);
	await deleteCityByCityId(url, createdCity.cityId, []);
	await deleteCountryByCountryId(url, createdCountry.countryId, []);
}

async function testRentalByStaffId(url: string) {
	const initialCount: number = await readRentalCount(url, []);
	const countryInput: CountryInput = createCountryInput();
	const createdCountry: Country | undefined = await createCountry(url, countryInput, []);

	if (!createdCountry) {
		throw new Error("Cannot create Country");
	}

	const cityInput: CityInput = createCityInput();

	cityInput.countryId.countryId = createdCountry.countryId;

	const createdCity: City | undefined = await createCity(url, cityInput, []);

	if (!createdCity) {
		throw new Error("Cannot create City");
	}

	const addressInput: AddressInput = createAddressInput();

	addressInput.cityId.cityId = createdCity.cityId;

	const createdAddress: Address | undefined = await createAddress(url, addressInput, []);

	if (!createdAddress) {
		throw new Error("Cannot create Address");
	}

	const storeInput: StoreInput = createStoreInput();

	storeInput.addressId.addressId = createdAddress.addressId;

	const createdStore: Store | undefined = await createStore(url, storeInput, []);

	if (!createdStore) {
		throw new Error("Cannot create Store");
	}

	const customerInput: CustomerInput = createCustomerInput();

	customerInput.addressId.addressId = createdAddress.addressId;
	customerInput.storeId.storeId = createdStore.storeId;

	const createdCustomer: Customer | undefined = await createCustomer(url, customerInput, []);

	if (!createdCustomer) {
		throw new Error("Cannot create Customer");
	}

	const languageInput: LanguageInput = createLanguageInput();
	const createdLanguage: Language | undefined = await createLanguage(url, languageInput, []);

	if (!createdLanguage) {
		throw new Error("Cannot create Language");
	}

	const filmInput: FilmInput = createFilmInput();

	filmInput.originalLanguageId!.languageId = createdLanguage.languageId;
	filmInput.languageId.languageId = createdLanguage.languageId;

	const createdFilm: Film | undefined = await createFilm(url, filmInput, []);

	if (!createdFilm) {
		throw new Error("Cannot create Film");
	}

	const inventoryInput: InventoryInput = createInventoryInput();

	inventoryInput.storeId.storeId = createdStore.storeId;
	inventoryInput.filmId.filmId = createdFilm.filmId;

	const createdInventory: Inventory | undefined = await createInventory(url, inventoryInput, []);

	if (!createdInventory) {
		throw new Error("Cannot create Inventory");
	}

	const staffInput: StaffInput = createStaffInput();

	staffInput.addressId.addressId = createdAddress.addressId;
	staffInput.storeId.storeId = createdStore.storeId;

	const createdStaff: Staff | undefined = await createStaff(url, staffInput, []);

	if (!createdStaff) {
		throw new Error("Cannot create Staff");
	}

	const rentalInput: RentalInput = createRentalInput();

	rentalInput.customerId.customerId = createdCustomer.customerId;
	rentalInput.inventoryId.inventoryId = createdInventory.inventoryId;
	rentalInput.staffId.staffId = createdStaff.staffId;

	const createdRental: Rental | undefined = await createRental(url, rentalInput, []);

	if (!createdRental) {
		throw new Error("Cannot create Rental");
	}

	const postCreateCount: number = await readRentalCount(url, []);

	if (!(postCreateCount >= initialCount + 1)) {
		throw new Error("Number of Rental entities should be greater than " + (initialCount + 1));
	}

	const pagedRental: Rental[] = await readRentalByPage(url, initialCount, 1, [], []);

	if (!(pagedRental.length > 0)) {
		throw new Error("Number of Rental entities should be greater than 0");
	}

	const foundRentalPageFromByStaffId: Rental[] = await readRentalByStaffIdPageFrom(url, { staffId: createdRental.staffId.staffId }, 1, []);
	const filteredRentalPageFromByStaffId: Rental[] = foundRentalPageFromByStaffId.filter(entity => {
		return isEqual(entity, createdRental);
	});

	if (!(filteredRentalPageFromByStaffId.length == 1)) {
		throw new Error("Cannot find Rental");
	}

	const changeRental: RentalInput = copyRentalInput(createdRental);
	const updatedRental: Rental | undefined = await updateRental(url, changeRental, []);

	if (!updatedRental) {
		throw new Error("Cannot update Rental");
	}

	if (!isEqual(createdRental, updatedRental)) {
		throw new Error("Update failed for Rental");
	}

	const deleted: boolean = await deleteRentalByStaffId(url, { staffId: createdRental.staffId.staffId }, []);

	if (!deleted) {
		throw new Error("Cannot delete Rental");
	}

	await deleteStaffByStaffId(url, createdStaff.staffId, []);
	await deleteInventoryByInventoryId(url, createdInventory.inventoryId, []);
	await deleteFilmByFilmId(url, createdFilm.filmId, []);
	await deleteLanguageByLanguageId(url, createdLanguage.languageId, []);
	await deleteCustomerByCustomerId(url, createdCustomer.customerId, []);
	await deleteStoreByStoreId(url, createdStore.storeId, []);
	await deleteAddressByAddressId(url, createdAddress.addressId, []);
	await deleteCityByCityId(url, createdCity.cityId, []);
	await deleteCountryByCountryId(url, createdCountry.countryId, []);
}

async function testStoreByStoreId(url: string) {
	const initialCount: number = await readStoreCount(url, []);
	const countryInput: CountryInput = createCountryInput();
	const createdCountry: Country | undefined = await createCountry(url, countryInput, []);

	if (!createdCountry) {
		throw new Error("Cannot create Country");
	}

	const cityInput: CityInput = createCityInput();

	cityInput.countryId.countryId = createdCountry.countryId;

	const createdCity: City | undefined = await createCity(url, cityInput, []);

	if (!createdCity) {
		throw new Error("Cannot create City");
	}

	const addressInput: AddressInput = createAddressInput();

	addressInput.cityId.cityId = createdCity.cityId;

	const createdAddress: Address | undefined = await createAddress(url, addressInput, []);

	if (!createdAddress) {
		throw new Error("Cannot create Address");
	}

	const storeInput: StoreInput = createStoreInput();

	storeInput.addressId.addressId = createdAddress.addressId;

	const createdStore: Store | undefined = await createStore(url, storeInput, []);

	if (!createdStore) {
		throw new Error("Cannot create Store");
	}

	const postCreateCount: number = await readStoreCount(url, []);

	if (!(postCreateCount >= initialCount + 1)) {
		throw new Error("Number of Store entities should be greater than " + (initialCount + 1));
	}

	const pagedStore: Store[] = await readStoreByPage(url, initialCount, 1, [], []);

	if (!(pagedStore.length > 0)) {
		throw new Error("Number of Store entities should be greater than 0");
	}

	const foundStoreByStoreId: Store | undefined = await readStoreByStoreId(url, createdStore.storeId, []);

	if (!foundStoreByStoreId) {
		throw new Error("Cannot find Store");
	}

	if (!isEqual(foundStoreByStoreId, createdStore)) {
		throw new Error("Cannot find Store");
	}

	const changeStore: StoreInput = copyStoreInput(createdStore);
	const updatedStore: Store | undefined = await updateStore(url, changeStore, []);

	if (!updatedStore) {
		throw new Error("Cannot update Store");
	}

	if (!isEqual(createdStore, updatedStore)) {
		throw new Error("Update failed for Store");
	}

	const deleted: boolean = await deleteStoreByStoreId(url, createdStore.storeId, []);

	if (!deleted) {
		throw new Error("Cannot delete Store");
	}

	await deleteAddressByAddressId(url, createdAddress.addressId, []);
	await deleteCityByCityId(url, createdCity.cityId, []);
	await deleteCountryByCountryId(url, createdCountry.countryId, []);
}

async function testStoreByAddressId(url: string) {
	const initialCount: number = await readStoreCount(url, []);
	const countryInput: CountryInput = createCountryInput();
	const createdCountry: Country | undefined = await createCountry(url, countryInput, []);

	if (!createdCountry) {
		throw new Error("Cannot create Country");
	}

	const cityInput: CityInput = createCityInput();

	cityInput.countryId.countryId = createdCountry.countryId;

	const createdCity: City | undefined = await createCity(url, cityInput, []);

	if (!createdCity) {
		throw new Error("Cannot create City");
	}

	const addressInput: AddressInput = createAddressInput();

	addressInput.cityId.cityId = createdCity.cityId;

	const createdAddress: Address | undefined = await createAddress(url, addressInput, []);

	if (!createdAddress) {
		throw new Error("Cannot create Address");
	}

	const storeInput: StoreInput = createStoreInput();

	storeInput.addressId.addressId = createdAddress.addressId;

	const createdStore: Store | undefined = await createStore(url, storeInput, []);

	if (!createdStore) {
		throw new Error("Cannot create Store");
	}

	const postCreateCount: number = await readStoreCount(url, []);

	if (!(postCreateCount >= initialCount + 1)) {
		throw new Error("Number of Store entities should be greater than " + (initialCount + 1));
	}

	const pagedStore: Store[] = await readStoreByPage(url, initialCount, 1, [], []);

	if (!(pagedStore.length > 0)) {
		throw new Error("Number of Store entities should be greater than 0");
	}

	const foundStorePageFromByAddressId: Store[] = await readStoreByAddressIdPageFrom(url, { addressId: createdStore.addressId.addressId }, 1, []);
	const filteredStorePageFromByAddressId: Store[] = foundStorePageFromByAddressId.filter(entity => {
		return isEqual(entity, createdStore);
	});

	if (!(filteredStorePageFromByAddressId.length == 1)) {
		throw new Error("Cannot find Store");
	}

	const changeStore: StoreInput = copyStoreInput(createdStore);
	const updatedStore: Store | undefined = await updateStore(url, changeStore, []);

	if (!updatedStore) {
		throw new Error("Cannot update Store");
	}

	if (!isEqual(createdStore, updatedStore)) {
		throw new Error("Update failed for Store");
	}

	const deleted: boolean = await deleteStoreByAddressId(url, { addressId: createdStore.addressId.addressId }, []);

	if (!deleted) {
		throw new Error("Cannot delete Store");
	}

	await deleteAddressByAddressId(url, createdAddress.addressId, []);
	await deleteCityByCityId(url, createdCity.cityId, []);
	await deleteCountryByCountryId(url, createdCountry.countryId, []);
}

type APIFunction = (url: string) => Promise<void>;

const apiFunctions: APIFunction[] = [
	testActorByActorId,
	testActorByLastName,
	testAddressByAddressId,
	testAddressByCityId,
	testCategoryByCategoryId,
	testCityByCityId,
	testCityByCountryId,
	testCountryByCountryId,
	testCustomerByCustomerId,
	testCustomerByAddressId,
	testCustomerByStoreId,
	testCustomerByLastName,
	testFilmByFilmId,
	testFilmByFulltext,
	testFilmByLanguageId,
	testFilmByTitle,
	testFilmActorByActorIdFilmId,
	testFilmActorByActorId,
	testFilmActorByFilmId,
	testFilmCategoryByFilmIdCategoryId,
	testFilmCategoryByCategoryId,
	testFilmCategoryByFilmId,
	testInventoryByInventoryId,
	testInventoryByFilmId,
	testInventoryByStoreId,
	testInventoryByStoreIdFilmId,
	testLanguageByLanguageId,
	testPaymentByPaymentId,
	testPaymentByCustomerId,
	testPaymentByStaffId,
	testPaymentByRentalId,
	testRentalByRentalId,
	testRentalByRentalDateInventoryIdCustomerId,
	testRentalByInventoryId,
	testRentalByCustomerId,
	testRentalByStaffId,
	testStoreByStoreId,
	testStoreByAddressId
];
const url: string = "http://127.0.0.1:6080/api";

try {
	for (const apiFunction of apiFunctions) {
		console.log(`Calling ${apiFunction.name}`);
		await apiFunction(url);
	}

	console.log("\nNo API Errors");
}
catch (e: any) {
	console.log("API Error:" + e.message);
}

