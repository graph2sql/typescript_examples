import { afterAll, beforeAll, describe, expect, test } from '@jest/globals';
import http from 'http';
import { isEqual } from 'es-toolkit';

import { Actor, ActorInput, Address, AddressInput, Category, CategoryInput, City, CityInput, Country, CountryInput, Customer, CustomerInput, Film, FilmActor, FilmActorInput, FilmCategory, FilmCategoryInput, FilmInput, FilmText, FilmTextInput, Inventory, InventoryInput, Language, LanguageInput, Payment, PaymentInput, Rental, RentalInput, Staff, StaffInput, Store, StoreInput } from '../model/GraphQLModel.js';
import { createActor, createAddress, createCategory, createCity, createCountry, createCustomer, createFilm, createFilmActor, createFilmCategory, createFilmText, createInventory, createLanguage, createPayment, createRental, createStaff, createStore, deleteActorByActorId, deleteActorByLastName, deleteAddressByAddressId, deleteAddressByCityId, deleteCategoryByCategoryId, deleteCityByCityId, deleteCityByCountryId, deleteCountryByCountryId, deleteCustomerByAddressId, deleteCustomerByCustomerId, deleteCustomerByLastName, deleteCustomerByStoreId, deleteFilmActorByActorId, deleteFilmActorByActorIdFilmId, deleteFilmActorByFilmId, deleteFilmByFilmId, deleteFilmByLanguageId, deleteFilmByOriginalLanguageId, deleteFilmByTitle, deleteFilmCategoryByCategoryId, deleteFilmCategoryByFilmId, deleteFilmCategoryByFilmIdCategoryId, deleteFilmTextByFilmId, deleteFilmTextByTitleDescription, deleteInventoryByFilmId, deleteInventoryByInventoryId, deleteInventoryByStoreId, deleteInventoryByStoreIdFilmId, deleteLanguageByLanguageId, deletePaymentByCustomerId, deletePaymentByPaymentId, deletePaymentByRentalId, deletePaymentByStaffId, deleteRentalByCustomerId, deleteRentalByInventoryId, deleteRentalByRentalDateInventoryIdCustomerId, deleteRentalByRentalId, deleteRentalByStaffId, deleteStaffByAddressId, deleteStaffByStaffId, deleteStaffByStoreId, deleteStoreByAddressId, deleteStoreByManagerStaffId, deleteStoreByStoreId, readActorByActorId, readActorByLastNamePageAfter, readActorByLastNamePageFrom, readActorByPage, readActorCount, readAddressByAddressId, readAddressByCityIdPageAfter, readAddressByCityIdPageFrom, readAddressByPage, readAddressCount, readCategoryByCategoryId, readCategoryByPage, readCategoryCount, readCityByCityId, readCityByCountryIdPageAfter, readCityByCountryIdPageFrom, readCityByPage, readCityCount, readCountryByCountryId, readCountryByPage, readCountryCount, readCustomerByAddressIdPageAfter, readCustomerByAddressIdPageFrom, readCustomerByCustomerId, readCustomerByLastNamePageAfter, readCustomerByLastNamePageFrom, readCustomerByPage, readCustomerByStoreIdPageAfter, readCustomerByStoreIdPageFrom, readCustomerCount, readFilmActorByActorIdFilmId, readFilmActorByActorIdPageAfter, readFilmActorByActorIdPageFrom, readFilmActorByFilmIdPageAfter, readFilmActorByFilmIdPageFrom, readFilmActorByPage, readFilmActorCount, readFilmByFilmId, readFilmByLanguageIdPageAfter, readFilmByLanguageIdPageFrom, readFilmByOriginalLanguageIdPageAfter, readFilmByOriginalLanguageIdPageFrom, readFilmByPage, readFilmByTitlePageAfter, readFilmByTitlePageFrom, readFilmCategoryByCategoryIdPageAfter, readFilmCategoryByCategoryIdPageFrom, readFilmCategoryByFilmIdCategoryId, readFilmCategoryByFilmIdPageAfter, readFilmCategoryByFilmIdPageFrom, readFilmCategoryByPage, readFilmCategoryCount, readFilmCount, readFilmTextByFilmId, readFilmTextByPage, readFilmTextByTitleDescriptionPageAfter, readFilmTextByTitleDescriptionPageFrom, readFilmTextCount, readInventoryByFilmIdPageAfter, readInventoryByFilmIdPageFrom, readInventoryByInventoryId, readInventoryByPage, readInventoryByStoreIdFilmIdPageAfter, readInventoryByStoreIdFilmIdPageFrom, readInventoryByStoreIdPageAfter, readInventoryByStoreIdPageFrom, readInventoryCount, readLanguageByLanguageId, readLanguageByPage, readLanguageCount, readPaymentByCustomerIdPageAfter, readPaymentByCustomerIdPageFrom, readPaymentByPage, readPaymentByPaymentId, readPaymentByRentalIdPageAfter, readPaymentByRentalIdPageFrom, readPaymentByStaffIdPageAfter, readPaymentByStaffIdPageFrom, readPaymentCount, readRentalByCustomerIdPageAfter, readRentalByCustomerIdPageFrom, readRentalByInventoryIdPageAfter, readRentalByInventoryIdPageFrom, readRentalByPage, readRentalByRentalDateInventoryIdCustomerId, readRentalByRentalId, readRentalByStaffIdPageAfter, readRentalByStaffIdPageFrom, readRentalCount, readStaffByAddressIdPageAfter, readStaffByAddressIdPageFrom, readStaffByPage, readStaffByStaffId, readStaffByStoreIdPageAfter, readStaffByStoreIdPageFrom, readStaffCount, readStoreByAddressIdPageAfter, readStoreByAddressIdPageFrom, readStoreByManagerStaffId, readStoreByPage, readStoreByStoreId, readStoreCount, updateActor, updateAddress, updateCategory, updateCity, updateCountry, updateCustomer, updateFilm, updateFilmActor, updateFilmCategory, updateFilmText, updateInventory, updateLanguage, updatePayment, updateRental, updateStaff, updateStore } from '../client/EntityClient.js';
import { copyActorInput, copyAddressInput, copyCategoryInput, copyCityInput, copyCountryInput, copyCustomerInput, copyFilmActorInput, copyFilmCategoryInput, copyFilmInput, copyFilmTextInput, copyInventoryInput, copyLanguageInput, copyPaymentInput, copyRentalInput, copyStaffInput, copyStoreInput, createActorInput, createAddressInput, createCategoryInput, createCityInput, createCountryInput, createCustomerInput, createFilmActorInput, createFilmCategoryInput, createFilmInput, createFilmTextInput, createInventoryInput, createLanguageInput, createPaymentInput, createRentalInput, createStaffInput, createStoreInput, randomBoolean, randomDecimal, randomFixed, randomFixedString, randomFloat, randomInteger, randomString, randomTiny } from '../test/TestData.js';

import IActorDao from '../server/dao/IActorDao.js';
import IAddressDao from '../server/dao/IAddressDao.js';
import ICategoryDao from '../server/dao/ICategoryDao.js';
import ICityDao from '../server/dao/ICityDao.js';
import ICountryDao from '../server/dao/ICountryDao.js';
import ICustomerDao from '../server/dao/ICustomerDao.js';
import IFilmActorDao from '../server/dao/IFilmActorDao.js';
import IFilmCategoryDao from '../server/dao/IFilmCategoryDao.js';
import IFilmDao from '../server/dao/IFilmDao.js';
import IFilmTextDao from '../server/dao/IFilmTextDao.js';
import IInventoryDao from '../server/dao/IInventoryDao.js';
import ILanguageDao from '../server/dao/ILanguageDao.js';
import IPaymentDao from '../server/dao/IPaymentDao.js';
import IRentalDao from '../server/dao/IRentalDao.js';
import IStaffDao from '../server/dao/IStaffDao.js';
import IStoreDao from '../server/dao/IStoreDao.js';

import AppContext, { IAppContext } from '../server/AppContext.js';
import createServer from '../server/Server.js';
import { IDao, IDaoManager } from '../server/dao/IDao.js';

let httpServer: http.Server;
let appContext: IAppContext;
let dao: IDao;

beforeAll(async () => {
	appContext = await AppContext.getInstance();
	await appContext.daoManager.beginTestTransaction();
	dao = appContext.daoManager.getDao();

	httpServer = await createServer(9000, appContext);
})

afterAll(async () => {
	if (dao != null) {
		await appContext.daoManager.rollbackTestTransaction();
		await dao.shutdown();
	}
	if (httpServer != null) {
		await httpServer.closeAllConnections();
		await httpServer.close();
	}
})

function compareActor(actorInput: ActorInput, actor: Actor) {
	expect(actor.firstName).toEqual(actorInput.firstName);
	expect(actor.lastName).toEqual(actorInput.lastName);
	expect(actor.lastUpdate.toDateString()).toEqual(actorInput.lastUpdate.toDateString());

	for (let filmActorCount = 0; filmActorCount < actor.filmActor.length; filmActorCount++) {
		expect(actor.filmActor[filmActorCount].lastUpdate.toDateString()).toEqual(actorInput.filmActor[filmActorCount].lastUpdate.toDateString());
	}
}

function compareAddress(addressInput: AddressInput, address: Address) {
	expect(address.address).toEqual(addressInput.address);
	expect(address.address2!).toEqual(addressInput.address2!);
	expect(address.district).toEqual(addressInput.district);
	expect(address.postalCode!).toEqual(addressInput.postalCode!);
	expect(address.phone).toEqual(addressInput.phone);
	expect(address.lastUpdate.toDateString()).toEqual(addressInput.lastUpdate.toDateString());

	for (let customerCount = 0; customerCount < address.customer.length; customerCount++) {
		expect(address.customer[customerCount].firstName).toEqual(addressInput.customer[customerCount].firstName);
		expect(address.customer[customerCount].lastName).toEqual(addressInput.customer[customerCount].lastName);
		expect(address.customer[customerCount].email!).toEqual(addressInput.customer[customerCount].email!);
		expect(address.customer[customerCount].active).toEqual(addressInput.customer[customerCount].active);
		expect(address.customer[customerCount].createDate.toDateString()).toEqual(addressInput.customer[customerCount].createDate.toDateString());
		expect(address.customer[customerCount].lastUpdate!.toDateString()).toEqual(addressInput.customer[customerCount].lastUpdate!.toDateString());

		for (let paymentCount = 0; paymentCount < address.customer[customerCount].payment.length; paymentCount++) {
			expect(address.customer[customerCount].payment[paymentCount].amount).toBeCloseTo(addressInput.customer[customerCount].payment[paymentCount].amount);
			expect(address.customer[customerCount].payment[paymentCount].paymentDate.toDateString()).toEqual(addressInput.customer[customerCount].payment[paymentCount].paymentDate.toDateString());
			expect(address.customer[customerCount].payment[paymentCount].lastUpdate!.toDateString()).toEqual(addressInput.customer[customerCount].payment[paymentCount].lastUpdate!.toDateString());
		}

		for (let rentalCount = 0; rentalCount < address.customer[customerCount].rental.length; rentalCount++) {
			expect(address.customer[customerCount].rental[rentalCount].rentalDate.toDateString()).toEqual(addressInput.customer[customerCount].rental[rentalCount].rentalDate.toDateString());
			expect(address.customer[customerCount].rental[rentalCount].returnDate!.toDateString()).toEqual(addressInput.customer[customerCount].rental[rentalCount].returnDate!.toDateString());
			expect(address.customer[customerCount].rental[rentalCount].lastUpdate.toDateString()).toEqual(addressInput.customer[customerCount].rental[rentalCount].lastUpdate.toDateString());

			for (let paymentCount = 0; paymentCount < address.customer[customerCount].rental[rentalCount].payment!.length; paymentCount++) {
				expect(address.customer[customerCount].rental[rentalCount].payment![paymentCount].amount).toBeCloseTo(addressInput.customer[customerCount].rental[rentalCount].payment![paymentCount].amount);
				expect(address.customer[customerCount].rental[rentalCount].payment![paymentCount].paymentDate.toDateString()).toEqual(addressInput.customer[customerCount].rental[rentalCount].payment![paymentCount].paymentDate.toDateString());
				expect(address.customer[customerCount].rental[rentalCount].payment![paymentCount].lastUpdate!.toDateString()).toEqual(addressInput.customer[customerCount].rental[rentalCount].payment![paymentCount].lastUpdate!.toDateString());
			}
		}
	}

	for (let staffCount = 0; staffCount < address.staff.length; staffCount++) {
		expect(address.staff[staffCount].firstName).toEqual(addressInput.staff[staffCount].firstName);
		expect(address.staff[staffCount].lastName).toEqual(addressInput.staff[staffCount].lastName);
		expect(address.staff[staffCount].picture!).toEqual(addressInput.staff[staffCount].picture!);
		expect(address.staff[staffCount].email!).toEqual(addressInput.staff[staffCount].email!);
		expect(address.staff[staffCount].active).toEqual(addressInput.staff[staffCount].active);
		expect(address.staff[staffCount].username).toEqual(addressInput.staff[staffCount].username);
		expect(address.staff[staffCount].password!).toEqual(addressInput.staff[staffCount].password!);
		expect(address.staff[staffCount].lastUpdate.toDateString()).toEqual(addressInput.staff[staffCount].lastUpdate.toDateString());

		for (let paymentCount = 0; paymentCount < address.staff[staffCount].payment.length; paymentCount++) {
			expect(address.staff[staffCount].payment[paymentCount].amount).toBeCloseTo(addressInput.staff[staffCount].payment[paymentCount].amount);
			expect(address.staff[staffCount].payment[paymentCount].paymentDate.toDateString()).toEqual(addressInput.staff[staffCount].payment[paymentCount].paymentDate.toDateString());
			expect(address.staff[staffCount].payment[paymentCount].lastUpdate!.toDateString()).toEqual(addressInput.staff[staffCount].payment[paymentCount].lastUpdate!.toDateString());
		}

		for (let rentalCount = 0; rentalCount < address.staff[staffCount].rental.length; rentalCount++) {
			expect(address.staff[staffCount].rental[rentalCount].rentalDate.toDateString()).toEqual(addressInput.staff[staffCount].rental[rentalCount].rentalDate.toDateString());
			expect(address.staff[staffCount].rental[rentalCount].returnDate!.toDateString()).toEqual(addressInput.staff[staffCount].rental[rentalCount].returnDate!.toDateString());
			expect(address.staff[staffCount].rental[rentalCount].lastUpdate.toDateString()).toEqual(addressInput.staff[staffCount].rental[rentalCount].lastUpdate.toDateString());

			for (let paymentCount = 0; paymentCount < address.staff[staffCount].rental[rentalCount].payment!.length; paymentCount++) {
				expect(address.staff[staffCount].rental[rentalCount].payment![paymentCount].amount).toBeCloseTo(addressInput.staff[staffCount].rental[rentalCount].payment![paymentCount].amount);
				expect(address.staff[staffCount].rental[rentalCount].payment![paymentCount].paymentDate.toDateString()).toEqual(addressInput.staff[staffCount].rental[rentalCount].payment![paymentCount].paymentDate.toDateString());
				expect(address.staff[staffCount].rental[rentalCount].payment![paymentCount].lastUpdate!.toDateString()).toEqual(addressInput.staff[staffCount].rental[rentalCount].payment![paymentCount].lastUpdate!.toDateString());
			}
		}
	}

	for (let storeCount = 0; storeCount < address.store.length; storeCount++) {
		expect(address.store[storeCount].lastUpdate.toDateString()).toEqual(addressInput.store[storeCount].lastUpdate.toDateString());

		for (let customerCount = 0; customerCount < address.store[storeCount].customer.length; customerCount++) {
			expect(address.store[storeCount].customer[customerCount].firstName).toEqual(addressInput.store[storeCount].customer[customerCount].firstName);
			expect(address.store[storeCount].customer[customerCount].lastName).toEqual(addressInput.store[storeCount].customer[customerCount].lastName);
			expect(address.store[storeCount].customer[customerCount].email!).toEqual(addressInput.store[storeCount].customer[customerCount].email!);
			expect(address.store[storeCount].customer[customerCount].active).toEqual(addressInput.store[storeCount].customer[customerCount].active);
			expect(address.store[storeCount].customer[customerCount].createDate.toDateString()).toEqual(addressInput.store[storeCount].customer[customerCount].createDate.toDateString());
			expect(address.store[storeCount].customer[customerCount].lastUpdate!.toDateString()).toEqual(addressInput.store[storeCount].customer[customerCount].lastUpdate!.toDateString());

			for (let paymentCount = 0; paymentCount < address.store[storeCount].customer[customerCount].payment.length; paymentCount++) {
				expect(address.store[storeCount].customer[customerCount].payment[paymentCount].amount).toBeCloseTo(addressInput.store[storeCount].customer[customerCount].payment[paymentCount].amount);
				expect(address.store[storeCount].customer[customerCount].payment[paymentCount].paymentDate.toDateString()).toEqual(addressInput.store[storeCount].customer[customerCount].payment[paymentCount].paymentDate.toDateString());
				expect(address.store[storeCount].customer[customerCount].payment[paymentCount].lastUpdate!.toDateString()).toEqual(addressInput.store[storeCount].customer[customerCount].payment[paymentCount].lastUpdate!.toDateString());
			}

			for (let rentalCount = 0; rentalCount < address.store[storeCount].customer[customerCount].rental.length; rentalCount++) {
				expect(address.store[storeCount].customer[customerCount].rental[rentalCount].rentalDate.toDateString()).toEqual(addressInput.store[storeCount].customer[customerCount].rental[rentalCount].rentalDate.toDateString());
				expect(address.store[storeCount].customer[customerCount].rental[rentalCount].returnDate!.toDateString()).toEqual(addressInput.store[storeCount].customer[customerCount].rental[rentalCount].returnDate!.toDateString());
				expect(address.store[storeCount].customer[customerCount].rental[rentalCount].lastUpdate.toDateString()).toEqual(addressInput.store[storeCount].customer[customerCount].rental[rentalCount].lastUpdate.toDateString());

				for (let paymentCount = 0; paymentCount < address.store[storeCount].customer[customerCount].rental[rentalCount].payment!.length; paymentCount++) {
					expect(address.store[storeCount].customer[customerCount].rental[rentalCount].payment![paymentCount].amount).toBeCloseTo(addressInput.store[storeCount].customer[customerCount].rental[rentalCount].payment![paymentCount].amount);
					expect(address.store[storeCount].customer[customerCount].rental[rentalCount].payment![paymentCount].paymentDate.toDateString()).toEqual(addressInput.store[storeCount].customer[customerCount].rental[rentalCount].payment![paymentCount].paymentDate.toDateString());
					expect(address.store[storeCount].customer[customerCount].rental[rentalCount].payment![paymentCount].lastUpdate!.toDateString()).toEqual(addressInput.store[storeCount].customer[customerCount].rental[rentalCount].payment![paymentCount].lastUpdate!.toDateString());
				}
			}
		}

		for (let inventoryCount = 0; inventoryCount < address.store[storeCount].inventory.length; inventoryCount++) {
			expect(address.store[storeCount].inventory[inventoryCount].lastUpdate.toDateString()).toEqual(addressInput.store[storeCount].inventory[inventoryCount].lastUpdate.toDateString());

			for (let rentalCount = 0; rentalCount < address.store[storeCount].inventory[inventoryCount].rental.length; rentalCount++) {
				expect(address.store[storeCount].inventory[inventoryCount].rental[rentalCount].rentalDate.toDateString()).toEqual(addressInput.store[storeCount].inventory[inventoryCount].rental[rentalCount].rentalDate.toDateString());
				expect(address.store[storeCount].inventory[inventoryCount].rental[rentalCount].returnDate!.toDateString()).toEqual(addressInput.store[storeCount].inventory[inventoryCount].rental[rentalCount].returnDate!.toDateString());
				expect(address.store[storeCount].inventory[inventoryCount].rental[rentalCount].lastUpdate.toDateString()).toEqual(addressInput.store[storeCount].inventory[inventoryCount].rental[rentalCount].lastUpdate.toDateString());

				for (let paymentCount = 0; paymentCount < address.store[storeCount].inventory[inventoryCount].rental[rentalCount].payment!.length; paymentCount++) {
					expect(address.store[storeCount].inventory[inventoryCount].rental[rentalCount].payment![paymentCount].amount).toBeCloseTo(addressInput.store[storeCount].inventory[inventoryCount].rental[rentalCount].payment![paymentCount].amount);
					expect(address.store[storeCount].inventory[inventoryCount].rental[rentalCount].payment![paymentCount].paymentDate.toDateString()).toEqual(addressInput.store[storeCount].inventory[inventoryCount].rental[rentalCount].payment![paymentCount].paymentDate.toDateString());
					expect(address.store[storeCount].inventory[inventoryCount].rental[rentalCount].payment![paymentCount].lastUpdate!.toDateString()).toEqual(addressInput.store[storeCount].inventory[inventoryCount].rental[rentalCount].payment![paymentCount].lastUpdate!.toDateString());
				}
			}
		}

		for (let staffCount = 0; staffCount < address.store[storeCount].staff.length; staffCount++) {
			expect(address.store[storeCount].staff[staffCount].firstName).toEqual(addressInput.store[storeCount].staff[staffCount].firstName);
			expect(address.store[storeCount].staff[staffCount].lastName).toEqual(addressInput.store[storeCount].staff[staffCount].lastName);
			expect(address.store[storeCount].staff[staffCount].picture!).toEqual(addressInput.store[storeCount].staff[staffCount].picture!);
			expect(address.store[storeCount].staff[staffCount].email!).toEqual(addressInput.store[storeCount].staff[staffCount].email!);
			expect(address.store[storeCount].staff[staffCount].active).toEqual(addressInput.store[storeCount].staff[staffCount].active);
			expect(address.store[storeCount].staff[staffCount].username).toEqual(addressInput.store[storeCount].staff[staffCount].username);
			expect(address.store[storeCount].staff[staffCount].password!).toEqual(addressInput.store[storeCount].staff[staffCount].password!);
			expect(address.store[storeCount].staff[staffCount].lastUpdate.toDateString()).toEqual(addressInput.store[storeCount].staff[staffCount].lastUpdate.toDateString());

			for (let paymentCount = 0; paymentCount < address.store[storeCount].staff[staffCount].payment.length; paymentCount++) {
				expect(address.store[storeCount].staff[staffCount].payment[paymentCount].amount).toBeCloseTo(addressInput.store[storeCount].staff[staffCount].payment[paymentCount].amount);
				expect(address.store[storeCount].staff[staffCount].payment[paymentCount].paymentDate.toDateString()).toEqual(addressInput.store[storeCount].staff[staffCount].payment[paymentCount].paymentDate.toDateString());
				expect(address.store[storeCount].staff[staffCount].payment[paymentCount].lastUpdate!.toDateString()).toEqual(addressInput.store[storeCount].staff[staffCount].payment[paymentCount].lastUpdate!.toDateString());
			}

			for (let rentalCount = 0; rentalCount < address.store[storeCount].staff[staffCount].rental.length; rentalCount++) {
				expect(address.store[storeCount].staff[staffCount].rental[rentalCount].rentalDate.toDateString()).toEqual(addressInput.store[storeCount].staff[staffCount].rental[rentalCount].rentalDate.toDateString());
				expect(address.store[storeCount].staff[staffCount].rental[rentalCount].returnDate!.toDateString()).toEqual(addressInput.store[storeCount].staff[staffCount].rental[rentalCount].returnDate!.toDateString());
				expect(address.store[storeCount].staff[staffCount].rental[rentalCount].lastUpdate.toDateString()).toEqual(addressInput.store[storeCount].staff[staffCount].rental[rentalCount].lastUpdate.toDateString());

				for (let paymentCount = 0; paymentCount < address.store[storeCount].staff[staffCount].rental[rentalCount].payment!.length; paymentCount++) {
					expect(address.store[storeCount].staff[staffCount].rental[rentalCount].payment![paymentCount].amount).toBeCloseTo(addressInput.store[storeCount].staff[staffCount].rental[rentalCount].payment![paymentCount].amount);
					expect(address.store[storeCount].staff[staffCount].rental[rentalCount].payment![paymentCount].paymentDate.toDateString()).toEqual(addressInput.store[storeCount].staff[staffCount].rental[rentalCount].payment![paymentCount].paymentDate.toDateString());
					expect(address.store[storeCount].staff[staffCount].rental[rentalCount].payment![paymentCount].lastUpdate!.toDateString()).toEqual(addressInput.store[storeCount].staff[staffCount].rental[rentalCount].payment![paymentCount].lastUpdate!.toDateString());
				}
			}
		}
	}
}

function compareCategory(categoryInput: CategoryInput, category: Category) {
	expect(category.name).toEqual(categoryInput.name);
	expect(category.lastUpdate.toDateString()).toEqual(categoryInput.lastUpdate.toDateString());

	for (let filmCategoryCount = 0; filmCategoryCount < category.filmCategory.length; filmCategoryCount++) {
		expect(category.filmCategory[filmCategoryCount].lastUpdate.toDateString()).toEqual(categoryInput.filmCategory[filmCategoryCount].lastUpdate.toDateString());
	}
}

function compareCity(cityInput: CityInput, city: City) {
	expect(city.city).toEqual(cityInput.city);
	expect(city.lastUpdate.toDateString()).toEqual(cityInput.lastUpdate.toDateString());

	for (let addressCount = 0; addressCount < city.address.length; addressCount++) {
		expect(city.address[addressCount].address).toEqual(cityInput.address[addressCount].address);
		expect(city.address[addressCount].address2!).toEqual(cityInput.address[addressCount].address2!);
		expect(city.address[addressCount].district).toEqual(cityInput.address[addressCount].district);
		expect(city.address[addressCount].postalCode!).toEqual(cityInput.address[addressCount].postalCode!);
		expect(city.address[addressCount].phone).toEqual(cityInput.address[addressCount].phone);
		expect(city.address[addressCount].lastUpdate.toDateString()).toEqual(cityInput.address[addressCount].lastUpdate.toDateString());

		for (let customerCount = 0; customerCount < city.address[addressCount].customer.length; customerCount++) {
			expect(city.address[addressCount].customer[customerCount].firstName).toEqual(cityInput.address[addressCount].customer[customerCount].firstName);
			expect(city.address[addressCount].customer[customerCount].lastName).toEqual(cityInput.address[addressCount].customer[customerCount].lastName);
			expect(city.address[addressCount].customer[customerCount].email!).toEqual(cityInput.address[addressCount].customer[customerCount].email!);
			expect(city.address[addressCount].customer[customerCount].active).toEqual(cityInput.address[addressCount].customer[customerCount].active);
			expect(city.address[addressCount].customer[customerCount].createDate.toDateString()).toEqual(cityInput.address[addressCount].customer[customerCount].createDate.toDateString());
			expect(city.address[addressCount].customer[customerCount].lastUpdate!.toDateString()).toEqual(cityInput.address[addressCount].customer[customerCount].lastUpdate!.toDateString());

			for (let paymentCount = 0; paymentCount < city.address[addressCount].customer[customerCount].payment.length; paymentCount++) {
				expect(city.address[addressCount].customer[customerCount].payment[paymentCount].amount).toBeCloseTo(cityInput.address[addressCount].customer[customerCount].payment[paymentCount].amount);
				expect(city.address[addressCount].customer[customerCount].payment[paymentCount].paymentDate.toDateString()).toEqual(cityInput.address[addressCount].customer[customerCount].payment[paymentCount].paymentDate.toDateString());
				expect(city.address[addressCount].customer[customerCount].payment[paymentCount].lastUpdate!.toDateString()).toEqual(cityInput.address[addressCount].customer[customerCount].payment[paymentCount].lastUpdate!.toDateString());
			}

			for (let rentalCount = 0; rentalCount < city.address[addressCount].customer[customerCount].rental.length; rentalCount++) {
				expect(city.address[addressCount].customer[customerCount].rental[rentalCount].rentalDate.toDateString()).toEqual(cityInput.address[addressCount].customer[customerCount].rental[rentalCount].rentalDate.toDateString());
				expect(city.address[addressCount].customer[customerCount].rental[rentalCount].returnDate!.toDateString()).toEqual(cityInput.address[addressCount].customer[customerCount].rental[rentalCount].returnDate!.toDateString());
				expect(city.address[addressCount].customer[customerCount].rental[rentalCount].lastUpdate.toDateString()).toEqual(cityInput.address[addressCount].customer[customerCount].rental[rentalCount].lastUpdate.toDateString());

				for (let paymentCount = 0; paymentCount < city.address[addressCount].customer[customerCount].rental[rentalCount].payment!.length; paymentCount++) {
					expect(city.address[addressCount].customer[customerCount].rental[rentalCount].payment![paymentCount].amount).toBeCloseTo(cityInput.address[addressCount].customer[customerCount].rental[rentalCount].payment![paymentCount].amount);
					expect(city.address[addressCount].customer[customerCount].rental[rentalCount].payment![paymentCount].paymentDate.toDateString()).toEqual(cityInput.address[addressCount].customer[customerCount].rental[rentalCount].payment![paymentCount].paymentDate.toDateString());
					expect(city.address[addressCount].customer[customerCount].rental[rentalCount].payment![paymentCount].lastUpdate!.toDateString()).toEqual(cityInput.address[addressCount].customer[customerCount].rental[rentalCount].payment![paymentCount].lastUpdate!.toDateString());
				}
			}
		}

		for (let staffCount = 0; staffCount < city.address[addressCount].staff.length; staffCount++) {
			expect(city.address[addressCount].staff[staffCount].firstName).toEqual(cityInput.address[addressCount].staff[staffCount].firstName);
			expect(city.address[addressCount].staff[staffCount].lastName).toEqual(cityInput.address[addressCount].staff[staffCount].lastName);
			expect(city.address[addressCount].staff[staffCount].picture!).toEqual(cityInput.address[addressCount].staff[staffCount].picture!);
			expect(city.address[addressCount].staff[staffCount].email!).toEqual(cityInput.address[addressCount].staff[staffCount].email!);
			expect(city.address[addressCount].staff[staffCount].active).toEqual(cityInput.address[addressCount].staff[staffCount].active);
			expect(city.address[addressCount].staff[staffCount].username).toEqual(cityInput.address[addressCount].staff[staffCount].username);
			expect(city.address[addressCount].staff[staffCount].password!).toEqual(cityInput.address[addressCount].staff[staffCount].password!);
			expect(city.address[addressCount].staff[staffCount].lastUpdate.toDateString()).toEqual(cityInput.address[addressCount].staff[staffCount].lastUpdate.toDateString());

			for (let paymentCount = 0; paymentCount < city.address[addressCount].staff[staffCount].payment.length; paymentCount++) {
				expect(city.address[addressCount].staff[staffCount].payment[paymentCount].amount).toBeCloseTo(cityInput.address[addressCount].staff[staffCount].payment[paymentCount].amount);
				expect(city.address[addressCount].staff[staffCount].payment[paymentCount].paymentDate.toDateString()).toEqual(cityInput.address[addressCount].staff[staffCount].payment[paymentCount].paymentDate.toDateString());
				expect(city.address[addressCount].staff[staffCount].payment[paymentCount].lastUpdate!.toDateString()).toEqual(cityInput.address[addressCount].staff[staffCount].payment[paymentCount].lastUpdate!.toDateString());
			}

			for (let rentalCount = 0; rentalCount < city.address[addressCount].staff[staffCount].rental.length; rentalCount++) {
				expect(city.address[addressCount].staff[staffCount].rental[rentalCount].rentalDate.toDateString()).toEqual(cityInput.address[addressCount].staff[staffCount].rental[rentalCount].rentalDate.toDateString());
				expect(city.address[addressCount].staff[staffCount].rental[rentalCount].returnDate!.toDateString()).toEqual(cityInput.address[addressCount].staff[staffCount].rental[rentalCount].returnDate!.toDateString());
				expect(city.address[addressCount].staff[staffCount].rental[rentalCount].lastUpdate.toDateString()).toEqual(cityInput.address[addressCount].staff[staffCount].rental[rentalCount].lastUpdate.toDateString());

				for (let paymentCount = 0; paymentCount < city.address[addressCount].staff[staffCount].rental[rentalCount].payment!.length; paymentCount++) {
					expect(city.address[addressCount].staff[staffCount].rental[rentalCount].payment![paymentCount].amount).toBeCloseTo(cityInput.address[addressCount].staff[staffCount].rental[rentalCount].payment![paymentCount].amount);
					expect(city.address[addressCount].staff[staffCount].rental[rentalCount].payment![paymentCount].paymentDate.toDateString()).toEqual(cityInput.address[addressCount].staff[staffCount].rental[rentalCount].payment![paymentCount].paymentDate.toDateString());
					expect(city.address[addressCount].staff[staffCount].rental[rentalCount].payment![paymentCount].lastUpdate!.toDateString()).toEqual(cityInput.address[addressCount].staff[staffCount].rental[rentalCount].payment![paymentCount].lastUpdate!.toDateString());
				}
			}
		}

		for (let storeCount = 0; storeCount < city.address[addressCount].store.length; storeCount++) {
			expect(city.address[addressCount].store[storeCount].lastUpdate.toDateString()).toEqual(cityInput.address[addressCount].store[storeCount].lastUpdate.toDateString());

			for (let customerCount = 0; customerCount < city.address[addressCount].store[storeCount].customer.length; customerCount++) {
				expect(city.address[addressCount].store[storeCount].customer[customerCount].firstName).toEqual(cityInput.address[addressCount].store[storeCount].customer[customerCount].firstName);
				expect(city.address[addressCount].store[storeCount].customer[customerCount].lastName).toEqual(cityInput.address[addressCount].store[storeCount].customer[customerCount].lastName);
				expect(city.address[addressCount].store[storeCount].customer[customerCount].email!).toEqual(cityInput.address[addressCount].store[storeCount].customer[customerCount].email!);
				expect(city.address[addressCount].store[storeCount].customer[customerCount].active).toEqual(cityInput.address[addressCount].store[storeCount].customer[customerCount].active);
				expect(city.address[addressCount].store[storeCount].customer[customerCount].createDate.toDateString()).toEqual(cityInput.address[addressCount].store[storeCount].customer[customerCount].createDate.toDateString());
				expect(city.address[addressCount].store[storeCount].customer[customerCount].lastUpdate!.toDateString()).toEqual(cityInput.address[addressCount].store[storeCount].customer[customerCount].lastUpdate!.toDateString());

				for (let paymentCount = 0; paymentCount < city.address[addressCount].store[storeCount].customer[customerCount].payment.length; paymentCount++) {
					expect(city.address[addressCount].store[storeCount].customer[customerCount].payment[paymentCount].amount).toBeCloseTo(cityInput.address[addressCount].store[storeCount].customer[customerCount].payment[paymentCount].amount);
					expect(city.address[addressCount].store[storeCount].customer[customerCount].payment[paymentCount].paymentDate.toDateString()).toEqual(cityInput.address[addressCount].store[storeCount].customer[customerCount].payment[paymentCount].paymentDate.toDateString());
					expect(city.address[addressCount].store[storeCount].customer[customerCount].payment[paymentCount].lastUpdate!.toDateString()).toEqual(cityInput.address[addressCount].store[storeCount].customer[customerCount].payment[paymentCount].lastUpdate!.toDateString());
				}

				for (let rentalCount = 0; rentalCount < city.address[addressCount].store[storeCount].customer[customerCount].rental.length; rentalCount++) {
					expect(city.address[addressCount].store[storeCount].customer[customerCount].rental[rentalCount].rentalDate.toDateString()).toEqual(cityInput.address[addressCount].store[storeCount].customer[customerCount].rental[rentalCount].rentalDate.toDateString());
					expect(city.address[addressCount].store[storeCount].customer[customerCount].rental[rentalCount].returnDate!.toDateString()).toEqual(cityInput.address[addressCount].store[storeCount].customer[customerCount].rental[rentalCount].returnDate!.toDateString());
					expect(city.address[addressCount].store[storeCount].customer[customerCount].rental[rentalCount].lastUpdate.toDateString()).toEqual(cityInput.address[addressCount].store[storeCount].customer[customerCount].rental[rentalCount].lastUpdate.toDateString());

					for (let paymentCount = 0; paymentCount < city.address[addressCount].store[storeCount].customer[customerCount].rental[rentalCount].payment!.length; paymentCount++) {
						expect(city.address[addressCount].store[storeCount].customer[customerCount].rental[rentalCount].payment![paymentCount].amount).toBeCloseTo(cityInput.address[addressCount].store[storeCount].customer[customerCount].rental[rentalCount].payment![paymentCount].amount);
						expect(city.address[addressCount].store[storeCount].customer[customerCount].rental[rentalCount].payment![paymentCount].paymentDate.toDateString()).toEqual(cityInput.address[addressCount].store[storeCount].customer[customerCount].rental[rentalCount].payment![paymentCount].paymentDate.toDateString());
						expect(city.address[addressCount].store[storeCount].customer[customerCount].rental[rentalCount].payment![paymentCount].lastUpdate!.toDateString()).toEqual(cityInput.address[addressCount].store[storeCount].customer[customerCount].rental[rentalCount].payment![paymentCount].lastUpdate!.toDateString());
					}
				}
			}

			for (let inventoryCount = 0; inventoryCount < city.address[addressCount].store[storeCount].inventory.length; inventoryCount++) {
				expect(city.address[addressCount].store[storeCount].inventory[inventoryCount].lastUpdate.toDateString()).toEqual(cityInput.address[addressCount].store[storeCount].inventory[inventoryCount].lastUpdate.toDateString());

				for (let rentalCount = 0; rentalCount < city.address[addressCount].store[storeCount].inventory[inventoryCount].rental.length; rentalCount++) {
					expect(city.address[addressCount].store[storeCount].inventory[inventoryCount].rental[rentalCount].rentalDate.toDateString()).toEqual(cityInput.address[addressCount].store[storeCount].inventory[inventoryCount].rental[rentalCount].rentalDate.toDateString());
					expect(city.address[addressCount].store[storeCount].inventory[inventoryCount].rental[rentalCount].returnDate!.toDateString()).toEqual(cityInput.address[addressCount].store[storeCount].inventory[inventoryCount].rental[rentalCount].returnDate!.toDateString());
					expect(city.address[addressCount].store[storeCount].inventory[inventoryCount].rental[rentalCount].lastUpdate.toDateString()).toEqual(cityInput.address[addressCount].store[storeCount].inventory[inventoryCount].rental[rentalCount].lastUpdate.toDateString());

					for (let paymentCount = 0; paymentCount < city.address[addressCount].store[storeCount].inventory[inventoryCount].rental[rentalCount].payment!.length; paymentCount++) {
						expect(city.address[addressCount].store[storeCount].inventory[inventoryCount].rental[rentalCount].payment![paymentCount].amount).toBeCloseTo(cityInput.address[addressCount].store[storeCount].inventory[inventoryCount].rental[rentalCount].payment![paymentCount].amount);
						expect(city.address[addressCount].store[storeCount].inventory[inventoryCount].rental[rentalCount].payment![paymentCount].paymentDate.toDateString()).toEqual(cityInput.address[addressCount].store[storeCount].inventory[inventoryCount].rental[rentalCount].payment![paymentCount].paymentDate.toDateString());
						expect(city.address[addressCount].store[storeCount].inventory[inventoryCount].rental[rentalCount].payment![paymentCount].lastUpdate!.toDateString()).toEqual(cityInput.address[addressCount].store[storeCount].inventory[inventoryCount].rental[rentalCount].payment![paymentCount].lastUpdate!.toDateString());
					}
				}
			}

			for (let staffCount = 0; staffCount < city.address[addressCount].store[storeCount].staff.length; staffCount++) {
				expect(city.address[addressCount].store[storeCount].staff[staffCount].firstName).toEqual(cityInput.address[addressCount].store[storeCount].staff[staffCount].firstName);
				expect(city.address[addressCount].store[storeCount].staff[staffCount].lastName).toEqual(cityInput.address[addressCount].store[storeCount].staff[staffCount].lastName);
				expect(city.address[addressCount].store[storeCount].staff[staffCount].picture!).toEqual(cityInput.address[addressCount].store[storeCount].staff[staffCount].picture!);
				expect(city.address[addressCount].store[storeCount].staff[staffCount].email!).toEqual(cityInput.address[addressCount].store[storeCount].staff[staffCount].email!);
				expect(city.address[addressCount].store[storeCount].staff[staffCount].active).toEqual(cityInput.address[addressCount].store[storeCount].staff[staffCount].active);
				expect(city.address[addressCount].store[storeCount].staff[staffCount].username).toEqual(cityInput.address[addressCount].store[storeCount].staff[staffCount].username);
				expect(city.address[addressCount].store[storeCount].staff[staffCount].password!).toEqual(cityInput.address[addressCount].store[storeCount].staff[staffCount].password!);
				expect(city.address[addressCount].store[storeCount].staff[staffCount].lastUpdate.toDateString()).toEqual(cityInput.address[addressCount].store[storeCount].staff[staffCount].lastUpdate.toDateString());

				for (let paymentCount = 0; paymentCount < city.address[addressCount].store[storeCount].staff[staffCount].payment.length; paymentCount++) {
					expect(city.address[addressCount].store[storeCount].staff[staffCount].payment[paymentCount].amount).toBeCloseTo(cityInput.address[addressCount].store[storeCount].staff[staffCount].payment[paymentCount].amount);
					expect(city.address[addressCount].store[storeCount].staff[staffCount].payment[paymentCount].paymentDate.toDateString()).toEqual(cityInput.address[addressCount].store[storeCount].staff[staffCount].payment[paymentCount].paymentDate.toDateString());
					expect(city.address[addressCount].store[storeCount].staff[staffCount].payment[paymentCount].lastUpdate!.toDateString()).toEqual(cityInput.address[addressCount].store[storeCount].staff[staffCount].payment[paymentCount].lastUpdate!.toDateString());
				}

				for (let rentalCount = 0; rentalCount < city.address[addressCount].store[storeCount].staff[staffCount].rental.length; rentalCount++) {
					expect(city.address[addressCount].store[storeCount].staff[staffCount].rental[rentalCount].rentalDate.toDateString()).toEqual(cityInput.address[addressCount].store[storeCount].staff[staffCount].rental[rentalCount].rentalDate.toDateString());
					expect(city.address[addressCount].store[storeCount].staff[staffCount].rental[rentalCount].returnDate!.toDateString()).toEqual(cityInput.address[addressCount].store[storeCount].staff[staffCount].rental[rentalCount].returnDate!.toDateString());
					expect(city.address[addressCount].store[storeCount].staff[staffCount].rental[rentalCount].lastUpdate.toDateString()).toEqual(cityInput.address[addressCount].store[storeCount].staff[staffCount].rental[rentalCount].lastUpdate.toDateString());

					for (let paymentCount = 0; paymentCount < city.address[addressCount].store[storeCount].staff[staffCount].rental[rentalCount].payment!.length; paymentCount++) {
						expect(city.address[addressCount].store[storeCount].staff[staffCount].rental[rentalCount].payment![paymentCount].amount).toBeCloseTo(cityInput.address[addressCount].store[storeCount].staff[staffCount].rental[rentalCount].payment![paymentCount].amount);
						expect(city.address[addressCount].store[storeCount].staff[staffCount].rental[rentalCount].payment![paymentCount].paymentDate.toDateString()).toEqual(cityInput.address[addressCount].store[storeCount].staff[staffCount].rental[rentalCount].payment![paymentCount].paymentDate.toDateString());
						expect(city.address[addressCount].store[storeCount].staff[staffCount].rental[rentalCount].payment![paymentCount].lastUpdate!.toDateString()).toEqual(cityInput.address[addressCount].store[storeCount].staff[staffCount].rental[rentalCount].payment![paymentCount].lastUpdate!.toDateString());
					}
				}
			}
		}
	}
}

function compareCountry(countryInput: CountryInput, country: Country) {
	expect(country.country).toEqual(countryInput.country);
	expect(country.lastUpdate.toDateString()).toEqual(countryInput.lastUpdate.toDateString());

	for (let cityCount = 0; cityCount < country.city.length; cityCount++) {
		expect(country.city[cityCount].city).toEqual(countryInput.city[cityCount].city);
		expect(country.city[cityCount].lastUpdate.toDateString()).toEqual(countryInput.city[cityCount].lastUpdate.toDateString());

		for (let addressCount = 0; addressCount < country.city[cityCount].address.length; addressCount++) {
			expect(country.city[cityCount].address[addressCount].address).toEqual(countryInput.city[cityCount].address[addressCount].address);
			expect(country.city[cityCount].address[addressCount].address2!).toEqual(countryInput.city[cityCount].address[addressCount].address2!);
			expect(country.city[cityCount].address[addressCount].district).toEqual(countryInput.city[cityCount].address[addressCount].district);
			expect(country.city[cityCount].address[addressCount].postalCode!).toEqual(countryInput.city[cityCount].address[addressCount].postalCode!);
			expect(country.city[cityCount].address[addressCount].phone).toEqual(countryInput.city[cityCount].address[addressCount].phone);
			expect(country.city[cityCount].address[addressCount].lastUpdate.toDateString()).toEqual(countryInput.city[cityCount].address[addressCount].lastUpdate.toDateString());

			for (let customerCount = 0; customerCount < country.city[cityCount].address[addressCount].customer.length; customerCount++) {
				expect(country.city[cityCount].address[addressCount].customer[customerCount].firstName).toEqual(countryInput.city[cityCount].address[addressCount].customer[customerCount].firstName);
				expect(country.city[cityCount].address[addressCount].customer[customerCount].lastName).toEqual(countryInput.city[cityCount].address[addressCount].customer[customerCount].lastName);
				expect(country.city[cityCount].address[addressCount].customer[customerCount].email!).toEqual(countryInput.city[cityCount].address[addressCount].customer[customerCount].email!);
				expect(country.city[cityCount].address[addressCount].customer[customerCount].active).toEqual(countryInput.city[cityCount].address[addressCount].customer[customerCount].active);
				expect(country.city[cityCount].address[addressCount].customer[customerCount].createDate.toDateString()).toEqual(countryInput.city[cityCount].address[addressCount].customer[customerCount].createDate.toDateString());
				expect(country.city[cityCount].address[addressCount].customer[customerCount].lastUpdate!.toDateString()).toEqual(countryInput.city[cityCount].address[addressCount].customer[customerCount].lastUpdate!.toDateString());

				for (let paymentCount = 0; paymentCount < country.city[cityCount].address[addressCount].customer[customerCount].payment.length; paymentCount++) {
					expect(country.city[cityCount].address[addressCount].customer[customerCount].payment[paymentCount].amount).toBeCloseTo(countryInput.city[cityCount].address[addressCount].customer[customerCount].payment[paymentCount].amount);
					expect(country.city[cityCount].address[addressCount].customer[customerCount].payment[paymentCount].paymentDate.toDateString()).toEqual(countryInput.city[cityCount].address[addressCount].customer[customerCount].payment[paymentCount].paymentDate.toDateString());
					expect(country.city[cityCount].address[addressCount].customer[customerCount].payment[paymentCount].lastUpdate!.toDateString()).toEqual(countryInput.city[cityCount].address[addressCount].customer[customerCount].payment[paymentCount].lastUpdate!.toDateString());
				}

				for (let rentalCount = 0; rentalCount < country.city[cityCount].address[addressCount].customer[customerCount].rental.length; rentalCount++) {
					expect(country.city[cityCount].address[addressCount].customer[customerCount].rental[rentalCount].rentalDate.toDateString()).toEqual(countryInput.city[cityCount].address[addressCount].customer[customerCount].rental[rentalCount].rentalDate.toDateString());
					expect(country.city[cityCount].address[addressCount].customer[customerCount].rental[rentalCount].returnDate!.toDateString()).toEqual(countryInput.city[cityCount].address[addressCount].customer[customerCount].rental[rentalCount].returnDate!.toDateString());
					expect(country.city[cityCount].address[addressCount].customer[customerCount].rental[rentalCount].lastUpdate.toDateString()).toEqual(countryInput.city[cityCount].address[addressCount].customer[customerCount].rental[rentalCount].lastUpdate.toDateString());

					for (let paymentCount = 0; paymentCount < country.city[cityCount].address[addressCount].customer[customerCount].rental[rentalCount].payment!.length; paymentCount++) {
						expect(country.city[cityCount].address[addressCount].customer[customerCount].rental[rentalCount].payment![paymentCount].amount).toBeCloseTo(countryInput.city[cityCount].address[addressCount].customer[customerCount].rental[rentalCount].payment![paymentCount].amount);
						expect(country.city[cityCount].address[addressCount].customer[customerCount].rental[rentalCount].payment![paymentCount].paymentDate.toDateString()).toEqual(countryInput.city[cityCount].address[addressCount].customer[customerCount].rental[rentalCount].payment![paymentCount].paymentDate.toDateString());
						expect(country.city[cityCount].address[addressCount].customer[customerCount].rental[rentalCount].payment![paymentCount].lastUpdate!.toDateString()).toEqual(countryInput.city[cityCount].address[addressCount].customer[customerCount].rental[rentalCount].payment![paymentCount].lastUpdate!.toDateString());
					}
				}
			}

			for (let staffCount = 0; staffCount < country.city[cityCount].address[addressCount].staff.length; staffCount++) {
				expect(country.city[cityCount].address[addressCount].staff[staffCount].firstName).toEqual(countryInput.city[cityCount].address[addressCount].staff[staffCount].firstName);
				expect(country.city[cityCount].address[addressCount].staff[staffCount].lastName).toEqual(countryInput.city[cityCount].address[addressCount].staff[staffCount].lastName);
				expect(country.city[cityCount].address[addressCount].staff[staffCount].picture!).toEqual(countryInput.city[cityCount].address[addressCount].staff[staffCount].picture!);
				expect(country.city[cityCount].address[addressCount].staff[staffCount].email!).toEqual(countryInput.city[cityCount].address[addressCount].staff[staffCount].email!);
				expect(country.city[cityCount].address[addressCount].staff[staffCount].active).toEqual(countryInput.city[cityCount].address[addressCount].staff[staffCount].active);
				expect(country.city[cityCount].address[addressCount].staff[staffCount].username).toEqual(countryInput.city[cityCount].address[addressCount].staff[staffCount].username);
				expect(country.city[cityCount].address[addressCount].staff[staffCount].password!).toEqual(countryInput.city[cityCount].address[addressCount].staff[staffCount].password!);
				expect(country.city[cityCount].address[addressCount].staff[staffCount].lastUpdate.toDateString()).toEqual(countryInput.city[cityCount].address[addressCount].staff[staffCount].lastUpdate.toDateString());

				for (let paymentCount = 0; paymentCount < country.city[cityCount].address[addressCount].staff[staffCount].payment.length; paymentCount++) {
					expect(country.city[cityCount].address[addressCount].staff[staffCount].payment[paymentCount].amount).toBeCloseTo(countryInput.city[cityCount].address[addressCount].staff[staffCount].payment[paymentCount].amount);
					expect(country.city[cityCount].address[addressCount].staff[staffCount].payment[paymentCount].paymentDate.toDateString()).toEqual(countryInput.city[cityCount].address[addressCount].staff[staffCount].payment[paymentCount].paymentDate.toDateString());
					expect(country.city[cityCount].address[addressCount].staff[staffCount].payment[paymentCount].lastUpdate!.toDateString()).toEqual(countryInput.city[cityCount].address[addressCount].staff[staffCount].payment[paymentCount].lastUpdate!.toDateString());
				}

				for (let rentalCount = 0; rentalCount < country.city[cityCount].address[addressCount].staff[staffCount].rental.length; rentalCount++) {
					expect(country.city[cityCount].address[addressCount].staff[staffCount].rental[rentalCount].rentalDate.toDateString()).toEqual(countryInput.city[cityCount].address[addressCount].staff[staffCount].rental[rentalCount].rentalDate.toDateString());
					expect(country.city[cityCount].address[addressCount].staff[staffCount].rental[rentalCount].returnDate!.toDateString()).toEqual(countryInput.city[cityCount].address[addressCount].staff[staffCount].rental[rentalCount].returnDate!.toDateString());
					expect(country.city[cityCount].address[addressCount].staff[staffCount].rental[rentalCount].lastUpdate.toDateString()).toEqual(countryInput.city[cityCount].address[addressCount].staff[staffCount].rental[rentalCount].lastUpdate.toDateString());

					for (let paymentCount = 0; paymentCount < country.city[cityCount].address[addressCount].staff[staffCount].rental[rentalCount].payment!.length; paymentCount++) {
						expect(country.city[cityCount].address[addressCount].staff[staffCount].rental[rentalCount].payment![paymentCount].amount).toBeCloseTo(countryInput.city[cityCount].address[addressCount].staff[staffCount].rental[rentalCount].payment![paymentCount].amount);
						expect(country.city[cityCount].address[addressCount].staff[staffCount].rental[rentalCount].payment![paymentCount].paymentDate.toDateString()).toEqual(countryInput.city[cityCount].address[addressCount].staff[staffCount].rental[rentalCount].payment![paymentCount].paymentDate.toDateString());
						expect(country.city[cityCount].address[addressCount].staff[staffCount].rental[rentalCount].payment![paymentCount].lastUpdate!.toDateString()).toEqual(countryInput.city[cityCount].address[addressCount].staff[staffCount].rental[rentalCount].payment![paymentCount].lastUpdate!.toDateString());
					}
				}
			}

			for (let storeCount = 0; storeCount < country.city[cityCount].address[addressCount].store.length; storeCount++) {
				expect(country.city[cityCount].address[addressCount].store[storeCount].lastUpdate.toDateString()).toEqual(countryInput.city[cityCount].address[addressCount].store[storeCount].lastUpdate.toDateString());

				for (let customerCount = 0; customerCount < country.city[cityCount].address[addressCount].store[storeCount].customer.length; customerCount++) {
					expect(country.city[cityCount].address[addressCount].store[storeCount].customer[customerCount].firstName).toEqual(countryInput.city[cityCount].address[addressCount].store[storeCount].customer[customerCount].firstName);
					expect(country.city[cityCount].address[addressCount].store[storeCount].customer[customerCount].lastName).toEqual(countryInput.city[cityCount].address[addressCount].store[storeCount].customer[customerCount].lastName);
					expect(country.city[cityCount].address[addressCount].store[storeCount].customer[customerCount].email!).toEqual(countryInput.city[cityCount].address[addressCount].store[storeCount].customer[customerCount].email!);
					expect(country.city[cityCount].address[addressCount].store[storeCount].customer[customerCount].active).toEqual(countryInput.city[cityCount].address[addressCount].store[storeCount].customer[customerCount].active);
					expect(country.city[cityCount].address[addressCount].store[storeCount].customer[customerCount].createDate.toDateString()).toEqual(countryInput.city[cityCount].address[addressCount].store[storeCount].customer[customerCount].createDate.toDateString());
					expect(country.city[cityCount].address[addressCount].store[storeCount].customer[customerCount].lastUpdate!.toDateString()).toEqual(countryInput.city[cityCount].address[addressCount].store[storeCount].customer[customerCount].lastUpdate!.toDateString());

					for (let paymentCount = 0; paymentCount < country.city[cityCount].address[addressCount].store[storeCount].customer[customerCount].payment.length; paymentCount++) {
						expect(country.city[cityCount].address[addressCount].store[storeCount].customer[customerCount].payment[paymentCount].amount).toBeCloseTo(countryInput.city[cityCount].address[addressCount].store[storeCount].customer[customerCount].payment[paymentCount].amount);
						expect(country.city[cityCount].address[addressCount].store[storeCount].customer[customerCount].payment[paymentCount].paymentDate.toDateString()).toEqual(countryInput.city[cityCount].address[addressCount].store[storeCount].customer[customerCount].payment[paymentCount].paymentDate.toDateString());
						expect(country.city[cityCount].address[addressCount].store[storeCount].customer[customerCount].payment[paymentCount].lastUpdate!.toDateString()).toEqual(countryInput.city[cityCount].address[addressCount].store[storeCount].customer[customerCount].payment[paymentCount].lastUpdate!.toDateString());
					}

					for (let rentalCount = 0; rentalCount < country.city[cityCount].address[addressCount].store[storeCount].customer[customerCount].rental.length; rentalCount++) {
						expect(country.city[cityCount].address[addressCount].store[storeCount].customer[customerCount].rental[rentalCount].rentalDate.toDateString()).toEqual(countryInput.city[cityCount].address[addressCount].store[storeCount].customer[customerCount].rental[rentalCount].rentalDate.toDateString());
						expect(country.city[cityCount].address[addressCount].store[storeCount].customer[customerCount].rental[rentalCount].returnDate!.toDateString()).toEqual(countryInput.city[cityCount].address[addressCount].store[storeCount].customer[customerCount].rental[rentalCount].returnDate!.toDateString());
						expect(country.city[cityCount].address[addressCount].store[storeCount].customer[customerCount].rental[rentalCount].lastUpdate.toDateString()).toEqual(countryInput.city[cityCount].address[addressCount].store[storeCount].customer[customerCount].rental[rentalCount].lastUpdate.toDateString());

						for (let paymentCount = 0; paymentCount < country.city[cityCount].address[addressCount].store[storeCount].customer[customerCount].rental[rentalCount].payment!.length; paymentCount++) {
							expect(country.city[cityCount].address[addressCount].store[storeCount].customer[customerCount].rental[rentalCount].payment![paymentCount].amount).toBeCloseTo(countryInput.city[cityCount].address[addressCount].store[storeCount].customer[customerCount].rental[rentalCount].payment![paymentCount].amount);
							expect(country.city[cityCount].address[addressCount].store[storeCount].customer[customerCount].rental[rentalCount].payment![paymentCount].paymentDate.toDateString()).toEqual(countryInput.city[cityCount].address[addressCount].store[storeCount].customer[customerCount].rental[rentalCount].payment![paymentCount].paymentDate.toDateString());
							expect(country.city[cityCount].address[addressCount].store[storeCount].customer[customerCount].rental[rentalCount].payment![paymentCount].lastUpdate!.toDateString()).toEqual(countryInput.city[cityCount].address[addressCount].store[storeCount].customer[customerCount].rental[rentalCount].payment![paymentCount].lastUpdate!.toDateString());
						}
					}
				}

				for (let inventoryCount = 0; inventoryCount < country.city[cityCount].address[addressCount].store[storeCount].inventory.length; inventoryCount++) {
					expect(country.city[cityCount].address[addressCount].store[storeCount].inventory[inventoryCount].lastUpdate.toDateString()).toEqual(countryInput.city[cityCount].address[addressCount].store[storeCount].inventory[inventoryCount].lastUpdate.toDateString());

					for (let rentalCount = 0; rentalCount < country.city[cityCount].address[addressCount].store[storeCount].inventory[inventoryCount].rental.length; rentalCount++) {
						expect(country.city[cityCount].address[addressCount].store[storeCount].inventory[inventoryCount].rental[rentalCount].rentalDate.toDateString()).toEqual(countryInput.city[cityCount].address[addressCount].store[storeCount].inventory[inventoryCount].rental[rentalCount].rentalDate.toDateString());
						expect(country.city[cityCount].address[addressCount].store[storeCount].inventory[inventoryCount].rental[rentalCount].returnDate!.toDateString()).toEqual(countryInput.city[cityCount].address[addressCount].store[storeCount].inventory[inventoryCount].rental[rentalCount].returnDate!.toDateString());
						expect(country.city[cityCount].address[addressCount].store[storeCount].inventory[inventoryCount].rental[rentalCount].lastUpdate.toDateString()).toEqual(countryInput.city[cityCount].address[addressCount].store[storeCount].inventory[inventoryCount].rental[rentalCount].lastUpdate.toDateString());

						for (let paymentCount = 0; paymentCount < country.city[cityCount].address[addressCount].store[storeCount].inventory[inventoryCount].rental[rentalCount].payment!.length; paymentCount++) {
							expect(country.city[cityCount].address[addressCount].store[storeCount].inventory[inventoryCount].rental[rentalCount].payment![paymentCount].amount).toBeCloseTo(countryInput.city[cityCount].address[addressCount].store[storeCount].inventory[inventoryCount].rental[rentalCount].payment![paymentCount].amount);
							expect(country.city[cityCount].address[addressCount].store[storeCount].inventory[inventoryCount].rental[rentalCount].payment![paymentCount].paymentDate.toDateString()).toEqual(countryInput.city[cityCount].address[addressCount].store[storeCount].inventory[inventoryCount].rental[rentalCount].payment![paymentCount].paymentDate.toDateString());
							expect(country.city[cityCount].address[addressCount].store[storeCount].inventory[inventoryCount].rental[rentalCount].payment![paymentCount].lastUpdate!.toDateString()).toEqual(countryInput.city[cityCount].address[addressCount].store[storeCount].inventory[inventoryCount].rental[rentalCount].payment![paymentCount].lastUpdate!.toDateString());
						}
					}
				}

				for (let staffCount = 0; staffCount < country.city[cityCount].address[addressCount].store[storeCount].staff.length; staffCount++) {
					expect(country.city[cityCount].address[addressCount].store[storeCount].staff[staffCount].firstName).toEqual(countryInput.city[cityCount].address[addressCount].store[storeCount].staff[staffCount].firstName);
					expect(country.city[cityCount].address[addressCount].store[storeCount].staff[staffCount].lastName).toEqual(countryInput.city[cityCount].address[addressCount].store[storeCount].staff[staffCount].lastName);
					expect(country.city[cityCount].address[addressCount].store[storeCount].staff[staffCount].picture!).toEqual(countryInput.city[cityCount].address[addressCount].store[storeCount].staff[staffCount].picture!);
					expect(country.city[cityCount].address[addressCount].store[storeCount].staff[staffCount].email!).toEqual(countryInput.city[cityCount].address[addressCount].store[storeCount].staff[staffCount].email!);
					expect(country.city[cityCount].address[addressCount].store[storeCount].staff[staffCount].active).toEqual(countryInput.city[cityCount].address[addressCount].store[storeCount].staff[staffCount].active);
					expect(country.city[cityCount].address[addressCount].store[storeCount].staff[staffCount].username).toEqual(countryInput.city[cityCount].address[addressCount].store[storeCount].staff[staffCount].username);
					expect(country.city[cityCount].address[addressCount].store[storeCount].staff[staffCount].password!).toEqual(countryInput.city[cityCount].address[addressCount].store[storeCount].staff[staffCount].password!);
					expect(country.city[cityCount].address[addressCount].store[storeCount].staff[staffCount].lastUpdate.toDateString()).toEqual(countryInput.city[cityCount].address[addressCount].store[storeCount].staff[staffCount].lastUpdate.toDateString());

					for (let paymentCount = 0; paymentCount < country.city[cityCount].address[addressCount].store[storeCount].staff[staffCount].payment.length; paymentCount++) {
						expect(country.city[cityCount].address[addressCount].store[storeCount].staff[staffCount].payment[paymentCount].amount).toBeCloseTo(countryInput.city[cityCount].address[addressCount].store[storeCount].staff[staffCount].payment[paymentCount].amount);
						expect(country.city[cityCount].address[addressCount].store[storeCount].staff[staffCount].payment[paymentCount].paymentDate.toDateString()).toEqual(countryInput.city[cityCount].address[addressCount].store[storeCount].staff[staffCount].payment[paymentCount].paymentDate.toDateString());
						expect(country.city[cityCount].address[addressCount].store[storeCount].staff[staffCount].payment[paymentCount].lastUpdate!.toDateString()).toEqual(countryInput.city[cityCount].address[addressCount].store[storeCount].staff[staffCount].payment[paymentCount].lastUpdate!.toDateString());
					}

					for (let rentalCount = 0; rentalCount < country.city[cityCount].address[addressCount].store[storeCount].staff[staffCount].rental.length; rentalCount++) {
						expect(country.city[cityCount].address[addressCount].store[storeCount].staff[staffCount].rental[rentalCount].rentalDate.toDateString()).toEqual(countryInput.city[cityCount].address[addressCount].store[storeCount].staff[staffCount].rental[rentalCount].rentalDate.toDateString());
						expect(country.city[cityCount].address[addressCount].store[storeCount].staff[staffCount].rental[rentalCount].returnDate!.toDateString()).toEqual(countryInput.city[cityCount].address[addressCount].store[storeCount].staff[staffCount].rental[rentalCount].returnDate!.toDateString());
						expect(country.city[cityCount].address[addressCount].store[storeCount].staff[staffCount].rental[rentalCount].lastUpdate.toDateString()).toEqual(countryInput.city[cityCount].address[addressCount].store[storeCount].staff[staffCount].rental[rentalCount].lastUpdate.toDateString());

						for (let paymentCount = 0; paymentCount < country.city[cityCount].address[addressCount].store[storeCount].staff[staffCount].rental[rentalCount].payment!.length; paymentCount++) {
							expect(country.city[cityCount].address[addressCount].store[storeCount].staff[staffCount].rental[rentalCount].payment![paymentCount].amount).toBeCloseTo(countryInput.city[cityCount].address[addressCount].store[storeCount].staff[staffCount].rental[rentalCount].payment![paymentCount].amount);
							expect(country.city[cityCount].address[addressCount].store[storeCount].staff[staffCount].rental[rentalCount].payment![paymentCount].paymentDate.toDateString()).toEqual(countryInput.city[cityCount].address[addressCount].store[storeCount].staff[staffCount].rental[rentalCount].payment![paymentCount].paymentDate.toDateString());
							expect(country.city[cityCount].address[addressCount].store[storeCount].staff[staffCount].rental[rentalCount].payment![paymentCount].lastUpdate!.toDateString()).toEqual(countryInput.city[cityCount].address[addressCount].store[storeCount].staff[staffCount].rental[rentalCount].payment![paymentCount].lastUpdate!.toDateString());
						}
					}
				}
			}
		}
	}
}

function compareCustomer(customerInput: CustomerInput, customer: Customer) {
	expect(customer.firstName).toEqual(customerInput.firstName);
	expect(customer.lastName).toEqual(customerInput.lastName);
	expect(customer.email!).toEqual(customerInput.email!);
	expect(customer.active).toEqual(customerInput.active);
	expect(customer.createDate.toDateString()).toEqual(customerInput.createDate.toDateString());
	expect(customer.lastUpdate!.toDateString()).toEqual(customerInput.lastUpdate!.toDateString());

	for (let paymentCount = 0; paymentCount < customer.payment.length; paymentCount++) {
		expect(customer.payment[paymentCount].amount).toBeCloseTo(customerInput.payment[paymentCount].amount);
		expect(customer.payment[paymentCount].paymentDate.toDateString()).toEqual(customerInput.payment[paymentCount].paymentDate.toDateString());
		expect(customer.payment[paymentCount].lastUpdate!.toDateString()).toEqual(customerInput.payment[paymentCount].lastUpdate!.toDateString());
	}

	for (let rentalCount = 0; rentalCount < customer.rental.length; rentalCount++) {
		expect(customer.rental[rentalCount].rentalDate.toDateString()).toEqual(customerInput.rental[rentalCount].rentalDate.toDateString());
		expect(customer.rental[rentalCount].returnDate!.toDateString()).toEqual(customerInput.rental[rentalCount].returnDate!.toDateString());
		expect(customer.rental[rentalCount].lastUpdate.toDateString()).toEqual(customerInput.rental[rentalCount].lastUpdate.toDateString());

		for (let paymentCount = 0; paymentCount < customer.rental[rentalCount].payment!.length; paymentCount++) {
			expect(customer.rental[rentalCount].payment![paymentCount].amount).toBeCloseTo(customerInput.rental[rentalCount].payment![paymentCount].amount);
			expect(customer.rental[rentalCount].payment![paymentCount].paymentDate.toDateString()).toEqual(customerInput.rental[rentalCount].payment![paymentCount].paymentDate.toDateString());
			expect(customer.rental[rentalCount].payment![paymentCount].lastUpdate!.toDateString()).toEqual(customerInput.rental[rentalCount].payment![paymentCount].lastUpdate!.toDateString());
		}
	}
}

function compareFilm(filmInput: FilmInput, film: Film) {
	expect(film.title).toEqual(filmInput.title);
	expect(film.description!).toEqual(filmInput.description!);
	expect(film.releaseYear!).toEqual(filmInput.releaseYear!);
	expect(film.rentalDuration).toEqual(filmInput.rentalDuration);
	expect(film.rentalRate).toBeCloseTo(filmInput.rentalRate);
	expect(film.length!).toEqual(filmInput.length!);
	expect(film.replacementCost).toBeCloseTo(filmInput.replacementCost);
	expect(film.rating!).toEqual(filmInput.rating!);
	expect(film.specialFeatures!.length).toEqual(filmInput.specialFeatures!.length);

	for (let specialFeaturesCount = 0; specialFeaturesCount < film.specialFeatures!.length; specialFeaturesCount++) {
		expect(film.specialFeatures![specialFeaturesCount]).toEqual(filmInput.specialFeatures![specialFeaturesCount]);
	}
	expect(film.lastUpdate.toDateString()).toEqual(filmInput.lastUpdate.toDateString());

	for (let filmActorCount = 0; filmActorCount < film.filmActor.length; filmActorCount++) {
		expect(film.filmActor[filmActorCount].lastUpdate.toDateString()).toEqual(filmInput.filmActor[filmActorCount].lastUpdate.toDateString());
	}

	for (let filmCategoryCount = 0; filmCategoryCount < film.filmCategory.length; filmCategoryCount++) {
		expect(film.filmCategory[filmCategoryCount].lastUpdate.toDateString()).toEqual(filmInput.filmCategory[filmCategoryCount].lastUpdate.toDateString());
	}

	for (let inventoryCount = 0; inventoryCount < film.inventory.length; inventoryCount++) {
		expect(film.inventory[inventoryCount].lastUpdate.toDateString()).toEqual(filmInput.inventory[inventoryCount].lastUpdate.toDateString());

		for (let rentalCount = 0; rentalCount < film.inventory[inventoryCount].rental.length; rentalCount++) {
			expect(film.inventory[inventoryCount].rental[rentalCount].rentalDate.toDateString()).toEqual(filmInput.inventory[inventoryCount].rental[rentalCount].rentalDate.toDateString());
			expect(film.inventory[inventoryCount].rental[rentalCount].returnDate!.toDateString()).toEqual(filmInput.inventory[inventoryCount].rental[rentalCount].returnDate!.toDateString());
			expect(film.inventory[inventoryCount].rental[rentalCount].lastUpdate.toDateString()).toEqual(filmInput.inventory[inventoryCount].rental[rentalCount].lastUpdate.toDateString());

			for (let paymentCount = 0; paymentCount < film.inventory[inventoryCount].rental[rentalCount].payment!.length; paymentCount++) {
				expect(film.inventory[inventoryCount].rental[rentalCount].payment![paymentCount].amount).toBeCloseTo(filmInput.inventory[inventoryCount].rental[rentalCount].payment![paymentCount].amount);
				expect(film.inventory[inventoryCount].rental[rentalCount].payment![paymentCount].paymentDate.toDateString()).toEqual(filmInput.inventory[inventoryCount].rental[rentalCount].payment![paymentCount].paymentDate.toDateString());
				expect(film.inventory[inventoryCount].rental[rentalCount].payment![paymentCount].lastUpdate!.toDateString()).toEqual(filmInput.inventory[inventoryCount].rental[rentalCount].payment![paymentCount].lastUpdate!.toDateString());
			}
		}
	}
}

function compareFilmActor(filmActorInput: FilmActorInput, filmActor: FilmActor) {
	expect(filmActor.lastUpdate.toDateString()).toEqual(filmActorInput.lastUpdate.toDateString());
}

function compareFilmCategory(filmCategoryInput: FilmCategoryInput, filmCategory: FilmCategory) {
	expect(filmCategory.lastUpdate.toDateString()).toEqual(filmCategoryInput.lastUpdate.toDateString());
}

function compareFilmText(filmTextInput: FilmTextInput, filmText: FilmText) {
	expect(filmText.filmId).toEqual(filmTextInput.filmId);
	expect(filmText.title).toEqual(filmTextInput.title);
	expect(filmText.description!).toEqual(filmTextInput.description!);
}

function compareInventory(inventoryInput: InventoryInput, inventory: Inventory) {
	expect(inventory.lastUpdate.toDateString()).toEqual(inventoryInput.lastUpdate.toDateString());

	for (let rentalCount = 0; rentalCount < inventory.rental.length; rentalCount++) {
		expect(inventory.rental[rentalCount].rentalDate.toDateString()).toEqual(inventoryInput.rental[rentalCount].rentalDate.toDateString());
		expect(inventory.rental[rentalCount].returnDate!.toDateString()).toEqual(inventoryInput.rental[rentalCount].returnDate!.toDateString());
		expect(inventory.rental[rentalCount].lastUpdate.toDateString()).toEqual(inventoryInput.rental[rentalCount].lastUpdate.toDateString());

		for (let paymentCount = 0; paymentCount < inventory.rental[rentalCount].payment!.length; paymentCount++) {
			expect(inventory.rental[rentalCount].payment![paymentCount].amount).toBeCloseTo(inventoryInput.rental[rentalCount].payment![paymentCount].amount);
			expect(inventory.rental[rentalCount].payment![paymentCount].paymentDate.toDateString()).toEqual(inventoryInput.rental[rentalCount].payment![paymentCount].paymentDate.toDateString());
			expect(inventory.rental[rentalCount].payment![paymentCount].lastUpdate!.toDateString()).toEqual(inventoryInput.rental[rentalCount].payment![paymentCount].lastUpdate!.toDateString());
		}
	}
}

function compareLanguage(languageInput: LanguageInput, language: Language) {
	expect(language.name).toEqual(languageInput.name);
	expect(language.lastUpdate.toDateString()).toEqual(languageInput.lastUpdate.toDateString());

	for (let filmCount = 0; filmCount < language.film!.length; filmCount++) {
		expect(language.film![filmCount].title).toEqual(languageInput.film![filmCount].title);
		expect(language.film![filmCount].description!).toEqual(languageInput.film![filmCount].description!);
		expect(language.film![filmCount].releaseYear!).toEqual(languageInput.film![filmCount].releaseYear!);
		expect(language.film![filmCount].rentalDuration).toEqual(languageInput.film![filmCount].rentalDuration);
		expect(language.film![filmCount].rentalRate).toBeCloseTo(languageInput.film![filmCount].rentalRate);
		expect(language.film![filmCount].length!).toEqual(languageInput.film![filmCount].length!);
		expect(language.film![filmCount].replacementCost).toBeCloseTo(languageInput.film![filmCount].replacementCost);
		expect(language.film![filmCount].rating!).toEqual(languageInput.film![filmCount].rating!);
		expect(language.film![filmCount].specialFeatures!.length).toEqual(languageInput.film![filmCount].specialFeatures!.length);

		for (let specialFeaturesCount = 0; specialFeaturesCount < language.film![filmCount].specialFeatures!.length; specialFeaturesCount++) {
			expect(language.film![filmCount].specialFeatures![specialFeaturesCount]).toEqual(languageInput.film![filmCount].specialFeatures![specialFeaturesCount]);
		}
		expect(language.film![filmCount].lastUpdate.toDateString()).toEqual(languageInput.film![filmCount].lastUpdate.toDateString());

		for (let filmActorCount = 0; filmActorCount < language.film![filmCount].filmActor.length; filmActorCount++) {
			expect(language.film![filmCount].filmActor[filmActorCount].lastUpdate.toDateString()).toEqual(languageInput.film![filmCount].filmActor[filmActorCount].lastUpdate.toDateString());
		}

		for (let filmCategoryCount = 0; filmCategoryCount < language.film![filmCount].filmCategory.length; filmCategoryCount++) {
			expect(language.film![filmCount].filmCategory[filmCategoryCount].lastUpdate.toDateString()).toEqual(languageInput.film![filmCount].filmCategory[filmCategoryCount].lastUpdate.toDateString());
		}

		for (let inventoryCount = 0; inventoryCount < language.film![filmCount].inventory.length; inventoryCount++) {
			expect(language.film![filmCount].inventory[inventoryCount].lastUpdate.toDateString()).toEqual(languageInput.film![filmCount].inventory[inventoryCount].lastUpdate.toDateString());

			for (let rentalCount = 0; rentalCount < language.film![filmCount].inventory[inventoryCount].rental.length; rentalCount++) {
				expect(language.film![filmCount].inventory[inventoryCount].rental[rentalCount].rentalDate.toDateString()).toEqual(languageInput.film![filmCount].inventory[inventoryCount].rental[rentalCount].rentalDate.toDateString());
				expect(language.film![filmCount].inventory[inventoryCount].rental[rentalCount].returnDate!.toDateString()).toEqual(languageInput.film![filmCount].inventory[inventoryCount].rental[rentalCount].returnDate!.toDateString());
				expect(language.film![filmCount].inventory[inventoryCount].rental[rentalCount].lastUpdate.toDateString()).toEqual(languageInput.film![filmCount].inventory[inventoryCount].rental[rentalCount].lastUpdate.toDateString());

				for (let paymentCount = 0; paymentCount < language.film![filmCount].inventory[inventoryCount].rental[rentalCount].payment!.length; paymentCount++) {
					expect(language.film![filmCount].inventory[inventoryCount].rental[rentalCount].payment![paymentCount].amount).toBeCloseTo(languageInput.film![filmCount].inventory[inventoryCount].rental[rentalCount].payment![paymentCount].amount);
					expect(language.film![filmCount].inventory[inventoryCount].rental[rentalCount].payment![paymentCount].paymentDate.toDateString()).toEqual(languageInput.film![filmCount].inventory[inventoryCount].rental[rentalCount].payment![paymentCount].paymentDate.toDateString());
					expect(language.film![filmCount].inventory[inventoryCount].rental[rentalCount].payment![paymentCount].lastUpdate!.toDateString()).toEqual(languageInput.film![filmCount].inventory[inventoryCount].rental[rentalCount].payment![paymentCount].lastUpdate!.toDateString());
				}
			}
		}
	}
}

function comparePayment(paymentInput: PaymentInput, payment: Payment) {
	expect(payment.amount).toBeCloseTo(paymentInput.amount);
	expect(payment.paymentDate.toDateString()).toEqual(paymentInput.paymentDate.toDateString());
	expect(payment.lastUpdate!.toDateString()).toEqual(paymentInput.lastUpdate!.toDateString());
}

function compareRental(rentalInput: RentalInput, rental: Rental) {
	expect(rental.rentalDate.toDateString()).toEqual(rentalInput.rentalDate.toDateString());
	expect(rental.returnDate!.toDateString()).toEqual(rentalInput.returnDate!.toDateString());
	expect(rental.lastUpdate.toDateString()).toEqual(rentalInput.lastUpdate.toDateString());

	for (let paymentCount = 0; paymentCount < rental.payment!.length; paymentCount++) {
		expect(rental.payment![paymentCount].amount).toBeCloseTo(rentalInput.payment![paymentCount].amount);
		expect(rental.payment![paymentCount].paymentDate.toDateString()).toEqual(rentalInput.payment![paymentCount].paymentDate.toDateString());
		expect(rental.payment![paymentCount].lastUpdate!.toDateString()).toEqual(rentalInput.payment![paymentCount].lastUpdate!.toDateString());
	}
}

function compareStore(storeInput: StoreInput, store: Store) {
	expect(store.lastUpdate.toDateString()).toEqual(storeInput.lastUpdate.toDateString());

	for (let customerCount = 0; customerCount < store.customer.length; customerCount++) {
		expect(store.customer[customerCount].firstName).toEqual(storeInput.customer[customerCount].firstName);
		expect(store.customer[customerCount].lastName).toEqual(storeInput.customer[customerCount].lastName);
		expect(store.customer[customerCount].email!).toEqual(storeInput.customer[customerCount].email!);
		expect(store.customer[customerCount].active).toEqual(storeInput.customer[customerCount].active);
		expect(store.customer[customerCount].createDate.toDateString()).toEqual(storeInput.customer[customerCount].createDate.toDateString());
		expect(store.customer[customerCount].lastUpdate!.toDateString()).toEqual(storeInput.customer[customerCount].lastUpdate!.toDateString());

		for (let paymentCount = 0; paymentCount < store.customer[customerCount].payment.length; paymentCount++) {
			expect(store.customer[customerCount].payment[paymentCount].amount).toBeCloseTo(storeInput.customer[customerCount].payment[paymentCount].amount);
			expect(store.customer[customerCount].payment[paymentCount].paymentDate.toDateString()).toEqual(storeInput.customer[customerCount].payment[paymentCount].paymentDate.toDateString());
			expect(store.customer[customerCount].payment[paymentCount].lastUpdate!.toDateString()).toEqual(storeInput.customer[customerCount].payment[paymentCount].lastUpdate!.toDateString());
		}

		for (let rentalCount = 0; rentalCount < store.customer[customerCount].rental.length; rentalCount++) {
			expect(store.customer[customerCount].rental[rentalCount].rentalDate.toDateString()).toEqual(storeInput.customer[customerCount].rental[rentalCount].rentalDate.toDateString());
			expect(store.customer[customerCount].rental[rentalCount].returnDate!.toDateString()).toEqual(storeInput.customer[customerCount].rental[rentalCount].returnDate!.toDateString());
			expect(store.customer[customerCount].rental[rentalCount].lastUpdate.toDateString()).toEqual(storeInput.customer[customerCount].rental[rentalCount].lastUpdate.toDateString());

			for (let paymentCount = 0; paymentCount < store.customer[customerCount].rental[rentalCount].payment!.length; paymentCount++) {
				expect(store.customer[customerCount].rental[rentalCount].payment![paymentCount].amount).toBeCloseTo(storeInput.customer[customerCount].rental[rentalCount].payment![paymentCount].amount);
				expect(store.customer[customerCount].rental[rentalCount].payment![paymentCount].paymentDate.toDateString()).toEqual(storeInput.customer[customerCount].rental[rentalCount].payment![paymentCount].paymentDate.toDateString());
				expect(store.customer[customerCount].rental[rentalCount].payment![paymentCount].lastUpdate!.toDateString()).toEqual(storeInput.customer[customerCount].rental[rentalCount].payment![paymentCount].lastUpdate!.toDateString());
			}
		}
	}

	for (let inventoryCount = 0; inventoryCount < store.inventory.length; inventoryCount++) {
		expect(store.inventory[inventoryCount].lastUpdate.toDateString()).toEqual(storeInput.inventory[inventoryCount].lastUpdate.toDateString());

		for (let rentalCount = 0; rentalCount < store.inventory[inventoryCount].rental.length; rentalCount++) {
			expect(store.inventory[inventoryCount].rental[rentalCount].rentalDate.toDateString()).toEqual(storeInput.inventory[inventoryCount].rental[rentalCount].rentalDate.toDateString());
			expect(store.inventory[inventoryCount].rental[rentalCount].returnDate!.toDateString()).toEqual(storeInput.inventory[inventoryCount].rental[rentalCount].returnDate!.toDateString());
			expect(store.inventory[inventoryCount].rental[rentalCount].lastUpdate.toDateString()).toEqual(storeInput.inventory[inventoryCount].rental[rentalCount].lastUpdate.toDateString());

			for (let paymentCount = 0; paymentCount < store.inventory[inventoryCount].rental[rentalCount].payment!.length; paymentCount++) {
				expect(store.inventory[inventoryCount].rental[rentalCount].payment![paymentCount].amount).toBeCloseTo(storeInput.inventory[inventoryCount].rental[rentalCount].payment![paymentCount].amount);
				expect(store.inventory[inventoryCount].rental[rentalCount].payment![paymentCount].paymentDate.toDateString()).toEqual(storeInput.inventory[inventoryCount].rental[rentalCount].payment![paymentCount].paymentDate.toDateString());
				expect(store.inventory[inventoryCount].rental[rentalCount].payment![paymentCount].lastUpdate!.toDateString()).toEqual(storeInput.inventory[inventoryCount].rental[rentalCount].payment![paymentCount].lastUpdate!.toDateString());
			}
		}
	}

	for (let staffCount = 0; staffCount < store.staff.length; staffCount++) {
		expect(store.staff[staffCount].firstName).toEqual(storeInput.staff[staffCount].firstName);
		expect(store.staff[staffCount].lastName).toEqual(storeInput.staff[staffCount].lastName);
		expect(store.staff[staffCount].picture!).toEqual(storeInput.staff[staffCount].picture!);
		expect(store.staff[staffCount].email!).toEqual(storeInput.staff[staffCount].email!);
		expect(store.staff[staffCount].active).toEqual(storeInput.staff[staffCount].active);
		expect(store.staff[staffCount].username).toEqual(storeInput.staff[staffCount].username);
		expect(store.staff[staffCount].password!).toEqual(storeInput.staff[staffCount].password!);
		expect(store.staff[staffCount].lastUpdate.toDateString()).toEqual(storeInput.staff[staffCount].lastUpdate.toDateString());

		for (let paymentCount = 0; paymentCount < store.staff[staffCount].payment.length; paymentCount++) {
			expect(store.staff[staffCount].payment[paymentCount].amount).toBeCloseTo(storeInput.staff[staffCount].payment[paymentCount].amount);
			expect(store.staff[staffCount].payment[paymentCount].paymentDate.toDateString()).toEqual(storeInput.staff[staffCount].payment[paymentCount].paymentDate.toDateString());
			expect(store.staff[staffCount].payment[paymentCount].lastUpdate!.toDateString()).toEqual(storeInput.staff[staffCount].payment[paymentCount].lastUpdate!.toDateString());
		}

		for (let rentalCount = 0; rentalCount < store.staff[staffCount].rental.length; rentalCount++) {
			expect(store.staff[staffCount].rental[rentalCount].rentalDate.toDateString()).toEqual(storeInput.staff[staffCount].rental[rentalCount].rentalDate.toDateString());
			expect(store.staff[staffCount].rental[rentalCount].returnDate!.toDateString()).toEqual(storeInput.staff[staffCount].rental[rentalCount].returnDate!.toDateString());
			expect(store.staff[staffCount].rental[rentalCount].lastUpdate.toDateString()).toEqual(storeInput.staff[staffCount].rental[rentalCount].lastUpdate.toDateString());

			for (let paymentCount = 0; paymentCount < store.staff[staffCount].rental[rentalCount].payment!.length; paymentCount++) {
				expect(store.staff[staffCount].rental[rentalCount].payment![paymentCount].amount).toBeCloseTo(storeInput.staff[staffCount].rental[rentalCount].payment![paymentCount].amount);
				expect(store.staff[staffCount].rental[rentalCount].payment![paymentCount].paymentDate.toDateString()).toEqual(storeInput.staff[staffCount].rental[rentalCount].payment![paymentCount].paymentDate.toDateString());
				expect(store.staff[staffCount].rental[rentalCount].payment![paymentCount].lastUpdate!.toDateString()).toEqual(storeInput.staff[staffCount].rental[rentalCount].payment![paymentCount].lastUpdate!.toDateString());
			}
		}
	}
}

function compareStaff(staffInput: StaffInput, staff: Staff) {
	expect(staff.firstName).toEqual(staffInput.firstName);
	expect(staff.lastName).toEqual(staffInput.lastName);
	expect(staff.picture!).toEqual(staffInput.picture!);
	expect(staff.email!).toEqual(staffInput.email!);
	expect(staff.active).toEqual(staffInput.active);
	expect(staff.username).toEqual(staffInput.username);
	expect(staff.password!).toEqual(staffInput.password!);
	expect(staff.lastUpdate.toDateString()).toEqual(staffInput.lastUpdate.toDateString());

	for (let paymentCount = 0; paymentCount < staff.payment.length; paymentCount++) {
		expect(staff.payment[paymentCount].amount).toBeCloseTo(staffInput.payment[paymentCount].amount);
		expect(staff.payment[paymentCount].paymentDate.toDateString()).toEqual(staffInput.payment[paymentCount].paymentDate.toDateString());
		expect(staff.payment[paymentCount].lastUpdate!.toDateString()).toEqual(staffInput.payment[paymentCount].lastUpdate!.toDateString());
	}

	for (let rentalCount = 0; rentalCount < staff.rental.length; rentalCount++) {
		expect(staff.rental[rentalCount].rentalDate.toDateString()).toEqual(staffInput.rental[rentalCount].rentalDate.toDateString());
		expect(staff.rental[rentalCount].returnDate!.toDateString()).toEqual(staffInput.rental[rentalCount].returnDate!.toDateString());
		expect(staff.rental[rentalCount].lastUpdate.toDateString()).toEqual(staffInput.rental[rentalCount].lastUpdate.toDateString());

		for (let paymentCount = 0; paymentCount < staff.rental[rentalCount].payment!.length; paymentCount++) {
			expect(staff.rental[rentalCount].payment![paymentCount].amount).toBeCloseTo(staffInput.rental[rentalCount].payment![paymentCount].amount);
			expect(staff.rental[rentalCount].payment![paymentCount].paymentDate.toDateString()).toEqual(staffInput.rental[rentalCount].payment![paymentCount].paymentDate.toDateString());
			expect(staff.rental[rentalCount].payment![paymentCount].lastUpdate!.toDateString()).toEqual(staffInput.rental[rentalCount].payment![paymentCount].lastUpdate!.toDateString());
		}
	}
}

describe("API Tests", () => {
	const url: string = "http://127.0.0.1:9000/api";

	test("Test Actor.readActorByActorId", async () => {
		const initialCount: number = await readActorCount(url, []);
		const actorInput: ActorInput = createActorInput();
		const createdActor: Actor | undefined = await createActor(url, actorInput, []);

		if (!createdActor) {
			throw new Error("Cannot create Actor");
		}

		compareActor(actorInput, createdActor);

		const postCreateCount: number = await readActorCount(url, []);

		expect(postCreateCount).toBeGreaterThanOrEqual(initialCount + 1);

		const pagedActor: Actor[] = await readActorByPage(url, initialCount, 1, [], []);

		expect(pagedActor.length).toBeGreaterThan(0);

		const foundActorByActorId: Actor | undefined = await readActorByActorId(url, createdActor.actorId, []);

		if (!foundActorByActorId) {
			throw new Error("Cannot find Actor");
		}

		expect(isEqual(foundActorByActorId, createdActor)).toBeTruthy();

		const changeActor: ActorInput = copyActorInput(createdActor);

		changeActor.firstName = randomFixedString(45);
		changeActor.lastName = randomFixedString(45);

		const updatedActor: Actor | undefined = await updateActor(url, changeActor, []);

		if (!updatedActor) {
			throw new Error("Cannot update Actor");
		}

		compareActor(changeActor, updatedActor);

		const deleted: boolean = await deleteActorByActorId(url, createdActor.actorId, []);

		expect(deleted).toBeTruthy();
	})

	test("Test Actor.readActorByLastName", async () => {
		const initialCount: number = await readActorCount(url, []);
		const actorInput: ActorInput = createActorInput();
		const createdActor: Actor | undefined = await createActor(url, actorInput, []);

		if (!createdActor) {
			throw new Error("Cannot create Actor");
		}

		compareActor(actorInput, createdActor);

		const postCreateCount: number = await readActorCount(url, []);

		expect(postCreateCount).toBeGreaterThanOrEqual(initialCount + 1);

		const pagedActor: Actor[] = await readActorByPage(url, initialCount, 1, [], []);

		expect(pagedActor.length).toBeGreaterThan(0);

		const foundActorPageFromByLastName: Actor[] = await readActorByLastNamePageFrom(url, createdActor.lastName, 1, []);
		const filteredActorPageFromByLastName: Actor[] = foundActorPageFromByLastName.filter(entity => {
			return isEqual(entity, createdActor);
		});

		expect(filteredActorPageFromByLastName.length).toEqual(1);

		const changeActor: ActorInput = copyActorInput(createdActor);

		changeActor.firstName = randomFixedString(45);

		const updatedActor: Actor | undefined = await updateActor(url, changeActor, []);

		if (!updatedActor) {
			throw new Error("Cannot update Actor");
		}

		compareActor(changeActor, updatedActor);

		const deleted: boolean = await deleteActorByLastName(url, createdActor.lastName, []);

		expect(deleted).toBeTruthy();
	})

	test("Test Address.readAddressByAddressId", async () => {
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

		compareAddress(addressInput, createdAddress);

		const postCreateCount: number = await readAddressCount(url, []);

		expect(postCreateCount).toBeGreaterThanOrEqual(initialCount + 1);

		const pagedAddress: Address[] = await readAddressByPage(url, initialCount, 1, [], []);

		expect(pagedAddress.length).toBeGreaterThan(0);

		const foundAddressByAddressId: Address | undefined = await readAddressByAddressId(url, createdAddress.addressId, []);

		if (!foundAddressByAddressId) {
			throw new Error("Cannot find Address");
		}

		expect(isEqual(foundAddressByAddressId, createdAddress)).toBeTruthy();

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

		compareAddress(changeAddress, updatedAddress);

		const deleted: boolean = await deleteAddressByAddressId(url, createdAddress.addressId, []);

		expect(deleted).toBeTruthy();

		await deleteCityByCityId(url, createdCity.cityId, []);
		await deleteCountryByCountryId(url, createdCountry.countryId, []);
	})

	test("Test Address.readAddressByCityId", async () => {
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

		compareAddress(addressInput, createdAddress);

		const postCreateCount: number = await readAddressCount(url, []);

		expect(postCreateCount).toBeGreaterThanOrEqual(initialCount + 1);

		const pagedAddress: Address[] = await readAddressByPage(url, initialCount, 1, [], []);

		expect(pagedAddress.length).toBeGreaterThan(0);

		const foundAddressPageFromByCityId: Address[] = await readAddressByCityIdPageFrom(url, { cityId: createdAddress.cityId.cityId }, 1, []);
		const filteredAddressPageFromByCityId: Address[] = foundAddressPageFromByCityId.filter(entity => {
			return isEqual(entity, createdAddress);
		});

		expect(filteredAddressPageFromByCityId.length).toEqual(1);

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

		compareAddress(changeAddress, updatedAddress);

		const deleted: boolean = await deleteAddressByCityId(url, { cityId: createdAddress.cityId.cityId }, []);

		expect(deleted).toBeTruthy();

		await deleteCityByCityId(url, createdCity.cityId, []);
		await deleteCountryByCountryId(url, createdCountry.countryId, []);
	})

	test("Test Category.readCategoryByCategoryId", async () => {
		const initialCount: number = await readCategoryCount(url, []);
		const categoryInput: CategoryInput = createCategoryInput();
		const createdCategory: Category | undefined = await createCategory(url, categoryInput, []);

		if (!createdCategory) {
			throw new Error("Cannot create Category");
		}

		compareCategory(categoryInput, createdCategory);

		const postCreateCount: number = await readCategoryCount(url, []);

		expect(postCreateCount).toBeGreaterThanOrEqual(initialCount + 1);

		const pagedCategory: Category[] = await readCategoryByPage(url, initialCount, 1, [], []);

		expect(pagedCategory.length).toBeGreaterThan(0);

		const foundCategoryByCategoryId: Category | undefined = await readCategoryByCategoryId(url, createdCategory.categoryId, []);

		if (!foundCategoryByCategoryId) {
			throw new Error("Cannot find Category");
		}

		expect(isEqual(foundCategoryByCategoryId, createdCategory)).toBeTruthy();

		const changeCategory: CategoryInput = copyCategoryInput(createdCategory);

		changeCategory.name = randomFixedString(25);

		const updatedCategory: Category | undefined = await updateCategory(url, changeCategory, []);

		if (!updatedCategory) {
			throw new Error("Cannot update Category");
		}

		compareCategory(changeCategory, updatedCategory);

		const deleted: boolean = await deleteCategoryByCategoryId(url, createdCategory.categoryId, []);

		expect(deleted).toBeTruthy();
	})

	test("Test City.readCityByCityId", async () => {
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

		compareCity(cityInput, createdCity);

		const postCreateCount: number = await readCityCount(url, []);

		expect(postCreateCount).toBeGreaterThanOrEqual(initialCount + 1);

		const pagedCity: City[] = await readCityByPage(url, initialCount, 1, [], []);

		expect(pagedCity.length).toBeGreaterThan(0);

		const foundCityByCityId: City | undefined = await readCityByCityId(url, createdCity.cityId, []);

		if (!foundCityByCityId) {
			throw new Error("Cannot find City");
		}

		expect(isEqual(foundCityByCityId, createdCity)).toBeTruthy();

		const changeCity: CityInput = copyCityInput(createdCity);

		changeCity.city = randomFixedString(50);

		const updatedCity: City | undefined = await updateCity(url, changeCity, []);

		if (!updatedCity) {
			throw new Error("Cannot update City");
		}

		compareCity(changeCity, updatedCity);

		const deleted: boolean = await deleteCityByCityId(url, createdCity.cityId, []);

		expect(deleted).toBeTruthy();

		await deleteCountryByCountryId(url, createdCountry.countryId, []);
	})

	test("Test City.readCityByCountryId", async () => {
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

		compareCity(cityInput, createdCity);

		const postCreateCount: number = await readCityCount(url, []);

		expect(postCreateCount).toBeGreaterThanOrEqual(initialCount + 1);

		const pagedCity: City[] = await readCityByPage(url, initialCount, 1, [], []);

		expect(pagedCity.length).toBeGreaterThan(0);

		const foundCityPageFromByCountryId: City[] = await readCityByCountryIdPageFrom(url, { countryId: createdCity.countryId.countryId }, 1, []);
		const filteredCityPageFromByCountryId: City[] = foundCityPageFromByCountryId.filter(entity => {
			return isEqual(entity, createdCity);
		});

		expect(filteredCityPageFromByCountryId.length).toEqual(1);

		const changeCity: CityInput = copyCityInput(createdCity);

		changeCity.city = randomFixedString(50);

		const updatedCity: City | undefined = await updateCity(url, changeCity, []);

		if (!updatedCity) {
			throw new Error("Cannot update City");
		}

		compareCity(changeCity, updatedCity);

		const deleted: boolean = await deleteCityByCountryId(url, { countryId: createdCity.countryId.countryId }, []);

		expect(deleted).toBeTruthy();

		await deleteCountryByCountryId(url, createdCountry.countryId, []);
	})

	test("Test Country.readCountryByCountryId", async () => {
		const initialCount: number = await readCountryCount(url, []);
		const countryInput: CountryInput = createCountryInput();
		const createdCountry: Country | undefined = await createCountry(url, countryInput, []);

		if (!createdCountry) {
			throw new Error("Cannot create Country");
		}

		compareCountry(countryInput, createdCountry);

		const postCreateCount: number = await readCountryCount(url, []);

		expect(postCreateCount).toBeGreaterThanOrEqual(initialCount + 1);

		const pagedCountry: Country[] = await readCountryByPage(url, initialCount, 1, [], []);

		expect(pagedCountry.length).toBeGreaterThan(0);

		const foundCountryByCountryId: Country | undefined = await readCountryByCountryId(url, createdCountry.countryId, []);

		if (!foundCountryByCountryId) {
			throw new Error("Cannot find Country");
		}

		expect(isEqual(foundCountryByCountryId, createdCountry)).toBeTruthy();

		const changeCountry: CountryInput = copyCountryInput(createdCountry);

		changeCountry.country = randomFixedString(50);

		const updatedCountry: Country | undefined = await updateCountry(url, changeCountry, []);

		if (!updatedCountry) {
			throw new Error("Cannot update Country");
		}

		compareCountry(changeCountry, updatedCountry);

		const deleted: boolean = await deleteCountryByCountryId(url, createdCountry.countryId, []);

		expect(deleted).toBeTruthy();
	})

	test("Test Customer.readCustomerByCustomerId", async () => {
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

		compareCustomer(customerInput, createdCustomer);

		const postCreateCount: number = await readCustomerCount(url, []);

		expect(postCreateCount).toBeGreaterThanOrEqual(initialCount + 1);

		const pagedCustomer: Customer[] = await readCustomerByPage(url, initialCount, 1, [], []);

		expect(pagedCustomer.length).toBeGreaterThan(0);

		const foundCustomerByCustomerId: Customer | undefined = await readCustomerByCustomerId(url, createdCustomer.customerId, []);

		if (!foundCustomerByCustomerId) {
			throw new Error("Cannot find Customer");
		}

		expect(isEqual(foundCustomerByCustomerId, createdCustomer)).toBeTruthy();

		const changeCustomer: CustomerInput = copyCustomerInput(createdCustomer);

		changeCustomer.firstName = randomFixedString(45);
		changeCustomer.lastName = randomFixedString(45);
		changeCustomer.email = randomFixedString(50);
		changeCustomer.active = randomTiny();

		const updatedCustomer: Customer | undefined = await updateCustomer(url, changeCustomer, []);

		if (!updatedCustomer) {
			throw new Error("Cannot update Customer");
		}

		compareCustomer(changeCustomer, updatedCustomer);

		const deleted: boolean = await deleteCustomerByCustomerId(url, createdCustomer.customerId, []);

		expect(deleted).toBeTruthy();

		await deleteStoreByStoreId(url, createdStore.storeId, []);
		await deleteAddressByAddressId(url, createdAddress.addressId, []);
		await deleteCityByCityId(url, createdCity.cityId, []);
		await deleteCountryByCountryId(url, createdCountry.countryId, []);
	})

	test("Test Customer.readCustomerByAddressId", async () => {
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

		compareCustomer(customerInput, createdCustomer);

		const postCreateCount: number = await readCustomerCount(url, []);

		expect(postCreateCount).toBeGreaterThanOrEqual(initialCount + 1);

		const pagedCustomer: Customer[] = await readCustomerByPage(url, initialCount, 1, [], []);

		expect(pagedCustomer.length).toBeGreaterThan(0);

		const foundCustomerPageFromByAddressId: Customer[] = await readCustomerByAddressIdPageFrom(url, { addressId: createdCustomer.addressId.addressId }, 1, []);
		const filteredCustomerPageFromByAddressId: Customer[] = foundCustomerPageFromByAddressId.filter(entity => {
			return isEqual(entity, createdCustomer);
		});

		expect(filteredCustomerPageFromByAddressId.length).toEqual(1);

		const changeCustomer: CustomerInput = copyCustomerInput(createdCustomer);

		changeCustomer.firstName = randomFixedString(45);
		changeCustomer.lastName = randomFixedString(45);
		changeCustomer.email = randomFixedString(50);
		changeCustomer.active = randomTiny();

		const updatedCustomer: Customer | undefined = await updateCustomer(url, changeCustomer, []);

		if (!updatedCustomer) {
			throw new Error("Cannot update Customer");
		}

		compareCustomer(changeCustomer, updatedCustomer);

		const deleted: boolean = await deleteCustomerByAddressId(url, { addressId: createdCustomer.addressId.addressId }, []);

		expect(deleted).toBeTruthy();

		await deleteStoreByStoreId(url, createdStore.storeId, []);
		await deleteAddressByAddressId(url, createdAddress.addressId, []);
		await deleteCityByCityId(url, createdCity.cityId, []);
		await deleteCountryByCountryId(url, createdCountry.countryId, []);
	})

	test("Test Customer.readCustomerByStoreId", async () => {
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

		compareCustomer(customerInput, createdCustomer);

		const postCreateCount: number = await readCustomerCount(url, []);

		expect(postCreateCount).toBeGreaterThanOrEqual(initialCount + 1);

		const pagedCustomer: Customer[] = await readCustomerByPage(url, initialCount, 1, [], []);

		expect(pagedCustomer.length).toBeGreaterThan(0);

		const foundCustomerPageFromByStoreId: Customer[] = await readCustomerByStoreIdPageFrom(url, { storeId: createdCustomer.storeId.storeId }, 1, []);
		const filteredCustomerPageFromByStoreId: Customer[] = foundCustomerPageFromByStoreId.filter(entity => {
			return isEqual(entity, createdCustomer);
		});

		expect(filteredCustomerPageFromByStoreId.length).toEqual(1);

		const changeCustomer: CustomerInput = copyCustomerInput(createdCustomer);

		changeCustomer.firstName = randomFixedString(45);
		changeCustomer.lastName = randomFixedString(45);
		changeCustomer.email = randomFixedString(50);
		changeCustomer.active = randomTiny();

		const updatedCustomer: Customer | undefined = await updateCustomer(url, changeCustomer, []);

		if (!updatedCustomer) {
			throw new Error("Cannot update Customer");
		}

		compareCustomer(changeCustomer, updatedCustomer);

		const deleted: boolean = await deleteCustomerByStoreId(url, { storeId: createdCustomer.storeId.storeId }, []);

		expect(deleted).toBeTruthy();

		await deleteStoreByStoreId(url, createdStore.storeId, []);
		await deleteAddressByAddressId(url, createdAddress.addressId, []);
		await deleteCityByCityId(url, createdCity.cityId, []);
		await deleteCountryByCountryId(url, createdCountry.countryId, []);
	})

	test("Test Customer.readCustomerByLastName", async () => {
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

		compareCustomer(customerInput, createdCustomer);

		const postCreateCount: number = await readCustomerCount(url, []);

		expect(postCreateCount).toBeGreaterThanOrEqual(initialCount + 1);

		const pagedCustomer: Customer[] = await readCustomerByPage(url, initialCount, 1, [], []);

		expect(pagedCustomer.length).toBeGreaterThan(0);

		const foundCustomerPageFromByLastName: Customer[] = await readCustomerByLastNamePageFrom(url, createdCustomer.lastName, 1, []);
		const filteredCustomerPageFromByLastName: Customer[] = foundCustomerPageFromByLastName.filter(entity => {
			return isEqual(entity, createdCustomer);
		});

		expect(filteredCustomerPageFromByLastName.length).toEqual(1);

		const changeCustomer: CustomerInput = copyCustomerInput(createdCustomer);

		changeCustomer.firstName = randomFixedString(45);
		changeCustomer.email = randomFixedString(50);
		changeCustomer.active = randomTiny();

		const updatedCustomer: Customer | undefined = await updateCustomer(url, changeCustomer, []);

		if (!updatedCustomer) {
			throw new Error("Cannot update Customer");
		}

		compareCustomer(changeCustomer, updatedCustomer);

		const deleted: boolean = await deleteCustomerByLastName(url, createdCustomer.lastName, []);

		expect(deleted).toBeTruthy();

		await deleteStoreByStoreId(url, createdStore.storeId, []);
		await deleteAddressByAddressId(url, createdAddress.addressId, []);
		await deleteCityByCityId(url, createdCity.cityId, []);
		await deleteCountryByCountryId(url, createdCountry.countryId, []);
	})

	test("Test Film.readFilmByFilmId", async () => {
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

		compareFilm(filmInput, createdFilm);

		const postCreateCount: number = await readFilmCount(url, []);

		expect(postCreateCount).toBeGreaterThanOrEqual(initialCount + 1);

		const pagedFilm: Film[] = await readFilmByPage(url, initialCount, 1, [], []);

		expect(pagedFilm.length).toBeGreaterThan(0);

		const foundFilmByFilmId: Film | undefined = await readFilmByFilmId(url, createdFilm.filmId, []);

		if (!foundFilmByFilmId) {
			throw new Error("Cannot find Film");
		}

		expect(isEqual(foundFilmByFilmId, createdFilm)).toBeTruthy();

		const changeFilm: FilmInput = copyFilmInput(createdFilm);

		changeFilm.title = randomFixedString(255);
		changeFilm.description = randomFixedString(255);
		changeFilm.rentalDuration = randomTiny();
		changeFilm.rentalRate = randomDecimal(4, 2);
		changeFilm.length = randomInteger();
		changeFilm.replacementCost = randomDecimal(5, 2);

		const updatedFilm: Film | undefined = await updateFilm(url, changeFilm, []);

		if (!updatedFilm) {
			throw new Error("Cannot update Film");
		}

		compareFilm(changeFilm, updatedFilm);

		const deleted: boolean = await deleteFilmByFilmId(url, createdFilm.filmId, []);

		expect(deleted).toBeTruthy();

		await deleteLanguageByLanguageId(url, createdLanguage.languageId, []);
	})

	test("Test Film.readFilmByLanguageId", async () => {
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

		compareFilm(filmInput, createdFilm);

		const postCreateCount: number = await readFilmCount(url, []);

		expect(postCreateCount).toBeGreaterThanOrEqual(initialCount + 1);

		const pagedFilm: Film[] = await readFilmByPage(url, initialCount, 1, [], []);

		expect(pagedFilm.length).toBeGreaterThan(0);

		const foundFilmPageFromByLanguageId: Film[] = await readFilmByLanguageIdPageFrom(url, { languageId: createdFilm.languageId.languageId }, 1, []);
		const filteredFilmPageFromByLanguageId: Film[] = foundFilmPageFromByLanguageId.filter(entity => {
			return isEqual(entity, createdFilm);
		});

		expect(filteredFilmPageFromByLanguageId.length).toEqual(1);

		const changeFilm: FilmInput = copyFilmInput(createdFilm);

		changeFilm.title = randomFixedString(255);
		changeFilm.description = randomFixedString(255);
		changeFilm.rentalDuration = randomTiny();
		changeFilm.rentalRate = randomDecimal(4, 2);
		changeFilm.length = randomInteger();
		changeFilm.replacementCost = randomDecimal(5, 2);

		const updatedFilm: Film | undefined = await updateFilm(url, changeFilm, []);

		if (!updatedFilm) {
			throw new Error("Cannot update Film");
		}

		compareFilm(changeFilm, updatedFilm);

		const deleted: boolean = await deleteFilmByLanguageId(url, { languageId: createdFilm.languageId.languageId }, []);

		expect(deleted).toBeTruthy();

		await deleteLanguageByLanguageId(url, createdLanguage.languageId, []);
	})

	test("Test Film.readFilmByTitle", async () => {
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

		compareFilm(filmInput, createdFilm);

		const postCreateCount: number = await readFilmCount(url, []);

		expect(postCreateCount).toBeGreaterThanOrEqual(initialCount + 1);

		const pagedFilm: Film[] = await readFilmByPage(url, initialCount, 1, [], []);

		expect(pagedFilm.length).toBeGreaterThan(0);

		const foundFilmPageFromByTitle: Film[] = await readFilmByTitlePageFrom(url, createdFilm.title, 1, []);
		const filteredFilmPageFromByTitle: Film[] = foundFilmPageFromByTitle.filter(entity => {
			return isEqual(entity, createdFilm);
		});

		expect(filteredFilmPageFromByTitle.length).toEqual(1);

		const changeFilm: FilmInput = copyFilmInput(createdFilm);

		changeFilm.description = randomFixedString(255);
		changeFilm.rentalDuration = randomTiny();
		changeFilm.rentalRate = randomDecimal(4, 2);
		changeFilm.length = randomInteger();
		changeFilm.replacementCost = randomDecimal(5, 2);

		const updatedFilm: Film | undefined = await updateFilm(url, changeFilm, []);

		if (!updatedFilm) {
			throw new Error("Cannot update Film");
		}

		compareFilm(changeFilm, updatedFilm);

		const deleted: boolean = await deleteFilmByTitle(url, createdFilm.title, []);

		expect(deleted).toBeTruthy();

		await deleteLanguageByLanguageId(url, createdLanguage.languageId, []);
	})

	test("Test FilmActor.readFilmActorByActorIdFilmId", async () => {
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

		compareFilmActor(filmActorInput, createdFilmActor);

		const postCreateCount: number = await readFilmActorCount(url, []);

		expect(postCreateCount).toBeGreaterThanOrEqual(initialCount + 1);

		const pagedFilmActor: FilmActor[] = await readFilmActorByPage(url, initialCount, 1, [], []);

		expect(pagedFilmActor.length).toBeGreaterThan(0);

		const foundFilmActorByActorIdFilmId: FilmActor | undefined = await readFilmActorByActorIdFilmId(url, { actorId: createdFilmActor.actorId.actorId }, { filmId: createdFilmActor.filmId.filmId }, []);

		if (!foundFilmActorByActorIdFilmId) {
			throw new Error("Cannot find FilmActor");
		}

		expect(isEqual(foundFilmActorByActorIdFilmId, createdFilmActor)).toBeTruthy();

		const changeFilmActor: FilmActorInput = copyFilmActorInput(createdFilmActor);
		const updatedFilmActor: FilmActor | undefined = await updateFilmActor(url, changeFilmActor, []);

		if (!updatedFilmActor) {
			throw new Error("Cannot update FilmActor");
		}

		expect(isEqual(updatedFilmActor, createdFilmActor)).toBeTruthy();

		const deleted: boolean = await deleteFilmActorByActorIdFilmId(url, { actorId: createdFilmActor.actorId.actorId }, { filmId: createdFilmActor.filmId.filmId }, []);

		expect(deleted).toBeTruthy();

		await deleteFilmByFilmId(url, createdFilm.filmId, []);
		await deleteLanguageByLanguageId(url, createdLanguage.languageId, []);
		await deleteActorByActorId(url, createdActor.actorId, []);
	})

	test("Test FilmActor.readFilmActorByActorId", async () => {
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

		compareFilmActor(filmActorInput, createdFilmActor);

		const postCreateCount: number = await readFilmActorCount(url, []);

		expect(postCreateCount).toBeGreaterThanOrEqual(initialCount + 1);

		const pagedFilmActor: FilmActor[] = await readFilmActorByPage(url, initialCount, 1, [], []);

		expect(pagedFilmActor.length).toBeGreaterThan(0);

		const foundFilmActorPageFromByActorId: FilmActor[] = await readFilmActorByActorIdPageFrom(url, { actorId: createdFilmActor.actorId.actorId }, 1, []);
		const filteredFilmActorPageFromByActorId: FilmActor[] = foundFilmActorPageFromByActorId.filter(entity => {
			return isEqual(entity, createdFilmActor);
		});

		expect(filteredFilmActorPageFromByActorId.length).toEqual(1);

		const changeFilmActor: FilmActorInput = copyFilmActorInput(createdFilmActor);
		const updatedFilmActor: FilmActor | undefined = await updateFilmActor(url, changeFilmActor, []);

		if (!updatedFilmActor) {
			throw new Error("Cannot update FilmActor");
		}

		expect(isEqual(updatedFilmActor, createdFilmActor)).toBeTruthy();

		const deleted: boolean = await deleteFilmActorByActorId(url, { actorId: createdFilmActor.actorId.actorId }, []);

		expect(deleted).toBeTruthy();

		await deleteFilmByFilmId(url, createdFilm.filmId, []);
		await deleteLanguageByLanguageId(url, createdLanguage.languageId, []);
		await deleteActorByActorId(url, createdActor.actorId, []);
	})

	test("Test FilmActor.readFilmActorByFilmId", async () => {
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

		compareFilmActor(filmActorInput, createdFilmActor);

		const postCreateCount: number = await readFilmActorCount(url, []);

		expect(postCreateCount).toBeGreaterThanOrEqual(initialCount + 1);

		const pagedFilmActor: FilmActor[] = await readFilmActorByPage(url, initialCount, 1, [], []);

		expect(pagedFilmActor.length).toBeGreaterThan(0);

		const foundFilmActorPageFromByFilmId: FilmActor[] = await readFilmActorByFilmIdPageFrom(url, { filmId: createdFilmActor.filmId.filmId }, 1, []);
		const filteredFilmActorPageFromByFilmId: FilmActor[] = foundFilmActorPageFromByFilmId.filter(entity => {
			return isEqual(entity, createdFilmActor);
		});

		expect(filteredFilmActorPageFromByFilmId.length).toEqual(1);

		const changeFilmActor: FilmActorInput = copyFilmActorInput(createdFilmActor);
		const updatedFilmActor: FilmActor | undefined = await updateFilmActor(url, changeFilmActor, []);

		if (!updatedFilmActor) {
			throw new Error("Cannot update FilmActor");
		}

		expect(isEqual(updatedFilmActor, createdFilmActor)).toBeTruthy();

		const deleted: boolean = await deleteFilmActorByFilmId(url, { filmId: createdFilmActor.filmId.filmId }, []);

		expect(deleted).toBeTruthy();

		await deleteFilmByFilmId(url, createdFilm.filmId, []);
		await deleteLanguageByLanguageId(url, createdLanguage.languageId, []);
		await deleteActorByActorId(url, createdActor.actorId, []);
	})

	test("Test FilmCategory.readFilmCategoryByFilmIdCategoryId", async () => {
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

		compareFilmCategory(filmCategoryInput, createdFilmCategory);

		const postCreateCount: number = await readFilmCategoryCount(url, []);

		expect(postCreateCount).toBeGreaterThanOrEqual(initialCount + 1);

		const pagedFilmCategory: FilmCategory[] = await readFilmCategoryByPage(url, initialCount, 1, [], []);

		expect(pagedFilmCategory.length).toBeGreaterThan(0);

		const foundFilmCategoryByFilmIdCategoryId: FilmCategory | undefined = await readFilmCategoryByFilmIdCategoryId(url, { filmId: createdFilmCategory.filmId.filmId }, { categoryId: createdFilmCategory.categoryId.categoryId }, []);

		if (!foundFilmCategoryByFilmIdCategoryId) {
			throw new Error("Cannot find FilmCategory");
		}

		expect(isEqual(foundFilmCategoryByFilmIdCategoryId, createdFilmCategory)).toBeTruthy();

		const changeFilmCategory: FilmCategoryInput = copyFilmCategoryInput(createdFilmCategory);
		const updatedFilmCategory: FilmCategory | undefined = await updateFilmCategory(url, changeFilmCategory, []);

		if (!updatedFilmCategory) {
			throw new Error("Cannot update FilmCategory");
		}

		expect(isEqual(updatedFilmCategory, createdFilmCategory)).toBeTruthy();

		const deleted: boolean = await deleteFilmCategoryByFilmIdCategoryId(url, { filmId: createdFilmCategory.filmId.filmId }, { categoryId: createdFilmCategory.categoryId.categoryId }, []);

		expect(deleted).toBeTruthy();

		await deleteCategoryByCategoryId(url, createdCategory.categoryId, []);
		await deleteFilmByFilmId(url, createdFilm.filmId, []);
		await deleteLanguageByLanguageId(url, createdLanguage.languageId, []);
	})

	test("Test FilmCategory.readFilmCategoryByCategoryId", async () => {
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

		compareFilmCategory(filmCategoryInput, createdFilmCategory);

		const postCreateCount: number = await readFilmCategoryCount(url, []);

		expect(postCreateCount).toBeGreaterThanOrEqual(initialCount + 1);

		const pagedFilmCategory: FilmCategory[] = await readFilmCategoryByPage(url, initialCount, 1, [], []);

		expect(pagedFilmCategory.length).toBeGreaterThan(0);

		const foundFilmCategoryPageFromByCategoryId: FilmCategory[] = await readFilmCategoryByCategoryIdPageFrom(url, { categoryId: createdFilmCategory.categoryId.categoryId }, 1, []);
		const filteredFilmCategoryPageFromByCategoryId: FilmCategory[] = foundFilmCategoryPageFromByCategoryId.filter(entity => {
			return isEqual(entity, createdFilmCategory);
		});

		expect(filteredFilmCategoryPageFromByCategoryId.length).toEqual(1);

		const changeFilmCategory: FilmCategoryInput = copyFilmCategoryInput(createdFilmCategory);
		const updatedFilmCategory: FilmCategory | undefined = await updateFilmCategory(url, changeFilmCategory, []);

		if (!updatedFilmCategory) {
			throw new Error("Cannot update FilmCategory");
		}

		expect(isEqual(updatedFilmCategory, createdFilmCategory)).toBeTruthy();

		const deleted: boolean = await deleteFilmCategoryByCategoryId(url, { categoryId: createdFilmCategory.categoryId.categoryId }, []);

		expect(deleted).toBeTruthy();

		await deleteCategoryByCategoryId(url, createdCategory.categoryId, []);
		await deleteFilmByFilmId(url, createdFilm.filmId, []);
		await deleteLanguageByLanguageId(url, createdLanguage.languageId, []);
	})

	test("Test FilmCategory.readFilmCategoryByFilmId", async () => {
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

		compareFilmCategory(filmCategoryInput, createdFilmCategory);

		const postCreateCount: number = await readFilmCategoryCount(url, []);

		expect(postCreateCount).toBeGreaterThanOrEqual(initialCount + 1);

		const pagedFilmCategory: FilmCategory[] = await readFilmCategoryByPage(url, initialCount, 1, [], []);

		expect(pagedFilmCategory.length).toBeGreaterThan(0);

		const foundFilmCategoryPageFromByFilmId: FilmCategory[] = await readFilmCategoryByFilmIdPageFrom(url, { filmId: createdFilmCategory.filmId.filmId }, 1, []);
		const filteredFilmCategoryPageFromByFilmId: FilmCategory[] = foundFilmCategoryPageFromByFilmId.filter(entity => {
			return isEqual(entity, createdFilmCategory);
		});

		expect(filteredFilmCategoryPageFromByFilmId.length).toEqual(1);

		const changeFilmCategory: FilmCategoryInput = copyFilmCategoryInput(createdFilmCategory);
		const updatedFilmCategory: FilmCategory | undefined = await updateFilmCategory(url, changeFilmCategory, []);

		if (!updatedFilmCategory) {
			throw new Error("Cannot update FilmCategory");
		}

		expect(isEqual(updatedFilmCategory, createdFilmCategory)).toBeTruthy();

		const deleted: boolean = await deleteFilmCategoryByFilmId(url, { filmId: createdFilmCategory.filmId.filmId }, []);

		expect(deleted).toBeTruthy();

		await deleteCategoryByCategoryId(url, createdCategory.categoryId, []);
		await deleteFilmByFilmId(url, createdFilm.filmId, []);
		await deleteLanguageByLanguageId(url, createdLanguage.languageId, []);
	})

	test("Test FilmText.readFilmTextByFilmId", async () => {
		const initialCount: number = await readFilmTextCount(url, []);
		const filmTextInput: FilmTextInput = createFilmTextInput();
		const createdFilmText: FilmText | undefined = await createFilmText(url, filmTextInput, []);

		if (!createdFilmText) {
			throw new Error("Cannot create FilmText");
		}

		compareFilmText(filmTextInput, createdFilmText);

		const postCreateCount: number = await readFilmTextCount(url, []);

		expect(postCreateCount).toBeGreaterThanOrEqual(initialCount + 1);

		const pagedFilmText: FilmText[] = await readFilmTextByPage(url, initialCount, 1, [], []);

		expect(pagedFilmText.length).toBeGreaterThan(0);

		const foundFilmTextByFilmId: FilmText | undefined = await readFilmTextByFilmId(url, createdFilmText.filmId, []);

		if (!foundFilmTextByFilmId) {
			throw new Error("Cannot find FilmText");
		}

		expect(isEqual(foundFilmTextByFilmId, createdFilmText)).toBeTruthy();

		const changeFilmText: FilmTextInput = copyFilmTextInput(createdFilmText);

		changeFilmText.title = randomFixedString(255);
		changeFilmText.description = randomFixedString(255);

		const updatedFilmText: FilmText | undefined = await updateFilmText(url, changeFilmText, []);

		if (!updatedFilmText) {
			throw new Error("Cannot update FilmText");
		}

		compareFilmText(changeFilmText, updatedFilmText);

		const deleted: boolean = await deleteFilmTextByFilmId(url, createdFilmText.filmId, []);

		expect(deleted).toBeTruthy();
	})

	test("Test FilmText.readFilmTextByTitleDescription", async () => {
		const initialCount: number = await readFilmTextCount(url, []);
		const filmTextInput: FilmTextInput = createFilmTextInput();
		const createdFilmText: FilmText | undefined = await createFilmText(url, filmTextInput, []);

		if (!createdFilmText) {
			throw new Error("Cannot create FilmText");
		}

		compareFilmText(filmTextInput, createdFilmText);

		const postCreateCount: number = await readFilmTextCount(url, []);

		expect(postCreateCount).toBeGreaterThanOrEqual(initialCount + 1);

		const pagedFilmText: FilmText[] = await readFilmTextByPage(url, initialCount, 1, [], []);

		expect(pagedFilmText.length).toBeGreaterThan(0);

		const foundFilmTextPageFromByTitleDescription: FilmText[] = await readFilmTextByTitleDescriptionPageFrom(url, createdFilmText.title, createdFilmText.description!, 1, []);
		const filteredFilmTextPageFromByTitleDescription: FilmText[] = foundFilmTextPageFromByTitleDescription.filter(entity => {
			return isEqual(entity, createdFilmText);
		});

		expect(filteredFilmTextPageFromByTitleDescription.length).toEqual(1);

		const changeFilmText: FilmTextInput = copyFilmTextInput(createdFilmText);
		const updatedFilmText: FilmText | undefined = await updateFilmText(url, changeFilmText, []);

		if (!updatedFilmText) {
			throw new Error("Cannot update FilmText");
		}

		expect(isEqual(updatedFilmText, createdFilmText)).toBeTruthy();

		const deleted: boolean = await deleteFilmTextByTitleDescription(url, createdFilmText.title, createdFilmText.description!, []);

		expect(deleted).toBeTruthy();
	})

	test("Test Inventory.readInventoryByInventoryId", async () => {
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

		compareInventory(inventoryInput, createdInventory);

		const postCreateCount: number = await readInventoryCount(url, []);

		expect(postCreateCount).toBeGreaterThanOrEqual(initialCount + 1);

		const pagedInventory: Inventory[] = await readInventoryByPage(url, initialCount, 1, [], []);

		expect(pagedInventory.length).toBeGreaterThan(0);

		const foundInventoryByInventoryId: Inventory | undefined = await readInventoryByInventoryId(url, createdInventory.inventoryId, []);

		if (!foundInventoryByInventoryId) {
			throw new Error("Cannot find Inventory");
		}

		expect(isEqual(foundInventoryByInventoryId, createdInventory)).toBeTruthy();

		const changeInventory: InventoryInput = copyInventoryInput(createdInventory);
		const updatedInventory: Inventory | undefined = await updateInventory(url, changeInventory, []);

		if (!updatedInventory) {
			throw new Error("Cannot update Inventory");
		}

		expect(isEqual(updatedInventory, createdInventory)).toBeTruthy();

		const deleted: boolean = await deleteInventoryByInventoryId(url, createdInventory.inventoryId, []);

		expect(deleted).toBeTruthy();

		await deleteFilmByFilmId(url, createdFilm.filmId, []);
		await deleteLanguageByLanguageId(url, createdLanguage.languageId, []);
		await deleteStoreByStoreId(url, createdStore.storeId, []);
		await deleteAddressByAddressId(url, createdAddress.addressId, []);
		await deleteCityByCityId(url, createdCity.cityId, []);
		await deleteCountryByCountryId(url, createdCountry.countryId, []);
	})

	test("Test Inventory.readInventoryByFilmId", async () => {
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

		compareInventory(inventoryInput, createdInventory);

		const postCreateCount: number = await readInventoryCount(url, []);

		expect(postCreateCount).toBeGreaterThanOrEqual(initialCount + 1);

		const pagedInventory: Inventory[] = await readInventoryByPage(url, initialCount, 1, [], []);

		expect(pagedInventory.length).toBeGreaterThan(0);

		const foundInventoryPageFromByFilmId: Inventory[] = await readInventoryByFilmIdPageFrom(url, { filmId: createdInventory.filmId.filmId }, 1, []);
		const filteredInventoryPageFromByFilmId: Inventory[] = foundInventoryPageFromByFilmId.filter(entity => {
			return isEqual(entity, createdInventory);
		});

		expect(filteredInventoryPageFromByFilmId.length).toEqual(1);

		const changeInventory: InventoryInput = copyInventoryInput(createdInventory);
		const updatedInventory: Inventory | undefined = await updateInventory(url, changeInventory, []);

		if (!updatedInventory) {
			throw new Error("Cannot update Inventory");
		}

		expect(isEqual(updatedInventory, createdInventory)).toBeTruthy();

		const deleted: boolean = await deleteInventoryByFilmId(url, { filmId: createdInventory.filmId.filmId }, []);

		expect(deleted).toBeTruthy();

		await deleteFilmByFilmId(url, createdFilm.filmId, []);
		await deleteLanguageByLanguageId(url, createdLanguage.languageId, []);
		await deleteStoreByStoreId(url, createdStore.storeId, []);
		await deleteAddressByAddressId(url, createdAddress.addressId, []);
		await deleteCityByCityId(url, createdCity.cityId, []);
		await deleteCountryByCountryId(url, createdCountry.countryId, []);
	})

	test("Test Inventory.readInventoryByStoreId", async () => {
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

		compareInventory(inventoryInput, createdInventory);

		const postCreateCount: number = await readInventoryCount(url, []);

		expect(postCreateCount).toBeGreaterThanOrEqual(initialCount + 1);

		const pagedInventory: Inventory[] = await readInventoryByPage(url, initialCount, 1, [], []);

		expect(pagedInventory.length).toBeGreaterThan(0);

		const foundInventoryPageFromByStoreId: Inventory[] = await readInventoryByStoreIdPageFrom(url, { storeId: createdInventory.storeId.storeId }, 1, []);
		const filteredInventoryPageFromByStoreId: Inventory[] = foundInventoryPageFromByStoreId.filter(entity => {
			return isEqual(entity, createdInventory);
		});

		expect(filteredInventoryPageFromByStoreId.length).toEqual(1);

		const changeInventory: InventoryInput = copyInventoryInput(createdInventory);
		const updatedInventory: Inventory | undefined = await updateInventory(url, changeInventory, []);

		if (!updatedInventory) {
			throw new Error("Cannot update Inventory");
		}

		expect(isEqual(updatedInventory, createdInventory)).toBeTruthy();

		const deleted: boolean = await deleteInventoryByStoreId(url, { storeId: createdInventory.storeId.storeId }, []);

		expect(deleted).toBeTruthy();

		await deleteFilmByFilmId(url, createdFilm.filmId, []);
		await deleteLanguageByLanguageId(url, createdLanguage.languageId, []);
		await deleteStoreByStoreId(url, createdStore.storeId, []);
		await deleteAddressByAddressId(url, createdAddress.addressId, []);
		await deleteCityByCityId(url, createdCity.cityId, []);
		await deleteCountryByCountryId(url, createdCountry.countryId, []);
	})

	test("Test Inventory.readInventoryByStoreIdFilmId", async () => {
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

		compareInventory(inventoryInput, createdInventory);

		const postCreateCount: number = await readInventoryCount(url, []);

		expect(postCreateCount).toBeGreaterThanOrEqual(initialCount + 1);

		const pagedInventory: Inventory[] = await readInventoryByPage(url, initialCount, 1, [], []);

		expect(pagedInventory.length).toBeGreaterThan(0);

		const foundInventoryPageFromByStoreIdFilmId: Inventory[] = await readInventoryByStoreIdFilmIdPageFrom(url, { storeId: createdInventory.storeId.storeId }, { filmId: createdInventory.filmId.filmId }, 1, []);
		const filteredInventoryPageFromByStoreIdFilmId: Inventory[] = foundInventoryPageFromByStoreIdFilmId.filter(entity => {
			return isEqual(entity, createdInventory);
		});

		expect(filteredInventoryPageFromByStoreIdFilmId.length).toEqual(1);

		const changeInventory: InventoryInput = copyInventoryInput(createdInventory);
		const updatedInventory: Inventory | undefined = await updateInventory(url, changeInventory, []);

		if (!updatedInventory) {
			throw new Error("Cannot update Inventory");
		}

		expect(isEqual(updatedInventory, createdInventory)).toBeTruthy();

		const deleted: boolean = await deleteInventoryByStoreIdFilmId(url, { storeId: createdInventory.storeId.storeId }, { filmId: createdInventory.filmId.filmId }, []);

		expect(deleted).toBeTruthy();

		await deleteFilmByFilmId(url, createdFilm.filmId, []);
		await deleteLanguageByLanguageId(url, createdLanguage.languageId, []);
		await deleteStoreByStoreId(url, createdStore.storeId, []);
		await deleteAddressByAddressId(url, createdAddress.addressId, []);
		await deleteCityByCityId(url, createdCity.cityId, []);
		await deleteCountryByCountryId(url, createdCountry.countryId, []);
	})

	test("Test Language.readLanguageByLanguageId", async () => {
		const initialCount: number = await readLanguageCount(url, []);
		const languageInput: LanguageInput = createLanguageInput();
		const createdLanguage: Language | undefined = await createLanguage(url, languageInput, []);

		if (!createdLanguage) {
			throw new Error("Cannot create Language");
		}

		compareLanguage(languageInput, createdLanguage);

		const postCreateCount: number = await readLanguageCount(url, []);

		expect(postCreateCount).toBeGreaterThanOrEqual(initialCount + 1);

		const pagedLanguage: Language[] = await readLanguageByPage(url, initialCount, 1, [], []);

		expect(pagedLanguage.length).toBeGreaterThan(0);

		const foundLanguageByLanguageId: Language | undefined = await readLanguageByLanguageId(url, createdLanguage.languageId, []);

		if (!foundLanguageByLanguageId) {
			throw new Error("Cannot find Language");
		}

		expect(isEqual(foundLanguageByLanguageId, createdLanguage)).toBeTruthy();

		const changeLanguage: LanguageInput = copyLanguageInput(createdLanguage);

		changeLanguage.name = randomFixedString(20);

		const updatedLanguage: Language | undefined = await updateLanguage(url, changeLanguage, []);

		if (!updatedLanguage) {
			throw new Error("Cannot update Language");
		}

		compareLanguage(changeLanguage, updatedLanguage);

		const deleted: boolean = await deleteLanguageByLanguageId(url, createdLanguage.languageId, []);

		expect(deleted).toBeTruthy();
	})

	test("Test Payment.readPaymentByPaymentId", async () => {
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
		paymentInput.rentalId!.rentalId = createdRental.rentalId;
		paymentInput.staffId.staffId = createdStaff.staffId;

		const createdPayment: Payment | undefined = await createPayment(url, paymentInput, []);

		if (!createdPayment) {
			throw new Error("Cannot create Payment");
		}

		comparePayment(paymentInput, createdPayment);

		const postCreateCount: number = await readPaymentCount(url, []);

		expect(postCreateCount).toBeGreaterThanOrEqual(initialCount + 1);

		const pagedPayment: Payment[] = await readPaymentByPage(url, initialCount, 1, [], []);

		expect(pagedPayment.length).toBeGreaterThan(0);

		const foundPaymentByPaymentId: Payment | undefined = await readPaymentByPaymentId(url, createdPayment.paymentId, []);

		if (!foundPaymentByPaymentId) {
			throw new Error("Cannot find Payment");
		}

		expect(isEqual(foundPaymentByPaymentId, createdPayment)).toBeTruthy();

		const changePayment: PaymentInput = copyPaymentInput(createdPayment);

		changePayment.amount = randomDecimal(5, 2);

		const updatedPayment: Payment | undefined = await updatePayment(url, changePayment, []);

		if (!updatedPayment) {
			throw new Error("Cannot update Payment");
		}

		comparePayment(changePayment, updatedPayment);

		const deleted: boolean = await deletePaymentByPaymentId(url, createdPayment.paymentId, []);

		expect(deleted).toBeTruthy();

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
	})

	test("Test Payment.readPaymentByCustomerId", async () => {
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
		paymentInput.rentalId!.rentalId = createdRental.rentalId;
		paymentInput.staffId.staffId = createdStaff.staffId;

		const createdPayment: Payment | undefined = await createPayment(url, paymentInput, []);

		if (!createdPayment) {
			throw new Error("Cannot create Payment");
		}

		comparePayment(paymentInput, createdPayment);

		const postCreateCount: number = await readPaymentCount(url, []);

		expect(postCreateCount).toBeGreaterThanOrEqual(initialCount + 1);

		const pagedPayment: Payment[] = await readPaymentByPage(url, initialCount, 1, [], []);

		expect(pagedPayment.length).toBeGreaterThan(0);

		const foundPaymentPageFromByCustomerId: Payment[] = await readPaymentByCustomerIdPageFrom(url, { customerId: createdPayment.customerId.customerId }, 1, []);
		const filteredPaymentPageFromByCustomerId: Payment[] = foundPaymentPageFromByCustomerId.filter(entity => {
			return isEqual(entity, createdPayment);
		});

		expect(filteredPaymentPageFromByCustomerId.length).toEqual(1);

		const changePayment: PaymentInput = copyPaymentInput(createdPayment);

		changePayment.amount = randomDecimal(5, 2);

		const updatedPayment: Payment | undefined = await updatePayment(url, changePayment, []);

		if (!updatedPayment) {
			throw new Error("Cannot update Payment");
		}

		comparePayment(changePayment, updatedPayment);

		const deleted: boolean = await deletePaymentByCustomerId(url, { customerId: createdPayment.customerId.customerId }, []);

		expect(deleted).toBeTruthy();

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
	})

	test("Test Payment.readPaymentByStaffId", async () => {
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
		paymentInput.rentalId!.rentalId = createdRental.rentalId;
		paymentInput.staffId.staffId = createdStaff.staffId;

		const createdPayment: Payment | undefined = await createPayment(url, paymentInput, []);

		if (!createdPayment) {
			throw new Error("Cannot create Payment");
		}

		comparePayment(paymentInput, createdPayment);

		const postCreateCount: number = await readPaymentCount(url, []);

		expect(postCreateCount).toBeGreaterThanOrEqual(initialCount + 1);

		const pagedPayment: Payment[] = await readPaymentByPage(url, initialCount, 1, [], []);

		expect(pagedPayment.length).toBeGreaterThan(0);

		const foundPaymentPageFromByStaffId: Payment[] = await readPaymentByStaffIdPageFrom(url, { staffId: createdPayment.staffId.staffId }, 1, []);
		const filteredPaymentPageFromByStaffId: Payment[] = foundPaymentPageFromByStaffId.filter(entity => {
			return isEqual(entity, createdPayment);
		});

		expect(filteredPaymentPageFromByStaffId.length).toEqual(1);

		const changePayment: PaymentInput = copyPaymentInput(createdPayment);

		changePayment.amount = randomDecimal(5, 2);

		const updatedPayment: Payment | undefined = await updatePayment(url, changePayment, []);

		if (!updatedPayment) {
			throw new Error("Cannot update Payment");
		}

		comparePayment(changePayment, updatedPayment);

		const deleted: boolean = await deletePaymentByStaffId(url, { staffId: createdPayment.staffId.staffId }, []);

		expect(deleted).toBeTruthy();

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
	})

	test("Test Rental.readRentalByRentalId", async () => {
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

		compareRental(rentalInput, createdRental);

		const postCreateCount: number = await readRentalCount(url, []);

		expect(postCreateCount).toBeGreaterThanOrEqual(initialCount + 1);

		const pagedRental: Rental[] = await readRentalByPage(url, initialCount, 1, [], []);

		expect(pagedRental.length).toBeGreaterThan(0);

		const foundRentalByRentalId: Rental | undefined = await readRentalByRentalId(url, createdRental.rentalId, []);

		if (!foundRentalByRentalId) {
			throw new Error("Cannot find Rental");
		}

		expect(isEqual(foundRentalByRentalId, createdRental)).toBeTruthy();

		const changeRental: RentalInput = copyRentalInput(createdRental);
		const updatedRental: Rental | undefined = await updateRental(url, changeRental, []);

		if (!updatedRental) {
			throw new Error("Cannot update Rental");
		}

		expect(isEqual(updatedRental, createdRental)).toBeTruthy();

		const deleted: boolean = await deleteRentalByRentalId(url, createdRental.rentalId, []);

		expect(deleted).toBeTruthy();

		await deleteStaffByStaffId(url, createdStaff.staffId, []);
		await deleteInventoryByInventoryId(url, createdInventory.inventoryId, []);
		await deleteFilmByFilmId(url, createdFilm.filmId, []);
		await deleteLanguageByLanguageId(url, createdLanguage.languageId, []);
		await deleteCustomerByCustomerId(url, createdCustomer.customerId, []);
		await deleteStoreByStoreId(url, createdStore.storeId, []);
		await deleteAddressByAddressId(url, createdAddress.addressId, []);
		await deleteCityByCityId(url, createdCity.cityId, []);
		await deleteCountryByCountryId(url, createdCountry.countryId, []);
	})

	test("Test Rental.readRentalByRentalDateInventoryIdCustomerId", async () => {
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

		compareRental(rentalInput, createdRental);

		const postCreateCount: number = await readRentalCount(url, []);

		expect(postCreateCount).toBeGreaterThanOrEqual(initialCount + 1);

		const pagedRental: Rental[] = await readRentalByPage(url, initialCount, 1, [], []);

		expect(pagedRental.length).toBeGreaterThan(0);

		const foundRentalByRentalDateInventoryIdCustomerId: Rental | undefined = await readRentalByRentalDateInventoryIdCustomerId(url, createdRental.rentalDate, { inventoryId: createdRental.inventoryId.inventoryId }, { customerId: createdRental.customerId.customerId }, []);

		if (!foundRentalByRentalDateInventoryIdCustomerId) {
			throw new Error("Cannot find Rental");
		}

		expect(isEqual(foundRentalByRentalDateInventoryIdCustomerId, createdRental)).toBeTruthy();

		const changeRental: RentalInput = copyRentalInput(createdRental);
		const updatedRental: Rental | undefined = await updateRental(url, changeRental, []);

		if (!updatedRental) {
			throw new Error("Cannot update Rental");
		}

		expect(isEqual(updatedRental, createdRental)).toBeTruthy();

		const deleted: boolean = await deleteRentalByRentalDateInventoryIdCustomerId(url, createdRental.rentalDate, { inventoryId: createdRental.inventoryId.inventoryId }, { customerId: createdRental.customerId.customerId }, []);

		expect(deleted).toBeTruthy();

		await deleteStaffByStaffId(url, createdStaff.staffId, []);
		await deleteInventoryByInventoryId(url, createdInventory.inventoryId, []);
		await deleteFilmByFilmId(url, createdFilm.filmId, []);
		await deleteLanguageByLanguageId(url, createdLanguage.languageId, []);
		await deleteCustomerByCustomerId(url, createdCustomer.customerId, []);
		await deleteStoreByStoreId(url, createdStore.storeId, []);
		await deleteAddressByAddressId(url, createdAddress.addressId, []);
		await deleteCityByCityId(url, createdCity.cityId, []);
		await deleteCountryByCountryId(url, createdCountry.countryId, []);
	})

	test("Test Rental.readRentalByCustomerId", async () => {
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

		compareRental(rentalInput, createdRental);

		const postCreateCount: number = await readRentalCount(url, []);

		expect(postCreateCount).toBeGreaterThanOrEqual(initialCount + 1);

		const pagedRental: Rental[] = await readRentalByPage(url, initialCount, 1, [], []);

		expect(pagedRental.length).toBeGreaterThan(0);

		const foundRentalPageFromByCustomerId: Rental[] = await readRentalByCustomerIdPageFrom(url, { customerId: createdRental.customerId.customerId }, 1, []);
		const filteredRentalPageFromByCustomerId: Rental[] = foundRentalPageFromByCustomerId.filter(entity => {
			return isEqual(entity, createdRental);
		});

		expect(filteredRentalPageFromByCustomerId.length).toEqual(1);

		const changeRental: RentalInput = copyRentalInput(createdRental);
		const updatedRental: Rental | undefined = await updateRental(url, changeRental, []);

		if (!updatedRental) {
			throw new Error("Cannot update Rental");
		}

		expect(isEqual(updatedRental, createdRental)).toBeTruthy();

		const deleted: boolean = await deleteRentalByCustomerId(url, { customerId: createdRental.customerId.customerId }, []);

		expect(deleted).toBeTruthy();

		await deleteStaffByStaffId(url, createdStaff.staffId, []);
		await deleteInventoryByInventoryId(url, createdInventory.inventoryId, []);
		await deleteFilmByFilmId(url, createdFilm.filmId, []);
		await deleteLanguageByLanguageId(url, createdLanguage.languageId, []);
		await deleteCustomerByCustomerId(url, createdCustomer.customerId, []);
		await deleteStoreByStoreId(url, createdStore.storeId, []);
		await deleteAddressByAddressId(url, createdAddress.addressId, []);
		await deleteCityByCityId(url, createdCity.cityId, []);
		await deleteCountryByCountryId(url, createdCountry.countryId, []);
	})

	test("Test Rental.readRentalByInventoryId", async () => {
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

		compareRental(rentalInput, createdRental);

		const postCreateCount: number = await readRentalCount(url, []);

		expect(postCreateCount).toBeGreaterThanOrEqual(initialCount + 1);

		const pagedRental: Rental[] = await readRentalByPage(url, initialCount, 1, [], []);

		expect(pagedRental.length).toBeGreaterThan(0);

		const foundRentalPageFromByInventoryId: Rental[] = await readRentalByInventoryIdPageFrom(url, { inventoryId: createdRental.inventoryId.inventoryId }, 1, []);
		const filteredRentalPageFromByInventoryId: Rental[] = foundRentalPageFromByInventoryId.filter(entity => {
			return isEqual(entity, createdRental);
		});

		expect(filteredRentalPageFromByInventoryId.length).toEqual(1);

		const changeRental: RentalInput = copyRentalInput(createdRental);
		const updatedRental: Rental | undefined = await updateRental(url, changeRental, []);

		if (!updatedRental) {
			throw new Error("Cannot update Rental");
		}

		expect(isEqual(updatedRental, createdRental)).toBeTruthy();

		const deleted: boolean = await deleteRentalByInventoryId(url, { inventoryId: createdRental.inventoryId.inventoryId }, []);

		expect(deleted).toBeTruthy();

		await deleteStaffByStaffId(url, createdStaff.staffId, []);
		await deleteInventoryByInventoryId(url, createdInventory.inventoryId, []);
		await deleteFilmByFilmId(url, createdFilm.filmId, []);
		await deleteLanguageByLanguageId(url, createdLanguage.languageId, []);
		await deleteCustomerByCustomerId(url, createdCustomer.customerId, []);
		await deleteStoreByStoreId(url, createdStore.storeId, []);
		await deleteAddressByAddressId(url, createdAddress.addressId, []);
		await deleteCityByCityId(url, createdCity.cityId, []);
		await deleteCountryByCountryId(url, createdCountry.countryId, []);
	})

	test("Test Rental.readRentalByStaffId", async () => {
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

		compareRental(rentalInput, createdRental);

		const postCreateCount: number = await readRentalCount(url, []);

		expect(postCreateCount).toBeGreaterThanOrEqual(initialCount + 1);

		const pagedRental: Rental[] = await readRentalByPage(url, initialCount, 1, [], []);

		expect(pagedRental.length).toBeGreaterThan(0);

		const foundRentalPageFromByStaffId: Rental[] = await readRentalByStaffIdPageFrom(url, { staffId: createdRental.staffId.staffId }, 1, []);
		const filteredRentalPageFromByStaffId: Rental[] = foundRentalPageFromByStaffId.filter(entity => {
			return isEqual(entity, createdRental);
		});

		expect(filteredRentalPageFromByStaffId.length).toEqual(1);

		const changeRental: RentalInput = copyRentalInput(createdRental);
		const updatedRental: Rental | undefined = await updateRental(url, changeRental, []);

		if (!updatedRental) {
			throw new Error("Cannot update Rental");
		}

		expect(isEqual(updatedRental, createdRental)).toBeTruthy();

		const deleted: boolean = await deleteRentalByStaffId(url, { staffId: createdRental.staffId.staffId }, []);

		expect(deleted).toBeTruthy();

		await deleteStaffByStaffId(url, createdStaff.staffId, []);
		await deleteInventoryByInventoryId(url, createdInventory.inventoryId, []);
		await deleteFilmByFilmId(url, createdFilm.filmId, []);
		await deleteLanguageByLanguageId(url, createdLanguage.languageId, []);
		await deleteCustomerByCustomerId(url, createdCustomer.customerId, []);
		await deleteStoreByStoreId(url, createdStore.storeId, []);
		await deleteAddressByAddressId(url, createdAddress.addressId, []);
		await deleteCityByCityId(url, createdCity.cityId, []);
		await deleteCountryByCountryId(url, createdCountry.countryId, []);
	})

	test("Test Store.readStoreByStoreId", async () => {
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

		compareStore(storeInput, createdStore);

		const postCreateCount: number = await readStoreCount(url, []);

		expect(postCreateCount).toBeGreaterThanOrEqual(initialCount + 1);

		const pagedStore: Store[] = await readStoreByPage(url, initialCount, 1, [], []);

		expect(pagedStore.length).toBeGreaterThan(0);

		const foundStoreByStoreId: Store | undefined = await readStoreByStoreId(url, createdStore.storeId, []);

		if (!foundStoreByStoreId) {
			throw new Error("Cannot find Store");
		}

		expect(isEqual(foundStoreByStoreId, createdStore)).toBeTruthy();

		const changeStore: StoreInput = copyStoreInput(createdStore);
		const updatedStore: Store | undefined = await updateStore(url, changeStore, []);

		if (!updatedStore) {
			throw new Error("Cannot update Store");
		}

		expect(isEqual(updatedStore, createdStore)).toBeTruthy();

		const deleted: boolean = await deleteStoreByStoreId(url, createdStore.storeId, []);

		expect(deleted).toBeTruthy();

		await deleteAddressByAddressId(url, createdAddress.addressId, []);
		await deleteCityByCityId(url, createdCity.cityId, []);
		await deleteCountryByCountryId(url, createdCountry.countryId, []);
	})

	test("Test Store.readStoreByAddressId", async () => {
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

		compareStore(storeInput, createdStore);

		const postCreateCount: number = await readStoreCount(url, []);

		expect(postCreateCount).toBeGreaterThanOrEqual(initialCount + 1);

		const pagedStore: Store[] = await readStoreByPage(url, initialCount, 1, [], []);

		expect(pagedStore.length).toBeGreaterThan(0);

		const foundStorePageFromByAddressId: Store[] = await readStoreByAddressIdPageFrom(url, { addressId: createdStore.addressId.addressId }, 1, []);
		const filteredStorePageFromByAddressId: Store[] = foundStorePageFromByAddressId.filter(entity => {
			return isEqual(entity, createdStore);
		});

		expect(filteredStorePageFromByAddressId.length).toEqual(1);

		const changeStore: StoreInput = copyStoreInput(createdStore);
		const updatedStore: Store | undefined = await updateStore(url, changeStore, []);

		if (!updatedStore) {
			throw new Error("Cannot update Store");
		}

		expect(isEqual(updatedStore, createdStore)).toBeTruthy();

		const deleted: boolean = await deleteStoreByAddressId(url, { addressId: createdStore.addressId.addressId }, []);

		expect(deleted).toBeTruthy();

		await deleteAddressByAddressId(url, createdAddress.addressId, []);
		await deleteCityByCityId(url, createdCity.cityId, []);
		await deleteCountryByCountryId(url, createdCountry.countryId, []);
	})

})
describe("DAO Tests", () => {
	test("Test Actor", async () => {
		const max: number = 10;
		const actorDao: IActorDao = dao.getActorDao();
		const initialCount: number = await actorDao.readActorCount();
		const createdActor: Actor[] = [];

		for (const _ of Array(max)) {
			const actorInput: ActorInput = createActorInput();
			const actor = await actorDao.createActor(actorInput);

			expect(actor).not.toBeNull();

			createdActor.push(actor!);
		}

		const postCreateCount: number = await actorDao.readActorCount();

		expect(postCreateCount).toBeGreaterThanOrEqual(initialCount + max);

		const pagedActor: Actor[] = await dao.getActorDao().readActorByPage(initialCount, 1, []);

		expect(pagedActor.length).toBeGreaterThan(0);

		const foundActorByActorId: Actor | null = await dao.getActorDao().readActorByActorId(createdActor[0].actorId);

		if (!foundActorByActorId) {
			throw new Error("Cannot find Actor");
		}

		expect(isEqual(foundActorByActorId, createdActor[0])).toBeTruthy();

		const foundActorPageFromByLastName: Actor[] = await dao.getActorDao().readActorByLastNamePageFrom(createdActor[0].lastName, 1);
		const filteredActorPageFromByLastName: Actor[] = foundActorPageFromByLastName.filter(entity => {
			return isEqual(entity, createdActor[0]);
		});

		expect(filteredActorPageFromByLastName.length).toEqual(1);

		const foundActorPageAfterByActorId: Actor[] = await dao.getActorDao().readActorByActorIdPageAfter(createdActor[0].actorId, 9);
		const filteredActorPageAfterByActorId: Actor[] = foundActorPageAfterByActorId.filter((entity, index) => {
			return isEqual(entity, createdActor[index + 1]);
		});

		expect(filteredActorPageAfterByActorId.length).toEqual(9);

		for (const [index, entity] of createdActor.entries()) {
			const deleted: number = await dao.getActorDao().deleteActorByActorId(entity.actorId);

			expect(deleted).toBeTruthy();
		}
	})
	test("Test Address", async () => {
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

			expect(address).not.toBeNull();

			createdAddress.push(address!);
		}

		const postCreateCount: number = await addressDao.readAddressCount();

		expect(postCreateCount).toBeGreaterThanOrEqual(initialCount + max);

		const pagedAddress: Address[] = await dao.getAddressDao().readAddressByPage(initialCount, 1, []);

		expect(pagedAddress.length).toBeGreaterThan(0);

		const foundAddressByAddressId: Address | null = await dao.getAddressDao().readAddressByAddressId(createdAddress[0].addressId);

		if (!foundAddressByAddressId) {
			throw new Error("Cannot find Address");
		}

		expect(isEqual(foundAddressByAddressId, createdAddress[0])).toBeTruthy();

		const foundAddressPageFromByCityId: Address[] = await dao.getAddressDao().readAddressByCityIdPageFrom({ cityId: createdAddress[0].cityId.cityId }, 1);
		const filteredAddressPageFromByCityId: Address[] = foundAddressPageFromByCityId.filter(entity => {
			return isEqual(entity, createdAddress[0]);
		});

		expect(filteredAddressPageFromByCityId.length).toEqual(1);

		const foundAddressPageAfterByAddressId: Address[] = await dao.getAddressDao().readAddressByAddressIdPageAfter(createdAddress[0].addressId, 9);
		const filteredAddressPageAfterByAddressId: Address[] = foundAddressPageAfterByAddressId.filter((entity, index) => {
			return isEqual(entity, createdAddress[index + 1]);
		});

		expect(filteredAddressPageAfterByAddressId.length).toEqual(9);

		for (const [index, entity] of createdAddress.entries()) {
			const deleted: number = await dao.getAddressDao().deleteAddressByAddressId(entity.addressId);

			expect(deleted).toBeTruthy();

			await dao.getCountryDao().deleteCountryByCountryId(createdCountryHierarchy[index].countryId);
			await dao.getCityDao().deleteCityByCityId(createdCityHierarchy[index].cityId);
		}
	})
	test("Test Category", async () => {
		const max: number = 10;
		const categoryDao: ICategoryDao = dao.getCategoryDao();
		const initialCount: number = await categoryDao.readCategoryCount();
		const createdCategory: Category[] = [];

		for (const _ of Array(max)) {
			const categoryInput: CategoryInput = createCategoryInput();
			const category = await categoryDao.createCategory(categoryInput);

			expect(category).not.toBeNull();

			createdCategory.push(category!);
		}

		const postCreateCount: number = await categoryDao.readCategoryCount();

		expect(postCreateCount).toBeGreaterThanOrEqual(initialCount + max);

		const pagedCategory: Category[] = await dao.getCategoryDao().readCategoryByPage(initialCount, 1, []);

		expect(pagedCategory.length).toBeGreaterThan(0);

		const foundCategoryByCategoryId: Category | null = await dao.getCategoryDao().readCategoryByCategoryId(createdCategory[0].categoryId);

		if (!foundCategoryByCategoryId) {
			throw new Error("Cannot find Category");
		}

		expect(isEqual(foundCategoryByCategoryId, createdCategory[0])).toBeTruthy();

		const foundCategoryPageAfterByCategoryId: Category[] = await dao.getCategoryDao().readCategoryByCategoryIdPageAfter(createdCategory[0].categoryId, 9);
		const filteredCategoryPageAfterByCategoryId: Category[] = foundCategoryPageAfterByCategoryId.filter((entity, index) => {
			return isEqual(entity, createdCategory[index + 1]);
		});

		expect(filteredCategoryPageAfterByCategoryId.length).toEqual(9);

		for (const [index, entity] of createdCategory.entries()) {
			const deleted: number = await dao.getCategoryDao().deleteCategoryByCategoryId(entity.categoryId);

			expect(deleted).toBeTruthy();
		}
	})
	test("Test City", async () => {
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

			expect(city).not.toBeNull();

			createdCity.push(city!);
		}

		const postCreateCount: number = await cityDao.readCityCount();

		expect(postCreateCount).toBeGreaterThanOrEqual(initialCount + max);

		const pagedCity: City[] = await dao.getCityDao().readCityByPage(initialCount, 1, []);

		expect(pagedCity.length).toBeGreaterThan(0);

		const foundCityByCityId: City | null = await dao.getCityDao().readCityByCityId(createdCity[0].cityId);

		if (!foundCityByCityId) {
			throw new Error("Cannot find City");
		}

		expect(isEqual(foundCityByCityId, createdCity[0])).toBeTruthy();

		const foundCityPageFromByCountryId: City[] = await dao.getCityDao().readCityByCountryIdPageFrom({ countryId: createdCity[0].countryId.countryId }, 1);
		const filteredCityPageFromByCountryId: City[] = foundCityPageFromByCountryId.filter(entity => {
			return isEqual(entity, createdCity[0]);
		});

		expect(filteredCityPageFromByCountryId.length).toEqual(1);

		const foundCityPageAfterByCityId: City[] = await dao.getCityDao().readCityByCityIdPageAfter(createdCity[0].cityId, 9);
		const filteredCityPageAfterByCityId: City[] = foundCityPageAfterByCityId.filter((entity, index) => {
			return isEqual(entity, createdCity[index + 1]);
		});

		expect(filteredCityPageAfterByCityId.length).toEqual(9);

		for (const [index, entity] of createdCity.entries()) {
			const deleted: number = await dao.getCityDao().deleteCityByCityId(entity.cityId);

			expect(deleted).toBeTruthy();

			await dao.getCountryDao().deleteCountryByCountryId(createdCountryHierarchy[index].countryId);
		}
	})
	test("Test Country", async () => {
		const max: number = 10;
		const countryDao: ICountryDao = dao.getCountryDao();
		const initialCount: number = await countryDao.readCountryCount();
		const createdCountry: Country[] = [];

		for (const _ of Array(max)) {
			const countryInput: CountryInput = createCountryInput();
			const country = await countryDao.createCountry(countryInput);

			expect(country).not.toBeNull();

			createdCountry.push(country!);
		}

		const postCreateCount: number = await countryDao.readCountryCount();

		expect(postCreateCount).toBeGreaterThanOrEqual(initialCount + max);

		const pagedCountry: Country[] = await dao.getCountryDao().readCountryByPage(initialCount, 1, []);

		expect(pagedCountry.length).toBeGreaterThan(0);

		const foundCountryByCountryId: Country | null = await dao.getCountryDao().readCountryByCountryId(createdCountry[0].countryId);

		if (!foundCountryByCountryId) {
			throw new Error("Cannot find Country");
		}

		expect(isEqual(foundCountryByCountryId, createdCountry[0])).toBeTruthy();

		const foundCountryPageAfterByCountryId: Country[] = await dao.getCountryDao().readCountryByCountryIdPageAfter(createdCountry[0].countryId, 9);
		const filteredCountryPageAfterByCountryId: Country[] = foundCountryPageAfterByCountryId.filter((entity, index) => {
			return isEqual(entity, createdCountry[index + 1]);
		});

		expect(filteredCountryPageAfterByCountryId.length).toEqual(9);

		for (const [index, entity] of createdCountry.entries()) {
			const deleted: number = await dao.getCountryDao().deleteCountryByCountryId(entity.countryId);

			expect(deleted).toBeTruthy();
		}
	})
	test("Test Customer", async () => {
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

			expect(customer).not.toBeNull();

			createdCustomer.push(customer!);
		}

		const postCreateCount: number = await customerDao.readCustomerCount();

		expect(postCreateCount).toBeGreaterThanOrEqual(initialCount + max);

		const pagedCustomer: Customer[] = await dao.getCustomerDao().readCustomerByPage(initialCount, 1, []);

		expect(pagedCustomer.length).toBeGreaterThan(0);

		const foundCustomerByCustomerId: Customer | null = await dao.getCustomerDao().readCustomerByCustomerId(createdCustomer[0].customerId);

		if (!foundCustomerByCustomerId) {
			throw new Error("Cannot find Customer");
		}

		expect(isEqual(foundCustomerByCustomerId, createdCustomer[0])).toBeTruthy();

		const foundCustomerPageFromByAddressId: Customer[] = await dao.getCustomerDao().readCustomerByAddressIdPageFrom({ addressId: createdCustomer[0].addressId.addressId }, 1);
		const filteredCustomerPageFromByAddressId: Customer[] = foundCustomerPageFromByAddressId.filter(entity => {
			return isEqual(entity, createdCustomer[0]);
		});

		expect(filteredCustomerPageFromByAddressId.length).toEqual(1);

		const foundCustomerPageFromByStoreId: Customer[] = await dao.getCustomerDao().readCustomerByStoreIdPageFrom({ storeId: createdCustomer[0].storeId.storeId }, 1);
		const filteredCustomerPageFromByStoreId: Customer[] = foundCustomerPageFromByStoreId.filter(entity => {
			return isEqual(entity, createdCustomer[0]);
		});

		expect(filteredCustomerPageFromByStoreId.length).toEqual(1);

		const foundCustomerPageFromByLastName: Customer[] = await dao.getCustomerDao().readCustomerByLastNamePageFrom(createdCustomer[0].lastName, 1);
		const filteredCustomerPageFromByLastName: Customer[] = foundCustomerPageFromByLastName.filter(entity => {
			return isEqual(entity, createdCustomer[0]);
		});

		expect(filteredCustomerPageFromByLastName.length).toEqual(1);

		const foundCustomerPageAfterByCustomerId: Customer[] = await dao.getCustomerDao().readCustomerByCustomerIdPageAfter(createdCustomer[0].customerId, 9);
		const filteredCustomerPageAfterByCustomerId: Customer[] = foundCustomerPageAfterByCustomerId.filter((entity, index) => {
			return isEqual(entity, createdCustomer[index + 1]);
		});

		expect(filteredCustomerPageAfterByCustomerId.length).toEqual(9);

		for (const [index, entity] of createdCustomer.entries()) {
			const deleted: number = await dao.getCustomerDao().deleteCustomerByCustomerId(entity.customerId);

			expect(deleted).toBeTruthy();

			await dao.getCountryDao().deleteCountryByCountryId(createdCountryHierarchy[index].countryId);
			await dao.getCityDao().deleteCityByCityId(createdCityHierarchy[index].cityId);
			await dao.getAddressDao().deleteAddressByAddressId(createdAddressHierarchy[index].addressId);
			await dao.getStoreDao().deleteStoreByStoreId(createdStoreHierarchy[index].storeId);
		}
	})
	test("Test Film", async () => {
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

			expect(film).not.toBeNull();

			createdFilm.push(film!);
		}

		const postCreateCount: number = await filmDao.readFilmCount();

		expect(postCreateCount).toBeGreaterThanOrEqual(initialCount + max);

		const pagedFilm: Film[] = await dao.getFilmDao().readFilmByPage(initialCount, 1, []);

		expect(pagedFilm.length).toBeGreaterThan(0);

		const foundFilmByFilmId: Film | null = await dao.getFilmDao().readFilmByFilmId(createdFilm[0].filmId);

		if (!foundFilmByFilmId) {
			throw new Error("Cannot find Film");
		}

		expect(isEqual(foundFilmByFilmId, createdFilm[0])).toBeTruthy();

		const foundFilmPageFromByLanguageId: Film[] = await dao.getFilmDao().readFilmByLanguageIdPageFrom({ languageId: createdFilm[0].languageId.languageId }, 1);
		const filteredFilmPageFromByLanguageId: Film[] = foundFilmPageFromByLanguageId.filter(entity => {
			return isEqual(entity, createdFilm[0]);
		});

		expect(filteredFilmPageFromByLanguageId.length).toEqual(1);

		if (createdFilm[0].originalLanguageId) {
			const foundFilmPageFromByOriginalLanguageId: Film[] = await dao.getFilmDao().readFilmByOriginalLanguageIdPageFrom({ languageId: createdFilm[0].originalLanguageId!.languageId }, 1);
			const filteredFilmPageFromByOriginalLanguageId: Film[] = foundFilmPageFromByOriginalLanguageId.filter(entity => {
				return isEqual(entity, createdFilm[0]);
			});

			expect(filteredFilmPageFromByOriginalLanguageId.length).toEqual(1);
		}

		const foundFilmPageFromByTitle: Film[] = await dao.getFilmDao().readFilmByTitlePageFrom(createdFilm[0].title, 1);
		const filteredFilmPageFromByTitle: Film[] = foundFilmPageFromByTitle.filter(entity => {
			return isEqual(entity, createdFilm[0]);
		});

		expect(filteredFilmPageFromByTitle.length).toEqual(1);

		const foundFilmPageAfterByFilmId: Film[] = await dao.getFilmDao().readFilmByFilmIdPageAfter(createdFilm[0].filmId, 9);
		const filteredFilmPageAfterByFilmId: Film[] = foundFilmPageAfterByFilmId.filter((entity, index) => {
			return isEqual(entity, createdFilm[index + 1]);
		});

		expect(filteredFilmPageAfterByFilmId.length).toEqual(9);

		for (const [index, entity] of createdFilm.entries()) {
			const deleted: number = await dao.getFilmDao().deleteFilmByFilmId(entity.filmId);

			expect(deleted).toBeTruthy();

			await dao.getLanguageDao().deleteLanguageByLanguageId(createdLanguageHierarchy[index].languageId);
		}
	})
	test("Test FilmActor", async () => {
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

			expect(filmActor).not.toBeNull();

			createdFilmActor.push(filmActor!);
		}

		const postCreateCount: number = await filmActorDao.readFilmActorCount();

		expect(postCreateCount).toBeGreaterThanOrEqual(initialCount + max);

		const pagedFilmActor: FilmActor[] = await dao.getFilmActorDao().readFilmActorByPage(initialCount, 1, []);

		expect(pagedFilmActor.length).toBeGreaterThan(0);

		const foundFilmActorByActorIdFilmId: FilmActor | null = await dao.getFilmActorDao().readFilmActorByActorIdFilmId({ actorId: createdFilmActor[0].actorId.actorId }, { filmId: createdFilmActor[0].filmId.filmId });

		if (!foundFilmActorByActorIdFilmId) {
			throw new Error("Cannot find FilmActor");
		}

		expect(isEqual(foundFilmActorByActorIdFilmId, createdFilmActor[0])).toBeTruthy();

		const foundFilmActorPageFromByActorId: FilmActor[] = await dao.getFilmActorDao().readFilmActorByActorIdPageFrom({ actorId: createdFilmActor[0].actorId.actorId }, 1);
		const filteredFilmActorPageFromByActorId: FilmActor[] = foundFilmActorPageFromByActorId.filter(entity => {
			return isEqual(entity, createdFilmActor[0]);
		});

		expect(filteredFilmActorPageFromByActorId.length).toEqual(1);

		const foundFilmActorPageFromByFilmId: FilmActor[] = await dao.getFilmActorDao().readFilmActorByFilmIdPageFrom({ filmId: createdFilmActor[0].filmId.filmId }, 1);
		const filteredFilmActorPageFromByFilmId: FilmActor[] = foundFilmActorPageFromByFilmId.filter(entity => {
			return isEqual(entity, createdFilmActor[0]);
		});

		expect(filteredFilmActorPageFromByFilmId.length).toEqual(1);

		for (const [index, entity] of createdFilmActor.entries()) {
			const deleted: number = await dao.getFilmActorDao().deleteFilmActorByActorIdFilmId({ actorId: entity.actorId.actorId }, { filmId: entity.filmId.filmId });

			expect(deleted).toBeTruthy();

			await dao.getActorDao().deleteActorByActorId(createdActorHierarchy[index].actorId);
			await dao.getLanguageDao().deleteLanguageByLanguageId(createdLanguageHierarchy[index].languageId);
			await dao.getFilmDao().deleteFilmByFilmId(createdFilmHierarchy[index].filmId);
		}
	})
	test("Test FilmCategory", async () => {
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

			expect(filmCategory).not.toBeNull();

			createdFilmCategory.push(filmCategory!);
		}

		const postCreateCount: number = await filmCategoryDao.readFilmCategoryCount();

		expect(postCreateCount).toBeGreaterThanOrEqual(initialCount + max);

		const pagedFilmCategory: FilmCategory[] = await dao.getFilmCategoryDao().readFilmCategoryByPage(initialCount, 1, []);

		expect(pagedFilmCategory.length).toBeGreaterThan(0);

		const foundFilmCategoryByFilmIdCategoryId: FilmCategory | null = await dao.getFilmCategoryDao().readFilmCategoryByFilmIdCategoryId({ filmId: createdFilmCategory[0].filmId.filmId }, { categoryId: createdFilmCategory[0].categoryId.categoryId });

		if (!foundFilmCategoryByFilmIdCategoryId) {
			throw new Error("Cannot find FilmCategory");
		}

		expect(isEqual(foundFilmCategoryByFilmIdCategoryId, createdFilmCategory[0])).toBeTruthy();

		const foundFilmCategoryPageFromByCategoryId: FilmCategory[] = await dao.getFilmCategoryDao().readFilmCategoryByCategoryIdPageFrom({ categoryId: createdFilmCategory[0].categoryId.categoryId }, 1);
		const filteredFilmCategoryPageFromByCategoryId: FilmCategory[] = foundFilmCategoryPageFromByCategoryId.filter(entity => {
			return isEqual(entity, createdFilmCategory[0]);
		});

		expect(filteredFilmCategoryPageFromByCategoryId.length).toEqual(1);

		const foundFilmCategoryPageFromByFilmId: FilmCategory[] = await dao.getFilmCategoryDao().readFilmCategoryByFilmIdPageFrom({ filmId: createdFilmCategory[0].filmId.filmId }, 1);
		const filteredFilmCategoryPageFromByFilmId: FilmCategory[] = foundFilmCategoryPageFromByFilmId.filter(entity => {
			return isEqual(entity, createdFilmCategory[0]);
		});

		expect(filteredFilmCategoryPageFromByFilmId.length).toEqual(1);

		for (const [index, entity] of createdFilmCategory.entries()) {
			const deleted: number = await dao.getFilmCategoryDao().deleteFilmCategoryByFilmIdCategoryId({ filmId: entity.filmId.filmId }, { categoryId: entity.categoryId.categoryId });

			expect(deleted).toBeTruthy();

			await dao.getLanguageDao().deleteLanguageByLanguageId(createdLanguageHierarchy[index].languageId);
			await dao.getFilmDao().deleteFilmByFilmId(createdFilmHierarchy[index].filmId);
			await dao.getCategoryDao().deleteCategoryByCategoryId(createdCategoryHierarchy[index].categoryId);
		}
	})
	test("Test FilmText", async () => {
		const max: number = 10;
		const filmTextDao: IFilmTextDao = dao.getFilmTextDao();
		const initialCount: number = await filmTextDao.readFilmTextCount();
		const createdFilmText: FilmText[] = [];

		for (const _ of Array(max)) {
			const filmTextInput: FilmTextInput = createFilmTextInput();
			const filmText = await filmTextDao.createFilmText(filmTextInput);

			expect(filmText).not.toBeNull();

			createdFilmText.push(filmText!);
		}

		const postCreateCount: number = await filmTextDao.readFilmTextCount();

		expect(postCreateCount).toBeGreaterThanOrEqual(initialCount + max);

		const pagedFilmText: FilmText[] = await dao.getFilmTextDao().readFilmTextByPage(initialCount, 1, []);

		expect(pagedFilmText.length).toBeGreaterThan(0);

		const foundFilmTextByFilmId: FilmText | null = await dao.getFilmTextDao().readFilmTextByFilmId(createdFilmText[0].filmId);

		if (!foundFilmTextByFilmId) {
			throw new Error("Cannot find FilmText");
		}

		expect(isEqual(foundFilmTextByFilmId, createdFilmText[0])).toBeTruthy();

		const foundFilmTextPageFromByTitleDescription: FilmText[] = await dao.getFilmTextDao().readFilmTextByTitleDescriptionPageFrom(createdFilmText[0].title, createdFilmText[0].description!, 1);
		const filteredFilmTextPageFromByTitleDescription: FilmText[] = foundFilmTextPageFromByTitleDescription.filter(entity => {
			return isEqual(entity, createdFilmText[0]);
		});

		expect(filteredFilmTextPageFromByTitleDescription.length).toEqual(1);

		for (const [index, entity] of createdFilmText.entries()) {
			const deleted: number = await dao.getFilmTextDao().deleteFilmTextByFilmId(entity.filmId);

			expect(deleted).toBeTruthy();
		}
	})
	test("Test Inventory", async () => {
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

			expect(inventory).not.toBeNull();

			createdInventory.push(inventory!);
		}

		const postCreateCount: number = await inventoryDao.readInventoryCount();

		expect(postCreateCount).toBeGreaterThanOrEqual(initialCount + max);

		const pagedInventory: Inventory[] = await dao.getInventoryDao().readInventoryByPage(initialCount, 1, []);

		expect(pagedInventory.length).toBeGreaterThan(0);

		const foundInventoryByInventoryId: Inventory | null = await dao.getInventoryDao().readInventoryByInventoryId(createdInventory[0].inventoryId);

		if (!foundInventoryByInventoryId) {
			throw new Error("Cannot find Inventory");
		}

		expect(isEqual(foundInventoryByInventoryId, createdInventory[0])).toBeTruthy();

		const foundInventoryPageFromByFilmId: Inventory[] = await dao.getInventoryDao().readInventoryByFilmIdPageFrom({ filmId: createdInventory[0].filmId.filmId }, 1);
		const filteredInventoryPageFromByFilmId: Inventory[] = foundInventoryPageFromByFilmId.filter(entity => {
			return isEqual(entity, createdInventory[0]);
		});

		expect(filteredInventoryPageFromByFilmId.length).toEqual(1);

		const foundInventoryPageFromByStoreId: Inventory[] = await dao.getInventoryDao().readInventoryByStoreIdPageFrom({ storeId: createdInventory[0].storeId.storeId }, 1);
		const filteredInventoryPageFromByStoreId: Inventory[] = foundInventoryPageFromByStoreId.filter(entity => {
			return isEqual(entity, createdInventory[0]);
		});

		expect(filteredInventoryPageFromByStoreId.length).toEqual(1);

		const foundInventoryPageFromByStoreIdFilmId: Inventory[] = await dao.getInventoryDao().readInventoryByStoreIdFilmIdPageFrom({ storeId: createdInventory[0].storeId.storeId }, { filmId: createdInventory[0].filmId.filmId }, 1);
		const filteredInventoryPageFromByStoreIdFilmId: Inventory[] = foundInventoryPageFromByStoreIdFilmId.filter(entity => {
			return isEqual(entity, createdInventory[0]);
		});

		expect(filteredInventoryPageFromByStoreIdFilmId.length).toEqual(1);

		const foundInventoryPageAfterByInventoryId: Inventory[] = await dao.getInventoryDao().readInventoryByInventoryIdPageAfter(createdInventory[0].inventoryId, 9);
		const filteredInventoryPageAfterByInventoryId: Inventory[] = foundInventoryPageAfterByInventoryId.filter((entity, index) => {
			return isEqual(entity, createdInventory[index + 1]);
		});

		expect(filteredInventoryPageAfterByInventoryId.length).toEqual(9);

		for (const [index, entity] of createdInventory.entries()) {
			const deleted: number = await dao.getInventoryDao().deleteInventoryByInventoryId(entity.inventoryId);

			expect(deleted).toBeTruthy();

			await dao.getCountryDao().deleteCountryByCountryId(createdCountryHierarchy[index].countryId);
			await dao.getCityDao().deleteCityByCityId(createdCityHierarchy[index].cityId);
			await dao.getAddressDao().deleteAddressByAddressId(createdAddressHierarchy[index].addressId);
			await dao.getStoreDao().deleteStoreByStoreId(createdStoreHierarchy[index].storeId);
			await dao.getLanguageDao().deleteLanguageByLanguageId(createdLanguageHierarchy[index].languageId);
			await dao.getFilmDao().deleteFilmByFilmId(createdFilmHierarchy[index].filmId);
		}
	})
	test("Test Language", async () => {
		const max: number = 10;
		const languageDao: ILanguageDao = dao.getLanguageDao();
		const initialCount: number = await languageDao.readLanguageCount();
		const createdLanguage: Language[] = [];

		for (const _ of Array(max)) {
			const languageInput: LanguageInput = createLanguageInput();
			const language = await languageDao.createLanguage(languageInput);

			expect(language).not.toBeNull();

			createdLanguage.push(language!);
		}

		const postCreateCount: number = await languageDao.readLanguageCount();

		expect(postCreateCount).toBeGreaterThanOrEqual(initialCount + max);

		const pagedLanguage: Language[] = await dao.getLanguageDao().readLanguageByPage(initialCount, 1, []);

		expect(pagedLanguage.length).toBeGreaterThan(0);

		const foundLanguageByLanguageId: Language | null = await dao.getLanguageDao().readLanguageByLanguageId(createdLanguage[0].languageId);

		if (!foundLanguageByLanguageId) {
			throw new Error("Cannot find Language");
		}

		expect(isEqual(foundLanguageByLanguageId, createdLanguage[0])).toBeTruthy();

		const foundLanguagePageAfterByLanguageId: Language[] = await dao.getLanguageDao().readLanguageByLanguageIdPageAfter(createdLanguage[0].languageId, 9);
		const filteredLanguagePageAfterByLanguageId: Language[] = foundLanguagePageAfterByLanguageId.filter((entity, index) => {
			return isEqual(entity, createdLanguage[index + 1]);
		});

		expect(filteredLanguagePageAfterByLanguageId.length).toEqual(9);

		for (const [index, entity] of createdLanguage.entries()) {
			const deleted: number = await dao.getLanguageDao().deleteLanguageByLanguageId(entity.languageId);

			expect(deleted).toBeTruthy();
		}
	})
	test("Test Payment", async () => {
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
			paymentInput.rentalId!.rentalId = createdRental.rentalId;
			paymentInput.staffId.staffId = createdStaff.staffId;

			const payment = await paymentDao.createPayment(paymentInput);

			expect(payment).not.toBeNull();

			createdPayment.push(payment!);
		}

		const postCreateCount: number = await paymentDao.readPaymentCount();

		expect(postCreateCount).toBeGreaterThanOrEqual(initialCount + max);

		const pagedPayment: Payment[] = await dao.getPaymentDao().readPaymentByPage(initialCount, 1, []);

		expect(pagedPayment.length).toBeGreaterThan(0);

		const foundPaymentByPaymentId: Payment | null = await dao.getPaymentDao().readPaymentByPaymentId(createdPayment[0].paymentId);

		if (!foundPaymentByPaymentId) {
			throw new Error("Cannot find Payment");
		}

		expect(isEqual(foundPaymentByPaymentId, createdPayment[0])).toBeTruthy();

		const foundPaymentPageFromByCustomerId: Payment[] = await dao.getPaymentDao().readPaymentByCustomerIdPageFrom({ customerId: createdPayment[0].customerId.customerId }, 1);
		const filteredPaymentPageFromByCustomerId: Payment[] = foundPaymentPageFromByCustomerId.filter(entity => {
			return isEqual(entity, createdPayment[0]);
		});

		expect(filteredPaymentPageFromByCustomerId.length).toEqual(1);

		const foundPaymentPageFromByStaffId: Payment[] = await dao.getPaymentDao().readPaymentByStaffIdPageFrom({ staffId: createdPayment[0].staffId.staffId }, 1);
		const filteredPaymentPageFromByStaffId: Payment[] = foundPaymentPageFromByStaffId.filter(entity => {
			return isEqual(entity, createdPayment[0]);
		});

		expect(filteredPaymentPageFromByStaffId.length).toEqual(1);

		if (createdPayment[0].rentalId) {
			const foundPaymentPageFromByRentalId: Payment[] = await dao.getPaymentDao().readPaymentByRentalIdPageFrom({ rentalId: createdPayment[0].rentalId!.rentalId }, 1);
			const filteredPaymentPageFromByRentalId: Payment[] = foundPaymentPageFromByRentalId.filter(entity => {
				return isEqual(entity, createdPayment[0]);
			});

			expect(filteredPaymentPageFromByRentalId.length).toEqual(1);
		}

		const foundPaymentPageAfterByPaymentId: Payment[] = await dao.getPaymentDao().readPaymentByPaymentIdPageAfter(createdPayment[0].paymentId, 9);
		const filteredPaymentPageAfterByPaymentId: Payment[] = foundPaymentPageAfterByPaymentId.filter((entity, index) => {
			return isEqual(entity, createdPayment[index + 1]);
		});

		expect(filteredPaymentPageAfterByPaymentId.length).toEqual(9);

		for (const [index, entity] of createdPayment.entries()) {
			const deleted: number = await dao.getPaymentDao().deletePaymentByPaymentId(entity.paymentId);

			expect(deleted).toBeTruthy();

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
	})
	test("Test Rental", async () => {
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

			expect(rental).not.toBeNull();

			createdRental.push(rental!);
		}

		const postCreateCount: number = await rentalDao.readRentalCount();

		expect(postCreateCount).toBeGreaterThanOrEqual(initialCount + max);

		const pagedRental: Rental[] = await dao.getRentalDao().readRentalByPage(initialCount, 1, []);

		expect(pagedRental.length).toBeGreaterThan(0);

		const foundRentalByRentalId: Rental | null = await dao.getRentalDao().readRentalByRentalId(createdRental[0].rentalId);

		if (!foundRentalByRentalId) {
			throw new Error("Cannot find Rental");
		}

		expect(isEqual(foundRentalByRentalId, createdRental[0])).toBeTruthy();

		const foundRentalPageFromByCustomerId: Rental[] = await dao.getRentalDao().readRentalByCustomerIdPageFrom({ customerId: createdRental[0].customerId.customerId }, 1);
		const filteredRentalPageFromByCustomerId: Rental[] = foundRentalPageFromByCustomerId.filter(entity => {
			return isEqual(entity, createdRental[0]);
		});

		expect(filteredRentalPageFromByCustomerId.length).toEqual(1);

		const foundRentalPageFromByInventoryId: Rental[] = await dao.getRentalDao().readRentalByInventoryIdPageFrom({ inventoryId: createdRental[0].inventoryId.inventoryId }, 1);
		const filteredRentalPageFromByInventoryId: Rental[] = foundRentalPageFromByInventoryId.filter(entity => {
			return isEqual(entity, createdRental[0]);
		});

		expect(filteredRentalPageFromByInventoryId.length).toEqual(1);

		const foundRentalPageFromByStaffId: Rental[] = await dao.getRentalDao().readRentalByStaffIdPageFrom({ staffId: createdRental[0].staffId.staffId }, 1);
		const filteredRentalPageFromByStaffId: Rental[] = foundRentalPageFromByStaffId.filter(entity => {
			return isEqual(entity, createdRental[0]);
		});

		expect(filteredRentalPageFromByStaffId.length).toEqual(1);

		const foundRentalPageAfterByRentalId: Rental[] = await dao.getRentalDao().readRentalByRentalIdPageAfter(createdRental[0].rentalId, 9);
		const filteredRentalPageAfterByRentalId: Rental[] = foundRentalPageAfterByRentalId.filter((entity, index) => {
			return isEqual(entity, createdRental[index + 1]);
		});

		expect(filteredRentalPageAfterByRentalId.length).toEqual(9);

		for (const [index, entity] of createdRental.entries()) {
			const deleted: number = await dao.getRentalDao().deleteRentalByRentalId(entity.rentalId);

			expect(deleted).toBeTruthy();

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
	})
	test("Test Staff", async () => {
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

			expect(staff).not.toBeNull();

			createdStaff.push(staff!);
		}

		const postCreateCount: number = await staffDao.readStaffCount();

		expect(postCreateCount).toBeGreaterThanOrEqual(initialCount + max);

		const pagedStaff: Staff[] = await dao.getStaffDao().readStaffByPage(initialCount, 1, []);

		expect(pagedStaff.length).toBeGreaterThan(0);

		const foundStaffByStaffId: Staff | null = await dao.getStaffDao().readStaffByStaffId(createdStaff[0].staffId);

		if (!foundStaffByStaffId) {
			throw new Error("Cannot find Staff");
		}

		expect(isEqual(foundStaffByStaffId, createdStaff[0])).toBeTruthy();

		const foundStaffPageFromByAddressId: Staff[] = await dao.getStaffDao().readStaffByAddressIdPageFrom({ addressId: createdStaff[0].addressId.addressId }, 1);
		const filteredStaffPageFromByAddressId: Staff[] = foundStaffPageFromByAddressId.filter(entity => {
			return isEqual(entity, createdStaff[0]);
		});

		expect(filteredStaffPageFromByAddressId.length).toEqual(1);

		const foundStaffPageFromByStoreId: Staff[] = await dao.getStaffDao().readStaffByStoreIdPageFrom({ storeId: createdStaff[0].storeId.storeId }, 1);
		const filteredStaffPageFromByStoreId: Staff[] = foundStaffPageFromByStoreId.filter(entity => {
			return isEqual(entity, createdStaff[0]);
		});

		expect(filteredStaffPageFromByStoreId.length).toEqual(1);

		const foundStaffPageAfterByStaffId: Staff[] = await dao.getStaffDao().readStaffByStaffIdPageAfter(createdStaff[0].staffId, 9);
		const filteredStaffPageAfterByStaffId: Staff[] = foundStaffPageAfterByStaffId.filter((entity, index) => {
			return isEqual(entity, createdStaff[index + 1]);
		});

		expect(filteredStaffPageAfterByStaffId.length).toEqual(9);

		for (const [index, entity] of createdStaff.entries()) {
			const deleted: number = await dao.getStaffDao().deleteStaffByStaffId(entity.staffId);

			expect(deleted).toBeTruthy();

			await dao.getCountryDao().deleteCountryByCountryId(createdCountryHierarchy[index].countryId);
			await dao.getCityDao().deleteCityByCityId(createdCityHierarchy[index].cityId);
			await dao.getAddressDao().deleteAddressByAddressId(createdAddressHierarchy[index].addressId);
			await dao.getStoreDao().deleteStoreByStoreId(createdStoreHierarchy[index].storeId);
		}
	})
	test("Test Store", async () => {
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

			expect(store).not.toBeNull();

			createdStore.push(store!);
		}

		const postCreateCount: number = await storeDao.readStoreCount();

		expect(postCreateCount).toBeGreaterThanOrEqual(initialCount + max);

		const pagedStore: Store[] = await dao.getStoreDao().readStoreByPage(initialCount, 1, []);

		expect(pagedStore.length).toBeGreaterThan(0);

		const foundStoreByStoreId: Store | null = await dao.getStoreDao().readStoreByStoreId(createdStore[0].storeId);

		if (!foundStoreByStoreId) {
			throw new Error("Cannot find Store");
		}

		expect(isEqual(foundStoreByStoreId, createdStore[0])).toBeTruthy();

		const foundStorePageFromByAddressId: Store[] = await dao.getStoreDao().readStoreByAddressIdPageFrom({ addressId: createdStore[0].addressId.addressId }, 1);
		const filteredStorePageFromByAddressId: Store[] = foundStorePageFromByAddressId.filter(entity => {
			return isEqual(entity, createdStore[0]);
		});

		expect(filteredStorePageFromByAddressId.length).toEqual(1);

		const foundStorePageAfterByStoreId: Store[] = await dao.getStoreDao().readStoreByStoreIdPageAfter(createdStore[0].storeId, 9);
		const filteredStorePageAfterByStoreId: Store[] = foundStorePageAfterByStoreId.filter((entity, index) => {
			return isEqual(entity, createdStore[index + 1]);
		});

		expect(filteredStorePageAfterByStoreId.length).toEqual(9);

		for (const [index, entity] of createdStore.entries()) {
			const deleted: number = await dao.getStoreDao().deleteStoreByStoreId(entity.storeId);

			expect(deleted).toBeTruthy();

			await dao.getCountryDao().deleteCountryByCountryId(createdCountryHierarchy[index].countryId);
			await dao.getCityDao().deleteCityByCityId(createdCityHierarchy[index].cityId);
			await dao.getAddressDao().deleteAddressByAddressId(createdAddressHierarchy[index].addressId);
		}
	})
})
