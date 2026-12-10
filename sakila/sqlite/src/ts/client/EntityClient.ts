import { cloneDeep } from 'es-toolkit';
import 'dotenv/config';
import { GraphQLBlob } from '../scalars/CustomScalars.js';
import { GraphQLDateTime } from 'graphql-scalars';

import { Actor, ActorInput, ActorRefInput, Address, AddressInput, AddressRefInput, Category, CategoryInput, CategoryRefInput, City, CityInput, CityRefInput, Country, CountryInput, CountryRefInput, Customer, CustomerInput, CustomerList, CustomerListInput, CustomerRefInput, EntitySubscription, Film, FilmActor, FilmActorInput, FilmCategory, FilmCategoryInput, FilmInput, FilmList, FilmListInput, FilmRefInput, FilmText, FilmTextInput, Inventory, InventoryInput, InventoryRefInput, Language, LanguageInput, LanguageRefInput, Payment, PaymentInput, Rental, RentalInput, RentalRefInput, SalesByFilmCategory, SalesByFilmCategoryInput, SalesByStore, SalesByStoreInput, SortOrder, Staff, StaffInput, StaffList, StaffListInput, StaffRefInput, Store, StoreInput, StoreRefInput, SubscriptionEntityDelete } from '../model/GraphQLModel.js';
import { CompleteMutation, CompleteQuery, CompleteSubscription, EmptyMutation, EmptyQuery, EmptySubscription, MutationClient, QueryClient, SubscriptionClient } from './ClientModel.js';
import { GQLMutationResult, GQLQueryResult, GQLSubscriptionResult, GQLSubscriptionSink, Header, executeMutation, executeQuery, executeSubscription, getMutation, getQuery, getSubscription } from './Client.js';

export async function createActor(url: string, actor: ActorInput, headers: Header[]): Promise<Actor | undefined> {
	const client: MutationClient = cloneDeep(EmptyMutation);

	client.actor.createActor = cloneDeep(CompleteMutation.actor.createActor);
	client.__operation = {
		name: "createActor",
		arguments: [
			{ argName: "$actor", typeName: "ActorInput!" }
		]
	};

	const gql: string = getMutation(client);
	const args = { actor: encodeActorInput(actor) };
	const result: GQLMutationResult = await executeMutation(url, "createActor", gql, args, headers);

	if (result.error != "") {
		throw new Error(result.error);
	}

	if (!result.mutation.actor.createActor) {
		return undefined;
	}

	return decodeActor(result.mutation.actor.createActor);
}

export async function createAddress(url: string, address: AddressInput, headers: Header[]): Promise<Address | undefined> {
	const client: MutationClient = cloneDeep(EmptyMutation);

	client.address.createAddress = cloneDeep(CompleteMutation.address.createAddress);
	client.__operation = {
		name: "createAddress",
		arguments: [
			{ argName: "$address", typeName: "AddressInput!" }
		]
	};

	const gql: string = getMutation(client);
	const args = { address: encodeAddressInput(address) };
	const result: GQLMutationResult = await executeMutation(url, "createAddress", gql, args, headers);

	if (result.error != "") {
		throw new Error(result.error);
	}

	if (!result.mutation.address.createAddress) {
		return undefined;
	}

	return decodeAddress(result.mutation.address.createAddress);
}

export async function createCategory(url: string, category: CategoryInput, headers: Header[]): Promise<Category | undefined> {
	const client: MutationClient = cloneDeep(EmptyMutation);

	client.category.createCategory = cloneDeep(CompleteMutation.category.createCategory);
	client.__operation = {
		name: "createCategory",
		arguments: [
			{ argName: "$category", typeName: "CategoryInput!" }
		]
	};

	const gql: string = getMutation(client);
	const args = { category: encodeCategoryInput(category) };
	const result: GQLMutationResult = await executeMutation(url, "createCategory", gql, args, headers);

	if (result.error != "") {
		throw new Error(result.error);
	}

	if (!result.mutation.category.createCategory) {
		return undefined;
	}

	return decodeCategory(result.mutation.category.createCategory);
}

export async function createCity(url: string, city: CityInput, headers: Header[]): Promise<City | undefined> {
	const client: MutationClient = cloneDeep(EmptyMutation);

	client.city.createCity = cloneDeep(CompleteMutation.city.createCity);
	client.__operation = {
		name: "createCity",
		arguments: [
			{ argName: "$city", typeName: "CityInput!" }
		]
	};

	const gql: string = getMutation(client);
	const args = { city: encodeCityInput(city) };
	const result: GQLMutationResult = await executeMutation(url, "createCity", gql, args, headers);

	if (result.error != "") {
		throw new Error(result.error);
	}

	if (!result.mutation.city.createCity) {
		return undefined;
	}

	return decodeCity(result.mutation.city.createCity);
}

export async function createCountry(url: string, country: CountryInput, headers: Header[]): Promise<Country | undefined> {
	const client: MutationClient = cloneDeep(EmptyMutation);

	client.country.createCountry = cloneDeep(CompleteMutation.country.createCountry);
	client.__operation = {
		name: "createCountry",
		arguments: [
			{ argName: "$country", typeName: "CountryInput!" }
		]
	};

	const gql: string = getMutation(client);
	const args = { country: encodeCountryInput(country) };
	const result: GQLMutationResult = await executeMutation(url, "createCountry", gql, args, headers);

	if (result.error != "") {
		throw new Error(result.error);
	}

	if (!result.mutation.country.createCountry) {
		return undefined;
	}

	return decodeCountry(result.mutation.country.createCountry);
}

export async function createCustomer(url: string, customer: CustomerInput, headers: Header[]): Promise<Customer | undefined> {
	const client: MutationClient = cloneDeep(EmptyMutation);

	client.customer.createCustomer = cloneDeep(CompleteMutation.customer.createCustomer);
	client.__operation = {
		name: "createCustomer",
		arguments: [
			{ argName: "$customer", typeName: "CustomerInput!" }
		]
	};

	const gql: string = getMutation(client);
	const args = { customer: encodeCustomerInput(customer) };
	const result: GQLMutationResult = await executeMutation(url, "createCustomer", gql, args, headers);

	if (result.error != "") {
		throw new Error(result.error);
	}

	if (!result.mutation.customer.createCustomer) {
		return undefined;
	}

	return decodeCustomer(result.mutation.customer.createCustomer);
}

export async function createFilm(url: string, film: FilmInput, headers: Header[]): Promise<Film | undefined> {
	const client: MutationClient = cloneDeep(EmptyMutation);

	client.film.createFilm = cloneDeep(CompleteMutation.film.createFilm);
	client.__operation = {
		name: "createFilm",
		arguments: [
			{ argName: "$film", typeName: "FilmInput!" }
		]
	};

	const gql: string = getMutation(client);
	const args = { film: encodeFilmInput(film) };
	const result: GQLMutationResult = await executeMutation(url, "createFilm", gql, args, headers);

	if (result.error != "") {
		throw new Error(result.error);
	}

	if (!result.mutation.film.createFilm) {
		return undefined;
	}

	return decodeFilm(result.mutation.film.createFilm);
}

export async function createFilmActor(url: string, filmActor: FilmActorInput, headers: Header[]): Promise<FilmActor | undefined> {
	const client: MutationClient = cloneDeep(EmptyMutation);

	client.filmActor.createFilmActor = cloneDeep(CompleteMutation.filmActor.createFilmActor);
	client.__operation = {
		name: "createFilmActor",
		arguments: [
			{ argName: "$filmActor", typeName: "FilmActorInput!" }
		]
	};

	const gql: string = getMutation(client);
	const args = { filmActor: encodeFilmActorInput(filmActor) };
	const result: GQLMutationResult = await executeMutation(url, "createFilmActor", gql, args, headers);

	if (result.error != "") {
		throw new Error(result.error);
	}

	if (!result.mutation.filmActor.createFilmActor) {
		return undefined;
	}

	return decodeFilmActor(result.mutation.filmActor.createFilmActor);
}

export async function createFilmCategory(url: string, filmCategory: FilmCategoryInput, headers: Header[]): Promise<FilmCategory | undefined> {
	const client: MutationClient = cloneDeep(EmptyMutation);

	client.filmCategory.createFilmCategory = cloneDeep(CompleteMutation.filmCategory.createFilmCategory);
	client.__operation = {
		name: "createFilmCategory",
		arguments: [
			{ argName: "$filmCategory", typeName: "FilmCategoryInput!" }
		]
	};

	const gql: string = getMutation(client);
	const args = { filmCategory: encodeFilmCategoryInput(filmCategory) };
	const result: GQLMutationResult = await executeMutation(url, "createFilmCategory", gql, args, headers);

	if (result.error != "") {
		throw new Error(result.error);
	}

	if (!result.mutation.filmCategory.createFilmCategory) {
		return undefined;
	}

	return decodeFilmCategory(result.mutation.filmCategory.createFilmCategory);
}

export async function createFilmText(url: string, filmText: FilmTextInput, headers: Header[]): Promise<FilmText | undefined> {
	const client: MutationClient = cloneDeep(EmptyMutation);

	client.filmText.createFilmText = cloneDeep(CompleteMutation.filmText.createFilmText);
	client.__operation = {
		name: "createFilmText",
		arguments: [
			{ argName: "$filmText", typeName: "FilmTextInput!" }
		]
	};

	const gql: string = getMutation(client);
	const args = { filmText: encodeFilmTextInput(filmText) };
	const result: GQLMutationResult = await executeMutation(url, "createFilmText", gql, args, headers);

	if (result.error != "") {
		throw new Error(result.error);
	}

	if (!result.mutation.filmText.createFilmText) {
		return undefined;
	}

	return decodeFilmText(result.mutation.filmText.createFilmText);
}

export async function createInventory(url: string, inventory: InventoryInput, headers: Header[]): Promise<Inventory | undefined> {
	const client: MutationClient = cloneDeep(EmptyMutation);

	client.inventory.createInventory = cloneDeep(CompleteMutation.inventory.createInventory);
	client.__operation = {
		name: "createInventory",
		arguments: [
			{ argName: "$inventory", typeName: "InventoryInput!" }
		]
	};

	const gql: string = getMutation(client);
	const args = { inventory: encodeInventoryInput(inventory) };
	const result: GQLMutationResult = await executeMutation(url, "createInventory", gql, args, headers);

	if (result.error != "") {
		throw new Error(result.error);
	}

	if (!result.mutation.inventory.createInventory) {
		return undefined;
	}

	return decodeInventory(result.mutation.inventory.createInventory);
}

export async function createLanguage(url: string, language: LanguageInput, headers: Header[]): Promise<Language | undefined> {
	const client: MutationClient = cloneDeep(EmptyMutation);

	client.language.createLanguage = cloneDeep(CompleteMutation.language.createLanguage);
	client.__operation = {
		name: "createLanguage",
		arguments: [
			{ argName: "$language", typeName: "LanguageInput!" }
		]
	};

	const gql: string = getMutation(client);
	const args = { language: encodeLanguageInput(language) };
	const result: GQLMutationResult = await executeMutation(url, "createLanguage", gql, args, headers);

	if (result.error != "") {
		throw new Error(result.error);
	}

	if (!result.mutation.language.createLanguage) {
		return undefined;
	}

	return decodeLanguage(result.mutation.language.createLanguage);
}

export async function createPayment(url: string, payment: PaymentInput, headers: Header[]): Promise<Payment | undefined> {
	const client: MutationClient = cloneDeep(EmptyMutation);

	client.payment.createPayment = cloneDeep(CompleteMutation.payment.createPayment);
	client.__operation = {
		name: "createPayment",
		arguments: [
			{ argName: "$payment", typeName: "PaymentInput!" }
		]
	};

	const gql: string = getMutation(client);
	const args = { payment: encodePaymentInput(payment) };
	const result: GQLMutationResult = await executeMutation(url, "createPayment", gql, args, headers);

	if (result.error != "") {
		throw new Error(result.error);
	}

	if (!result.mutation.payment.createPayment) {
		return undefined;
	}

	return decodePayment(result.mutation.payment.createPayment);
}

export async function createRental(url: string, rental: RentalInput, headers: Header[]): Promise<Rental | undefined> {
	const client: MutationClient = cloneDeep(EmptyMutation);

	client.rental.createRental = cloneDeep(CompleteMutation.rental.createRental);
	client.__operation = {
		name: "createRental",
		arguments: [
			{ argName: "$rental", typeName: "RentalInput!" }
		]
	};

	const gql: string = getMutation(client);
	const args = { rental: encodeRentalInput(rental) };
	const result: GQLMutationResult = await executeMutation(url, "createRental", gql, args, headers);

	if (result.error != "") {
		throw new Error(result.error);
	}

	if (!result.mutation.rental.createRental) {
		return undefined;
	}

	return decodeRental(result.mutation.rental.createRental);
}

export async function createStaff(url: string, staff: StaffInput, headers: Header[]): Promise<Staff | undefined> {
	const client: MutationClient = cloneDeep(EmptyMutation);

	client.staff.createStaff = cloneDeep(CompleteMutation.staff.createStaff);
	client.__operation = {
		name: "createStaff",
		arguments: [
			{ argName: "$staff", typeName: "StaffInput!" }
		]
	};

	const gql: string = getMutation(client);
	const args = { staff: encodeStaffInput(staff) };
	const result: GQLMutationResult = await executeMutation(url, "createStaff", gql, args, headers);

	if (result.error != "") {
		throw new Error(result.error);
	}

	if (!result.mutation.staff.createStaff) {
		return undefined;
	}

	return decodeStaff(result.mutation.staff.createStaff);
}

export async function createStore(url: string, store: StoreInput, headers: Header[]): Promise<Store | undefined> {
	const client: MutationClient = cloneDeep(EmptyMutation);

	client.store.createStore = cloneDeep(CompleteMutation.store.createStore);
	client.__operation = {
		name: "createStore",
		arguments: [
			{ argName: "$store", typeName: "StoreInput!" }
		]
	};

	const gql: string = getMutation(client);
	const args = { store: encodeStoreInput(store) };
	const result: GQLMutationResult = await executeMutation(url, "createStore", gql, args, headers);

	if (result.error != "") {
		throw new Error(result.error);
	}

	if (!result.mutation.store.createStore) {
		return undefined;
	}

	return decodeStore(result.mutation.store.createStore);
}

export function decodeActor(args: Actor): Actor {
	const actor: any = cloneDeep(args);

	actor.lastUpdate = GraphQLDateTime.parseValue(actor.lastUpdate);
	actor.filmActor = actor.filmActor.map(filmActor => {
		filmActor.lastUpdate = GraphQLDateTime.parseValue(filmActor.lastUpdate);
		filmActor.filmId.description = GraphQLBlob.parseValue(filmActor.filmId.description);
		filmActor.filmId.lastUpdate = GraphQLDateTime.parseValue(filmActor.filmId.lastUpdate);
		filmActor.filmId.languageId.lastUpdate = GraphQLDateTime.parseValue(filmActor.filmId.languageId.lastUpdate);
		if (filmActor.filmId.originalLanguageId != null) {
			filmActor.filmId.originalLanguageId.lastUpdate = GraphQLDateTime.parseValue(filmActor.filmId.originalLanguageId.lastUpdate);
		}
		filmActor.filmId.filmCategory = filmActor.filmId.filmCategory.map(filmCategory => {
			filmCategory.lastUpdate = GraphQLDateTime.parseValue(filmCategory.lastUpdate);
			filmCategory.categoryId.lastUpdate = GraphQLDateTime.parseValue(filmCategory.categoryId.lastUpdate);
			return filmCategory;
		})
		filmActor.filmId.inventory = filmActor.filmId.inventory.map(inventory => {
			inventory.lastUpdate = GraphQLDateTime.parseValue(inventory.lastUpdate);
			inventory.storeId.lastUpdate = GraphQLDateTime.parseValue(inventory.storeId.lastUpdate);
			inventory.storeId.customer = inventory.storeId.customer.map(customer => {
				customer.lastUpdate = GraphQLDateTime.parseValue(customer.lastUpdate);
				customer.addressId.lastUpdate = GraphQLDateTime.parseValue(customer.addressId.lastUpdate);
				customer.addressId.cityId.lastUpdate = GraphQLDateTime.parseValue(customer.addressId.cityId.lastUpdate);
				customer.addressId.staff = customer.addressId.staff.map(staff => {
					staff.picture = GraphQLBlob.parseValue(staff.picture);
					staff.lastUpdate = GraphQLDateTime.parseValue(staff.lastUpdate);
					staff.payment = staff.payment.map(payment => {
						payment.lastUpdate = GraphQLDateTime.parseValue(payment.lastUpdate);
						if (payment.rentalId != null) {
							payment.rentalId.lastUpdate = GraphQLDateTime.parseValue(payment.rentalId.lastUpdate);
						}
						return payment;
					})
					staff.rental = staff.rental.map(rental => {
						rental.lastUpdate = GraphQLDateTime.parseValue(rental.lastUpdate);
						rental.payment = rental.payment?.map(payment => {
							payment.lastUpdate = GraphQLDateTime.parseValue(payment.lastUpdate);
							return payment;
						})
						return rental;
					})
					return staff;
				})
				customer.payment = customer.payment.map(payment => {
					payment.lastUpdate = GraphQLDateTime.parseValue(payment.lastUpdate);
					if (payment.rentalId != null) {
						payment.rentalId.lastUpdate = GraphQLDateTime.parseValue(payment.rentalId.lastUpdate);
						payment.rentalId.staffId.picture = GraphQLBlob.parseValue(payment.rentalId.staffId.picture);
						payment.rentalId.staffId.lastUpdate = GraphQLDateTime.parseValue(payment.rentalId.staffId.lastUpdate);
						payment.rentalId.staffId.addressId.lastUpdate = GraphQLDateTime.parseValue(payment.rentalId.staffId.addressId.lastUpdate);
						payment.rentalId.staffId.addressId.cityId.lastUpdate = GraphQLDateTime.parseValue(payment.rentalId.staffId.addressId.cityId.lastUpdate);
					}
					payment.staffId.picture = GraphQLBlob.parseValue(payment.staffId.picture);
					payment.staffId.lastUpdate = GraphQLDateTime.parseValue(payment.staffId.lastUpdate);
					payment.staffId.rental = payment.staffId.rental.map(rental => {
						rental.lastUpdate = GraphQLDateTime.parseValue(rental.lastUpdate);
						return rental;
					})
					payment.staffId.addressId.lastUpdate = GraphQLDateTime.parseValue(payment.staffId.addressId.lastUpdate);
					payment.staffId.addressId.cityId.lastUpdate = GraphQLDateTime.parseValue(payment.staffId.addressId.cityId.lastUpdate);
					return payment;
				})
				customer.rental = customer.rental.map(rental => {
					rental.lastUpdate = GraphQLDateTime.parseValue(rental.lastUpdate);
					rental.payment = rental.payment?.map(payment => {
						payment.lastUpdate = GraphQLDateTime.parseValue(payment.lastUpdate);
						payment.staffId.picture = GraphQLBlob.parseValue(payment.staffId.picture);
						payment.staffId.lastUpdate = GraphQLDateTime.parseValue(payment.staffId.lastUpdate);
						payment.staffId.addressId.lastUpdate = GraphQLDateTime.parseValue(payment.staffId.addressId.lastUpdate);
						payment.staffId.addressId.cityId.lastUpdate = GraphQLDateTime.parseValue(payment.staffId.addressId.cityId.lastUpdate);
						return payment;
					})
					rental.staffId.picture = GraphQLBlob.parseValue(rental.staffId.picture);
					rental.staffId.lastUpdate = GraphQLDateTime.parseValue(rental.staffId.lastUpdate);
					rental.staffId.payment = rental.staffId.payment.map(payment => {
						payment.lastUpdate = GraphQLDateTime.parseValue(payment.lastUpdate);
						return payment;
					})
					rental.staffId.addressId.lastUpdate = GraphQLDateTime.parseValue(rental.staffId.addressId.lastUpdate);
					rental.staffId.addressId.cityId.lastUpdate = GraphQLDateTime.parseValue(rental.staffId.addressId.cityId.lastUpdate);
					return rental;
				})
				return customer;
			})
			inventory.storeId.staff = inventory.storeId.staff.map(staff => {
				staff.picture = GraphQLBlob.parseValue(staff.picture);
				staff.lastUpdate = GraphQLDateTime.parseValue(staff.lastUpdate);
				staff.payment = staff.payment.map(payment => {
					payment.lastUpdate = GraphQLDateTime.parseValue(payment.lastUpdate);
					payment.customerId.lastUpdate = GraphQLDateTime.parseValue(payment.customerId.lastUpdate);
					payment.customerId.addressId.lastUpdate = GraphQLDateTime.parseValue(payment.customerId.addressId.lastUpdate);
					payment.customerId.addressId.cityId.lastUpdate = GraphQLDateTime.parseValue(payment.customerId.addressId.cityId.lastUpdate);
					payment.customerId.rental = payment.customerId.rental.map(rental => {
						rental.lastUpdate = GraphQLDateTime.parseValue(rental.lastUpdate);
						return rental;
					})
					if (payment.rentalId != null) {
						payment.rentalId.lastUpdate = GraphQLDateTime.parseValue(payment.rentalId.lastUpdate);
						payment.rentalId.customerId.lastUpdate = GraphQLDateTime.parseValue(payment.rentalId.customerId.lastUpdate);
						payment.rentalId.customerId.addressId.lastUpdate = GraphQLDateTime.parseValue(payment.rentalId.customerId.addressId.lastUpdate);
						payment.rentalId.customerId.addressId.cityId.lastUpdate = GraphQLDateTime.parseValue(payment.rentalId.customerId.addressId.cityId.lastUpdate);
					}
					return payment;
				})
				staff.rental = staff.rental.map(rental => {
					rental.lastUpdate = GraphQLDateTime.parseValue(rental.lastUpdate);
					rental.payment = rental.payment?.map(payment => {
						payment.lastUpdate = GraphQLDateTime.parseValue(payment.lastUpdate);
						payment.customerId.lastUpdate = GraphQLDateTime.parseValue(payment.customerId.lastUpdate);
						payment.customerId.addressId.lastUpdate = GraphQLDateTime.parseValue(payment.customerId.addressId.lastUpdate);
						payment.customerId.addressId.cityId.lastUpdate = GraphQLDateTime.parseValue(payment.customerId.addressId.cityId.lastUpdate);
						return payment;
					})
					rental.customerId.lastUpdate = GraphQLDateTime.parseValue(rental.customerId.lastUpdate);
					rental.customerId.addressId.lastUpdate = GraphQLDateTime.parseValue(rental.customerId.addressId.lastUpdate);
					rental.customerId.addressId.cityId.lastUpdate = GraphQLDateTime.parseValue(rental.customerId.addressId.cityId.lastUpdate);
					rental.customerId.payment = rental.customerId.payment.map(payment => {
						payment.lastUpdate = GraphQLDateTime.parseValue(payment.lastUpdate);
						return payment;
					})
					return rental;
				})
				staff.addressId.lastUpdate = GraphQLDateTime.parseValue(staff.addressId.lastUpdate);
				staff.addressId.cityId.lastUpdate = GraphQLDateTime.parseValue(staff.addressId.cityId.lastUpdate);
				staff.addressId.customer = staff.addressId.customer.map(customer => {
					customer.lastUpdate = GraphQLDateTime.parseValue(customer.lastUpdate);
					customer.payment = customer.payment.map(payment => {
						payment.lastUpdate = GraphQLDateTime.parseValue(payment.lastUpdate);
						if (payment.rentalId != null) {
							payment.rentalId.lastUpdate = GraphQLDateTime.parseValue(payment.rentalId.lastUpdate);
						}
						return payment;
					})
					customer.rental = customer.rental.map(rental => {
						rental.lastUpdate = GraphQLDateTime.parseValue(rental.lastUpdate);
						rental.payment = rental.payment?.map(payment => {
							payment.lastUpdate = GraphQLDateTime.parseValue(payment.lastUpdate);
							return payment;
						})
						return rental;
					})
					return customer;
				})
				return staff;
			})
			inventory.storeId.addressId.lastUpdate = GraphQLDateTime.parseValue(inventory.storeId.addressId.lastUpdate);
			inventory.storeId.addressId.cityId.lastUpdate = GraphQLDateTime.parseValue(inventory.storeId.addressId.cityId.lastUpdate);
			inventory.storeId.addressId.customer = inventory.storeId.addressId.customer.map(customer => {
				customer.lastUpdate = GraphQLDateTime.parseValue(customer.lastUpdate);
				customer.payment = customer.payment.map(payment => {
					payment.lastUpdate = GraphQLDateTime.parseValue(payment.lastUpdate);
					if (payment.rentalId != null) {
						payment.rentalId.lastUpdate = GraphQLDateTime.parseValue(payment.rentalId.lastUpdate);
						payment.rentalId.staffId.picture = GraphQLBlob.parseValue(payment.rentalId.staffId.picture);
						payment.rentalId.staffId.lastUpdate = GraphQLDateTime.parseValue(payment.rentalId.staffId.lastUpdate);
					}
					payment.staffId.picture = GraphQLBlob.parseValue(payment.staffId.picture);
					payment.staffId.lastUpdate = GraphQLDateTime.parseValue(payment.staffId.lastUpdate);
					payment.staffId.rental = payment.staffId.rental.map(rental => {
						rental.lastUpdate = GraphQLDateTime.parseValue(rental.lastUpdate);
						return rental;
					})
					return payment;
				})
				customer.rental = customer.rental.map(rental => {
					rental.lastUpdate = GraphQLDateTime.parseValue(rental.lastUpdate);
					rental.payment = rental.payment?.map(payment => {
						payment.lastUpdate = GraphQLDateTime.parseValue(payment.lastUpdate);
						payment.staffId.picture = GraphQLBlob.parseValue(payment.staffId.picture);
						payment.staffId.lastUpdate = GraphQLDateTime.parseValue(payment.staffId.lastUpdate);
						return payment;
					})
					rental.staffId.picture = GraphQLBlob.parseValue(rental.staffId.picture);
					rental.staffId.lastUpdate = GraphQLDateTime.parseValue(rental.staffId.lastUpdate);
					rental.staffId.payment = rental.staffId.payment.map(payment => {
						payment.lastUpdate = GraphQLDateTime.parseValue(payment.lastUpdate);
						return payment;
					})
					return rental;
				})
				return customer;
			})
			inventory.storeId.addressId.staff = inventory.storeId.addressId.staff.map(staff => {
				staff.picture = GraphQLBlob.parseValue(staff.picture);
				staff.lastUpdate = GraphQLDateTime.parseValue(staff.lastUpdate);
				staff.payment = staff.payment.map(payment => {
					payment.lastUpdate = GraphQLDateTime.parseValue(payment.lastUpdate);
					payment.customerId.lastUpdate = GraphQLDateTime.parseValue(payment.customerId.lastUpdate);
					payment.customerId.rental = payment.customerId.rental.map(rental => {
						rental.lastUpdate = GraphQLDateTime.parseValue(rental.lastUpdate);
						return rental;
					})
					if (payment.rentalId != null) {
						payment.rentalId.lastUpdate = GraphQLDateTime.parseValue(payment.rentalId.lastUpdate);
						payment.rentalId.customerId.lastUpdate = GraphQLDateTime.parseValue(payment.rentalId.customerId.lastUpdate);
					}
					return payment;
				})
				staff.rental = staff.rental.map(rental => {
					rental.lastUpdate = GraphQLDateTime.parseValue(rental.lastUpdate);
					rental.payment = rental.payment?.map(payment => {
						payment.lastUpdate = GraphQLDateTime.parseValue(payment.lastUpdate);
						payment.customerId.lastUpdate = GraphQLDateTime.parseValue(payment.customerId.lastUpdate);
						return payment;
					})
					rental.customerId.lastUpdate = GraphQLDateTime.parseValue(rental.customerId.lastUpdate);
					rental.customerId.payment = rental.customerId.payment.map(payment => {
						payment.lastUpdate = GraphQLDateTime.parseValue(payment.lastUpdate);
						return payment;
					})
					return rental;
				})
				return staff;
			})
			if (inventory.storeId.managerStaffId != null) {
				inventory.storeId.managerStaffId.picture = GraphQLBlob.parseValue(inventory.storeId.managerStaffId.picture);
				inventory.storeId.managerStaffId.lastUpdate = GraphQLDateTime.parseValue(inventory.storeId.managerStaffId.lastUpdate);
				inventory.storeId.managerStaffId.payment = inventory.storeId.managerStaffId.payment.map(payment => {
					payment.lastUpdate = GraphQLDateTime.parseValue(payment.lastUpdate);
					payment.customerId.lastUpdate = GraphQLDateTime.parseValue(payment.customerId.lastUpdate);
					payment.customerId.addressId.lastUpdate = GraphQLDateTime.parseValue(payment.customerId.addressId.lastUpdate);
					payment.customerId.addressId.cityId.lastUpdate = GraphQLDateTime.parseValue(payment.customerId.addressId.cityId.lastUpdate);
					payment.customerId.rental = payment.customerId.rental.map(rental => {
						rental.lastUpdate = GraphQLDateTime.parseValue(rental.lastUpdate);
						return rental;
					})
					if (payment.rentalId != null) {
						payment.rentalId.lastUpdate = GraphQLDateTime.parseValue(payment.rentalId.lastUpdate);
						payment.rentalId.customerId.lastUpdate = GraphQLDateTime.parseValue(payment.rentalId.customerId.lastUpdate);
						payment.rentalId.customerId.addressId.lastUpdate = GraphQLDateTime.parseValue(payment.rentalId.customerId.addressId.lastUpdate);
						payment.rentalId.customerId.addressId.cityId.lastUpdate = GraphQLDateTime.parseValue(payment.rentalId.customerId.addressId.cityId.lastUpdate);
					}
					return payment;
				})
				inventory.storeId.managerStaffId.rental = inventory.storeId.managerStaffId.rental.map(rental => {
					rental.lastUpdate = GraphQLDateTime.parseValue(rental.lastUpdate);
					rental.payment = rental.payment?.map(payment => {
						payment.lastUpdate = GraphQLDateTime.parseValue(payment.lastUpdate);
						payment.customerId.lastUpdate = GraphQLDateTime.parseValue(payment.customerId.lastUpdate);
						payment.customerId.addressId.lastUpdate = GraphQLDateTime.parseValue(payment.customerId.addressId.lastUpdate);
						payment.customerId.addressId.cityId.lastUpdate = GraphQLDateTime.parseValue(payment.customerId.addressId.cityId.lastUpdate);
						return payment;
					})
					rental.customerId.lastUpdate = GraphQLDateTime.parseValue(rental.customerId.lastUpdate);
					rental.customerId.addressId.lastUpdate = GraphQLDateTime.parseValue(rental.customerId.addressId.lastUpdate);
					rental.customerId.addressId.cityId.lastUpdate = GraphQLDateTime.parseValue(rental.customerId.addressId.cityId.lastUpdate);
					rental.customerId.payment = rental.customerId.payment.map(payment => {
						payment.lastUpdate = GraphQLDateTime.parseValue(payment.lastUpdate);
						return payment;
					})
					return rental;
				})
				inventory.storeId.managerStaffId.addressId.lastUpdate = GraphQLDateTime.parseValue(inventory.storeId.managerStaffId.addressId.lastUpdate);
				inventory.storeId.managerStaffId.addressId.cityId.lastUpdate = GraphQLDateTime.parseValue(inventory.storeId.managerStaffId.addressId.cityId.lastUpdate);
				inventory.storeId.managerStaffId.addressId.customer = inventory.storeId.managerStaffId.addressId.customer.map(customer => {
					customer.lastUpdate = GraphQLDateTime.parseValue(customer.lastUpdate);
					customer.payment = customer.payment.map(payment => {
						payment.lastUpdate = GraphQLDateTime.parseValue(payment.lastUpdate);
						if (payment.rentalId != null) {
							payment.rentalId.lastUpdate = GraphQLDateTime.parseValue(payment.rentalId.lastUpdate);
						}
						return payment;
					})
					customer.rental = customer.rental.map(rental => {
						rental.lastUpdate = GraphQLDateTime.parseValue(rental.lastUpdate);
						rental.payment = rental.payment?.map(payment => {
							payment.lastUpdate = GraphQLDateTime.parseValue(payment.lastUpdate);
							return payment;
						})
						return rental;
					})
					return customer;
				})
			}
			inventory.rental = inventory.rental.map(rental => {
				rental.lastUpdate = GraphQLDateTime.parseValue(rental.lastUpdate);
				rental.payment = rental.payment?.map(payment => {
					payment.lastUpdate = GraphQLDateTime.parseValue(payment.lastUpdate);
					payment.customerId.lastUpdate = GraphQLDateTime.parseValue(payment.customerId.lastUpdate);
					payment.customerId.addressId.lastUpdate = GraphQLDateTime.parseValue(payment.customerId.addressId.lastUpdate);
					payment.customerId.addressId.cityId.lastUpdate = GraphQLDateTime.parseValue(payment.customerId.addressId.cityId.lastUpdate);
					payment.customerId.addressId.staff = payment.customerId.addressId.staff.map(staff => {
						staff.picture = GraphQLBlob.parseValue(staff.picture);
						staff.lastUpdate = GraphQLDateTime.parseValue(staff.lastUpdate);
						staff.storeId.lastUpdate = GraphQLDateTime.parseValue(staff.storeId.lastUpdate);
						if (staff.managerStore != null) {
							staff.managerStore.lastUpdate = GraphQLDateTime.parseValue(staff.managerStore.lastUpdate);
						}
						return staff;
					})
					payment.customerId.addressId.store = payment.customerId.addressId.store.map(store => {
						store.lastUpdate = GraphQLDateTime.parseValue(store.lastUpdate);
						store.staff = store.staff.map(staff => {
							staff.picture = GraphQLBlob.parseValue(staff.picture);
							staff.lastUpdate = GraphQLDateTime.parseValue(staff.lastUpdate);
							return staff;
						})
						if (store.managerStaffId != null) {
							store.managerStaffId.picture = GraphQLBlob.parseValue(store.managerStaffId.picture);
							store.managerStaffId.lastUpdate = GraphQLDateTime.parseValue(store.managerStaffId.lastUpdate);
						}
						return store;
					})
					payment.customerId.storeId.lastUpdate = GraphQLDateTime.parseValue(payment.customerId.storeId.lastUpdate);
					payment.customerId.storeId.staff = payment.customerId.storeId.staff.map(staff => {
						staff.picture = GraphQLBlob.parseValue(staff.picture);
						staff.lastUpdate = GraphQLDateTime.parseValue(staff.lastUpdate);
						staff.addressId.lastUpdate = GraphQLDateTime.parseValue(staff.addressId.lastUpdate);
						staff.addressId.cityId.lastUpdate = GraphQLDateTime.parseValue(staff.addressId.cityId.lastUpdate);
						return staff;
					})
					payment.customerId.storeId.addressId.lastUpdate = GraphQLDateTime.parseValue(payment.customerId.storeId.addressId.lastUpdate);
					payment.customerId.storeId.addressId.cityId.lastUpdate = GraphQLDateTime.parseValue(payment.customerId.storeId.addressId.cityId.lastUpdate);
					payment.customerId.storeId.addressId.staff = payment.customerId.storeId.addressId.staff.map(staff => {
						staff.picture = GraphQLBlob.parseValue(staff.picture);
						staff.lastUpdate = GraphQLDateTime.parseValue(staff.lastUpdate);
						return staff;
					})
					if (payment.customerId.storeId.managerStaffId != null) {
						payment.customerId.storeId.managerStaffId.picture = GraphQLBlob.parseValue(payment.customerId.storeId.managerStaffId.picture);
						payment.customerId.storeId.managerStaffId.lastUpdate = GraphQLDateTime.parseValue(payment.customerId.storeId.managerStaffId.lastUpdate);
						payment.customerId.storeId.managerStaffId.addressId.lastUpdate = GraphQLDateTime.parseValue(payment.customerId.storeId.managerStaffId.addressId.lastUpdate);
						payment.customerId.storeId.managerStaffId.addressId.cityId.lastUpdate = GraphQLDateTime.parseValue(payment.customerId.storeId.managerStaffId.addressId.cityId.lastUpdate);
					}
					payment.staffId.picture = GraphQLBlob.parseValue(payment.staffId.picture);
					payment.staffId.lastUpdate = GraphQLDateTime.parseValue(payment.staffId.lastUpdate);
					payment.staffId.addressId.lastUpdate = GraphQLDateTime.parseValue(payment.staffId.addressId.lastUpdate);
					payment.staffId.addressId.cityId.lastUpdate = GraphQLDateTime.parseValue(payment.staffId.addressId.cityId.lastUpdate);
					payment.staffId.addressId.customer = payment.staffId.addressId.customer.map(customer => {
						customer.lastUpdate = GraphQLDateTime.parseValue(customer.lastUpdate);
						customer.storeId.lastUpdate = GraphQLDateTime.parseValue(customer.storeId.lastUpdate);
						return customer;
					})
					payment.staffId.addressId.store = payment.staffId.addressId.store.map(store => {
						store.lastUpdate = GraphQLDateTime.parseValue(store.lastUpdate);
						store.customer = store.customer.map(customer => {
							customer.lastUpdate = GraphQLDateTime.parseValue(customer.lastUpdate);
							return customer;
						})
						return store;
					})
					payment.staffId.storeId.lastUpdate = GraphQLDateTime.parseValue(payment.staffId.storeId.lastUpdate);
					payment.staffId.storeId.customer = payment.staffId.storeId.customer.map(customer => {
						customer.lastUpdate = GraphQLDateTime.parseValue(customer.lastUpdate);
						customer.addressId.lastUpdate = GraphQLDateTime.parseValue(customer.addressId.lastUpdate);
						customer.addressId.cityId.lastUpdate = GraphQLDateTime.parseValue(customer.addressId.cityId.lastUpdate);
						return customer;
					})
					payment.staffId.storeId.addressId.lastUpdate = GraphQLDateTime.parseValue(payment.staffId.storeId.addressId.lastUpdate);
					payment.staffId.storeId.addressId.cityId.lastUpdate = GraphQLDateTime.parseValue(payment.staffId.storeId.addressId.cityId.lastUpdate);
					payment.staffId.storeId.addressId.customer = payment.staffId.storeId.addressId.customer.map(customer => {
						customer.lastUpdate = GraphQLDateTime.parseValue(customer.lastUpdate);
						return customer;
					})
					if (payment.staffId.managerStore != null) {
						payment.staffId.managerStore.lastUpdate = GraphQLDateTime.parseValue(payment.staffId.managerStore.lastUpdate);
						payment.staffId.managerStore.customer = payment.staffId.managerStore.customer.map(customer => {
							customer.lastUpdate = GraphQLDateTime.parseValue(customer.lastUpdate);
							customer.addressId.lastUpdate = GraphQLDateTime.parseValue(customer.addressId.lastUpdate);
							customer.addressId.cityId.lastUpdate = GraphQLDateTime.parseValue(customer.addressId.cityId.lastUpdate);
							return customer;
						})
						payment.staffId.managerStore.addressId.lastUpdate = GraphQLDateTime.parseValue(payment.staffId.managerStore.addressId.lastUpdate);
						payment.staffId.managerStore.addressId.cityId.lastUpdate = GraphQLDateTime.parseValue(payment.staffId.managerStore.addressId.cityId.lastUpdate);
						payment.staffId.managerStore.addressId.customer = payment.staffId.managerStore.addressId.customer.map(customer => {
							customer.lastUpdate = GraphQLDateTime.parseValue(customer.lastUpdate);
							return customer;
						})
					}
					return payment;
				})
				rental.customerId.lastUpdate = GraphQLDateTime.parseValue(rental.customerId.lastUpdate);
				rental.customerId.addressId.lastUpdate = GraphQLDateTime.parseValue(rental.customerId.addressId.lastUpdate);
				rental.customerId.addressId.cityId.lastUpdate = GraphQLDateTime.parseValue(rental.customerId.addressId.cityId.lastUpdate);
				rental.customerId.addressId.staff = rental.customerId.addressId.staff.map(staff => {
					staff.picture = GraphQLBlob.parseValue(staff.picture);
					staff.lastUpdate = GraphQLDateTime.parseValue(staff.lastUpdate);
					staff.payment = staff.payment.map(payment => {
						payment.lastUpdate = GraphQLDateTime.parseValue(payment.lastUpdate);
						return payment;
					})
					staff.storeId.lastUpdate = GraphQLDateTime.parseValue(staff.storeId.lastUpdate);
					if (staff.managerStore != null) {
						staff.managerStore.lastUpdate = GraphQLDateTime.parseValue(staff.managerStore.lastUpdate);
					}
					return staff;
				})
				rental.customerId.addressId.store = rental.customerId.addressId.store.map(store => {
					store.lastUpdate = GraphQLDateTime.parseValue(store.lastUpdate);
					store.staff = store.staff.map(staff => {
						staff.picture = GraphQLBlob.parseValue(staff.picture);
						staff.lastUpdate = GraphQLDateTime.parseValue(staff.lastUpdate);
						staff.payment = staff.payment.map(payment => {
							payment.lastUpdate = GraphQLDateTime.parseValue(payment.lastUpdate);
							return payment;
						})
						return staff;
					})
					if (store.managerStaffId != null) {
						store.managerStaffId.picture = GraphQLBlob.parseValue(store.managerStaffId.picture);
						store.managerStaffId.lastUpdate = GraphQLDateTime.parseValue(store.managerStaffId.lastUpdate);
						store.managerStaffId.payment = store.managerStaffId.payment.map(payment => {
							payment.lastUpdate = GraphQLDateTime.parseValue(payment.lastUpdate);
							return payment;
						})
					}
					return store;
				})
				rental.customerId.storeId.lastUpdate = GraphQLDateTime.parseValue(rental.customerId.storeId.lastUpdate);
				rental.customerId.storeId.staff = rental.customerId.storeId.staff.map(staff => {
					staff.picture = GraphQLBlob.parseValue(staff.picture);
					staff.lastUpdate = GraphQLDateTime.parseValue(staff.lastUpdate);
					staff.payment = staff.payment.map(payment => {
						payment.lastUpdate = GraphQLDateTime.parseValue(payment.lastUpdate);
						return payment;
					})
					staff.addressId.lastUpdate = GraphQLDateTime.parseValue(staff.addressId.lastUpdate);
					staff.addressId.cityId.lastUpdate = GraphQLDateTime.parseValue(staff.addressId.cityId.lastUpdate);
					return staff;
				})
				rental.customerId.storeId.addressId.lastUpdate = GraphQLDateTime.parseValue(rental.customerId.storeId.addressId.lastUpdate);
				rental.customerId.storeId.addressId.cityId.lastUpdate = GraphQLDateTime.parseValue(rental.customerId.storeId.addressId.cityId.lastUpdate);
				rental.customerId.storeId.addressId.staff = rental.customerId.storeId.addressId.staff.map(staff => {
					staff.picture = GraphQLBlob.parseValue(staff.picture);
					staff.lastUpdate = GraphQLDateTime.parseValue(staff.lastUpdate);
					staff.payment = staff.payment.map(payment => {
						payment.lastUpdate = GraphQLDateTime.parseValue(payment.lastUpdate);
						return payment;
					})
					return staff;
				})
				if (rental.customerId.storeId.managerStaffId != null) {
					rental.customerId.storeId.managerStaffId.picture = GraphQLBlob.parseValue(rental.customerId.storeId.managerStaffId.picture);
					rental.customerId.storeId.managerStaffId.lastUpdate = GraphQLDateTime.parseValue(rental.customerId.storeId.managerStaffId.lastUpdate);
					rental.customerId.storeId.managerStaffId.payment = rental.customerId.storeId.managerStaffId.payment.map(payment => {
						payment.lastUpdate = GraphQLDateTime.parseValue(payment.lastUpdate);
						return payment;
					})
					rental.customerId.storeId.managerStaffId.addressId.lastUpdate = GraphQLDateTime.parseValue(rental.customerId.storeId.managerStaffId.addressId.lastUpdate);
					rental.customerId.storeId.managerStaffId.addressId.cityId.lastUpdate = GraphQLDateTime.parseValue(rental.customerId.storeId.managerStaffId.addressId.cityId.lastUpdate);
				}
				rental.customerId.payment = rental.customerId.payment.map(payment => {
					payment.lastUpdate = GraphQLDateTime.parseValue(payment.lastUpdate);
					payment.staffId.picture = GraphQLBlob.parseValue(payment.staffId.picture);
					payment.staffId.lastUpdate = GraphQLDateTime.parseValue(payment.staffId.lastUpdate);
					payment.staffId.addressId.lastUpdate = GraphQLDateTime.parseValue(payment.staffId.addressId.lastUpdate);
					payment.staffId.addressId.cityId.lastUpdate = GraphQLDateTime.parseValue(payment.staffId.addressId.cityId.lastUpdate);
					payment.staffId.addressId.store = payment.staffId.addressId.store.map(store => {
						store.lastUpdate = GraphQLDateTime.parseValue(store.lastUpdate);
						return store;
					})
					payment.staffId.storeId.lastUpdate = GraphQLDateTime.parseValue(payment.staffId.storeId.lastUpdate);
					payment.staffId.storeId.addressId.lastUpdate = GraphQLDateTime.parseValue(payment.staffId.storeId.addressId.lastUpdate);
					payment.staffId.storeId.addressId.cityId.lastUpdate = GraphQLDateTime.parseValue(payment.staffId.storeId.addressId.cityId.lastUpdate);
					if (payment.staffId.managerStore != null) {
						payment.staffId.managerStore.lastUpdate = GraphQLDateTime.parseValue(payment.staffId.managerStore.lastUpdate);
						payment.staffId.managerStore.addressId.lastUpdate = GraphQLDateTime.parseValue(payment.staffId.managerStore.addressId.lastUpdate);
						payment.staffId.managerStore.addressId.cityId.lastUpdate = GraphQLDateTime.parseValue(payment.staffId.managerStore.addressId.cityId.lastUpdate);
					}
					return payment;
				})
				rental.staffId.picture = GraphQLBlob.parseValue(rental.staffId.picture);
				rental.staffId.lastUpdate = GraphQLDateTime.parseValue(rental.staffId.lastUpdate);
				rental.staffId.payment = rental.staffId.payment.map(payment => {
					payment.lastUpdate = GraphQLDateTime.parseValue(payment.lastUpdate);
					payment.customerId.lastUpdate = GraphQLDateTime.parseValue(payment.customerId.lastUpdate);
					payment.customerId.addressId.lastUpdate = GraphQLDateTime.parseValue(payment.customerId.addressId.lastUpdate);
					payment.customerId.addressId.cityId.lastUpdate = GraphQLDateTime.parseValue(payment.customerId.addressId.cityId.lastUpdate);
					payment.customerId.addressId.store = payment.customerId.addressId.store.map(store => {
						store.lastUpdate = GraphQLDateTime.parseValue(store.lastUpdate);
						return store;
					})
					payment.customerId.storeId.lastUpdate = GraphQLDateTime.parseValue(payment.customerId.storeId.lastUpdate);
					payment.customerId.storeId.addressId.lastUpdate = GraphQLDateTime.parseValue(payment.customerId.storeId.addressId.lastUpdate);
					payment.customerId.storeId.addressId.cityId.lastUpdate = GraphQLDateTime.parseValue(payment.customerId.storeId.addressId.cityId.lastUpdate);
					return payment;
				})
				rental.staffId.addressId.lastUpdate = GraphQLDateTime.parseValue(rental.staffId.addressId.lastUpdate);
				rental.staffId.addressId.cityId.lastUpdate = GraphQLDateTime.parseValue(rental.staffId.addressId.cityId.lastUpdate);
				rental.staffId.addressId.customer = rental.staffId.addressId.customer.map(customer => {
					customer.lastUpdate = GraphQLDateTime.parseValue(customer.lastUpdate);
					customer.storeId.lastUpdate = GraphQLDateTime.parseValue(customer.storeId.lastUpdate);
					customer.payment = customer.payment.map(payment => {
						payment.lastUpdate = GraphQLDateTime.parseValue(payment.lastUpdate);
						return payment;
					})
					return customer;
				})
				rental.staffId.addressId.store = rental.staffId.addressId.store.map(store => {
					store.lastUpdate = GraphQLDateTime.parseValue(store.lastUpdate);
					store.customer = store.customer.map(customer => {
						customer.lastUpdate = GraphQLDateTime.parseValue(customer.lastUpdate);
						customer.payment = customer.payment.map(payment => {
							payment.lastUpdate = GraphQLDateTime.parseValue(payment.lastUpdate);
							return payment;
						})
						return customer;
					})
					return store;
				})
				rental.staffId.storeId.lastUpdate = GraphQLDateTime.parseValue(rental.staffId.storeId.lastUpdate);
				rental.staffId.storeId.customer = rental.staffId.storeId.customer.map(customer => {
					customer.lastUpdate = GraphQLDateTime.parseValue(customer.lastUpdate);
					customer.addressId.lastUpdate = GraphQLDateTime.parseValue(customer.addressId.lastUpdate);
					customer.addressId.cityId.lastUpdate = GraphQLDateTime.parseValue(customer.addressId.cityId.lastUpdate);
					customer.payment = customer.payment.map(payment => {
						payment.lastUpdate = GraphQLDateTime.parseValue(payment.lastUpdate);
						return payment;
					})
					return customer;
				})
				rental.staffId.storeId.addressId.lastUpdate = GraphQLDateTime.parseValue(rental.staffId.storeId.addressId.lastUpdate);
				rental.staffId.storeId.addressId.cityId.lastUpdate = GraphQLDateTime.parseValue(rental.staffId.storeId.addressId.cityId.lastUpdate);
				rental.staffId.storeId.addressId.customer = rental.staffId.storeId.addressId.customer.map(customer => {
					customer.lastUpdate = GraphQLDateTime.parseValue(customer.lastUpdate);
					customer.payment = customer.payment.map(payment => {
						payment.lastUpdate = GraphQLDateTime.parseValue(payment.lastUpdate);
						return payment;
					})
					return customer;
				})
				if (rental.staffId.managerStore != null) {
					rental.staffId.managerStore.lastUpdate = GraphQLDateTime.parseValue(rental.staffId.managerStore.lastUpdate);
					rental.staffId.managerStore.customer = rental.staffId.managerStore.customer.map(customer => {
						customer.lastUpdate = GraphQLDateTime.parseValue(customer.lastUpdate);
						customer.addressId.lastUpdate = GraphQLDateTime.parseValue(customer.addressId.lastUpdate);
						customer.addressId.cityId.lastUpdate = GraphQLDateTime.parseValue(customer.addressId.cityId.lastUpdate);
						customer.payment = customer.payment.map(payment => {
							payment.lastUpdate = GraphQLDateTime.parseValue(payment.lastUpdate);
							return payment;
						})
						return customer;
					})
					rental.staffId.managerStore.addressId.lastUpdate = GraphQLDateTime.parseValue(rental.staffId.managerStore.addressId.lastUpdate);
					rental.staffId.managerStore.addressId.cityId.lastUpdate = GraphQLDateTime.parseValue(rental.staffId.managerStore.addressId.cityId.lastUpdate);
					rental.staffId.managerStore.addressId.customer = rental.staffId.managerStore.addressId.customer.map(customer => {
						customer.lastUpdate = GraphQLDateTime.parseValue(customer.lastUpdate);
						customer.payment = customer.payment.map(payment => {
							payment.lastUpdate = GraphQLDateTime.parseValue(payment.lastUpdate);
							return payment;
						})
						return customer;
					})
				}
				return rental;
			})
			return inventory;
		})
		return filmActor;
	})

	return actor;
}

export function decodeAddress(args: Address): Address {
	const address: any = cloneDeep(args);

	address.lastUpdate = GraphQLDateTime.parseValue(address.lastUpdate);
	address.cityId.lastUpdate = GraphQLDateTime.parseValue(address.cityId.lastUpdate);
	address.customer = address.customer.map(customer => {
		customer.lastUpdate = GraphQLDateTime.parseValue(customer.lastUpdate);
		customer.storeId.lastUpdate = GraphQLDateTime.parseValue(customer.storeId.lastUpdate);
		customer.storeId.inventory = customer.storeId.inventory.map(inventory => {
			inventory.lastUpdate = GraphQLDateTime.parseValue(inventory.lastUpdate);
			inventory.filmId.description = GraphQLBlob.parseValue(inventory.filmId.description);
			inventory.filmId.lastUpdate = GraphQLDateTime.parseValue(inventory.filmId.lastUpdate);
			inventory.filmId.languageId.lastUpdate = GraphQLDateTime.parseValue(inventory.filmId.languageId.lastUpdate);
			if (inventory.filmId.originalLanguageId != null) {
				inventory.filmId.originalLanguageId.lastUpdate = GraphQLDateTime.parseValue(inventory.filmId.originalLanguageId.lastUpdate);
			}
			inventory.filmId.filmActor = inventory.filmId.filmActor.map(filmActor => {
				filmActor.lastUpdate = GraphQLDateTime.parseValue(filmActor.lastUpdate);
				filmActor.actorId.lastUpdate = GraphQLDateTime.parseValue(filmActor.actorId.lastUpdate);
				return filmActor;
			})
			inventory.filmId.filmCategory = inventory.filmId.filmCategory.map(filmCategory => {
				filmCategory.lastUpdate = GraphQLDateTime.parseValue(filmCategory.lastUpdate);
				filmCategory.categoryId.lastUpdate = GraphQLDateTime.parseValue(filmCategory.categoryId.lastUpdate);
				return filmCategory;
			})
			inventory.rental = inventory.rental.map(rental => {
				rental.lastUpdate = GraphQLDateTime.parseValue(rental.lastUpdate);
				rental.payment = rental.payment?.map(payment => {
					payment.lastUpdate = GraphQLDateTime.parseValue(payment.lastUpdate);
					payment.staffId.picture = GraphQLBlob.parseValue(payment.staffId.picture);
					payment.staffId.lastUpdate = GraphQLDateTime.parseValue(payment.staffId.lastUpdate);
					return payment;
				})
				rental.staffId.picture = GraphQLBlob.parseValue(rental.staffId.picture);
				rental.staffId.lastUpdate = GraphQLDateTime.parseValue(rental.staffId.lastUpdate);
				rental.staffId.payment = rental.staffId.payment.map(payment => {
					payment.lastUpdate = GraphQLDateTime.parseValue(payment.lastUpdate);
					return payment;
				})
				return rental;
			})
			return inventory;
		})
		customer.storeId.staff = customer.storeId.staff.map(staff => {
			staff.picture = GraphQLBlob.parseValue(staff.picture);
			staff.lastUpdate = GraphQLDateTime.parseValue(staff.lastUpdate);
			staff.payment = staff.payment.map(payment => {
				payment.lastUpdate = GraphQLDateTime.parseValue(payment.lastUpdate);
				if (payment.rentalId != null) {
					payment.rentalId.lastUpdate = GraphQLDateTime.parseValue(payment.rentalId.lastUpdate);
					payment.rentalId.inventoryId.lastUpdate = GraphQLDateTime.parseValue(payment.rentalId.inventoryId.lastUpdate);
					payment.rentalId.inventoryId.filmId.description = GraphQLBlob.parseValue(payment.rentalId.inventoryId.filmId.description);
					payment.rentalId.inventoryId.filmId.lastUpdate = GraphQLDateTime.parseValue(payment.rentalId.inventoryId.filmId.lastUpdate);
					payment.rentalId.inventoryId.filmId.languageId.lastUpdate = GraphQLDateTime.parseValue(payment.rentalId.inventoryId.filmId.languageId.lastUpdate);
					if (payment.rentalId.inventoryId.filmId.originalLanguageId != null) {
						payment.rentalId.inventoryId.filmId.originalLanguageId.lastUpdate = GraphQLDateTime.parseValue(payment.rentalId.inventoryId.filmId.originalLanguageId.lastUpdate);
					}
					payment.rentalId.inventoryId.filmId.filmActor = payment.rentalId.inventoryId.filmId.filmActor.map(filmActor => {
						filmActor.lastUpdate = GraphQLDateTime.parseValue(filmActor.lastUpdate);
						filmActor.actorId.lastUpdate = GraphQLDateTime.parseValue(filmActor.actorId.lastUpdate);
						return filmActor;
					})
					payment.rentalId.inventoryId.filmId.filmCategory = payment.rentalId.inventoryId.filmId.filmCategory.map(filmCategory => {
						filmCategory.lastUpdate = GraphQLDateTime.parseValue(filmCategory.lastUpdate);
						filmCategory.categoryId.lastUpdate = GraphQLDateTime.parseValue(filmCategory.categoryId.lastUpdate);
						return filmCategory;
					})
				}
				return payment;
			})
			staff.rental = staff.rental.map(rental => {
				rental.lastUpdate = GraphQLDateTime.parseValue(rental.lastUpdate);
				rental.payment = rental.payment?.map(payment => {
					payment.lastUpdate = GraphQLDateTime.parseValue(payment.lastUpdate);
					return payment;
				})
				rental.inventoryId.lastUpdate = GraphQLDateTime.parseValue(rental.inventoryId.lastUpdate);
				rental.inventoryId.filmId.description = GraphQLBlob.parseValue(rental.inventoryId.filmId.description);
				rental.inventoryId.filmId.lastUpdate = GraphQLDateTime.parseValue(rental.inventoryId.filmId.lastUpdate);
				rental.inventoryId.filmId.languageId.lastUpdate = GraphQLDateTime.parseValue(rental.inventoryId.filmId.languageId.lastUpdate);
				if (rental.inventoryId.filmId.originalLanguageId != null) {
					rental.inventoryId.filmId.originalLanguageId.lastUpdate = GraphQLDateTime.parseValue(rental.inventoryId.filmId.originalLanguageId.lastUpdate);
				}
				rental.inventoryId.filmId.filmActor = rental.inventoryId.filmId.filmActor.map(filmActor => {
					filmActor.lastUpdate = GraphQLDateTime.parseValue(filmActor.lastUpdate);
					filmActor.actorId.lastUpdate = GraphQLDateTime.parseValue(filmActor.actorId.lastUpdate);
					return filmActor;
				})
				rental.inventoryId.filmId.filmCategory = rental.inventoryId.filmId.filmCategory.map(filmCategory => {
					filmCategory.lastUpdate = GraphQLDateTime.parseValue(filmCategory.lastUpdate);
					filmCategory.categoryId.lastUpdate = GraphQLDateTime.parseValue(filmCategory.categoryId.lastUpdate);
					return filmCategory;
				})
				return rental;
			})
			return staff;
		})
		if (customer.storeId.managerStaffId != null) {
			customer.storeId.managerStaffId.picture = GraphQLBlob.parseValue(customer.storeId.managerStaffId.picture);
			customer.storeId.managerStaffId.lastUpdate = GraphQLDateTime.parseValue(customer.storeId.managerStaffId.lastUpdate);
			customer.storeId.managerStaffId.payment = customer.storeId.managerStaffId.payment.map(payment => {
				payment.lastUpdate = GraphQLDateTime.parseValue(payment.lastUpdate);
				if (payment.rentalId != null) {
					payment.rentalId.lastUpdate = GraphQLDateTime.parseValue(payment.rentalId.lastUpdate);
					payment.rentalId.inventoryId.lastUpdate = GraphQLDateTime.parseValue(payment.rentalId.inventoryId.lastUpdate);
					payment.rentalId.inventoryId.filmId.description = GraphQLBlob.parseValue(payment.rentalId.inventoryId.filmId.description);
					payment.rentalId.inventoryId.filmId.lastUpdate = GraphQLDateTime.parseValue(payment.rentalId.inventoryId.filmId.lastUpdate);
					payment.rentalId.inventoryId.filmId.languageId.lastUpdate = GraphQLDateTime.parseValue(payment.rentalId.inventoryId.filmId.languageId.lastUpdate);
					if (payment.rentalId.inventoryId.filmId.originalLanguageId != null) {
						payment.rentalId.inventoryId.filmId.originalLanguageId.lastUpdate = GraphQLDateTime.parseValue(payment.rentalId.inventoryId.filmId.originalLanguageId.lastUpdate);
					}
					payment.rentalId.inventoryId.filmId.filmActor = payment.rentalId.inventoryId.filmId.filmActor.map(filmActor => {
						filmActor.lastUpdate = GraphQLDateTime.parseValue(filmActor.lastUpdate);
						filmActor.actorId.lastUpdate = GraphQLDateTime.parseValue(filmActor.actorId.lastUpdate);
						return filmActor;
					})
					payment.rentalId.inventoryId.filmId.filmCategory = payment.rentalId.inventoryId.filmId.filmCategory.map(filmCategory => {
						filmCategory.lastUpdate = GraphQLDateTime.parseValue(filmCategory.lastUpdate);
						filmCategory.categoryId.lastUpdate = GraphQLDateTime.parseValue(filmCategory.categoryId.lastUpdate);
						return filmCategory;
					})
				}
				return payment;
			})
			customer.storeId.managerStaffId.rental = customer.storeId.managerStaffId.rental.map(rental => {
				rental.lastUpdate = GraphQLDateTime.parseValue(rental.lastUpdate);
				rental.payment = rental.payment?.map(payment => {
					payment.lastUpdate = GraphQLDateTime.parseValue(payment.lastUpdate);
					return payment;
				})
				rental.inventoryId.lastUpdate = GraphQLDateTime.parseValue(rental.inventoryId.lastUpdate);
				rental.inventoryId.filmId.description = GraphQLBlob.parseValue(rental.inventoryId.filmId.description);
				rental.inventoryId.filmId.lastUpdate = GraphQLDateTime.parseValue(rental.inventoryId.filmId.lastUpdate);
				rental.inventoryId.filmId.languageId.lastUpdate = GraphQLDateTime.parseValue(rental.inventoryId.filmId.languageId.lastUpdate);
				if (rental.inventoryId.filmId.originalLanguageId != null) {
					rental.inventoryId.filmId.originalLanguageId.lastUpdate = GraphQLDateTime.parseValue(rental.inventoryId.filmId.originalLanguageId.lastUpdate);
				}
				rental.inventoryId.filmId.filmActor = rental.inventoryId.filmId.filmActor.map(filmActor => {
					filmActor.lastUpdate = GraphQLDateTime.parseValue(filmActor.lastUpdate);
					filmActor.actorId.lastUpdate = GraphQLDateTime.parseValue(filmActor.actorId.lastUpdate);
					return filmActor;
				})
				rental.inventoryId.filmId.filmCategory = rental.inventoryId.filmId.filmCategory.map(filmCategory => {
					filmCategory.lastUpdate = GraphQLDateTime.parseValue(filmCategory.lastUpdate);
					filmCategory.categoryId.lastUpdate = GraphQLDateTime.parseValue(filmCategory.categoryId.lastUpdate);
					return filmCategory;
				})
				return rental;
			})
		}
		customer.payment = customer.payment.map(payment => {
			payment.lastUpdate = GraphQLDateTime.parseValue(payment.lastUpdate);
			if (payment.rentalId != null) {
				payment.rentalId.lastUpdate = GraphQLDateTime.parseValue(payment.rentalId.lastUpdate);
				payment.rentalId.inventoryId.lastUpdate = GraphQLDateTime.parseValue(payment.rentalId.inventoryId.lastUpdate);
				payment.rentalId.inventoryId.filmId.description = GraphQLBlob.parseValue(payment.rentalId.inventoryId.filmId.description);
				payment.rentalId.inventoryId.filmId.lastUpdate = GraphQLDateTime.parseValue(payment.rentalId.inventoryId.filmId.lastUpdate);
				payment.rentalId.inventoryId.filmId.languageId.lastUpdate = GraphQLDateTime.parseValue(payment.rentalId.inventoryId.filmId.languageId.lastUpdate);
				if (payment.rentalId.inventoryId.filmId.originalLanguageId != null) {
					payment.rentalId.inventoryId.filmId.originalLanguageId.lastUpdate = GraphQLDateTime.parseValue(payment.rentalId.inventoryId.filmId.originalLanguageId.lastUpdate);
				}
				payment.rentalId.inventoryId.filmId.filmActor = payment.rentalId.inventoryId.filmId.filmActor.map(filmActor => {
					filmActor.lastUpdate = GraphQLDateTime.parseValue(filmActor.lastUpdate);
					filmActor.actorId.lastUpdate = GraphQLDateTime.parseValue(filmActor.actorId.lastUpdate);
					return filmActor;
				})
				payment.rentalId.inventoryId.filmId.filmCategory = payment.rentalId.inventoryId.filmId.filmCategory.map(filmCategory => {
					filmCategory.lastUpdate = GraphQLDateTime.parseValue(filmCategory.lastUpdate);
					filmCategory.categoryId.lastUpdate = GraphQLDateTime.parseValue(filmCategory.categoryId.lastUpdate);
					return filmCategory;
				})
				payment.rentalId.inventoryId.storeId.lastUpdate = GraphQLDateTime.parseValue(payment.rentalId.inventoryId.storeId.lastUpdate);
				payment.rentalId.inventoryId.storeId.staff = payment.rentalId.inventoryId.storeId.staff.map(staff => {
					staff.picture = GraphQLBlob.parseValue(staff.picture);
					staff.lastUpdate = GraphQLDateTime.parseValue(staff.lastUpdate);
					return staff;
				})
				if (payment.rentalId.inventoryId.storeId.managerStaffId != null) {
					payment.rentalId.inventoryId.storeId.managerStaffId.picture = GraphQLBlob.parseValue(payment.rentalId.inventoryId.storeId.managerStaffId.picture);
					payment.rentalId.inventoryId.storeId.managerStaffId.lastUpdate = GraphQLDateTime.parseValue(payment.rentalId.inventoryId.storeId.managerStaffId.lastUpdate);
				}
				payment.rentalId.staffId.picture = GraphQLBlob.parseValue(payment.rentalId.staffId.picture);
				payment.rentalId.staffId.lastUpdate = GraphQLDateTime.parseValue(payment.rentalId.staffId.lastUpdate);
				payment.rentalId.staffId.storeId.lastUpdate = GraphQLDateTime.parseValue(payment.rentalId.staffId.storeId.lastUpdate);
				payment.rentalId.staffId.storeId.inventory = payment.rentalId.staffId.storeId.inventory.map(inventory => {
					inventory.lastUpdate = GraphQLDateTime.parseValue(inventory.lastUpdate);
					inventory.filmId.description = GraphQLBlob.parseValue(inventory.filmId.description);
					inventory.filmId.lastUpdate = GraphQLDateTime.parseValue(inventory.filmId.lastUpdate);
					inventory.filmId.languageId.lastUpdate = GraphQLDateTime.parseValue(inventory.filmId.languageId.lastUpdate);
					if (inventory.filmId.originalLanguageId != null) {
						inventory.filmId.originalLanguageId.lastUpdate = GraphQLDateTime.parseValue(inventory.filmId.originalLanguageId.lastUpdate);
					}
					inventory.filmId.filmActor = inventory.filmId.filmActor.map(filmActor => {
						filmActor.lastUpdate = GraphQLDateTime.parseValue(filmActor.lastUpdate);
						filmActor.actorId.lastUpdate = GraphQLDateTime.parseValue(filmActor.actorId.lastUpdate);
						return filmActor;
					})
					inventory.filmId.filmCategory = inventory.filmId.filmCategory.map(filmCategory => {
						filmCategory.lastUpdate = GraphQLDateTime.parseValue(filmCategory.lastUpdate);
						filmCategory.categoryId.lastUpdate = GraphQLDateTime.parseValue(filmCategory.categoryId.lastUpdate);
						return filmCategory;
					})
					return inventory;
				})
				if (payment.rentalId.staffId.managerStore != null) {
					payment.rentalId.staffId.managerStore.lastUpdate = GraphQLDateTime.parseValue(payment.rentalId.staffId.managerStore.lastUpdate);
					payment.rentalId.staffId.managerStore.inventory = payment.rentalId.staffId.managerStore.inventory.map(inventory => {
						inventory.lastUpdate = GraphQLDateTime.parseValue(inventory.lastUpdate);
						inventory.filmId.description = GraphQLBlob.parseValue(inventory.filmId.description);
						inventory.filmId.lastUpdate = GraphQLDateTime.parseValue(inventory.filmId.lastUpdate);
						inventory.filmId.languageId.lastUpdate = GraphQLDateTime.parseValue(inventory.filmId.languageId.lastUpdate);
						if (inventory.filmId.originalLanguageId != null) {
							inventory.filmId.originalLanguageId.lastUpdate = GraphQLDateTime.parseValue(inventory.filmId.originalLanguageId.lastUpdate);
						}
						inventory.filmId.filmActor = inventory.filmId.filmActor.map(filmActor => {
							filmActor.lastUpdate = GraphQLDateTime.parseValue(filmActor.lastUpdate);
							filmActor.actorId.lastUpdate = GraphQLDateTime.parseValue(filmActor.actorId.lastUpdate);
							return filmActor;
						})
						inventory.filmId.filmCategory = inventory.filmId.filmCategory.map(filmCategory => {
							filmCategory.lastUpdate = GraphQLDateTime.parseValue(filmCategory.lastUpdate);
							filmCategory.categoryId.lastUpdate = GraphQLDateTime.parseValue(filmCategory.categoryId.lastUpdate);
							return filmCategory;
						})
						return inventory;
					})
				}
			}
			payment.staffId.picture = GraphQLBlob.parseValue(payment.staffId.picture);
			payment.staffId.lastUpdate = GraphQLDateTime.parseValue(payment.staffId.lastUpdate);
			payment.staffId.rental = payment.staffId.rental.map(rental => {
				rental.lastUpdate = GraphQLDateTime.parseValue(rental.lastUpdate);
				rental.inventoryId.lastUpdate = GraphQLDateTime.parseValue(rental.inventoryId.lastUpdate);
				rental.inventoryId.filmId.description = GraphQLBlob.parseValue(rental.inventoryId.filmId.description);
				rental.inventoryId.filmId.lastUpdate = GraphQLDateTime.parseValue(rental.inventoryId.filmId.lastUpdate);
				rental.inventoryId.filmId.languageId.lastUpdate = GraphQLDateTime.parseValue(rental.inventoryId.filmId.languageId.lastUpdate);
				if (rental.inventoryId.filmId.originalLanguageId != null) {
					rental.inventoryId.filmId.originalLanguageId.lastUpdate = GraphQLDateTime.parseValue(rental.inventoryId.filmId.originalLanguageId.lastUpdate);
				}
				rental.inventoryId.filmId.filmActor = rental.inventoryId.filmId.filmActor.map(filmActor => {
					filmActor.lastUpdate = GraphQLDateTime.parseValue(filmActor.lastUpdate);
					filmActor.actorId.lastUpdate = GraphQLDateTime.parseValue(filmActor.actorId.lastUpdate);
					return filmActor;
				})
				rental.inventoryId.filmId.filmCategory = rental.inventoryId.filmId.filmCategory.map(filmCategory => {
					filmCategory.lastUpdate = GraphQLDateTime.parseValue(filmCategory.lastUpdate);
					filmCategory.categoryId.lastUpdate = GraphQLDateTime.parseValue(filmCategory.categoryId.lastUpdate);
					return filmCategory;
				})
				rental.inventoryId.storeId.lastUpdate = GraphQLDateTime.parseValue(rental.inventoryId.storeId.lastUpdate);
				return rental;
			})
			payment.staffId.storeId.lastUpdate = GraphQLDateTime.parseValue(payment.staffId.storeId.lastUpdate);
			payment.staffId.storeId.inventory = payment.staffId.storeId.inventory.map(inventory => {
				inventory.lastUpdate = GraphQLDateTime.parseValue(inventory.lastUpdate);
				inventory.filmId.description = GraphQLBlob.parseValue(inventory.filmId.description);
				inventory.filmId.lastUpdate = GraphQLDateTime.parseValue(inventory.filmId.lastUpdate);
				inventory.filmId.languageId.lastUpdate = GraphQLDateTime.parseValue(inventory.filmId.languageId.lastUpdate);
				if (inventory.filmId.originalLanguageId != null) {
					inventory.filmId.originalLanguageId.lastUpdate = GraphQLDateTime.parseValue(inventory.filmId.originalLanguageId.lastUpdate);
				}
				inventory.filmId.filmActor = inventory.filmId.filmActor.map(filmActor => {
					filmActor.lastUpdate = GraphQLDateTime.parseValue(filmActor.lastUpdate);
					filmActor.actorId.lastUpdate = GraphQLDateTime.parseValue(filmActor.actorId.lastUpdate);
					return filmActor;
				})
				inventory.filmId.filmCategory = inventory.filmId.filmCategory.map(filmCategory => {
					filmCategory.lastUpdate = GraphQLDateTime.parseValue(filmCategory.lastUpdate);
					filmCategory.categoryId.lastUpdate = GraphQLDateTime.parseValue(filmCategory.categoryId.lastUpdate);
					return filmCategory;
				})
				inventory.rental = inventory.rental.map(rental => {
					rental.lastUpdate = GraphQLDateTime.parseValue(rental.lastUpdate);
					return rental;
				})
				return inventory;
			})
			if (payment.staffId.managerStore != null) {
				payment.staffId.managerStore.lastUpdate = GraphQLDateTime.parseValue(payment.staffId.managerStore.lastUpdate);
				payment.staffId.managerStore.inventory = payment.staffId.managerStore.inventory.map(inventory => {
					inventory.lastUpdate = GraphQLDateTime.parseValue(inventory.lastUpdate);
					inventory.filmId.description = GraphQLBlob.parseValue(inventory.filmId.description);
					inventory.filmId.lastUpdate = GraphQLDateTime.parseValue(inventory.filmId.lastUpdate);
					inventory.filmId.languageId.lastUpdate = GraphQLDateTime.parseValue(inventory.filmId.languageId.lastUpdate);
					if (inventory.filmId.originalLanguageId != null) {
						inventory.filmId.originalLanguageId.lastUpdate = GraphQLDateTime.parseValue(inventory.filmId.originalLanguageId.lastUpdate);
					}
					inventory.filmId.filmActor = inventory.filmId.filmActor.map(filmActor => {
						filmActor.lastUpdate = GraphQLDateTime.parseValue(filmActor.lastUpdate);
						filmActor.actorId.lastUpdate = GraphQLDateTime.parseValue(filmActor.actorId.lastUpdate);
						return filmActor;
					})
					inventory.filmId.filmCategory = inventory.filmId.filmCategory.map(filmCategory => {
						filmCategory.lastUpdate = GraphQLDateTime.parseValue(filmCategory.lastUpdate);
						filmCategory.categoryId.lastUpdate = GraphQLDateTime.parseValue(filmCategory.categoryId.lastUpdate);
						return filmCategory;
					})
					inventory.rental = inventory.rental.map(rental => {
						rental.lastUpdate = GraphQLDateTime.parseValue(rental.lastUpdate);
						return rental;
					})
					return inventory;
				})
			}
			return payment;
		})
		customer.rental = customer.rental.map(rental => {
			rental.lastUpdate = GraphQLDateTime.parseValue(rental.lastUpdate);
			rental.payment = rental.payment?.map(payment => {
				payment.lastUpdate = GraphQLDateTime.parseValue(payment.lastUpdate);
				payment.staffId.picture = GraphQLBlob.parseValue(payment.staffId.picture);
				payment.staffId.lastUpdate = GraphQLDateTime.parseValue(payment.staffId.lastUpdate);
				payment.staffId.storeId.lastUpdate = GraphQLDateTime.parseValue(payment.staffId.storeId.lastUpdate);
				payment.staffId.storeId.inventory = payment.staffId.storeId.inventory.map(inventory => {
					inventory.lastUpdate = GraphQLDateTime.parseValue(inventory.lastUpdate);
					inventory.filmId.description = GraphQLBlob.parseValue(inventory.filmId.description);
					inventory.filmId.lastUpdate = GraphQLDateTime.parseValue(inventory.filmId.lastUpdate);
					inventory.filmId.languageId.lastUpdate = GraphQLDateTime.parseValue(inventory.filmId.languageId.lastUpdate);
					if (inventory.filmId.originalLanguageId != null) {
						inventory.filmId.originalLanguageId.lastUpdate = GraphQLDateTime.parseValue(inventory.filmId.originalLanguageId.lastUpdate);
					}
					inventory.filmId.filmActor = inventory.filmId.filmActor.map(filmActor => {
						filmActor.lastUpdate = GraphQLDateTime.parseValue(filmActor.lastUpdate);
						filmActor.actorId.lastUpdate = GraphQLDateTime.parseValue(filmActor.actorId.lastUpdate);
						return filmActor;
					})
					inventory.filmId.filmCategory = inventory.filmId.filmCategory.map(filmCategory => {
						filmCategory.lastUpdate = GraphQLDateTime.parseValue(filmCategory.lastUpdate);
						filmCategory.categoryId.lastUpdate = GraphQLDateTime.parseValue(filmCategory.categoryId.lastUpdate);
						return filmCategory;
					})
					return inventory;
				})
				if (payment.staffId.managerStore != null) {
					payment.staffId.managerStore.lastUpdate = GraphQLDateTime.parseValue(payment.staffId.managerStore.lastUpdate);
					payment.staffId.managerStore.inventory = payment.staffId.managerStore.inventory.map(inventory => {
						inventory.lastUpdate = GraphQLDateTime.parseValue(inventory.lastUpdate);
						inventory.filmId.description = GraphQLBlob.parseValue(inventory.filmId.description);
						inventory.filmId.lastUpdate = GraphQLDateTime.parseValue(inventory.filmId.lastUpdate);
						inventory.filmId.languageId.lastUpdate = GraphQLDateTime.parseValue(inventory.filmId.languageId.lastUpdate);
						if (inventory.filmId.originalLanguageId != null) {
							inventory.filmId.originalLanguageId.lastUpdate = GraphQLDateTime.parseValue(inventory.filmId.originalLanguageId.lastUpdate);
						}
						inventory.filmId.filmActor = inventory.filmId.filmActor.map(filmActor => {
							filmActor.lastUpdate = GraphQLDateTime.parseValue(filmActor.lastUpdate);
							filmActor.actorId.lastUpdate = GraphQLDateTime.parseValue(filmActor.actorId.lastUpdate);
							return filmActor;
						})
						inventory.filmId.filmCategory = inventory.filmId.filmCategory.map(filmCategory => {
							filmCategory.lastUpdate = GraphQLDateTime.parseValue(filmCategory.lastUpdate);
							filmCategory.categoryId.lastUpdate = GraphQLDateTime.parseValue(filmCategory.categoryId.lastUpdate);
							return filmCategory;
						})
						return inventory;
					})
				}
				return payment;
			})
			rental.inventoryId.lastUpdate = GraphQLDateTime.parseValue(rental.inventoryId.lastUpdate);
			rental.inventoryId.filmId.description = GraphQLBlob.parseValue(rental.inventoryId.filmId.description);
			rental.inventoryId.filmId.lastUpdate = GraphQLDateTime.parseValue(rental.inventoryId.filmId.lastUpdate);
			rental.inventoryId.filmId.languageId.lastUpdate = GraphQLDateTime.parseValue(rental.inventoryId.filmId.languageId.lastUpdate);
			if (rental.inventoryId.filmId.originalLanguageId != null) {
				rental.inventoryId.filmId.originalLanguageId.lastUpdate = GraphQLDateTime.parseValue(rental.inventoryId.filmId.originalLanguageId.lastUpdate);
			}
			rental.inventoryId.filmId.filmActor = rental.inventoryId.filmId.filmActor.map(filmActor => {
				filmActor.lastUpdate = GraphQLDateTime.parseValue(filmActor.lastUpdate);
				filmActor.actorId.lastUpdate = GraphQLDateTime.parseValue(filmActor.actorId.lastUpdate);
				return filmActor;
			})
			rental.inventoryId.filmId.filmCategory = rental.inventoryId.filmId.filmCategory.map(filmCategory => {
				filmCategory.lastUpdate = GraphQLDateTime.parseValue(filmCategory.lastUpdate);
				filmCategory.categoryId.lastUpdate = GraphQLDateTime.parseValue(filmCategory.categoryId.lastUpdate);
				return filmCategory;
			})
			rental.inventoryId.storeId.lastUpdate = GraphQLDateTime.parseValue(rental.inventoryId.storeId.lastUpdate);
			rental.inventoryId.storeId.staff = rental.inventoryId.storeId.staff.map(staff => {
				staff.picture = GraphQLBlob.parseValue(staff.picture);
				staff.lastUpdate = GraphQLDateTime.parseValue(staff.lastUpdate);
				staff.payment = staff.payment.map(payment => {
					payment.lastUpdate = GraphQLDateTime.parseValue(payment.lastUpdate);
					return payment;
				})
				return staff;
			})
			if (rental.inventoryId.storeId.managerStaffId != null) {
				rental.inventoryId.storeId.managerStaffId.picture = GraphQLBlob.parseValue(rental.inventoryId.storeId.managerStaffId.picture);
				rental.inventoryId.storeId.managerStaffId.lastUpdate = GraphQLDateTime.parseValue(rental.inventoryId.storeId.managerStaffId.lastUpdate);
				rental.inventoryId.storeId.managerStaffId.payment = rental.inventoryId.storeId.managerStaffId.payment.map(payment => {
					payment.lastUpdate = GraphQLDateTime.parseValue(payment.lastUpdate);
					return payment;
				})
			}
			rental.staffId.picture = GraphQLBlob.parseValue(rental.staffId.picture);
			rental.staffId.lastUpdate = GraphQLDateTime.parseValue(rental.staffId.lastUpdate);
			rental.staffId.payment = rental.staffId.payment.map(payment => {
				payment.lastUpdate = GraphQLDateTime.parseValue(payment.lastUpdate);
				return payment;
			})
			rental.staffId.storeId.lastUpdate = GraphQLDateTime.parseValue(rental.staffId.storeId.lastUpdate);
			rental.staffId.storeId.inventory = rental.staffId.storeId.inventory.map(inventory => {
				inventory.lastUpdate = GraphQLDateTime.parseValue(inventory.lastUpdate);
				inventory.filmId.description = GraphQLBlob.parseValue(inventory.filmId.description);
				inventory.filmId.lastUpdate = GraphQLDateTime.parseValue(inventory.filmId.lastUpdate);
				inventory.filmId.languageId.lastUpdate = GraphQLDateTime.parseValue(inventory.filmId.languageId.lastUpdate);
				if (inventory.filmId.originalLanguageId != null) {
					inventory.filmId.originalLanguageId.lastUpdate = GraphQLDateTime.parseValue(inventory.filmId.originalLanguageId.lastUpdate);
				}
				inventory.filmId.filmActor = inventory.filmId.filmActor.map(filmActor => {
					filmActor.lastUpdate = GraphQLDateTime.parseValue(filmActor.lastUpdate);
					filmActor.actorId.lastUpdate = GraphQLDateTime.parseValue(filmActor.actorId.lastUpdate);
					return filmActor;
				})
				inventory.filmId.filmCategory = inventory.filmId.filmCategory.map(filmCategory => {
					filmCategory.lastUpdate = GraphQLDateTime.parseValue(filmCategory.lastUpdate);
					filmCategory.categoryId.lastUpdate = GraphQLDateTime.parseValue(filmCategory.categoryId.lastUpdate);
					return filmCategory;
				})
				return inventory;
			})
			if (rental.staffId.managerStore != null) {
				rental.staffId.managerStore.lastUpdate = GraphQLDateTime.parseValue(rental.staffId.managerStore.lastUpdate);
				rental.staffId.managerStore.inventory = rental.staffId.managerStore.inventory.map(inventory => {
					inventory.lastUpdate = GraphQLDateTime.parseValue(inventory.lastUpdate);
					inventory.filmId.description = GraphQLBlob.parseValue(inventory.filmId.description);
					inventory.filmId.lastUpdate = GraphQLDateTime.parseValue(inventory.filmId.lastUpdate);
					inventory.filmId.languageId.lastUpdate = GraphQLDateTime.parseValue(inventory.filmId.languageId.lastUpdate);
					if (inventory.filmId.originalLanguageId != null) {
						inventory.filmId.originalLanguageId.lastUpdate = GraphQLDateTime.parseValue(inventory.filmId.originalLanguageId.lastUpdate);
					}
					inventory.filmId.filmActor = inventory.filmId.filmActor.map(filmActor => {
						filmActor.lastUpdate = GraphQLDateTime.parseValue(filmActor.lastUpdate);
						filmActor.actorId.lastUpdate = GraphQLDateTime.parseValue(filmActor.actorId.lastUpdate);
						return filmActor;
					})
					inventory.filmId.filmCategory = inventory.filmId.filmCategory.map(filmCategory => {
						filmCategory.lastUpdate = GraphQLDateTime.parseValue(filmCategory.lastUpdate);
						filmCategory.categoryId.lastUpdate = GraphQLDateTime.parseValue(filmCategory.categoryId.lastUpdate);
						return filmCategory;
					})
					return inventory;
				})
			}
			return rental;
		})
		return customer;
	})
	address.staff = address.staff.map(staff => {
		staff.picture = GraphQLBlob.parseValue(staff.picture);
		staff.lastUpdate = GraphQLDateTime.parseValue(staff.lastUpdate);
		staff.payment = staff.payment.map(payment => {
			payment.lastUpdate = GraphQLDateTime.parseValue(payment.lastUpdate);
			payment.customerId.lastUpdate = GraphQLDateTime.parseValue(payment.customerId.lastUpdate);
			payment.customerId.storeId.lastUpdate = GraphQLDateTime.parseValue(payment.customerId.storeId.lastUpdate);
			payment.customerId.storeId.inventory = payment.customerId.storeId.inventory.map(inventory => {
				inventory.lastUpdate = GraphQLDateTime.parseValue(inventory.lastUpdate);
				inventory.filmId.description = GraphQLBlob.parseValue(inventory.filmId.description);
				inventory.filmId.lastUpdate = GraphQLDateTime.parseValue(inventory.filmId.lastUpdate);
				inventory.filmId.languageId.lastUpdate = GraphQLDateTime.parseValue(inventory.filmId.languageId.lastUpdate);
				if (inventory.filmId.originalLanguageId != null) {
					inventory.filmId.originalLanguageId.lastUpdate = GraphQLDateTime.parseValue(inventory.filmId.originalLanguageId.lastUpdate);
				}
				inventory.filmId.filmActor = inventory.filmId.filmActor.map(filmActor => {
					filmActor.lastUpdate = GraphQLDateTime.parseValue(filmActor.lastUpdate);
					filmActor.actorId.lastUpdate = GraphQLDateTime.parseValue(filmActor.actorId.lastUpdate);
					return filmActor;
				})
				inventory.filmId.filmCategory = inventory.filmId.filmCategory.map(filmCategory => {
					filmCategory.lastUpdate = GraphQLDateTime.parseValue(filmCategory.lastUpdate);
					filmCategory.categoryId.lastUpdate = GraphQLDateTime.parseValue(filmCategory.categoryId.lastUpdate);
					return filmCategory;
				})
				inventory.rental = inventory.rental.map(rental => {
					rental.lastUpdate = GraphQLDateTime.parseValue(rental.lastUpdate);
					return rental;
				})
				return inventory;
			})
			payment.customerId.rental = payment.customerId.rental.map(rental => {
				rental.lastUpdate = GraphQLDateTime.parseValue(rental.lastUpdate);
				rental.inventoryId.lastUpdate = GraphQLDateTime.parseValue(rental.inventoryId.lastUpdate);
				rental.inventoryId.filmId.description = GraphQLBlob.parseValue(rental.inventoryId.filmId.description);
				rental.inventoryId.filmId.lastUpdate = GraphQLDateTime.parseValue(rental.inventoryId.filmId.lastUpdate);
				rental.inventoryId.filmId.languageId.lastUpdate = GraphQLDateTime.parseValue(rental.inventoryId.filmId.languageId.lastUpdate);
				if (rental.inventoryId.filmId.originalLanguageId != null) {
					rental.inventoryId.filmId.originalLanguageId.lastUpdate = GraphQLDateTime.parseValue(rental.inventoryId.filmId.originalLanguageId.lastUpdate);
				}
				rental.inventoryId.filmId.filmActor = rental.inventoryId.filmId.filmActor.map(filmActor => {
					filmActor.lastUpdate = GraphQLDateTime.parseValue(filmActor.lastUpdate);
					filmActor.actorId.lastUpdate = GraphQLDateTime.parseValue(filmActor.actorId.lastUpdate);
					return filmActor;
				})
				rental.inventoryId.filmId.filmCategory = rental.inventoryId.filmId.filmCategory.map(filmCategory => {
					filmCategory.lastUpdate = GraphQLDateTime.parseValue(filmCategory.lastUpdate);
					filmCategory.categoryId.lastUpdate = GraphQLDateTime.parseValue(filmCategory.categoryId.lastUpdate);
					return filmCategory;
				})
				rental.inventoryId.storeId.lastUpdate = GraphQLDateTime.parseValue(rental.inventoryId.storeId.lastUpdate);
				return rental;
			})
			if (payment.rentalId != null) {
				payment.rentalId.lastUpdate = GraphQLDateTime.parseValue(payment.rentalId.lastUpdate);
				payment.rentalId.customerId.lastUpdate = GraphQLDateTime.parseValue(payment.rentalId.customerId.lastUpdate);
				payment.rentalId.customerId.storeId.lastUpdate = GraphQLDateTime.parseValue(payment.rentalId.customerId.storeId.lastUpdate);
				payment.rentalId.customerId.storeId.inventory = payment.rentalId.customerId.storeId.inventory.map(inventory => {
					inventory.lastUpdate = GraphQLDateTime.parseValue(inventory.lastUpdate);
					inventory.filmId.description = GraphQLBlob.parseValue(inventory.filmId.description);
					inventory.filmId.lastUpdate = GraphQLDateTime.parseValue(inventory.filmId.lastUpdate);
					inventory.filmId.languageId.lastUpdate = GraphQLDateTime.parseValue(inventory.filmId.languageId.lastUpdate);
					if (inventory.filmId.originalLanguageId != null) {
						inventory.filmId.originalLanguageId.lastUpdate = GraphQLDateTime.parseValue(inventory.filmId.originalLanguageId.lastUpdate);
					}
					inventory.filmId.filmActor = inventory.filmId.filmActor.map(filmActor => {
						filmActor.lastUpdate = GraphQLDateTime.parseValue(filmActor.lastUpdate);
						filmActor.actorId.lastUpdate = GraphQLDateTime.parseValue(filmActor.actorId.lastUpdate);
						return filmActor;
					})
					inventory.filmId.filmCategory = inventory.filmId.filmCategory.map(filmCategory => {
						filmCategory.lastUpdate = GraphQLDateTime.parseValue(filmCategory.lastUpdate);
						filmCategory.categoryId.lastUpdate = GraphQLDateTime.parseValue(filmCategory.categoryId.lastUpdate);
						return filmCategory;
					})
					return inventory;
				})
				payment.rentalId.inventoryId.lastUpdate = GraphQLDateTime.parseValue(payment.rentalId.inventoryId.lastUpdate);
				payment.rentalId.inventoryId.filmId.description = GraphQLBlob.parseValue(payment.rentalId.inventoryId.filmId.description);
				payment.rentalId.inventoryId.filmId.lastUpdate = GraphQLDateTime.parseValue(payment.rentalId.inventoryId.filmId.lastUpdate);
				payment.rentalId.inventoryId.filmId.languageId.lastUpdate = GraphQLDateTime.parseValue(payment.rentalId.inventoryId.filmId.languageId.lastUpdate);
				if (payment.rentalId.inventoryId.filmId.originalLanguageId != null) {
					payment.rentalId.inventoryId.filmId.originalLanguageId.lastUpdate = GraphQLDateTime.parseValue(payment.rentalId.inventoryId.filmId.originalLanguageId.lastUpdate);
				}
				payment.rentalId.inventoryId.filmId.filmActor = payment.rentalId.inventoryId.filmId.filmActor.map(filmActor => {
					filmActor.lastUpdate = GraphQLDateTime.parseValue(filmActor.lastUpdate);
					filmActor.actorId.lastUpdate = GraphQLDateTime.parseValue(filmActor.actorId.lastUpdate);
					return filmActor;
				})
				payment.rentalId.inventoryId.filmId.filmCategory = payment.rentalId.inventoryId.filmId.filmCategory.map(filmCategory => {
					filmCategory.lastUpdate = GraphQLDateTime.parseValue(filmCategory.lastUpdate);
					filmCategory.categoryId.lastUpdate = GraphQLDateTime.parseValue(filmCategory.categoryId.lastUpdate);
					return filmCategory;
				})
				payment.rentalId.inventoryId.storeId.lastUpdate = GraphQLDateTime.parseValue(payment.rentalId.inventoryId.storeId.lastUpdate);
				payment.rentalId.inventoryId.storeId.customer = payment.rentalId.inventoryId.storeId.customer.map(customer => {
					customer.lastUpdate = GraphQLDateTime.parseValue(customer.lastUpdate);
					return customer;
				})
			}
			return payment;
		})
		staff.rental = staff.rental.map(rental => {
			rental.lastUpdate = GraphQLDateTime.parseValue(rental.lastUpdate);
			rental.payment = rental.payment?.map(payment => {
				payment.lastUpdate = GraphQLDateTime.parseValue(payment.lastUpdate);
				payment.customerId.lastUpdate = GraphQLDateTime.parseValue(payment.customerId.lastUpdate);
				payment.customerId.storeId.lastUpdate = GraphQLDateTime.parseValue(payment.customerId.storeId.lastUpdate);
				payment.customerId.storeId.inventory = payment.customerId.storeId.inventory.map(inventory => {
					inventory.lastUpdate = GraphQLDateTime.parseValue(inventory.lastUpdate);
					inventory.filmId.description = GraphQLBlob.parseValue(inventory.filmId.description);
					inventory.filmId.lastUpdate = GraphQLDateTime.parseValue(inventory.filmId.lastUpdate);
					inventory.filmId.languageId.lastUpdate = GraphQLDateTime.parseValue(inventory.filmId.languageId.lastUpdate);
					if (inventory.filmId.originalLanguageId != null) {
						inventory.filmId.originalLanguageId.lastUpdate = GraphQLDateTime.parseValue(inventory.filmId.originalLanguageId.lastUpdate);
					}
					inventory.filmId.filmActor = inventory.filmId.filmActor.map(filmActor => {
						filmActor.lastUpdate = GraphQLDateTime.parseValue(filmActor.lastUpdate);
						filmActor.actorId.lastUpdate = GraphQLDateTime.parseValue(filmActor.actorId.lastUpdate);
						return filmActor;
					})
					inventory.filmId.filmCategory = inventory.filmId.filmCategory.map(filmCategory => {
						filmCategory.lastUpdate = GraphQLDateTime.parseValue(filmCategory.lastUpdate);
						filmCategory.categoryId.lastUpdate = GraphQLDateTime.parseValue(filmCategory.categoryId.lastUpdate);
						return filmCategory;
					})
					return inventory;
				})
				return payment;
			})
			rental.customerId.lastUpdate = GraphQLDateTime.parseValue(rental.customerId.lastUpdate);
			rental.customerId.storeId.lastUpdate = GraphQLDateTime.parseValue(rental.customerId.storeId.lastUpdate);
			rental.customerId.storeId.inventory = rental.customerId.storeId.inventory.map(inventory => {
				inventory.lastUpdate = GraphQLDateTime.parseValue(inventory.lastUpdate);
				inventory.filmId.description = GraphQLBlob.parseValue(inventory.filmId.description);
				inventory.filmId.lastUpdate = GraphQLDateTime.parseValue(inventory.filmId.lastUpdate);
				inventory.filmId.languageId.lastUpdate = GraphQLDateTime.parseValue(inventory.filmId.languageId.lastUpdate);
				if (inventory.filmId.originalLanguageId != null) {
					inventory.filmId.originalLanguageId.lastUpdate = GraphQLDateTime.parseValue(inventory.filmId.originalLanguageId.lastUpdate);
				}
				inventory.filmId.filmActor = inventory.filmId.filmActor.map(filmActor => {
					filmActor.lastUpdate = GraphQLDateTime.parseValue(filmActor.lastUpdate);
					filmActor.actorId.lastUpdate = GraphQLDateTime.parseValue(filmActor.actorId.lastUpdate);
					return filmActor;
				})
				inventory.filmId.filmCategory = inventory.filmId.filmCategory.map(filmCategory => {
					filmCategory.lastUpdate = GraphQLDateTime.parseValue(filmCategory.lastUpdate);
					filmCategory.categoryId.lastUpdate = GraphQLDateTime.parseValue(filmCategory.categoryId.lastUpdate);
					return filmCategory;
				})
				return inventory;
			})
			rental.customerId.payment = rental.customerId.payment.map(payment => {
				payment.lastUpdate = GraphQLDateTime.parseValue(payment.lastUpdate);
				return payment;
			})
			rental.inventoryId.lastUpdate = GraphQLDateTime.parseValue(rental.inventoryId.lastUpdate);
			rental.inventoryId.filmId.description = GraphQLBlob.parseValue(rental.inventoryId.filmId.description);
			rental.inventoryId.filmId.lastUpdate = GraphQLDateTime.parseValue(rental.inventoryId.filmId.lastUpdate);
			rental.inventoryId.filmId.languageId.lastUpdate = GraphQLDateTime.parseValue(rental.inventoryId.filmId.languageId.lastUpdate);
			if (rental.inventoryId.filmId.originalLanguageId != null) {
				rental.inventoryId.filmId.originalLanguageId.lastUpdate = GraphQLDateTime.parseValue(rental.inventoryId.filmId.originalLanguageId.lastUpdate);
			}
			rental.inventoryId.filmId.filmActor = rental.inventoryId.filmId.filmActor.map(filmActor => {
				filmActor.lastUpdate = GraphQLDateTime.parseValue(filmActor.lastUpdate);
				filmActor.actorId.lastUpdate = GraphQLDateTime.parseValue(filmActor.actorId.lastUpdate);
				return filmActor;
			})
			rental.inventoryId.filmId.filmCategory = rental.inventoryId.filmId.filmCategory.map(filmCategory => {
				filmCategory.lastUpdate = GraphQLDateTime.parseValue(filmCategory.lastUpdate);
				filmCategory.categoryId.lastUpdate = GraphQLDateTime.parseValue(filmCategory.categoryId.lastUpdate);
				return filmCategory;
			})
			rental.inventoryId.storeId.lastUpdate = GraphQLDateTime.parseValue(rental.inventoryId.storeId.lastUpdate);
			rental.inventoryId.storeId.customer = rental.inventoryId.storeId.customer.map(customer => {
				customer.lastUpdate = GraphQLDateTime.parseValue(customer.lastUpdate);
				customer.payment = customer.payment.map(payment => {
					payment.lastUpdate = GraphQLDateTime.parseValue(payment.lastUpdate);
					return payment;
				})
				return customer;
			})
			return rental;
		})
		staff.storeId.lastUpdate = GraphQLDateTime.parseValue(staff.storeId.lastUpdate);
		staff.storeId.customer = staff.storeId.customer.map(customer => {
			customer.lastUpdate = GraphQLDateTime.parseValue(customer.lastUpdate);
			customer.payment = customer.payment.map(payment => {
				payment.lastUpdate = GraphQLDateTime.parseValue(payment.lastUpdate);
				if (payment.rentalId != null) {
					payment.rentalId.lastUpdate = GraphQLDateTime.parseValue(payment.rentalId.lastUpdate);
					payment.rentalId.inventoryId.lastUpdate = GraphQLDateTime.parseValue(payment.rentalId.inventoryId.lastUpdate);
					payment.rentalId.inventoryId.filmId.description = GraphQLBlob.parseValue(payment.rentalId.inventoryId.filmId.description);
					payment.rentalId.inventoryId.filmId.lastUpdate = GraphQLDateTime.parseValue(payment.rentalId.inventoryId.filmId.lastUpdate);
					payment.rentalId.inventoryId.filmId.languageId.lastUpdate = GraphQLDateTime.parseValue(payment.rentalId.inventoryId.filmId.languageId.lastUpdate);
					if (payment.rentalId.inventoryId.filmId.originalLanguageId != null) {
						payment.rentalId.inventoryId.filmId.originalLanguageId.lastUpdate = GraphQLDateTime.parseValue(payment.rentalId.inventoryId.filmId.originalLanguageId.lastUpdate);
					}
					payment.rentalId.inventoryId.filmId.filmActor = payment.rentalId.inventoryId.filmId.filmActor.map(filmActor => {
						filmActor.lastUpdate = GraphQLDateTime.parseValue(filmActor.lastUpdate);
						filmActor.actorId.lastUpdate = GraphQLDateTime.parseValue(filmActor.actorId.lastUpdate);
						return filmActor;
					})
					payment.rentalId.inventoryId.filmId.filmCategory = payment.rentalId.inventoryId.filmId.filmCategory.map(filmCategory => {
						filmCategory.lastUpdate = GraphQLDateTime.parseValue(filmCategory.lastUpdate);
						filmCategory.categoryId.lastUpdate = GraphQLDateTime.parseValue(filmCategory.categoryId.lastUpdate);
						return filmCategory;
					})
				}
				return payment;
			})
			customer.rental = customer.rental.map(rental => {
				rental.lastUpdate = GraphQLDateTime.parseValue(rental.lastUpdate);
				rental.payment = rental.payment?.map(payment => {
					payment.lastUpdate = GraphQLDateTime.parseValue(payment.lastUpdate);
					return payment;
				})
				rental.inventoryId.lastUpdate = GraphQLDateTime.parseValue(rental.inventoryId.lastUpdate);
				rental.inventoryId.filmId.description = GraphQLBlob.parseValue(rental.inventoryId.filmId.description);
				rental.inventoryId.filmId.lastUpdate = GraphQLDateTime.parseValue(rental.inventoryId.filmId.lastUpdate);
				rental.inventoryId.filmId.languageId.lastUpdate = GraphQLDateTime.parseValue(rental.inventoryId.filmId.languageId.lastUpdate);
				if (rental.inventoryId.filmId.originalLanguageId != null) {
					rental.inventoryId.filmId.originalLanguageId.lastUpdate = GraphQLDateTime.parseValue(rental.inventoryId.filmId.originalLanguageId.lastUpdate);
				}
				rental.inventoryId.filmId.filmActor = rental.inventoryId.filmId.filmActor.map(filmActor => {
					filmActor.lastUpdate = GraphQLDateTime.parseValue(filmActor.lastUpdate);
					filmActor.actorId.lastUpdate = GraphQLDateTime.parseValue(filmActor.actorId.lastUpdate);
					return filmActor;
				})
				rental.inventoryId.filmId.filmCategory = rental.inventoryId.filmId.filmCategory.map(filmCategory => {
					filmCategory.lastUpdate = GraphQLDateTime.parseValue(filmCategory.lastUpdate);
					filmCategory.categoryId.lastUpdate = GraphQLDateTime.parseValue(filmCategory.categoryId.lastUpdate);
					return filmCategory;
				})
				return rental;
			})
			return customer;
		})
		staff.storeId.inventory = staff.storeId.inventory.map(inventory => {
			inventory.lastUpdate = GraphQLDateTime.parseValue(inventory.lastUpdate);
			inventory.filmId.description = GraphQLBlob.parseValue(inventory.filmId.description);
			inventory.filmId.lastUpdate = GraphQLDateTime.parseValue(inventory.filmId.lastUpdate);
			inventory.filmId.languageId.lastUpdate = GraphQLDateTime.parseValue(inventory.filmId.languageId.lastUpdate);
			if (inventory.filmId.originalLanguageId != null) {
				inventory.filmId.originalLanguageId.lastUpdate = GraphQLDateTime.parseValue(inventory.filmId.originalLanguageId.lastUpdate);
			}
			inventory.filmId.filmActor = inventory.filmId.filmActor.map(filmActor => {
				filmActor.lastUpdate = GraphQLDateTime.parseValue(filmActor.lastUpdate);
				filmActor.actorId.lastUpdate = GraphQLDateTime.parseValue(filmActor.actorId.lastUpdate);
				return filmActor;
			})
			inventory.filmId.filmCategory = inventory.filmId.filmCategory.map(filmCategory => {
				filmCategory.lastUpdate = GraphQLDateTime.parseValue(filmCategory.lastUpdate);
				filmCategory.categoryId.lastUpdate = GraphQLDateTime.parseValue(filmCategory.categoryId.lastUpdate);
				return filmCategory;
			})
			inventory.rental = inventory.rental.map(rental => {
				rental.lastUpdate = GraphQLDateTime.parseValue(rental.lastUpdate);
				rental.payment = rental.payment?.map(payment => {
					payment.lastUpdate = GraphQLDateTime.parseValue(payment.lastUpdate);
					payment.customerId.lastUpdate = GraphQLDateTime.parseValue(payment.customerId.lastUpdate);
					return payment;
				})
				rental.customerId.lastUpdate = GraphQLDateTime.parseValue(rental.customerId.lastUpdate);
				rental.customerId.payment = rental.customerId.payment.map(payment => {
					payment.lastUpdate = GraphQLDateTime.parseValue(payment.lastUpdate);
					return payment;
				})
				return rental;
			})
			return inventory;
		})
		if (staff.managerStore != null) {
			staff.managerStore.lastUpdate = GraphQLDateTime.parseValue(staff.managerStore.lastUpdate);
			staff.managerStore.customer = staff.managerStore.customer.map(customer => {
				customer.lastUpdate = GraphQLDateTime.parseValue(customer.lastUpdate);
				customer.payment = customer.payment.map(payment => {
					payment.lastUpdate = GraphQLDateTime.parseValue(payment.lastUpdate);
					if (payment.rentalId != null) {
						payment.rentalId.lastUpdate = GraphQLDateTime.parseValue(payment.rentalId.lastUpdate);
						payment.rentalId.inventoryId.lastUpdate = GraphQLDateTime.parseValue(payment.rentalId.inventoryId.lastUpdate);
						payment.rentalId.inventoryId.filmId.description = GraphQLBlob.parseValue(payment.rentalId.inventoryId.filmId.description);
						payment.rentalId.inventoryId.filmId.lastUpdate = GraphQLDateTime.parseValue(payment.rentalId.inventoryId.filmId.lastUpdate);
						payment.rentalId.inventoryId.filmId.languageId.lastUpdate = GraphQLDateTime.parseValue(payment.rentalId.inventoryId.filmId.languageId.lastUpdate);
						if (payment.rentalId.inventoryId.filmId.originalLanguageId != null) {
							payment.rentalId.inventoryId.filmId.originalLanguageId.lastUpdate = GraphQLDateTime.parseValue(payment.rentalId.inventoryId.filmId.originalLanguageId.lastUpdate);
						}
						payment.rentalId.inventoryId.filmId.filmActor = payment.rentalId.inventoryId.filmId.filmActor.map(filmActor => {
							filmActor.lastUpdate = GraphQLDateTime.parseValue(filmActor.lastUpdate);
							filmActor.actorId.lastUpdate = GraphQLDateTime.parseValue(filmActor.actorId.lastUpdate);
							return filmActor;
						})
						payment.rentalId.inventoryId.filmId.filmCategory = payment.rentalId.inventoryId.filmId.filmCategory.map(filmCategory => {
							filmCategory.lastUpdate = GraphQLDateTime.parseValue(filmCategory.lastUpdate);
							filmCategory.categoryId.lastUpdate = GraphQLDateTime.parseValue(filmCategory.categoryId.lastUpdate);
							return filmCategory;
						})
					}
					return payment;
				})
				customer.rental = customer.rental.map(rental => {
					rental.lastUpdate = GraphQLDateTime.parseValue(rental.lastUpdate);
					rental.payment = rental.payment?.map(payment => {
						payment.lastUpdate = GraphQLDateTime.parseValue(payment.lastUpdate);
						return payment;
					})
					rental.inventoryId.lastUpdate = GraphQLDateTime.parseValue(rental.inventoryId.lastUpdate);
					rental.inventoryId.filmId.description = GraphQLBlob.parseValue(rental.inventoryId.filmId.description);
					rental.inventoryId.filmId.lastUpdate = GraphQLDateTime.parseValue(rental.inventoryId.filmId.lastUpdate);
					rental.inventoryId.filmId.languageId.lastUpdate = GraphQLDateTime.parseValue(rental.inventoryId.filmId.languageId.lastUpdate);
					if (rental.inventoryId.filmId.originalLanguageId != null) {
						rental.inventoryId.filmId.originalLanguageId.lastUpdate = GraphQLDateTime.parseValue(rental.inventoryId.filmId.originalLanguageId.lastUpdate);
					}
					rental.inventoryId.filmId.filmActor = rental.inventoryId.filmId.filmActor.map(filmActor => {
						filmActor.lastUpdate = GraphQLDateTime.parseValue(filmActor.lastUpdate);
						filmActor.actorId.lastUpdate = GraphQLDateTime.parseValue(filmActor.actorId.lastUpdate);
						return filmActor;
					})
					rental.inventoryId.filmId.filmCategory = rental.inventoryId.filmId.filmCategory.map(filmCategory => {
						filmCategory.lastUpdate = GraphQLDateTime.parseValue(filmCategory.lastUpdate);
						filmCategory.categoryId.lastUpdate = GraphQLDateTime.parseValue(filmCategory.categoryId.lastUpdate);
						return filmCategory;
					})
					return rental;
				})
				return customer;
			})
			staff.managerStore.inventory = staff.managerStore.inventory.map(inventory => {
				inventory.lastUpdate = GraphQLDateTime.parseValue(inventory.lastUpdate);
				inventory.filmId.description = GraphQLBlob.parseValue(inventory.filmId.description);
				inventory.filmId.lastUpdate = GraphQLDateTime.parseValue(inventory.filmId.lastUpdate);
				inventory.filmId.languageId.lastUpdate = GraphQLDateTime.parseValue(inventory.filmId.languageId.lastUpdate);
				if (inventory.filmId.originalLanguageId != null) {
					inventory.filmId.originalLanguageId.lastUpdate = GraphQLDateTime.parseValue(inventory.filmId.originalLanguageId.lastUpdate);
				}
				inventory.filmId.filmActor = inventory.filmId.filmActor.map(filmActor => {
					filmActor.lastUpdate = GraphQLDateTime.parseValue(filmActor.lastUpdate);
					filmActor.actorId.lastUpdate = GraphQLDateTime.parseValue(filmActor.actorId.lastUpdate);
					return filmActor;
				})
				inventory.filmId.filmCategory = inventory.filmId.filmCategory.map(filmCategory => {
					filmCategory.lastUpdate = GraphQLDateTime.parseValue(filmCategory.lastUpdate);
					filmCategory.categoryId.lastUpdate = GraphQLDateTime.parseValue(filmCategory.categoryId.lastUpdate);
					return filmCategory;
				})
				inventory.rental = inventory.rental.map(rental => {
					rental.lastUpdate = GraphQLDateTime.parseValue(rental.lastUpdate);
					rental.payment = rental.payment?.map(payment => {
						payment.lastUpdate = GraphQLDateTime.parseValue(payment.lastUpdate);
						payment.customerId.lastUpdate = GraphQLDateTime.parseValue(payment.customerId.lastUpdate);
						return payment;
					})
					rental.customerId.lastUpdate = GraphQLDateTime.parseValue(rental.customerId.lastUpdate);
					rental.customerId.payment = rental.customerId.payment.map(payment => {
						payment.lastUpdate = GraphQLDateTime.parseValue(payment.lastUpdate);
						return payment;
					})
					return rental;
				})
				return inventory;
			})
		}
		return staff;
	})
	address.store = address.store.map(store => {
		store.lastUpdate = GraphQLDateTime.parseValue(store.lastUpdate);
		store.customer = store.customer.map(customer => {
			customer.lastUpdate = GraphQLDateTime.parseValue(customer.lastUpdate);
			customer.payment = customer.payment.map(payment => {
				payment.lastUpdate = GraphQLDateTime.parseValue(payment.lastUpdate);
				if (payment.rentalId != null) {
					payment.rentalId.lastUpdate = GraphQLDateTime.parseValue(payment.rentalId.lastUpdate);
					payment.rentalId.inventoryId.lastUpdate = GraphQLDateTime.parseValue(payment.rentalId.inventoryId.lastUpdate);
					payment.rentalId.inventoryId.filmId.description = GraphQLBlob.parseValue(payment.rentalId.inventoryId.filmId.description);
					payment.rentalId.inventoryId.filmId.lastUpdate = GraphQLDateTime.parseValue(payment.rentalId.inventoryId.filmId.lastUpdate);
					payment.rentalId.inventoryId.filmId.languageId.lastUpdate = GraphQLDateTime.parseValue(payment.rentalId.inventoryId.filmId.languageId.lastUpdate);
					if (payment.rentalId.inventoryId.filmId.originalLanguageId != null) {
						payment.rentalId.inventoryId.filmId.originalLanguageId.lastUpdate = GraphQLDateTime.parseValue(payment.rentalId.inventoryId.filmId.originalLanguageId.lastUpdate);
					}
					payment.rentalId.inventoryId.filmId.filmActor = payment.rentalId.inventoryId.filmId.filmActor.map(filmActor => {
						filmActor.lastUpdate = GraphQLDateTime.parseValue(filmActor.lastUpdate);
						filmActor.actorId.lastUpdate = GraphQLDateTime.parseValue(filmActor.actorId.lastUpdate);
						return filmActor;
					})
					payment.rentalId.inventoryId.filmId.filmCategory = payment.rentalId.inventoryId.filmId.filmCategory.map(filmCategory => {
						filmCategory.lastUpdate = GraphQLDateTime.parseValue(filmCategory.lastUpdate);
						filmCategory.categoryId.lastUpdate = GraphQLDateTime.parseValue(filmCategory.categoryId.lastUpdate);
						return filmCategory;
					})
					payment.rentalId.staffId.picture = GraphQLBlob.parseValue(payment.rentalId.staffId.picture);
					payment.rentalId.staffId.lastUpdate = GraphQLDateTime.parseValue(payment.rentalId.staffId.lastUpdate);
				}
				payment.staffId.picture = GraphQLBlob.parseValue(payment.staffId.picture);
				payment.staffId.lastUpdate = GraphQLDateTime.parseValue(payment.staffId.lastUpdate);
				payment.staffId.rental = payment.staffId.rental.map(rental => {
					rental.lastUpdate = GraphQLDateTime.parseValue(rental.lastUpdate);
					rental.inventoryId.lastUpdate = GraphQLDateTime.parseValue(rental.inventoryId.lastUpdate);
					rental.inventoryId.filmId.description = GraphQLBlob.parseValue(rental.inventoryId.filmId.description);
					rental.inventoryId.filmId.lastUpdate = GraphQLDateTime.parseValue(rental.inventoryId.filmId.lastUpdate);
					rental.inventoryId.filmId.languageId.lastUpdate = GraphQLDateTime.parseValue(rental.inventoryId.filmId.languageId.lastUpdate);
					if (rental.inventoryId.filmId.originalLanguageId != null) {
						rental.inventoryId.filmId.originalLanguageId.lastUpdate = GraphQLDateTime.parseValue(rental.inventoryId.filmId.originalLanguageId.lastUpdate);
					}
					rental.inventoryId.filmId.filmActor = rental.inventoryId.filmId.filmActor.map(filmActor => {
						filmActor.lastUpdate = GraphQLDateTime.parseValue(filmActor.lastUpdate);
						filmActor.actorId.lastUpdate = GraphQLDateTime.parseValue(filmActor.actorId.lastUpdate);
						return filmActor;
					})
					rental.inventoryId.filmId.filmCategory = rental.inventoryId.filmId.filmCategory.map(filmCategory => {
						filmCategory.lastUpdate = GraphQLDateTime.parseValue(filmCategory.lastUpdate);
						filmCategory.categoryId.lastUpdate = GraphQLDateTime.parseValue(filmCategory.categoryId.lastUpdate);
						return filmCategory;
					})
					return rental;
				})
				return payment;
			})
			customer.rental = customer.rental.map(rental => {
				rental.lastUpdate = GraphQLDateTime.parseValue(rental.lastUpdate);
				rental.payment = rental.payment?.map(payment => {
					payment.lastUpdate = GraphQLDateTime.parseValue(payment.lastUpdate);
					payment.staffId.picture = GraphQLBlob.parseValue(payment.staffId.picture);
					payment.staffId.lastUpdate = GraphQLDateTime.parseValue(payment.staffId.lastUpdate);
					return payment;
				})
				rental.inventoryId.lastUpdate = GraphQLDateTime.parseValue(rental.inventoryId.lastUpdate);
				rental.inventoryId.filmId.description = GraphQLBlob.parseValue(rental.inventoryId.filmId.description);
				rental.inventoryId.filmId.lastUpdate = GraphQLDateTime.parseValue(rental.inventoryId.filmId.lastUpdate);
				rental.inventoryId.filmId.languageId.lastUpdate = GraphQLDateTime.parseValue(rental.inventoryId.filmId.languageId.lastUpdate);
				if (rental.inventoryId.filmId.originalLanguageId != null) {
					rental.inventoryId.filmId.originalLanguageId.lastUpdate = GraphQLDateTime.parseValue(rental.inventoryId.filmId.originalLanguageId.lastUpdate);
				}
				rental.inventoryId.filmId.filmActor = rental.inventoryId.filmId.filmActor.map(filmActor => {
					filmActor.lastUpdate = GraphQLDateTime.parseValue(filmActor.lastUpdate);
					filmActor.actorId.lastUpdate = GraphQLDateTime.parseValue(filmActor.actorId.lastUpdate);
					return filmActor;
				})
				rental.inventoryId.filmId.filmCategory = rental.inventoryId.filmId.filmCategory.map(filmCategory => {
					filmCategory.lastUpdate = GraphQLDateTime.parseValue(filmCategory.lastUpdate);
					filmCategory.categoryId.lastUpdate = GraphQLDateTime.parseValue(filmCategory.categoryId.lastUpdate);
					return filmCategory;
				})
				rental.staffId.picture = GraphQLBlob.parseValue(rental.staffId.picture);
				rental.staffId.lastUpdate = GraphQLDateTime.parseValue(rental.staffId.lastUpdate);
				rental.staffId.payment = rental.staffId.payment.map(payment => {
					payment.lastUpdate = GraphQLDateTime.parseValue(payment.lastUpdate);
					return payment;
				})
				return rental;
			})
			return customer;
		})
		store.inventory = store.inventory.map(inventory => {
			inventory.lastUpdate = GraphQLDateTime.parseValue(inventory.lastUpdate);
			inventory.filmId.description = GraphQLBlob.parseValue(inventory.filmId.description);
			inventory.filmId.lastUpdate = GraphQLDateTime.parseValue(inventory.filmId.lastUpdate);
			inventory.filmId.languageId.lastUpdate = GraphQLDateTime.parseValue(inventory.filmId.languageId.lastUpdate);
			if (inventory.filmId.originalLanguageId != null) {
				inventory.filmId.originalLanguageId.lastUpdate = GraphQLDateTime.parseValue(inventory.filmId.originalLanguageId.lastUpdate);
			}
			inventory.filmId.filmActor = inventory.filmId.filmActor.map(filmActor => {
				filmActor.lastUpdate = GraphQLDateTime.parseValue(filmActor.lastUpdate);
				filmActor.actorId.lastUpdate = GraphQLDateTime.parseValue(filmActor.actorId.lastUpdate);
				return filmActor;
			})
			inventory.filmId.filmCategory = inventory.filmId.filmCategory.map(filmCategory => {
				filmCategory.lastUpdate = GraphQLDateTime.parseValue(filmCategory.lastUpdate);
				filmCategory.categoryId.lastUpdate = GraphQLDateTime.parseValue(filmCategory.categoryId.lastUpdate);
				return filmCategory;
			})
			inventory.rental = inventory.rental.map(rental => {
				rental.lastUpdate = GraphQLDateTime.parseValue(rental.lastUpdate);
				rental.payment = rental.payment?.map(payment => {
					payment.lastUpdate = GraphQLDateTime.parseValue(payment.lastUpdate);
					payment.customerId.lastUpdate = GraphQLDateTime.parseValue(payment.customerId.lastUpdate);
					payment.staffId.picture = GraphQLBlob.parseValue(payment.staffId.picture);
					payment.staffId.lastUpdate = GraphQLDateTime.parseValue(payment.staffId.lastUpdate);
					return payment;
				})
				rental.customerId.lastUpdate = GraphQLDateTime.parseValue(rental.customerId.lastUpdate);
				rental.customerId.payment = rental.customerId.payment.map(payment => {
					payment.lastUpdate = GraphQLDateTime.parseValue(payment.lastUpdate);
					payment.staffId.picture = GraphQLBlob.parseValue(payment.staffId.picture);
					payment.staffId.lastUpdate = GraphQLDateTime.parseValue(payment.staffId.lastUpdate);
					return payment;
				})
				rental.staffId.picture = GraphQLBlob.parseValue(rental.staffId.picture);
				rental.staffId.lastUpdate = GraphQLDateTime.parseValue(rental.staffId.lastUpdate);
				rental.staffId.payment = rental.staffId.payment.map(payment => {
					payment.lastUpdate = GraphQLDateTime.parseValue(payment.lastUpdate);
					payment.customerId.lastUpdate = GraphQLDateTime.parseValue(payment.customerId.lastUpdate);
					return payment;
				})
				return rental;
			})
			return inventory;
		})
		store.staff = store.staff.map(staff => {
			staff.picture = GraphQLBlob.parseValue(staff.picture);
			staff.lastUpdate = GraphQLDateTime.parseValue(staff.lastUpdate);
			staff.payment = staff.payment.map(payment => {
				payment.lastUpdate = GraphQLDateTime.parseValue(payment.lastUpdate);
				payment.customerId.lastUpdate = GraphQLDateTime.parseValue(payment.customerId.lastUpdate);
				payment.customerId.rental = payment.customerId.rental.map(rental => {
					rental.lastUpdate = GraphQLDateTime.parseValue(rental.lastUpdate);
					rental.inventoryId.lastUpdate = GraphQLDateTime.parseValue(rental.inventoryId.lastUpdate);
					rental.inventoryId.filmId.description = GraphQLBlob.parseValue(rental.inventoryId.filmId.description);
					rental.inventoryId.filmId.lastUpdate = GraphQLDateTime.parseValue(rental.inventoryId.filmId.lastUpdate);
					rental.inventoryId.filmId.languageId.lastUpdate = GraphQLDateTime.parseValue(rental.inventoryId.filmId.languageId.lastUpdate);
					if (rental.inventoryId.filmId.originalLanguageId != null) {
						rental.inventoryId.filmId.originalLanguageId.lastUpdate = GraphQLDateTime.parseValue(rental.inventoryId.filmId.originalLanguageId.lastUpdate);
					}
					rental.inventoryId.filmId.filmActor = rental.inventoryId.filmId.filmActor.map(filmActor => {
						filmActor.lastUpdate = GraphQLDateTime.parseValue(filmActor.lastUpdate);
						filmActor.actorId.lastUpdate = GraphQLDateTime.parseValue(filmActor.actorId.lastUpdate);
						return filmActor;
					})
					rental.inventoryId.filmId.filmCategory = rental.inventoryId.filmId.filmCategory.map(filmCategory => {
						filmCategory.lastUpdate = GraphQLDateTime.parseValue(filmCategory.lastUpdate);
						filmCategory.categoryId.lastUpdate = GraphQLDateTime.parseValue(filmCategory.categoryId.lastUpdate);
						return filmCategory;
					})
					return rental;
				})
				if (payment.rentalId != null) {
					payment.rentalId.lastUpdate = GraphQLDateTime.parseValue(payment.rentalId.lastUpdate);
					payment.rentalId.customerId.lastUpdate = GraphQLDateTime.parseValue(payment.rentalId.customerId.lastUpdate);
					payment.rentalId.inventoryId.lastUpdate = GraphQLDateTime.parseValue(payment.rentalId.inventoryId.lastUpdate);
					payment.rentalId.inventoryId.filmId.description = GraphQLBlob.parseValue(payment.rentalId.inventoryId.filmId.description);
					payment.rentalId.inventoryId.filmId.lastUpdate = GraphQLDateTime.parseValue(payment.rentalId.inventoryId.filmId.lastUpdate);
					payment.rentalId.inventoryId.filmId.languageId.lastUpdate = GraphQLDateTime.parseValue(payment.rentalId.inventoryId.filmId.languageId.lastUpdate);
					if (payment.rentalId.inventoryId.filmId.originalLanguageId != null) {
						payment.rentalId.inventoryId.filmId.originalLanguageId.lastUpdate = GraphQLDateTime.parseValue(payment.rentalId.inventoryId.filmId.originalLanguageId.lastUpdate);
					}
					payment.rentalId.inventoryId.filmId.filmActor = payment.rentalId.inventoryId.filmId.filmActor.map(filmActor => {
						filmActor.lastUpdate = GraphQLDateTime.parseValue(filmActor.lastUpdate);
						filmActor.actorId.lastUpdate = GraphQLDateTime.parseValue(filmActor.actorId.lastUpdate);
						return filmActor;
					})
					payment.rentalId.inventoryId.filmId.filmCategory = payment.rentalId.inventoryId.filmId.filmCategory.map(filmCategory => {
						filmCategory.lastUpdate = GraphQLDateTime.parseValue(filmCategory.lastUpdate);
						filmCategory.categoryId.lastUpdate = GraphQLDateTime.parseValue(filmCategory.categoryId.lastUpdate);
						return filmCategory;
					})
				}
				return payment;
			})
			staff.rental = staff.rental.map(rental => {
				rental.lastUpdate = GraphQLDateTime.parseValue(rental.lastUpdate);
				rental.payment = rental.payment?.map(payment => {
					payment.lastUpdate = GraphQLDateTime.parseValue(payment.lastUpdate);
					payment.customerId.lastUpdate = GraphQLDateTime.parseValue(payment.customerId.lastUpdate);
					return payment;
				})
				rental.customerId.lastUpdate = GraphQLDateTime.parseValue(rental.customerId.lastUpdate);
				rental.customerId.payment = rental.customerId.payment.map(payment => {
					payment.lastUpdate = GraphQLDateTime.parseValue(payment.lastUpdate);
					return payment;
				})
				rental.inventoryId.lastUpdate = GraphQLDateTime.parseValue(rental.inventoryId.lastUpdate);
				rental.inventoryId.filmId.description = GraphQLBlob.parseValue(rental.inventoryId.filmId.description);
				rental.inventoryId.filmId.lastUpdate = GraphQLDateTime.parseValue(rental.inventoryId.filmId.lastUpdate);
				rental.inventoryId.filmId.languageId.lastUpdate = GraphQLDateTime.parseValue(rental.inventoryId.filmId.languageId.lastUpdate);
				if (rental.inventoryId.filmId.originalLanguageId != null) {
					rental.inventoryId.filmId.originalLanguageId.lastUpdate = GraphQLDateTime.parseValue(rental.inventoryId.filmId.originalLanguageId.lastUpdate);
				}
				rental.inventoryId.filmId.filmActor = rental.inventoryId.filmId.filmActor.map(filmActor => {
					filmActor.lastUpdate = GraphQLDateTime.parseValue(filmActor.lastUpdate);
					filmActor.actorId.lastUpdate = GraphQLDateTime.parseValue(filmActor.actorId.lastUpdate);
					return filmActor;
				})
				rental.inventoryId.filmId.filmCategory = rental.inventoryId.filmId.filmCategory.map(filmCategory => {
					filmCategory.lastUpdate = GraphQLDateTime.parseValue(filmCategory.lastUpdate);
					filmCategory.categoryId.lastUpdate = GraphQLDateTime.parseValue(filmCategory.categoryId.lastUpdate);
					return filmCategory;
				})
				return rental;
			})
			return staff;
		})
		if (store.managerStaffId != null) {
			store.managerStaffId.picture = GraphQLBlob.parseValue(store.managerStaffId.picture);
			store.managerStaffId.lastUpdate = GraphQLDateTime.parseValue(store.managerStaffId.lastUpdate);
			store.managerStaffId.payment = store.managerStaffId.payment.map(payment => {
				payment.lastUpdate = GraphQLDateTime.parseValue(payment.lastUpdate);
				payment.customerId.lastUpdate = GraphQLDateTime.parseValue(payment.customerId.lastUpdate);
				payment.customerId.rental = payment.customerId.rental.map(rental => {
					rental.lastUpdate = GraphQLDateTime.parseValue(rental.lastUpdate);
					rental.inventoryId.lastUpdate = GraphQLDateTime.parseValue(rental.inventoryId.lastUpdate);
					rental.inventoryId.filmId.description = GraphQLBlob.parseValue(rental.inventoryId.filmId.description);
					rental.inventoryId.filmId.lastUpdate = GraphQLDateTime.parseValue(rental.inventoryId.filmId.lastUpdate);
					rental.inventoryId.filmId.languageId.lastUpdate = GraphQLDateTime.parseValue(rental.inventoryId.filmId.languageId.lastUpdate);
					if (rental.inventoryId.filmId.originalLanguageId != null) {
						rental.inventoryId.filmId.originalLanguageId.lastUpdate = GraphQLDateTime.parseValue(rental.inventoryId.filmId.originalLanguageId.lastUpdate);
					}
					rental.inventoryId.filmId.filmActor = rental.inventoryId.filmId.filmActor.map(filmActor => {
						filmActor.lastUpdate = GraphQLDateTime.parseValue(filmActor.lastUpdate);
						filmActor.actorId.lastUpdate = GraphQLDateTime.parseValue(filmActor.actorId.lastUpdate);
						return filmActor;
					})
					rental.inventoryId.filmId.filmCategory = rental.inventoryId.filmId.filmCategory.map(filmCategory => {
						filmCategory.lastUpdate = GraphQLDateTime.parseValue(filmCategory.lastUpdate);
						filmCategory.categoryId.lastUpdate = GraphQLDateTime.parseValue(filmCategory.categoryId.lastUpdate);
						return filmCategory;
					})
					return rental;
				})
				if (payment.rentalId != null) {
					payment.rentalId.lastUpdate = GraphQLDateTime.parseValue(payment.rentalId.lastUpdate);
					payment.rentalId.customerId.lastUpdate = GraphQLDateTime.parseValue(payment.rentalId.customerId.lastUpdate);
					payment.rentalId.inventoryId.lastUpdate = GraphQLDateTime.parseValue(payment.rentalId.inventoryId.lastUpdate);
					payment.rentalId.inventoryId.filmId.description = GraphQLBlob.parseValue(payment.rentalId.inventoryId.filmId.description);
					payment.rentalId.inventoryId.filmId.lastUpdate = GraphQLDateTime.parseValue(payment.rentalId.inventoryId.filmId.lastUpdate);
					payment.rentalId.inventoryId.filmId.languageId.lastUpdate = GraphQLDateTime.parseValue(payment.rentalId.inventoryId.filmId.languageId.lastUpdate);
					if (payment.rentalId.inventoryId.filmId.originalLanguageId != null) {
						payment.rentalId.inventoryId.filmId.originalLanguageId.lastUpdate = GraphQLDateTime.parseValue(payment.rentalId.inventoryId.filmId.originalLanguageId.lastUpdate);
					}
					payment.rentalId.inventoryId.filmId.filmActor = payment.rentalId.inventoryId.filmId.filmActor.map(filmActor => {
						filmActor.lastUpdate = GraphQLDateTime.parseValue(filmActor.lastUpdate);
						filmActor.actorId.lastUpdate = GraphQLDateTime.parseValue(filmActor.actorId.lastUpdate);
						return filmActor;
					})
					payment.rentalId.inventoryId.filmId.filmCategory = payment.rentalId.inventoryId.filmId.filmCategory.map(filmCategory => {
						filmCategory.lastUpdate = GraphQLDateTime.parseValue(filmCategory.lastUpdate);
						filmCategory.categoryId.lastUpdate = GraphQLDateTime.parseValue(filmCategory.categoryId.lastUpdate);
						return filmCategory;
					})
				}
				return payment;
			})
			store.managerStaffId.rental = store.managerStaffId.rental.map(rental => {
				rental.lastUpdate = GraphQLDateTime.parseValue(rental.lastUpdate);
				rental.payment = rental.payment?.map(payment => {
					payment.lastUpdate = GraphQLDateTime.parseValue(payment.lastUpdate);
					payment.customerId.lastUpdate = GraphQLDateTime.parseValue(payment.customerId.lastUpdate);
					return payment;
				})
				rental.customerId.lastUpdate = GraphQLDateTime.parseValue(rental.customerId.lastUpdate);
				rental.customerId.payment = rental.customerId.payment.map(payment => {
					payment.lastUpdate = GraphQLDateTime.parseValue(payment.lastUpdate);
					return payment;
				})
				rental.inventoryId.lastUpdate = GraphQLDateTime.parseValue(rental.inventoryId.lastUpdate);
				rental.inventoryId.filmId.description = GraphQLBlob.parseValue(rental.inventoryId.filmId.description);
				rental.inventoryId.filmId.lastUpdate = GraphQLDateTime.parseValue(rental.inventoryId.filmId.lastUpdate);
				rental.inventoryId.filmId.languageId.lastUpdate = GraphQLDateTime.parseValue(rental.inventoryId.filmId.languageId.lastUpdate);
				if (rental.inventoryId.filmId.originalLanguageId != null) {
					rental.inventoryId.filmId.originalLanguageId.lastUpdate = GraphQLDateTime.parseValue(rental.inventoryId.filmId.originalLanguageId.lastUpdate);
				}
				rental.inventoryId.filmId.filmActor = rental.inventoryId.filmId.filmActor.map(filmActor => {
					filmActor.lastUpdate = GraphQLDateTime.parseValue(filmActor.lastUpdate);
					filmActor.actorId.lastUpdate = GraphQLDateTime.parseValue(filmActor.actorId.lastUpdate);
					return filmActor;
				})
				rental.inventoryId.filmId.filmCategory = rental.inventoryId.filmId.filmCategory.map(filmCategory => {
					filmCategory.lastUpdate = GraphQLDateTime.parseValue(filmCategory.lastUpdate);
					filmCategory.categoryId.lastUpdate = GraphQLDateTime.parseValue(filmCategory.categoryId.lastUpdate);
					return filmCategory;
				})
				return rental;
			})
		}
		return store;
	})

	return address;
}

export function decodeCategory(args: Category): Category {
	const category: any = cloneDeep(args);

	category.lastUpdate = GraphQLDateTime.parseValue(category.lastUpdate);
	category.filmCategory = category.filmCategory.map(filmCategory => {
		filmCategory.lastUpdate = GraphQLDateTime.parseValue(filmCategory.lastUpdate);
		filmCategory.filmId.description = GraphQLBlob.parseValue(filmCategory.filmId.description);
		filmCategory.filmId.lastUpdate = GraphQLDateTime.parseValue(filmCategory.filmId.lastUpdate);
		filmCategory.filmId.languageId.lastUpdate = GraphQLDateTime.parseValue(filmCategory.filmId.languageId.lastUpdate);
		if (filmCategory.filmId.originalLanguageId != null) {
			filmCategory.filmId.originalLanguageId.lastUpdate = GraphQLDateTime.parseValue(filmCategory.filmId.originalLanguageId.lastUpdate);
		}
		filmCategory.filmId.filmActor = filmCategory.filmId.filmActor.map(filmActor => {
			filmActor.lastUpdate = GraphQLDateTime.parseValue(filmActor.lastUpdate);
			filmActor.actorId.lastUpdate = GraphQLDateTime.parseValue(filmActor.actorId.lastUpdate);
			return filmActor;
		})
		filmCategory.filmId.inventory = filmCategory.filmId.inventory.map(inventory => {
			inventory.lastUpdate = GraphQLDateTime.parseValue(inventory.lastUpdate);
			inventory.storeId.lastUpdate = GraphQLDateTime.parseValue(inventory.storeId.lastUpdate);
			inventory.storeId.customer = inventory.storeId.customer.map(customer => {
				customer.lastUpdate = GraphQLDateTime.parseValue(customer.lastUpdate);
				customer.addressId.lastUpdate = GraphQLDateTime.parseValue(customer.addressId.lastUpdate);
				customer.addressId.cityId.lastUpdate = GraphQLDateTime.parseValue(customer.addressId.cityId.lastUpdate);
				customer.addressId.staff = customer.addressId.staff.map(staff => {
					staff.picture = GraphQLBlob.parseValue(staff.picture);
					staff.lastUpdate = GraphQLDateTime.parseValue(staff.lastUpdate);
					staff.payment = staff.payment.map(payment => {
						payment.lastUpdate = GraphQLDateTime.parseValue(payment.lastUpdate);
						if (payment.rentalId != null) {
							payment.rentalId.lastUpdate = GraphQLDateTime.parseValue(payment.rentalId.lastUpdate);
						}
						return payment;
					})
					staff.rental = staff.rental.map(rental => {
						rental.lastUpdate = GraphQLDateTime.parseValue(rental.lastUpdate);
						rental.payment = rental.payment?.map(payment => {
							payment.lastUpdate = GraphQLDateTime.parseValue(payment.lastUpdate);
							return payment;
						})
						return rental;
					})
					return staff;
				})
				customer.payment = customer.payment.map(payment => {
					payment.lastUpdate = GraphQLDateTime.parseValue(payment.lastUpdate);
					if (payment.rentalId != null) {
						payment.rentalId.lastUpdate = GraphQLDateTime.parseValue(payment.rentalId.lastUpdate);
						payment.rentalId.staffId.picture = GraphQLBlob.parseValue(payment.rentalId.staffId.picture);
						payment.rentalId.staffId.lastUpdate = GraphQLDateTime.parseValue(payment.rentalId.staffId.lastUpdate);
						payment.rentalId.staffId.addressId.lastUpdate = GraphQLDateTime.parseValue(payment.rentalId.staffId.addressId.lastUpdate);
						payment.rentalId.staffId.addressId.cityId.lastUpdate = GraphQLDateTime.parseValue(payment.rentalId.staffId.addressId.cityId.lastUpdate);
					}
					payment.staffId.picture = GraphQLBlob.parseValue(payment.staffId.picture);
					payment.staffId.lastUpdate = GraphQLDateTime.parseValue(payment.staffId.lastUpdate);
					payment.staffId.rental = payment.staffId.rental.map(rental => {
						rental.lastUpdate = GraphQLDateTime.parseValue(rental.lastUpdate);
						return rental;
					})
					payment.staffId.addressId.lastUpdate = GraphQLDateTime.parseValue(payment.staffId.addressId.lastUpdate);
					payment.staffId.addressId.cityId.lastUpdate = GraphQLDateTime.parseValue(payment.staffId.addressId.cityId.lastUpdate);
					return payment;
				})
				customer.rental = customer.rental.map(rental => {
					rental.lastUpdate = GraphQLDateTime.parseValue(rental.lastUpdate);
					rental.payment = rental.payment?.map(payment => {
						payment.lastUpdate = GraphQLDateTime.parseValue(payment.lastUpdate);
						payment.staffId.picture = GraphQLBlob.parseValue(payment.staffId.picture);
						payment.staffId.lastUpdate = GraphQLDateTime.parseValue(payment.staffId.lastUpdate);
						payment.staffId.addressId.lastUpdate = GraphQLDateTime.parseValue(payment.staffId.addressId.lastUpdate);
						payment.staffId.addressId.cityId.lastUpdate = GraphQLDateTime.parseValue(payment.staffId.addressId.cityId.lastUpdate);
						return payment;
					})
					rental.staffId.picture = GraphQLBlob.parseValue(rental.staffId.picture);
					rental.staffId.lastUpdate = GraphQLDateTime.parseValue(rental.staffId.lastUpdate);
					rental.staffId.payment = rental.staffId.payment.map(payment => {
						payment.lastUpdate = GraphQLDateTime.parseValue(payment.lastUpdate);
						return payment;
					})
					rental.staffId.addressId.lastUpdate = GraphQLDateTime.parseValue(rental.staffId.addressId.lastUpdate);
					rental.staffId.addressId.cityId.lastUpdate = GraphQLDateTime.parseValue(rental.staffId.addressId.cityId.lastUpdate);
					return rental;
				})
				return customer;
			})
			inventory.storeId.staff = inventory.storeId.staff.map(staff => {
				staff.picture = GraphQLBlob.parseValue(staff.picture);
				staff.lastUpdate = GraphQLDateTime.parseValue(staff.lastUpdate);
				staff.payment = staff.payment.map(payment => {
					payment.lastUpdate = GraphQLDateTime.parseValue(payment.lastUpdate);
					payment.customerId.lastUpdate = GraphQLDateTime.parseValue(payment.customerId.lastUpdate);
					payment.customerId.addressId.lastUpdate = GraphQLDateTime.parseValue(payment.customerId.addressId.lastUpdate);
					payment.customerId.addressId.cityId.lastUpdate = GraphQLDateTime.parseValue(payment.customerId.addressId.cityId.lastUpdate);
					payment.customerId.rental = payment.customerId.rental.map(rental => {
						rental.lastUpdate = GraphQLDateTime.parseValue(rental.lastUpdate);
						return rental;
					})
					if (payment.rentalId != null) {
						payment.rentalId.lastUpdate = GraphQLDateTime.parseValue(payment.rentalId.lastUpdate);
						payment.rentalId.customerId.lastUpdate = GraphQLDateTime.parseValue(payment.rentalId.customerId.lastUpdate);
						payment.rentalId.customerId.addressId.lastUpdate = GraphQLDateTime.parseValue(payment.rentalId.customerId.addressId.lastUpdate);
						payment.rentalId.customerId.addressId.cityId.lastUpdate = GraphQLDateTime.parseValue(payment.rentalId.customerId.addressId.cityId.lastUpdate);
					}
					return payment;
				})
				staff.rental = staff.rental.map(rental => {
					rental.lastUpdate = GraphQLDateTime.parseValue(rental.lastUpdate);
					rental.payment = rental.payment?.map(payment => {
						payment.lastUpdate = GraphQLDateTime.parseValue(payment.lastUpdate);
						payment.customerId.lastUpdate = GraphQLDateTime.parseValue(payment.customerId.lastUpdate);
						payment.customerId.addressId.lastUpdate = GraphQLDateTime.parseValue(payment.customerId.addressId.lastUpdate);
						payment.customerId.addressId.cityId.lastUpdate = GraphQLDateTime.parseValue(payment.customerId.addressId.cityId.lastUpdate);
						return payment;
					})
					rental.customerId.lastUpdate = GraphQLDateTime.parseValue(rental.customerId.lastUpdate);
					rental.customerId.addressId.lastUpdate = GraphQLDateTime.parseValue(rental.customerId.addressId.lastUpdate);
					rental.customerId.addressId.cityId.lastUpdate = GraphQLDateTime.parseValue(rental.customerId.addressId.cityId.lastUpdate);
					rental.customerId.payment = rental.customerId.payment.map(payment => {
						payment.lastUpdate = GraphQLDateTime.parseValue(payment.lastUpdate);
						return payment;
					})
					return rental;
				})
				staff.addressId.lastUpdate = GraphQLDateTime.parseValue(staff.addressId.lastUpdate);
				staff.addressId.cityId.lastUpdate = GraphQLDateTime.parseValue(staff.addressId.cityId.lastUpdate);
				staff.addressId.customer = staff.addressId.customer.map(customer => {
					customer.lastUpdate = GraphQLDateTime.parseValue(customer.lastUpdate);
					customer.payment = customer.payment.map(payment => {
						payment.lastUpdate = GraphQLDateTime.parseValue(payment.lastUpdate);
						if (payment.rentalId != null) {
							payment.rentalId.lastUpdate = GraphQLDateTime.parseValue(payment.rentalId.lastUpdate);
						}
						return payment;
					})
					customer.rental = customer.rental.map(rental => {
						rental.lastUpdate = GraphQLDateTime.parseValue(rental.lastUpdate);
						rental.payment = rental.payment?.map(payment => {
							payment.lastUpdate = GraphQLDateTime.parseValue(payment.lastUpdate);
							return payment;
						})
						return rental;
					})
					return customer;
				})
				return staff;
			})
			inventory.storeId.addressId.lastUpdate = GraphQLDateTime.parseValue(inventory.storeId.addressId.lastUpdate);
			inventory.storeId.addressId.cityId.lastUpdate = GraphQLDateTime.parseValue(inventory.storeId.addressId.cityId.lastUpdate);
			inventory.storeId.addressId.customer = inventory.storeId.addressId.customer.map(customer => {
				customer.lastUpdate = GraphQLDateTime.parseValue(customer.lastUpdate);
				customer.payment = customer.payment.map(payment => {
					payment.lastUpdate = GraphQLDateTime.parseValue(payment.lastUpdate);
					if (payment.rentalId != null) {
						payment.rentalId.lastUpdate = GraphQLDateTime.parseValue(payment.rentalId.lastUpdate);
						payment.rentalId.staffId.picture = GraphQLBlob.parseValue(payment.rentalId.staffId.picture);
						payment.rentalId.staffId.lastUpdate = GraphQLDateTime.parseValue(payment.rentalId.staffId.lastUpdate);
					}
					payment.staffId.picture = GraphQLBlob.parseValue(payment.staffId.picture);
					payment.staffId.lastUpdate = GraphQLDateTime.parseValue(payment.staffId.lastUpdate);
					payment.staffId.rental = payment.staffId.rental.map(rental => {
						rental.lastUpdate = GraphQLDateTime.parseValue(rental.lastUpdate);
						return rental;
					})
					return payment;
				})
				customer.rental = customer.rental.map(rental => {
					rental.lastUpdate = GraphQLDateTime.parseValue(rental.lastUpdate);
					rental.payment = rental.payment?.map(payment => {
						payment.lastUpdate = GraphQLDateTime.parseValue(payment.lastUpdate);
						payment.staffId.picture = GraphQLBlob.parseValue(payment.staffId.picture);
						payment.staffId.lastUpdate = GraphQLDateTime.parseValue(payment.staffId.lastUpdate);
						return payment;
					})
					rental.staffId.picture = GraphQLBlob.parseValue(rental.staffId.picture);
					rental.staffId.lastUpdate = GraphQLDateTime.parseValue(rental.staffId.lastUpdate);
					rental.staffId.payment = rental.staffId.payment.map(payment => {
						payment.lastUpdate = GraphQLDateTime.parseValue(payment.lastUpdate);
						return payment;
					})
					return rental;
				})
				return customer;
			})
			inventory.storeId.addressId.staff = inventory.storeId.addressId.staff.map(staff => {
				staff.picture = GraphQLBlob.parseValue(staff.picture);
				staff.lastUpdate = GraphQLDateTime.parseValue(staff.lastUpdate);
				staff.payment = staff.payment.map(payment => {
					payment.lastUpdate = GraphQLDateTime.parseValue(payment.lastUpdate);
					payment.customerId.lastUpdate = GraphQLDateTime.parseValue(payment.customerId.lastUpdate);
					payment.customerId.rental = payment.customerId.rental.map(rental => {
						rental.lastUpdate = GraphQLDateTime.parseValue(rental.lastUpdate);
						return rental;
					})
					if (payment.rentalId != null) {
						payment.rentalId.lastUpdate = GraphQLDateTime.parseValue(payment.rentalId.lastUpdate);
						payment.rentalId.customerId.lastUpdate = GraphQLDateTime.parseValue(payment.rentalId.customerId.lastUpdate);
					}
					return payment;
				})
				staff.rental = staff.rental.map(rental => {
					rental.lastUpdate = GraphQLDateTime.parseValue(rental.lastUpdate);
					rental.payment = rental.payment?.map(payment => {
						payment.lastUpdate = GraphQLDateTime.parseValue(payment.lastUpdate);
						payment.customerId.lastUpdate = GraphQLDateTime.parseValue(payment.customerId.lastUpdate);
						return payment;
					})
					rental.customerId.lastUpdate = GraphQLDateTime.parseValue(rental.customerId.lastUpdate);
					rental.customerId.payment = rental.customerId.payment.map(payment => {
						payment.lastUpdate = GraphQLDateTime.parseValue(payment.lastUpdate);
						return payment;
					})
					return rental;
				})
				return staff;
			})
			if (inventory.storeId.managerStaffId != null) {
				inventory.storeId.managerStaffId.picture = GraphQLBlob.parseValue(inventory.storeId.managerStaffId.picture);
				inventory.storeId.managerStaffId.lastUpdate = GraphQLDateTime.parseValue(inventory.storeId.managerStaffId.lastUpdate);
				inventory.storeId.managerStaffId.payment = inventory.storeId.managerStaffId.payment.map(payment => {
					payment.lastUpdate = GraphQLDateTime.parseValue(payment.lastUpdate);
					payment.customerId.lastUpdate = GraphQLDateTime.parseValue(payment.customerId.lastUpdate);
					payment.customerId.addressId.lastUpdate = GraphQLDateTime.parseValue(payment.customerId.addressId.lastUpdate);
					payment.customerId.addressId.cityId.lastUpdate = GraphQLDateTime.parseValue(payment.customerId.addressId.cityId.lastUpdate);
					payment.customerId.rental = payment.customerId.rental.map(rental => {
						rental.lastUpdate = GraphQLDateTime.parseValue(rental.lastUpdate);
						return rental;
					})
					if (payment.rentalId != null) {
						payment.rentalId.lastUpdate = GraphQLDateTime.parseValue(payment.rentalId.lastUpdate);
						payment.rentalId.customerId.lastUpdate = GraphQLDateTime.parseValue(payment.rentalId.customerId.lastUpdate);
						payment.rentalId.customerId.addressId.lastUpdate = GraphQLDateTime.parseValue(payment.rentalId.customerId.addressId.lastUpdate);
						payment.rentalId.customerId.addressId.cityId.lastUpdate = GraphQLDateTime.parseValue(payment.rentalId.customerId.addressId.cityId.lastUpdate);
					}
					return payment;
				})
				inventory.storeId.managerStaffId.rental = inventory.storeId.managerStaffId.rental.map(rental => {
					rental.lastUpdate = GraphQLDateTime.parseValue(rental.lastUpdate);
					rental.payment = rental.payment?.map(payment => {
						payment.lastUpdate = GraphQLDateTime.parseValue(payment.lastUpdate);
						payment.customerId.lastUpdate = GraphQLDateTime.parseValue(payment.customerId.lastUpdate);
						payment.customerId.addressId.lastUpdate = GraphQLDateTime.parseValue(payment.customerId.addressId.lastUpdate);
						payment.customerId.addressId.cityId.lastUpdate = GraphQLDateTime.parseValue(payment.customerId.addressId.cityId.lastUpdate);
						return payment;
					})
					rental.customerId.lastUpdate = GraphQLDateTime.parseValue(rental.customerId.lastUpdate);
					rental.customerId.addressId.lastUpdate = GraphQLDateTime.parseValue(rental.customerId.addressId.lastUpdate);
					rental.customerId.addressId.cityId.lastUpdate = GraphQLDateTime.parseValue(rental.customerId.addressId.cityId.lastUpdate);
					rental.customerId.payment = rental.customerId.payment.map(payment => {
						payment.lastUpdate = GraphQLDateTime.parseValue(payment.lastUpdate);
						return payment;
					})
					return rental;
				})
				inventory.storeId.managerStaffId.addressId.lastUpdate = GraphQLDateTime.parseValue(inventory.storeId.managerStaffId.addressId.lastUpdate);
				inventory.storeId.managerStaffId.addressId.cityId.lastUpdate = GraphQLDateTime.parseValue(inventory.storeId.managerStaffId.addressId.cityId.lastUpdate);
				inventory.storeId.managerStaffId.addressId.customer = inventory.storeId.managerStaffId.addressId.customer.map(customer => {
					customer.lastUpdate = GraphQLDateTime.parseValue(customer.lastUpdate);
					customer.payment = customer.payment.map(payment => {
						payment.lastUpdate = GraphQLDateTime.parseValue(payment.lastUpdate);
						if (payment.rentalId != null) {
							payment.rentalId.lastUpdate = GraphQLDateTime.parseValue(payment.rentalId.lastUpdate);
						}
						return payment;
					})
					customer.rental = customer.rental.map(rental => {
						rental.lastUpdate = GraphQLDateTime.parseValue(rental.lastUpdate);
						rental.payment = rental.payment?.map(payment => {
							payment.lastUpdate = GraphQLDateTime.parseValue(payment.lastUpdate);
							return payment;
						})
						return rental;
					})
					return customer;
				})
			}
			inventory.rental = inventory.rental.map(rental => {
				rental.lastUpdate = GraphQLDateTime.parseValue(rental.lastUpdate);
				rental.payment = rental.payment?.map(payment => {
					payment.lastUpdate = GraphQLDateTime.parseValue(payment.lastUpdate);
					payment.customerId.lastUpdate = GraphQLDateTime.parseValue(payment.customerId.lastUpdate);
					payment.customerId.addressId.lastUpdate = GraphQLDateTime.parseValue(payment.customerId.addressId.lastUpdate);
					payment.customerId.addressId.cityId.lastUpdate = GraphQLDateTime.parseValue(payment.customerId.addressId.cityId.lastUpdate);
					payment.customerId.addressId.staff = payment.customerId.addressId.staff.map(staff => {
						staff.picture = GraphQLBlob.parseValue(staff.picture);
						staff.lastUpdate = GraphQLDateTime.parseValue(staff.lastUpdate);
						staff.storeId.lastUpdate = GraphQLDateTime.parseValue(staff.storeId.lastUpdate);
						if (staff.managerStore != null) {
							staff.managerStore.lastUpdate = GraphQLDateTime.parseValue(staff.managerStore.lastUpdate);
						}
						return staff;
					})
					payment.customerId.addressId.store = payment.customerId.addressId.store.map(store => {
						store.lastUpdate = GraphQLDateTime.parseValue(store.lastUpdate);
						store.staff = store.staff.map(staff => {
							staff.picture = GraphQLBlob.parseValue(staff.picture);
							staff.lastUpdate = GraphQLDateTime.parseValue(staff.lastUpdate);
							return staff;
						})
						if (store.managerStaffId != null) {
							store.managerStaffId.picture = GraphQLBlob.parseValue(store.managerStaffId.picture);
							store.managerStaffId.lastUpdate = GraphQLDateTime.parseValue(store.managerStaffId.lastUpdate);
						}
						return store;
					})
					payment.customerId.storeId.lastUpdate = GraphQLDateTime.parseValue(payment.customerId.storeId.lastUpdate);
					payment.customerId.storeId.staff = payment.customerId.storeId.staff.map(staff => {
						staff.picture = GraphQLBlob.parseValue(staff.picture);
						staff.lastUpdate = GraphQLDateTime.parseValue(staff.lastUpdate);
						staff.addressId.lastUpdate = GraphQLDateTime.parseValue(staff.addressId.lastUpdate);
						staff.addressId.cityId.lastUpdate = GraphQLDateTime.parseValue(staff.addressId.cityId.lastUpdate);
						return staff;
					})
					payment.customerId.storeId.addressId.lastUpdate = GraphQLDateTime.parseValue(payment.customerId.storeId.addressId.lastUpdate);
					payment.customerId.storeId.addressId.cityId.lastUpdate = GraphQLDateTime.parseValue(payment.customerId.storeId.addressId.cityId.lastUpdate);
					payment.customerId.storeId.addressId.staff = payment.customerId.storeId.addressId.staff.map(staff => {
						staff.picture = GraphQLBlob.parseValue(staff.picture);
						staff.lastUpdate = GraphQLDateTime.parseValue(staff.lastUpdate);
						return staff;
					})
					if (payment.customerId.storeId.managerStaffId != null) {
						payment.customerId.storeId.managerStaffId.picture = GraphQLBlob.parseValue(payment.customerId.storeId.managerStaffId.picture);
						payment.customerId.storeId.managerStaffId.lastUpdate = GraphQLDateTime.parseValue(payment.customerId.storeId.managerStaffId.lastUpdate);
						payment.customerId.storeId.managerStaffId.addressId.lastUpdate = GraphQLDateTime.parseValue(payment.customerId.storeId.managerStaffId.addressId.lastUpdate);
						payment.customerId.storeId.managerStaffId.addressId.cityId.lastUpdate = GraphQLDateTime.parseValue(payment.customerId.storeId.managerStaffId.addressId.cityId.lastUpdate);
					}
					payment.staffId.picture = GraphQLBlob.parseValue(payment.staffId.picture);
					payment.staffId.lastUpdate = GraphQLDateTime.parseValue(payment.staffId.lastUpdate);
					payment.staffId.addressId.lastUpdate = GraphQLDateTime.parseValue(payment.staffId.addressId.lastUpdate);
					payment.staffId.addressId.cityId.lastUpdate = GraphQLDateTime.parseValue(payment.staffId.addressId.cityId.lastUpdate);
					payment.staffId.addressId.customer = payment.staffId.addressId.customer.map(customer => {
						customer.lastUpdate = GraphQLDateTime.parseValue(customer.lastUpdate);
						customer.storeId.lastUpdate = GraphQLDateTime.parseValue(customer.storeId.lastUpdate);
						return customer;
					})
					payment.staffId.addressId.store = payment.staffId.addressId.store.map(store => {
						store.lastUpdate = GraphQLDateTime.parseValue(store.lastUpdate);
						store.customer = store.customer.map(customer => {
							customer.lastUpdate = GraphQLDateTime.parseValue(customer.lastUpdate);
							return customer;
						})
						return store;
					})
					payment.staffId.storeId.lastUpdate = GraphQLDateTime.parseValue(payment.staffId.storeId.lastUpdate);
					payment.staffId.storeId.customer = payment.staffId.storeId.customer.map(customer => {
						customer.lastUpdate = GraphQLDateTime.parseValue(customer.lastUpdate);
						customer.addressId.lastUpdate = GraphQLDateTime.parseValue(customer.addressId.lastUpdate);
						customer.addressId.cityId.lastUpdate = GraphQLDateTime.parseValue(customer.addressId.cityId.lastUpdate);
						return customer;
					})
					payment.staffId.storeId.addressId.lastUpdate = GraphQLDateTime.parseValue(payment.staffId.storeId.addressId.lastUpdate);
					payment.staffId.storeId.addressId.cityId.lastUpdate = GraphQLDateTime.parseValue(payment.staffId.storeId.addressId.cityId.lastUpdate);
					payment.staffId.storeId.addressId.customer = payment.staffId.storeId.addressId.customer.map(customer => {
						customer.lastUpdate = GraphQLDateTime.parseValue(customer.lastUpdate);
						return customer;
					})
					if (payment.staffId.managerStore != null) {
						payment.staffId.managerStore.lastUpdate = GraphQLDateTime.parseValue(payment.staffId.managerStore.lastUpdate);
						payment.staffId.managerStore.customer = payment.staffId.managerStore.customer.map(customer => {
							customer.lastUpdate = GraphQLDateTime.parseValue(customer.lastUpdate);
							customer.addressId.lastUpdate = GraphQLDateTime.parseValue(customer.addressId.lastUpdate);
							customer.addressId.cityId.lastUpdate = GraphQLDateTime.parseValue(customer.addressId.cityId.lastUpdate);
							return customer;
						})
						payment.staffId.managerStore.addressId.lastUpdate = GraphQLDateTime.parseValue(payment.staffId.managerStore.addressId.lastUpdate);
						payment.staffId.managerStore.addressId.cityId.lastUpdate = GraphQLDateTime.parseValue(payment.staffId.managerStore.addressId.cityId.lastUpdate);
						payment.staffId.managerStore.addressId.customer = payment.staffId.managerStore.addressId.customer.map(customer => {
							customer.lastUpdate = GraphQLDateTime.parseValue(customer.lastUpdate);
							return customer;
						})
					}
					return payment;
				})
				rental.customerId.lastUpdate = GraphQLDateTime.parseValue(rental.customerId.lastUpdate);
				rental.customerId.addressId.lastUpdate = GraphQLDateTime.parseValue(rental.customerId.addressId.lastUpdate);
				rental.customerId.addressId.cityId.lastUpdate = GraphQLDateTime.parseValue(rental.customerId.addressId.cityId.lastUpdate);
				rental.customerId.addressId.staff = rental.customerId.addressId.staff.map(staff => {
					staff.picture = GraphQLBlob.parseValue(staff.picture);
					staff.lastUpdate = GraphQLDateTime.parseValue(staff.lastUpdate);
					staff.payment = staff.payment.map(payment => {
						payment.lastUpdate = GraphQLDateTime.parseValue(payment.lastUpdate);
						return payment;
					})
					staff.storeId.lastUpdate = GraphQLDateTime.parseValue(staff.storeId.lastUpdate);
					if (staff.managerStore != null) {
						staff.managerStore.lastUpdate = GraphQLDateTime.parseValue(staff.managerStore.lastUpdate);
					}
					return staff;
				})
				rental.customerId.addressId.store = rental.customerId.addressId.store.map(store => {
					store.lastUpdate = GraphQLDateTime.parseValue(store.lastUpdate);
					store.staff = store.staff.map(staff => {
						staff.picture = GraphQLBlob.parseValue(staff.picture);
						staff.lastUpdate = GraphQLDateTime.parseValue(staff.lastUpdate);
						staff.payment = staff.payment.map(payment => {
							payment.lastUpdate = GraphQLDateTime.parseValue(payment.lastUpdate);
							return payment;
						})
						return staff;
					})
					if (store.managerStaffId != null) {
						store.managerStaffId.picture = GraphQLBlob.parseValue(store.managerStaffId.picture);
						store.managerStaffId.lastUpdate = GraphQLDateTime.parseValue(store.managerStaffId.lastUpdate);
						store.managerStaffId.payment = store.managerStaffId.payment.map(payment => {
							payment.lastUpdate = GraphQLDateTime.parseValue(payment.lastUpdate);
							return payment;
						})
					}
					return store;
				})
				rental.customerId.storeId.lastUpdate = GraphQLDateTime.parseValue(rental.customerId.storeId.lastUpdate);
				rental.customerId.storeId.staff = rental.customerId.storeId.staff.map(staff => {
					staff.picture = GraphQLBlob.parseValue(staff.picture);
					staff.lastUpdate = GraphQLDateTime.parseValue(staff.lastUpdate);
					staff.payment = staff.payment.map(payment => {
						payment.lastUpdate = GraphQLDateTime.parseValue(payment.lastUpdate);
						return payment;
					})
					staff.addressId.lastUpdate = GraphQLDateTime.parseValue(staff.addressId.lastUpdate);
					staff.addressId.cityId.lastUpdate = GraphQLDateTime.parseValue(staff.addressId.cityId.lastUpdate);
					return staff;
				})
				rental.customerId.storeId.addressId.lastUpdate = GraphQLDateTime.parseValue(rental.customerId.storeId.addressId.lastUpdate);
				rental.customerId.storeId.addressId.cityId.lastUpdate = GraphQLDateTime.parseValue(rental.customerId.storeId.addressId.cityId.lastUpdate);
				rental.customerId.storeId.addressId.staff = rental.customerId.storeId.addressId.staff.map(staff => {
					staff.picture = GraphQLBlob.parseValue(staff.picture);
					staff.lastUpdate = GraphQLDateTime.parseValue(staff.lastUpdate);
					staff.payment = staff.payment.map(payment => {
						payment.lastUpdate = GraphQLDateTime.parseValue(payment.lastUpdate);
						return payment;
					})
					return staff;
				})
				if (rental.customerId.storeId.managerStaffId != null) {
					rental.customerId.storeId.managerStaffId.picture = GraphQLBlob.parseValue(rental.customerId.storeId.managerStaffId.picture);
					rental.customerId.storeId.managerStaffId.lastUpdate = GraphQLDateTime.parseValue(rental.customerId.storeId.managerStaffId.lastUpdate);
					rental.customerId.storeId.managerStaffId.payment = rental.customerId.storeId.managerStaffId.payment.map(payment => {
						payment.lastUpdate = GraphQLDateTime.parseValue(payment.lastUpdate);
						return payment;
					})
					rental.customerId.storeId.managerStaffId.addressId.lastUpdate = GraphQLDateTime.parseValue(rental.customerId.storeId.managerStaffId.addressId.lastUpdate);
					rental.customerId.storeId.managerStaffId.addressId.cityId.lastUpdate = GraphQLDateTime.parseValue(rental.customerId.storeId.managerStaffId.addressId.cityId.lastUpdate);
				}
				rental.customerId.payment = rental.customerId.payment.map(payment => {
					payment.lastUpdate = GraphQLDateTime.parseValue(payment.lastUpdate);
					payment.staffId.picture = GraphQLBlob.parseValue(payment.staffId.picture);
					payment.staffId.lastUpdate = GraphQLDateTime.parseValue(payment.staffId.lastUpdate);
					payment.staffId.addressId.lastUpdate = GraphQLDateTime.parseValue(payment.staffId.addressId.lastUpdate);
					payment.staffId.addressId.cityId.lastUpdate = GraphQLDateTime.parseValue(payment.staffId.addressId.cityId.lastUpdate);
					payment.staffId.addressId.store = payment.staffId.addressId.store.map(store => {
						store.lastUpdate = GraphQLDateTime.parseValue(store.lastUpdate);
						return store;
					})
					payment.staffId.storeId.lastUpdate = GraphQLDateTime.parseValue(payment.staffId.storeId.lastUpdate);
					payment.staffId.storeId.addressId.lastUpdate = GraphQLDateTime.parseValue(payment.staffId.storeId.addressId.lastUpdate);
					payment.staffId.storeId.addressId.cityId.lastUpdate = GraphQLDateTime.parseValue(payment.staffId.storeId.addressId.cityId.lastUpdate);
					if (payment.staffId.managerStore != null) {
						payment.staffId.managerStore.lastUpdate = GraphQLDateTime.parseValue(payment.staffId.managerStore.lastUpdate);
						payment.staffId.managerStore.addressId.lastUpdate = GraphQLDateTime.parseValue(payment.staffId.managerStore.addressId.lastUpdate);
						payment.staffId.managerStore.addressId.cityId.lastUpdate = GraphQLDateTime.parseValue(payment.staffId.managerStore.addressId.cityId.lastUpdate);
					}
					return payment;
				})
				rental.staffId.picture = GraphQLBlob.parseValue(rental.staffId.picture);
				rental.staffId.lastUpdate = GraphQLDateTime.parseValue(rental.staffId.lastUpdate);
				rental.staffId.payment = rental.staffId.payment.map(payment => {
					payment.lastUpdate = GraphQLDateTime.parseValue(payment.lastUpdate);
					payment.customerId.lastUpdate = GraphQLDateTime.parseValue(payment.customerId.lastUpdate);
					payment.customerId.addressId.lastUpdate = GraphQLDateTime.parseValue(payment.customerId.addressId.lastUpdate);
					payment.customerId.addressId.cityId.lastUpdate = GraphQLDateTime.parseValue(payment.customerId.addressId.cityId.lastUpdate);
					payment.customerId.addressId.store = payment.customerId.addressId.store.map(store => {
						store.lastUpdate = GraphQLDateTime.parseValue(store.lastUpdate);
						return store;
					})
					payment.customerId.storeId.lastUpdate = GraphQLDateTime.parseValue(payment.customerId.storeId.lastUpdate);
					payment.customerId.storeId.addressId.lastUpdate = GraphQLDateTime.parseValue(payment.customerId.storeId.addressId.lastUpdate);
					payment.customerId.storeId.addressId.cityId.lastUpdate = GraphQLDateTime.parseValue(payment.customerId.storeId.addressId.cityId.lastUpdate);
					return payment;
				})
				rental.staffId.addressId.lastUpdate = GraphQLDateTime.parseValue(rental.staffId.addressId.lastUpdate);
				rental.staffId.addressId.cityId.lastUpdate = GraphQLDateTime.parseValue(rental.staffId.addressId.cityId.lastUpdate);
				rental.staffId.addressId.customer = rental.staffId.addressId.customer.map(customer => {
					customer.lastUpdate = GraphQLDateTime.parseValue(customer.lastUpdate);
					customer.storeId.lastUpdate = GraphQLDateTime.parseValue(customer.storeId.lastUpdate);
					customer.payment = customer.payment.map(payment => {
						payment.lastUpdate = GraphQLDateTime.parseValue(payment.lastUpdate);
						return payment;
					})
					return customer;
				})
				rental.staffId.addressId.store = rental.staffId.addressId.store.map(store => {
					store.lastUpdate = GraphQLDateTime.parseValue(store.lastUpdate);
					store.customer = store.customer.map(customer => {
						customer.lastUpdate = GraphQLDateTime.parseValue(customer.lastUpdate);
						customer.payment = customer.payment.map(payment => {
							payment.lastUpdate = GraphQLDateTime.parseValue(payment.lastUpdate);
							return payment;
						})
						return customer;
					})
					return store;
				})
				rental.staffId.storeId.lastUpdate = GraphQLDateTime.parseValue(rental.staffId.storeId.lastUpdate);
				rental.staffId.storeId.customer = rental.staffId.storeId.customer.map(customer => {
					customer.lastUpdate = GraphQLDateTime.parseValue(customer.lastUpdate);
					customer.addressId.lastUpdate = GraphQLDateTime.parseValue(customer.addressId.lastUpdate);
					customer.addressId.cityId.lastUpdate = GraphQLDateTime.parseValue(customer.addressId.cityId.lastUpdate);
					customer.payment = customer.payment.map(payment => {
						payment.lastUpdate = GraphQLDateTime.parseValue(payment.lastUpdate);
						return payment;
					})
					return customer;
				})
				rental.staffId.storeId.addressId.lastUpdate = GraphQLDateTime.parseValue(rental.staffId.storeId.addressId.lastUpdate);
				rental.staffId.storeId.addressId.cityId.lastUpdate = GraphQLDateTime.parseValue(rental.staffId.storeId.addressId.cityId.lastUpdate);
				rental.staffId.storeId.addressId.customer = rental.staffId.storeId.addressId.customer.map(customer => {
					customer.lastUpdate = GraphQLDateTime.parseValue(customer.lastUpdate);
					customer.payment = customer.payment.map(payment => {
						payment.lastUpdate = GraphQLDateTime.parseValue(payment.lastUpdate);
						return payment;
					})
					return customer;
				})
				if (rental.staffId.managerStore != null) {
					rental.staffId.managerStore.lastUpdate = GraphQLDateTime.parseValue(rental.staffId.managerStore.lastUpdate);
					rental.staffId.managerStore.customer = rental.staffId.managerStore.customer.map(customer => {
						customer.lastUpdate = GraphQLDateTime.parseValue(customer.lastUpdate);
						customer.addressId.lastUpdate = GraphQLDateTime.parseValue(customer.addressId.lastUpdate);
						customer.addressId.cityId.lastUpdate = GraphQLDateTime.parseValue(customer.addressId.cityId.lastUpdate);
						customer.payment = customer.payment.map(payment => {
							payment.lastUpdate = GraphQLDateTime.parseValue(payment.lastUpdate);
							return payment;
						})
						return customer;
					})
					rental.staffId.managerStore.addressId.lastUpdate = GraphQLDateTime.parseValue(rental.staffId.managerStore.addressId.lastUpdate);
					rental.staffId.managerStore.addressId.cityId.lastUpdate = GraphQLDateTime.parseValue(rental.staffId.managerStore.addressId.cityId.lastUpdate);
					rental.staffId.managerStore.addressId.customer = rental.staffId.managerStore.addressId.customer.map(customer => {
						customer.lastUpdate = GraphQLDateTime.parseValue(customer.lastUpdate);
						customer.payment = customer.payment.map(payment => {
							payment.lastUpdate = GraphQLDateTime.parseValue(payment.lastUpdate);
							return payment;
						})
						return customer;
					})
				}
				return rental;
			})
			return inventory;
		})
		return filmCategory;
	})

	return category;
}

export function decodeCity(args: City): City {
	const city: any = cloneDeep(args);

	city.lastUpdate = GraphQLDateTime.parseValue(city.lastUpdate);
	city.address = city.address.map(address => {
		address.lastUpdate = GraphQLDateTime.parseValue(address.lastUpdate);
		address.customer = address.customer.map(customer => {
			customer.lastUpdate = GraphQLDateTime.parseValue(customer.lastUpdate);
			customer.storeId.lastUpdate = GraphQLDateTime.parseValue(customer.storeId.lastUpdate);
			customer.storeId.inventory = customer.storeId.inventory.map(inventory => {
				inventory.lastUpdate = GraphQLDateTime.parseValue(inventory.lastUpdate);
				inventory.filmId.description = GraphQLBlob.parseValue(inventory.filmId.description);
				inventory.filmId.lastUpdate = GraphQLDateTime.parseValue(inventory.filmId.lastUpdate);
				inventory.filmId.languageId.lastUpdate = GraphQLDateTime.parseValue(inventory.filmId.languageId.lastUpdate);
				if (inventory.filmId.originalLanguageId != null) {
					inventory.filmId.originalLanguageId.lastUpdate = GraphQLDateTime.parseValue(inventory.filmId.originalLanguageId.lastUpdate);
				}
				inventory.filmId.filmActor = inventory.filmId.filmActor.map(filmActor => {
					filmActor.lastUpdate = GraphQLDateTime.parseValue(filmActor.lastUpdate);
					filmActor.actorId.lastUpdate = GraphQLDateTime.parseValue(filmActor.actorId.lastUpdate);
					return filmActor;
				})
				inventory.filmId.filmCategory = inventory.filmId.filmCategory.map(filmCategory => {
					filmCategory.lastUpdate = GraphQLDateTime.parseValue(filmCategory.lastUpdate);
					filmCategory.categoryId.lastUpdate = GraphQLDateTime.parseValue(filmCategory.categoryId.lastUpdate);
					return filmCategory;
				})
				inventory.rental = inventory.rental.map(rental => {
					rental.lastUpdate = GraphQLDateTime.parseValue(rental.lastUpdate);
					rental.payment = rental.payment?.map(payment => {
						payment.lastUpdate = GraphQLDateTime.parseValue(payment.lastUpdate);
						payment.staffId.picture = GraphQLBlob.parseValue(payment.staffId.picture);
						payment.staffId.lastUpdate = GraphQLDateTime.parseValue(payment.staffId.lastUpdate);
						return payment;
					})
					rental.staffId.picture = GraphQLBlob.parseValue(rental.staffId.picture);
					rental.staffId.lastUpdate = GraphQLDateTime.parseValue(rental.staffId.lastUpdate);
					rental.staffId.payment = rental.staffId.payment.map(payment => {
						payment.lastUpdate = GraphQLDateTime.parseValue(payment.lastUpdate);
						return payment;
					})
					return rental;
				})
				return inventory;
			})
			customer.storeId.staff = customer.storeId.staff.map(staff => {
				staff.picture = GraphQLBlob.parseValue(staff.picture);
				staff.lastUpdate = GraphQLDateTime.parseValue(staff.lastUpdate);
				staff.payment = staff.payment.map(payment => {
					payment.lastUpdate = GraphQLDateTime.parseValue(payment.lastUpdate);
					if (payment.rentalId != null) {
						payment.rentalId.lastUpdate = GraphQLDateTime.parseValue(payment.rentalId.lastUpdate);
						payment.rentalId.inventoryId.lastUpdate = GraphQLDateTime.parseValue(payment.rentalId.inventoryId.lastUpdate);
						payment.rentalId.inventoryId.filmId.description = GraphQLBlob.parseValue(payment.rentalId.inventoryId.filmId.description);
						payment.rentalId.inventoryId.filmId.lastUpdate = GraphQLDateTime.parseValue(payment.rentalId.inventoryId.filmId.lastUpdate);
						payment.rentalId.inventoryId.filmId.languageId.lastUpdate = GraphQLDateTime.parseValue(payment.rentalId.inventoryId.filmId.languageId.lastUpdate);
						if (payment.rentalId.inventoryId.filmId.originalLanguageId != null) {
							payment.rentalId.inventoryId.filmId.originalLanguageId.lastUpdate = GraphQLDateTime.parseValue(payment.rentalId.inventoryId.filmId.originalLanguageId.lastUpdate);
						}
						payment.rentalId.inventoryId.filmId.filmActor = payment.rentalId.inventoryId.filmId.filmActor.map(filmActor => {
							filmActor.lastUpdate = GraphQLDateTime.parseValue(filmActor.lastUpdate);
							filmActor.actorId.lastUpdate = GraphQLDateTime.parseValue(filmActor.actorId.lastUpdate);
							return filmActor;
						})
						payment.rentalId.inventoryId.filmId.filmCategory = payment.rentalId.inventoryId.filmId.filmCategory.map(filmCategory => {
							filmCategory.lastUpdate = GraphQLDateTime.parseValue(filmCategory.lastUpdate);
							filmCategory.categoryId.lastUpdate = GraphQLDateTime.parseValue(filmCategory.categoryId.lastUpdate);
							return filmCategory;
						})
					}
					return payment;
				})
				staff.rental = staff.rental.map(rental => {
					rental.lastUpdate = GraphQLDateTime.parseValue(rental.lastUpdate);
					rental.payment = rental.payment?.map(payment => {
						payment.lastUpdate = GraphQLDateTime.parseValue(payment.lastUpdate);
						return payment;
					})
					rental.inventoryId.lastUpdate = GraphQLDateTime.parseValue(rental.inventoryId.lastUpdate);
					rental.inventoryId.filmId.description = GraphQLBlob.parseValue(rental.inventoryId.filmId.description);
					rental.inventoryId.filmId.lastUpdate = GraphQLDateTime.parseValue(rental.inventoryId.filmId.lastUpdate);
					rental.inventoryId.filmId.languageId.lastUpdate = GraphQLDateTime.parseValue(rental.inventoryId.filmId.languageId.lastUpdate);
					if (rental.inventoryId.filmId.originalLanguageId != null) {
						rental.inventoryId.filmId.originalLanguageId.lastUpdate = GraphQLDateTime.parseValue(rental.inventoryId.filmId.originalLanguageId.lastUpdate);
					}
					rental.inventoryId.filmId.filmActor = rental.inventoryId.filmId.filmActor.map(filmActor => {
						filmActor.lastUpdate = GraphQLDateTime.parseValue(filmActor.lastUpdate);
						filmActor.actorId.lastUpdate = GraphQLDateTime.parseValue(filmActor.actorId.lastUpdate);
						return filmActor;
					})
					rental.inventoryId.filmId.filmCategory = rental.inventoryId.filmId.filmCategory.map(filmCategory => {
						filmCategory.lastUpdate = GraphQLDateTime.parseValue(filmCategory.lastUpdate);
						filmCategory.categoryId.lastUpdate = GraphQLDateTime.parseValue(filmCategory.categoryId.lastUpdate);
						return filmCategory;
					})
					return rental;
				})
				return staff;
			})
			if (customer.storeId.managerStaffId != null) {
				customer.storeId.managerStaffId.picture = GraphQLBlob.parseValue(customer.storeId.managerStaffId.picture);
				customer.storeId.managerStaffId.lastUpdate = GraphQLDateTime.parseValue(customer.storeId.managerStaffId.lastUpdate);
				customer.storeId.managerStaffId.payment = customer.storeId.managerStaffId.payment.map(payment => {
					payment.lastUpdate = GraphQLDateTime.parseValue(payment.lastUpdate);
					if (payment.rentalId != null) {
						payment.rentalId.lastUpdate = GraphQLDateTime.parseValue(payment.rentalId.lastUpdate);
						payment.rentalId.inventoryId.lastUpdate = GraphQLDateTime.parseValue(payment.rentalId.inventoryId.lastUpdate);
						payment.rentalId.inventoryId.filmId.description = GraphQLBlob.parseValue(payment.rentalId.inventoryId.filmId.description);
						payment.rentalId.inventoryId.filmId.lastUpdate = GraphQLDateTime.parseValue(payment.rentalId.inventoryId.filmId.lastUpdate);
						payment.rentalId.inventoryId.filmId.languageId.lastUpdate = GraphQLDateTime.parseValue(payment.rentalId.inventoryId.filmId.languageId.lastUpdate);
						if (payment.rentalId.inventoryId.filmId.originalLanguageId != null) {
							payment.rentalId.inventoryId.filmId.originalLanguageId.lastUpdate = GraphQLDateTime.parseValue(payment.rentalId.inventoryId.filmId.originalLanguageId.lastUpdate);
						}
						payment.rentalId.inventoryId.filmId.filmActor = payment.rentalId.inventoryId.filmId.filmActor.map(filmActor => {
							filmActor.lastUpdate = GraphQLDateTime.parseValue(filmActor.lastUpdate);
							filmActor.actorId.lastUpdate = GraphQLDateTime.parseValue(filmActor.actorId.lastUpdate);
							return filmActor;
						})
						payment.rentalId.inventoryId.filmId.filmCategory = payment.rentalId.inventoryId.filmId.filmCategory.map(filmCategory => {
							filmCategory.lastUpdate = GraphQLDateTime.parseValue(filmCategory.lastUpdate);
							filmCategory.categoryId.lastUpdate = GraphQLDateTime.parseValue(filmCategory.categoryId.lastUpdate);
							return filmCategory;
						})
					}
					return payment;
				})
				customer.storeId.managerStaffId.rental = customer.storeId.managerStaffId.rental.map(rental => {
					rental.lastUpdate = GraphQLDateTime.parseValue(rental.lastUpdate);
					rental.payment = rental.payment?.map(payment => {
						payment.lastUpdate = GraphQLDateTime.parseValue(payment.lastUpdate);
						return payment;
					})
					rental.inventoryId.lastUpdate = GraphQLDateTime.parseValue(rental.inventoryId.lastUpdate);
					rental.inventoryId.filmId.description = GraphQLBlob.parseValue(rental.inventoryId.filmId.description);
					rental.inventoryId.filmId.lastUpdate = GraphQLDateTime.parseValue(rental.inventoryId.filmId.lastUpdate);
					rental.inventoryId.filmId.languageId.lastUpdate = GraphQLDateTime.parseValue(rental.inventoryId.filmId.languageId.lastUpdate);
					if (rental.inventoryId.filmId.originalLanguageId != null) {
						rental.inventoryId.filmId.originalLanguageId.lastUpdate = GraphQLDateTime.parseValue(rental.inventoryId.filmId.originalLanguageId.lastUpdate);
					}
					rental.inventoryId.filmId.filmActor = rental.inventoryId.filmId.filmActor.map(filmActor => {
						filmActor.lastUpdate = GraphQLDateTime.parseValue(filmActor.lastUpdate);
						filmActor.actorId.lastUpdate = GraphQLDateTime.parseValue(filmActor.actorId.lastUpdate);
						return filmActor;
					})
					rental.inventoryId.filmId.filmCategory = rental.inventoryId.filmId.filmCategory.map(filmCategory => {
						filmCategory.lastUpdate = GraphQLDateTime.parseValue(filmCategory.lastUpdate);
						filmCategory.categoryId.lastUpdate = GraphQLDateTime.parseValue(filmCategory.categoryId.lastUpdate);
						return filmCategory;
					})
					return rental;
				})
			}
			customer.payment = customer.payment.map(payment => {
				payment.lastUpdate = GraphQLDateTime.parseValue(payment.lastUpdate);
				if (payment.rentalId != null) {
					payment.rentalId.lastUpdate = GraphQLDateTime.parseValue(payment.rentalId.lastUpdate);
					payment.rentalId.inventoryId.lastUpdate = GraphQLDateTime.parseValue(payment.rentalId.inventoryId.lastUpdate);
					payment.rentalId.inventoryId.filmId.description = GraphQLBlob.parseValue(payment.rentalId.inventoryId.filmId.description);
					payment.rentalId.inventoryId.filmId.lastUpdate = GraphQLDateTime.parseValue(payment.rentalId.inventoryId.filmId.lastUpdate);
					payment.rentalId.inventoryId.filmId.languageId.lastUpdate = GraphQLDateTime.parseValue(payment.rentalId.inventoryId.filmId.languageId.lastUpdate);
					if (payment.rentalId.inventoryId.filmId.originalLanguageId != null) {
						payment.rentalId.inventoryId.filmId.originalLanguageId.lastUpdate = GraphQLDateTime.parseValue(payment.rentalId.inventoryId.filmId.originalLanguageId.lastUpdate);
					}
					payment.rentalId.inventoryId.filmId.filmActor = payment.rentalId.inventoryId.filmId.filmActor.map(filmActor => {
						filmActor.lastUpdate = GraphQLDateTime.parseValue(filmActor.lastUpdate);
						filmActor.actorId.lastUpdate = GraphQLDateTime.parseValue(filmActor.actorId.lastUpdate);
						return filmActor;
					})
					payment.rentalId.inventoryId.filmId.filmCategory = payment.rentalId.inventoryId.filmId.filmCategory.map(filmCategory => {
						filmCategory.lastUpdate = GraphQLDateTime.parseValue(filmCategory.lastUpdate);
						filmCategory.categoryId.lastUpdate = GraphQLDateTime.parseValue(filmCategory.categoryId.lastUpdate);
						return filmCategory;
					})
					payment.rentalId.inventoryId.storeId.lastUpdate = GraphQLDateTime.parseValue(payment.rentalId.inventoryId.storeId.lastUpdate);
					payment.rentalId.inventoryId.storeId.staff = payment.rentalId.inventoryId.storeId.staff.map(staff => {
						staff.picture = GraphQLBlob.parseValue(staff.picture);
						staff.lastUpdate = GraphQLDateTime.parseValue(staff.lastUpdate);
						return staff;
					})
					if (payment.rentalId.inventoryId.storeId.managerStaffId != null) {
						payment.rentalId.inventoryId.storeId.managerStaffId.picture = GraphQLBlob.parseValue(payment.rentalId.inventoryId.storeId.managerStaffId.picture);
						payment.rentalId.inventoryId.storeId.managerStaffId.lastUpdate = GraphQLDateTime.parseValue(payment.rentalId.inventoryId.storeId.managerStaffId.lastUpdate);
					}
					payment.rentalId.staffId.picture = GraphQLBlob.parseValue(payment.rentalId.staffId.picture);
					payment.rentalId.staffId.lastUpdate = GraphQLDateTime.parseValue(payment.rentalId.staffId.lastUpdate);
					payment.rentalId.staffId.storeId.lastUpdate = GraphQLDateTime.parseValue(payment.rentalId.staffId.storeId.lastUpdate);
					payment.rentalId.staffId.storeId.inventory = payment.rentalId.staffId.storeId.inventory.map(inventory => {
						inventory.lastUpdate = GraphQLDateTime.parseValue(inventory.lastUpdate);
						inventory.filmId.description = GraphQLBlob.parseValue(inventory.filmId.description);
						inventory.filmId.lastUpdate = GraphQLDateTime.parseValue(inventory.filmId.lastUpdate);
						inventory.filmId.languageId.lastUpdate = GraphQLDateTime.parseValue(inventory.filmId.languageId.lastUpdate);
						if (inventory.filmId.originalLanguageId != null) {
							inventory.filmId.originalLanguageId.lastUpdate = GraphQLDateTime.parseValue(inventory.filmId.originalLanguageId.lastUpdate);
						}
						inventory.filmId.filmActor = inventory.filmId.filmActor.map(filmActor => {
							filmActor.lastUpdate = GraphQLDateTime.parseValue(filmActor.lastUpdate);
							filmActor.actorId.lastUpdate = GraphQLDateTime.parseValue(filmActor.actorId.lastUpdate);
							return filmActor;
						})
						inventory.filmId.filmCategory = inventory.filmId.filmCategory.map(filmCategory => {
							filmCategory.lastUpdate = GraphQLDateTime.parseValue(filmCategory.lastUpdate);
							filmCategory.categoryId.lastUpdate = GraphQLDateTime.parseValue(filmCategory.categoryId.lastUpdate);
							return filmCategory;
						})
						return inventory;
					})
					if (payment.rentalId.staffId.managerStore != null) {
						payment.rentalId.staffId.managerStore.lastUpdate = GraphQLDateTime.parseValue(payment.rentalId.staffId.managerStore.lastUpdate);
						payment.rentalId.staffId.managerStore.inventory = payment.rentalId.staffId.managerStore.inventory.map(inventory => {
							inventory.lastUpdate = GraphQLDateTime.parseValue(inventory.lastUpdate);
							inventory.filmId.description = GraphQLBlob.parseValue(inventory.filmId.description);
							inventory.filmId.lastUpdate = GraphQLDateTime.parseValue(inventory.filmId.lastUpdate);
							inventory.filmId.languageId.lastUpdate = GraphQLDateTime.parseValue(inventory.filmId.languageId.lastUpdate);
							if (inventory.filmId.originalLanguageId != null) {
								inventory.filmId.originalLanguageId.lastUpdate = GraphQLDateTime.parseValue(inventory.filmId.originalLanguageId.lastUpdate);
							}
							inventory.filmId.filmActor = inventory.filmId.filmActor.map(filmActor => {
								filmActor.lastUpdate = GraphQLDateTime.parseValue(filmActor.lastUpdate);
								filmActor.actorId.lastUpdate = GraphQLDateTime.parseValue(filmActor.actorId.lastUpdate);
								return filmActor;
							})
							inventory.filmId.filmCategory = inventory.filmId.filmCategory.map(filmCategory => {
								filmCategory.lastUpdate = GraphQLDateTime.parseValue(filmCategory.lastUpdate);
								filmCategory.categoryId.lastUpdate = GraphQLDateTime.parseValue(filmCategory.categoryId.lastUpdate);
								return filmCategory;
							})
							return inventory;
						})
					}
				}
				payment.staffId.picture = GraphQLBlob.parseValue(payment.staffId.picture);
				payment.staffId.lastUpdate = GraphQLDateTime.parseValue(payment.staffId.lastUpdate);
				payment.staffId.rental = payment.staffId.rental.map(rental => {
					rental.lastUpdate = GraphQLDateTime.parseValue(rental.lastUpdate);
					rental.inventoryId.lastUpdate = GraphQLDateTime.parseValue(rental.inventoryId.lastUpdate);
					rental.inventoryId.filmId.description = GraphQLBlob.parseValue(rental.inventoryId.filmId.description);
					rental.inventoryId.filmId.lastUpdate = GraphQLDateTime.parseValue(rental.inventoryId.filmId.lastUpdate);
					rental.inventoryId.filmId.languageId.lastUpdate = GraphQLDateTime.parseValue(rental.inventoryId.filmId.languageId.lastUpdate);
					if (rental.inventoryId.filmId.originalLanguageId != null) {
						rental.inventoryId.filmId.originalLanguageId.lastUpdate = GraphQLDateTime.parseValue(rental.inventoryId.filmId.originalLanguageId.lastUpdate);
					}
					rental.inventoryId.filmId.filmActor = rental.inventoryId.filmId.filmActor.map(filmActor => {
						filmActor.lastUpdate = GraphQLDateTime.parseValue(filmActor.lastUpdate);
						filmActor.actorId.lastUpdate = GraphQLDateTime.parseValue(filmActor.actorId.lastUpdate);
						return filmActor;
					})
					rental.inventoryId.filmId.filmCategory = rental.inventoryId.filmId.filmCategory.map(filmCategory => {
						filmCategory.lastUpdate = GraphQLDateTime.parseValue(filmCategory.lastUpdate);
						filmCategory.categoryId.lastUpdate = GraphQLDateTime.parseValue(filmCategory.categoryId.lastUpdate);
						return filmCategory;
					})
					rental.inventoryId.storeId.lastUpdate = GraphQLDateTime.parseValue(rental.inventoryId.storeId.lastUpdate);
					return rental;
				})
				payment.staffId.storeId.lastUpdate = GraphQLDateTime.parseValue(payment.staffId.storeId.lastUpdate);
				payment.staffId.storeId.inventory = payment.staffId.storeId.inventory.map(inventory => {
					inventory.lastUpdate = GraphQLDateTime.parseValue(inventory.lastUpdate);
					inventory.filmId.description = GraphQLBlob.parseValue(inventory.filmId.description);
					inventory.filmId.lastUpdate = GraphQLDateTime.parseValue(inventory.filmId.lastUpdate);
					inventory.filmId.languageId.lastUpdate = GraphQLDateTime.parseValue(inventory.filmId.languageId.lastUpdate);
					if (inventory.filmId.originalLanguageId != null) {
						inventory.filmId.originalLanguageId.lastUpdate = GraphQLDateTime.parseValue(inventory.filmId.originalLanguageId.lastUpdate);
					}
					inventory.filmId.filmActor = inventory.filmId.filmActor.map(filmActor => {
						filmActor.lastUpdate = GraphQLDateTime.parseValue(filmActor.lastUpdate);
						filmActor.actorId.lastUpdate = GraphQLDateTime.parseValue(filmActor.actorId.lastUpdate);
						return filmActor;
					})
					inventory.filmId.filmCategory = inventory.filmId.filmCategory.map(filmCategory => {
						filmCategory.lastUpdate = GraphQLDateTime.parseValue(filmCategory.lastUpdate);
						filmCategory.categoryId.lastUpdate = GraphQLDateTime.parseValue(filmCategory.categoryId.lastUpdate);
						return filmCategory;
					})
					inventory.rental = inventory.rental.map(rental => {
						rental.lastUpdate = GraphQLDateTime.parseValue(rental.lastUpdate);
						return rental;
					})
					return inventory;
				})
				if (payment.staffId.managerStore != null) {
					payment.staffId.managerStore.lastUpdate = GraphQLDateTime.parseValue(payment.staffId.managerStore.lastUpdate);
					payment.staffId.managerStore.inventory = payment.staffId.managerStore.inventory.map(inventory => {
						inventory.lastUpdate = GraphQLDateTime.parseValue(inventory.lastUpdate);
						inventory.filmId.description = GraphQLBlob.parseValue(inventory.filmId.description);
						inventory.filmId.lastUpdate = GraphQLDateTime.parseValue(inventory.filmId.lastUpdate);
						inventory.filmId.languageId.lastUpdate = GraphQLDateTime.parseValue(inventory.filmId.languageId.lastUpdate);
						if (inventory.filmId.originalLanguageId != null) {
							inventory.filmId.originalLanguageId.lastUpdate = GraphQLDateTime.parseValue(inventory.filmId.originalLanguageId.lastUpdate);
						}
						inventory.filmId.filmActor = inventory.filmId.filmActor.map(filmActor => {
							filmActor.lastUpdate = GraphQLDateTime.parseValue(filmActor.lastUpdate);
							filmActor.actorId.lastUpdate = GraphQLDateTime.parseValue(filmActor.actorId.lastUpdate);
							return filmActor;
						})
						inventory.filmId.filmCategory = inventory.filmId.filmCategory.map(filmCategory => {
							filmCategory.lastUpdate = GraphQLDateTime.parseValue(filmCategory.lastUpdate);
							filmCategory.categoryId.lastUpdate = GraphQLDateTime.parseValue(filmCategory.categoryId.lastUpdate);
							return filmCategory;
						})
						inventory.rental = inventory.rental.map(rental => {
							rental.lastUpdate = GraphQLDateTime.parseValue(rental.lastUpdate);
							return rental;
						})
						return inventory;
					})
				}
				return payment;
			})
			customer.rental = customer.rental.map(rental => {
				rental.lastUpdate = GraphQLDateTime.parseValue(rental.lastUpdate);
				rental.payment = rental.payment?.map(payment => {
					payment.lastUpdate = GraphQLDateTime.parseValue(payment.lastUpdate);
					payment.staffId.picture = GraphQLBlob.parseValue(payment.staffId.picture);
					payment.staffId.lastUpdate = GraphQLDateTime.parseValue(payment.staffId.lastUpdate);
					payment.staffId.storeId.lastUpdate = GraphQLDateTime.parseValue(payment.staffId.storeId.lastUpdate);
					payment.staffId.storeId.inventory = payment.staffId.storeId.inventory.map(inventory => {
						inventory.lastUpdate = GraphQLDateTime.parseValue(inventory.lastUpdate);
						inventory.filmId.description = GraphQLBlob.parseValue(inventory.filmId.description);
						inventory.filmId.lastUpdate = GraphQLDateTime.parseValue(inventory.filmId.lastUpdate);
						inventory.filmId.languageId.lastUpdate = GraphQLDateTime.parseValue(inventory.filmId.languageId.lastUpdate);
						if (inventory.filmId.originalLanguageId != null) {
							inventory.filmId.originalLanguageId.lastUpdate = GraphQLDateTime.parseValue(inventory.filmId.originalLanguageId.lastUpdate);
						}
						inventory.filmId.filmActor = inventory.filmId.filmActor.map(filmActor => {
							filmActor.lastUpdate = GraphQLDateTime.parseValue(filmActor.lastUpdate);
							filmActor.actorId.lastUpdate = GraphQLDateTime.parseValue(filmActor.actorId.lastUpdate);
							return filmActor;
						})
						inventory.filmId.filmCategory = inventory.filmId.filmCategory.map(filmCategory => {
							filmCategory.lastUpdate = GraphQLDateTime.parseValue(filmCategory.lastUpdate);
							filmCategory.categoryId.lastUpdate = GraphQLDateTime.parseValue(filmCategory.categoryId.lastUpdate);
							return filmCategory;
						})
						return inventory;
					})
					if (payment.staffId.managerStore != null) {
						payment.staffId.managerStore.lastUpdate = GraphQLDateTime.parseValue(payment.staffId.managerStore.lastUpdate);
						payment.staffId.managerStore.inventory = payment.staffId.managerStore.inventory.map(inventory => {
							inventory.lastUpdate = GraphQLDateTime.parseValue(inventory.lastUpdate);
							inventory.filmId.description = GraphQLBlob.parseValue(inventory.filmId.description);
							inventory.filmId.lastUpdate = GraphQLDateTime.parseValue(inventory.filmId.lastUpdate);
							inventory.filmId.languageId.lastUpdate = GraphQLDateTime.parseValue(inventory.filmId.languageId.lastUpdate);
							if (inventory.filmId.originalLanguageId != null) {
								inventory.filmId.originalLanguageId.lastUpdate = GraphQLDateTime.parseValue(inventory.filmId.originalLanguageId.lastUpdate);
							}
							inventory.filmId.filmActor = inventory.filmId.filmActor.map(filmActor => {
								filmActor.lastUpdate = GraphQLDateTime.parseValue(filmActor.lastUpdate);
								filmActor.actorId.lastUpdate = GraphQLDateTime.parseValue(filmActor.actorId.lastUpdate);
								return filmActor;
							})
							inventory.filmId.filmCategory = inventory.filmId.filmCategory.map(filmCategory => {
								filmCategory.lastUpdate = GraphQLDateTime.parseValue(filmCategory.lastUpdate);
								filmCategory.categoryId.lastUpdate = GraphQLDateTime.parseValue(filmCategory.categoryId.lastUpdate);
								return filmCategory;
							})
							return inventory;
						})
					}
					return payment;
				})
				rental.inventoryId.lastUpdate = GraphQLDateTime.parseValue(rental.inventoryId.lastUpdate);
				rental.inventoryId.filmId.description = GraphQLBlob.parseValue(rental.inventoryId.filmId.description);
				rental.inventoryId.filmId.lastUpdate = GraphQLDateTime.parseValue(rental.inventoryId.filmId.lastUpdate);
				rental.inventoryId.filmId.languageId.lastUpdate = GraphQLDateTime.parseValue(rental.inventoryId.filmId.languageId.lastUpdate);
				if (rental.inventoryId.filmId.originalLanguageId != null) {
					rental.inventoryId.filmId.originalLanguageId.lastUpdate = GraphQLDateTime.parseValue(rental.inventoryId.filmId.originalLanguageId.lastUpdate);
				}
				rental.inventoryId.filmId.filmActor = rental.inventoryId.filmId.filmActor.map(filmActor => {
					filmActor.lastUpdate = GraphQLDateTime.parseValue(filmActor.lastUpdate);
					filmActor.actorId.lastUpdate = GraphQLDateTime.parseValue(filmActor.actorId.lastUpdate);
					return filmActor;
				})
				rental.inventoryId.filmId.filmCategory = rental.inventoryId.filmId.filmCategory.map(filmCategory => {
					filmCategory.lastUpdate = GraphQLDateTime.parseValue(filmCategory.lastUpdate);
					filmCategory.categoryId.lastUpdate = GraphQLDateTime.parseValue(filmCategory.categoryId.lastUpdate);
					return filmCategory;
				})
				rental.inventoryId.storeId.lastUpdate = GraphQLDateTime.parseValue(rental.inventoryId.storeId.lastUpdate);
				rental.inventoryId.storeId.staff = rental.inventoryId.storeId.staff.map(staff => {
					staff.picture = GraphQLBlob.parseValue(staff.picture);
					staff.lastUpdate = GraphQLDateTime.parseValue(staff.lastUpdate);
					staff.payment = staff.payment.map(payment => {
						payment.lastUpdate = GraphQLDateTime.parseValue(payment.lastUpdate);
						return payment;
					})
					return staff;
				})
				if (rental.inventoryId.storeId.managerStaffId != null) {
					rental.inventoryId.storeId.managerStaffId.picture = GraphQLBlob.parseValue(rental.inventoryId.storeId.managerStaffId.picture);
					rental.inventoryId.storeId.managerStaffId.lastUpdate = GraphQLDateTime.parseValue(rental.inventoryId.storeId.managerStaffId.lastUpdate);
					rental.inventoryId.storeId.managerStaffId.payment = rental.inventoryId.storeId.managerStaffId.payment.map(payment => {
						payment.lastUpdate = GraphQLDateTime.parseValue(payment.lastUpdate);
						return payment;
					})
				}
				rental.staffId.picture = GraphQLBlob.parseValue(rental.staffId.picture);
				rental.staffId.lastUpdate = GraphQLDateTime.parseValue(rental.staffId.lastUpdate);
				rental.staffId.payment = rental.staffId.payment.map(payment => {
					payment.lastUpdate = GraphQLDateTime.parseValue(payment.lastUpdate);
					return payment;
				})
				rental.staffId.storeId.lastUpdate = GraphQLDateTime.parseValue(rental.staffId.storeId.lastUpdate);
				rental.staffId.storeId.inventory = rental.staffId.storeId.inventory.map(inventory => {
					inventory.lastUpdate = GraphQLDateTime.parseValue(inventory.lastUpdate);
					inventory.filmId.description = GraphQLBlob.parseValue(inventory.filmId.description);
					inventory.filmId.lastUpdate = GraphQLDateTime.parseValue(inventory.filmId.lastUpdate);
					inventory.filmId.languageId.lastUpdate = GraphQLDateTime.parseValue(inventory.filmId.languageId.lastUpdate);
					if (inventory.filmId.originalLanguageId != null) {
						inventory.filmId.originalLanguageId.lastUpdate = GraphQLDateTime.parseValue(inventory.filmId.originalLanguageId.lastUpdate);
					}
					inventory.filmId.filmActor = inventory.filmId.filmActor.map(filmActor => {
						filmActor.lastUpdate = GraphQLDateTime.parseValue(filmActor.lastUpdate);
						filmActor.actorId.lastUpdate = GraphQLDateTime.parseValue(filmActor.actorId.lastUpdate);
						return filmActor;
					})
					inventory.filmId.filmCategory = inventory.filmId.filmCategory.map(filmCategory => {
						filmCategory.lastUpdate = GraphQLDateTime.parseValue(filmCategory.lastUpdate);
						filmCategory.categoryId.lastUpdate = GraphQLDateTime.parseValue(filmCategory.categoryId.lastUpdate);
						return filmCategory;
					})
					return inventory;
				})
				if (rental.staffId.managerStore != null) {
					rental.staffId.managerStore.lastUpdate = GraphQLDateTime.parseValue(rental.staffId.managerStore.lastUpdate);
					rental.staffId.managerStore.inventory = rental.staffId.managerStore.inventory.map(inventory => {
						inventory.lastUpdate = GraphQLDateTime.parseValue(inventory.lastUpdate);
						inventory.filmId.description = GraphQLBlob.parseValue(inventory.filmId.description);
						inventory.filmId.lastUpdate = GraphQLDateTime.parseValue(inventory.filmId.lastUpdate);
						inventory.filmId.languageId.lastUpdate = GraphQLDateTime.parseValue(inventory.filmId.languageId.lastUpdate);
						if (inventory.filmId.originalLanguageId != null) {
							inventory.filmId.originalLanguageId.lastUpdate = GraphQLDateTime.parseValue(inventory.filmId.originalLanguageId.lastUpdate);
						}
						inventory.filmId.filmActor = inventory.filmId.filmActor.map(filmActor => {
							filmActor.lastUpdate = GraphQLDateTime.parseValue(filmActor.lastUpdate);
							filmActor.actorId.lastUpdate = GraphQLDateTime.parseValue(filmActor.actorId.lastUpdate);
							return filmActor;
						})
						inventory.filmId.filmCategory = inventory.filmId.filmCategory.map(filmCategory => {
							filmCategory.lastUpdate = GraphQLDateTime.parseValue(filmCategory.lastUpdate);
							filmCategory.categoryId.lastUpdate = GraphQLDateTime.parseValue(filmCategory.categoryId.lastUpdate);
							return filmCategory;
						})
						return inventory;
					})
				}
				return rental;
			})
			return customer;
		})
		address.staff = address.staff.map(staff => {
			staff.picture = GraphQLBlob.parseValue(staff.picture);
			staff.lastUpdate = GraphQLDateTime.parseValue(staff.lastUpdate);
			staff.payment = staff.payment.map(payment => {
				payment.lastUpdate = GraphQLDateTime.parseValue(payment.lastUpdate);
				payment.customerId.lastUpdate = GraphQLDateTime.parseValue(payment.customerId.lastUpdate);
				payment.customerId.storeId.lastUpdate = GraphQLDateTime.parseValue(payment.customerId.storeId.lastUpdate);
				payment.customerId.storeId.inventory = payment.customerId.storeId.inventory.map(inventory => {
					inventory.lastUpdate = GraphQLDateTime.parseValue(inventory.lastUpdate);
					inventory.filmId.description = GraphQLBlob.parseValue(inventory.filmId.description);
					inventory.filmId.lastUpdate = GraphQLDateTime.parseValue(inventory.filmId.lastUpdate);
					inventory.filmId.languageId.lastUpdate = GraphQLDateTime.parseValue(inventory.filmId.languageId.lastUpdate);
					if (inventory.filmId.originalLanguageId != null) {
						inventory.filmId.originalLanguageId.lastUpdate = GraphQLDateTime.parseValue(inventory.filmId.originalLanguageId.lastUpdate);
					}
					inventory.filmId.filmActor = inventory.filmId.filmActor.map(filmActor => {
						filmActor.lastUpdate = GraphQLDateTime.parseValue(filmActor.lastUpdate);
						filmActor.actorId.lastUpdate = GraphQLDateTime.parseValue(filmActor.actorId.lastUpdate);
						return filmActor;
					})
					inventory.filmId.filmCategory = inventory.filmId.filmCategory.map(filmCategory => {
						filmCategory.lastUpdate = GraphQLDateTime.parseValue(filmCategory.lastUpdate);
						filmCategory.categoryId.lastUpdate = GraphQLDateTime.parseValue(filmCategory.categoryId.lastUpdate);
						return filmCategory;
					})
					inventory.rental = inventory.rental.map(rental => {
						rental.lastUpdate = GraphQLDateTime.parseValue(rental.lastUpdate);
						return rental;
					})
					return inventory;
				})
				payment.customerId.rental = payment.customerId.rental.map(rental => {
					rental.lastUpdate = GraphQLDateTime.parseValue(rental.lastUpdate);
					rental.inventoryId.lastUpdate = GraphQLDateTime.parseValue(rental.inventoryId.lastUpdate);
					rental.inventoryId.filmId.description = GraphQLBlob.parseValue(rental.inventoryId.filmId.description);
					rental.inventoryId.filmId.lastUpdate = GraphQLDateTime.parseValue(rental.inventoryId.filmId.lastUpdate);
					rental.inventoryId.filmId.languageId.lastUpdate = GraphQLDateTime.parseValue(rental.inventoryId.filmId.languageId.lastUpdate);
					if (rental.inventoryId.filmId.originalLanguageId != null) {
						rental.inventoryId.filmId.originalLanguageId.lastUpdate = GraphQLDateTime.parseValue(rental.inventoryId.filmId.originalLanguageId.lastUpdate);
					}
					rental.inventoryId.filmId.filmActor = rental.inventoryId.filmId.filmActor.map(filmActor => {
						filmActor.lastUpdate = GraphQLDateTime.parseValue(filmActor.lastUpdate);
						filmActor.actorId.lastUpdate = GraphQLDateTime.parseValue(filmActor.actorId.lastUpdate);
						return filmActor;
					})
					rental.inventoryId.filmId.filmCategory = rental.inventoryId.filmId.filmCategory.map(filmCategory => {
						filmCategory.lastUpdate = GraphQLDateTime.parseValue(filmCategory.lastUpdate);
						filmCategory.categoryId.lastUpdate = GraphQLDateTime.parseValue(filmCategory.categoryId.lastUpdate);
						return filmCategory;
					})
					rental.inventoryId.storeId.lastUpdate = GraphQLDateTime.parseValue(rental.inventoryId.storeId.lastUpdate);
					return rental;
				})
				if (payment.rentalId != null) {
					payment.rentalId.lastUpdate = GraphQLDateTime.parseValue(payment.rentalId.lastUpdate);
					payment.rentalId.customerId.lastUpdate = GraphQLDateTime.parseValue(payment.rentalId.customerId.lastUpdate);
					payment.rentalId.customerId.storeId.lastUpdate = GraphQLDateTime.parseValue(payment.rentalId.customerId.storeId.lastUpdate);
					payment.rentalId.customerId.storeId.inventory = payment.rentalId.customerId.storeId.inventory.map(inventory => {
						inventory.lastUpdate = GraphQLDateTime.parseValue(inventory.lastUpdate);
						inventory.filmId.description = GraphQLBlob.parseValue(inventory.filmId.description);
						inventory.filmId.lastUpdate = GraphQLDateTime.parseValue(inventory.filmId.lastUpdate);
						inventory.filmId.languageId.lastUpdate = GraphQLDateTime.parseValue(inventory.filmId.languageId.lastUpdate);
						if (inventory.filmId.originalLanguageId != null) {
							inventory.filmId.originalLanguageId.lastUpdate = GraphQLDateTime.parseValue(inventory.filmId.originalLanguageId.lastUpdate);
						}
						inventory.filmId.filmActor = inventory.filmId.filmActor.map(filmActor => {
							filmActor.lastUpdate = GraphQLDateTime.parseValue(filmActor.lastUpdate);
							filmActor.actorId.lastUpdate = GraphQLDateTime.parseValue(filmActor.actorId.lastUpdate);
							return filmActor;
						})
						inventory.filmId.filmCategory = inventory.filmId.filmCategory.map(filmCategory => {
							filmCategory.lastUpdate = GraphQLDateTime.parseValue(filmCategory.lastUpdate);
							filmCategory.categoryId.lastUpdate = GraphQLDateTime.parseValue(filmCategory.categoryId.lastUpdate);
							return filmCategory;
						})
						return inventory;
					})
					payment.rentalId.inventoryId.lastUpdate = GraphQLDateTime.parseValue(payment.rentalId.inventoryId.lastUpdate);
					payment.rentalId.inventoryId.filmId.description = GraphQLBlob.parseValue(payment.rentalId.inventoryId.filmId.description);
					payment.rentalId.inventoryId.filmId.lastUpdate = GraphQLDateTime.parseValue(payment.rentalId.inventoryId.filmId.lastUpdate);
					payment.rentalId.inventoryId.filmId.languageId.lastUpdate = GraphQLDateTime.parseValue(payment.rentalId.inventoryId.filmId.languageId.lastUpdate);
					if (payment.rentalId.inventoryId.filmId.originalLanguageId != null) {
						payment.rentalId.inventoryId.filmId.originalLanguageId.lastUpdate = GraphQLDateTime.parseValue(payment.rentalId.inventoryId.filmId.originalLanguageId.lastUpdate);
					}
					payment.rentalId.inventoryId.filmId.filmActor = payment.rentalId.inventoryId.filmId.filmActor.map(filmActor => {
						filmActor.lastUpdate = GraphQLDateTime.parseValue(filmActor.lastUpdate);
						filmActor.actorId.lastUpdate = GraphQLDateTime.parseValue(filmActor.actorId.lastUpdate);
						return filmActor;
					})
					payment.rentalId.inventoryId.filmId.filmCategory = payment.rentalId.inventoryId.filmId.filmCategory.map(filmCategory => {
						filmCategory.lastUpdate = GraphQLDateTime.parseValue(filmCategory.lastUpdate);
						filmCategory.categoryId.lastUpdate = GraphQLDateTime.parseValue(filmCategory.categoryId.lastUpdate);
						return filmCategory;
					})
					payment.rentalId.inventoryId.storeId.lastUpdate = GraphQLDateTime.parseValue(payment.rentalId.inventoryId.storeId.lastUpdate);
					payment.rentalId.inventoryId.storeId.customer = payment.rentalId.inventoryId.storeId.customer.map(customer => {
						customer.lastUpdate = GraphQLDateTime.parseValue(customer.lastUpdate);
						return customer;
					})
				}
				return payment;
			})
			staff.rental = staff.rental.map(rental => {
				rental.lastUpdate = GraphQLDateTime.parseValue(rental.lastUpdate);
				rental.payment = rental.payment?.map(payment => {
					payment.lastUpdate = GraphQLDateTime.parseValue(payment.lastUpdate);
					payment.customerId.lastUpdate = GraphQLDateTime.parseValue(payment.customerId.lastUpdate);
					payment.customerId.storeId.lastUpdate = GraphQLDateTime.parseValue(payment.customerId.storeId.lastUpdate);
					payment.customerId.storeId.inventory = payment.customerId.storeId.inventory.map(inventory => {
						inventory.lastUpdate = GraphQLDateTime.parseValue(inventory.lastUpdate);
						inventory.filmId.description = GraphQLBlob.parseValue(inventory.filmId.description);
						inventory.filmId.lastUpdate = GraphQLDateTime.parseValue(inventory.filmId.lastUpdate);
						inventory.filmId.languageId.lastUpdate = GraphQLDateTime.parseValue(inventory.filmId.languageId.lastUpdate);
						if (inventory.filmId.originalLanguageId != null) {
							inventory.filmId.originalLanguageId.lastUpdate = GraphQLDateTime.parseValue(inventory.filmId.originalLanguageId.lastUpdate);
						}
						inventory.filmId.filmActor = inventory.filmId.filmActor.map(filmActor => {
							filmActor.lastUpdate = GraphQLDateTime.parseValue(filmActor.lastUpdate);
							filmActor.actorId.lastUpdate = GraphQLDateTime.parseValue(filmActor.actorId.lastUpdate);
							return filmActor;
						})
						inventory.filmId.filmCategory = inventory.filmId.filmCategory.map(filmCategory => {
							filmCategory.lastUpdate = GraphQLDateTime.parseValue(filmCategory.lastUpdate);
							filmCategory.categoryId.lastUpdate = GraphQLDateTime.parseValue(filmCategory.categoryId.lastUpdate);
							return filmCategory;
						})
						return inventory;
					})
					return payment;
				})
				rental.customerId.lastUpdate = GraphQLDateTime.parseValue(rental.customerId.lastUpdate);
				rental.customerId.storeId.lastUpdate = GraphQLDateTime.parseValue(rental.customerId.storeId.lastUpdate);
				rental.customerId.storeId.inventory = rental.customerId.storeId.inventory.map(inventory => {
					inventory.lastUpdate = GraphQLDateTime.parseValue(inventory.lastUpdate);
					inventory.filmId.description = GraphQLBlob.parseValue(inventory.filmId.description);
					inventory.filmId.lastUpdate = GraphQLDateTime.parseValue(inventory.filmId.lastUpdate);
					inventory.filmId.languageId.lastUpdate = GraphQLDateTime.parseValue(inventory.filmId.languageId.lastUpdate);
					if (inventory.filmId.originalLanguageId != null) {
						inventory.filmId.originalLanguageId.lastUpdate = GraphQLDateTime.parseValue(inventory.filmId.originalLanguageId.lastUpdate);
					}
					inventory.filmId.filmActor = inventory.filmId.filmActor.map(filmActor => {
						filmActor.lastUpdate = GraphQLDateTime.parseValue(filmActor.lastUpdate);
						filmActor.actorId.lastUpdate = GraphQLDateTime.parseValue(filmActor.actorId.lastUpdate);
						return filmActor;
					})
					inventory.filmId.filmCategory = inventory.filmId.filmCategory.map(filmCategory => {
						filmCategory.lastUpdate = GraphQLDateTime.parseValue(filmCategory.lastUpdate);
						filmCategory.categoryId.lastUpdate = GraphQLDateTime.parseValue(filmCategory.categoryId.lastUpdate);
						return filmCategory;
					})
					return inventory;
				})
				rental.customerId.payment = rental.customerId.payment.map(payment => {
					payment.lastUpdate = GraphQLDateTime.parseValue(payment.lastUpdate);
					return payment;
				})
				rental.inventoryId.lastUpdate = GraphQLDateTime.parseValue(rental.inventoryId.lastUpdate);
				rental.inventoryId.filmId.description = GraphQLBlob.parseValue(rental.inventoryId.filmId.description);
				rental.inventoryId.filmId.lastUpdate = GraphQLDateTime.parseValue(rental.inventoryId.filmId.lastUpdate);
				rental.inventoryId.filmId.languageId.lastUpdate = GraphQLDateTime.parseValue(rental.inventoryId.filmId.languageId.lastUpdate);
				if (rental.inventoryId.filmId.originalLanguageId != null) {
					rental.inventoryId.filmId.originalLanguageId.lastUpdate = GraphQLDateTime.parseValue(rental.inventoryId.filmId.originalLanguageId.lastUpdate);
				}
				rental.inventoryId.filmId.filmActor = rental.inventoryId.filmId.filmActor.map(filmActor => {
					filmActor.lastUpdate = GraphQLDateTime.parseValue(filmActor.lastUpdate);
					filmActor.actorId.lastUpdate = GraphQLDateTime.parseValue(filmActor.actorId.lastUpdate);
					return filmActor;
				})
				rental.inventoryId.filmId.filmCategory = rental.inventoryId.filmId.filmCategory.map(filmCategory => {
					filmCategory.lastUpdate = GraphQLDateTime.parseValue(filmCategory.lastUpdate);
					filmCategory.categoryId.lastUpdate = GraphQLDateTime.parseValue(filmCategory.categoryId.lastUpdate);
					return filmCategory;
				})
				rental.inventoryId.storeId.lastUpdate = GraphQLDateTime.parseValue(rental.inventoryId.storeId.lastUpdate);
				rental.inventoryId.storeId.customer = rental.inventoryId.storeId.customer.map(customer => {
					customer.lastUpdate = GraphQLDateTime.parseValue(customer.lastUpdate);
					customer.payment = customer.payment.map(payment => {
						payment.lastUpdate = GraphQLDateTime.parseValue(payment.lastUpdate);
						return payment;
					})
					return customer;
				})
				return rental;
			})
			staff.storeId.lastUpdate = GraphQLDateTime.parseValue(staff.storeId.lastUpdate);
			staff.storeId.customer = staff.storeId.customer.map(customer => {
				customer.lastUpdate = GraphQLDateTime.parseValue(customer.lastUpdate);
				customer.payment = customer.payment.map(payment => {
					payment.lastUpdate = GraphQLDateTime.parseValue(payment.lastUpdate);
					if (payment.rentalId != null) {
						payment.rentalId.lastUpdate = GraphQLDateTime.parseValue(payment.rentalId.lastUpdate);
						payment.rentalId.inventoryId.lastUpdate = GraphQLDateTime.parseValue(payment.rentalId.inventoryId.lastUpdate);
						payment.rentalId.inventoryId.filmId.description = GraphQLBlob.parseValue(payment.rentalId.inventoryId.filmId.description);
						payment.rentalId.inventoryId.filmId.lastUpdate = GraphQLDateTime.parseValue(payment.rentalId.inventoryId.filmId.lastUpdate);
						payment.rentalId.inventoryId.filmId.languageId.lastUpdate = GraphQLDateTime.parseValue(payment.rentalId.inventoryId.filmId.languageId.lastUpdate);
						if (payment.rentalId.inventoryId.filmId.originalLanguageId != null) {
							payment.rentalId.inventoryId.filmId.originalLanguageId.lastUpdate = GraphQLDateTime.parseValue(payment.rentalId.inventoryId.filmId.originalLanguageId.lastUpdate);
						}
						payment.rentalId.inventoryId.filmId.filmActor = payment.rentalId.inventoryId.filmId.filmActor.map(filmActor => {
							filmActor.lastUpdate = GraphQLDateTime.parseValue(filmActor.lastUpdate);
							filmActor.actorId.lastUpdate = GraphQLDateTime.parseValue(filmActor.actorId.lastUpdate);
							return filmActor;
						})
						payment.rentalId.inventoryId.filmId.filmCategory = payment.rentalId.inventoryId.filmId.filmCategory.map(filmCategory => {
							filmCategory.lastUpdate = GraphQLDateTime.parseValue(filmCategory.lastUpdate);
							filmCategory.categoryId.lastUpdate = GraphQLDateTime.parseValue(filmCategory.categoryId.lastUpdate);
							return filmCategory;
						})
					}
					return payment;
				})
				customer.rental = customer.rental.map(rental => {
					rental.lastUpdate = GraphQLDateTime.parseValue(rental.lastUpdate);
					rental.payment = rental.payment?.map(payment => {
						payment.lastUpdate = GraphQLDateTime.parseValue(payment.lastUpdate);
						return payment;
					})
					rental.inventoryId.lastUpdate = GraphQLDateTime.parseValue(rental.inventoryId.lastUpdate);
					rental.inventoryId.filmId.description = GraphQLBlob.parseValue(rental.inventoryId.filmId.description);
					rental.inventoryId.filmId.lastUpdate = GraphQLDateTime.parseValue(rental.inventoryId.filmId.lastUpdate);
					rental.inventoryId.filmId.languageId.lastUpdate = GraphQLDateTime.parseValue(rental.inventoryId.filmId.languageId.lastUpdate);
					if (rental.inventoryId.filmId.originalLanguageId != null) {
						rental.inventoryId.filmId.originalLanguageId.lastUpdate = GraphQLDateTime.parseValue(rental.inventoryId.filmId.originalLanguageId.lastUpdate);
					}
					rental.inventoryId.filmId.filmActor = rental.inventoryId.filmId.filmActor.map(filmActor => {
						filmActor.lastUpdate = GraphQLDateTime.parseValue(filmActor.lastUpdate);
						filmActor.actorId.lastUpdate = GraphQLDateTime.parseValue(filmActor.actorId.lastUpdate);
						return filmActor;
					})
					rental.inventoryId.filmId.filmCategory = rental.inventoryId.filmId.filmCategory.map(filmCategory => {
						filmCategory.lastUpdate = GraphQLDateTime.parseValue(filmCategory.lastUpdate);
						filmCategory.categoryId.lastUpdate = GraphQLDateTime.parseValue(filmCategory.categoryId.lastUpdate);
						return filmCategory;
					})
					return rental;
				})
				return customer;
			})
			staff.storeId.inventory = staff.storeId.inventory.map(inventory => {
				inventory.lastUpdate = GraphQLDateTime.parseValue(inventory.lastUpdate);
				inventory.filmId.description = GraphQLBlob.parseValue(inventory.filmId.description);
				inventory.filmId.lastUpdate = GraphQLDateTime.parseValue(inventory.filmId.lastUpdate);
				inventory.filmId.languageId.lastUpdate = GraphQLDateTime.parseValue(inventory.filmId.languageId.lastUpdate);
				if (inventory.filmId.originalLanguageId != null) {
					inventory.filmId.originalLanguageId.lastUpdate = GraphQLDateTime.parseValue(inventory.filmId.originalLanguageId.lastUpdate);
				}
				inventory.filmId.filmActor = inventory.filmId.filmActor.map(filmActor => {
					filmActor.lastUpdate = GraphQLDateTime.parseValue(filmActor.lastUpdate);
					filmActor.actorId.lastUpdate = GraphQLDateTime.parseValue(filmActor.actorId.lastUpdate);
					return filmActor;
				})
				inventory.filmId.filmCategory = inventory.filmId.filmCategory.map(filmCategory => {
					filmCategory.lastUpdate = GraphQLDateTime.parseValue(filmCategory.lastUpdate);
					filmCategory.categoryId.lastUpdate = GraphQLDateTime.parseValue(filmCategory.categoryId.lastUpdate);
					return filmCategory;
				})
				inventory.rental = inventory.rental.map(rental => {
					rental.lastUpdate = GraphQLDateTime.parseValue(rental.lastUpdate);
					rental.payment = rental.payment?.map(payment => {
						payment.lastUpdate = GraphQLDateTime.parseValue(payment.lastUpdate);
						payment.customerId.lastUpdate = GraphQLDateTime.parseValue(payment.customerId.lastUpdate);
						return payment;
					})
					rental.customerId.lastUpdate = GraphQLDateTime.parseValue(rental.customerId.lastUpdate);
					rental.customerId.payment = rental.customerId.payment.map(payment => {
						payment.lastUpdate = GraphQLDateTime.parseValue(payment.lastUpdate);
						return payment;
					})
					return rental;
				})
				return inventory;
			})
			if (staff.managerStore != null) {
				staff.managerStore.lastUpdate = GraphQLDateTime.parseValue(staff.managerStore.lastUpdate);
				staff.managerStore.customer = staff.managerStore.customer.map(customer => {
					customer.lastUpdate = GraphQLDateTime.parseValue(customer.lastUpdate);
					customer.payment = customer.payment.map(payment => {
						payment.lastUpdate = GraphQLDateTime.parseValue(payment.lastUpdate);
						if (payment.rentalId != null) {
							payment.rentalId.lastUpdate = GraphQLDateTime.parseValue(payment.rentalId.lastUpdate);
							payment.rentalId.inventoryId.lastUpdate = GraphQLDateTime.parseValue(payment.rentalId.inventoryId.lastUpdate);
							payment.rentalId.inventoryId.filmId.description = GraphQLBlob.parseValue(payment.rentalId.inventoryId.filmId.description);
							payment.rentalId.inventoryId.filmId.lastUpdate = GraphQLDateTime.parseValue(payment.rentalId.inventoryId.filmId.lastUpdate);
							payment.rentalId.inventoryId.filmId.languageId.lastUpdate = GraphQLDateTime.parseValue(payment.rentalId.inventoryId.filmId.languageId.lastUpdate);
							if (payment.rentalId.inventoryId.filmId.originalLanguageId != null) {
								payment.rentalId.inventoryId.filmId.originalLanguageId.lastUpdate = GraphQLDateTime.parseValue(payment.rentalId.inventoryId.filmId.originalLanguageId.lastUpdate);
							}
							payment.rentalId.inventoryId.filmId.filmActor = payment.rentalId.inventoryId.filmId.filmActor.map(filmActor => {
								filmActor.lastUpdate = GraphQLDateTime.parseValue(filmActor.lastUpdate);
								filmActor.actorId.lastUpdate = GraphQLDateTime.parseValue(filmActor.actorId.lastUpdate);
								return filmActor;
							})
							payment.rentalId.inventoryId.filmId.filmCategory = payment.rentalId.inventoryId.filmId.filmCategory.map(filmCategory => {
								filmCategory.lastUpdate = GraphQLDateTime.parseValue(filmCategory.lastUpdate);
								filmCategory.categoryId.lastUpdate = GraphQLDateTime.parseValue(filmCategory.categoryId.lastUpdate);
								return filmCategory;
							})
						}
						return payment;
					})
					customer.rental = customer.rental.map(rental => {
						rental.lastUpdate = GraphQLDateTime.parseValue(rental.lastUpdate);
						rental.payment = rental.payment?.map(payment => {
							payment.lastUpdate = GraphQLDateTime.parseValue(payment.lastUpdate);
							return payment;
						})
						rental.inventoryId.lastUpdate = GraphQLDateTime.parseValue(rental.inventoryId.lastUpdate);
						rental.inventoryId.filmId.description = GraphQLBlob.parseValue(rental.inventoryId.filmId.description);
						rental.inventoryId.filmId.lastUpdate = GraphQLDateTime.parseValue(rental.inventoryId.filmId.lastUpdate);
						rental.inventoryId.filmId.languageId.lastUpdate = GraphQLDateTime.parseValue(rental.inventoryId.filmId.languageId.lastUpdate);
						if (rental.inventoryId.filmId.originalLanguageId != null) {
							rental.inventoryId.filmId.originalLanguageId.lastUpdate = GraphQLDateTime.parseValue(rental.inventoryId.filmId.originalLanguageId.lastUpdate);
						}
						rental.inventoryId.filmId.filmActor = rental.inventoryId.filmId.filmActor.map(filmActor => {
							filmActor.lastUpdate = GraphQLDateTime.parseValue(filmActor.lastUpdate);
							filmActor.actorId.lastUpdate = GraphQLDateTime.parseValue(filmActor.actorId.lastUpdate);
							return filmActor;
						})
						rental.inventoryId.filmId.filmCategory = rental.inventoryId.filmId.filmCategory.map(filmCategory => {
							filmCategory.lastUpdate = GraphQLDateTime.parseValue(filmCategory.lastUpdate);
							filmCategory.categoryId.lastUpdate = GraphQLDateTime.parseValue(filmCategory.categoryId.lastUpdate);
							return filmCategory;
						})
						return rental;
					})
					return customer;
				})
				staff.managerStore.inventory = staff.managerStore.inventory.map(inventory => {
					inventory.lastUpdate = GraphQLDateTime.parseValue(inventory.lastUpdate);
					inventory.filmId.description = GraphQLBlob.parseValue(inventory.filmId.description);
					inventory.filmId.lastUpdate = GraphQLDateTime.parseValue(inventory.filmId.lastUpdate);
					inventory.filmId.languageId.lastUpdate = GraphQLDateTime.parseValue(inventory.filmId.languageId.lastUpdate);
					if (inventory.filmId.originalLanguageId != null) {
						inventory.filmId.originalLanguageId.lastUpdate = GraphQLDateTime.parseValue(inventory.filmId.originalLanguageId.lastUpdate);
					}
					inventory.filmId.filmActor = inventory.filmId.filmActor.map(filmActor => {
						filmActor.lastUpdate = GraphQLDateTime.parseValue(filmActor.lastUpdate);
						filmActor.actorId.lastUpdate = GraphQLDateTime.parseValue(filmActor.actorId.lastUpdate);
						return filmActor;
					})
					inventory.filmId.filmCategory = inventory.filmId.filmCategory.map(filmCategory => {
						filmCategory.lastUpdate = GraphQLDateTime.parseValue(filmCategory.lastUpdate);
						filmCategory.categoryId.lastUpdate = GraphQLDateTime.parseValue(filmCategory.categoryId.lastUpdate);
						return filmCategory;
					})
					inventory.rental = inventory.rental.map(rental => {
						rental.lastUpdate = GraphQLDateTime.parseValue(rental.lastUpdate);
						rental.payment = rental.payment?.map(payment => {
							payment.lastUpdate = GraphQLDateTime.parseValue(payment.lastUpdate);
							payment.customerId.lastUpdate = GraphQLDateTime.parseValue(payment.customerId.lastUpdate);
							return payment;
						})
						rental.customerId.lastUpdate = GraphQLDateTime.parseValue(rental.customerId.lastUpdate);
						rental.customerId.payment = rental.customerId.payment.map(payment => {
							payment.lastUpdate = GraphQLDateTime.parseValue(payment.lastUpdate);
							return payment;
						})
						return rental;
					})
					return inventory;
				})
			}
			return staff;
		})
		address.store = address.store.map(store => {
			store.lastUpdate = GraphQLDateTime.parseValue(store.lastUpdate);
			store.customer = store.customer.map(customer => {
				customer.lastUpdate = GraphQLDateTime.parseValue(customer.lastUpdate);
				customer.payment = customer.payment.map(payment => {
					payment.lastUpdate = GraphQLDateTime.parseValue(payment.lastUpdate);
					if (payment.rentalId != null) {
						payment.rentalId.lastUpdate = GraphQLDateTime.parseValue(payment.rentalId.lastUpdate);
						payment.rentalId.inventoryId.lastUpdate = GraphQLDateTime.parseValue(payment.rentalId.inventoryId.lastUpdate);
						payment.rentalId.inventoryId.filmId.description = GraphQLBlob.parseValue(payment.rentalId.inventoryId.filmId.description);
						payment.rentalId.inventoryId.filmId.lastUpdate = GraphQLDateTime.parseValue(payment.rentalId.inventoryId.filmId.lastUpdate);
						payment.rentalId.inventoryId.filmId.languageId.lastUpdate = GraphQLDateTime.parseValue(payment.rentalId.inventoryId.filmId.languageId.lastUpdate);
						if (payment.rentalId.inventoryId.filmId.originalLanguageId != null) {
							payment.rentalId.inventoryId.filmId.originalLanguageId.lastUpdate = GraphQLDateTime.parseValue(payment.rentalId.inventoryId.filmId.originalLanguageId.lastUpdate);
						}
						payment.rentalId.inventoryId.filmId.filmActor = payment.rentalId.inventoryId.filmId.filmActor.map(filmActor => {
							filmActor.lastUpdate = GraphQLDateTime.parseValue(filmActor.lastUpdate);
							filmActor.actorId.lastUpdate = GraphQLDateTime.parseValue(filmActor.actorId.lastUpdate);
							return filmActor;
						})
						payment.rentalId.inventoryId.filmId.filmCategory = payment.rentalId.inventoryId.filmId.filmCategory.map(filmCategory => {
							filmCategory.lastUpdate = GraphQLDateTime.parseValue(filmCategory.lastUpdate);
							filmCategory.categoryId.lastUpdate = GraphQLDateTime.parseValue(filmCategory.categoryId.lastUpdate);
							return filmCategory;
						})
						payment.rentalId.staffId.picture = GraphQLBlob.parseValue(payment.rentalId.staffId.picture);
						payment.rentalId.staffId.lastUpdate = GraphQLDateTime.parseValue(payment.rentalId.staffId.lastUpdate);
					}
					payment.staffId.picture = GraphQLBlob.parseValue(payment.staffId.picture);
					payment.staffId.lastUpdate = GraphQLDateTime.parseValue(payment.staffId.lastUpdate);
					payment.staffId.rental = payment.staffId.rental.map(rental => {
						rental.lastUpdate = GraphQLDateTime.parseValue(rental.lastUpdate);
						rental.inventoryId.lastUpdate = GraphQLDateTime.parseValue(rental.inventoryId.lastUpdate);
						rental.inventoryId.filmId.description = GraphQLBlob.parseValue(rental.inventoryId.filmId.description);
						rental.inventoryId.filmId.lastUpdate = GraphQLDateTime.parseValue(rental.inventoryId.filmId.lastUpdate);
						rental.inventoryId.filmId.languageId.lastUpdate = GraphQLDateTime.parseValue(rental.inventoryId.filmId.languageId.lastUpdate);
						if (rental.inventoryId.filmId.originalLanguageId != null) {
							rental.inventoryId.filmId.originalLanguageId.lastUpdate = GraphQLDateTime.parseValue(rental.inventoryId.filmId.originalLanguageId.lastUpdate);
						}
						rental.inventoryId.filmId.filmActor = rental.inventoryId.filmId.filmActor.map(filmActor => {
							filmActor.lastUpdate = GraphQLDateTime.parseValue(filmActor.lastUpdate);
							filmActor.actorId.lastUpdate = GraphQLDateTime.parseValue(filmActor.actorId.lastUpdate);
							return filmActor;
						})
						rental.inventoryId.filmId.filmCategory = rental.inventoryId.filmId.filmCategory.map(filmCategory => {
							filmCategory.lastUpdate = GraphQLDateTime.parseValue(filmCategory.lastUpdate);
							filmCategory.categoryId.lastUpdate = GraphQLDateTime.parseValue(filmCategory.categoryId.lastUpdate);
							return filmCategory;
						})
						return rental;
					})
					return payment;
				})
				customer.rental = customer.rental.map(rental => {
					rental.lastUpdate = GraphQLDateTime.parseValue(rental.lastUpdate);
					rental.payment = rental.payment?.map(payment => {
						payment.lastUpdate = GraphQLDateTime.parseValue(payment.lastUpdate);
						payment.staffId.picture = GraphQLBlob.parseValue(payment.staffId.picture);
						payment.staffId.lastUpdate = GraphQLDateTime.parseValue(payment.staffId.lastUpdate);
						return payment;
					})
					rental.inventoryId.lastUpdate = GraphQLDateTime.parseValue(rental.inventoryId.lastUpdate);
					rental.inventoryId.filmId.description = GraphQLBlob.parseValue(rental.inventoryId.filmId.description);
					rental.inventoryId.filmId.lastUpdate = GraphQLDateTime.parseValue(rental.inventoryId.filmId.lastUpdate);
					rental.inventoryId.filmId.languageId.lastUpdate = GraphQLDateTime.parseValue(rental.inventoryId.filmId.languageId.lastUpdate);
					if (rental.inventoryId.filmId.originalLanguageId != null) {
						rental.inventoryId.filmId.originalLanguageId.lastUpdate = GraphQLDateTime.parseValue(rental.inventoryId.filmId.originalLanguageId.lastUpdate);
					}
					rental.inventoryId.filmId.filmActor = rental.inventoryId.filmId.filmActor.map(filmActor => {
						filmActor.lastUpdate = GraphQLDateTime.parseValue(filmActor.lastUpdate);
						filmActor.actorId.lastUpdate = GraphQLDateTime.parseValue(filmActor.actorId.lastUpdate);
						return filmActor;
					})
					rental.inventoryId.filmId.filmCategory = rental.inventoryId.filmId.filmCategory.map(filmCategory => {
						filmCategory.lastUpdate = GraphQLDateTime.parseValue(filmCategory.lastUpdate);
						filmCategory.categoryId.lastUpdate = GraphQLDateTime.parseValue(filmCategory.categoryId.lastUpdate);
						return filmCategory;
					})
					rental.staffId.picture = GraphQLBlob.parseValue(rental.staffId.picture);
					rental.staffId.lastUpdate = GraphQLDateTime.parseValue(rental.staffId.lastUpdate);
					rental.staffId.payment = rental.staffId.payment.map(payment => {
						payment.lastUpdate = GraphQLDateTime.parseValue(payment.lastUpdate);
						return payment;
					})
					return rental;
				})
				return customer;
			})
			store.inventory = store.inventory.map(inventory => {
				inventory.lastUpdate = GraphQLDateTime.parseValue(inventory.lastUpdate);
				inventory.filmId.description = GraphQLBlob.parseValue(inventory.filmId.description);
				inventory.filmId.lastUpdate = GraphQLDateTime.parseValue(inventory.filmId.lastUpdate);
				inventory.filmId.languageId.lastUpdate = GraphQLDateTime.parseValue(inventory.filmId.languageId.lastUpdate);
				if (inventory.filmId.originalLanguageId != null) {
					inventory.filmId.originalLanguageId.lastUpdate = GraphQLDateTime.parseValue(inventory.filmId.originalLanguageId.lastUpdate);
				}
				inventory.filmId.filmActor = inventory.filmId.filmActor.map(filmActor => {
					filmActor.lastUpdate = GraphQLDateTime.parseValue(filmActor.lastUpdate);
					filmActor.actorId.lastUpdate = GraphQLDateTime.parseValue(filmActor.actorId.lastUpdate);
					return filmActor;
				})
				inventory.filmId.filmCategory = inventory.filmId.filmCategory.map(filmCategory => {
					filmCategory.lastUpdate = GraphQLDateTime.parseValue(filmCategory.lastUpdate);
					filmCategory.categoryId.lastUpdate = GraphQLDateTime.parseValue(filmCategory.categoryId.lastUpdate);
					return filmCategory;
				})
				inventory.rental = inventory.rental.map(rental => {
					rental.lastUpdate = GraphQLDateTime.parseValue(rental.lastUpdate);
					rental.payment = rental.payment?.map(payment => {
						payment.lastUpdate = GraphQLDateTime.parseValue(payment.lastUpdate);
						payment.customerId.lastUpdate = GraphQLDateTime.parseValue(payment.customerId.lastUpdate);
						payment.staffId.picture = GraphQLBlob.parseValue(payment.staffId.picture);
						payment.staffId.lastUpdate = GraphQLDateTime.parseValue(payment.staffId.lastUpdate);
						return payment;
					})
					rental.customerId.lastUpdate = GraphQLDateTime.parseValue(rental.customerId.lastUpdate);
					rental.customerId.payment = rental.customerId.payment.map(payment => {
						payment.lastUpdate = GraphQLDateTime.parseValue(payment.lastUpdate);
						payment.staffId.picture = GraphQLBlob.parseValue(payment.staffId.picture);
						payment.staffId.lastUpdate = GraphQLDateTime.parseValue(payment.staffId.lastUpdate);
						return payment;
					})
					rental.staffId.picture = GraphQLBlob.parseValue(rental.staffId.picture);
					rental.staffId.lastUpdate = GraphQLDateTime.parseValue(rental.staffId.lastUpdate);
					rental.staffId.payment = rental.staffId.payment.map(payment => {
						payment.lastUpdate = GraphQLDateTime.parseValue(payment.lastUpdate);
						payment.customerId.lastUpdate = GraphQLDateTime.parseValue(payment.customerId.lastUpdate);
						return payment;
					})
					return rental;
				})
				return inventory;
			})
			store.staff = store.staff.map(staff => {
				staff.picture = GraphQLBlob.parseValue(staff.picture);
				staff.lastUpdate = GraphQLDateTime.parseValue(staff.lastUpdate);
				staff.payment = staff.payment.map(payment => {
					payment.lastUpdate = GraphQLDateTime.parseValue(payment.lastUpdate);
					payment.customerId.lastUpdate = GraphQLDateTime.parseValue(payment.customerId.lastUpdate);
					payment.customerId.rental = payment.customerId.rental.map(rental => {
						rental.lastUpdate = GraphQLDateTime.parseValue(rental.lastUpdate);
						rental.inventoryId.lastUpdate = GraphQLDateTime.parseValue(rental.inventoryId.lastUpdate);
						rental.inventoryId.filmId.description = GraphQLBlob.parseValue(rental.inventoryId.filmId.description);
						rental.inventoryId.filmId.lastUpdate = GraphQLDateTime.parseValue(rental.inventoryId.filmId.lastUpdate);
						rental.inventoryId.filmId.languageId.lastUpdate = GraphQLDateTime.parseValue(rental.inventoryId.filmId.languageId.lastUpdate);
						if (rental.inventoryId.filmId.originalLanguageId != null) {
							rental.inventoryId.filmId.originalLanguageId.lastUpdate = GraphQLDateTime.parseValue(rental.inventoryId.filmId.originalLanguageId.lastUpdate);
						}
						rental.inventoryId.filmId.filmActor = rental.inventoryId.filmId.filmActor.map(filmActor => {
							filmActor.lastUpdate = GraphQLDateTime.parseValue(filmActor.lastUpdate);
							filmActor.actorId.lastUpdate = GraphQLDateTime.parseValue(filmActor.actorId.lastUpdate);
							return filmActor;
						})
						rental.inventoryId.filmId.filmCategory = rental.inventoryId.filmId.filmCategory.map(filmCategory => {
							filmCategory.lastUpdate = GraphQLDateTime.parseValue(filmCategory.lastUpdate);
							filmCategory.categoryId.lastUpdate = GraphQLDateTime.parseValue(filmCategory.categoryId.lastUpdate);
							return filmCategory;
						})
						return rental;
					})
					if (payment.rentalId != null) {
						payment.rentalId.lastUpdate = GraphQLDateTime.parseValue(payment.rentalId.lastUpdate);
						payment.rentalId.customerId.lastUpdate = GraphQLDateTime.parseValue(payment.rentalId.customerId.lastUpdate);
						payment.rentalId.inventoryId.lastUpdate = GraphQLDateTime.parseValue(payment.rentalId.inventoryId.lastUpdate);
						payment.rentalId.inventoryId.filmId.description = GraphQLBlob.parseValue(payment.rentalId.inventoryId.filmId.description);
						payment.rentalId.inventoryId.filmId.lastUpdate = GraphQLDateTime.parseValue(payment.rentalId.inventoryId.filmId.lastUpdate);
						payment.rentalId.inventoryId.filmId.languageId.lastUpdate = GraphQLDateTime.parseValue(payment.rentalId.inventoryId.filmId.languageId.lastUpdate);
						if (payment.rentalId.inventoryId.filmId.originalLanguageId != null) {
							payment.rentalId.inventoryId.filmId.originalLanguageId.lastUpdate = GraphQLDateTime.parseValue(payment.rentalId.inventoryId.filmId.originalLanguageId.lastUpdate);
						}
						payment.rentalId.inventoryId.filmId.filmActor = payment.rentalId.inventoryId.filmId.filmActor.map(filmActor => {
							filmActor.lastUpdate = GraphQLDateTime.parseValue(filmActor.lastUpdate);
							filmActor.actorId.lastUpdate = GraphQLDateTime.parseValue(filmActor.actorId.lastUpdate);
							return filmActor;
						})
						payment.rentalId.inventoryId.filmId.filmCategory = payment.rentalId.inventoryId.filmId.filmCategory.map(filmCategory => {
							filmCategory.lastUpdate = GraphQLDateTime.parseValue(filmCategory.lastUpdate);
							filmCategory.categoryId.lastUpdate = GraphQLDateTime.parseValue(filmCategory.categoryId.lastUpdate);
							return filmCategory;
						})
					}
					return payment;
				})
				staff.rental = staff.rental.map(rental => {
					rental.lastUpdate = GraphQLDateTime.parseValue(rental.lastUpdate);
					rental.payment = rental.payment?.map(payment => {
						payment.lastUpdate = GraphQLDateTime.parseValue(payment.lastUpdate);
						payment.customerId.lastUpdate = GraphQLDateTime.parseValue(payment.customerId.lastUpdate);
						return payment;
					})
					rental.customerId.lastUpdate = GraphQLDateTime.parseValue(rental.customerId.lastUpdate);
					rental.customerId.payment = rental.customerId.payment.map(payment => {
						payment.lastUpdate = GraphQLDateTime.parseValue(payment.lastUpdate);
						return payment;
					})
					rental.inventoryId.lastUpdate = GraphQLDateTime.parseValue(rental.inventoryId.lastUpdate);
					rental.inventoryId.filmId.description = GraphQLBlob.parseValue(rental.inventoryId.filmId.description);
					rental.inventoryId.filmId.lastUpdate = GraphQLDateTime.parseValue(rental.inventoryId.filmId.lastUpdate);
					rental.inventoryId.filmId.languageId.lastUpdate = GraphQLDateTime.parseValue(rental.inventoryId.filmId.languageId.lastUpdate);
					if (rental.inventoryId.filmId.originalLanguageId != null) {
						rental.inventoryId.filmId.originalLanguageId.lastUpdate = GraphQLDateTime.parseValue(rental.inventoryId.filmId.originalLanguageId.lastUpdate);
					}
					rental.inventoryId.filmId.filmActor = rental.inventoryId.filmId.filmActor.map(filmActor => {
						filmActor.lastUpdate = GraphQLDateTime.parseValue(filmActor.lastUpdate);
						filmActor.actorId.lastUpdate = GraphQLDateTime.parseValue(filmActor.actorId.lastUpdate);
						return filmActor;
					})
					rental.inventoryId.filmId.filmCategory = rental.inventoryId.filmId.filmCategory.map(filmCategory => {
						filmCategory.lastUpdate = GraphQLDateTime.parseValue(filmCategory.lastUpdate);
						filmCategory.categoryId.lastUpdate = GraphQLDateTime.parseValue(filmCategory.categoryId.lastUpdate);
						return filmCategory;
					})
					return rental;
				})
				return staff;
			})
			if (store.managerStaffId != null) {
				store.managerStaffId.picture = GraphQLBlob.parseValue(store.managerStaffId.picture);
				store.managerStaffId.lastUpdate = GraphQLDateTime.parseValue(store.managerStaffId.lastUpdate);
				store.managerStaffId.payment = store.managerStaffId.payment.map(payment => {
					payment.lastUpdate = GraphQLDateTime.parseValue(payment.lastUpdate);
					payment.customerId.lastUpdate = GraphQLDateTime.parseValue(payment.customerId.lastUpdate);
					payment.customerId.rental = payment.customerId.rental.map(rental => {
						rental.lastUpdate = GraphQLDateTime.parseValue(rental.lastUpdate);
						rental.inventoryId.lastUpdate = GraphQLDateTime.parseValue(rental.inventoryId.lastUpdate);
						rental.inventoryId.filmId.description = GraphQLBlob.parseValue(rental.inventoryId.filmId.description);
						rental.inventoryId.filmId.lastUpdate = GraphQLDateTime.parseValue(rental.inventoryId.filmId.lastUpdate);
						rental.inventoryId.filmId.languageId.lastUpdate = GraphQLDateTime.parseValue(rental.inventoryId.filmId.languageId.lastUpdate);
						if (rental.inventoryId.filmId.originalLanguageId != null) {
							rental.inventoryId.filmId.originalLanguageId.lastUpdate = GraphQLDateTime.parseValue(rental.inventoryId.filmId.originalLanguageId.lastUpdate);
						}
						rental.inventoryId.filmId.filmActor = rental.inventoryId.filmId.filmActor.map(filmActor => {
							filmActor.lastUpdate = GraphQLDateTime.parseValue(filmActor.lastUpdate);
							filmActor.actorId.lastUpdate = GraphQLDateTime.parseValue(filmActor.actorId.lastUpdate);
							return filmActor;
						})
						rental.inventoryId.filmId.filmCategory = rental.inventoryId.filmId.filmCategory.map(filmCategory => {
							filmCategory.lastUpdate = GraphQLDateTime.parseValue(filmCategory.lastUpdate);
							filmCategory.categoryId.lastUpdate = GraphQLDateTime.parseValue(filmCategory.categoryId.lastUpdate);
							return filmCategory;
						})
						return rental;
					})
					if (payment.rentalId != null) {
						payment.rentalId.lastUpdate = GraphQLDateTime.parseValue(payment.rentalId.lastUpdate);
						payment.rentalId.customerId.lastUpdate = GraphQLDateTime.parseValue(payment.rentalId.customerId.lastUpdate);
						payment.rentalId.inventoryId.lastUpdate = GraphQLDateTime.parseValue(payment.rentalId.inventoryId.lastUpdate);
						payment.rentalId.inventoryId.filmId.description = GraphQLBlob.parseValue(payment.rentalId.inventoryId.filmId.description);
						payment.rentalId.inventoryId.filmId.lastUpdate = GraphQLDateTime.parseValue(payment.rentalId.inventoryId.filmId.lastUpdate);
						payment.rentalId.inventoryId.filmId.languageId.lastUpdate = GraphQLDateTime.parseValue(payment.rentalId.inventoryId.filmId.languageId.lastUpdate);
						if (payment.rentalId.inventoryId.filmId.originalLanguageId != null) {
							payment.rentalId.inventoryId.filmId.originalLanguageId.lastUpdate = GraphQLDateTime.parseValue(payment.rentalId.inventoryId.filmId.originalLanguageId.lastUpdate);
						}
						payment.rentalId.inventoryId.filmId.filmActor = payment.rentalId.inventoryId.filmId.filmActor.map(filmActor => {
							filmActor.lastUpdate = GraphQLDateTime.parseValue(filmActor.lastUpdate);
							filmActor.actorId.lastUpdate = GraphQLDateTime.parseValue(filmActor.actorId.lastUpdate);
							return filmActor;
						})
						payment.rentalId.inventoryId.filmId.filmCategory = payment.rentalId.inventoryId.filmId.filmCategory.map(filmCategory => {
							filmCategory.lastUpdate = GraphQLDateTime.parseValue(filmCategory.lastUpdate);
							filmCategory.categoryId.lastUpdate = GraphQLDateTime.parseValue(filmCategory.categoryId.lastUpdate);
							return filmCategory;
						})
					}
					return payment;
				})
				store.managerStaffId.rental = store.managerStaffId.rental.map(rental => {
					rental.lastUpdate = GraphQLDateTime.parseValue(rental.lastUpdate);
					rental.payment = rental.payment?.map(payment => {
						payment.lastUpdate = GraphQLDateTime.parseValue(payment.lastUpdate);
						payment.customerId.lastUpdate = GraphQLDateTime.parseValue(payment.customerId.lastUpdate);
						return payment;
					})
					rental.customerId.lastUpdate = GraphQLDateTime.parseValue(rental.customerId.lastUpdate);
					rental.customerId.payment = rental.customerId.payment.map(payment => {
						payment.lastUpdate = GraphQLDateTime.parseValue(payment.lastUpdate);
						return payment;
					})
					rental.inventoryId.lastUpdate = GraphQLDateTime.parseValue(rental.inventoryId.lastUpdate);
					rental.inventoryId.filmId.description = GraphQLBlob.parseValue(rental.inventoryId.filmId.description);
					rental.inventoryId.filmId.lastUpdate = GraphQLDateTime.parseValue(rental.inventoryId.filmId.lastUpdate);
					rental.inventoryId.filmId.languageId.lastUpdate = GraphQLDateTime.parseValue(rental.inventoryId.filmId.languageId.lastUpdate);
					if (rental.inventoryId.filmId.originalLanguageId != null) {
						rental.inventoryId.filmId.originalLanguageId.lastUpdate = GraphQLDateTime.parseValue(rental.inventoryId.filmId.originalLanguageId.lastUpdate);
					}
					rental.inventoryId.filmId.filmActor = rental.inventoryId.filmId.filmActor.map(filmActor => {
						filmActor.lastUpdate = GraphQLDateTime.parseValue(filmActor.lastUpdate);
						filmActor.actorId.lastUpdate = GraphQLDateTime.parseValue(filmActor.actorId.lastUpdate);
						return filmActor;
					})
					rental.inventoryId.filmId.filmCategory = rental.inventoryId.filmId.filmCategory.map(filmCategory => {
						filmCategory.lastUpdate = GraphQLDateTime.parseValue(filmCategory.lastUpdate);
						filmCategory.categoryId.lastUpdate = GraphQLDateTime.parseValue(filmCategory.categoryId.lastUpdate);
						return filmCategory;
					})
					return rental;
				})
			}
			return store;
		})
		return address;
	})

	return city;
}

export function decodeCountry(args: Country): Country {
	const country: any = cloneDeep(args);

	country.city = country.city.map(city => {
		city.lastUpdate = GraphQLDateTime.parseValue(city.lastUpdate);
		city.address = city.address.map(address => {
			address.lastUpdate = GraphQLDateTime.parseValue(address.lastUpdate);
			address.customer = address.customer.map(customer => {
				customer.lastUpdate = GraphQLDateTime.parseValue(customer.lastUpdate);
				customer.storeId.lastUpdate = GraphQLDateTime.parseValue(customer.storeId.lastUpdate);
				customer.storeId.inventory = customer.storeId.inventory.map(inventory => {
					inventory.lastUpdate = GraphQLDateTime.parseValue(inventory.lastUpdate);
					inventory.filmId.description = GraphQLBlob.parseValue(inventory.filmId.description);
					inventory.filmId.lastUpdate = GraphQLDateTime.parseValue(inventory.filmId.lastUpdate);
					inventory.filmId.languageId.lastUpdate = GraphQLDateTime.parseValue(inventory.filmId.languageId.lastUpdate);
					if (inventory.filmId.originalLanguageId != null) {
						inventory.filmId.originalLanguageId.lastUpdate = GraphQLDateTime.parseValue(inventory.filmId.originalLanguageId.lastUpdate);
					}
					inventory.filmId.filmActor = inventory.filmId.filmActor.map(filmActor => {
						filmActor.lastUpdate = GraphQLDateTime.parseValue(filmActor.lastUpdate);
						filmActor.actorId.lastUpdate = GraphQLDateTime.parseValue(filmActor.actorId.lastUpdate);
						return filmActor;
					})
					inventory.filmId.filmCategory = inventory.filmId.filmCategory.map(filmCategory => {
						filmCategory.lastUpdate = GraphQLDateTime.parseValue(filmCategory.lastUpdate);
						filmCategory.categoryId.lastUpdate = GraphQLDateTime.parseValue(filmCategory.categoryId.lastUpdate);
						return filmCategory;
					})
					inventory.rental = inventory.rental.map(rental => {
						rental.lastUpdate = GraphQLDateTime.parseValue(rental.lastUpdate);
						rental.payment = rental.payment?.map(payment => {
							payment.lastUpdate = GraphQLDateTime.parseValue(payment.lastUpdate);
							payment.staffId.picture = GraphQLBlob.parseValue(payment.staffId.picture);
							payment.staffId.lastUpdate = GraphQLDateTime.parseValue(payment.staffId.lastUpdate);
							return payment;
						})
						rental.staffId.picture = GraphQLBlob.parseValue(rental.staffId.picture);
						rental.staffId.lastUpdate = GraphQLDateTime.parseValue(rental.staffId.lastUpdate);
						rental.staffId.payment = rental.staffId.payment.map(payment => {
							payment.lastUpdate = GraphQLDateTime.parseValue(payment.lastUpdate);
							return payment;
						})
						return rental;
					})
					return inventory;
				})
				customer.storeId.staff = customer.storeId.staff.map(staff => {
					staff.picture = GraphQLBlob.parseValue(staff.picture);
					staff.lastUpdate = GraphQLDateTime.parseValue(staff.lastUpdate);
					staff.payment = staff.payment.map(payment => {
						payment.lastUpdate = GraphQLDateTime.parseValue(payment.lastUpdate);
						if (payment.rentalId != null) {
							payment.rentalId.lastUpdate = GraphQLDateTime.parseValue(payment.rentalId.lastUpdate);
							payment.rentalId.inventoryId.lastUpdate = GraphQLDateTime.parseValue(payment.rentalId.inventoryId.lastUpdate);
							payment.rentalId.inventoryId.filmId.description = GraphQLBlob.parseValue(payment.rentalId.inventoryId.filmId.description);
							payment.rentalId.inventoryId.filmId.lastUpdate = GraphQLDateTime.parseValue(payment.rentalId.inventoryId.filmId.lastUpdate);
							payment.rentalId.inventoryId.filmId.languageId.lastUpdate = GraphQLDateTime.parseValue(payment.rentalId.inventoryId.filmId.languageId.lastUpdate);
							if (payment.rentalId.inventoryId.filmId.originalLanguageId != null) {
								payment.rentalId.inventoryId.filmId.originalLanguageId.lastUpdate = GraphQLDateTime.parseValue(payment.rentalId.inventoryId.filmId.originalLanguageId.lastUpdate);
							}
							payment.rentalId.inventoryId.filmId.filmActor = payment.rentalId.inventoryId.filmId.filmActor.map(filmActor => {
								filmActor.lastUpdate = GraphQLDateTime.parseValue(filmActor.lastUpdate);
								filmActor.actorId.lastUpdate = GraphQLDateTime.parseValue(filmActor.actorId.lastUpdate);
								return filmActor;
							})
							payment.rentalId.inventoryId.filmId.filmCategory = payment.rentalId.inventoryId.filmId.filmCategory.map(filmCategory => {
								filmCategory.lastUpdate = GraphQLDateTime.parseValue(filmCategory.lastUpdate);
								filmCategory.categoryId.lastUpdate = GraphQLDateTime.parseValue(filmCategory.categoryId.lastUpdate);
								return filmCategory;
							})
						}
						return payment;
					})
					staff.rental = staff.rental.map(rental => {
						rental.lastUpdate = GraphQLDateTime.parseValue(rental.lastUpdate);
						rental.payment = rental.payment?.map(payment => {
							payment.lastUpdate = GraphQLDateTime.parseValue(payment.lastUpdate);
							return payment;
						})
						rental.inventoryId.lastUpdate = GraphQLDateTime.parseValue(rental.inventoryId.lastUpdate);
						rental.inventoryId.filmId.description = GraphQLBlob.parseValue(rental.inventoryId.filmId.description);
						rental.inventoryId.filmId.lastUpdate = GraphQLDateTime.parseValue(rental.inventoryId.filmId.lastUpdate);
						rental.inventoryId.filmId.languageId.lastUpdate = GraphQLDateTime.parseValue(rental.inventoryId.filmId.languageId.lastUpdate);
						if (rental.inventoryId.filmId.originalLanguageId != null) {
							rental.inventoryId.filmId.originalLanguageId.lastUpdate = GraphQLDateTime.parseValue(rental.inventoryId.filmId.originalLanguageId.lastUpdate);
						}
						rental.inventoryId.filmId.filmActor = rental.inventoryId.filmId.filmActor.map(filmActor => {
							filmActor.lastUpdate = GraphQLDateTime.parseValue(filmActor.lastUpdate);
							filmActor.actorId.lastUpdate = GraphQLDateTime.parseValue(filmActor.actorId.lastUpdate);
							return filmActor;
						})
						rental.inventoryId.filmId.filmCategory = rental.inventoryId.filmId.filmCategory.map(filmCategory => {
							filmCategory.lastUpdate = GraphQLDateTime.parseValue(filmCategory.lastUpdate);
							filmCategory.categoryId.lastUpdate = GraphQLDateTime.parseValue(filmCategory.categoryId.lastUpdate);
							return filmCategory;
						})
						return rental;
					})
					return staff;
				})
				if (customer.storeId.managerStaffId != null) {
					customer.storeId.managerStaffId.picture = GraphQLBlob.parseValue(customer.storeId.managerStaffId.picture);
					customer.storeId.managerStaffId.lastUpdate = GraphQLDateTime.parseValue(customer.storeId.managerStaffId.lastUpdate);
					customer.storeId.managerStaffId.payment = customer.storeId.managerStaffId.payment.map(payment => {
						payment.lastUpdate = GraphQLDateTime.parseValue(payment.lastUpdate);
						if (payment.rentalId != null) {
							payment.rentalId.lastUpdate = GraphQLDateTime.parseValue(payment.rentalId.lastUpdate);
							payment.rentalId.inventoryId.lastUpdate = GraphQLDateTime.parseValue(payment.rentalId.inventoryId.lastUpdate);
							payment.rentalId.inventoryId.filmId.description = GraphQLBlob.parseValue(payment.rentalId.inventoryId.filmId.description);
							payment.rentalId.inventoryId.filmId.lastUpdate = GraphQLDateTime.parseValue(payment.rentalId.inventoryId.filmId.lastUpdate);
							payment.rentalId.inventoryId.filmId.languageId.lastUpdate = GraphQLDateTime.parseValue(payment.rentalId.inventoryId.filmId.languageId.lastUpdate);
							if (payment.rentalId.inventoryId.filmId.originalLanguageId != null) {
								payment.rentalId.inventoryId.filmId.originalLanguageId.lastUpdate = GraphQLDateTime.parseValue(payment.rentalId.inventoryId.filmId.originalLanguageId.lastUpdate);
							}
							payment.rentalId.inventoryId.filmId.filmActor = payment.rentalId.inventoryId.filmId.filmActor.map(filmActor => {
								filmActor.lastUpdate = GraphQLDateTime.parseValue(filmActor.lastUpdate);
								filmActor.actorId.lastUpdate = GraphQLDateTime.parseValue(filmActor.actorId.lastUpdate);
								return filmActor;
							})
							payment.rentalId.inventoryId.filmId.filmCategory = payment.rentalId.inventoryId.filmId.filmCategory.map(filmCategory => {
								filmCategory.lastUpdate = GraphQLDateTime.parseValue(filmCategory.lastUpdate);
								filmCategory.categoryId.lastUpdate = GraphQLDateTime.parseValue(filmCategory.categoryId.lastUpdate);
								return filmCategory;
							})
						}
						return payment;
					})
					customer.storeId.managerStaffId.rental = customer.storeId.managerStaffId.rental.map(rental => {
						rental.lastUpdate = GraphQLDateTime.parseValue(rental.lastUpdate);
						rental.payment = rental.payment?.map(payment => {
							payment.lastUpdate = GraphQLDateTime.parseValue(payment.lastUpdate);
							return payment;
						})
						rental.inventoryId.lastUpdate = GraphQLDateTime.parseValue(rental.inventoryId.lastUpdate);
						rental.inventoryId.filmId.description = GraphQLBlob.parseValue(rental.inventoryId.filmId.description);
						rental.inventoryId.filmId.lastUpdate = GraphQLDateTime.parseValue(rental.inventoryId.filmId.lastUpdate);
						rental.inventoryId.filmId.languageId.lastUpdate = GraphQLDateTime.parseValue(rental.inventoryId.filmId.languageId.lastUpdate);
						if (rental.inventoryId.filmId.originalLanguageId != null) {
							rental.inventoryId.filmId.originalLanguageId.lastUpdate = GraphQLDateTime.parseValue(rental.inventoryId.filmId.originalLanguageId.lastUpdate);
						}
						rental.inventoryId.filmId.filmActor = rental.inventoryId.filmId.filmActor.map(filmActor => {
							filmActor.lastUpdate = GraphQLDateTime.parseValue(filmActor.lastUpdate);
							filmActor.actorId.lastUpdate = GraphQLDateTime.parseValue(filmActor.actorId.lastUpdate);
							return filmActor;
						})
						rental.inventoryId.filmId.filmCategory = rental.inventoryId.filmId.filmCategory.map(filmCategory => {
							filmCategory.lastUpdate = GraphQLDateTime.parseValue(filmCategory.lastUpdate);
							filmCategory.categoryId.lastUpdate = GraphQLDateTime.parseValue(filmCategory.categoryId.lastUpdate);
							return filmCategory;
						})
						return rental;
					})
				}
				customer.payment = customer.payment.map(payment => {
					payment.lastUpdate = GraphQLDateTime.parseValue(payment.lastUpdate);
					if (payment.rentalId != null) {
						payment.rentalId.lastUpdate = GraphQLDateTime.parseValue(payment.rentalId.lastUpdate);
						payment.rentalId.inventoryId.lastUpdate = GraphQLDateTime.parseValue(payment.rentalId.inventoryId.lastUpdate);
						payment.rentalId.inventoryId.filmId.description = GraphQLBlob.parseValue(payment.rentalId.inventoryId.filmId.description);
						payment.rentalId.inventoryId.filmId.lastUpdate = GraphQLDateTime.parseValue(payment.rentalId.inventoryId.filmId.lastUpdate);
						payment.rentalId.inventoryId.filmId.languageId.lastUpdate = GraphQLDateTime.parseValue(payment.rentalId.inventoryId.filmId.languageId.lastUpdate);
						if (payment.rentalId.inventoryId.filmId.originalLanguageId != null) {
							payment.rentalId.inventoryId.filmId.originalLanguageId.lastUpdate = GraphQLDateTime.parseValue(payment.rentalId.inventoryId.filmId.originalLanguageId.lastUpdate);
						}
						payment.rentalId.inventoryId.filmId.filmActor = payment.rentalId.inventoryId.filmId.filmActor.map(filmActor => {
							filmActor.lastUpdate = GraphQLDateTime.parseValue(filmActor.lastUpdate);
							filmActor.actorId.lastUpdate = GraphQLDateTime.parseValue(filmActor.actorId.lastUpdate);
							return filmActor;
						})
						payment.rentalId.inventoryId.filmId.filmCategory = payment.rentalId.inventoryId.filmId.filmCategory.map(filmCategory => {
							filmCategory.lastUpdate = GraphQLDateTime.parseValue(filmCategory.lastUpdate);
							filmCategory.categoryId.lastUpdate = GraphQLDateTime.parseValue(filmCategory.categoryId.lastUpdate);
							return filmCategory;
						})
						payment.rentalId.inventoryId.storeId.lastUpdate = GraphQLDateTime.parseValue(payment.rentalId.inventoryId.storeId.lastUpdate);
						payment.rentalId.inventoryId.storeId.staff = payment.rentalId.inventoryId.storeId.staff.map(staff => {
							staff.picture = GraphQLBlob.parseValue(staff.picture);
							staff.lastUpdate = GraphQLDateTime.parseValue(staff.lastUpdate);
							return staff;
						})
						if (payment.rentalId.inventoryId.storeId.managerStaffId != null) {
							payment.rentalId.inventoryId.storeId.managerStaffId.picture = GraphQLBlob.parseValue(payment.rentalId.inventoryId.storeId.managerStaffId.picture);
							payment.rentalId.inventoryId.storeId.managerStaffId.lastUpdate = GraphQLDateTime.parseValue(payment.rentalId.inventoryId.storeId.managerStaffId.lastUpdate);
						}
						payment.rentalId.staffId.picture = GraphQLBlob.parseValue(payment.rentalId.staffId.picture);
						payment.rentalId.staffId.lastUpdate = GraphQLDateTime.parseValue(payment.rentalId.staffId.lastUpdate);
						payment.rentalId.staffId.storeId.lastUpdate = GraphQLDateTime.parseValue(payment.rentalId.staffId.storeId.lastUpdate);
						payment.rentalId.staffId.storeId.inventory = payment.rentalId.staffId.storeId.inventory.map(inventory => {
							inventory.lastUpdate = GraphQLDateTime.parseValue(inventory.lastUpdate);
							inventory.filmId.description = GraphQLBlob.parseValue(inventory.filmId.description);
							inventory.filmId.lastUpdate = GraphQLDateTime.parseValue(inventory.filmId.lastUpdate);
							inventory.filmId.languageId.lastUpdate = GraphQLDateTime.parseValue(inventory.filmId.languageId.lastUpdate);
							if (inventory.filmId.originalLanguageId != null) {
								inventory.filmId.originalLanguageId.lastUpdate = GraphQLDateTime.parseValue(inventory.filmId.originalLanguageId.lastUpdate);
							}
							inventory.filmId.filmActor = inventory.filmId.filmActor.map(filmActor => {
								filmActor.lastUpdate = GraphQLDateTime.parseValue(filmActor.lastUpdate);
								filmActor.actorId.lastUpdate = GraphQLDateTime.parseValue(filmActor.actorId.lastUpdate);
								return filmActor;
							})
							inventory.filmId.filmCategory = inventory.filmId.filmCategory.map(filmCategory => {
								filmCategory.lastUpdate = GraphQLDateTime.parseValue(filmCategory.lastUpdate);
								filmCategory.categoryId.lastUpdate = GraphQLDateTime.parseValue(filmCategory.categoryId.lastUpdate);
								return filmCategory;
							})
							return inventory;
						})
						if (payment.rentalId.staffId.managerStore != null) {
							payment.rentalId.staffId.managerStore.lastUpdate = GraphQLDateTime.parseValue(payment.rentalId.staffId.managerStore.lastUpdate);
							payment.rentalId.staffId.managerStore.inventory = payment.rentalId.staffId.managerStore.inventory.map(inventory => {
								inventory.lastUpdate = GraphQLDateTime.parseValue(inventory.lastUpdate);
								inventory.filmId.description = GraphQLBlob.parseValue(inventory.filmId.description);
								inventory.filmId.lastUpdate = GraphQLDateTime.parseValue(inventory.filmId.lastUpdate);
								inventory.filmId.languageId.lastUpdate = GraphQLDateTime.parseValue(inventory.filmId.languageId.lastUpdate);
								if (inventory.filmId.originalLanguageId != null) {
									inventory.filmId.originalLanguageId.lastUpdate = GraphQLDateTime.parseValue(inventory.filmId.originalLanguageId.lastUpdate);
								}
								inventory.filmId.filmActor = inventory.filmId.filmActor.map(filmActor => {
									filmActor.lastUpdate = GraphQLDateTime.parseValue(filmActor.lastUpdate);
									filmActor.actorId.lastUpdate = GraphQLDateTime.parseValue(filmActor.actorId.lastUpdate);
									return filmActor;
								})
								inventory.filmId.filmCategory = inventory.filmId.filmCategory.map(filmCategory => {
									filmCategory.lastUpdate = GraphQLDateTime.parseValue(filmCategory.lastUpdate);
									filmCategory.categoryId.lastUpdate = GraphQLDateTime.parseValue(filmCategory.categoryId.lastUpdate);
									return filmCategory;
								})
								return inventory;
							})
						}
					}
					payment.staffId.picture = GraphQLBlob.parseValue(payment.staffId.picture);
					payment.staffId.lastUpdate = GraphQLDateTime.parseValue(payment.staffId.lastUpdate);
					payment.staffId.rental = payment.staffId.rental.map(rental => {
						rental.lastUpdate = GraphQLDateTime.parseValue(rental.lastUpdate);
						rental.inventoryId.lastUpdate = GraphQLDateTime.parseValue(rental.inventoryId.lastUpdate);
						rental.inventoryId.filmId.description = GraphQLBlob.parseValue(rental.inventoryId.filmId.description);
						rental.inventoryId.filmId.lastUpdate = GraphQLDateTime.parseValue(rental.inventoryId.filmId.lastUpdate);
						rental.inventoryId.filmId.languageId.lastUpdate = GraphQLDateTime.parseValue(rental.inventoryId.filmId.languageId.lastUpdate);
						if (rental.inventoryId.filmId.originalLanguageId != null) {
							rental.inventoryId.filmId.originalLanguageId.lastUpdate = GraphQLDateTime.parseValue(rental.inventoryId.filmId.originalLanguageId.lastUpdate);
						}
						rental.inventoryId.filmId.filmActor = rental.inventoryId.filmId.filmActor.map(filmActor => {
							filmActor.lastUpdate = GraphQLDateTime.parseValue(filmActor.lastUpdate);
							filmActor.actorId.lastUpdate = GraphQLDateTime.parseValue(filmActor.actorId.lastUpdate);
							return filmActor;
						})
						rental.inventoryId.filmId.filmCategory = rental.inventoryId.filmId.filmCategory.map(filmCategory => {
							filmCategory.lastUpdate = GraphQLDateTime.parseValue(filmCategory.lastUpdate);
							filmCategory.categoryId.lastUpdate = GraphQLDateTime.parseValue(filmCategory.categoryId.lastUpdate);
							return filmCategory;
						})
						rental.inventoryId.storeId.lastUpdate = GraphQLDateTime.parseValue(rental.inventoryId.storeId.lastUpdate);
						return rental;
					})
					payment.staffId.storeId.lastUpdate = GraphQLDateTime.parseValue(payment.staffId.storeId.lastUpdate);
					payment.staffId.storeId.inventory = payment.staffId.storeId.inventory.map(inventory => {
						inventory.lastUpdate = GraphQLDateTime.parseValue(inventory.lastUpdate);
						inventory.filmId.description = GraphQLBlob.parseValue(inventory.filmId.description);
						inventory.filmId.lastUpdate = GraphQLDateTime.parseValue(inventory.filmId.lastUpdate);
						inventory.filmId.languageId.lastUpdate = GraphQLDateTime.parseValue(inventory.filmId.languageId.lastUpdate);
						if (inventory.filmId.originalLanguageId != null) {
							inventory.filmId.originalLanguageId.lastUpdate = GraphQLDateTime.parseValue(inventory.filmId.originalLanguageId.lastUpdate);
						}
						inventory.filmId.filmActor = inventory.filmId.filmActor.map(filmActor => {
							filmActor.lastUpdate = GraphQLDateTime.parseValue(filmActor.lastUpdate);
							filmActor.actorId.lastUpdate = GraphQLDateTime.parseValue(filmActor.actorId.lastUpdate);
							return filmActor;
						})
						inventory.filmId.filmCategory = inventory.filmId.filmCategory.map(filmCategory => {
							filmCategory.lastUpdate = GraphQLDateTime.parseValue(filmCategory.lastUpdate);
							filmCategory.categoryId.lastUpdate = GraphQLDateTime.parseValue(filmCategory.categoryId.lastUpdate);
							return filmCategory;
						})
						inventory.rental = inventory.rental.map(rental => {
							rental.lastUpdate = GraphQLDateTime.parseValue(rental.lastUpdate);
							return rental;
						})
						return inventory;
					})
					if (payment.staffId.managerStore != null) {
						payment.staffId.managerStore.lastUpdate = GraphQLDateTime.parseValue(payment.staffId.managerStore.lastUpdate);
						payment.staffId.managerStore.inventory = payment.staffId.managerStore.inventory.map(inventory => {
							inventory.lastUpdate = GraphQLDateTime.parseValue(inventory.lastUpdate);
							inventory.filmId.description = GraphQLBlob.parseValue(inventory.filmId.description);
							inventory.filmId.lastUpdate = GraphQLDateTime.parseValue(inventory.filmId.lastUpdate);
							inventory.filmId.languageId.lastUpdate = GraphQLDateTime.parseValue(inventory.filmId.languageId.lastUpdate);
							if (inventory.filmId.originalLanguageId != null) {
								inventory.filmId.originalLanguageId.lastUpdate = GraphQLDateTime.parseValue(inventory.filmId.originalLanguageId.lastUpdate);
							}
							inventory.filmId.filmActor = inventory.filmId.filmActor.map(filmActor => {
								filmActor.lastUpdate = GraphQLDateTime.parseValue(filmActor.lastUpdate);
								filmActor.actorId.lastUpdate = GraphQLDateTime.parseValue(filmActor.actorId.lastUpdate);
								return filmActor;
							})
							inventory.filmId.filmCategory = inventory.filmId.filmCategory.map(filmCategory => {
								filmCategory.lastUpdate = GraphQLDateTime.parseValue(filmCategory.lastUpdate);
								filmCategory.categoryId.lastUpdate = GraphQLDateTime.parseValue(filmCategory.categoryId.lastUpdate);
								return filmCategory;
							})
							inventory.rental = inventory.rental.map(rental => {
								rental.lastUpdate = GraphQLDateTime.parseValue(rental.lastUpdate);
								return rental;
							})
							return inventory;
						})
					}
					return payment;
				})
				customer.rental = customer.rental.map(rental => {
					rental.lastUpdate = GraphQLDateTime.parseValue(rental.lastUpdate);
					rental.payment = rental.payment?.map(payment => {
						payment.lastUpdate = GraphQLDateTime.parseValue(payment.lastUpdate);
						payment.staffId.picture = GraphQLBlob.parseValue(payment.staffId.picture);
						payment.staffId.lastUpdate = GraphQLDateTime.parseValue(payment.staffId.lastUpdate);
						payment.staffId.storeId.lastUpdate = GraphQLDateTime.parseValue(payment.staffId.storeId.lastUpdate);
						payment.staffId.storeId.inventory = payment.staffId.storeId.inventory.map(inventory => {
							inventory.lastUpdate = GraphQLDateTime.parseValue(inventory.lastUpdate);
							inventory.filmId.description = GraphQLBlob.parseValue(inventory.filmId.description);
							inventory.filmId.lastUpdate = GraphQLDateTime.parseValue(inventory.filmId.lastUpdate);
							inventory.filmId.languageId.lastUpdate = GraphQLDateTime.parseValue(inventory.filmId.languageId.lastUpdate);
							if (inventory.filmId.originalLanguageId != null) {
								inventory.filmId.originalLanguageId.lastUpdate = GraphQLDateTime.parseValue(inventory.filmId.originalLanguageId.lastUpdate);
							}
							inventory.filmId.filmActor = inventory.filmId.filmActor.map(filmActor => {
								filmActor.lastUpdate = GraphQLDateTime.parseValue(filmActor.lastUpdate);
								filmActor.actorId.lastUpdate = GraphQLDateTime.parseValue(filmActor.actorId.lastUpdate);
								return filmActor;
							})
							inventory.filmId.filmCategory = inventory.filmId.filmCategory.map(filmCategory => {
								filmCategory.lastUpdate = GraphQLDateTime.parseValue(filmCategory.lastUpdate);
								filmCategory.categoryId.lastUpdate = GraphQLDateTime.parseValue(filmCategory.categoryId.lastUpdate);
								return filmCategory;
							})
							return inventory;
						})
						if (payment.staffId.managerStore != null) {
							payment.staffId.managerStore.lastUpdate = GraphQLDateTime.parseValue(payment.staffId.managerStore.lastUpdate);
							payment.staffId.managerStore.inventory = payment.staffId.managerStore.inventory.map(inventory => {
								inventory.lastUpdate = GraphQLDateTime.parseValue(inventory.lastUpdate);
								inventory.filmId.description = GraphQLBlob.parseValue(inventory.filmId.description);
								inventory.filmId.lastUpdate = GraphQLDateTime.parseValue(inventory.filmId.lastUpdate);
								inventory.filmId.languageId.lastUpdate = GraphQLDateTime.parseValue(inventory.filmId.languageId.lastUpdate);
								if (inventory.filmId.originalLanguageId != null) {
									inventory.filmId.originalLanguageId.lastUpdate = GraphQLDateTime.parseValue(inventory.filmId.originalLanguageId.lastUpdate);
								}
								inventory.filmId.filmActor = inventory.filmId.filmActor.map(filmActor => {
									filmActor.lastUpdate = GraphQLDateTime.parseValue(filmActor.lastUpdate);
									filmActor.actorId.lastUpdate = GraphQLDateTime.parseValue(filmActor.actorId.lastUpdate);
									return filmActor;
								})
								inventory.filmId.filmCategory = inventory.filmId.filmCategory.map(filmCategory => {
									filmCategory.lastUpdate = GraphQLDateTime.parseValue(filmCategory.lastUpdate);
									filmCategory.categoryId.lastUpdate = GraphQLDateTime.parseValue(filmCategory.categoryId.lastUpdate);
									return filmCategory;
								})
								return inventory;
							})
						}
						return payment;
					})
					rental.inventoryId.lastUpdate = GraphQLDateTime.parseValue(rental.inventoryId.lastUpdate);
					rental.inventoryId.filmId.description = GraphQLBlob.parseValue(rental.inventoryId.filmId.description);
					rental.inventoryId.filmId.lastUpdate = GraphQLDateTime.parseValue(rental.inventoryId.filmId.lastUpdate);
					rental.inventoryId.filmId.languageId.lastUpdate = GraphQLDateTime.parseValue(rental.inventoryId.filmId.languageId.lastUpdate);
					if (rental.inventoryId.filmId.originalLanguageId != null) {
						rental.inventoryId.filmId.originalLanguageId.lastUpdate = GraphQLDateTime.parseValue(rental.inventoryId.filmId.originalLanguageId.lastUpdate);
					}
					rental.inventoryId.filmId.filmActor = rental.inventoryId.filmId.filmActor.map(filmActor => {
						filmActor.lastUpdate = GraphQLDateTime.parseValue(filmActor.lastUpdate);
						filmActor.actorId.lastUpdate = GraphQLDateTime.parseValue(filmActor.actorId.lastUpdate);
						return filmActor;
					})
					rental.inventoryId.filmId.filmCategory = rental.inventoryId.filmId.filmCategory.map(filmCategory => {
						filmCategory.lastUpdate = GraphQLDateTime.parseValue(filmCategory.lastUpdate);
						filmCategory.categoryId.lastUpdate = GraphQLDateTime.parseValue(filmCategory.categoryId.lastUpdate);
						return filmCategory;
					})
					rental.inventoryId.storeId.lastUpdate = GraphQLDateTime.parseValue(rental.inventoryId.storeId.lastUpdate);
					rental.inventoryId.storeId.staff = rental.inventoryId.storeId.staff.map(staff => {
						staff.picture = GraphQLBlob.parseValue(staff.picture);
						staff.lastUpdate = GraphQLDateTime.parseValue(staff.lastUpdate);
						staff.payment = staff.payment.map(payment => {
							payment.lastUpdate = GraphQLDateTime.parseValue(payment.lastUpdate);
							return payment;
						})
						return staff;
					})
					if (rental.inventoryId.storeId.managerStaffId != null) {
						rental.inventoryId.storeId.managerStaffId.picture = GraphQLBlob.parseValue(rental.inventoryId.storeId.managerStaffId.picture);
						rental.inventoryId.storeId.managerStaffId.lastUpdate = GraphQLDateTime.parseValue(rental.inventoryId.storeId.managerStaffId.lastUpdate);
						rental.inventoryId.storeId.managerStaffId.payment = rental.inventoryId.storeId.managerStaffId.payment.map(payment => {
							payment.lastUpdate = GraphQLDateTime.parseValue(payment.lastUpdate);
							return payment;
						})
					}
					rental.staffId.picture = GraphQLBlob.parseValue(rental.staffId.picture);
					rental.staffId.lastUpdate = GraphQLDateTime.parseValue(rental.staffId.lastUpdate);
					rental.staffId.payment = rental.staffId.payment.map(payment => {
						payment.lastUpdate = GraphQLDateTime.parseValue(payment.lastUpdate);
						return payment;
					})
					rental.staffId.storeId.lastUpdate = GraphQLDateTime.parseValue(rental.staffId.storeId.lastUpdate);
					rental.staffId.storeId.inventory = rental.staffId.storeId.inventory.map(inventory => {
						inventory.lastUpdate = GraphQLDateTime.parseValue(inventory.lastUpdate);
						inventory.filmId.description = GraphQLBlob.parseValue(inventory.filmId.description);
						inventory.filmId.lastUpdate = GraphQLDateTime.parseValue(inventory.filmId.lastUpdate);
						inventory.filmId.languageId.lastUpdate = GraphQLDateTime.parseValue(inventory.filmId.languageId.lastUpdate);
						if (inventory.filmId.originalLanguageId != null) {
							inventory.filmId.originalLanguageId.lastUpdate = GraphQLDateTime.parseValue(inventory.filmId.originalLanguageId.lastUpdate);
						}
						inventory.filmId.filmActor = inventory.filmId.filmActor.map(filmActor => {
							filmActor.lastUpdate = GraphQLDateTime.parseValue(filmActor.lastUpdate);
							filmActor.actorId.lastUpdate = GraphQLDateTime.parseValue(filmActor.actorId.lastUpdate);
							return filmActor;
						})
						inventory.filmId.filmCategory = inventory.filmId.filmCategory.map(filmCategory => {
							filmCategory.lastUpdate = GraphQLDateTime.parseValue(filmCategory.lastUpdate);
							filmCategory.categoryId.lastUpdate = GraphQLDateTime.parseValue(filmCategory.categoryId.lastUpdate);
							return filmCategory;
						})
						return inventory;
					})
					if (rental.staffId.managerStore != null) {
						rental.staffId.managerStore.lastUpdate = GraphQLDateTime.parseValue(rental.staffId.managerStore.lastUpdate);
						rental.staffId.managerStore.inventory = rental.staffId.managerStore.inventory.map(inventory => {
							inventory.lastUpdate = GraphQLDateTime.parseValue(inventory.lastUpdate);
							inventory.filmId.description = GraphQLBlob.parseValue(inventory.filmId.description);
							inventory.filmId.lastUpdate = GraphQLDateTime.parseValue(inventory.filmId.lastUpdate);
							inventory.filmId.languageId.lastUpdate = GraphQLDateTime.parseValue(inventory.filmId.languageId.lastUpdate);
							if (inventory.filmId.originalLanguageId != null) {
								inventory.filmId.originalLanguageId.lastUpdate = GraphQLDateTime.parseValue(inventory.filmId.originalLanguageId.lastUpdate);
							}
							inventory.filmId.filmActor = inventory.filmId.filmActor.map(filmActor => {
								filmActor.lastUpdate = GraphQLDateTime.parseValue(filmActor.lastUpdate);
								filmActor.actorId.lastUpdate = GraphQLDateTime.parseValue(filmActor.actorId.lastUpdate);
								return filmActor;
							})
							inventory.filmId.filmCategory = inventory.filmId.filmCategory.map(filmCategory => {
								filmCategory.lastUpdate = GraphQLDateTime.parseValue(filmCategory.lastUpdate);
								filmCategory.categoryId.lastUpdate = GraphQLDateTime.parseValue(filmCategory.categoryId.lastUpdate);
								return filmCategory;
							})
							return inventory;
						})
					}
					return rental;
				})
				return customer;
			})
			address.staff = address.staff.map(staff => {
				staff.picture = GraphQLBlob.parseValue(staff.picture);
				staff.lastUpdate = GraphQLDateTime.parseValue(staff.lastUpdate);
				staff.payment = staff.payment.map(payment => {
					payment.lastUpdate = GraphQLDateTime.parseValue(payment.lastUpdate);
					payment.customerId.lastUpdate = GraphQLDateTime.parseValue(payment.customerId.lastUpdate);
					payment.customerId.storeId.lastUpdate = GraphQLDateTime.parseValue(payment.customerId.storeId.lastUpdate);
					payment.customerId.storeId.inventory = payment.customerId.storeId.inventory.map(inventory => {
						inventory.lastUpdate = GraphQLDateTime.parseValue(inventory.lastUpdate);
						inventory.filmId.description = GraphQLBlob.parseValue(inventory.filmId.description);
						inventory.filmId.lastUpdate = GraphQLDateTime.parseValue(inventory.filmId.lastUpdate);
						inventory.filmId.languageId.lastUpdate = GraphQLDateTime.parseValue(inventory.filmId.languageId.lastUpdate);
						if (inventory.filmId.originalLanguageId != null) {
							inventory.filmId.originalLanguageId.lastUpdate = GraphQLDateTime.parseValue(inventory.filmId.originalLanguageId.lastUpdate);
						}
						inventory.filmId.filmActor = inventory.filmId.filmActor.map(filmActor => {
							filmActor.lastUpdate = GraphQLDateTime.parseValue(filmActor.lastUpdate);
							filmActor.actorId.lastUpdate = GraphQLDateTime.parseValue(filmActor.actorId.lastUpdate);
							return filmActor;
						})
						inventory.filmId.filmCategory = inventory.filmId.filmCategory.map(filmCategory => {
							filmCategory.lastUpdate = GraphQLDateTime.parseValue(filmCategory.lastUpdate);
							filmCategory.categoryId.lastUpdate = GraphQLDateTime.parseValue(filmCategory.categoryId.lastUpdate);
							return filmCategory;
						})
						inventory.rental = inventory.rental.map(rental => {
							rental.lastUpdate = GraphQLDateTime.parseValue(rental.lastUpdate);
							return rental;
						})
						return inventory;
					})
					payment.customerId.rental = payment.customerId.rental.map(rental => {
						rental.lastUpdate = GraphQLDateTime.parseValue(rental.lastUpdate);
						rental.inventoryId.lastUpdate = GraphQLDateTime.parseValue(rental.inventoryId.lastUpdate);
						rental.inventoryId.filmId.description = GraphQLBlob.parseValue(rental.inventoryId.filmId.description);
						rental.inventoryId.filmId.lastUpdate = GraphQLDateTime.parseValue(rental.inventoryId.filmId.lastUpdate);
						rental.inventoryId.filmId.languageId.lastUpdate = GraphQLDateTime.parseValue(rental.inventoryId.filmId.languageId.lastUpdate);
						if (rental.inventoryId.filmId.originalLanguageId != null) {
							rental.inventoryId.filmId.originalLanguageId.lastUpdate = GraphQLDateTime.parseValue(rental.inventoryId.filmId.originalLanguageId.lastUpdate);
						}
						rental.inventoryId.filmId.filmActor = rental.inventoryId.filmId.filmActor.map(filmActor => {
							filmActor.lastUpdate = GraphQLDateTime.parseValue(filmActor.lastUpdate);
							filmActor.actorId.lastUpdate = GraphQLDateTime.parseValue(filmActor.actorId.lastUpdate);
							return filmActor;
						})
						rental.inventoryId.filmId.filmCategory = rental.inventoryId.filmId.filmCategory.map(filmCategory => {
							filmCategory.lastUpdate = GraphQLDateTime.parseValue(filmCategory.lastUpdate);
							filmCategory.categoryId.lastUpdate = GraphQLDateTime.parseValue(filmCategory.categoryId.lastUpdate);
							return filmCategory;
						})
						rental.inventoryId.storeId.lastUpdate = GraphQLDateTime.parseValue(rental.inventoryId.storeId.lastUpdate);
						return rental;
					})
					if (payment.rentalId != null) {
						payment.rentalId.lastUpdate = GraphQLDateTime.parseValue(payment.rentalId.lastUpdate);
						payment.rentalId.customerId.lastUpdate = GraphQLDateTime.parseValue(payment.rentalId.customerId.lastUpdate);
						payment.rentalId.customerId.storeId.lastUpdate = GraphQLDateTime.parseValue(payment.rentalId.customerId.storeId.lastUpdate);
						payment.rentalId.customerId.storeId.inventory = payment.rentalId.customerId.storeId.inventory.map(inventory => {
							inventory.lastUpdate = GraphQLDateTime.parseValue(inventory.lastUpdate);
							inventory.filmId.description = GraphQLBlob.parseValue(inventory.filmId.description);
							inventory.filmId.lastUpdate = GraphQLDateTime.parseValue(inventory.filmId.lastUpdate);
							inventory.filmId.languageId.lastUpdate = GraphQLDateTime.parseValue(inventory.filmId.languageId.lastUpdate);
							if (inventory.filmId.originalLanguageId != null) {
								inventory.filmId.originalLanguageId.lastUpdate = GraphQLDateTime.parseValue(inventory.filmId.originalLanguageId.lastUpdate);
							}
							inventory.filmId.filmActor = inventory.filmId.filmActor.map(filmActor => {
								filmActor.lastUpdate = GraphQLDateTime.parseValue(filmActor.lastUpdate);
								filmActor.actorId.lastUpdate = GraphQLDateTime.parseValue(filmActor.actorId.lastUpdate);
								return filmActor;
							})
							inventory.filmId.filmCategory = inventory.filmId.filmCategory.map(filmCategory => {
								filmCategory.lastUpdate = GraphQLDateTime.parseValue(filmCategory.lastUpdate);
								filmCategory.categoryId.lastUpdate = GraphQLDateTime.parseValue(filmCategory.categoryId.lastUpdate);
								return filmCategory;
							})
							return inventory;
						})
						payment.rentalId.inventoryId.lastUpdate = GraphQLDateTime.parseValue(payment.rentalId.inventoryId.lastUpdate);
						payment.rentalId.inventoryId.filmId.description = GraphQLBlob.parseValue(payment.rentalId.inventoryId.filmId.description);
						payment.rentalId.inventoryId.filmId.lastUpdate = GraphQLDateTime.parseValue(payment.rentalId.inventoryId.filmId.lastUpdate);
						payment.rentalId.inventoryId.filmId.languageId.lastUpdate = GraphQLDateTime.parseValue(payment.rentalId.inventoryId.filmId.languageId.lastUpdate);
						if (payment.rentalId.inventoryId.filmId.originalLanguageId != null) {
							payment.rentalId.inventoryId.filmId.originalLanguageId.lastUpdate = GraphQLDateTime.parseValue(payment.rentalId.inventoryId.filmId.originalLanguageId.lastUpdate);
						}
						payment.rentalId.inventoryId.filmId.filmActor = payment.rentalId.inventoryId.filmId.filmActor.map(filmActor => {
							filmActor.lastUpdate = GraphQLDateTime.parseValue(filmActor.lastUpdate);
							filmActor.actorId.lastUpdate = GraphQLDateTime.parseValue(filmActor.actorId.lastUpdate);
							return filmActor;
						})
						payment.rentalId.inventoryId.filmId.filmCategory = payment.rentalId.inventoryId.filmId.filmCategory.map(filmCategory => {
							filmCategory.lastUpdate = GraphQLDateTime.parseValue(filmCategory.lastUpdate);
							filmCategory.categoryId.lastUpdate = GraphQLDateTime.parseValue(filmCategory.categoryId.lastUpdate);
							return filmCategory;
						})
						payment.rentalId.inventoryId.storeId.lastUpdate = GraphQLDateTime.parseValue(payment.rentalId.inventoryId.storeId.lastUpdate);
						payment.rentalId.inventoryId.storeId.customer = payment.rentalId.inventoryId.storeId.customer.map(customer => {
							customer.lastUpdate = GraphQLDateTime.parseValue(customer.lastUpdate);
							return customer;
						})
					}
					return payment;
				})
				staff.rental = staff.rental.map(rental => {
					rental.lastUpdate = GraphQLDateTime.parseValue(rental.lastUpdate);
					rental.payment = rental.payment?.map(payment => {
						payment.lastUpdate = GraphQLDateTime.parseValue(payment.lastUpdate);
						payment.customerId.lastUpdate = GraphQLDateTime.parseValue(payment.customerId.lastUpdate);
						payment.customerId.storeId.lastUpdate = GraphQLDateTime.parseValue(payment.customerId.storeId.lastUpdate);
						payment.customerId.storeId.inventory = payment.customerId.storeId.inventory.map(inventory => {
							inventory.lastUpdate = GraphQLDateTime.parseValue(inventory.lastUpdate);
							inventory.filmId.description = GraphQLBlob.parseValue(inventory.filmId.description);
							inventory.filmId.lastUpdate = GraphQLDateTime.parseValue(inventory.filmId.lastUpdate);
							inventory.filmId.languageId.lastUpdate = GraphQLDateTime.parseValue(inventory.filmId.languageId.lastUpdate);
							if (inventory.filmId.originalLanguageId != null) {
								inventory.filmId.originalLanguageId.lastUpdate = GraphQLDateTime.parseValue(inventory.filmId.originalLanguageId.lastUpdate);
							}
							inventory.filmId.filmActor = inventory.filmId.filmActor.map(filmActor => {
								filmActor.lastUpdate = GraphQLDateTime.parseValue(filmActor.lastUpdate);
								filmActor.actorId.lastUpdate = GraphQLDateTime.parseValue(filmActor.actorId.lastUpdate);
								return filmActor;
							})
							inventory.filmId.filmCategory = inventory.filmId.filmCategory.map(filmCategory => {
								filmCategory.lastUpdate = GraphQLDateTime.parseValue(filmCategory.lastUpdate);
								filmCategory.categoryId.lastUpdate = GraphQLDateTime.parseValue(filmCategory.categoryId.lastUpdate);
								return filmCategory;
							})
							return inventory;
						})
						return payment;
					})
					rental.customerId.lastUpdate = GraphQLDateTime.parseValue(rental.customerId.lastUpdate);
					rental.customerId.storeId.lastUpdate = GraphQLDateTime.parseValue(rental.customerId.storeId.lastUpdate);
					rental.customerId.storeId.inventory = rental.customerId.storeId.inventory.map(inventory => {
						inventory.lastUpdate = GraphQLDateTime.parseValue(inventory.lastUpdate);
						inventory.filmId.description = GraphQLBlob.parseValue(inventory.filmId.description);
						inventory.filmId.lastUpdate = GraphQLDateTime.parseValue(inventory.filmId.lastUpdate);
						inventory.filmId.languageId.lastUpdate = GraphQLDateTime.parseValue(inventory.filmId.languageId.lastUpdate);
						if (inventory.filmId.originalLanguageId != null) {
							inventory.filmId.originalLanguageId.lastUpdate = GraphQLDateTime.parseValue(inventory.filmId.originalLanguageId.lastUpdate);
						}
						inventory.filmId.filmActor = inventory.filmId.filmActor.map(filmActor => {
							filmActor.lastUpdate = GraphQLDateTime.parseValue(filmActor.lastUpdate);
							filmActor.actorId.lastUpdate = GraphQLDateTime.parseValue(filmActor.actorId.lastUpdate);
							return filmActor;
						})
						inventory.filmId.filmCategory = inventory.filmId.filmCategory.map(filmCategory => {
							filmCategory.lastUpdate = GraphQLDateTime.parseValue(filmCategory.lastUpdate);
							filmCategory.categoryId.lastUpdate = GraphQLDateTime.parseValue(filmCategory.categoryId.lastUpdate);
							return filmCategory;
						})
						return inventory;
					})
					rental.customerId.payment = rental.customerId.payment.map(payment => {
						payment.lastUpdate = GraphQLDateTime.parseValue(payment.lastUpdate);
						return payment;
					})
					rental.inventoryId.lastUpdate = GraphQLDateTime.parseValue(rental.inventoryId.lastUpdate);
					rental.inventoryId.filmId.description = GraphQLBlob.parseValue(rental.inventoryId.filmId.description);
					rental.inventoryId.filmId.lastUpdate = GraphQLDateTime.parseValue(rental.inventoryId.filmId.lastUpdate);
					rental.inventoryId.filmId.languageId.lastUpdate = GraphQLDateTime.parseValue(rental.inventoryId.filmId.languageId.lastUpdate);
					if (rental.inventoryId.filmId.originalLanguageId != null) {
						rental.inventoryId.filmId.originalLanguageId.lastUpdate = GraphQLDateTime.parseValue(rental.inventoryId.filmId.originalLanguageId.lastUpdate);
					}
					rental.inventoryId.filmId.filmActor = rental.inventoryId.filmId.filmActor.map(filmActor => {
						filmActor.lastUpdate = GraphQLDateTime.parseValue(filmActor.lastUpdate);
						filmActor.actorId.lastUpdate = GraphQLDateTime.parseValue(filmActor.actorId.lastUpdate);
						return filmActor;
					})
					rental.inventoryId.filmId.filmCategory = rental.inventoryId.filmId.filmCategory.map(filmCategory => {
						filmCategory.lastUpdate = GraphQLDateTime.parseValue(filmCategory.lastUpdate);
						filmCategory.categoryId.lastUpdate = GraphQLDateTime.parseValue(filmCategory.categoryId.lastUpdate);
						return filmCategory;
					})
					rental.inventoryId.storeId.lastUpdate = GraphQLDateTime.parseValue(rental.inventoryId.storeId.lastUpdate);
					rental.inventoryId.storeId.customer = rental.inventoryId.storeId.customer.map(customer => {
						customer.lastUpdate = GraphQLDateTime.parseValue(customer.lastUpdate);
						customer.payment = customer.payment.map(payment => {
							payment.lastUpdate = GraphQLDateTime.parseValue(payment.lastUpdate);
							return payment;
						})
						return customer;
					})
					return rental;
				})
				staff.storeId.lastUpdate = GraphQLDateTime.parseValue(staff.storeId.lastUpdate);
				staff.storeId.customer = staff.storeId.customer.map(customer => {
					customer.lastUpdate = GraphQLDateTime.parseValue(customer.lastUpdate);
					customer.payment = customer.payment.map(payment => {
						payment.lastUpdate = GraphQLDateTime.parseValue(payment.lastUpdate);
						if (payment.rentalId != null) {
							payment.rentalId.lastUpdate = GraphQLDateTime.parseValue(payment.rentalId.lastUpdate);
							payment.rentalId.inventoryId.lastUpdate = GraphQLDateTime.parseValue(payment.rentalId.inventoryId.lastUpdate);
							payment.rentalId.inventoryId.filmId.description = GraphQLBlob.parseValue(payment.rentalId.inventoryId.filmId.description);
							payment.rentalId.inventoryId.filmId.lastUpdate = GraphQLDateTime.parseValue(payment.rentalId.inventoryId.filmId.lastUpdate);
							payment.rentalId.inventoryId.filmId.languageId.lastUpdate = GraphQLDateTime.parseValue(payment.rentalId.inventoryId.filmId.languageId.lastUpdate);
							if (payment.rentalId.inventoryId.filmId.originalLanguageId != null) {
								payment.rentalId.inventoryId.filmId.originalLanguageId.lastUpdate = GraphQLDateTime.parseValue(payment.rentalId.inventoryId.filmId.originalLanguageId.lastUpdate);
							}
							payment.rentalId.inventoryId.filmId.filmActor = payment.rentalId.inventoryId.filmId.filmActor.map(filmActor => {
								filmActor.lastUpdate = GraphQLDateTime.parseValue(filmActor.lastUpdate);
								filmActor.actorId.lastUpdate = GraphQLDateTime.parseValue(filmActor.actorId.lastUpdate);
								return filmActor;
							})
							payment.rentalId.inventoryId.filmId.filmCategory = payment.rentalId.inventoryId.filmId.filmCategory.map(filmCategory => {
								filmCategory.lastUpdate = GraphQLDateTime.parseValue(filmCategory.lastUpdate);
								filmCategory.categoryId.lastUpdate = GraphQLDateTime.parseValue(filmCategory.categoryId.lastUpdate);
								return filmCategory;
							})
						}
						return payment;
					})
					customer.rental = customer.rental.map(rental => {
						rental.lastUpdate = GraphQLDateTime.parseValue(rental.lastUpdate);
						rental.payment = rental.payment?.map(payment => {
							payment.lastUpdate = GraphQLDateTime.parseValue(payment.lastUpdate);
							return payment;
						})
						rental.inventoryId.lastUpdate = GraphQLDateTime.parseValue(rental.inventoryId.lastUpdate);
						rental.inventoryId.filmId.description = GraphQLBlob.parseValue(rental.inventoryId.filmId.description);
						rental.inventoryId.filmId.lastUpdate = GraphQLDateTime.parseValue(rental.inventoryId.filmId.lastUpdate);
						rental.inventoryId.filmId.languageId.lastUpdate = GraphQLDateTime.parseValue(rental.inventoryId.filmId.languageId.lastUpdate);
						if (rental.inventoryId.filmId.originalLanguageId != null) {
							rental.inventoryId.filmId.originalLanguageId.lastUpdate = GraphQLDateTime.parseValue(rental.inventoryId.filmId.originalLanguageId.lastUpdate);
						}
						rental.inventoryId.filmId.filmActor = rental.inventoryId.filmId.filmActor.map(filmActor => {
							filmActor.lastUpdate = GraphQLDateTime.parseValue(filmActor.lastUpdate);
							filmActor.actorId.lastUpdate = GraphQLDateTime.parseValue(filmActor.actorId.lastUpdate);
							return filmActor;
						})
						rental.inventoryId.filmId.filmCategory = rental.inventoryId.filmId.filmCategory.map(filmCategory => {
							filmCategory.lastUpdate = GraphQLDateTime.parseValue(filmCategory.lastUpdate);
							filmCategory.categoryId.lastUpdate = GraphQLDateTime.parseValue(filmCategory.categoryId.lastUpdate);
							return filmCategory;
						})
						return rental;
					})
					return customer;
				})
				staff.storeId.inventory = staff.storeId.inventory.map(inventory => {
					inventory.lastUpdate = GraphQLDateTime.parseValue(inventory.lastUpdate);
					inventory.filmId.description = GraphQLBlob.parseValue(inventory.filmId.description);
					inventory.filmId.lastUpdate = GraphQLDateTime.parseValue(inventory.filmId.lastUpdate);
					inventory.filmId.languageId.lastUpdate = GraphQLDateTime.parseValue(inventory.filmId.languageId.lastUpdate);
					if (inventory.filmId.originalLanguageId != null) {
						inventory.filmId.originalLanguageId.lastUpdate = GraphQLDateTime.parseValue(inventory.filmId.originalLanguageId.lastUpdate);
					}
					inventory.filmId.filmActor = inventory.filmId.filmActor.map(filmActor => {
						filmActor.lastUpdate = GraphQLDateTime.parseValue(filmActor.lastUpdate);
						filmActor.actorId.lastUpdate = GraphQLDateTime.parseValue(filmActor.actorId.lastUpdate);
						return filmActor;
					})
					inventory.filmId.filmCategory = inventory.filmId.filmCategory.map(filmCategory => {
						filmCategory.lastUpdate = GraphQLDateTime.parseValue(filmCategory.lastUpdate);
						filmCategory.categoryId.lastUpdate = GraphQLDateTime.parseValue(filmCategory.categoryId.lastUpdate);
						return filmCategory;
					})
					inventory.rental = inventory.rental.map(rental => {
						rental.lastUpdate = GraphQLDateTime.parseValue(rental.lastUpdate);
						rental.payment = rental.payment?.map(payment => {
							payment.lastUpdate = GraphQLDateTime.parseValue(payment.lastUpdate);
							payment.customerId.lastUpdate = GraphQLDateTime.parseValue(payment.customerId.lastUpdate);
							return payment;
						})
						rental.customerId.lastUpdate = GraphQLDateTime.parseValue(rental.customerId.lastUpdate);
						rental.customerId.payment = rental.customerId.payment.map(payment => {
							payment.lastUpdate = GraphQLDateTime.parseValue(payment.lastUpdate);
							return payment;
						})
						return rental;
					})
					return inventory;
				})
				if (staff.managerStore != null) {
					staff.managerStore.lastUpdate = GraphQLDateTime.parseValue(staff.managerStore.lastUpdate);
					staff.managerStore.customer = staff.managerStore.customer.map(customer => {
						customer.lastUpdate = GraphQLDateTime.parseValue(customer.lastUpdate);
						customer.payment = customer.payment.map(payment => {
							payment.lastUpdate = GraphQLDateTime.parseValue(payment.lastUpdate);
							if (payment.rentalId != null) {
								payment.rentalId.lastUpdate = GraphQLDateTime.parseValue(payment.rentalId.lastUpdate);
								payment.rentalId.inventoryId.lastUpdate = GraphQLDateTime.parseValue(payment.rentalId.inventoryId.lastUpdate);
								payment.rentalId.inventoryId.filmId.description = GraphQLBlob.parseValue(payment.rentalId.inventoryId.filmId.description);
								payment.rentalId.inventoryId.filmId.lastUpdate = GraphQLDateTime.parseValue(payment.rentalId.inventoryId.filmId.lastUpdate);
								payment.rentalId.inventoryId.filmId.languageId.lastUpdate = GraphQLDateTime.parseValue(payment.rentalId.inventoryId.filmId.languageId.lastUpdate);
								if (payment.rentalId.inventoryId.filmId.originalLanguageId != null) {
									payment.rentalId.inventoryId.filmId.originalLanguageId.lastUpdate = GraphQLDateTime.parseValue(payment.rentalId.inventoryId.filmId.originalLanguageId.lastUpdate);
								}
								payment.rentalId.inventoryId.filmId.filmActor = payment.rentalId.inventoryId.filmId.filmActor.map(filmActor => {
									filmActor.lastUpdate = GraphQLDateTime.parseValue(filmActor.lastUpdate);
									filmActor.actorId.lastUpdate = GraphQLDateTime.parseValue(filmActor.actorId.lastUpdate);
									return filmActor;
								})
								payment.rentalId.inventoryId.filmId.filmCategory = payment.rentalId.inventoryId.filmId.filmCategory.map(filmCategory => {
									filmCategory.lastUpdate = GraphQLDateTime.parseValue(filmCategory.lastUpdate);
									filmCategory.categoryId.lastUpdate = GraphQLDateTime.parseValue(filmCategory.categoryId.lastUpdate);
									return filmCategory;
								})
							}
							return payment;
						})
						customer.rental = customer.rental.map(rental => {
							rental.lastUpdate = GraphQLDateTime.parseValue(rental.lastUpdate);
							rental.payment = rental.payment?.map(payment => {
								payment.lastUpdate = GraphQLDateTime.parseValue(payment.lastUpdate);
								return payment;
							})
							rental.inventoryId.lastUpdate = GraphQLDateTime.parseValue(rental.inventoryId.lastUpdate);
							rental.inventoryId.filmId.description = GraphQLBlob.parseValue(rental.inventoryId.filmId.description);
							rental.inventoryId.filmId.lastUpdate = GraphQLDateTime.parseValue(rental.inventoryId.filmId.lastUpdate);
							rental.inventoryId.filmId.languageId.lastUpdate = GraphQLDateTime.parseValue(rental.inventoryId.filmId.languageId.lastUpdate);
							if (rental.inventoryId.filmId.originalLanguageId != null) {
								rental.inventoryId.filmId.originalLanguageId.lastUpdate = GraphQLDateTime.parseValue(rental.inventoryId.filmId.originalLanguageId.lastUpdate);
							}
							rental.inventoryId.filmId.filmActor = rental.inventoryId.filmId.filmActor.map(filmActor => {
								filmActor.lastUpdate = GraphQLDateTime.parseValue(filmActor.lastUpdate);
								filmActor.actorId.lastUpdate = GraphQLDateTime.parseValue(filmActor.actorId.lastUpdate);
								return filmActor;
							})
							rental.inventoryId.filmId.filmCategory = rental.inventoryId.filmId.filmCategory.map(filmCategory => {
								filmCategory.lastUpdate = GraphQLDateTime.parseValue(filmCategory.lastUpdate);
								filmCategory.categoryId.lastUpdate = GraphQLDateTime.parseValue(filmCategory.categoryId.lastUpdate);
								return filmCategory;
							})
							return rental;
						})
						return customer;
					})
					staff.managerStore.inventory = staff.managerStore.inventory.map(inventory => {
						inventory.lastUpdate = GraphQLDateTime.parseValue(inventory.lastUpdate);
						inventory.filmId.description = GraphQLBlob.parseValue(inventory.filmId.description);
						inventory.filmId.lastUpdate = GraphQLDateTime.parseValue(inventory.filmId.lastUpdate);
						inventory.filmId.languageId.lastUpdate = GraphQLDateTime.parseValue(inventory.filmId.languageId.lastUpdate);
						if (inventory.filmId.originalLanguageId != null) {
							inventory.filmId.originalLanguageId.lastUpdate = GraphQLDateTime.parseValue(inventory.filmId.originalLanguageId.lastUpdate);
						}
						inventory.filmId.filmActor = inventory.filmId.filmActor.map(filmActor => {
							filmActor.lastUpdate = GraphQLDateTime.parseValue(filmActor.lastUpdate);
							filmActor.actorId.lastUpdate = GraphQLDateTime.parseValue(filmActor.actorId.lastUpdate);
							return filmActor;
						})
						inventory.filmId.filmCategory = inventory.filmId.filmCategory.map(filmCategory => {
							filmCategory.lastUpdate = GraphQLDateTime.parseValue(filmCategory.lastUpdate);
							filmCategory.categoryId.lastUpdate = GraphQLDateTime.parseValue(filmCategory.categoryId.lastUpdate);
							return filmCategory;
						})
						inventory.rental = inventory.rental.map(rental => {
							rental.lastUpdate = GraphQLDateTime.parseValue(rental.lastUpdate);
							rental.payment = rental.payment?.map(payment => {
								payment.lastUpdate = GraphQLDateTime.parseValue(payment.lastUpdate);
								payment.customerId.lastUpdate = GraphQLDateTime.parseValue(payment.customerId.lastUpdate);
								return payment;
							})
							rental.customerId.lastUpdate = GraphQLDateTime.parseValue(rental.customerId.lastUpdate);
							rental.customerId.payment = rental.customerId.payment.map(payment => {
								payment.lastUpdate = GraphQLDateTime.parseValue(payment.lastUpdate);
								return payment;
							})
							return rental;
						})
						return inventory;
					})
				}
				return staff;
			})
			address.store = address.store.map(store => {
				store.lastUpdate = GraphQLDateTime.parseValue(store.lastUpdate);
				store.customer = store.customer.map(customer => {
					customer.lastUpdate = GraphQLDateTime.parseValue(customer.lastUpdate);
					customer.payment = customer.payment.map(payment => {
						payment.lastUpdate = GraphQLDateTime.parseValue(payment.lastUpdate);
						if (payment.rentalId != null) {
							payment.rentalId.lastUpdate = GraphQLDateTime.parseValue(payment.rentalId.lastUpdate);
							payment.rentalId.inventoryId.lastUpdate = GraphQLDateTime.parseValue(payment.rentalId.inventoryId.lastUpdate);
							payment.rentalId.inventoryId.filmId.description = GraphQLBlob.parseValue(payment.rentalId.inventoryId.filmId.description);
							payment.rentalId.inventoryId.filmId.lastUpdate = GraphQLDateTime.parseValue(payment.rentalId.inventoryId.filmId.lastUpdate);
							payment.rentalId.inventoryId.filmId.languageId.lastUpdate = GraphQLDateTime.parseValue(payment.rentalId.inventoryId.filmId.languageId.lastUpdate);
							if (payment.rentalId.inventoryId.filmId.originalLanguageId != null) {
								payment.rentalId.inventoryId.filmId.originalLanguageId.lastUpdate = GraphQLDateTime.parseValue(payment.rentalId.inventoryId.filmId.originalLanguageId.lastUpdate);
							}
							payment.rentalId.inventoryId.filmId.filmActor = payment.rentalId.inventoryId.filmId.filmActor.map(filmActor => {
								filmActor.lastUpdate = GraphQLDateTime.parseValue(filmActor.lastUpdate);
								filmActor.actorId.lastUpdate = GraphQLDateTime.parseValue(filmActor.actorId.lastUpdate);
								return filmActor;
							})
							payment.rentalId.inventoryId.filmId.filmCategory = payment.rentalId.inventoryId.filmId.filmCategory.map(filmCategory => {
								filmCategory.lastUpdate = GraphQLDateTime.parseValue(filmCategory.lastUpdate);
								filmCategory.categoryId.lastUpdate = GraphQLDateTime.parseValue(filmCategory.categoryId.lastUpdate);
								return filmCategory;
							})
							payment.rentalId.staffId.picture = GraphQLBlob.parseValue(payment.rentalId.staffId.picture);
							payment.rentalId.staffId.lastUpdate = GraphQLDateTime.parseValue(payment.rentalId.staffId.lastUpdate);
						}
						payment.staffId.picture = GraphQLBlob.parseValue(payment.staffId.picture);
						payment.staffId.lastUpdate = GraphQLDateTime.parseValue(payment.staffId.lastUpdate);
						payment.staffId.rental = payment.staffId.rental.map(rental => {
							rental.lastUpdate = GraphQLDateTime.parseValue(rental.lastUpdate);
							rental.inventoryId.lastUpdate = GraphQLDateTime.parseValue(rental.inventoryId.lastUpdate);
							rental.inventoryId.filmId.description = GraphQLBlob.parseValue(rental.inventoryId.filmId.description);
							rental.inventoryId.filmId.lastUpdate = GraphQLDateTime.parseValue(rental.inventoryId.filmId.lastUpdate);
							rental.inventoryId.filmId.languageId.lastUpdate = GraphQLDateTime.parseValue(rental.inventoryId.filmId.languageId.lastUpdate);
							if (rental.inventoryId.filmId.originalLanguageId != null) {
								rental.inventoryId.filmId.originalLanguageId.lastUpdate = GraphQLDateTime.parseValue(rental.inventoryId.filmId.originalLanguageId.lastUpdate);
							}
							rental.inventoryId.filmId.filmActor = rental.inventoryId.filmId.filmActor.map(filmActor => {
								filmActor.lastUpdate = GraphQLDateTime.parseValue(filmActor.lastUpdate);
								filmActor.actorId.lastUpdate = GraphQLDateTime.parseValue(filmActor.actorId.lastUpdate);
								return filmActor;
							})
							rental.inventoryId.filmId.filmCategory = rental.inventoryId.filmId.filmCategory.map(filmCategory => {
								filmCategory.lastUpdate = GraphQLDateTime.parseValue(filmCategory.lastUpdate);
								filmCategory.categoryId.lastUpdate = GraphQLDateTime.parseValue(filmCategory.categoryId.lastUpdate);
								return filmCategory;
							})
							return rental;
						})
						return payment;
					})
					customer.rental = customer.rental.map(rental => {
						rental.lastUpdate = GraphQLDateTime.parseValue(rental.lastUpdate);
						rental.payment = rental.payment?.map(payment => {
							payment.lastUpdate = GraphQLDateTime.parseValue(payment.lastUpdate);
							payment.staffId.picture = GraphQLBlob.parseValue(payment.staffId.picture);
							payment.staffId.lastUpdate = GraphQLDateTime.parseValue(payment.staffId.lastUpdate);
							return payment;
						})
						rental.inventoryId.lastUpdate = GraphQLDateTime.parseValue(rental.inventoryId.lastUpdate);
						rental.inventoryId.filmId.description = GraphQLBlob.parseValue(rental.inventoryId.filmId.description);
						rental.inventoryId.filmId.lastUpdate = GraphQLDateTime.parseValue(rental.inventoryId.filmId.lastUpdate);
						rental.inventoryId.filmId.languageId.lastUpdate = GraphQLDateTime.parseValue(rental.inventoryId.filmId.languageId.lastUpdate);
						if (rental.inventoryId.filmId.originalLanguageId != null) {
							rental.inventoryId.filmId.originalLanguageId.lastUpdate = GraphQLDateTime.parseValue(rental.inventoryId.filmId.originalLanguageId.lastUpdate);
						}
						rental.inventoryId.filmId.filmActor = rental.inventoryId.filmId.filmActor.map(filmActor => {
							filmActor.lastUpdate = GraphQLDateTime.parseValue(filmActor.lastUpdate);
							filmActor.actorId.lastUpdate = GraphQLDateTime.parseValue(filmActor.actorId.lastUpdate);
							return filmActor;
						})
						rental.inventoryId.filmId.filmCategory = rental.inventoryId.filmId.filmCategory.map(filmCategory => {
							filmCategory.lastUpdate = GraphQLDateTime.parseValue(filmCategory.lastUpdate);
							filmCategory.categoryId.lastUpdate = GraphQLDateTime.parseValue(filmCategory.categoryId.lastUpdate);
							return filmCategory;
						})
						rental.staffId.picture = GraphQLBlob.parseValue(rental.staffId.picture);
						rental.staffId.lastUpdate = GraphQLDateTime.parseValue(rental.staffId.lastUpdate);
						rental.staffId.payment = rental.staffId.payment.map(payment => {
							payment.lastUpdate = GraphQLDateTime.parseValue(payment.lastUpdate);
							return payment;
						})
						return rental;
					})
					return customer;
				})
				store.inventory = store.inventory.map(inventory => {
					inventory.lastUpdate = GraphQLDateTime.parseValue(inventory.lastUpdate);
					inventory.filmId.description = GraphQLBlob.parseValue(inventory.filmId.description);
					inventory.filmId.lastUpdate = GraphQLDateTime.parseValue(inventory.filmId.lastUpdate);
					inventory.filmId.languageId.lastUpdate = GraphQLDateTime.parseValue(inventory.filmId.languageId.lastUpdate);
					if (inventory.filmId.originalLanguageId != null) {
						inventory.filmId.originalLanguageId.lastUpdate = GraphQLDateTime.parseValue(inventory.filmId.originalLanguageId.lastUpdate);
					}
					inventory.filmId.filmActor = inventory.filmId.filmActor.map(filmActor => {
						filmActor.lastUpdate = GraphQLDateTime.parseValue(filmActor.lastUpdate);
						filmActor.actorId.lastUpdate = GraphQLDateTime.parseValue(filmActor.actorId.lastUpdate);
						return filmActor;
					})
					inventory.filmId.filmCategory = inventory.filmId.filmCategory.map(filmCategory => {
						filmCategory.lastUpdate = GraphQLDateTime.parseValue(filmCategory.lastUpdate);
						filmCategory.categoryId.lastUpdate = GraphQLDateTime.parseValue(filmCategory.categoryId.lastUpdate);
						return filmCategory;
					})
					inventory.rental = inventory.rental.map(rental => {
						rental.lastUpdate = GraphQLDateTime.parseValue(rental.lastUpdate);
						rental.payment = rental.payment?.map(payment => {
							payment.lastUpdate = GraphQLDateTime.parseValue(payment.lastUpdate);
							payment.customerId.lastUpdate = GraphQLDateTime.parseValue(payment.customerId.lastUpdate);
							payment.staffId.picture = GraphQLBlob.parseValue(payment.staffId.picture);
							payment.staffId.lastUpdate = GraphQLDateTime.parseValue(payment.staffId.lastUpdate);
							return payment;
						})
						rental.customerId.lastUpdate = GraphQLDateTime.parseValue(rental.customerId.lastUpdate);
						rental.customerId.payment = rental.customerId.payment.map(payment => {
							payment.lastUpdate = GraphQLDateTime.parseValue(payment.lastUpdate);
							payment.staffId.picture = GraphQLBlob.parseValue(payment.staffId.picture);
							payment.staffId.lastUpdate = GraphQLDateTime.parseValue(payment.staffId.lastUpdate);
							return payment;
						})
						rental.staffId.picture = GraphQLBlob.parseValue(rental.staffId.picture);
						rental.staffId.lastUpdate = GraphQLDateTime.parseValue(rental.staffId.lastUpdate);
						rental.staffId.payment = rental.staffId.payment.map(payment => {
							payment.lastUpdate = GraphQLDateTime.parseValue(payment.lastUpdate);
							payment.customerId.lastUpdate = GraphQLDateTime.parseValue(payment.customerId.lastUpdate);
							return payment;
						})
						return rental;
					})
					return inventory;
				})
				store.staff = store.staff.map(staff => {
					staff.picture = GraphQLBlob.parseValue(staff.picture);
					staff.lastUpdate = GraphQLDateTime.parseValue(staff.lastUpdate);
					staff.payment = staff.payment.map(payment => {
						payment.lastUpdate = GraphQLDateTime.parseValue(payment.lastUpdate);
						payment.customerId.lastUpdate = GraphQLDateTime.parseValue(payment.customerId.lastUpdate);
						payment.customerId.rental = payment.customerId.rental.map(rental => {
							rental.lastUpdate = GraphQLDateTime.parseValue(rental.lastUpdate);
							rental.inventoryId.lastUpdate = GraphQLDateTime.parseValue(rental.inventoryId.lastUpdate);
							rental.inventoryId.filmId.description = GraphQLBlob.parseValue(rental.inventoryId.filmId.description);
							rental.inventoryId.filmId.lastUpdate = GraphQLDateTime.parseValue(rental.inventoryId.filmId.lastUpdate);
							rental.inventoryId.filmId.languageId.lastUpdate = GraphQLDateTime.parseValue(rental.inventoryId.filmId.languageId.lastUpdate);
							if (rental.inventoryId.filmId.originalLanguageId != null) {
								rental.inventoryId.filmId.originalLanguageId.lastUpdate = GraphQLDateTime.parseValue(rental.inventoryId.filmId.originalLanguageId.lastUpdate);
							}
							rental.inventoryId.filmId.filmActor = rental.inventoryId.filmId.filmActor.map(filmActor => {
								filmActor.lastUpdate = GraphQLDateTime.parseValue(filmActor.lastUpdate);
								filmActor.actorId.lastUpdate = GraphQLDateTime.parseValue(filmActor.actorId.lastUpdate);
								return filmActor;
							})
							rental.inventoryId.filmId.filmCategory = rental.inventoryId.filmId.filmCategory.map(filmCategory => {
								filmCategory.lastUpdate = GraphQLDateTime.parseValue(filmCategory.lastUpdate);
								filmCategory.categoryId.lastUpdate = GraphQLDateTime.parseValue(filmCategory.categoryId.lastUpdate);
								return filmCategory;
							})
							return rental;
						})
						if (payment.rentalId != null) {
							payment.rentalId.lastUpdate = GraphQLDateTime.parseValue(payment.rentalId.lastUpdate);
							payment.rentalId.customerId.lastUpdate = GraphQLDateTime.parseValue(payment.rentalId.customerId.lastUpdate);
							payment.rentalId.inventoryId.lastUpdate = GraphQLDateTime.parseValue(payment.rentalId.inventoryId.lastUpdate);
							payment.rentalId.inventoryId.filmId.description = GraphQLBlob.parseValue(payment.rentalId.inventoryId.filmId.description);
							payment.rentalId.inventoryId.filmId.lastUpdate = GraphQLDateTime.parseValue(payment.rentalId.inventoryId.filmId.lastUpdate);
							payment.rentalId.inventoryId.filmId.languageId.lastUpdate = GraphQLDateTime.parseValue(payment.rentalId.inventoryId.filmId.languageId.lastUpdate);
							if (payment.rentalId.inventoryId.filmId.originalLanguageId != null) {
								payment.rentalId.inventoryId.filmId.originalLanguageId.lastUpdate = GraphQLDateTime.parseValue(payment.rentalId.inventoryId.filmId.originalLanguageId.lastUpdate);
							}
							payment.rentalId.inventoryId.filmId.filmActor = payment.rentalId.inventoryId.filmId.filmActor.map(filmActor => {
								filmActor.lastUpdate = GraphQLDateTime.parseValue(filmActor.lastUpdate);
								filmActor.actorId.lastUpdate = GraphQLDateTime.parseValue(filmActor.actorId.lastUpdate);
								return filmActor;
							})
							payment.rentalId.inventoryId.filmId.filmCategory = payment.rentalId.inventoryId.filmId.filmCategory.map(filmCategory => {
								filmCategory.lastUpdate = GraphQLDateTime.parseValue(filmCategory.lastUpdate);
								filmCategory.categoryId.lastUpdate = GraphQLDateTime.parseValue(filmCategory.categoryId.lastUpdate);
								return filmCategory;
							})
						}
						return payment;
					})
					staff.rental = staff.rental.map(rental => {
						rental.lastUpdate = GraphQLDateTime.parseValue(rental.lastUpdate);
						rental.payment = rental.payment?.map(payment => {
							payment.lastUpdate = GraphQLDateTime.parseValue(payment.lastUpdate);
							payment.customerId.lastUpdate = GraphQLDateTime.parseValue(payment.customerId.lastUpdate);
							return payment;
						})
						rental.customerId.lastUpdate = GraphQLDateTime.parseValue(rental.customerId.lastUpdate);
						rental.customerId.payment = rental.customerId.payment.map(payment => {
							payment.lastUpdate = GraphQLDateTime.parseValue(payment.lastUpdate);
							return payment;
						})
						rental.inventoryId.lastUpdate = GraphQLDateTime.parseValue(rental.inventoryId.lastUpdate);
						rental.inventoryId.filmId.description = GraphQLBlob.parseValue(rental.inventoryId.filmId.description);
						rental.inventoryId.filmId.lastUpdate = GraphQLDateTime.parseValue(rental.inventoryId.filmId.lastUpdate);
						rental.inventoryId.filmId.languageId.lastUpdate = GraphQLDateTime.parseValue(rental.inventoryId.filmId.languageId.lastUpdate);
						if (rental.inventoryId.filmId.originalLanguageId != null) {
							rental.inventoryId.filmId.originalLanguageId.lastUpdate = GraphQLDateTime.parseValue(rental.inventoryId.filmId.originalLanguageId.lastUpdate);
						}
						rental.inventoryId.filmId.filmActor = rental.inventoryId.filmId.filmActor.map(filmActor => {
							filmActor.lastUpdate = GraphQLDateTime.parseValue(filmActor.lastUpdate);
							filmActor.actorId.lastUpdate = GraphQLDateTime.parseValue(filmActor.actorId.lastUpdate);
							return filmActor;
						})
						rental.inventoryId.filmId.filmCategory = rental.inventoryId.filmId.filmCategory.map(filmCategory => {
							filmCategory.lastUpdate = GraphQLDateTime.parseValue(filmCategory.lastUpdate);
							filmCategory.categoryId.lastUpdate = GraphQLDateTime.parseValue(filmCategory.categoryId.lastUpdate);
							return filmCategory;
						})
						return rental;
					})
					return staff;
				})
				if (store.managerStaffId != null) {
					store.managerStaffId.picture = GraphQLBlob.parseValue(store.managerStaffId.picture);
					store.managerStaffId.lastUpdate = GraphQLDateTime.parseValue(store.managerStaffId.lastUpdate);
					store.managerStaffId.payment = store.managerStaffId.payment.map(payment => {
						payment.lastUpdate = GraphQLDateTime.parseValue(payment.lastUpdate);
						payment.customerId.lastUpdate = GraphQLDateTime.parseValue(payment.customerId.lastUpdate);
						payment.customerId.rental = payment.customerId.rental.map(rental => {
							rental.lastUpdate = GraphQLDateTime.parseValue(rental.lastUpdate);
							rental.inventoryId.lastUpdate = GraphQLDateTime.parseValue(rental.inventoryId.lastUpdate);
							rental.inventoryId.filmId.description = GraphQLBlob.parseValue(rental.inventoryId.filmId.description);
							rental.inventoryId.filmId.lastUpdate = GraphQLDateTime.parseValue(rental.inventoryId.filmId.lastUpdate);
							rental.inventoryId.filmId.languageId.lastUpdate = GraphQLDateTime.parseValue(rental.inventoryId.filmId.languageId.lastUpdate);
							if (rental.inventoryId.filmId.originalLanguageId != null) {
								rental.inventoryId.filmId.originalLanguageId.lastUpdate = GraphQLDateTime.parseValue(rental.inventoryId.filmId.originalLanguageId.lastUpdate);
							}
							rental.inventoryId.filmId.filmActor = rental.inventoryId.filmId.filmActor.map(filmActor => {
								filmActor.lastUpdate = GraphQLDateTime.parseValue(filmActor.lastUpdate);
								filmActor.actorId.lastUpdate = GraphQLDateTime.parseValue(filmActor.actorId.lastUpdate);
								return filmActor;
							})
							rental.inventoryId.filmId.filmCategory = rental.inventoryId.filmId.filmCategory.map(filmCategory => {
								filmCategory.lastUpdate = GraphQLDateTime.parseValue(filmCategory.lastUpdate);
								filmCategory.categoryId.lastUpdate = GraphQLDateTime.parseValue(filmCategory.categoryId.lastUpdate);
								return filmCategory;
							})
							return rental;
						})
						if (payment.rentalId != null) {
							payment.rentalId.lastUpdate = GraphQLDateTime.parseValue(payment.rentalId.lastUpdate);
							payment.rentalId.customerId.lastUpdate = GraphQLDateTime.parseValue(payment.rentalId.customerId.lastUpdate);
							payment.rentalId.inventoryId.lastUpdate = GraphQLDateTime.parseValue(payment.rentalId.inventoryId.lastUpdate);
							payment.rentalId.inventoryId.filmId.description = GraphQLBlob.parseValue(payment.rentalId.inventoryId.filmId.description);
							payment.rentalId.inventoryId.filmId.lastUpdate = GraphQLDateTime.parseValue(payment.rentalId.inventoryId.filmId.lastUpdate);
							payment.rentalId.inventoryId.filmId.languageId.lastUpdate = GraphQLDateTime.parseValue(payment.rentalId.inventoryId.filmId.languageId.lastUpdate);
							if (payment.rentalId.inventoryId.filmId.originalLanguageId != null) {
								payment.rentalId.inventoryId.filmId.originalLanguageId.lastUpdate = GraphQLDateTime.parseValue(payment.rentalId.inventoryId.filmId.originalLanguageId.lastUpdate);
							}
							payment.rentalId.inventoryId.filmId.filmActor = payment.rentalId.inventoryId.filmId.filmActor.map(filmActor => {
								filmActor.lastUpdate = GraphQLDateTime.parseValue(filmActor.lastUpdate);
								filmActor.actorId.lastUpdate = GraphQLDateTime.parseValue(filmActor.actorId.lastUpdate);
								return filmActor;
							})
							payment.rentalId.inventoryId.filmId.filmCategory = payment.rentalId.inventoryId.filmId.filmCategory.map(filmCategory => {
								filmCategory.lastUpdate = GraphQLDateTime.parseValue(filmCategory.lastUpdate);
								filmCategory.categoryId.lastUpdate = GraphQLDateTime.parseValue(filmCategory.categoryId.lastUpdate);
								return filmCategory;
							})
						}
						return payment;
					})
					store.managerStaffId.rental = store.managerStaffId.rental.map(rental => {
						rental.lastUpdate = GraphQLDateTime.parseValue(rental.lastUpdate);
						rental.payment = rental.payment?.map(payment => {
							payment.lastUpdate = GraphQLDateTime.parseValue(payment.lastUpdate);
							payment.customerId.lastUpdate = GraphQLDateTime.parseValue(payment.customerId.lastUpdate);
							return payment;
						})
						rental.customerId.lastUpdate = GraphQLDateTime.parseValue(rental.customerId.lastUpdate);
						rental.customerId.payment = rental.customerId.payment.map(payment => {
							payment.lastUpdate = GraphQLDateTime.parseValue(payment.lastUpdate);
							return payment;
						})
						rental.inventoryId.lastUpdate = GraphQLDateTime.parseValue(rental.inventoryId.lastUpdate);
						rental.inventoryId.filmId.description = GraphQLBlob.parseValue(rental.inventoryId.filmId.description);
						rental.inventoryId.filmId.lastUpdate = GraphQLDateTime.parseValue(rental.inventoryId.filmId.lastUpdate);
						rental.inventoryId.filmId.languageId.lastUpdate = GraphQLDateTime.parseValue(rental.inventoryId.filmId.languageId.lastUpdate);
						if (rental.inventoryId.filmId.originalLanguageId != null) {
							rental.inventoryId.filmId.originalLanguageId.lastUpdate = GraphQLDateTime.parseValue(rental.inventoryId.filmId.originalLanguageId.lastUpdate);
						}
						rental.inventoryId.filmId.filmActor = rental.inventoryId.filmId.filmActor.map(filmActor => {
							filmActor.lastUpdate = GraphQLDateTime.parseValue(filmActor.lastUpdate);
							filmActor.actorId.lastUpdate = GraphQLDateTime.parseValue(filmActor.actorId.lastUpdate);
							return filmActor;
						})
						rental.inventoryId.filmId.filmCategory = rental.inventoryId.filmId.filmCategory.map(filmCategory => {
							filmCategory.lastUpdate = GraphQLDateTime.parseValue(filmCategory.lastUpdate);
							filmCategory.categoryId.lastUpdate = GraphQLDateTime.parseValue(filmCategory.categoryId.lastUpdate);
							return filmCategory;
						})
						return rental;
					})
				}
				return store;
			})
			return address;
		})
		return city;
	})

	return country;
}

export function decodeCustomer(args: Customer): Customer {
	const customer: any = cloneDeep(args);

	customer.lastUpdate = GraphQLDateTime.parseValue(customer.lastUpdate);
	customer.addressId.lastUpdate = GraphQLDateTime.parseValue(customer.addressId.lastUpdate);
	customer.addressId.cityId.lastUpdate = GraphQLDateTime.parseValue(customer.addressId.cityId.lastUpdate);
	customer.addressId.staff = customer.addressId.staff.map(staff => {
		staff.picture = GraphQLBlob.parseValue(staff.picture);
		staff.lastUpdate = GraphQLDateTime.parseValue(staff.lastUpdate);
		staff.payment = staff.payment.map(payment => {
			payment.lastUpdate = GraphQLDateTime.parseValue(payment.lastUpdate);
			if (payment.rentalId != null) {
				payment.rentalId.lastUpdate = GraphQLDateTime.parseValue(payment.rentalId.lastUpdate);
				payment.rentalId.inventoryId.lastUpdate = GraphQLDateTime.parseValue(payment.rentalId.inventoryId.lastUpdate);
				payment.rentalId.inventoryId.filmId.description = GraphQLBlob.parseValue(payment.rentalId.inventoryId.filmId.description);
				payment.rentalId.inventoryId.filmId.lastUpdate = GraphQLDateTime.parseValue(payment.rentalId.inventoryId.filmId.lastUpdate);
				payment.rentalId.inventoryId.filmId.languageId.lastUpdate = GraphQLDateTime.parseValue(payment.rentalId.inventoryId.filmId.languageId.lastUpdate);
				if (payment.rentalId.inventoryId.filmId.originalLanguageId != null) {
					payment.rentalId.inventoryId.filmId.originalLanguageId.lastUpdate = GraphQLDateTime.parseValue(payment.rentalId.inventoryId.filmId.originalLanguageId.lastUpdate);
				}
				payment.rentalId.inventoryId.filmId.filmActor = payment.rentalId.inventoryId.filmId.filmActor.map(filmActor => {
					filmActor.lastUpdate = GraphQLDateTime.parseValue(filmActor.lastUpdate);
					filmActor.actorId.lastUpdate = GraphQLDateTime.parseValue(filmActor.actorId.lastUpdate);
					return filmActor;
				})
				payment.rentalId.inventoryId.filmId.filmCategory = payment.rentalId.inventoryId.filmId.filmCategory.map(filmCategory => {
					filmCategory.lastUpdate = GraphQLDateTime.parseValue(filmCategory.lastUpdate);
					filmCategory.categoryId.lastUpdate = GraphQLDateTime.parseValue(filmCategory.categoryId.lastUpdate);
					return filmCategory;
				})
				payment.rentalId.inventoryId.storeId.lastUpdate = GraphQLDateTime.parseValue(payment.rentalId.inventoryId.storeId.lastUpdate);
			}
			return payment;
		})
		staff.rental = staff.rental.map(rental => {
			rental.lastUpdate = GraphQLDateTime.parseValue(rental.lastUpdate);
			rental.payment = rental.payment?.map(payment => {
				payment.lastUpdate = GraphQLDateTime.parseValue(payment.lastUpdate);
				return payment;
			})
			rental.inventoryId.lastUpdate = GraphQLDateTime.parseValue(rental.inventoryId.lastUpdate);
			rental.inventoryId.filmId.description = GraphQLBlob.parseValue(rental.inventoryId.filmId.description);
			rental.inventoryId.filmId.lastUpdate = GraphQLDateTime.parseValue(rental.inventoryId.filmId.lastUpdate);
			rental.inventoryId.filmId.languageId.lastUpdate = GraphQLDateTime.parseValue(rental.inventoryId.filmId.languageId.lastUpdate);
			if (rental.inventoryId.filmId.originalLanguageId != null) {
				rental.inventoryId.filmId.originalLanguageId.lastUpdate = GraphQLDateTime.parseValue(rental.inventoryId.filmId.originalLanguageId.lastUpdate);
			}
			rental.inventoryId.filmId.filmActor = rental.inventoryId.filmId.filmActor.map(filmActor => {
				filmActor.lastUpdate = GraphQLDateTime.parseValue(filmActor.lastUpdate);
				filmActor.actorId.lastUpdate = GraphQLDateTime.parseValue(filmActor.actorId.lastUpdate);
				return filmActor;
			})
			rental.inventoryId.filmId.filmCategory = rental.inventoryId.filmId.filmCategory.map(filmCategory => {
				filmCategory.lastUpdate = GraphQLDateTime.parseValue(filmCategory.lastUpdate);
				filmCategory.categoryId.lastUpdate = GraphQLDateTime.parseValue(filmCategory.categoryId.lastUpdate);
				return filmCategory;
			})
			rental.inventoryId.storeId.lastUpdate = GraphQLDateTime.parseValue(rental.inventoryId.storeId.lastUpdate);
			return rental;
		})
		staff.storeId.lastUpdate = GraphQLDateTime.parseValue(staff.storeId.lastUpdate);
		staff.storeId.inventory = staff.storeId.inventory.map(inventory => {
			inventory.lastUpdate = GraphQLDateTime.parseValue(inventory.lastUpdate);
			inventory.filmId.description = GraphQLBlob.parseValue(inventory.filmId.description);
			inventory.filmId.lastUpdate = GraphQLDateTime.parseValue(inventory.filmId.lastUpdate);
			inventory.filmId.languageId.lastUpdate = GraphQLDateTime.parseValue(inventory.filmId.languageId.lastUpdate);
			if (inventory.filmId.originalLanguageId != null) {
				inventory.filmId.originalLanguageId.lastUpdate = GraphQLDateTime.parseValue(inventory.filmId.originalLanguageId.lastUpdate);
			}
			inventory.filmId.filmActor = inventory.filmId.filmActor.map(filmActor => {
				filmActor.lastUpdate = GraphQLDateTime.parseValue(filmActor.lastUpdate);
				filmActor.actorId.lastUpdate = GraphQLDateTime.parseValue(filmActor.actorId.lastUpdate);
				return filmActor;
			})
			inventory.filmId.filmCategory = inventory.filmId.filmCategory.map(filmCategory => {
				filmCategory.lastUpdate = GraphQLDateTime.parseValue(filmCategory.lastUpdate);
				filmCategory.categoryId.lastUpdate = GraphQLDateTime.parseValue(filmCategory.categoryId.lastUpdate);
				return filmCategory;
			})
			inventory.rental = inventory.rental.map(rental => {
				rental.lastUpdate = GraphQLDateTime.parseValue(rental.lastUpdate);
				rental.payment = rental.payment?.map(payment => {
					payment.lastUpdate = GraphQLDateTime.parseValue(payment.lastUpdate);
					return payment;
				})
				return rental;
			})
			return inventory;
		})
		if (staff.managerStore != null) {
			staff.managerStore.lastUpdate = GraphQLDateTime.parseValue(staff.managerStore.lastUpdate);
			staff.managerStore.inventory = staff.managerStore.inventory.map(inventory => {
				inventory.lastUpdate = GraphQLDateTime.parseValue(inventory.lastUpdate);
				inventory.filmId.description = GraphQLBlob.parseValue(inventory.filmId.description);
				inventory.filmId.lastUpdate = GraphQLDateTime.parseValue(inventory.filmId.lastUpdate);
				inventory.filmId.languageId.lastUpdate = GraphQLDateTime.parseValue(inventory.filmId.languageId.lastUpdate);
				if (inventory.filmId.originalLanguageId != null) {
					inventory.filmId.originalLanguageId.lastUpdate = GraphQLDateTime.parseValue(inventory.filmId.originalLanguageId.lastUpdate);
				}
				inventory.filmId.filmActor = inventory.filmId.filmActor.map(filmActor => {
					filmActor.lastUpdate = GraphQLDateTime.parseValue(filmActor.lastUpdate);
					filmActor.actorId.lastUpdate = GraphQLDateTime.parseValue(filmActor.actorId.lastUpdate);
					return filmActor;
				})
				inventory.filmId.filmCategory = inventory.filmId.filmCategory.map(filmCategory => {
					filmCategory.lastUpdate = GraphQLDateTime.parseValue(filmCategory.lastUpdate);
					filmCategory.categoryId.lastUpdate = GraphQLDateTime.parseValue(filmCategory.categoryId.lastUpdate);
					return filmCategory;
				})
				inventory.rental = inventory.rental.map(rental => {
					rental.lastUpdate = GraphQLDateTime.parseValue(rental.lastUpdate);
					rental.payment = rental.payment?.map(payment => {
						payment.lastUpdate = GraphQLDateTime.parseValue(payment.lastUpdate);
						return payment;
					})
					return rental;
				})
				return inventory;
			})
		}
		return staff;
	})
	customer.addressId.store = customer.addressId.store.map(store => {
		store.lastUpdate = GraphQLDateTime.parseValue(store.lastUpdate);
		store.inventory = store.inventory.map(inventory => {
			inventory.lastUpdate = GraphQLDateTime.parseValue(inventory.lastUpdate);
			inventory.filmId.description = GraphQLBlob.parseValue(inventory.filmId.description);
			inventory.filmId.lastUpdate = GraphQLDateTime.parseValue(inventory.filmId.lastUpdate);
			inventory.filmId.languageId.lastUpdate = GraphQLDateTime.parseValue(inventory.filmId.languageId.lastUpdate);
			if (inventory.filmId.originalLanguageId != null) {
				inventory.filmId.originalLanguageId.lastUpdate = GraphQLDateTime.parseValue(inventory.filmId.originalLanguageId.lastUpdate);
			}
			inventory.filmId.filmActor = inventory.filmId.filmActor.map(filmActor => {
				filmActor.lastUpdate = GraphQLDateTime.parseValue(filmActor.lastUpdate);
				filmActor.actorId.lastUpdate = GraphQLDateTime.parseValue(filmActor.actorId.lastUpdate);
				return filmActor;
			})
			inventory.filmId.filmCategory = inventory.filmId.filmCategory.map(filmCategory => {
				filmCategory.lastUpdate = GraphQLDateTime.parseValue(filmCategory.lastUpdate);
				filmCategory.categoryId.lastUpdate = GraphQLDateTime.parseValue(filmCategory.categoryId.lastUpdate);
				return filmCategory;
			})
			inventory.rental = inventory.rental.map(rental => {
				rental.lastUpdate = GraphQLDateTime.parseValue(rental.lastUpdate);
				rental.payment = rental.payment?.map(payment => {
					payment.lastUpdate = GraphQLDateTime.parseValue(payment.lastUpdate);
					payment.staffId.picture = GraphQLBlob.parseValue(payment.staffId.picture);
					payment.staffId.lastUpdate = GraphQLDateTime.parseValue(payment.staffId.lastUpdate);
					return payment;
				})
				rental.staffId.picture = GraphQLBlob.parseValue(rental.staffId.picture);
				rental.staffId.lastUpdate = GraphQLDateTime.parseValue(rental.staffId.lastUpdate);
				rental.staffId.payment = rental.staffId.payment.map(payment => {
					payment.lastUpdate = GraphQLDateTime.parseValue(payment.lastUpdate);
					return payment;
				})
				return rental;
			})
			return inventory;
		})
		store.staff = store.staff.map(staff => {
			staff.picture = GraphQLBlob.parseValue(staff.picture);
			staff.lastUpdate = GraphQLDateTime.parseValue(staff.lastUpdate);
			staff.payment = staff.payment.map(payment => {
				payment.lastUpdate = GraphQLDateTime.parseValue(payment.lastUpdate);
				if (payment.rentalId != null) {
					payment.rentalId.lastUpdate = GraphQLDateTime.parseValue(payment.rentalId.lastUpdate);
					payment.rentalId.inventoryId.lastUpdate = GraphQLDateTime.parseValue(payment.rentalId.inventoryId.lastUpdate);
					payment.rentalId.inventoryId.filmId.description = GraphQLBlob.parseValue(payment.rentalId.inventoryId.filmId.description);
					payment.rentalId.inventoryId.filmId.lastUpdate = GraphQLDateTime.parseValue(payment.rentalId.inventoryId.filmId.lastUpdate);
					payment.rentalId.inventoryId.filmId.languageId.lastUpdate = GraphQLDateTime.parseValue(payment.rentalId.inventoryId.filmId.languageId.lastUpdate);
					if (payment.rentalId.inventoryId.filmId.originalLanguageId != null) {
						payment.rentalId.inventoryId.filmId.originalLanguageId.lastUpdate = GraphQLDateTime.parseValue(payment.rentalId.inventoryId.filmId.originalLanguageId.lastUpdate);
					}
					payment.rentalId.inventoryId.filmId.filmActor = payment.rentalId.inventoryId.filmId.filmActor.map(filmActor => {
						filmActor.lastUpdate = GraphQLDateTime.parseValue(filmActor.lastUpdate);
						filmActor.actorId.lastUpdate = GraphQLDateTime.parseValue(filmActor.actorId.lastUpdate);
						return filmActor;
					})
					payment.rentalId.inventoryId.filmId.filmCategory = payment.rentalId.inventoryId.filmId.filmCategory.map(filmCategory => {
						filmCategory.lastUpdate = GraphQLDateTime.parseValue(filmCategory.lastUpdate);
						filmCategory.categoryId.lastUpdate = GraphQLDateTime.parseValue(filmCategory.categoryId.lastUpdate);
						return filmCategory;
					})
				}
				return payment;
			})
			staff.rental = staff.rental.map(rental => {
				rental.lastUpdate = GraphQLDateTime.parseValue(rental.lastUpdate);
				rental.payment = rental.payment?.map(payment => {
					payment.lastUpdate = GraphQLDateTime.parseValue(payment.lastUpdate);
					return payment;
				})
				rental.inventoryId.lastUpdate = GraphQLDateTime.parseValue(rental.inventoryId.lastUpdate);
				rental.inventoryId.filmId.description = GraphQLBlob.parseValue(rental.inventoryId.filmId.description);
				rental.inventoryId.filmId.lastUpdate = GraphQLDateTime.parseValue(rental.inventoryId.filmId.lastUpdate);
				rental.inventoryId.filmId.languageId.lastUpdate = GraphQLDateTime.parseValue(rental.inventoryId.filmId.languageId.lastUpdate);
				if (rental.inventoryId.filmId.originalLanguageId != null) {
					rental.inventoryId.filmId.originalLanguageId.lastUpdate = GraphQLDateTime.parseValue(rental.inventoryId.filmId.originalLanguageId.lastUpdate);
				}
				rental.inventoryId.filmId.filmActor = rental.inventoryId.filmId.filmActor.map(filmActor => {
					filmActor.lastUpdate = GraphQLDateTime.parseValue(filmActor.lastUpdate);
					filmActor.actorId.lastUpdate = GraphQLDateTime.parseValue(filmActor.actorId.lastUpdate);
					return filmActor;
				})
				rental.inventoryId.filmId.filmCategory = rental.inventoryId.filmId.filmCategory.map(filmCategory => {
					filmCategory.lastUpdate = GraphQLDateTime.parseValue(filmCategory.lastUpdate);
					filmCategory.categoryId.lastUpdate = GraphQLDateTime.parseValue(filmCategory.categoryId.lastUpdate);
					return filmCategory;
				})
				return rental;
			})
			return staff;
		})
		if (store.managerStaffId != null) {
			store.managerStaffId.picture = GraphQLBlob.parseValue(store.managerStaffId.picture);
			store.managerStaffId.lastUpdate = GraphQLDateTime.parseValue(store.managerStaffId.lastUpdate);
			store.managerStaffId.payment = store.managerStaffId.payment.map(payment => {
				payment.lastUpdate = GraphQLDateTime.parseValue(payment.lastUpdate);
				if (payment.rentalId != null) {
					payment.rentalId.lastUpdate = GraphQLDateTime.parseValue(payment.rentalId.lastUpdate);
					payment.rentalId.inventoryId.lastUpdate = GraphQLDateTime.parseValue(payment.rentalId.inventoryId.lastUpdate);
					payment.rentalId.inventoryId.filmId.description = GraphQLBlob.parseValue(payment.rentalId.inventoryId.filmId.description);
					payment.rentalId.inventoryId.filmId.lastUpdate = GraphQLDateTime.parseValue(payment.rentalId.inventoryId.filmId.lastUpdate);
					payment.rentalId.inventoryId.filmId.languageId.lastUpdate = GraphQLDateTime.parseValue(payment.rentalId.inventoryId.filmId.languageId.lastUpdate);
					if (payment.rentalId.inventoryId.filmId.originalLanguageId != null) {
						payment.rentalId.inventoryId.filmId.originalLanguageId.lastUpdate = GraphQLDateTime.parseValue(payment.rentalId.inventoryId.filmId.originalLanguageId.lastUpdate);
					}
					payment.rentalId.inventoryId.filmId.filmActor = payment.rentalId.inventoryId.filmId.filmActor.map(filmActor => {
						filmActor.lastUpdate = GraphQLDateTime.parseValue(filmActor.lastUpdate);
						filmActor.actorId.lastUpdate = GraphQLDateTime.parseValue(filmActor.actorId.lastUpdate);
						return filmActor;
					})
					payment.rentalId.inventoryId.filmId.filmCategory = payment.rentalId.inventoryId.filmId.filmCategory.map(filmCategory => {
						filmCategory.lastUpdate = GraphQLDateTime.parseValue(filmCategory.lastUpdate);
						filmCategory.categoryId.lastUpdate = GraphQLDateTime.parseValue(filmCategory.categoryId.lastUpdate);
						return filmCategory;
					})
				}
				return payment;
			})
			store.managerStaffId.rental = store.managerStaffId.rental.map(rental => {
				rental.lastUpdate = GraphQLDateTime.parseValue(rental.lastUpdate);
				rental.payment = rental.payment?.map(payment => {
					payment.lastUpdate = GraphQLDateTime.parseValue(payment.lastUpdate);
					return payment;
				})
				rental.inventoryId.lastUpdate = GraphQLDateTime.parseValue(rental.inventoryId.lastUpdate);
				rental.inventoryId.filmId.description = GraphQLBlob.parseValue(rental.inventoryId.filmId.description);
				rental.inventoryId.filmId.lastUpdate = GraphQLDateTime.parseValue(rental.inventoryId.filmId.lastUpdate);
				rental.inventoryId.filmId.languageId.lastUpdate = GraphQLDateTime.parseValue(rental.inventoryId.filmId.languageId.lastUpdate);
				if (rental.inventoryId.filmId.originalLanguageId != null) {
					rental.inventoryId.filmId.originalLanguageId.lastUpdate = GraphQLDateTime.parseValue(rental.inventoryId.filmId.originalLanguageId.lastUpdate);
				}
				rental.inventoryId.filmId.filmActor = rental.inventoryId.filmId.filmActor.map(filmActor => {
					filmActor.lastUpdate = GraphQLDateTime.parseValue(filmActor.lastUpdate);
					filmActor.actorId.lastUpdate = GraphQLDateTime.parseValue(filmActor.actorId.lastUpdate);
					return filmActor;
				})
				rental.inventoryId.filmId.filmCategory = rental.inventoryId.filmId.filmCategory.map(filmCategory => {
					filmCategory.lastUpdate = GraphQLDateTime.parseValue(filmCategory.lastUpdate);
					filmCategory.categoryId.lastUpdate = GraphQLDateTime.parseValue(filmCategory.categoryId.lastUpdate);
					return filmCategory;
				})
				return rental;
			})
		}
		return store;
	})
	customer.storeId.lastUpdate = GraphQLDateTime.parseValue(customer.storeId.lastUpdate);
	customer.storeId.inventory = customer.storeId.inventory.map(inventory => {
		inventory.lastUpdate = GraphQLDateTime.parseValue(inventory.lastUpdate);
		inventory.filmId.description = GraphQLBlob.parseValue(inventory.filmId.description);
		inventory.filmId.lastUpdate = GraphQLDateTime.parseValue(inventory.filmId.lastUpdate);
		inventory.filmId.languageId.lastUpdate = GraphQLDateTime.parseValue(inventory.filmId.languageId.lastUpdate);
		if (inventory.filmId.originalLanguageId != null) {
			inventory.filmId.originalLanguageId.lastUpdate = GraphQLDateTime.parseValue(inventory.filmId.originalLanguageId.lastUpdate);
		}
		inventory.filmId.filmActor = inventory.filmId.filmActor.map(filmActor => {
			filmActor.lastUpdate = GraphQLDateTime.parseValue(filmActor.lastUpdate);
			filmActor.actorId.lastUpdate = GraphQLDateTime.parseValue(filmActor.actorId.lastUpdate);
			return filmActor;
		})
		inventory.filmId.filmCategory = inventory.filmId.filmCategory.map(filmCategory => {
			filmCategory.lastUpdate = GraphQLDateTime.parseValue(filmCategory.lastUpdate);
			filmCategory.categoryId.lastUpdate = GraphQLDateTime.parseValue(filmCategory.categoryId.lastUpdate);
			return filmCategory;
		})
		inventory.rental = inventory.rental.map(rental => {
			rental.lastUpdate = GraphQLDateTime.parseValue(rental.lastUpdate);
			rental.payment = rental.payment?.map(payment => {
				payment.lastUpdate = GraphQLDateTime.parseValue(payment.lastUpdate);
				payment.staffId.picture = GraphQLBlob.parseValue(payment.staffId.picture);
				payment.staffId.lastUpdate = GraphQLDateTime.parseValue(payment.staffId.lastUpdate);
				payment.staffId.addressId.lastUpdate = GraphQLDateTime.parseValue(payment.staffId.addressId.lastUpdate);
				payment.staffId.addressId.cityId.lastUpdate = GraphQLDateTime.parseValue(payment.staffId.addressId.cityId.lastUpdate);
				return payment;
			})
			rental.staffId.picture = GraphQLBlob.parseValue(rental.staffId.picture);
			rental.staffId.lastUpdate = GraphQLDateTime.parseValue(rental.staffId.lastUpdate);
			rental.staffId.payment = rental.staffId.payment.map(payment => {
				payment.lastUpdate = GraphQLDateTime.parseValue(payment.lastUpdate);
				return payment;
			})
			rental.staffId.addressId.lastUpdate = GraphQLDateTime.parseValue(rental.staffId.addressId.lastUpdate);
			rental.staffId.addressId.cityId.lastUpdate = GraphQLDateTime.parseValue(rental.staffId.addressId.cityId.lastUpdate);
			return rental;
		})
		return inventory;
	})
	customer.storeId.staff = customer.storeId.staff.map(staff => {
		staff.picture = GraphQLBlob.parseValue(staff.picture);
		staff.lastUpdate = GraphQLDateTime.parseValue(staff.lastUpdate);
		staff.payment = staff.payment.map(payment => {
			payment.lastUpdate = GraphQLDateTime.parseValue(payment.lastUpdate);
			if (payment.rentalId != null) {
				payment.rentalId.lastUpdate = GraphQLDateTime.parseValue(payment.rentalId.lastUpdate);
				payment.rentalId.inventoryId.lastUpdate = GraphQLDateTime.parseValue(payment.rentalId.inventoryId.lastUpdate);
				payment.rentalId.inventoryId.filmId.description = GraphQLBlob.parseValue(payment.rentalId.inventoryId.filmId.description);
				payment.rentalId.inventoryId.filmId.lastUpdate = GraphQLDateTime.parseValue(payment.rentalId.inventoryId.filmId.lastUpdate);
				payment.rentalId.inventoryId.filmId.languageId.lastUpdate = GraphQLDateTime.parseValue(payment.rentalId.inventoryId.filmId.languageId.lastUpdate);
				if (payment.rentalId.inventoryId.filmId.originalLanguageId != null) {
					payment.rentalId.inventoryId.filmId.originalLanguageId.lastUpdate = GraphQLDateTime.parseValue(payment.rentalId.inventoryId.filmId.originalLanguageId.lastUpdate);
				}
				payment.rentalId.inventoryId.filmId.filmActor = payment.rentalId.inventoryId.filmId.filmActor.map(filmActor => {
					filmActor.lastUpdate = GraphQLDateTime.parseValue(filmActor.lastUpdate);
					filmActor.actorId.lastUpdate = GraphQLDateTime.parseValue(filmActor.actorId.lastUpdate);
					return filmActor;
				})
				payment.rentalId.inventoryId.filmId.filmCategory = payment.rentalId.inventoryId.filmId.filmCategory.map(filmCategory => {
					filmCategory.lastUpdate = GraphQLDateTime.parseValue(filmCategory.lastUpdate);
					filmCategory.categoryId.lastUpdate = GraphQLDateTime.parseValue(filmCategory.categoryId.lastUpdate);
					return filmCategory;
				})
			}
			return payment;
		})
		staff.rental = staff.rental.map(rental => {
			rental.lastUpdate = GraphQLDateTime.parseValue(rental.lastUpdate);
			rental.payment = rental.payment?.map(payment => {
				payment.lastUpdate = GraphQLDateTime.parseValue(payment.lastUpdate);
				return payment;
			})
			rental.inventoryId.lastUpdate = GraphQLDateTime.parseValue(rental.inventoryId.lastUpdate);
			rental.inventoryId.filmId.description = GraphQLBlob.parseValue(rental.inventoryId.filmId.description);
			rental.inventoryId.filmId.lastUpdate = GraphQLDateTime.parseValue(rental.inventoryId.filmId.lastUpdate);
			rental.inventoryId.filmId.languageId.lastUpdate = GraphQLDateTime.parseValue(rental.inventoryId.filmId.languageId.lastUpdate);
			if (rental.inventoryId.filmId.originalLanguageId != null) {
				rental.inventoryId.filmId.originalLanguageId.lastUpdate = GraphQLDateTime.parseValue(rental.inventoryId.filmId.originalLanguageId.lastUpdate);
			}
			rental.inventoryId.filmId.filmActor = rental.inventoryId.filmId.filmActor.map(filmActor => {
				filmActor.lastUpdate = GraphQLDateTime.parseValue(filmActor.lastUpdate);
				filmActor.actorId.lastUpdate = GraphQLDateTime.parseValue(filmActor.actorId.lastUpdate);
				return filmActor;
			})
			rental.inventoryId.filmId.filmCategory = rental.inventoryId.filmId.filmCategory.map(filmCategory => {
				filmCategory.lastUpdate = GraphQLDateTime.parseValue(filmCategory.lastUpdate);
				filmCategory.categoryId.lastUpdate = GraphQLDateTime.parseValue(filmCategory.categoryId.lastUpdate);
				return filmCategory;
			})
			return rental;
		})
		staff.addressId.lastUpdate = GraphQLDateTime.parseValue(staff.addressId.lastUpdate);
		staff.addressId.cityId.lastUpdate = GraphQLDateTime.parseValue(staff.addressId.cityId.lastUpdate);
		return staff;
	})
	customer.storeId.addressId.lastUpdate = GraphQLDateTime.parseValue(customer.storeId.addressId.lastUpdate);
	customer.storeId.addressId.cityId.lastUpdate = GraphQLDateTime.parseValue(customer.storeId.addressId.cityId.lastUpdate);
	customer.storeId.addressId.staff = customer.storeId.addressId.staff.map(staff => {
		staff.picture = GraphQLBlob.parseValue(staff.picture);
		staff.lastUpdate = GraphQLDateTime.parseValue(staff.lastUpdate);
		staff.payment = staff.payment.map(payment => {
			payment.lastUpdate = GraphQLDateTime.parseValue(payment.lastUpdate);
			if (payment.rentalId != null) {
				payment.rentalId.lastUpdate = GraphQLDateTime.parseValue(payment.rentalId.lastUpdate);
				payment.rentalId.inventoryId.lastUpdate = GraphQLDateTime.parseValue(payment.rentalId.inventoryId.lastUpdate);
				payment.rentalId.inventoryId.filmId.description = GraphQLBlob.parseValue(payment.rentalId.inventoryId.filmId.description);
				payment.rentalId.inventoryId.filmId.lastUpdate = GraphQLDateTime.parseValue(payment.rentalId.inventoryId.filmId.lastUpdate);
				payment.rentalId.inventoryId.filmId.languageId.lastUpdate = GraphQLDateTime.parseValue(payment.rentalId.inventoryId.filmId.languageId.lastUpdate);
				if (payment.rentalId.inventoryId.filmId.originalLanguageId != null) {
					payment.rentalId.inventoryId.filmId.originalLanguageId.lastUpdate = GraphQLDateTime.parseValue(payment.rentalId.inventoryId.filmId.originalLanguageId.lastUpdate);
				}
				payment.rentalId.inventoryId.filmId.filmActor = payment.rentalId.inventoryId.filmId.filmActor.map(filmActor => {
					filmActor.lastUpdate = GraphQLDateTime.parseValue(filmActor.lastUpdate);
					filmActor.actorId.lastUpdate = GraphQLDateTime.parseValue(filmActor.actorId.lastUpdate);
					return filmActor;
				})
				payment.rentalId.inventoryId.filmId.filmCategory = payment.rentalId.inventoryId.filmId.filmCategory.map(filmCategory => {
					filmCategory.lastUpdate = GraphQLDateTime.parseValue(filmCategory.lastUpdate);
					filmCategory.categoryId.lastUpdate = GraphQLDateTime.parseValue(filmCategory.categoryId.lastUpdate);
					return filmCategory;
				})
			}
			return payment;
		})
		staff.rental = staff.rental.map(rental => {
			rental.lastUpdate = GraphQLDateTime.parseValue(rental.lastUpdate);
			rental.payment = rental.payment?.map(payment => {
				payment.lastUpdate = GraphQLDateTime.parseValue(payment.lastUpdate);
				return payment;
			})
			rental.inventoryId.lastUpdate = GraphQLDateTime.parseValue(rental.inventoryId.lastUpdate);
			rental.inventoryId.filmId.description = GraphQLBlob.parseValue(rental.inventoryId.filmId.description);
			rental.inventoryId.filmId.lastUpdate = GraphQLDateTime.parseValue(rental.inventoryId.filmId.lastUpdate);
			rental.inventoryId.filmId.languageId.lastUpdate = GraphQLDateTime.parseValue(rental.inventoryId.filmId.languageId.lastUpdate);
			if (rental.inventoryId.filmId.originalLanguageId != null) {
				rental.inventoryId.filmId.originalLanguageId.lastUpdate = GraphQLDateTime.parseValue(rental.inventoryId.filmId.originalLanguageId.lastUpdate);
			}
			rental.inventoryId.filmId.filmActor = rental.inventoryId.filmId.filmActor.map(filmActor => {
				filmActor.lastUpdate = GraphQLDateTime.parseValue(filmActor.lastUpdate);
				filmActor.actorId.lastUpdate = GraphQLDateTime.parseValue(filmActor.actorId.lastUpdate);
				return filmActor;
			})
			rental.inventoryId.filmId.filmCategory = rental.inventoryId.filmId.filmCategory.map(filmCategory => {
				filmCategory.lastUpdate = GraphQLDateTime.parseValue(filmCategory.lastUpdate);
				filmCategory.categoryId.lastUpdate = GraphQLDateTime.parseValue(filmCategory.categoryId.lastUpdate);
				return filmCategory;
			})
			return rental;
		})
		return staff;
	})
	if (customer.storeId.managerStaffId != null) {
		customer.storeId.managerStaffId.picture = GraphQLBlob.parseValue(customer.storeId.managerStaffId.picture);
		customer.storeId.managerStaffId.lastUpdate = GraphQLDateTime.parseValue(customer.storeId.managerStaffId.lastUpdate);
		customer.storeId.managerStaffId.payment = customer.storeId.managerStaffId.payment.map(payment => {
			payment.lastUpdate = GraphQLDateTime.parseValue(payment.lastUpdate);
			if (payment.rentalId != null) {
				payment.rentalId.lastUpdate = GraphQLDateTime.parseValue(payment.rentalId.lastUpdate);
				payment.rentalId.inventoryId.lastUpdate = GraphQLDateTime.parseValue(payment.rentalId.inventoryId.lastUpdate);
				payment.rentalId.inventoryId.filmId.description = GraphQLBlob.parseValue(payment.rentalId.inventoryId.filmId.description);
				payment.rentalId.inventoryId.filmId.lastUpdate = GraphQLDateTime.parseValue(payment.rentalId.inventoryId.filmId.lastUpdate);
				payment.rentalId.inventoryId.filmId.languageId.lastUpdate = GraphQLDateTime.parseValue(payment.rentalId.inventoryId.filmId.languageId.lastUpdate);
				if (payment.rentalId.inventoryId.filmId.originalLanguageId != null) {
					payment.rentalId.inventoryId.filmId.originalLanguageId.lastUpdate = GraphQLDateTime.parseValue(payment.rentalId.inventoryId.filmId.originalLanguageId.lastUpdate);
				}
				payment.rentalId.inventoryId.filmId.filmActor = payment.rentalId.inventoryId.filmId.filmActor.map(filmActor => {
					filmActor.lastUpdate = GraphQLDateTime.parseValue(filmActor.lastUpdate);
					filmActor.actorId.lastUpdate = GraphQLDateTime.parseValue(filmActor.actorId.lastUpdate);
					return filmActor;
				})
				payment.rentalId.inventoryId.filmId.filmCategory = payment.rentalId.inventoryId.filmId.filmCategory.map(filmCategory => {
					filmCategory.lastUpdate = GraphQLDateTime.parseValue(filmCategory.lastUpdate);
					filmCategory.categoryId.lastUpdate = GraphQLDateTime.parseValue(filmCategory.categoryId.lastUpdate);
					return filmCategory;
				})
			}
			return payment;
		})
		customer.storeId.managerStaffId.rental = customer.storeId.managerStaffId.rental.map(rental => {
			rental.lastUpdate = GraphQLDateTime.parseValue(rental.lastUpdate);
			rental.payment = rental.payment?.map(payment => {
				payment.lastUpdate = GraphQLDateTime.parseValue(payment.lastUpdate);
				return payment;
			})
			rental.inventoryId.lastUpdate = GraphQLDateTime.parseValue(rental.inventoryId.lastUpdate);
			rental.inventoryId.filmId.description = GraphQLBlob.parseValue(rental.inventoryId.filmId.description);
			rental.inventoryId.filmId.lastUpdate = GraphQLDateTime.parseValue(rental.inventoryId.filmId.lastUpdate);
			rental.inventoryId.filmId.languageId.lastUpdate = GraphQLDateTime.parseValue(rental.inventoryId.filmId.languageId.lastUpdate);
			if (rental.inventoryId.filmId.originalLanguageId != null) {
				rental.inventoryId.filmId.originalLanguageId.lastUpdate = GraphQLDateTime.parseValue(rental.inventoryId.filmId.originalLanguageId.lastUpdate);
			}
			rental.inventoryId.filmId.filmActor = rental.inventoryId.filmId.filmActor.map(filmActor => {
				filmActor.lastUpdate = GraphQLDateTime.parseValue(filmActor.lastUpdate);
				filmActor.actorId.lastUpdate = GraphQLDateTime.parseValue(filmActor.actorId.lastUpdate);
				return filmActor;
			})
			rental.inventoryId.filmId.filmCategory = rental.inventoryId.filmId.filmCategory.map(filmCategory => {
				filmCategory.lastUpdate = GraphQLDateTime.parseValue(filmCategory.lastUpdate);
				filmCategory.categoryId.lastUpdate = GraphQLDateTime.parseValue(filmCategory.categoryId.lastUpdate);
				return filmCategory;
			})
			return rental;
		})
		customer.storeId.managerStaffId.addressId.lastUpdate = GraphQLDateTime.parseValue(customer.storeId.managerStaffId.addressId.lastUpdate);
		customer.storeId.managerStaffId.addressId.cityId.lastUpdate = GraphQLDateTime.parseValue(customer.storeId.managerStaffId.addressId.cityId.lastUpdate);
	}
	customer.payment = customer.payment.map(payment => {
		payment.lastUpdate = GraphQLDateTime.parseValue(payment.lastUpdate);
		if (payment.rentalId != null) {
			payment.rentalId.lastUpdate = GraphQLDateTime.parseValue(payment.rentalId.lastUpdate);
			payment.rentalId.inventoryId.lastUpdate = GraphQLDateTime.parseValue(payment.rentalId.inventoryId.lastUpdate);
			payment.rentalId.inventoryId.filmId.description = GraphQLBlob.parseValue(payment.rentalId.inventoryId.filmId.description);
			payment.rentalId.inventoryId.filmId.lastUpdate = GraphQLDateTime.parseValue(payment.rentalId.inventoryId.filmId.lastUpdate);
			payment.rentalId.inventoryId.filmId.languageId.lastUpdate = GraphQLDateTime.parseValue(payment.rentalId.inventoryId.filmId.languageId.lastUpdate);
			if (payment.rentalId.inventoryId.filmId.originalLanguageId != null) {
				payment.rentalId.inventoryId.filmId.originalLanguageId.lastUpdate = GraphQLDateTime.parseValue(payment.rentalId.inventoryId.filmId.originalLanguageId.lastUpdate);
			}
			payment.rentalId.inventoryId.filmId.filmActor = payment.rentalId.inventoryId.filmId.filmActor.map(filmActor => {
				filmActor.lastUpdate = GraphQLDateTime.parseValue(filmActor.lastUpdate);
				filmActor.actorId.lastUpdate = GraphQLDateTime.parseValue(filmActor.actorId.lastUpdate);
				return filmActor;
			})
			payment.rentalId.inventoryId.filmId.filmCategory = payment.rentalId.inventoryId.filmId.filmCategory.map(filmCategory => {
				filmCategory.lastUpdate = GraphQLDateTime.parseValue(filmCategory.lastUpdate);
				filmCategory.categoryId.lastUpdate = GraphQLDateTime.parseValue(filmCategory.categoryId.lastUpdate);
				return filmCategory;
			})
			payment.rentalId.inventoryId.storeId.lastUpdate = GraphQLDateTime.parseValue(payment.rentalId.inventoryId.storeId.lastUpdate);
			payment.rentalId.inventoryId.storeId.staff = payment.rentalId.inventoryId.storeId.staff.map(staff => {
				staff.picture = GraphQLBlob.parseValue(staff.picture);
				staff.lastUpdate = GraphQLDateTime.parseValue(staff.lastUpdate);
				staff.addressId.lastUpdate = GraphQLDateTime.parseValue(staff.addressId.lastUpdate);
				staff.addressId.cityId.lastUpdate = GraphQLDateTime.parseValue(staff.addressId.cityId.lastUpdate);
				return staff;
			})
			payment.rentalId.inventoryId.storeId.addressId.lastUpdate = GraphQLDateTime.parseValue(payment.rentalId.inventoryId.storeId.addressId.lastUpdate);
			payment.rentalId.inventoryId.storeId.addressId.cityId.lastUpdate = GraphQLDateTime.parseValue(payment.rentalId.inventoryId.storeId.addressId.cityId.lastUpdate);
			payment.rentalId.inventoryId.storeId.addressId.staff = payment.rentalId.inventoryId.storeId.addressId.staff.map(staff => {
				staff.picture = GraphQLBlob.parseValue(staff.picture);
				staff.lastUpdate = GraphQLDateTime.parseValue(staff.lastUpdate);
				return staff;
			})
			if (payment.rentalId.inventoryId.storeId.managerStaffId != null) {
				payment.rentalId.inventoryId.storeId.managerStaffId.picture = GraphQLBlob.parseValue(payment.rentalId.inventoryId.storeId.managerStaffId.picture);
				payment.rentalId.inventoryId.storeId.managerStaffId.lastUpdate = GraphQLDateTime.parseValue(payment.rentalId.inventoryId.storeId.managerStaffId.lastUpdate);
				payment.rentalId.inventoryId.storeId.managerStaffId.addressId.lastUpdate = GraphQLDateTime.parseValue(payment.rentalId.inventoryId.storeId.managerStaffId.addressId.lastUpdate);
				payment.rentalId.inventoryId.storeId.managerStaffId.addressId.cityId.lastUpdate = GraphQLDateTime.parseValue(payment.rentalId.inventoryId.storeId.managerStaffId.addressId.cityId.lastUpdate);
			}
			payment.rentalId.staffId.picture = GraphQLBlob.parseValue(payment.rentalId.staffId.picture);
			payment.rentalId.staffId.lastUpdate = GraphQLDateTime.parseValue(payment.rentalId.staffId.lastUpdate);
			payment.rentalId.staffId.addressId.lastUpdate = GraphQLDateTime.parseValue(payment.rentalId.staffId.addressId.lastUpdate);
			payment.rentalId.staffId.addressId.cityId.lastUpdate = GraphQLDateTime.parseValue(payment.rentalId.staffId.addressId.cityId.lastUpdate);
			payment.rentalId.staffId.addressId.store = payment.rentalId.staffId.addressId.store.map(store => {
				store.lastUpdate = GraphQLDateTime.parseValue(store.lastUpdate);
				store.inventory = store.inventory.map(inventory => {
					inventory.lastUpdate = GraphQLDateTime.parseValue(inventory.lastUpdate);
					inventory.filmId.description = GraphQLBlob.parseValue(inventory.filmId.description);
					inventory.filmId.lastUpdate = GraphQLDateTime.parseValue(inventory.filmId.lastUpdate);
					inventory.filmId.languageId.lastUpdate = GraphQLDateTime.parseValue(inventory.filmId.languageId.lastUpdate);
					if (inventory.filmId.originalLanguageId != null) {
						inventory.filmId.originalLanguageId.lastUpdate = GraphQLDateTime.parseValue(inventory.filmId.originalLanguageId.lastUpdate);
					}
					inventory.filmId.filmActor = inventory.filmId.filmActor.map(filmActor => {
						filmActor.lastUpdate = GraphQLDateTime.parseValue(filmActor.lastUpdate);
						filmActor.actorId.lastUpdate = GraphQLDateTime.parseValue(filmActor.actorId.lastUpdate);
						return filmActor;
					})
					inventory.filmId.filmCategory = inventory.filmId.filmCategory.map(filmCategory => {
						filmCategory.lastUpdate = GraphQLDateTime.parseValue(filmCategory.lastUpdate);
						filmCategory.categoryId.lastUpdate = GraphQLDateTime.parseValue(filmCategory.categoryId.lastUpdate);
						return filmCategory;
					})
					return inventory;
				})
				return store;
			})
			payment.rentalId.staffId.storeId.lastUpdate = GraphQLDateTime.parseValue(payment.rentalId.staffId.storeId.lastUpdate);
			payment.rentalId.staffId.storeId.inventory = payment.rentalId.staffId.storeId.inventory.map(inventory => {
				inventory.lastUpdate = GraphQLDateTime.parseValue(inventory.lastUpdate);
				inventory.filmId.description = GraphQLBlob.parseValue(inventory.filmId.description);
				inventory.filmId.lastUpdate = GraphQLDateTime.parseValue(inventory.filmId.lastUpdate);
				inventory.filmId.languageId.lastUpdate = GraphQLDateTime.parseValue(inventory.filmId.languageId.lastUpdate);
				if (inventory.filmId.originalLanguageId != null) {
					inventory.filmId.originalLanguageId.lastUpdate = GraphQLDateTime.parseValue(inventory.filmId.originalLanguageId.lastUpdate);
				}
				inventory.filmId.filmActor = inventory.filmId.filmActor.map(filmActor => {
					filmActor.lastUpdate = GraphQLDateTime.parseValue(filmActor.lastUpdate);
					filmActor.actorId.lastUpdate = GraphQLDateTime.parseValue(filmActor.actorId.lastUpdate);
					return filmActor;
				})
				inventory.filmId.filmCategory = inventory.filmId.filmCategory.map(filmCategory => {
					filmCategory.lastUpdate = GraphQLDateTime.parseValue(filmCategory.lastUpdate);
					filmCategory.categoryId.lastUpdate = GraphQLDateTime.parseValue(filmCategory.categoryId.lastUpdate);
					return filmCategory;
				})
				return inventory;
			})
			payment.rentalId.staffId.storeId.addressId.lastUpdate = GraphQLDateTime.parseValue(payment.rentalId.staffId.storeId.addressId.lastUpdate);
			payment.rentalId.staffId.storeId.addressId.cityId.lastUpdate = GraphQLDateTime.parseValue(payment.rentalId.staffId.storeId.addressId.cityId.lastUpdate);
			if (payment.rentalId.staffId.managerStore != null) {
				payment.rentalId.staffId.managerStore.lastUpdate = GraphQLDateTime.parseValue(payment.rentalId.staffId.managerStore.lastUpdate);
				payment.rentalId.staffId.managerStore.inventory = payment.rentalId.staffId.managerStore.inventory.map(inventory => {
					inventory.lastUpdate = GraphQLDateTime.parseValue(inventory.lastUpdate);
					inventory.filmId.description = GraphQLBlob.parseValue(inventory.filmId.description);
					inventory.filmId.lastUpdate = GraphQLDateTime.parseValue(inventory.filmId.lastUpdate);
					inventory.filmId.languageId.lastUpdate = GraphQLDateTime.parseValue(inventory.filmId.languageId.lastUpdate);
					if (inventory.filmId.originalLanguageId != null) {
						inventory.filmId.originalLanguageId.lastUpdate = GraphQLDateTime.parseValue(inventory.filmId.originalLanguageId.lastUpdate);
					}
					inventory.filmId.filmActor = inventory.filmId.filmActor.map(filmActor => {
						filmActor.lastUpdate = GraphQLDateTime.parseValue(filmActor.lastUpdate);
						filmActor.actorId.lastUpdate = GraphQLDateTime.parseValue(filmActor.actorId.lastUpdate);
						return filmActor;
					})
					inventory.filmId.filmCategory = inventory.filmId.filmCategory.map(filmCategory => {
						filmCategory.lastUpdate = GraphQLDateTime.parseValue(filmCategory.lastUpdate);
						filmCategory.categoryId.lastUpdate = GraphQLDateTime.parseValue(filmCategory.categoryId.lastUpdate);
						return filmCategory;
					})
					return inventory;
				})
				payment.rentalId.staffId.managerStore.addressId.lastUpdate = GraphQLDateTime.parseValue(payment.rentalId.staffId.managerStore.addressId.lastUpdate);
				payment.rentalId.staffId.managerStore.addressId.cityId.lastUpdate = GraphQLDateTime.parseValue(payment.rentalId.staffId.managerStore.addressId.cityId.lastUpdate);
			}
		}
		payment.staffId.picture = GraphQLBlob.parseValue(payment.staffId.picture);
		payment.staffId.lastUpdate = GraphQLDateTime.parseValue(payment.staffId.lastUpdate);
		payment.staffId.rental = payment.staffId.rental.map(rental => {
			rental.lastUpdate = GraphQLDateTime.parseValue(rental.lastUpdate);
			rental.inventoryId.lastUpdate = GraphQLDateTime.parseValue(rental.inventoryId.lastUpdate);
			rental.inventoryId.filmId.description = GraphQLBlob.parseValue(rental.inventoryId.filmId.description);
			rental.inventoryId.filmId.lastUpdate = GraphQLDateTime.parseValue(rental.inventoryId.filmId.lastUpdate);
			rental.inventoryId.filmId.languageId.lastUpdate = GraphQLDateTime.parseValue(rental.inventoryId.filmId.languageId.lastUpdate);
			if (rental.inventoryId.filmId.originalLanguageId != null) {
				rental.inventoryId.filmId.originalLanguageId.lastUpdate = GraphQLDateTime.parseValue(rental.inventoryId.filmId.originalLanguageId.lastUpdate);
			}
			rental.inventoryId.filmId.filmActor = rental.inventoryId.filmId.filmActor.map(filmActor => {
				filmActor.lastUpdate = GraphQLDateTime.parseValue(filmActor.lastUpdate);
				filmActor.actorId.lastUpdate = GraphQLDateTime.parseValue(filmActor.actorId.lastUpdate);
				return filmActor;
			})
			rental.inventoryId.filmId.filmCategory = rental.inventoryId.filmId.filmCategory.map(filmCategory => {
				filmCategory.lastUpdate = GraphQLDateTime.parseValue(filmCategory.lastUpdate);
				filmCategory.categoryId.lastUpdate = GraphQLDateTime.parseValue(filmCategory.categoryId.lastUpdate);
				return filmCategory;
			})
			rental.inventoryId.storeId.lastUpdate = GraphQLDateTime.parseValue(rental.inventoryId.storeId.lastUpdate);
			rental.inventoryId.storeId.addressId.lastUpdate = GraphQLDateTime.parseValue(rental.inventoryId.storeId.addressId.lastUpdate);
			rental.inventoryId.storeId.addressId.cityId.lastUpdate = GraphQLDateTime.parseValue(rental.inventoryId.storeId.addressId.cityId.lastUpdate);
			return rental;
		})
		payment.staffId.addressId.lastUpdate = GraphQLDateTime.parseValue(payment.staffId.addressId.lastUpdate);
		payment.staffId.addressId.cityId.lastUpdate = GraphQLDateTime.parseValue(payment.staffId.addressId.cityId.lastUpdate);
		payment.staffId.addressId.store = payment.staffId.addressId.store.map(store => {
			store.lastUpdate = GraphQLDateTime.parseValue(store.lastUpdate);
			store.inventory = store.inventory.map(inventory => {
				inventory.lastUpdate = GraphQLDateTime.parseValue(inventory.lastUpdate);
				inventory.filmId.description = GraphQLBlob.parseValue(inventory.filmId.description);
				inventory.filmId.lastUpdate = GraphQLDateTime.parseValue(inventory.filmId.lastUpdate);
				inventory.filmId.languageId.lastUpdate = GraphQLDateTime.parseValue(inventory.filmId.languageId.lastUpdate);
				if (inventory.filmId.originalLanguageId != null) {
					inventory.filmId.originalLanguageId.lastUpdate = GraphQLDateTime.parseValue(inventory.filmId.originalLanguageId.lastUpdate);
				}
				inventory.filmId.filmActor = inventory.filmId.filmActor.map(filmActor => {
					filmActor.lastUpdate = GraphQLDateTime.parseValue(filmActor.lastUpdate);
					filmActor.actorId.lastUpdate = GraphQLDateTime.parseValue(filmActor.actorId.lastUpdate);
					return filmActor;
				})
				inventory.filmId.filmCategory = inventory.filmId.filmCategory.map(filmCategory => {
					filmCategory.lastUpdate = GraphQLDateTime.parseValue(filmCategory.lastUpdate);
					filmCategory.categoryId.lastUpdate = GraphQLDateTime.parseValue(filmCategory.categoryId.lastUpdate);
					return filmCategory;
				})
				inventory.rental = inventory.rental.map(rental => {
					rental.lastUpdate = GraphQLDateTime.parseValue(rental.lastUpdate);
					return rental;
				})
				return inventory;
			})
			return store;
		})
		payment.staffId.storeId.lastUpdate = GraphQLDateTime.parseValue(payment.staffId.storeId.lastUpdate);
		payment.staffId.storeId.inventory = payment.staffId.storeId.inventory.map(inventory => {
			inventory.lastUpdate = GraphQLDateTime.parseValue(inventory.lastUpdate);
			inventory.filmId.description = GraphQLBlob.parseValue(inventory.filmId.description);
			inventory.filmId.lastUpdate = GraphQLDateTime.parseValue(inventory.filmId.lastUpdate);
			inventory.filmId.languageId.lastUpdate = GraphQLDateTime.parseValue(inventory.filmId.languageId.lastUpdate);
			if (inventory.filmId.originalLanguageId != null) {
				inventory.filmId.originalLanguageId.lastUpdate = GraphQLDateTime.parseValue(inventory.filmId.originalLanguageId.lastUpdate);
			}
			inventory.filmId.filmActor = inventory.filmId.filmActor.map(filmActor => {
				filmActor.lastUpdate = GraphQLDateTime.parseValue(filmActor.lastUpdate);
				filmActor.actorId.lastUpdate = GraphQLDateTime.parseValue(filmActor.actorId.lastUpdate);
				return filmActor;
			})
			inventory.filmId.filmCategory = inventory.filmId.filmCategory.map(filmCategory => {
				filmCategory.lastUpdate = GraphQLDateTime.parseValue(filmCategory.lastUpdate);
				filmCategory.categoryId.lastUpdate = GraphQLDateTime.parseValue(filmCategory.categoryId.lastUpdate);
				return filmCategory;
			})
			inventory.rental = inventory.rental.map(rental => {
				rental.lastUpdate = GraphQLDateTime.parseValue(rental.lastUpdate);
				return rental;
			})
			return inventory;
		})
		payment.staffId.storeId.addressId.lastUpdate = GraphQLDateTime.parseValue(payment.staffId.storeId.addressId.lastUpdate);
		payment.staffId.storeId.addressId.cityId.lastUpdate = GraphQLDateTime.parseValue(payment.staffId.storeId.addressId.cityId.lastUpdate);
		if (payment.staffId.managerStore != null) {
			payment.staffId.managerStore.lastUpdate = GraphQLDateTime.parseValue(payment.staffId.managerStore.lastUpdate);
			payment.staffId.managerStore.inventory = payment.staffId.managerStore.inventory.map(inventory => {
				inventory.lastUpdate = GraphQLDateTime.parseValue(inventory.lastUpdate);
				inventory.filmId.description = GraphQLBlob.parseValue(inventory.filmId.description);
				inventory.filmId.lastUpdate = GraphQLDateTime.parseValue(inventory.filmId.lastUpdate);
				inventory.filmId.languageId.lastUpdate = GraphQLDateTime.parseValue(inventory.filmId.languageId.lastUpdate);
				if (inventory.filmId.originalLanguageId != null) {
					inventory.filmId.originalLanguageId.lastUpdate = GraphQLDateTime.parseValue(inventory.filmId.originalLanguageId.lastUpdate);
				}
				inventory.filmId.filmActor = inventory.filmId.filmActor.map(filmActor => {
					filmActor.lastUpdate = GraphQLDateTime.parseValue(filmActor.lastUpdate);
					filmActor.actorId.lastUpdate = GraphQLDateTime.parseValue(filmActor.actorId.lastUpdate);
					return filmActor;
				})
				inventory.filmId.filmCategory = inventory.filmId.filmCategory.map(filmCategory => {
					filmCategory.lastUpdate = GraphQLDateTime.parseValue(filmCategory.lastUpdate);
					filmCategory.categoryId.lastUpdate = GraphQLDateTime.parseValue(filmCategory.categoryId.lastUpdate);
					return filmCategory;
				})
				inventory.rental = inventory.rental.map(rental => {
					rental.lastUpdate = GraphQLDateTime.parseValue(rental.lastUpdate);
					return rental;
				})
				return inventory;
			})
			payment.staffId.managerStore.addressId.lastUpdate = GraphQLDateTime.parseValue(payment.staffId.managerStore.addressId.lastUpdate);
			payment.staffId.managerStore.addressId.cityId.lastUpdate = GraphQLDateTime.parseValue(payment.staffId.managerStore.addressId.cityId.lastUpdate);
		}
		return payment;
	})
	customer.rental = customer.rental.map(rental => {
		rental.lastUpdate = GraphQLDateTime.parseValue(rental.lastUpdate);
		rental.payment = rental.payment?.map(payment => {
			payment.lastUpdate = GraphQLDateTime.parseValue(payment.lastUpdate);
			payment.staffId.picture = GraphQLBlob.parseValue(payment.staffId.picture);
			payment.staffId.lastUpdate = GraphQLDateTime.parseValue(payment.staffId.lastUpdate);
			payment.staffId.addressId.lastUpdate = GraphQLDateTime.parseValue(payment.staffId.addressId.lastUpdate);
			payment.staffId.addressId.cityId.lastUpdate = GraphQLDateTime.parseValue(payment.staffId.addressId.cityId.lastUpdate);
			payment.staffId.addressId.store = payment.staffId.addressId.store.map(store => {
				store.lastUpdate = GraphQLDateTime.parseValue(store.lastUpdate);
				store.inventory = store.inventory.map(inventory => {
					inventory.lastUpdate = GraphQLDateTime.parseValue(inventory.lastUpdate);
					inventory.filmId.description = GraphQLBlob.parseValue(inventory.filmId.description);
					inventory.filmId.lastUpdate = GraphQLDateTime.parseValue(inventory.filmId.lastUpdate);
					inventory.filmId.languageId.lastUpdate = GraphQLDateTime.parseValue(inventory.filmId.languageId.lastUpdate);
					if (inventory.filmId.originalLanguageId != null) {
						inventory.filmId.originalLanguageId.lastUpdate = GraphQLDateTime.parseValue(inventory.filmId.originalLanguageId.lastUpdate);
					}
					inventory.filmId.filmActor = inventory.filmId.filmActor.map(filmActor => {
						filmActor.lastUpdate = GraphQLDateTime.parseValue(filmActor.lastUpdate);
						filmActor.actorId.lastUpdate = GraphQLDateTime.parseValue(filmActor.actorId.lastUpdate);
						return filmActor;
					})
					inventory.filmId.filmCategory = inventory.filmId.filmCategory.map(filmCategory => {
						filmCategory.lastUpdate = GraphQLDateTime.parseValue(filmCategory.lastUpdate);
						filmCategory.categoryId.lastUpdate = GraphQLDateTime.parseValue(filmCategory.categoryId.lastUpdate);
						return filmCategory;
					})
					return inventory;
				})
				return store;
			})
			payment.staffId.storeId.lastUpdate = GraphQLDateTime.parseValue(payment.staffId.storeId.lastUpdate);
			payment.staffId.storeId.inventory = payment.staffId.storeId.inventory.map(inventory => {
				inventory.lastUpdate = GraphQLDateTime.parseValue(inventory.lastUpdate);
				inventory.filmId.description = GraphQLBlob.parseValue(inventory.filmId.description);
				inventory.filmId.lastUpdate = GraphQLDateTime.parseValue(inventory.filmId.lastUpdate);
				inventory.filmId.languageId.lastUpdate = GraphQLDateTime.parseValue(inventory.filmId.languageId.lastUpdate);
				if (inventory.filmId.originalLanguageId != null) {
					inventory.filmId.originalLanguageId.lastUpdate = GraphQLDateTime.parseValue(inventory.filmId.originalLanguageId.lastUpdate);
				}
				inventory.filmId.filmActor = inventory.filmId.filmActor.map(filmActor => {
					filmActor.lastUpdate = GraphQLDateTime.parseValue(filmActor.lastUpdate);
					filmActor.actorId.lastUpdate = GraphQLDateTime.parseValue(filmActor.actorId.lastUpdate);
					return filmActor;
				})
				inventory.filmId.filmCategory = inventory.filmId.filmCategory.map(filmCategory => {
					filmCategory.lastUpdate = GraphQLDateTime.parseValue(filmCategory.lastUpdate);
					filmCategory.categoryId.lastUpdate = GraphQLDateTime.parseValue(filmCategory.categoryId.lastUpdate);
					return filmCategory;
				})
				return inventory;
			})
			payment.staffId.storeId.addressId.lastUpdate = GraphQLDateTime.parseValue(payment.staffId.storeId.addressId.lastUpdate);
			payment.staffId.storeId.addressId.cityId.lastUpdate = GraphQLDateTime.parseValue(payment.staffId.storeId.addressId.cityId.lastUpdate);
			if (payment.staffId.managerStore != null) {
				payment.staffId.managerStore.lastUpdate = GraphQLDateTime.parseValue(payment.staffId.managerStore.lastUpdate);
				payment.staffId.managerStore.inventory = payment.staffId.managerStore.inventory.map(inventory => {
					inventory.lastUpdate = GraphQLDateTime.parseValue(inventory.lastUpdate);
					inventory.filmId.description = GraphQLBlob.parseValue(inventory.filmId.description);
					inventory.filmId.lastUpdate = GraphQLDateTime.parseValue(inventory.filmId.lastUpdate);
					inventory.filmId.languageId.lastUpdate = GraphQLDateTime.parseValue(inventory.filmId.languageId.lastUpdate);
					if (inventory.filmId.originalLanguageId != null) {
						inventory.filmId.originalLanguageId.lastUpdate = GraphQLDateTime.parseValue(inventory.filmId.originalLanguageId.lastUpdate);
					}
					inventory.filmId.filmActor = inventory.filmId.filmActor.map(filmActor => {
						filmActor.lastUpdate = GraphQLDateTime.parseValue(filmActor.lastUpdate);
						filmActor.actorId.lastUpdate = GraphQLDateTime.parseValue(filmActor.actorId.lastUpdate);
						return filmActor;
					})
					inventory.filmId.filmCategory = inventory.filmId.filmCategory.map(filmCategory => {
						filmCategory.lastUpdate = GraphQLDateTime.parseValue(filmCategory.lastUpdate);
						filmCategory.categoryId.lastUpdate = GraphQLDateTime.parseValue(filmCategory.categoryId.lastUpdate);
						return filmCategory;
					})
					return inventory;
				})
				payment.staffId.managerStore.addressId.lastUpdate = GraphQLDateTime.parseValue(payment.staffId.managerStore.addressId.lastUpdate);
				payment.staffId.managerStore.addressId.cityId.lastUpdate = GraphQLDateTime.parseValue(payment.staffId.managerStore.addressId.cityId.lastUpdate);
			}
			return payment;
		})
		rental.inventoryId.lastUpdate = GraphQLDateTime.parseValue(rental.inventoryId.lastUpdate);
		rental.inventoryId.filmId.description = GraphQLBlob.parseValue(rental.inventoryId.filmId.description);
		rental.inventoryId.filmId.lastUpdate = GraphQLDateTime.parseValue(rental.inventoryId.filmId.lastUpdate);
		rental.inventoryId.filmId.languageId.lastUpdate = GraphQLDateTime.parseValue(rental.inventoryId.filmId.languageId.lastUpdate);
		if (rental.inventoryId.filmId.originalLanguageId != null) {
			rental.inventoryId.filmId.originalLanguageId.lastUpdate = GraphQLDateTime.parseValue(rental.inventoryId.filmId.originalLanguageId.lastUpdate);
		}
		rental.inventoryId.filmId.filmActor = rental.inventoryId.filmId.filmActor.map(filmActor => {
			filmActor.lastUpdate = GraphQLDateTime.parseValue(filmActor.lastUpdate);
			filmActor.actorId.lastUpdate = GraphQLDateTime.parseValue(filmActor.actorId.lastUpdate);
			return filmActor;
		})
		rental.inventoryId.filmId.filmCategory = rental.inventoryId.filmId.filmCategory.map(filmCategory => {
			filmCategory.lastUpdate = GraphQLDateTime.parseValue(filmCategory.lastUpdate);
			filmCategory.categoryId.lastUpdate = GraphQLDateTime.parseValue(filmCategory.categoryId.lastUpdate);
			return filmCategory;
		})
		rental.inventoryId.storeId.lastUpdate = GraphQLDateTime.parseValue(rental.inventoryId.storeId.lastUpdate);
		rental.inventoryId.storeId.staff = rental.inventoryId.storeId.staff.map(staff => {
			staff.picture = GraphQLBlob.parseValue(staff.picture);
			staff.lastUpdate = GraphQLDateTime.parseValue(staff.lastUpdate);
			staff.payment = staff.payment.map(payment => {
				payment.lastUpdate = GraphQLDateTime.parseValue(payment.lastUpdate);
				return payment;
			})
			staff.addressId.lastUpdate = GraphQLDateTime.parseValue(staff.addressId.lastUpdate);
			staff.addressId.cityId.lastUpdate = GraphQLDateTime.parseValue(staff.addressId.cityId.lastUpdate);
			return staff;
		})
		rental.inventoryId.storeId.addressId.lastUpdate = GraphQLDateTime.parseValue(rental.inventoryId.storeId.addressId.lastUpdate);
		rental.inventoryId.storeId.addressId.cityId.lastUpdate = GraphQLDateTime.parseValue(rental.inventoryId.storeId.addressId.cityId.lastUpdate);
		rental.inventoryId.storeId.addressId.staff = rental.inventoryId.storeId.addressId.staff.map(staff => {
			staff.picture = GraphQLBlob.parseValue(staff.picture);
			staff.lastUpdate = GraphQLDateTime.parseValue(staff.lastUpdate);
			staff.payment = staff.payment.map(payment => {
				payment.lastUpdate = GraphQLDateTime.parseValue(payment.lastUpdate);
				return payment;
			})
			return staff;
		})
		if (rental.inventoryId.storeId.managerStaffId != null) {
			rental.inventoryId.storeId.managerStaffId.picture = GraphQLBlob.parseValue(rental.inventoryId.storeId.managerStaffId.picture);
			rental.inventoryId.storeId.managerStaffId.lastUpdate = GraphQLDateTime.parseValue(rental.inventoryId.storeId.managerStaffId.lastUpdate);
			rental.inventoryId.storeId.managerStaffId.payment = rental.inventoryId.storeId.managerStaffId.payment.map(payment => {
				payment.lastUpdate = GraphQLDateTime.parseValue(payment.lastUpdate);
				return payment;
			})
			rental.inventoryId.storeId.managerStaffId.addressId.lastUpdate = GraphQLDateTime.parseValue(rental.inventoryId.storeId.managerStaffId.addressId.lastUpdate);
			rental.inventoryId.storeId.managerStaffId.addressId.cityId.lastUpdate = GraphQLDateTime.parseValue(rental.inventoryId.storeId.managerStaffId.addressId.cityId.lastUpdate);
		}
		rental.staffId.picture = GraphQLBlob.parseValue(rental.staffId.picture);
		rental.staffId.lastUpdate = GraphQLDateTime.parseValue(rental.staffId.lastUpdate);
		rental.staffId.payment = rental.staffId.payment.map(payment => {
			payment.lastUpdate = GraphQLDateTime.parseValue(payment.lastUpdate);
			return payment;
		})
		rental.staffId.addressId.lastUpdate = GraphQLDateTime.parseValue(rental.staffId.addressId.lastUpdate);
		rental.staffId.addressId.cityId.lastUpdate = GraphQLDateTime.parseValue(rental.staffId.addressId.cityId.lastUpdate);
		rental.staffId.addressId.store = rental.staffId.addressId.store.map(store => {
			store.lastUpdate = GraphQLDateTime.parseValue(store.lastUpdate);
			store.inventory = store.inventory.map(inventory => {
				inventory.lastUpdate = GraphQLDateTime.parseValue(inventory.lastUpdate);
				inventory.filmId.description = GraphQLBlob.parseValue(inventory.filmId.description);
				inventory.filmId.lastUpdate = GraphQLDateTime.parseValue(inventory.filmId.lastUpdate);
				inventory.filmId.languageId.lastUpdate = GraphQLDateTime.parseValue(inventory.filmId.languageId.lastUpdate);
				if (inventory.filmId.originalLanguageId != null) {
					inventory.filmId.originalLanguageId.lastUpdate = GraphQLDateTime.parseValue(inventory.filmId.originalLanguageId.lastUpdate);
				}
				inventory.filmId.filmActor = inventory.filmId.filmActor.map(filmActor => {
					filmActor.lastUpdate = GraphQLDateTime.parseValue(filmActor.lastUpdate);
					filmActor.actorId.lastUpdate = GraphQLDateTime.parseValue(filmActor.actorId.lastUpdate);
					return filmActor;
				})
				inventory.filmId.filmCategory = inventory.filmId.filmCategory.map(filmCategory => {
					filmCategory.lastUpdate = GraphQLDateTime.parseValue(filmCategory.lastUpdate);
					filmCategory.categoryId.lastUpdate = GraphQLDateTime.parseValue(filmCategory.categoryId.lastUpdate);
					return filmCategory;
				})
				return inventory;
			})
			return store;
		})
		rental.staffId.storeId.lastUpdate = GraphQLDateTime.parseValue(rental.staffId.storeId.lastUpdate);
		rental.staffId.storeId.inventory = rental.staffId.storeId.inventory.map(inventory => {
			inventory.lastUpdate = GraphQLDateTime.parseValue(inventory.lastUpdate);
			inventory.filmId.description = GraphQLBlob.parseValue(inventory.filmId.description);
			inventory.filmId.lastUpdate = GraphQLDateTime.parseValue(inventory.filmId.lastUpdate);
			inventory.filmId.languageId.lastUpdate = GraphQLDateTime.parseValue(inventory.filmId.languageId.lastUpdate);
			if (inventory.filmId.originalLanguageId != null) {
				inventory.filmId.originalLanguageId.lastUpdate = GraphQLDateTime.parseValue(inventory.filmId.originalLanguageId.lastUpdate);
			}
			inventory.filmId.filmActor = inventory.filmId.filmActor.map(filmActor => {
				filmActor.lastUpdate = GraphQLDateTime.parseValue(filmActor.lastUpdate);
				filmActor.actorId.lastUpdate = GraphQLDateTime.parseValue(filmActor.actorId.lastUpdate);
				return filmActor;
			})
			inventory.filmId.filmCategory = inventory.filmId.filmCategory.map(filmCategory => {
				filmCategory.lastUpdate = GraphQLDateTime.parseValue(filmCategory.lastUpdate);
				filmCategory.categoryId.lastUpdate = GraphQLDateTime.parseValue(filmCategory.categoryId.lastUpdate);
				return filmCategory;
			})
			return inventory;
		})
		rental.staffId.storeId.addressId.lastUpdate = GraphQLDateTime.parseValue(rental.staffId.storeId.addressId.lastUpdate);
		rental.staffId.storeId.addressId.cityId.lastUpdate = GraphQLDateTime.parseValue(rental.staffId.storeId.addressId.cityId.lastUpdate);
		if (rental.staffId.managerStore != null) {
			rental.staffId.managerStore.lastUpdate = GraphQLDateTime.parseValue(rental.staffId.managerStore.lastUpdate);
			rental.staffId.managerStore.inventory = rental.staffId.managerStore.inventory.map(inventory => {
				inventory.lastUpdate = GraphQLDateTime.parseValue(inventory.lastUpdate);
				inventory.filmId.description = GraphQLBlob.parseValue(inventory.filmId.description);
				inventory.filmId.lastUpdate = GraphQLDateTime.parseValue(inventory.filmId.lastUpdate);
				inventory.filmId.languageId.lastUpdate = GraphQLDateTime.parseValue(inventory.filmId.languageId.lastUpdate);
				if (inventory.filmId.originalLanguageId != null) {
					inventory.filmId.originalLanguageId.lastUpdate = GraphQLDateTime.parseValue(inventory.filmId.originalLanguageId.lastUpdate);
				}
				inventory.filmId.filmActor = inventory.filmId.filmActor.map(filmActor => {
					filmActor.lastUpdate = GraphQLDateTime.parseValue(filmActor.lastUpdate);
					filmActor.actorId.lastUpdate = GraphQLDateTime.parseValue(filmActor.actorId.lastUpdate);
					return filmActor;
				})
				inventory.filmId.filmCategory = inventory.filmId.filmCategory.map(filmCategory => {
					filmCategory.lastUpdate = GraphQLDateTime.parseValue(filmCategory.lastUpdate);
					filmCategory.categoryId.lastUpdate = GraphQLDateTime.parseValue(filmCategory.categoryId.lastUpdate);
					return filmCategory;
				})
				return inventory;
			})
			rental.staffId.managerStore.addressId.lastUpdate = GraphQLDateTime.parseValue(rental.staffId.managerStore.addressId.lastUpdate);
			rental.staffId.managerStore.addressId.cityId.lastUpdate = GraphQLDateTime.parseValue(rental.staffId.managerStore.addressId.cityId.lastUpdate);
		}
		return rental;
	})

	return customer;
}

export function decodeFilm(args: Film): Film {
	const film: any = cloneDeep(args);

	film.description = GraphQLBlob.parseValue(film.description);
	film.lastUpdate = GraphQLDateTime.parseValue(film.lastUpdate);
	film.languageId.lastUpdate = GraphQLDateTime.parseValue(film.languageId.lastUpdate);
	if (film.originalLanguageId != null) {
		film.originalLanguageId.lastUpdate = GraphQLDateTime.parseValue(film.originalLanguageId.lastUpdate);
	}
	film.filmActor = film.filmActor.map(filmActor => {
		filmActor.lastUpdate = GraphQLDateTime.parseValue(filmActor.lastUpdate);
		filmActor.actorId.lastUpdate = GraphQLDateTime.parseValue(filmActor.actorId.lastUpdate);
		return filmActor;
	})
	film.filmCategory = film.filmCategory.map(filmCategory => {
		filmCategory.lastUpdate = GraphQLDateTime.parseValue(filmCategory.lastUpdate);
		filmCategory.categoryId.lastUpdate = GraphQLDateTime.parseValue(filmCategory.categoryId.lastUpdate);
		return filmCategory;
	})
	film.inventory = film.inventory.map(inventory => {
		inventory.lastUpdate = GraphQLDateTime.parseValue(inventory.lastUpdate);
		inventory.storeId.lastUpdate = GraphQLDateTime.parseValue(inventory.storeId.lastUpdate);
		inventory.storeId.customer = inventory.storeId.customer.map(customer => {
			customer.lastUpdate = GraphQLDateTime.parseValue(customer.lastUpdate);
			customer.addressId.lastUpdate = GraphQLDateTime.parseValue(customer.addressId.lastUpdate);
			customer.addressId.cityId.lastUpdate = GraphQLDateTime.parseValue(customer.addressId.cityId.lastUpdate);
			customer.addressId.staff = customer.addressId.staff.map(staff => {
				staff.picture = GraphQLBlob.parseValue(staff.picture);
				staff.lastUpdate = GraphQLDateTime.parseValue(staff.lastUpdate);
				staff.payment = staff.payment.map(payment => {
					payment.lastUpdate = GraphQLDateTime.parseValue(payment.lastUpdate);
					if (payment.rentalId != null) {
						payment.rentalId.lastUpdate = GraphQLDateTime.parseValue(payment.rentalId.lastUpdate);
					}
					return payment;
				})
				staff.rental = staff.rental.map(rental => {
					rental.lastUpdate = GraphQLDateTime.parseValue(rental.lastUpdate);
					rental.payment = rental.payment?.map(payment => {
						payment.lastUpdate = GraphQLDateTime.parseValue(payment.lastUpdate);
						return payment;
					})
					return rental;
				})
				return staff;
			})
			customer.payment = customer.payment.map(payment => {
				payment.lastUpdate = GraphQLDateTime.parseValue(payment.lastUpdate);
				if (payment.rentalId != null) {
					payment.rentalId.lastUpdate = GraphQLDateTime.parseValue(payment.rentalId.lastUpdate);
					payment.rentalId.staffId.picture = GraphQLBlob.parseValue(payment.rentalId.staffId.picture);
					payment.rentalId.staffId.lastUpdate = GraphQLDateTime.parseValue(payment.rentalId.staffId.lastUpdate);
					payment.rentalId.staffId.addressId.lastUpdate = GraphQLDateTime.parseValue(payment.rentalId.staffId.addressId.lastUpdate);
					payment.rentalId.staffId.addressId.cityId.lastUpdate = GraphQLDateTime.parseValue(payment.rentalId.staffId.addressId.cityId.lastUpdate);
				}
				payment.staffId.picture = GraphQLBlob.parseValue(payment.staffId.picture);
				payment.staffId.lastUpdate = GraphQLDateTime.parseValue(payment.staffId.lastUpdate);
				payment.staffId.rental = payment.staffId.rental.map(rental => {
					rental.lastUpdate = GraphQLDateTime.parseValue(rental.lastUpdate);
					return rental;
				})
				payment.staffId.addressId.lastUpdate = GraphQLDateTime.parseValue(payment.staffId.addressId.lastUpdate);
				payment.staffId.addressId.cityId.lastUpdate = GraphQLDateTime.parseValue(payment.staffId.addressId.cityId.lastUpdate);
				return payment;
			})
			customer.rental = customer.rental.map(rental => {
				rental.lastUpdate = GraphQLDateTime.parseValue(rental.lastUpdate);
				rental.payment = rental.payment?.map(payment => {
					payment.lastUpdate = GraphQLDateTime.parseValue(payment.lastUpdate);
					payment.staffId.picture = GraphQLBlob.parseValue(payment.staffId.picture);
					payment.staffId.lastUpdate = GraphQLDateTime.parseValue(payment.staffId.lastUpdate);
					payment.staffId.addressId.lastUpdate = GraphQLDateTime.parseValue(payment.staffId.addressId.lastUpdate);
					payment.staffId.addressId.cityId.lastUpdate = GraphQLDateTime.parseValue(payment.staffId.addressId.cityId.lastUpdate);
					return payment;
				})
				rental.staffId.picture = GraphQLBlob.parseValue(rental.staffId.picture);
				rental.staffId.lastUpdate = GraphQLDateTime.parseValue(rental.staffId.lastUpdate);
				rental.staffId.payment = rental.staffId.payment.map(payment => {
					payment.lastUpdate = GraphQLDateTime.parseValue(payment.lastUpdate);
					return payment;
				})
				rental.staffId.addressId.lastUpdate = GraphQLDateTime.parseValue(rental.staffId.addressId.lastUpdate);
				rental.staffId.addressId.cityId.lastUpdate = GraphQLDateTime.parseValue(rental.staffId.addressId.cityId.lastUpdate);
				return rental;
			})
			return customer;
		})
		inventory.storeId.staff = inventory.storeId.staff.map(staff => {
			staff.picture = GraphQLBlob.parseValue(staff.picture);
			staff.lastUpdate = GraphQLDateTime.parseValue(staff.lastUpdate);
			staff.payment = staff.payment.map(payment => {
				payment.lastUpdate = GraphQLDateTime.parseValue(payment.lastUpdate);
				payment.customerId.lastUpdate = GraphQLDateTime.parseValue(payment.customerId.lastUpdate);
				payment.customerId.addressId.lastUpdate = GraphQLDateTime.parseValue(payment.customerId.addressId.lastUpdate);
				payment.customerId.addressId.cityId.lastUpdate = GraphQLDateTime.parseValue(payment.customerId.addressId.cityId.lastUpdate);
				payment.customerId.rental = payment.customerId.rental.map(rental => {
					rental.lastUpdate = GraphQLDateTime.parseValue(rental.lastUpdate);
					return rental;
				})
				if (payment.rentalId != null) {
					payment.rentalId.lastUpdate = GraphQLDateTime.parseValue(payment.rentalId.lastUpdate);
					payment.rentalId.customerId.lastUpdate = GraphQLDateTime.parseValue(payment.rentalId.customerId.lastUpdate);
					payment.rentalId.customerId.addressId.lastUpdate = GraphQLDateTime.parseValue(payment.rentalId.customerId.addressId.lastUpdate);
					payment.rentalId.customerId.addressId.cityId.lastUpdate = GraphQLDateTime.parseValue(payment.rentalId.customerId.addressId.cityId.lastUpdate);
				}
				return payment;
			})
			staff.rental = staff.rental.map(rental => {
				rental.lastUpdate = GraphQLDateTime.parseValue(rental.lastUpdate);
				rental.payment = rental.payment?.map(payment => {
					payment.lastUpdate = GraphQLDateTime.parseValue(payment.lastUpdate);
					payment.customerId.lastUpdate = GraphQLDateTime.parseValue(payment.customerId.lastUpdate);
					payment.customerId.addressId.lastUpdate = GraphQLDateTime.parseValue(payment.customerId.addressId.lastUpdate);
					payment.customerId.addressId.cityId.lastUpdate = GraphQLDateTime.parseValue(payment.customerId.addressId.cityId.lastUpdate);
					return payment;
				})
				rental.customerId.lastUpdate = GraphQLDateTime.parseValue(rental.customerId.lastUpdate);
				rental.customerId.addressId.lastUpdate = GraphQLDateTime.parseValue(rental.customerId.addressId.lastUpdate);
				rental.customerId.addressId.cityId.lastUpdate = GraphQLDateTime.parseValue(rental.customerId.addressId.cityId.lastUpdate);
				rental.customerId.payment = rental.customerId.payment.map(payment => {
					payment.lastUpdate = GraphQLDateTime.parseValue(payment.lastUpdate);
					return payment;
				})
				return rental;
			})
			staff.addressId.lastUpdate = GraphQLDateTime.parseValue(staff.addressId.lastUpdate);
			staff.addressId.cityId.lastUpdate = GraphQLDateTime.parseValue(staff.addressId.cityId.lastUpdate);
			staff.addressId.customer = staff.addressId.customer.map(customer => {
				customer.lastUpdate = GraphQLDateTime.parseValue(customer.lastUpdate);
				customer.payment = customer.payment.map(payment => {
					payment.lastUpdate = GraphQLDateTime.parseValue(payment.lastUpdate);
					if (payment.rentalId != null) {
						payment.rentalId.lastUpdate = GraphQLDateTime.parseValue(payment.rentalId.lastUpdate);
					}
					return payment;
				})
				customer.rental = customer.rental.map(rental => {
					rental.lastUpdate = GraphQLDateTime.parseValue(rental.lastUpdate);
					rental.payment = rental.payment?.map(payment => {
						payment.lastUpdate = GraphQLDateTime.parseValue(payment.lastUpdate);
						return payment;
					})
					return rental;
				})
				return customer;
			})
			return staff;
		})
		inventory.storeId.addressId.lastUpdate = GraphQLDateTime.parseValue(inventory.storeId.addressId.lastUpdate);
		inventory.storeId.addressId.cityId.lastUpdate = GraphQLDateTime.parseValue(inventory.storeId.addressId.cityId.lastUpdate);
		inventory.storeId.addressId.customer = inventory.storeId.addressId.customer.map(customer => {
			customer.lastUpdate = GraphQLDateTime.parseValue(customer.lastUpdate);
			customer.payment = customer.payment.map(payment => {
				payment.lastUpdate = GraphQLDateTime.parseValue(payment.lastUpdate);
				if (payment.rentalId != null) {
					payment.rentalId.lastUpdate = GraphQLDateTime.parseValue(payment.rentalId.lastUpdate);
					payment.rentalId.staffId.picture = GraphQLBlob.parseValue(payment.rentalId.staffId.picture);
					payment.rentalId.staffId.lastUpdate = GraphQLDateTime.parseValue(payment.rentalId.staffId.lastUpdate);
				}
				payment.staffId.picture = GraphQLBlob.parseValue(payment.staffId.picture);
				payment.staffId.lastUpdate = GraphQLDateTime.parseValue(payment.staffId.lastUpdate);
				payment.staffId.rental = payment.staffId.rental.map(rental => {
					rental.lastUpdate = GraphQLDateTime.parseValue(rental.lastUpdate);
					return rental;
				})
				return payment;
			})
			customer.rental = customer.rental.map(rental => {
				rental.lastUpdate = GraphQLDateTime.parseValue(rental.lastUpdate);
				rental.payment = rental.payment?.map(payment => {
					payment.lastUpdate = GraphQLDateTime.parseValue(payment.lastUpdate);
					payment.staffId.picture = GraphQLBlob.parseValue(payment.staffId.picture);
					payment.staffId.lastUpdate = GraphQLDateTime.parseValue(payment.staffId.lastUpdate);
					return payment;
				})
				rental.staffId.picture = GraphQLBlob.parseValue(rental.staffId.picture);
				rental.staffId.lastUpdate = GraphQLDateTime.parseValue(rental.staffId.lastUpdate);
				rental.staffId.payment = rental.staffId.payment.map(payment => {
					payment.lastUpdate = GraphQLDateTime.parseValue(payment.lastUpdate);
					return payment;
				})
				return rental;
			})
			return customer;
		})
		inventory.storeId.addressId.staff = inventory.storeId.addressId.staff.map(staff => {
			staff.picture = GraphQLBlob.parseValue(staff.picture);
			staff.lastUpdate = GraphQLDateTime.parseValue(staff.lastUpdate);
			staff.payment = staff.payment.map(payment => {
				payment.lastUpdate = GraphQLDateTime.parseValue(payment.lastUpdate);
				payment.customerId.lastUpdate = GraphQLDateTime.parseValue(payment.customerId.lastUpdate);
				payment.customerId.rental = payment.customerId.rental.map(rental => {
					rental.lastUpdate = GraphQLDateTime.parseValue(rental.lastUpdate);
					return rental;
				})
				if (payment.rentalId != null) {
					payment.rentalId.lastUpdate = GraphQLDateTime.parseValue(payment.rentalId.lastUpdate);
					payment.rentalId.customerId.lastUpdate = GraphQLDateTime.parseValue(payment.rentalId.customerId.lastUpdate);
				}
				return payment;
			})
			staff.rental = staff.rental.map(rental => {
				rental.lastUpdate = GraphQLDateTime.parseValue(rental.lastUpdate);
				rental.payment = rental.payment?.map(payment => {
					payment.lastUpdate = GraphQLDateTime.parseValue(payment.lastUpdate);
					payment.customerId.lastUpdate = GraphQLDateTime.parseValue(payment.customerId.lastUpdate);
					return payment;
				})
				rental.customerId.lastUpdate = GraphQLDateTime.parseValue(rental.customerId.lastUpdate);
				rental.customerId.payment = rental.customerId.payment.map(payment => {
					payment.lastUpdate = GraphQLDateTime.parseValue(payment.lastUpdate);
					return payment;
				})
				return rental;
			})
			return staff;
		})
		if (inventory.storeId.managerStaffId != null) {
			inventory.storeId.managerStaffId.picture = GraphQLBlob.parseValue(inventory.storeId.managerStaffId.picture);
			inventory.storeId.managerStaffId.lastUpdate = GraphQLDateTime.parseValue(inventory.storeId.managerStaffId.lastUpdate);
			inventory.storeId.managerStaffId.payment = inventory.storeId.managerStaffId.payment.map(payment => {
				payment.lastUpdate = GraphQLDateTime.parseValue(payment.lastUpdate);
				payment.customerId.lastUpdate = GraphQLDateTime.parseValue(payment.customerId.lastUpdate);
				payment.customerId.addressId.lastUpdate = GraphQLDateTime.parseValue(payment.customerId.addressId.lastUpdate);
				payment.customerId.addressId.cityId.lastUpdate = GraphQLDateTime.parseValue(payment.customerId.addressId.cityId.lastUpdate);
				payment.customerId.rental = payment.customerId.rental.map(rental => {
					rental.lastUpdate = GraphQLDateTime.parseValue(rental.lastUpdate);
					return rental;
				})
				if (payment.rentalId != null) {
					payment.rentalId.lastUpdate = GraphQLDateTime.parseValue(payment.rentalId.lastUpdate);
					payment.rentalId.customerId.lastUpdate = GraphQLDateTime.parseValue(payment.rentalId.customerId.lastUpdate);
					payment.rentalId.customerId.addressId.lastUpdate = GraphQLDateTime.parseValue(payment.rentalId.customerId.addressId.lastUpdate);
					payment.rentalId.customerId.addressId.cityId.lastUpdate = GraphQLDateTime.parseValue(payment.rentalId.customerId.addressId.cityId.lastUpdate);
				}
				return payment;
			})
			inventory.storeId.managerStaffId.rental = inventory.storeId.managerStaffId.rental.map(rental => {
				rental.lastUpdate = GraphQLDateTime.parseValue(rental.lastUpdate);
				rental.payment = rental.payment?.map(payment => {
					payment.lastUpdate = GraphQLDateTime.parseValue(payment.lastUpdate);
					payment.customerId.lastUpdate = GraphQLDateTime.parseValue(payment.customerId.lastUpdate);
					payment.customerId.addressId.lastUpdate = GraphQLDateTime.parseValue(payment.customerId.addressId.lastUpdate);
					payment.customerId.addressId.cityId.lastUpdate = GraphQLDateTime.parseValue(payment.customerId.addressId.cityId.lastUpdate);
					return payment;
				})
				rental.customerId.lastUpdate = GraphQLDateTime.parseValue(rental.customerId.lastUpdate);
				rental.customerId.addressId.lastUpdate = GraphQLDateTime.parseValue(rental.customerId.addressId.lastUpdate);
				rental.customerId.addressId.cityId.lastUpdate = GraphQLDateTime.parseValue(rental.customerId.addressId.cityId.lastUpdate);
				rental.customerId.payment = rental.customerId.payment.map(payment => {
					payment.lastUpdate = GraphQLDateTime.parseValue(payment.lastUpdate);
					return payment;
				})
				return rental;
			})
			inventory.storeId.managerStaffId.addressId.lastUpdate = GraphQLDateTime.parseValue(inventory.storeId.managerStaffId.addressId.lastUpdate);
			inventory.storeId.managerStaffId.addressId.cityId.lastUpdate = GraphQLDateTime.parseValue(inventory.storeId.managerStaffId.addressId.cityId.lastUpdate);
			inventory.storeId.managerStaffId.addressId.customer = inventory.storeId.managerStaffId.addressId.customer.map(customer => {
				customer.lastUpdate = GraphQLDateTime.parseValue(customer.lastUpdate);
				customer.payment = customer.payment.map(payment => {
					payment.lastUpdate = GraphQLDateTime.parseValue(payment.lastUpdate);
					if (payment.rentalId != null) {
						payment.rentalId.lastUpdate = GraphQLDateTime.parseValue(payment.rentalId.lastUpdate);
					}
					return payment;
				})
				customer.rental = customer.rental.map(rental => {
					rental.lastUpdate = GraphQLDateTime.parseValue(rental.lastUpdate);
					rental.payment = rental.payment?.map(payment => {
						payment.lastUpdate = GraphQLDateTime.parseValue(payment.lastUpdate);
						return payment;
					})
					return rental;
				})
				return customer;
			})
		}
		inventory.rental = inventory.rental.map(rental => {
			rental.lastUpdate = GraphQLDateTime.parseValue(rental.lastUpdate);
			rental.payment = rental.payment?.map(payment => {
				payment.lastUpdate = GraphQLDateTime.parseValue(payment.lastUpdate);
				payment.customerId.lastUpdate = GraphQLDateTime.parseValue(payment.customerId.lastUpdate);
				payment.customerId.addressId.lastUpdate = GraphQLDateTime.parseValue(payment.customerId.addressId.lastUpdate);
				payment.customerId.addressId.cityId.lastUpdate = GraphQLDateTime.parseValue(payment.customerId.addressId.cityId.lastUpdate);
				payment.customerId.addressId.staff = payment.customerId.addressId.staff.map(staff => {
					staff.picture = GraphQLBlob.parseValue(staff.picture);
					staff.lastUpdate = GraphQLDateTime.parseValue(staff.lastUpdate);
					staff.storeId.lastUpdate = GraphQLDateTime.parseValue(staff.storeId.lastUpdate);
					if (staff.managerStore != null) {
						staff.managerStore.lastUpdate = GraphQLDateTime.parseValue(staff.managerStore.lastUpdate);
					}
					return staff;
				})
				payment.customerId.addressId.store = payment.customerId.addressId.store.map(store => {
					store.lastUpdate = GraphQLDateTime.parseValue(store.lastUpdate);
					store.staff = store.staff.map(staff => {
						staff.picture = GraphQLBlob.parseValue(staff.picture);
						staff.lastUpdate = GraphQLDateTime.parseValue(staff.lastUpdate);
						return staff;
					})
					if (store.managerStaffId != null) {
						store.managerStaffId.picture = GraphQLBlob.parseValue(store.managerStaffId.picture);
						store.managerStaffId.lastUpdate = GraphQLDateTime.parseValue(store.managerStaffId.lastUpdate);
					}
					return store;
				})
				payment.customerId.storeId.lastUpdate = GraphQLDateTime.parseValue(payment.customerId.storeId.lastUpdate);
				payment.customerId.storeId.staff = payment.customerId.storeId.staff.map(staff => {
					staff.picture = GraphQLBlob.parseValue(staff.picture);
					staff.lastUpdate = GraphQLDateTime.parseValue(staff.lastUpdate);
					staff.addressId.lastUpdate = GraphQLDateTime.parseValue(staff.addressId.lastUpdate);
					staff.addressId.cityId.lastUpdate = GraphQLDateTime.parseValue(staff.addressId.cityId.lastUpdate);
					return staff;
				})
				payment.customerId.storeId.addressId.lastUpdate = GraphQLDateTime.parseValue(payment.customerId.storeId.addressId.lastUpdate);
				payment.customerId.storeId.addressId.cityId.lastUpdate = GraphQLDateTime.parseValue(payment.customerId.storeId.addressId.cityId.lastUpdate);
				payment.customerId.storeId.addressId.staff = payment.customerId.storeId.addressId.staff.map(staff => {
					staff.picture = GraphQLBlob.parseValue(staff.picture);
					staff.lastUpdate = GraphQLDateTime.parseValue(staff.lastUpdate);
					return staff;
				})
				if (payment.customerId.storeId.managerStaffId != null) {
					payment.customerId.storeId.managerStaffId.picture = GraphQLBlob.parseValue(payment.customerId.storeId.managerStaffId.picture);
					payment.customerId.storeId.managerStaffId.lastUpdate = GraphQLDateTime.parseValue(payment.customerId.storeId.managerStaffId.lastUpdate);
					payment.customerId.storeId.managerStaffId.addressId.lastUpdate = GraphQLDateTime.parseValue(payment.customerId.storeId.managerStaffId.addressId.lastUpdate);
					payment.customerId.storeId.managerStaffId.addressId.cityId.lastUpdate = GraphQLDateTime.parseValue(payment.customerId.storeId.managerStaffId.addressId.cityId.lastUpdate);
				}
				payment.staffId.picture = GraphQLBlob.parseValue(payment.staffId.picture);
				payment.staffId.lastUpdate = GraphQLDateTime.parseValue(payment.staffId.lastUpdate);
				payment.staffId.addressId.lastUpdate = GraphQLDateTime.parseValue(payment.staffId.addressId.lastUpdate);
				payment.staffId.addressId.cityId.lastUpdate = GraphQLDateTime.parseValue(payment.staffId.addressId.cityId.lastUpdate);
				payment.staffId.addressId.customer = payment.staffId.addressId.customer.map(customer => {
					customer.lastUpdate = GraphQLDateTime.parseValue(customer.lastUpdate);
					customer.storeId.lastUpdate = GraphQLDateTime.parseValue(customer.storeId.lastUpdate);
					return customer;
				})
				payment.staffId.addressId.store = payment.staffId.addressId.store.map(store => {
					store.lastUpdate = GraphQLDateTime.parseValue(store.lastUpdate);
					store.customer = store.customer.map(customer => {
						customer.lastUpdate = GraphQLDateTime.parseValue(customer.lastUpdate);
						return customer;
					})
					return store;
				})
				payment.staffId.storeId.lastUpdate = GraphQLDateTime.parseValue(payment.staffId.storeId.lastUpdate);
				payment.staffId.storeId.customer = payment.staffId.storeId.customer.map(customer => {
					customer.lastUpdate = GraphQLDateTime.parseValue(customer.lastUpdate);
					customer.addressId.lastUpdate = GraphQLDateTime.parseValue(customer.addressId.lastUpdate);
					customer.addressId.cityId.lastUpdate = GraphQLDateTime.parseValue(customer.addressId.cityId.lastUpdate);
					return customer;
				})
				payment.staffId.storeId.addressId.lastUpdate = GraphQLDateTime.parseValue(payment.staffId.storeId.addressId.lastUpdate);
				payment.staffId.storeId.addressId.cityId.lastUpdate = GraphQLDateTime.parseValue(payment.staffId.storeId.addressId.cityId.lastUpdate);
				payment.staffId.storeId.addressId.customer = payment.staffId.storeId.addressId.customer.map(customer => {
					customer.lastUpdate = GraphQLDateTime.parseValue(customer.lastUpdate);
					return customer;
				})
				if (payment.staffId.managerStore != null) {
					payment.staffId.managerStore.lastUpdate = GraphQLDateTime.parseValue(payment.staffId.managerStore.lastUpdate);
					payment.staffId.managerStore.customer = payment.staffId.managerStore.customer.map(customer => {
						customer.lastUpdate = GraphQLDateTime.parseValue(customer.lastUpdate);
						customer.addressId.lastUpdate = GraphQLDateTime.parseValue(customer.addressId.lastUpdate);
						customer.addressId.cityId.lastUpdate = GraphQLDateTime.parseValue(customer.addressId.cityId.lastUpdate);
						return customer;
					})
					payment.staffId.managerStore.addressId.lastUpdate = GraphQLDateTime.parseValue(payment.staffId.managerStore.addressId.lastUpdate);
					payment.staffId.managerStore.addressId.cityId.lastUpdate = GraphQLDateTime.parseValue(payment.staffId.managerStore.addressId.cityId.lastUpdate);
					payment.staffId.managerStore.addressId.customer = payment.staffId.managerStore.addressId.customer.map(customer => {
						customer.lastUpdate = GraphQLDateTime.parseValue(customer.lastUpdate);
						return customer;
					})
				}
				return payment;
			})
			rental.customerId.lastUpdate = GraphQLDateTime.parseValue(rental.customerId.lastUpdate);
			rental.customerId.addressId.lastUpdate = GraphQLDateTime.parseValue(rental.customerId.addressId.lastUpdate);
			rental.customerId.addressId.cityId.lastUpdate = GraphQLDateTime.parseValue(rental.customerId.addressId.cityId.lastUpdate);
			rental.customerId.addressId.staff = rental.customerId.addressId.staff.map(staff => {
				staff.picture = GraphQLBlob.parseValue(staff.picture);
				staff.lastUpdate = GraphQLDateTime.parseValue(staff.lastUpdate);
				staff.payment = staff.payment.map(payment => {
					payment.lastUpdate = GraphQLDateTime.parseValue(payment.lastUpdate);
					return payment;
				})
				staff.storeId.lastUpdate = GraphQLDateTime.parseValue(staff.storeId.lastUpdate);
				if (staff.managerStore != null) {
					staff.managerStore.lastUpdate = GraphQLDateTime.parseValue(staff.managerStore.lastUpdate);
				}
				return staff;
			})
			rental.customerId.addressId.store = rental.customerId.addressId.store.map(store => {
				store.lastUpdate = GraphQLDateTime.parseValue(store.lastUpdate);
				store.staff = store.staff.map(staff => {
					staff.picture = GraphQLBlob.parseValue(staff.picture);
					staff.lastUpdate = GraphQLDateTime.parseValue(staff.lastUpdate);
					staff.payment = staff.payment.map(payment => {
						payment.lastUpdate = GraphQLDateTime.parseValue(payment.lastUpdate);
						return payment;
					})
					return staff;
				})
				if (store.managerStaffId != null) {
					store.managerStaffId.picture = GraphQLBlob.parseValue(store.managerStaffId.picture);
					store.managerStaffId.lastUpdate = GraphQLDateTime.parseValue(store.managerStaffId.lastUpdate);
					store.managerStaffId.payment = store.managerStaffId.payment.map(payment => {
						payment.lastUpdate = GraphQLDateTime.parseValue(payment.lastUpdate);
						return payment;
					})
				}
				return store;
			})
			rental.customerId.storeId.lastUpdate = GraphQLDateTime.parseValue(rental.customerId.storeId.lastUpdate);
			rental.customerId.storeId.staff = rental.customerId.storeId.staff.map(staff => {
				staff.picture = GraphQLBlob.parseValue(staff.picture);
				staff.lastUpdate = GraphQLDateTime.parseValue(staff.lastUpdate);
				staff.payment = staff.payment.map(payment => {
					payment.lastUpdate = GraphQLDateTime.parseValue(payment.lastUpdate);
					return payment;
				})
				staff.addressId.lastUpdate = GraphQLDateTime.parseValue(staff.addressId.lastUpdate);
				staff.addressId.cityId.lastUpdate = GraphQLDateTime.parseValue(staff.addressId.cityId.lastUpdate);
				return staff;
			})
			rental.customerId.storeId.addressId.lastUpdate = GraphQLDateTime.parseValue(rental.customerId.storeId.addressId.lastUpdate);
			rental.customerId.storeId.addressId.cityId.lastUpdate = GraphQLDateTime.parseValue(rental.customerId.storeId.addressId.cityId.lastUpdate);
			rental.customerId.storeId.addressId.staff = rental.customerId.storeId.addressId.staff.map(staff => {
				staff.picture = GraphQLBlob.parseValue(staff.picture);
				staff.lastUpdate = GraphQLDateTime.parseValue(staff.lastUpdate);
				staff.payment = staff.payment.map(payment => {
					payment.lastUpdate = GraphQLDateTime.parseValue(payment.lastUpdate);
					return payment;
				})
				return staff;
			})
			if (rental.customerId.storeId.managerStaffId != null) {
				rental.customerId.storeId.managerStaffId.picture = GraphQLBlob.parseValue(rental.customerId.storeId.managerStaffId.picture);
				rental.customerId.storeId.managerStaffId.lastUpdate = GraphQLDateTime.parseValue(rental.customerId.storeId.managerStaffId.lastUpdate);
				rental.customerId.storeId.managerStaffId.payment = rental.customerId.storeId.managerStaffId.payment.map(payment => {
					payment.lastUpdate = GraphQLDateTime.parseValue(payment.lastUpdate);
					return payment;
				})
				rental.customerId.storeId.managerStaffId.addressId.lastUpdate = GraphQLDateTime.parseValue(rental.customerId.storeId.managerStaffId.addressId.lastUpdate);
				rental.customerId.storeId.managerStaffId.addressId.cityId.lastUpdate = GraphQLDateTime.parseValue(rental.customerId.storeId.managerStaffId.addressId.cityId.lastUpdate);
			}
			rental.customerId.payment = rental.customerId.payment.map(payment => {
				payment.lastUpdate = GraphQLDateTime.parseValue(payment.lastUpdate);
				payment.staffId.picture = GraphQLBlob.parseValue(payment.staffId.picture);
				payment.staffId.lastUpdate = GraphQLDateTime.parseValue(payment.staffId.lastUpdate);
				payment.staffId.addressId.lastUpdate = GraphQLDateTime.parseValue(payment.staffId.addressId.lastUpdate);
				payment.staffId.addressId.cityId.lastUpdate = GraphQLDateTime.parseValue(payment.staffId.addressId.cityId.lastUpdate);
				payment.staffId.addressId.store = payment.staffId.addressId.store.map(store => {
					store.lastUpdate = GraphQLDateTime.parseValue(store.lastUpdate);
					return store;
				})
				payment.staffId.storeId.lastUpdate = GraphQLDateTime.parseValue(payment.staffId.storeId.lastUpdate);
				payment.staffId.storeId.addressId.lastUpdate = GraphQLDateTime.parseValue(payment.staffId.storeId.addressId.lastUpdate);
				payment.staffId.storeId.addressId.cityId.lastUpdate = GraphQLDateTime.parseValue(payment.staffId.storeId.addressId.cityId.lastUpdate);
				if (payment.staffId.managerStore != null) {
					payment.staffId.managerStore.lastUpdate = GraphQLDateTime.parseValue(payment.staffId.managerStore.lastUpdate);
					payment.staffId.managerStore.addressId.lastUpdate = GraphQLDateTime.parseValue(payment.staffId.managerStore.addressId.lastUpdate);
					payment.staffId.managerStore.addressId.cityId.lastUpdate = GraphQLDateTime.parseValue(payment.staffId.managerStore.addressId.cityId.lastUpdate);
				}
				return payment;
			})
			rental.staffId.picture = GraphQLBlob.parseValue(rental.staffId.picture);
			rental.staffId.lastUpdate = GraphQLDateTime.parseValue(rental.staffId.lastUpdate);
			rental.staffId.payment = rental.staffId.payment.map(payment => {
				payment.lastUpdate = GraphQLDateTime.parseValue(payment.lastUpdate);
				payment.customerId.lastUpdate = GraphQLDateTime.parseValue(payment.customerId.lastUpdate);
				payment.customerId.addressId.lastUpdate = GraphQLDateTime.parseValue(payment.customerId.addressId.lastUpdate);
				payment.customerId.addressId.cityId.lastUpdate = GraphQLDateTime.parseValue(payment.customerId.addressId.cityId.lastUpdate);
				payment.customerId.addressId.store = payment.customerId.addressId.store.map(store => {
					store.lastUpdate = GraphQLDateTime.parseValue(store.lastUpdate);
					return store;
				})
				payment.customerId.storeId.lastUpdate = GraphQLDateTime.parseValue(payment.customerId.storeId.lastUpdate);
				payment.customerId.storeId.addressId.lastUpdate = GraphQLDateTime.parseValue(payment.customerId.storeId.addressId.lastUpdate);
				payment.customerId.storeId.addressId.cityId.lastUpdate = GraphQLDateTime.parseValue(payment.customerId.storeId.addressId.cityId.lastUpdate);
				return payment;
			})
			rental.staffId.addressId.lastUpdate = GraphQLDateTime.parseValue(rental.staffId.addressId.lastUpdate);
			rental.staffId.addressId.cityId.lastUpdate = GraphQLDateTime.parseValue(rental.staffId.addressId.cityId.lastUpdate);
			rental.staffId.addressId.customer = rental.staffId.addressId.customer.map(customer => {
				customer.lastUpdate = GraphQLDateTime.parseValue(customer.lastUpdate);
				customer.storeId.lastUpdate = GraphQLDateTime.parseValue(customer.storeId.lastUpdate);
				customer.payment = customer.payment.map(payment => {
					payment.lastUpdate = GraphQLDateTime.parseValue(payment.lastUpdate);
					return payment;
				})
				return customer;
			})
			rental.staffId.addressId.store = rental.staffId.addressId.store.map(store => {
				store.lastUpdate = GraphQLDateTime.parseValue(store.lastUpdate);
				store.customer = store.customer.map(customer => {
					customer.lastUpdate = GraphQLDateTime.parseValue(customer.lastUpdate);
					customer.payment = customer.payment.map(payment => {
						payment.lastUpdate = GraphQLDateTime.parseValue(payment.lastUpdate);
						return payment;
					})
					return customer;
				})
				return store;
			})
			rental.staffId.storeId.lastUpdate = GraphQLDateTime.parseValue(rental.staffId.storeId.lastUpdate);
			rental.staffId.storeId.customer = rental.staffId.storeId.customer.map(customer => {
				customer.lastUpdate = GraphQLDateTime.parseValue(customer.lastUpdate);
				customer.addressId.lastUpdate = GraphQLDateTime.parseValue(customer.addressId.lastUpdate);
				customer.addressId.cityId.lastUpdate = GraphQLDateTime.parseValue(customer.addressId.cityId.lastUpdate);
				customer.payment = customer.payment.map(payment => {
					payment.lastUpdate = GraphQLDateTime.parseValue(payment.lastUpdate);
					return payment;
				})
				return customer;
			})
			rental.staffId.storeId.addressId.lastUpdate = GraphQLDateTime.parseValue(rental.staffId.storeId.addressId.lastUpdate);
			rental.staffId.storeId.addressId.cityId.lastUpdate = GraphQLDateTime.parseValue(rental.staffId.storeId.addressId.cityId.lastUpdate);
			rental.staffId.storeId.addressId.customer = rental.staffId.storeId.addressId.customer.map(customer => {
				customer.lastUpdate = GraphQLDateTime.parseValue(customer.lastUpdate);
				customer.payment = customer.payment.map(payment => {
					payment.lastUpdate = GraphQLDateTime.parseValue(payment.lastUpdate);
					return payment;
				})
				return customer;
			})
			if (rental.staffId.managerStore != null) {
				rental.staffId.managerStore.lastUpdate = GraphQLDateTime.parseValue(rental.staffId.managerStore.lastUpdate);
				rental.staffId.managerStore.customer = rental.staffId.managerStore.customer.map(customer => {
					customer.lastUpdate = GraphQLDateTime.parseValue(customer.lastUpdate);
					customer.addressId.lastUpdate = GraphQLDateTime.parseValue(customer.addressId.lastUpdate);
					customer.addressId.cityId.lastUpdate = GraphQLDateTime.parseValue(customer.addressId.cityId.lastUpdate);
					customer.payment = customer.payment.map(payment => {
						payment.lastUpdate = GraphQLDateTime.parseValue(payment.lastUpdate);
						return payment;
					})
					return customer;
				})
				rental.staffId.managerStore.addressId.lastUpdate = GraphQLDateTime.parseValue(rental.staffId.managerStore.addressId.lastUpdate);
				rental.staffId.managerStore.addressId.cityId.lastUpdate = GraphQLDateTime.parseValue(rental.staffId.managerStore.addressId.cityId.lastUpdate);
				rental.staffId.managerStore.addressId.customer = rental.staffId.managerStore.addressId.customer.map(customer => {
					customer.lastUpdate = GraphQLDateTime.parseValue(customer.lastUpdate);
					customer.payment = customer.payment.map(payment => {
						payment.lastUpdate = GraphQLDateTime.parseValue(payment.lastUpdate);
						return payment;
					})
					return customer;
				})
			}
			return rental;
		})
		return inventory;
	})

	return film;
}

export function decodeFilmActor(args: FilmActor): FilmActor {
	const filmActor: any = cloneDeep(args);

	filmActor.lastUpdate = GraphQLDateTime.parseValue(filmActor.lastUpdate);
	filmActor.actorId.lastUpdate = GraphQLDateTime.parseValue(filmActor.actorId.lastUpdate);
	filmActor.filmId.description = GraphQLBlob.parseValue(filmActor.filmId.description);
	filmActor.filmId.lastUpdate = GraphQLDateTime.parseValue(filmActor.filmId.lastUpdate);
	filmActor.filmId.languageId.lastUpdate = GraphQLDateTime.parseValue(filmActor.filmId.languageId.lastUpdate);
	if (filmActor.filmId.originalLanguageId != null) {
		filmActor.filmId.originalLanguageId.lastUpdate = GraphQLDateTime.parseValue(filmActor.filmId.originalLanguageId.lastUpdate);
	}
	filmActor.filmId.filmCategory = filmActor.filmId.filmCategory.map(filmCategory => {
		filmCategory.lastUpdate = GraphQLDateTime.parseValue(filmCategory.lastUpdate);
		filmCategory.categoryId.lastUpdate = GraphQLDateTime.parseValue(filmCategory.categoryId.lastUpdate);
		return filmCategory;
	})
	filmActor.filmId.inventory = filmActor.filmId.inventory.map(inventory => {
		inventory.lastUpdate = GraphQLDateTime.parseValue(inventory.lastUpdate);
		inventory.storeId.lastUpdate = GraphQLDateTime.parseValue(inventory.storeId.lastUpdate);
		inventory.storeId.customer = inventory.storeId.customer.map(customer => {
			customer.lastUpdate = GraphQLDateTime.parseValue(customer.lastUpdate);
			customer.addressId.lastUpdate = GraphQLDateTime.parseValue(customer.addressId.lastUpdate);
			customer.addressId.cityId.lastUpdate = GraphQLDateTime.parseValue(customer.addressId.cityId.lastUpdate);
			customer.addressId.staff = customer.addressId.staff.map(staff => {
				staff.picture = GraphQLBlob.parseValue(staff.picture);
				staff.lastUpdate = GraphQLDateTime.parseValue(staff.lastUpdate);
				staff.payment = staff.payment.map(payment => {
					payment.lastUpdate = GraphQLDateTime.parseValue(payment.lastUpdate);
					if (payment.rentalId != null) {
						payment.rentalId.lastUpdate = GraphQLDateTime.parseValue(payment.rentalId.lastUpdate);
					}
					return payment;
				})
				staff.rental = staff.rental.map(rental => {
					rental.lastUpdate = GraphQLDateTime.parseValue(rental.lastUpdate);
					rental.payment = rental.payment?.map(payment => {
						payment.lastUpdate = GraphQLDateTime.parseValue(payment.lastUpdate);
						return payment;
					})
					return rental;
				})
				return staff;
			})
			customer.payment = customer.payment.map(payment => {
				payment.lastUpdate = GraphQLDateTime.parseValue(payment.lastUpdate);
				if (payment.rentalId != null) {
					payment.rentalId.lastUpdate = GraphQLDateTime.parseValue(payment.rentalId.lastUpdate);
					payment.rentalId.staffId.picture = GraphQLBlob.parseValue(payment.rentalId.staffId.picture);
					payment.rentalId.staffId.lastUpdate = GraphQLDateTime.parseValue(payment.rentalId.staffId.lastUpdate);
					payment.rentalId.staffId.addressId.lastUpdate = GraphQLDateTime.parseValue(payment.rentalId.staffId.addressId.lastUpdate);
					payment.rentalId.staffId.addressId.cityId.lastUpdate = GraphQLDateTime.parseValue(payment.rentalId.staffId.addressId.cityId.lastUpdate);
				}
				payment.staffId.picture = GraphQLBlob.parseValue(payment.staffId.picture);
				payment.staffId.lastUpdate = GraphQLDateTime.parseValue(payment.staffId.lastUpdate);
				payment.staffId.rental = payment.staffId.rental.map(rental => {
					rental.lastUpdate = GraphQLDateTime.parseValue(rental.lastUpdate);
					return rental;
				})
				payment.staffId.addressId.lastUpdate = GraphQLDateTime.parseValue(payment.staffId.addressId.lastUpdate);
				payment.staffId.addressId.cityId.lastUpdate = GraphQLDateTime.parseValue(payment.staffId.addressId.cityId.lastUpdate);
				return payment;
			})
			customer.rental = customer.rental.map(rental => {
				rental.lastUpdate = GraphQLDateTime.parseValue(rental.lastUpdate);
				rental.payment = rental.payment?.map(payment => {
					payment.lastUpdate = GraphQLDateTime.parseValue(payment.lastUpdate);
					payment.staffId.picture = GraphQLBlob.parseValue(payment.staffId.picture);
					payment.staffId.lastUpdate = GraphQLDateTime.parseValue(payment.staffId.lastUpdate);
					payment.staffId.addressId.lastUpdate = GraphQLDateTime.parseValue(payment.staffId.addressId.lastUpdate);
					payment.staffId.addressId.cityId.lastUpdate = GraphQLDateTime.parseValue(payment.staffId.addressId.cityId.lastUpdate);
					return payment;
				})
				rental.staffId.picture = GraphQLBlob.parseValue(rental.staffId.picture);
				rental.staffId.lastUpdate = GraphQLDateTime.parseValue(rental.staffId.lastUpdate);
				rental.staffId.payment = rental.staffId.payment.map(payment => {
					payment.lastUpdate = GraphQLDateTime.parseValue(payment.lastUpdate);
					return payment;
				})
				rental.staffId.addressId.lastUpdate = GraphQLDateTime.parseValue(rental.staffId.addressId.lastUpdate);
				rental.staffId.addressId.cityId.lastUpdate = GraphQLDateTime.parseValue(rental.staffId.addressId.cityId.lastUpdate);
				return rental;
			})
			return customer;
		})
		inventory.storeId.staff = inventory.storeId.staff.map(staff => {
			staff.picture = GraphQLBlob.parseValue(staff.picture);
			staff.lastUpdate = GraphQLDateTime.parseValue(staff.lastUpdate);
			staff.payment = staff.payment.map(payment => {
				payment.lastUpdate = GraphQLDateTime.parseValue(payment.lastUpdate);
				payment.customerId.lastUpdate = GraphQLDateTime.parseValue(payment.customerId.lastUpdate);
				payment.customerId.addressId.lastUpdate = GraphQLDateTime.parseValue(payment.customerId.addressId.lastUpdate);
				payment.customerId.addressId.cityId.lastUpdate = GraphQLDateTime.parseValue(payment.customerId.addressId.cityId.lastUpdate);
				payment.customerId.rental = payment.customerId.rental.map(rental => {
					rental.lastUpdate = GraphQLDateTime.parseValue(rental.lastUpdate);
					return rental;
				})
				if (payment.rentalId != null) {
					payment.rentalId.lastUpdate = GraphQLDateTime.parseValue(payment.rentalId.lastUpdate);
					payment.rentalId.customerId.lastUpdate = GraphQLDateTime.parseValue(payment.rentalId.customerId.lastUpdate);
					payment.rentalId.customerId.addressId.lastUpdate = GraphQLDateTime.parseValue(payment.rentalId.customerId.addressId.lastUpdate);
					payment.rentalId.customerId.addressId.cityId.lastUpdate = GraphQLDateTime.parseValue(payment.rentalId.customerId.addressId.cityId.lastUpdate);
				}
				return payment;
			})
			staff.rental = staff.rental.map(rental => {
				rental.lastUpdate = GraphQLDateTime.parseValue(rental.lastUpdate);
				rental.payment = rental.payment?.map(payment => {
					payment.lastUpdate = GraphQLDateTime.parseValue(payment.lastUpdate);
					payment.customerId.lastUpdate = GraphQLDateTime.parseValue(payment.customerId.lastUpdate);
					payment.customerId.addressId.lastUpdate = GraphQLDateTime.parseValue(payment.customerId.addressId.lastUpdate);
					payment.customerId.addressId.cityId.lastUpdate = GraphQLDateTime.parseValue(payment.customerId.addressId.cityId.lastUpdate);
					return payment;
				})
				rental.customerId.lastUpdate = GraphQLDateTime.parseValue(rental.customerId.lastUpdate);
				rental.customerId.addressId.lastUpdate = GraphQLDateTime.parseValue(rental.customerId.addressId.lastUpdate);
				rental.customerId.addressId.cityId.lastUpdate = GraphQLDateTime.parseValue(rental.customerId.addressId.cityId.lastUpdate);
				rental.customerId.payment = rental.customerId.payment.map(payment => {
					payment.lastUpdate = GraphQLDateTime.parseValue(payment.lastUpdate);
					return payment;
				})
				return rental;
			})
			staff.addressId.lastUpdate = GraphQLDateTime.parseValue(staff.addressId.lastUpdate);
			staff.addressId.cityId.lastUpdate = GraphQLDateTime.parseValue(staff.addressId.cityId.lastUpdate);
			staff.addressId.customer = staff.addressId.customer.map(customer => {
				customer.lastUpdate = GraphQLDateTime.parseValue(customer.lastUpdate);
				customer.payment = customer.payment.map(payment => {
					payment.lastUpdate = GraphQLDateTime.parseValue(payment.lastUpdate);
					if (payment.rentalId != null) {
						payment.rentalId.lastUpdate = GraphQLDateTime.parseValue(payment.rentalId.lastUpdate);
					}
					return payment;
				})
				customer.rental = customer.rental.map(rental => {
					rental.lastUpdate = GraphQLDateTime.parseValue(rental.lastUpdate);
					rental.payment = rental.payment?.map(payment => {
						payment.lastUpdate = GraphQLDateTime.parseValue(payment.lastUpdate);
						return payment;
					})
					return rental;
				})
				return customer;
			})
			return staff;
		})
		inventory.storeId.addressId.lastUpdate = GraphQLDateTime.parseValue(inventory.storeId.addressId.lastUpdate);
		inventory.storeId.addressId.cityId.lastUpdate = GraphQLDateTime.parseValue(inventory.storeId.addressId.cityId.lastUpdate);
		inventory.storeId.addressId.customer = inventory.storeId.addressId.customer.map(customer => {
			customer.lastUpdate = GraphQLDateTime.parseValue(customer.lastUpdate);
			customer.payment = customer.payment.map(payment => {
				payment.lastUpdate = GraphQLDateTime.parseValue(payment.lastUpdate);
				if (payment.rentalId != null) {
					payment.rentalId.lastUpdate = GraphQLDateTime.parseValue(payment.rentalId.lastUpdate);
					payment.rentalId.staffId.picture = GraphQLBlob.parseValue(payment.rentalId.staffId.picture);
					payment.rentalId.staffId.lastUpdate = GraphQLDateTime.parseValue(payment.rentalId.staffId.lastUpdate);
				}
				payment.staffId.picture = GraphQLBlob.parseValue(payment.staffId.picture);
				payment.staffId.lastUpdate = GraphQLDateTime.parseValue(payment.staffId.lastUpdate);
				payment.staffId.rental = payment.staffId.rental.map(rental => {
					rental.lastUpdate = GraphQLDateTime.parseValue(rental.lastUpdate);
					return rental;
				})
				return payment;
			})
			customer.rental = customer.rental.map(rental => {
				rental.lastUpdate = GraphQLDateTime.parseValue(rental.lastUpdate);
				rental.payment = rental.payment?.map(payment => {
					payment.lastUpdate = GraphQLDateTime.parseValue(payment.lastUpdate);
					payment.staffId.picture = GraphQLBlob.parseValue(payment.staffId.picture);
					payment.staffId.lastUpdate = GraphQLDateTime.parseValue(payment.staffId.lastUpdate);
					return payment;
				})
				rental.staffId.picture = GraphQLBlob.parseValue(rental.staffId.picture);
				rental.staffId.lastUpdate = GraphQLDateTime.parseValue(rental.staffId.lastUpdate);
				rental.staffId.payment = rental.staffId.payment.map(payment => {
					payment.lastUpdate = GraphQLDateTime.parseValue(payment.lastUpdate);
					return payment;
				})
				return rental;
			})
			return customer;
		})
		inventory.storeId.addressId.staff = inventory.storeId.addressId.staff.map(staff => {
			staff.picture = GraphQLBlob.parseValue(staff.picture);
			staff.lastUpdate = GraphQLDateTime.parseValue(staff.lastUpdate);
			staff.payment = staff.payment.map(payment => {
				payment.lastUpdate = GraphQLDateTime.parseValue(payment.lastUpdate);
				payment.customerId.lastUpdate = GraphQLDateTime.parseValue(payment.customerId.lastUpdate);
				payment.customerId.rental = payment.customerId.rental.map(rental => {
					rental.lastUpdate = GraphQLDateTime.parseValue(rental.lastUpdate);
					return rental;
				})
				if (payment.rentalId != null) {
					payment.rentalId.lastUpdate = GraphQLDateTime.parseValue(payment.rentalId.lastUpdate);
					payment.rentalId.customerId.lastUpdate = GraphQLDateTime.parseValue(payment.rentalId.customerId.lastUpdate);
				}
				return payment;
			})
			staff.rental = staff.rental.map(rental => {
				rental.lastUpdate = GraphQLDateTime.parseValue(rental.lastUpdate);
				rental.payment = rental.payment?.map(payment => {
					payment.lastUpdate = GraphQLDateTime.parseValue(payment.lastUpdate);
					payment.customerId.lastUpdate = GraphQLDateTime.parseValue(payment.customerId.lastUpdate);
					return payment;
				})
				rental.customerId.lastUpdate = GraphQLDateTime.parseValue(rental.customerId.lastUpdate);
				rental.customerId.payment = rental.customerId.payment.map(payment => {
					payment.lastUpdate = GraphQLDateTime.parseValue(payment.lastUpdate);
					return payment;
				})
				return rental;
			})
			return staff;
		})
		if (inventory.storeId.managerStaffId != null) {
			inventory.storeId.managerStaffId.picture = GraphQLBlob.parseValue(inventory.storeId.managerStaffId.picture);
			inventory.storeId.managerStaffId.lastUpdate = GraphQLDateTime.parseValue(inventory.storeId.managerStaffId.lastUpdate);
			inventory.storeId.managerStaffId.payment = inventory.storeId.managerStaffId.payment.map(payment => {
				payment.lastUpdate = GraphQLDateTime.parseValue(payment.lastUpdate);
				payment.customerId.lastUpdate = GraphQLDateTime.parseValue(payment.customerId.lastUpdate);
				payment.customerId.addressId.lastUpdate = GraphQLDateTime.parseValue(payment.customerId.addressId.lastUpdate);
				payment.customerId.addressId.cityId.lastUpdate = GraphQLDateTime.parseValue(payment.customerId.addressId.cityId.lastUpdate);
				payment.customerId.rental = payment.customerId.rental.map(rental => {
					rental.lastUpdate = GraphQLDateTime.parseValue(rental.lastUpdate);
					return rental;
				})
				if (payment.rentalId != null) {
					payment.rentalId.lastUpdate = GraphQLDateTime.parseValue(payment.rentalId.lastUpdate);
					payment.rentalId.customerId.lastUpdate = GraphQLDateTime.parseValue(payment.rentalId.customerId.lastUpdate);
					payment.rentalId.customerId.addressId.lastUpdate = GraphQLDateTime.parseValue(payment.rentalId.customerId.addressId.lastUpdate);
					payment.rentalId.customerId.addressId.cityId.lastUpdate = GraphQLDateTime.parseValue(payment.rentalId.customerId.addressId.cityId.lastUpdate);
				}
				return payment;
			})
			inventory.storeId.managerStaffId.rental = inventory.storeId.managerStaffId.rental.map(rental => {
				rental.lastUpdate = GraphQLDateTime.parseValue(rental.lastUpdate);
				rental.payment = rental.payment?.map(payment => {
					payment.lastUpdate = GraphQLDateTime.parseValue(payment.lastUpdate);
					payment.customerId.lastUpdate = GraphQLDateTime.parseValue(payment.customerId.lastUpdate);
					payment.customerId.addressId.lastUpdate = GraphQLDateTime.parseValue(payment.customerId.addressId.lastUpdate);
					payment.customerId.addressId.cityId.lastUpdate = GraphQLDateTime.parseValue(payment.customerId.addressId.cityId.lastUpdate);
					return payment;
				})
				rental.customerId.lastUpdate = GraphQLDateTime.parseValue(rental.customerId.lastUpdate);
				rental.customerId.addressId.lastUpdate = GraphQLDateTime.parseValue(rental.customerId.addressId.lastUpdate);
				rental.customerId.addressId.cityId.lastUpdate = GraphQLDateTime.parseValue(rental.customerId.addressId.cityId.lastUpdate);
				rental.customerId.payment = rental.customerId.payment.map(payment => {
					payment.lastUpdate = GraphQLDateTime.parseValue(payment.lastUpdate);
					return payment;
				})
				return rental;
			})
			inventory.storeId.managerStaffId.addressId.lastUpdate = GraphQLDateTime.parseValue(inventory.storeId.managerStaffId.addressId.lastUpdate);
			inventory.storeId.managerStaffId.addressId.cityId.lastUpdate = GraphQLDateTime.parseValue(inventory.storeId.managerStaffId.addressId.cityId.lastUpdate);
			inventory.storeId.managerStaffId.addressId.customer = inventory.storeId.managerStaffId.addressId.customer.map(customer => {
				customer.lastUpdate = GraphQLDateTime.parseValue(customer.lastUpdate);
				customer.payment = customer.payment.map(payment => {
					payment.lastUpdate = GraphQLDateTime.parseValue(payment.lastUpdate);
					if (payment.rentalId != null) {
						payment.rentalId.lastUpdate = GraphQLDateTime.parseValue(payment.rentalId.lastUpdate);
					}
					return payment;
				})
				customer.rental = customer.rental.map(rental => {
					rental.lastUpdate = GraphQLDateTime.parseValue(rental.lastUpdate);
					rental.payment = rental.payment?.map(payment => {
						payment.lastUpdate = GraphQLDateTime.parseValue(payment.lastUpdate);
						return payment;
					})
					return rental;
				})
				return customer;
			})
		}
		inventory.rental = inventory.rental.map(rental => {
			rental.lastUpdate = GraphQLDateTime.parseValue(rental.lastUpdate);
			rental.payment = rental.payment?.map(payment => {
				payment.lastUpdate = GraphQLDateTime.parseValue(payment.lastUpdate);
				payment.customerId.lastUpdate = GraphQLDateTime.parseValue(payment.customerId.lastUpdate);
				payment.customerId.addressId.lastUpdate = GraphQLDateTime.parseValue(payment.customerId.addressId.lastUpdate);
				payment.customerId.addressId.cityId.lastUpdate = GraphQLDateTime.parseValue(payment.customerId.addressId.cityId.lastUpdate);
				payment.customerId.addressId.staff = payment.customerId.addressId.staff.map(staff => {
					staff.picture = GraphQLBlob.parseValue(staff.picture);
					staff.lastUpdate = GraphQLDateTime.parseValue(staff.lastUpdate);
					staff.storeId.lastUpdate = GraphQLDateTime.parseValue(staff.storeId.lastUpdate);
					if (staff.managerStore != null) {
						staff.managerStore.lastUpdate = GraphQLDateTime.parseValue(staff.managerStore.lastUpdate);
					}
					return staff;
				})
				payment.customerId.addressId.store = payment.customerId.addressId.store.map(store => {
					store.lastUpdate = GraphQLDateTime.parseValue(store.lastUpdate);
					store.staff = store.staff.map(staff => {
						staff.picture = GraphQLBlob.parseValue(staff.picture);
						staff.lastUpdate = GraphQLDateTime.parseValue(staff.lastUpdate);
						return staff;
					})
					if (store.managerStaffId != null) {
						store.managerStaffId.picture = GraphQLBlob.parseValue(store.managerStaffId.picture);
						store.managerStaffId.lastUpdate = GraphQLDateTime.parseValue(store.managerStaffId.lastUpdate);
					}
					return store;
				})
				payment.customerId.storeId.lastUpdate = GraphQLDateTime.parseValue(payment.customerId.storeId.lastUpdate);
				payment.customerId.storeId.staff = payment.customerId.storeId.staff.map(staff => {
					staff.picture = GraphQLBlob.parseValue(staff.picture);
					staff.lastUpdate = GraphQLDateTime.parseValue(staff.lastUpdate);
					staff.addressId.lastUpdate = GraphQLDateTime.parseValue(staff.addressId.lastUpdate);
					staff.addressId.cityId.lastUpdate = GraphQLDateTime.parseValue(staff.addressId.cityId.lastUpdate);
					return staff;
				})
				payment.customerId.storeId.addressId.lastUpdate = GraphQLDateTime.parseValue(payment.customerId.storeId.addressId.lastUpdate);
				payment.customerId.storeId.addressId.cityId.lastUpdate = GraphQLDateTime.parseValue(payment.customerId.storeId.addressId.cityId.lastUpdate);
				payment.customerId.storeId.addressId.staff = payment.customerId.storeId.addressId.staff.map(staff => {
					staff.picture = GraphQLBlob.parseValue(staff.picture);
					staff.lastUpdate = GraphQLDateTime.parseValue(staff.lastUpdate);
					return staff;
				})
				if (payment.customerId.storeId.managerStaffId != null) {
					payment.customerId.storeId.managerStaffId.picture = GraphQLBlob.parseValue(payment.customerId.storeId.managerStaffId.picture);
					payment.customerId.storeId.managerStaffId.lastUpdate = GraphQLDateTime.parseValue(payment.customerId.storeId.managerStaffId.lastUpdate);
					payment.customerId.storeId.managerStaffId.addressId.lastUpdate = GraphQLDateTime.parseValue(payment.customerId.storeId.managerStaffId.addressId.lastUpdate);
					payment.customerId.storeId.managerStaffId.addressId.cityId.lastUpdate = GraphQLDateTime.parseValue(payment.customerId.storeId.managerStaffId.addressId.cityId.lastUpdate);
				}
				payment.staffId.picture = GraphQLBlob.parseValue(payment.staffId.picture);
				payment.staffId.lastUpdate = GraphQLDateTime.parseValue(payment.staffId.lastUpdate);
				payment.staffId.addressId.lastUpdate = GraphQLDateTime.parseValue(payment.staffId.addressId.lastUpdate);
				payment.staffId.addressId.cityId.lastUpdate = GraphQLDateTime.parseValue(payment.staffId.addressId.cityId.lastUpdate);
				payment.staffId.addressId.customer = payment.staffId.addressId.customer.map(customer => {
					customer.lastUpdate = GraphQLDateTime.parseValue(customer.lastUpdate);
					customer.storeId.lastUpdate = GraphQLDateTime.parseValue(customer.storeId.lastUpdate);
					return customer;
				})
				payment.staffId.addressId.store = payment.staffId.addressId.store.map(store => {
					store.lastUpdate = GraphQLDateTime.parseValue(store.lastUpdate);
					store.customer = store.customer.map(customer => {
						customer.lastUpdate = GraphQLDateTime.parseValue(customer.lastUpdate);
						return customer;
					})
					return store;
				})
				payment.staffId.storeId.lastUpdate = GraphQLDateTime.parseValue(payment.staffId.storeId.lastUpdate);
				payment.staffId.storeId.customer = payment.staffId.storeId.customer.map(customer => {
					customer.lastUpdate = GraphQLDateTime.parseValue(customer.lastUpdate);
					customer.addressId.lastUpdate = GraphQLDateTime.parseValue(customer.addressId.lastUpdate);
					customer.addressId.cityId.lastUpdate = GraphQLDateTime.parseValue(customer.addressId.cityId.lastUpdate);
					return customer;
				})
				payment.staffId.storeId.addressId.lastUpdate = GraphQLDateTime.parseValue(payment.staffId.storeId.addressId.lastUpdate);
				payment.staffId.storeId.addressId.cityId.lastUpdate = GraphQLDateTime.parseValue(payment.staffId.storeId.addressId.cityId.lastUpdate);
				payment.staffId.storeId.addressId.customer = payment.staffId.storeId.addressId.customer.map(customer => {
					customer.lastUpdate = GraphQLDateTime.parseValue(customer.lastUpdate);
					return customer;
				})
				if (payment.staffId.managerStore != null) {
					payment.staffId.managerStore.lastUpdate = GraphQLDateTime.parseValue(payment.staffId.managerStore.lastUpdate);
					payment.staffId.managerStore.customer = payment.staffId.managerStore.customer.map(customer => {
						customer.lastUpdate = GraphQLDateTime.parseValue(customer.lastUpdate);
						customer.addressId.lastUpdate = GraphQLDateTime.parseValue(customer.addressId.lastUpdate);
						customer.addressId.cityId.lastUpdate = GraphQLDateTime.parseValue(customer.addressId.cityId.lastUpdate);
						return customer;
					})
					payment.staffId.managerStore.addressId.lastUpdate = GraphQLDateTime.parseValue(payment.staffId.managerStore.addressId.lastUpdate);
					payment.staffId.managerStore.addressId.cityId.lastUpdate = GraphQLDateTime.parseValue(payment.staffId.managerStore.addressId.cityId.lastUpdate);
					payment.staffId.managerStore.addressId.customer = payment.staffId.managerStore.addressId.customer.map(customer => {
						customer.lastUpdate = GraphQLDateTime.parseValue(customer.lastUpdate);
						return customer;
					})
				}
				return payment;
			})
			rental.customerId.lastUpdate = GraphQLDateTime.parseValue(rental.customerId.lastUpdate);
			rental.customerId.addressId.lastUpdate = GraphQLDateTime.parseValue(rental.customerId.addressId.lastUpdate);
			rental.customerId.addressId.cityId.lastUpdate = GraphQLDateTime.parseValue(rental.customerId.addressId.cityId.lastUpdate);
			rental.customerId.addressId.staff = rental.customerId.addressId.staff.map(staff => {
				staff.picture = GraphQLBlob.parseValue(staff.picture);
				staff.lastUpdate = GraphQLDateTime.parseValue(staff.lastUpdate);
				staff.payment = staff.payment.map(payment => {
					payment.lastUpdate = GraphQLDateTime.parseValue(payment.lastUpdate);
					return payment;
				})
				staff.storeId.lastUpdate = GraphQLDateTime.parseValue(staff.storeId.lastUpdate);
				if (staff.managerStore != null) {
					staff.managerStore.lastUpdate = GraphQLDateTime.parseValue(staff.managerStore.lastUpdate);
				}
				return staff;
			})
			rental.customerId.addressId.store = rental.customerId.addressId.store.map(store => {
				store.lastUpdate = GraphQLDateTime.parseValue(store.lastUpdate);
				store.staff = store.staff.map(staff => {
					staff.picture = GraphQLBlob.parseValue(staff.picture);
					staff.lastUpdate = GraphQLDateTime.parseValue(staff.lastUpdate);
					staff.payment = staff.payment.map(payment => {
						payment.lastUpdate = GraphQLDateTime.parseValue(payment.lastUpdate);
						return payment;
					})
					return staff;
				})
				if (store.managerStaffId != null) {
					store.managerStaffId.picture = GraphQLBlob.parseValue(store.managerStaffId.picture);
					store.managerStaffId.lastUpdate = GraphQLDateTime.parseValue(store.managerStaffId.lastUpdate);
					store.managerStaffId.payment = store.managerStaffId.payment.map(payment => {
						payment.lastUpdate = GraphQLDateTime.parseValue(payment.lastUpdate);
						return payment;
					})
				}
				return store;
			})
			rental.customerId.storeId.lastUpdate = GraphQLDateTime.parseValue(rental.customerId.storeId.lastUpdate);
			rental.customerId.storeId.staff = rental.customerId.storeId.staff.map(staff => {
				staff.picture = GraphQLBlob.parseValue(staff.picture);
				staff.lastUpdate = GraphQLDateTime.parseValue(staff.lastUpdate);
				staff.payment = staff.payment.map(payment => {
					payment.lastUpdate = GraphQLDateTime.parseValue(payment.lastUpdate);
					return payment;
				})
				staff.addressId.lastUpdate = GraphQLDateTime.parseValue(staff.addressId.lastUpdate);
				staff.addressId.cityId.lastUpdate = GraphQLDateTime.parseValue(staff.addressId.cityId.lastUpdate);
				return staff;
			})
			rental.customerId.storeId.addressId.lastUpdate = GraphQLDateTime.parseValue(rental.customerId.storeId.addressId.lastUpdate);
			rental.customerId.storeId.addressId.cityId.lastUpdate = GraphQLDateTime.parseValue(rental.customerId.storeId.addressId.cityId.lastUpdate);
			rental.customerId.storeId.addressId.staff = rental.customerId.storeId.addressId.staff.map(staff => {
				staff.picture = GraphQLBlob.parseValue(staff.picture);
				staff.lastUpdate = GraphQLDateTime.parseValue(staff.lastUpdate);
				staff.payment = staff.payment.map(payment => {
					payment.lastUpdate = GraphQLDateTime.parseValue(payment.lastUpdate);
					return payment;
				})
				return staff;
			})
			if (rental.customerId.storeId.managerStaffId != null) {
				rental.customerId.storeId.managerStaffId.picture = GraphQLBlob.parseValue(rental.customerId.storeId.managerStaffId.picture);
				rental.customerId.storeId.managerStaffId.lastUpdate = GraphQLDateTime.parseValue(rental.customerId.storeId.managerStaffId.lastUpdate);
				rental.customerId.storeId.managerStaffId.payment = rental.customerId.storeId.managerStaffId.payment.map(payment => {
					payment.lastUpdate = GraphQLDateTime.parseValue(payment.lastUpdate);
					return payment;
				})
				rental.customerId.storeId.managerStaffId.addressId.lastUpdate = GraphQLDateTime.parseValue(rental.customerId.storeId.managerStaffId.addressId.lastUpdate);
				rental.customerId.storeId.managerStaffId.addressId.cityId.lastUpdate = GraphQLDateTime.parseValue(rental.customerId.storeId.managerStaffId.addressId.cityId.lastUpdate);
			}
			rental.customerId.payment = rental.customerId.payment.map(payment => {
				payment.lastUpdate = GraphQLDateTime.parseValue(payment.lastUpdate);
				payment.staffId.picture = GraphQLBlob.parseValue(payment.staffId.picture);
				payment.staffId.lastUpdate = GraphQLDateTime.parseValue(payment.staffId.lastUpdate);
				payment.staffId.addressId.lastUpdate = GraphQLDateTime.parseValue(payment.staffId.addressId.lastUpdate);
				payment.staffId.addressId.cityId.lastUpdate = GraphQLDateTime.parseValue(payment.staffId.addressId.cityId.lastUpdate);
				payment.staffId.addressId.store = payment.staffId.addressId.store.map(store => {
					store.lastUpdate = GraphQLDateTime.parseValue(store.lastUpdate);
					return store;
				})
				payment.staffId.storeId.lastUpdate = GraphQLDateTime.parseValue(payment.staffId.storeId.lastUpdate);
				payment.staffId.storeId.addressId.lastUpdate = GraphQLDateTime.parseValue(payment.staffId.storeId.addressId.lastUpdate);
				payment.staffId.storeId.addressId.cityId.lastUpdate = GraphQLDateTime.parseValue(payment.staffId.storeId.addressId.cityId.lastUpdate);
				if (payment.staffId.managerStore != null) {
					payment.staffId.managerStore.lastUpdate = GraphQLDateTime.parseValue(payment.staffId.managerStore.lastUpdate);
					payment.staffId.managerStore.addressId.lastUpdate = GraphQLDateTime.parseValue(payment.staffId.managerStore.addressId.lastUpdate);
					payment.staffId.managerStore.addressId.cityId.lastUpdate = GraphQLDateTime.parseValue(payment.staffId.managerStore.addressId.cityId.lastUpdate);
				}
				return payment;
			})
			rental.staffId.picture = GraphQLBlob.parseValue(rental.staffId.picture);
			rental.staffId.lastUpdate = GraphQLDateTime.parseValue(rental.staffId.lastUpdate);
			rental.staffId.payment = rental.staffId.payment.map(payment => {
				payment.lastUpdate = GraphQLDateTime.parseValue(payment.lastUpdate);
				payment.customerId.lastUpdate = GraphQLDateTime.parseValue(payment.customerId.lastUpdate);
				payment.customerId.addressId.lastUpdate = GraphQLDateTime.parseValue(payment.customerId.addressId.lastUpdate);
				payment.customerId.addressId.cityId.lastUpdate = GraphQLDateTime.parseValue(payment.customerId.addressId.cityId.lastUpdate);
				payment.customerId.addressId.store = payment.customerId.addressId.store.map(store => {
					store.lastUpdate = GraphQLDateTime.parseValue(store.lastUpdate);
					return store;
				})
				payment.customerId.storeId.lastUpdate = GraphQLDateTime.parseValue(payment.customerId.storeId.lastUpdate);
				payment.customerId.storeId.addressId.lastUpdate = GraphQLDateTime.parseValue(payment.customerId.storeId.addressId.lastUpdate);
				payment.customerId.storeId.addressId.cityId.lastUpdate = GraphQLDateTime.parseValue(payment.customerId.storeId.addressId.cityId.lastUpdate);
				return payment;
			})
			rental.staffId.addressId.lastUpdate = GraphQLDateTime.parseValue(rental.staffId.addressId.lastUpdate);
			rental.staffId.addressId.cityId.lastUpdate = GraphQLDateTime.parseValue(rental.staffId.addressId.cityId.lastUpdate);
			rental.staffId.addressId.customer = rental.staffId.addressId.customer.map(customer => {
				customer.lastUpdate = GraphQLDateTime.parseValue(customer.lastUpdate);
				customer.storeId.lastUpdate = GraphQLDateTime.parseValue(customer.storeId.lastUpdate);
				customer.payment = customer.payment.map(payment => {
					payment.lastUpdate = GraphQLDateTime.parseValue(payment.lastUpdate);
					return payment;
				})
				return customer;
			})
			rental.staffId.addressId.store = rental.staffId.addressId.store.map(store => {
				store.lastUpdate = GraphQLDateTime.parseValue(store.lastUpdate);
				store.customer = store.customer.map(customer => {
					customer.lastUpdate = GraphQLDateTime.parseValue(customer.lastUpdate);
					customer.payment = customer.payment.map(payment => {
						payment.lastUpdate = GraphQLDateTime.parseValue(payment.lastUpdate);
						return payment;
					})
					return customer;
				})
				return store;
			})
			rental.staffId.storeId.lastUpdate = GraphQLDateTime.parseValue(rental.staffId.storeId.lastUpdate);
			rental.staffId.storeId.customer = rental.staffId.storeId.customer.map(customer => {
				customer.lastUpdate = GraphQLDateTime.parseValue(customer.lastUpdate);
				customer.addressId.lastUpdate = GraphQLDateTime.parseValue(customer.addressId.lastUpdate);
				customer.addressId.cityId.lastUpdate = GraphQLDateTime.parseValue(customer.addressId.cityId.lastUpdate);
				customer.payment = customer.payment.map(payment => {
					payment.lastUpdate = GraphQLDateTime.parseValue(payment.lastUpdate);
					return payment;
				})
				return customer;
			})
			rental.staffId.storeId.addressId.lastUpdate = GraphQLDateTime.parseValue(rental.staffId.storeId.addressId.lastUpdate);
			rental.staffId.storeId.addressId.cityId.lastUpdate = GraphQLDateTime.parseValue(rental.staffId.storeId.addressId.cityId.lastUpdate);
			rental.staffId.storeId.addressId.customer = rental.staffId.storeId.addressId.customer.map(customer => {
				customer.lastUpdate = GraphQLDateTime.parseValue(customer.lastUpdate);
				customer.payment = customer.payment.map(payment => {
					payment.lastUpdate = GraphQLDateTime.parseValue(payment.lastUpdate);
					return payment;
				})
				return customer;
			})
			if (rental.staffId.managerStore != null) {
				rental.staffId.managerStore.lastUpdate = GraphQLDateTime.parseValue(rental.staffId.managerStore.lastUpdate);
				rental.staffId.managerStore.customer = rental.staffId.managerStore.customer.map(customer => {
					customer.lastUpdate = GraphQLDateTime.parseValue(customer.lastUpdate);
					customer.addressId.lastUpdate = GraphQLDateTime.parseValue(customer.addressId.lastUpdate);
					customer.addressId.cityId.lastUpdate = GraphQLDateTime.parseValue(customer.addressId.cityId.lastUpdate);
					customer.payment = customer.payment.map(payment => {
						payment.lastUpdate = GraphQLDateTime.parseValue(payment.lastUpdate);
						return payment;
					})
					return customer;
				})
				rental.staffId.managerStore.addressId.lastUpdate = GraphQLDateTime.parseValue(rental.staffId.managerStore.addressId.lastUpdate);
				rental.staffId.managerStore.addressId.cityId.lastUpdate = GraphQLDateTime.parseValue(rental.staffId.managerStore.addressId.cityId.lastUpdate);
				rental.staffId.managerStore.addressId.customer = rental.staffId.managerStore.addressId.customer.map(customer => {
					customer.lastUpdate = GraphQLDateTime.parseValue(customer.lastUpdate);
					customer.payment = customer.payment.map(payment => {
						payment.lastUpdate = GraphQLDateTime.parseValue(payment.lastUpdate);
						return payment;
					})
					return customer;
				})
			}
			return rental;
		})
		return inventory;
	})

	return filmActor;
}

export function decodeFilmCategory(args: FilmCategory): FilmCategory {
	const filmCategory: any = cloneDeep(args);

	filmCategory.lastUpdate = GraphQLDateTime.parseValue(filmCategory.lastUpdate);
	filmCategory.categoryId.lastUpdate = GraphQLDateTime.parseValue(filmCategory.categoryId.lastUpdate);
	filmCategory.filmId.description = GraphQLBlob.parseValue(filmCategory.filmId.description);
	filmCategory.filmId.lastUpdate = GraphQLDateTime.parseValue(filmCategory.filmId.lastUpdate);
	filmCategory.filmId.languageId.lastUpdate = GraphQLDateTime.parseValue(filmCategory.filmId.languageId.lastUpdate);
	if (filmCategory.filmId.originalLanguageId != null) {
		filmCategory.filmId.originalLanguageId.lastUpdate = GraphQLDateTime.parseValue(filmCategory.filmId.originalLanguageId.lastUpdate);
	}
	filmCategory.filmId.filmActor = filmCategory.filmId.filmActor.map(filmActor => {
		filmActor.lastUpdate = GraphQLDateTime.parseValue(filmActor.lastUpdate);
		filmActor.actorId.lastUpdate = GraphQLDateTime.parseValue(filmActor.actorId.lastUpdate);
		return filmActor;
	})
	filmCategory.filmId.inventory = filmCategory.filmId.inventory.map(inventory => {
		inventory.lastUpdate = GraphQLDateTime.parseValue(inventory.lastUpdate);
		inventory.storeId.lastUpdate = GraphQLDateTime.parseValue(inventory.storeId.lastUpdate);
		inventory.storeId.customer = inventory.storeId.customer.map(customer => {
			customer.lastUpdate = GraphQLDateTime.parseValue(customer.lastUpdate);
			customer.addressId.lastUpdate = GraphQLDateTime.parseValue(customer.addressId.lastUpdate);
			customer.addressId.cityId.lastUpdate = GraphQLDateTime.parseValue(customer.addressId.cityId.lastUpdate);
			customer.addressId.staff = customer.addressId.staff.map(staff => {
				staff.picture = GraphQLBlob.parseValue(staff.picture);
				staff.lastUpdate = GraphQLDateTime.parseValue(staff.lastUpdate);
				staff.payment = staff.payment.map(payment => {
					payment.lastUpdate = GraphQLDateTime.parseValue(payment.lastUpdate);
					if (payment.rentalId != null) {
						payment.rentalId.lastUpdate = GraphQLDateTime.parseValue(payment.rentalId.lastUpdate);
					}
					return payment;
				})
				staff.rental = staff.rental.map(rental => {
					rental.lastUpdate = GraphQLDateTime.parseValue(rental.lastUpdate);
					rental.payment = rental.payment?.map(payment => {
						payment.lastUpdate = GraphQLDateTime.parseValue(payment.lastUpdate);
						return payment;
					})
					return rental;
				})
				return staff;
			})
			customer.payment = customer.payment.map(payment => {
				payment.lastUpdate = GraphQLDateTime.parseValue(payment.lastUpdate);
				if (payment.rentalId != null) {
					payment.rentalId.lastUpdate = GraphQLDateTime.parseValue(payment.rentalId.lastUpdate);
					payment.rentalId.staffId.picture = GraphQLBlob.parseValue(payment.rentalId.staffId.picture);
					payment.rentalId.staffId.lastUpdate = GraphQLDateTime.parseValue(payment.rentalId.staffId.lastUpdate);
					payment.rentalId.staffId.addressId.lastUpdate = GraphQLDateTime.parseValue(payment.rentalId.staffId.addressId.lastUpdate);
					payment.rentalId.staffId.addressId.cityId.lastUpdate = GraphQLDateTime.parseValue(payment.rentalId.staffId.addressId.cityId.lastUpdate);
				}
				payment.staffId.picture = GraphQLBlob.parseValue(payment.staffId.picture);
				payment.staffId.lastUpdate = GraphQLDateTime.parseValue(payment.staffId.lastUpdate);
				payment.staffId.rental = payment.staffId.rental.map(rental => {
					rental.lastUpdate = GraphQLDateTime.parseValue(rental.lastUpdate);
					return rental;
				})
				payment.staffId.addressId.lastUpdate = GraphQLDateTime.parseValue(payment.staffId.addressId.lastUpdate);
				payment.staffId.addressId.cityId.lastUpdate = GraphQLDateTime.parseValue(payment.staffId.addressId.cityId.lastUpdate);
				return payment;
			})
			customer.rental = customer.rental.map(rental => {
				rental.lastUpdate = GraphQLDateTime.parseValue(rental.lastUpdate);
				rental.payment = rental.payment?.map(payment => {
					payment.lastUpdate = GraphQLDateTime.parseValue(payment.lastUpdate);
					payment.staffId.picture = GraphQLBlob.parseValue(payment.staffId.picture);
					payment.staffId.lastUpdate = GraphQLDateTime.parseValue(payment.staffId.lastUpdate);
					payment.staffId.addressId.lastUpdate = GraphQLDateTime.parseValue(payment.staffId.addressId.lastUpdate);
					payment.staffId.addressId.cityId.lastUpdate = GraphQLDateTime.parseValue(payment.staffId.addressId.cityId.lastUpdate);
					return payment;
				})
				rental.staffId.picture = GraphQLBlob.parseValue(rental.staffId.picture);
				rental.staffId.lastUpdate = GraphQLDateTime.parseValue(rental.staffId.lastUpdate);
				rental.staffId.payment = rental.staffId.payment.map(payment => {
					payment.lastUpdate = GraphQLDateTime.parseValue(payment.lastUpdate);
					return payment;
				})
				rental.staffId.addressId.lastUpdate = GraphQLDateTime.parseValue(rental.staffId.addressId.lastUpdate);
				rental.staffId.addressId.cityId.lastUpdate = GraphQLDateTime.parseValue(rental.staffId.addressId.cityId.lastUpdate);
				return rental;
			})
			return customer;
		})
		inventory.storeId.staff = inventory.storeId.staff.map(staff => {
			staff.picture = GraphQLBlob.parseValue(staff.picture);
			staff.lastUpdate = GraphQLDateTime.parseValue(staff.lastUpdate);
			staff.payment = staff.payment.map(payment => {
				payment.lastUpdate = GraphQLDateTime.parseValue(payment.lastUpdate);
				payment.customerId.lastUpdate = GraphQLDateTime.parseValue(payment.customerId.lastUpdate);
				payment.customerId.addressId.lastUpdate = GraphQLDateTime.parseValue(payment.customerId.addressId.lastUpdate);
				payment.customerId.addressId.cityId.lastUpdate = GraphQLDateTime.parseValue(payment.customerId.addressId.cityId.lastUpdate);
				payment.customerId.rental = payment.customerId.rental.map(rental => {
					rental.lastUpdate = GraphQLDateTime.parseValue(rental.lastUpdate);
					return rental;
				})
				if (payment.rentalId != null) {
					payment.rentalId.lastUpdate = GraphQLDateTime.parseValue(payment.rentalId.lastUpdate);
					payment.rentalId.customerId.lastUpdate = GraphQLDateTime.parseValue(payment.rentalId.customerId.lastUpdate);
					payment.rentalId.customerId.addressId.lastUpdate = GraphQLDateTime.parseValue(payment.rentalId.customerId.addressId.lastUpdate);
					payment.rentalId.customerId.addressId.cityId.lastUpdate = GraphQLDateTime.parseValue(payment.rentalId.customerId.addressId.cityId.lastUpdate);
				}
				return payment;
			})
			staff.rental = staff.rental.map(rental => {
				rental.lastUpdate = GraphQLDateTime.parseValue(rental.lastUpdate);
				rental.payment = rental.payment?.map(payment => {
					payment.lastUpdate = GraphQLDateTime.parseValue(payment.lastUpdate);
					payment.customerId.lastUpdate = GraphQLDateTime.parseValue(payment.customerId.lastUpdate);
					payment.customerId.addressId.lastUpdate = GraphQLDateTime.parseValue(payment.customerId.addressId.lastUpdate);
					payment.customerId.addressId.cityId.lastUpdate = GraphQLDateTime.parseValue(payment.customerId.addressId.cityId.lastUpdate);
					return payment;
				})
				rental.customerId.lastUpdate = GraphQLDateTime.parseValue(rental.customerId.lastUpdate);
				rental.customerId.addressId.lastUpdate = GraphQLDateTime.parseValue(rental.customerId.addressId.lastUpdate);
				rental.customerId.addressId.cityId.lastUpdate = GraphQLDateTime.parseValue(rental.customerId.addressId.cityId.lastUpdate);
				rental.customerId.payment = rental.customerId.payment.map(payment => {
					payment.lastUpdate = GraphQLDateTime.parseValue(payment.lastUpdate);
					return payment;
				})
				return rental;
			})
			staff.addressId.lastUpdate = GraphQLDateTime.parseValue(staff.addressId.lastUpdate);
			staff.addressId.cityId.lastUpdate = GraphQLDateTime.parseValue(staff.addressId.cityId.lastUpdate);
			staff.addressId.customer = staff.addressId.customer.map(customer => {
				customer.lastUpdate = GraphQLDateTime.parseValue(customer.lastUpdate);
				customer.payment = customer.payment.map(payment => {
					payment.lastUpdate = GraphQLDateTime.parseValue(payment.lastUpdate);
					if (payment.rentalId != null) {
						payment.rentalId.lastUpdate = GraphQLDateTime.parseValue(payment.rentalId.lastUpdate);
					}
					return payment;
				})
				customer.rental = customer.rental.map(rental => {
					rental.lastUpdate = GraphQLDateTime.parseValue(rental.lastUpdate);
					rental.payment = rental.payment?.map(payment => {
						payment.lastUpdate = GraphQLDateTime.parseValue(payment.lastUpdate);
						return payment;
					})
					return rental;
				})
				return customer;
			})
			return staff;
		})
		inventory.storeId.addressId.lastUpdate = GraphQLDateTime.parseValue(inventory.storeId.addressId.lastUpdate);
		inventory.storeId.addressId.cityId.lastUpdate = GraphQLDateTime.parseValue(inventory.storeId.addressId.cityId.lastUpdate);
		inventory.storeId.addressId.customer = inventory.storeId.addressId.customer.map(customer => {
			customer.lastUpdate = GraphQLDateTime.parseValue(customer.lastUpdate);
			customer.payment = customer.payment.map(payment => {
				payment.lastUpdate = GraphQLDateTime.parseValue(payment.lastUpdate);
				if (payment.rentalId != null) {
					payment.rentalId.lastUpdate = GraphQLDateTime.parseValue(payment.rentalId.lastUpdate);
					payment.rentalId.staffId.picture = GraphQLBlob.parseValue(payment.rentalId.staffId.picture);
					payment.rentalId.staffId.lastUpdate = GraphQLDateTime.parseValue(payment.rentalId.staffId.lastUpdate);
				}
				payment.staffId.picture = GraphQLBlob.parseValue(payment.staffId.picture);
				payment.staffId.lastUpdate = GraphQLDateTime.parseValue(payment.staffId.lastUpdate);
				payment.staffId.rental = payment.staffId.rental.map(rental => {
					rental.lastUpdate = GraphQLDateTime.parseValue(rental.lastUpdate);
					return rental;
				})
				return payment;
			})
			customer.rental = customer.rental.map(rental => {
				rental.lastUpdate = GraphQLDateTime.parseValue(rental.lastUpdate);
				rental.payment = rental.payment?.map(payment => {
					payment.lastUpdate = GraphQLDateTime.parseValue(payment.lastUpdate);
					payment.staffId.picture = GraphQLBlob.parseValue(payment.staffId.picture);
					payment.staffId.lastUpdate = GraphQLDateTime.parseValue(payment.staffId.lastUpdate);
					return payment;
				})
				rental.staffId.picture = GraphQLBlob.parseValue(rental.staffId.picture);
				rental.staffId.lastUpdate = GraphQLDateTime.parseValue(rental.staffId.lastUpdate);
				rental.staffId.payment = rental.staffId.payment.map(payment => {
					payment.lastUpdate = GraphQLDateTime.parseValue(payment.lastUpdate);
					return payment;
				})
				return rental;
			})
			return customer;
		})
		inventory.storeId.addressId.staff = inventory.storeId.addressId.staff.map(staff => {
			staff.picture = GraphQLBlob.parseValue(staff.picture);
			staff.lastUpdate = GraphQLDateTime.parseValue(staff.lastUpdate);
			staff.payment = staff.payment.map(payment => {
				payment.lastUpdate = GraphQLDateTime.parseValue(payment.lastUpdate);
				payment.customerId.lastUpdate = GraphQLDateTime.parseValue(payment.customerId.lastUpdate);
				payment.customerId.rental = payment.customerId.rental.map(rental => {
					rental.lastUpdate = GraphQLDateTime.parseValue(rental.lastUpdate);
					return rental;
				})
				if (payment.rentalId != null) {
					payment.rentalId.lastUpdate = GraphQLDateTime.parseValue(payment.rentalId.lastUpdate);
					payment.rentalId.customerId.lastUpdate = GraphQLDateTime.parseValue(payment.rentalId.customerId.lastUpdate);
				}
				return payment;
			})
			staff.rental = staff.rental.map(rental => {
				rental.lastUpdate = GraphQLDateTime.parseValue(rental.lastUpdate);
				rental.payment = rental.payment?.map(payment => {
					payment.lastUpdate = GraphQLDateTime.parseValue(payment.lastUpdate);
					payment.customerId.lastUpdate = GraphQLDateTime.parseValue(payment.customerId.lastUpdate);
					return payment;
				})
				rental.customerId.lastUpdate = GraphQLDateTime.parseValue(rental.customerId.lastUpdate);
				rental.customerId.payment = rental.customerId.payment.map(payment => {
					payment.lastUpdate = GraphQLDateTime.parseValue(payment.lastUpdate);
					return payment;
				})
				return rental;
			})
			return staff;
		})
		if (inventory.storeId.managerStaffId != null) {
			inventory.storeId.managerStaffId.picture = GraphQLBlob.parseValue(inventory.storeId.managerStaffId.picture);
			inventory.storeId.managerStaffId.lastUpdate = GraphQLDateTime.parseValue(inventory.storeId.managerStaffId.lastUpdate);
			inventory.storeId.managerStaffId.payment = inventory.storeId.managerStaffId.payment.map(payment => {
				payment.lastUpdate = GraphQLDateTime.parseValue(payment.lastUpdate);
				payment.customerId.lastUpdate = GraphQLDateTime.parseValue(payment.customerId.lastUpdate);
				payment.customerId.addressId.lastUpdate = GraphQLDateTime.parseValue(payment.customerId.addressId.lastUpdate);
				payment.customerId.addressId.cityId.lastUpdate = GraphQLDateTime.parseValue(payment.customerId.addressId.cityId.lastUpdate);
				payment.customerId.rental = payment.customerId.rental.map(rental => {
					rental.lastUpdate = GraphQLDateTime.parseValue(rental.lastUpdate);
					return rental;
				})
				if (payment.rentalId != null) {
					payment.rentalId.lastUpdate = GraphQLDateTime.parseValue(payment.rentalId.lastUpdate);
					payment.rentalId.customerId.lastUpdate = GraphQLDateTime.parseValue(payment.rentalId.customerId.lastUpdate);
					payment.rentalId.customerId.addressId.lastUpdate = GraphQLDateTime.parseValue(payment.rentalId.customerId.addressId.lastUpdate);
					payment.rentalId.customerId.addressId.cityId.lastUpdate = GraphQLDateTime.parseValue(payment.rentalId.customerId.addressId.cityId.lastUpdate);
				}
				return payment;
			})
			inventory.storeId.managerStaffId.rental = inventory.storeId.managerStaffId.rental.map(rental => {
				rental.lastUpdate = GraphQLDateTime.parseValue(rental.lastUpdate);
				rental.payment = rental.payment?.map(payment => {
					payment.lastUpdate = GraphQLDateTime.parseValue(payment.lastUpdate);
					payment.customerId.lastUpdate = GraphQLDateTime.parseValue(payment.customerId.lastUpdate);
					payment.customerId.addressId.lastUpdate = GraphQLDateTime.parseValue(payment.customerId.addressId.lastUpdate);
					payment.customerId.addressId.cityId.lastUpdate = GraphQLDateTime.parseValue(payment.customerId.addressId.cityId.lastUpdate);
					return payment;
				})
				rental.customerId.lastUpdate = GraphQLDateTime.parseValue(rental.customerId.lastUpdate);
				rental.customerId.addressId.lastUpdate = GraphQLDateTime.parseValue(rental.customerId.addressId.lastUpdate);
				rental.customerId.addressId.cityId.lastUpdate = GraphQLDateTime.parseValue(rental.customerId.addressId.cityId.lastUpdate);
				rental.customerId.payment = rental.customerId.payment.map(payment => {
					payment.lastUpdate = GraphQLDateTime.parseValue(payment.lastUpdate);
					return payment;
				})
				return rental;
			})
			inventory.storeId.managerStaffId.addressId.lastUpdate = GraphQLDateTime.parseValue(inventory.storeId.managerStaffId.addressId.lastUpdate);
			inventory.storeId.managerStaffId.addressId.cityId.lastUpdate = GraphQLDateTime.parseValue(inventory.storeId.managerStaffId.addressId.cityId.lastUpdate);
			inventory.storeId.managerStaffId.addressId.customer = inventory.storeId.managerStaffId.addressId.customer.map(customer => {
				customer.lastUpdate = GraphQLDateTime.parseValue(customer.lastUpdate);
				customer.payment = customer.payment.map(payment => {
					payment.lastUpdate = GraphQLDateTime.parseValue(payment.lastUpdate);
					if (payment.rentalId != null) {
						payment.rentalId.lastUpdate = GraphQLDateTime.parseValue(payment.rentalId.lastUpdate);
					}
					return payment;
				})
				customer.rental = customer.rental.map(rental => {
					rental.lastUpdate = GraphQLDateTime.parseValue(rental.lastUpdate);
					rental.payment = rental.payment?.map(payment => {
						payment.lastUpdate = GraphQLDateTime.parseValue(payment.lastUpdate);
						return payment;
					})
					return rental;
				})
				return customer;
			})
		}
		inventory.rental = inventory.rental.map(rental => {
			rental.lastUpdate = GraphQLDateTime.parseValue(rental.lastUpdate);
			rental.payment = rental.payment?.map(payment => {
				payment.lastUpdate = GraphQLDateTime.parseValue(payment.lastUpdate);
				payment.customerId.lastUpdate = GraphQLDateTime.parseValue(payment.customerId.lastUpdate);
				payment.customerId.addressId.lastUpdate = GraphQLDateTime.parseValue(payment.customerId.addressId.lastUpdate);
				payment.customerId.addressId.cityId.lastUpdate = GraphQLDateTime.parseValue(payment.customerId.addressId.cityId.lastUpdate);
				payment.customerId.addressId.staff = payment.customerId.addressId.staff.map(staff => {
					staff.picture = GraphQLBlob.parseValue(staff.picture);
					staff.lastUpdate = GraphQLDateTime.parseValue(staff.lastUpdate);
					staff.storeId.lastUpdate = GraphQLDateTime.parseValue(staff.storeId.lastUpdate);
					if (staff.managerStore != null) {
						staff.managerStore.lastUpdate = GraphQLDateTime.parseValue(staff.managerStore.lastUpdate);
					}
					return staff;
				})
				payment.customerId.addressId.store = payment.customerId.addressId.store.map(store => {
					store.lastUpdate = GraphQLDateTime.parseValue(store.lastUpdate);
					store.staff = store.staff.map(staff => {
						staff.picture = GraphQLBlob.parseValue(staff.picture);
						staff.lastUpdate = GraphQLDateTime.parseValue(staff.lastUpdate);
						return staff;
					})
					if (store.managerStaffId != null) {
						store.managerStaffId.picture = GraphQLBlob.parseValue(store.managerStaffId.picture);
						store.managerStaffId.lastUpdate = GraphQLDateTime.parseValue(store.managerStaffId.lastUpdate);
					}
					return store;
				})
				payment.customerId.storeId.lastUpdate = GraphQLDateTime.parseValue(payment.customerId.storeId.lastUpdate);
				payment.customerId.storeId.staff = payment.customerId.storeId.staff.map(staff => {
					staff.picture = GraphQLBlob.parseValue(staff.picture);
					staff.lastUpdate = GraphQLDateTime.parseValue(staff.lastUpdate);
					staff.addressId.lastUpdate = GraphQLDateTime.parseValue(staff.addressId.lastUpdate);
					staff.addressId.cityId.lastUpdate = GraphQLDateTime.parseValue(staff.addressId.cityId.lastUpdate);
					return staff;
				})
				payment.customerId.storeId.addressId.lastUpdate = GraphQLDateTime.parseValue(payment.customerId.storeId.addressId.lastUpdate);
				payment.customerId.storeId.addressId.cityId.lastUpdate = GraphQLDateTime.parseValue(payment.customerId.storeId.addressId.cityId.lastUpdate);
				payment.customerId.storeId.addressId.staff = payment.customerId.storeId.addressId.staff.map(staff => {
					staff.picture = GraphQLBlob.parseValue(staff.picture);
					staff.lastUpdate = GraphQLDateTime.parseValue(staff.lastUpdate);
					return staff;
				})
				if (payment.customerId.storeId.managerStaffId != null) {
					payment.customerId.storeId.managerStaffId.picture = GraphQLBlob.parseValue(payment.customerId.storeId.managerStaffId.picture);
					payment.customerId.storeId.managerStaffId.lastUpdate = GraphQLDateTime.parseValue(payment.customerId.storeId.managerStaffId.lastUpdate);
					payment.customerId.storeId.managerStaffId.addressId.lastUpdate = GraphQLDateTime.parseValue(payment.customerId.storeId.managerStaffId.addressId.lastUpdate);
					payment.customerId.storeId.managerStaffId.addressId.cityId.lastUpdate = GraphQLDateTime.parseValue(payment.customerId.storeId.managerStaffId.addressId.cityId.lastUpdate);
				}
				payment.staffId.picture = GraphQLBlob.parseValue(payment.staffId.picture);
				payment.staffId.lastUpdate = GraphQLDateTime.parseValue(payment.staffId.lastUpdate);
				payment.staffId.addressId.lastUpdate = GraphQLDateTime.parseValue(payment.staffId.addressId.lastUpdate);
				payment.staffId.addressId.cityId.lastUpdate = GraphQLDateTime.parseValue(payment.staffId.addressId.cityId.lastUpdate);
				payment.staffId.addressId.customer = payment.staffId.addressId.customer.map(customer => {
					customer.lastUpdate = GraphQLDateTime.parseValue(customer.lastUpdate);
					customer.storeId.lastUpdate = GraphQLDateTime.parseValue(customer.storeId.lastUpdate);
					return customer;
				})
				payment.staffId.addressId.store = payment.staffId.addressId.store.map(store => {
					store.lastUpdate = GraphQLDateTime.parseValue(store.lastUpdate);
					store.customer = store.customer.map(customer => {
						customer.lastUpdate = GraphQLDateTime.parseValue(customer.lastUpdate);
						return customer;
					})
					return store;
				})
				payment.staffId.storeId.lastUpdate = GraphQLDateTime.parseValue(payment.staffId.storeId.lastUpdate);
				payment.staffId.storeId.customer = payment.staffId.storeId.customer.map(customer => {
					customer.lastUpdate = GraphQLDateTime.parseValue(customer.lastUpdate);
					customer.addressId.lastUpdate = GraphQLDateTime.parseValue(customer.addressId.lastUpdate);
					customer.addressId.cityId.lastUpdate = GraphQLDateTime.parseValue(customer.addressId.cityId.lastUpdate);
					return customer;
				})
				payment.staffId.storeId.addressId.lastUpdate = GraphQLDateTime.parseValue(payment.staffId.storeId.addressId.lastUpdate);
				payment.staffId.storeId.addressId.cityId.lastUpdate = GraphQLDateTime.parseValue(payment.staffId.storeId.addressId.cityId.lastUpdate);
				payment.staffId.storeId.addressId.customer = payment.staffId.storeId.addressId.customer.map(customer => {
					customer.lastUpdate = GraphQLDateTime.parseValue(customer.lastUpdate);
					return customer;
				})
				if (payment.staffId.managerStore != null) {
					payment.staffId.managerStore.lastUpdate = GraphQLDateTime.parseValue(payment.staffId.managerStore.lastUpdate);
					payment.staffId.managerStore.customer = payment.staffId.managerStore.customer.map(customer => {
						customer.lastUpdate = GraphQLDateTime.parseValue(customer.lastUpdate);
						customer.addressId.lastUpdate = GraphQLDateTime.parseValue(customer.addressId.lastUpdate);
						customer.addressId.cityId.lastUpdate = GraphQLDateTime.parseValue(customer.addressId.cityId.lastUpdate);
						return customer;
					})
					payment.staffId.managerStore.addressId.lastUpdate = GraphQLDateTime.parseValue(payment.staffId.managerStore.addressId.lastUpdate);
					payment.staffId.managerStore.addressId.cityId.lastUpdate = GraphQLDateTime.parseValue(payment.staffId.managerStore.addressId.cityId.lastUpdate);
					payment.staffId.managerStore.addressId.customer = payment.staffId.managerStore.addressId.customer.map(customer => {
						customer.lastUpdate = GraphQLDateTime.parseValue(customer.lastUpdate);
						return customer;
					})
				}
				return payment;
			})
			rental.customerId.lastUpdate = GraphQLDateTime.parseValue(rental.customerId.lastUpdate);
			rental.customerId.addressId.lastUpdate = GraphQLDateTime.parseValue(rental.customerId.addressId.lastUpdate);
			rental.customerId.addressId.cityId.lastUpdate = GraphQLDateTime.parseValue(rental.customerId.addressId.cityId.lastUpdate);
			rental.customerId.addressId.staff = rental.customerId.addressId.staff.map(staff => {
				staff.picture = GraphQLBlob.parseValue(staff.picture);
				staff.lastUpdate = GraphQLDateTime.parseValue(staff.lastUpdate);
				staff.payment = staff.payment.map(payment => {
					payment.lastUpdate = GraphQLDateTime.parseValue(payment.lastUpdate);
					return payment;
				})
				staff.storeId.lastUpdate = GraphQLDateTime.parseValue(staff.storeId.lastUpdate);
				if (staff.managerStore != null) {
					staff.managerStore.lastUpdate = GraphQLDateTime.parseValue(staff.managerStore.lastUpdate);
				}
				return staff;
			})
			rental.customerId.addressId.store = rental.customerId.addressId.store.map(store => {
				store.lastUpdate = GraphQLDateTime.parseValue(store.lastUpdate);
				store.staff = store.staff.map(staff => {
					staff.picture = GraphQLBlob.parseValue(staff.picture);
					staff.lastUpdate = GraphQLDateTime.parseValue(staff.lastUpdate);
					staff.payment = staff.payment.map(payment => {
						payment.lastUpdate = GraphQLDateTime.parseValue(payment.lastUpdate);
						return payment;
					})
					return staff;
				})
				if (store.managerStaffId != null) {
					store.managerStaffId.picture = GraphQLBlob.parseValue(store.managerStaffId.picture);
					store.managerStaffId.lastUpdate = GraphQLDateTime.parseValue(store.managerStaffId.lastUpdate);
					store.managerStaffId.payment = store.managerStaffId.payment.map(payment => {
						payment.lastUpdate = GraphQLDateTime.parseValue(payment.lastUpdate);
						return payment;
					})
				}
				return store;
			})
			rental.customerId.storeId.lastUpdate = GraphQLDateTime.parseValue(rental.customerId.storeId.lastUpdate);
			rental.customerId.storeId.staff = rental.customerId.storeId.staff.map(staff => {
				staff.picture = GraphQLBlob.parseValue(staff.picture);
				staff.lastUpdate = GraphQLDateTime.parseValue(staff.lastUpdate);
				staff.payment = staff.payment.map(payment => {
					payment.lastUpdate = GraphQLDateTime.parseValue(payment.lastUpdate);
					return payment;
				})
				staff.addressId.lastUpdate = GraphQLDateTime.parseValue(staff.addressId.lastUpdate);
				staff.addressId.cityId.lastUpdate = GraphQLDateTime.parseValue(staff.addressId.cityId.lastUpdate);
				return staff;
			})
			rental.customerId.storeId.addressId.lastUpdate = GraphQLDateTime.parseValue(rental.customerId.storeId.addressId.lastUpdate);
			rental.customerId.storeId.addressId.cityId.lastUpdate = GraphQLDateTime.parseValue(rental.customerId.storeId.addressId.cityId.lastUpdate);
			rental.customerId.storeId.addressId.staff = rental.customerId.storeId.addressId.staff.map(staff => {
				staff.picture = GraphQLBlob.parseValue(staff.picture);
				staff.lastUpdate = GraphQLDateTime.parseValue(staff.lastUpdate);
				staff.payment = staff.payment.map(payment => {
					payment.lastUpdate = GraphQLDateTime.parseValue(payment.lastUpdate);
					return payment;
				})
				return staff;
			})
			if (rental.customerId.storeId.managerStaffId != null) {
				rental.customerId.storeId.managerStaffId.picture = GraphQLBlob.parseValue(rental.customerId.storeId.managerStaffId.picture);
				rental.customerId.storeId.managerStaffId.lastUpdate = GraphQLDateTime.parseValue(rental.customerId.storeId.managerStaffId.lastUpdate);
				rental.customerId.storeId.managerStaffId.payment = rental.customerId.storeId.managerStaffId.payment.map(payment => {
					payment.lastUpdate = GraphQLDateTime.parseValue(payment.lastUpdate);
					return payment;
				})
				rental.customerId.storeId.managerStaffId.addressId.lastUpdate = GraphQLDateTime.parseValue(rental.customerId.storeId.managerStaffId.addressId.lastUpdate);
				rental.customerId.storeId.managerStaffId.addressId.cityId.lastUpdate = GraphQLDateTime.parseValue(rental.customerId.storeId.managerStaffId.addressId.cityId.lastUpdate);
			}
			rental.customerId.payment = rental.customerId.payment.map(payment => {
				payment.lastUpdate = GraphQLDateTime.parseValue(payment.lastUpdate);
				payment.staffId.picture = GraphQLBlob.parseValue(payment.staffId.picture);
				payment.staffId.lastUpdate = GraphQLDateTime.parseValue(payment.staffId.lastUpdate);
				payment.staffId.addressId.lastUpdate = GraphQLDateTime.parseValue(payment.staffId.addressId.lastUpdate);
				payment.staffId.addressId.cityId.lastUpdate = GraphQLDateTime.parseValue(payment.staffId.addressId.cityId.lastUpdate);
				payment.staffId.addressId.store = payment.staffId.addressId.store.map(store => {
					store.lastUpdate = GraphQLDateTime.parseValue(store.lastUpdate);
					return store;
				})
				payment.staffId.storeId.lastUpdate = GraphQLDateTime.parseValue(payment.staffId.storeId.lastUpdate);
				payment.staffId.storeId.addressId.lastUpdate = GraphQLDateTime.parseValue(payment.staffId.storeId.addressId.lastUpdate);
				payment.staffId.storeId.addressId.cityId.lastUpdate = GraphQLDateTime.parseValue(payment.staffId.storeId.addressId.cityId.lastUpdate);
				if (payment.staffId.managerStore != null) {
					payment.staffId.managerStore.lastUpdate = GraphQLDateTime.parseValue(payment.staffId.managerStore.lastUpdate);
					payment.staffId.managerStore.addressId.lastUpdate = GraphQLDateTime.parseValue(payment.staffId.managerStore.addressId.lastUpdate);
					payment.staffId.managerStore.addressId.cityId.lastUpdate = GraphQLDateTime.parseValue(payment.staffId.managerStore.addressId.cityId.lastUpdate);
				}
				return payment;
			})
			rental.staffId.picture = GraphQLBlob.parseValue(rental.staffId.picture);
			rental.staffId.lastUpdate = GraphQLDateTime.parseValue(rental.staffId.lastUpdate);
			rental.staffId.payment = rental.staffId.payment.map(payment => {
				payment.lastUpdate = GraphQLDateTime.parseValue(payment.lastUpdate);
				payment.customerId.lastUpdate = GraphQLDateTime.parseValue(payment.customerId.lastUpdate);
				payment.customerId.addressId.lastUpdate = GraphQLDateTime.parseValue(payment.customerId.addressId.lastUpdate);
				payment.customerId.addressId.cityId.lastUpdate = GraphQLDateTime.parseValue(payment.customerId.addressId.cityId.lastUpdate);
				payment.customerId.addressId.store = payment.customerId.addressId.store.map(store => {
					store.lastUpdate = GraphQLDateTime.parseValue(store.lastUpdate);
					return store;
				})
				payment.customerId.storeId.lastUpdate = GraphQLDateTime.parseValue(payment.customerId.storeId.lastUpdate);
				payment.customerId.storeId.addressId.lastUpdate = GraphQLDateTime.parseValue(payment.customerId.storeId.addressId.lastUpdate);
				payment.customerId.storeId.addressId.cityId.lastUpdate = GraphQLDateTime.parseValue(payment.customerId.storeId.addressId.cityId.lastUpdate);
				return payment;
			})
			rental.staffId.addressId.lastUpdate = GraphQLDateTime.parseValue(rental.staffId.addressId.lastUpdate);
			rental.staffId.addressId.cityId.lastUpdate = GraphQLDateTime.parseValue(rental.staffId.addressId.cityId.lastUpdate);
			rental.staffId.addressId.customer = rental.staffId.addressId.customer.map(customer => {
				customer.lastUpdate = GraphQLDateTime.parseValue(customer.lastUpdate);
				customer.storeId.lastUpdate = GraphQLDateTime.parseValue(customer.storeId.lastUpdate);
				customer.payment = customer.payment.map(payment => {
					payment.lastUpdate = GraphQLDateTime.parseValue(payment.lastUpdate);
					return payment;
				})
				return customer;
			})
			rental.staffId.addressId.store = rental.staffId.addressId.store.map(store => {
				store.lastUpdate = GraphQLDateTime.parseValue(store.lastUpdate);
				store.customer = store.customer.map(customer => {
					customer.lastUpdate = GraphQLDateTime.parseValue(customer.lastUpdate);
					customer.payment = customer.payment.map(payment => {
						payment.lastUpdate = GraphQLDateTime.parseValue(payment.lastUpdate);
						return payment;
					})
					return customer;
				})
				return store;
			})
			rental.staffId.storeId.lastUpdate = GraphQLDateTime.parseValue(rental.staffId.storeId.lastUpdate);
			rental.staffId.storeId.customer = rental.staffId.storeId.customer.map(customer => {
				customer.lastUpdate = GraphQLDateTime.parseValue(customer.lastUpdate);
				customer.addressId.lastUpdate = GraphQLDateTime.parseValue(customer.addressId.lastUpdate);
				customer.addressId.cityId.lastUpdate = GraphQLDateTime.parseValue(customer.addressId.cityId.lastUpdate);
				customer.payment = customer.payment.map(payment => {
					payment.lastUpdate = GraphQLDateTime.parseValue(payment.lastUpdate);
					return payment;
				})
				return customer;
			})
			rental.staffId.storeId.addressId.lastUpdate = GraphQLDateTime.parseValue(rental.staffId.storeId.addressId.lastUpdate);
			rental.staffId.storeId.addressId.cityId.lastUpdate = GraphQLDateTime.parseValue(rental.staffId.storeId.addressId.cityId.lastUpdate);
			rental.staffId.storeId.addressId.customer = rental.staffId.storeId.addressId.customer.map(customer => {
				customer.lastUpdate = GraphQLDateTime.parseValue(customer.lastUpdate);
				customer.payment = customer.payment.map(payment => {
					payment.lastUpdate = GraphQLDateTime.parseValue(payment.lastUpdate);
					return payment;
				})
				return customer;
			})
			if (rental.staffId.managerStore != null) {
				rental.staffId.managerStore.lastUpdate = GraphQLDateTime.parseValue(rental.staffId.managerStore.lastUpdate);
				rental.staffId.managerStore.customer = rental.staffId.managerStore.customer.map(customer => {
					customer.lastUpdate = GraphQLDateTime.parseValue(customer.lastUpdate);
					customer.addressId.lastUpdate = GraphQLDateTime.parseValue(customer.addressId.lastUpdate);
					customer.addressId.cityId.lastUpdate = GraphQLDateTime.parseValue(customer.addressId.cityId.lastUpdate);
					customer.payment = customer.payment.map(payment => {
						payment.lastUpdate = GraphQLDateTime.parseValue(payment.lastUpdate);
						return payment;
					})
					return customer;
				})
				rental.staffId.managerStore.addressId.lastUpdate = GraphQLDateTime.parseValue(rental.staffId.managerStore.addressId.lastUpdate);
				rental.staffId.managerStore.addressId.cityId.lastUpdate = GraphQLDateTime.parseValue(rental.staffId.managerStore.addressId.cityId.lastUpdate);
				rental.staffId.managerStore.addressId.customer = rental.staffId.managerStore.addressId.customer.map(customer => {
					customer.lastUpdate = GraphQLDateTime.parseValue(customer.lastUpdate);
					customer.payment = customer.payment.map(payment => {
						payment.lastUpdate = GraphQLDateTime.parseValue(payment.lastUpdate);
						return payment;
					})
					return customer;
				})
			}
			return rental;
		})
		return inventory;
	})

	return filmCategory;
}

export function decodeFilmList(args: FilmList): FilmList {
	const filmList: any = cloneDeep(args);

	filmList.description = GraphQLBlob.parseValue(filmList.description);

	return filmList;
}

export function decodeFilmText(args: FilmText): FilmText {
	const filmText: any = cloneDeep(args);

	filmText.description = GraphQLBlob.parseValue(filmText.description);

	return filmText;
}

export function decodeInventory(args: Inventory): Inventory {
	const inventory: any = cloneDeep(args);

	inventory.lastUpdate = GraphQLDateTime.parseValue(inventory.lastUpdate);
	inventory.filmId.description = GraphQLBlob.parseValue(inventory.filmId.description);
	inventory.filmId.lastUpdate = GraphQLDateTime.parseValue(inventory.filmId.lastUpdate);
	inventory.filmId.languageId.lastUpdate = GraphQLDateTime.parseValue(inventory.filmId.languageId.lastUpdate);
	if (inventory.filmId.originalLanguageId != null) {
		inventory.filmId.originalLanguageId.lastUpdate = GraphQLDateTime.parseValue(inventory.filmId.originalLanguageId.lastUpdate);
	}
	inventory.filmId.filmActor = inventory.filmId.filmActor.map(filmActor => {
		filmActor.lastUpdate = GraphQLDateTime.parseValue(filmActor.lastUpdate);
		filmActor.actorId.lastUpdate = GraphQLDateTime.parseValue(filmActor.actorId.lastUpdate);
		return filmActor;
	})
	inventory.filmId.filmCategory = inventory.filmId.filmCategory.map(filmCategory => {
		filmCategory.lastUpdate = GraphQLDateTime.parseValue(filmCategory.lastUpdate);
		filmCategory.categoryId.lastUpdate = GraphQLDateTime.parseValue(filmCategory.categoryId.lastUpdate);
		return filmCategory;
	})
	inventory.storeId.lastUpdate = GraphQLDateTime.parseValue(inventory.storeId.lastUpdate);
	inventory.storeId.customer = inventory.storeId.customer.map(customer => {
		customer.lastUpdate = GraphQLDateTime.parseValue(customer.lastUpdate);
		customer.addressId.lastUpdate = GraphQLDateTime.parseValue(customer.addressId.lastUpdate);
		customer.addressId.cityId.lastUpdate = GraphQLDateTime.parseValue(customer.addressId.cityId.lastUpdate);
		customer.addressId.staff = customer.addressId.staff.map(staff => {
			staff.picture = GraphQLBlob.parseValue(staff.picture);
			staff.lastUpdate = GraphQLDateTime.parseValue(staff.lastUpdate);
			staff.payment = staff.payment.map(payment => {
				payment.lastUpdate = GraphQLDateTime.parseValue(payment.lastUpdate);
				if (payment.rentalId != null) {
					payment.rentalId.lastUpdate = GraphQLDateTime.parseValue(payment.rentalId.lastUpdate);
				}
				return payment;
			})
			staff.rental = staff.rental.map(rental => {
				rental.lastUpdate = GraphQLDateTime.parseValue(rental.lastUpdate);
				rental.payment = rental.payment?.map(payment => {
					payment.lastUpdate = GraphQLDateTime.parseValue(payment.lastUpdate);
					return payment;
				})
				return rental;
			})
			return staff;
		})
		customer.payment = customer.payment.map(payment => {
			payment.lastUpdate = GraphQLDateTime.parseValue(payment.lastUpdate);
			if (payment.rentalId != null) {
				payment.rentalId.lastUpdate = GraphQLDateTime.parseValue(payment.rentalId.lastUpdate);
				payment.rentalId.staffId.picture = GraphQLBlob.parseValue(payment.rentalId.staffId.picture);
				payment.rentalId.staffId.lastUpdate = GraphQLDateTime.parseValue(payment.rentalId.staffId.lastUpdate);
				payment.rentalId.staffId.addressId.lastUpdate = GraphQLDateTime.parseValue(payment.rentalId.staffId.addressId.lastUpdate);
				payment.rentalId.staffId.addressId.cityId.lastUpdate = GraphQLDateTime.parseValue(payment.rentalId.staffId.addressId.cityId.lastUpdate);
			}
			payment.staffId.picture = GraphQLBlob.parseValue(payment.staffId.picture);
			payment.staffId.lastUpdate = GraphQLDateTime.parseValue(payment.staffId.lastUpdate);
			payment.staffId.rental = payment.staffId.rental.map(rental => {
				rental.lastUpdate = GraphQLDateTime.parseValue(rental.lastUpdate);
				return rental;
			})
			payment.staffId.addressId.lastUpdate = GraphQLDateTime.parseValue(payment.staffId.addressId.lastUpdate);
			payment.staffId.addressId.cityId.lastUpdate = GraphQLDateTime.parseValue(payment.staffId.addressId.cityId.lastUpdate);
			return payment;
		})
		customer.rental = customer.rental.map(rental => {
			rental.lastUpdate = GraphQLDateTime.parseValue(rental.lastUpdate);
			rental.payment = rental.payment?.map(payment => {
				payment.lastUpdate = GraphQLDateTime.parseValue(payment.lastUpdate);
				payment.staffId.picture = GraphQLBlob.parseValue(payment.staffId.picture);
				payment.staffId.lastUpdate = GraphQLDateTime.parseValue(payment.staffId.lastUpdate);
				payment.staffId.addressId.lastUpdate = GraphQLDateTime.parseValue(payment.staffId.addressId.lastUpdate);
				payment.staffId.addressId.cityId.lastUpdate = GraphQLDateTime.parseValue(payment.staffId.addressId.cityId.lastUpdate);
				return payment;
			})
			rental.staffId.picture = GraphQLBlob.parseValue(rental.staffId.picture);
			rental.staffId.lastUpdate = GraphQLDateTime.parseValue(rental.staffId.lastUpdate);
			rental.staffId.payment = rental.staffId.payment.map(payment => {
				payment.lastUpdate = GraphQLDateTime.parseValue(payment.lastUpdate);
				return payment;
			})
			rental.staffId.addressId.lastUpdate = GraphQLDateTime.parseValue(rental.staffId.addressId.lastUpdate);
			rental.staffId.addressId.cityId.lastUpdate = GraphQLDateTime.parseValue(rental.staffId.addressId.cityId.lastUpdate);
			return rental;
		})
		return customer;
	})
	inventory.storeId.staff = inventory.storeId.staff.map(staff => {
		staff.picture = GraphQLBlob.parseValue(staff.picture);
		staff.lastUpdate = GraphQLDateTime.parseValue(staff.lastUpdate);
		staff.payment = staff.payment.map(payment => {
			payment.lastUpdate = GraphQLDateTime.parseValue(payment.lastUpdate);
			payment.customerId.lastUpdate = GraphQLDateTime.parseValue(payment.customerId.lastUpdate);
			payment.customerId.addressId.lastUpdate = GraphQLDateTime.parseValue(payment.customerId.addressId.lastUpdate);
			payment.customerId.addressId.cityId.lastUpdate = GraphQLDateTime.parseValue(payment.customerId.addressId.cityId.lastUpdate);
			payment.customerId.rental = payment.customerId.rental.map(rental => {
				rental.lastUpdate = GraphQLDateTime.parseValue(rental.lastUpdate);
				return rental;
			})
			if (payment.rentalId != null) {
				payment.rentalId.lastUpdate = GraphQLDateTime.parseValue(payment.rentalId.lastUpdate);
				payment.rentalId.customerId.lastUpdate = GraphQLDateTime.parseValue(payment.rentalId.customerId.lastUpdate);
				payment.rentalId.customerId.addressId.lastUpdate = GraphQLDateTime.parseValue(payment.rentalId.customerId.addressId.lastUpdate);
				payment.rentalId.customerId.addressId.cityId.lastUpdate = GraphQLDateTime.parseValue(payment.rentalId.customerId.addressId.cityId.lastUpdate);
			}
			return payment;
		})
		staff.rental = staff.rental.map(rental => {
			rental.lastUpdate = GraphQLDateTime.parseValue(rental.lastUpdate);
			rental.payment = rental.payment?.map(payment => {
				payment.lastUpdate = GraphQLDateTime.parseValue(payment.lastUpdate);
				payment.customerId.lastUpdate = GraphQLDateTime.parseValue(payment.customerId.lastUpdate);
				payment.customerId.addressId.lastUpdate = GraphQLDateTime.parseValue(payment.customerId.addressId.lastUpdate);
				payment.customerId.addressId.cityId.lastUpdate = GraphQLDateTime.parseValue(payment.customerId.addressId.cityId.lastUpdate);
				return payment;
			})
			rental.customerId.lastUpdate = GraphQLDateTime.parseValue(rental.customerId.lastUpdate);
			rental.customerId.addressId.lastUpdate = GraphQLDateTime.parseValue(rental.customerId.addressId.lastUpdate);
			rental.customerId.addressId.cityId.lastUpdate = GraphQLDateTime.parseValue(rental.customerId.addressId.cityId.lastUpdate);
			rental.customerId.payment = rental.customerId.payment.map(payment => {
				payment.lastUpdate = GraphQLDateTime.parseValue(payment.lastUpdate);
				return payment;
			})
			return rental;
		})
		staff.addressId.lastUpdate = GraphQLDateTime.parseValue(staff.addressId.lastUpdate);
		staff.addressId.cityId.lastUpdate = GraphQLDateTime.parseValue(staff.addressId.cityId.lastUpdate);
		staff.addressId.customer = staff.addressId.customer.map(customer => {
			customer.lastUpdate = GraphQLDateTime.parseValue(customer.lastUpdate);
			customer.payment = customer.payment.map(payment => {
				payment.lastUpdate = GraphQLDateTime.parseValue(payment.lastUpdate);
				if (payment.rentalId != null) {
					payment.rentalId.lastUpdate = GraphQLDateTime.parseValue(payment.rentalId.lastUpdate);
				}
				return payment;
			})
			customer.rental = customer.rental.map(rental => {
				rental.lastUpdate = GraphQLDateTime.parseValue(rental.lastUpdate);
				rental.payment = rental.payment?.map(payment => {
					payment.lastUpdate = GraphQLDateTime.parseValue(payment.lastUpdate);
					return payment;
				})
				return rental;
			})
			return customer;
		})
		return staff;
	})
	inventory.storeId.addressId.lastUpdate = GraphQLDateTime.parseValue(inventory.storeId.addressId.lastUpdate);
	inventory.storeId.addressId.cityId.lastUpdate = GraphQLDateTime.parseValue(inventory.storeId.addressId.cityId.lastUpdate);
	inventory.storeId.addressId.customer = inventory.storeId.addressId.customer.map(customer => {
		customer.lastUpdate = GraphQLDateTime.parseValue(customer.lastUpdate);
		customer.payment = customer.payment.map(payment => {
			payment.lastUpdate = GraphQLDateTime.parseValue(payment.lastUpdate);
			if (payment.rentalId != null) {
				payment.rentalId.lastUpdate = GraphQLDateTime.parseValue(payment.rentalId.lastUpdate);
				payment.rentalId.staffId.picture = GraphQLBlob.parseValue(payment.rentalId.staffId.picture);
				payment.rentalId.staffId.lastUpdate = GraphQLDateTime.parseValue(payment.rentalId.staffId.lastUpdate);
			}
			payment.staffId.picture = GraphQLBlob.parseValue(payment.staffId.picture);
			payment.staffId.lastUpdate = GraphQLDateTime.parseValue(payment.staffId.lastUpdate);
			payment.staffId.rental = payment.staffId.rental.map(rental => {
				rental.lastUpdate = GraphQLDateTime.parseValue(rental.lastUpdate);
				return rental;
			})
			return payment;
		})
		customer.rental = customer.rental.map(rental => {
			rental.lastUpdate = GraphQLDateTime.parseValue(rental.lastUpdate);
			rental.payment = rental.payment?.map(payment => {
				payment.lastUpdate = GraphQLDateTime.parseValue(payment.lastUpdate);
				payment.staffId.picture = GraphQLBlob.parseValue(payment.staffId.picture);
				payment.staffId.lastUpdate = GraphQLDateTime.parseValue(payment.staffId.lastUpdate);
				return payment;
			})
			rental.staffId.picture = GraphQLBlob.parseValue(rental.staffId.picture);
			rental.staffId.lastUpdate = GraphQLDateTime.parseValue(rental.staffId.lastUpdate);
			rental.staffId.payment = rental.staffId.payment.map(payment => {
				payment.lastUpdate = GraphQLDateTime.parseValue(payment.lastUpdate);
				return payment;
			})
			return rental;
		})
		return customer;
	})
	inventory.storeId.addressId.staff = inventory.storeId.addressId.staff.map(staff => {
		staff.picture = GraphQLBlob.parseValue(staff.picture);
		staff.lastUpdate = GraphQLDateTime.parseValue(staff.lastUpdate);
		staff.payment = staff.payment.map(payment => {
			payment.lastUpdate = GraphQLDateTime.parseValue(payment.lastUpdate);
			payment.customerId.lastUpdate = GraphQLDateTime.parseValue(payment.customerId.lastUpdate);
			payment.customerId.rental = payment.customerId.rental.map(rental => {
				rental.lastUpdate = GraphQLDateTime.parseValue(rental.lastUpdate);
				return rental;
			})
			if (payment.rentalId != null) {
				payment.rentalId.lastUpdate = GraphQLDateTime.parseValue(payment.rentalId.lastUpdate);
				payment.rentalId.customerId.lastUpdate = GraphQLDateTime.parseValue(payment.rentalId.customerId.lastUpdate);
			}
			return payment;
		})
		staff.rental = staff.rental.map(rental => {
			rental.lastUpdate = GraphQLDateTime.parseValue(rental.lastUpdate);
			rental.payment = rental.payment?.map(payment => {
				payment.lastUpdate = GraphQLDateTime.parseValue(payment.lastUpdate);
				payment.customerId.lastUpdate = GraphQLDateTime.parseValue(payment.customerId.lastUpdate);
				return payment;
			})
			rental.customerId.lastUpdate = GraphQLDateTime.parseValue(rental.customerId.lastUpdate);
			rental.customerId.payment = rental.customerId.payment.map(payment => {
				payment.lastUpdate = GraphQLDateTime.parseValue(payment.lastUpdate);
				return payment;
			})
			return rental;
		})
		return staff;
	})
	if (inventory.storeId.managerStaffId != null) {
		inventory.storeId.managerStaffId.picture = GraphQLBlob.parseValue(inventory.storeId.managerStaffId.picture);
		inventory.storeId.managerStaffId.lastUpdate = GraphQLDateTime.parseValue(inventory.storeId.managerStaffId.lastUpdate);
		inventory.storeId.managerStaffId.payment = inventory.storeId.managerStaffId.payment.map(payment => {
			payment.lastUpdate = GraphQLDateTime.parseValue(payment.lastUpdate);
			payment.customerId.lastUpdate = GraphQLDateTime.parseValue(payment.customerId.lastUpdate);
			payment.customerId.addressId.lastUpdate = GraphQLDateTime.parseValue(payment.customerId.addressId.lastUpdate);
			payment.customerId.addressId.cityId.lastUpdate = GraphQLDateTime.parseValue(payment.customerId.addressId.cityId.lastUpdate);
			payment.customerId.rental = payment.customerId.rental.map(rental => {
				rental.lastUpdate = GraphQLDateTime.parseValue(rental.lastUpdate);
				return rental;
			})
			if (payment.rentalId != null) {
				payment.rentalId.lastUpdate = GraphQLDateTime.parseValue(payment.rentalId.lastUpdate);
				payment.rentalId.customerId.lastUpdate = GraphQLDateTime.parseValue(payment.rentalId.customerId.lastUpdate);
				payment.rentalId.customerId.addressId.lastUpdate = GraphQLDateTime.parseValue(payment.rentalId.customerId.addressId.lastUpdate);
				payment.rentalId.customerId.addressId.cityId.lastUpdate = GraphQLDateTime.parseValue(payment.rentalId.customerId.addressId.cityId.lastUpdate);
			}
			return payment;
		})
		inventory.storeId.managerStaffId.rental = inventory.storeId.managerStaffId.rental.map(rental => {
			rental.lastUpdate = GraphQLDateTime.parseValue(rental.lastUpdate);
			rental.payment = rental.payment?.map(payment => {
				payment.lastUpdate = GraphQLDateTime.parseValue(payment.lastUpdate);
				payment.customerId.lastUpdate = GraphQLDateTime.parseValue(payment.customerId.lastUpdate);
				payment.customerId.addressId.lastUpdate = GraphQLDateTime.parseValue(payment.customerId.addressId.lastUpdate);
				payment.customerId.addressId.cityId.lastUpdate = GraphQLDateTime.parseValue(payment.customerId.addressId.cityId.lastUpdate);
				return payment;
			})
			rental.customerId.lastUpdate = GraphQLDateTime.parseValue(rental.customerId.lastUpdate);
			rental.customerId.addressId.lastUpdate = GraphQLDateTime.parseValue(rental.customerId.addressId.lastUpdate);
			rental.customerId.addressId.cityId.lastUpdate = GraphQLDateTime.parseValue(rental.customerId.addressId.cityId.lastUpdate);
			rental.customerId.payment = rental.customerId.payment.map(payment => {
				payment.lastUpdate = GraphQLDateTime.parseValue(payment.lastUpdate);
				return payment;
			})
			return rental;
		})
		inventory.storeId.managerStaffId.addressId.lastUpdate = GraphQLDateTime.parseValue(inventory.storeId.managerStaffId.addressId.lastUpdate);
		inventory.storeId.managerStaffId.addressId.cityId.lastUpdate = GraphQLDateTime.parseValue(inventory.storeId.managerStaffId.addressId.cityId.lastUpdate);
		inventory.storeId.managerStaffId.addressId.customer = inventory.storeId.managerStaffId.addressId.customer.map(customer => {
			customer.lastUpdate = GraphQLDateTime.parseValue(customer.lastUpdate);
			customer.payment = customer.payment.map(payment => {
				payment.lastUpdate = GraphQLDateTime.parseValue(payment.lastUpdate);
				if (payment.rentalId != null) {
					payment.rentalId.lastUpdate = GraphQLDateTime.parseValue(payment.rentalId.lastUpdate);
				}
				return payment;
			})
			customer.rental = customer.rental.map(rental => {
				rental.lastUpdate = GraphQLDateTime.parseValue(rental.lastUpdate);
				rental.payment = rental.payment?.map(payment => {
					payment.lastUpdate = GraphQLDateTime.parseValue(payment.lastUpdate);
					return payment;
				})
				return rental;
			})
			return customer;
		})
	}
	inventory.rental = inventory.rental.map(rental => {
		rental.lastUpdate = GraphQLDateTime.parseValue(rental.lastUpdate);
		rental.payment = rental.payment?.map(payment => {
			payment.lastUpdate = GraphQLDateTime.parseValue(payment.lastUpdate);
			payment.customerId.lastUpdate = GraphQLDateTime.parseValue(payment.customerId.lastUpdate);
			payment.customerId.addressId.lastUpdate = GraphQLDateTime.parseValue(payment.customerId.addressId.lastUpdate);
			payment.customerId.addressId.cityId.lastUpdate = GraphQLDateTime.parseValue(payment.customerId.addressId.cityId.lastUpdate);
			payment.customerId.addressId.staff = payment.customerId.addressId.staff.map(staff => {
				staff.picture = GraphQLBlob.parseValue(staff.picture);
				staff.lastUpdate = GraphQLDateTime.parseValue(staff.lastUpdate);
				staff.storeId.lastUpdate = GraphQLDateTime.parseValue(staff.storeId.lastUpdate);
				if (staff.managerStore != null) {
					staff.managerStore.lastUpdate = GraphQLDateTime.parseValue(staff.managerStore.lastUpdate);
				}
				return staff;
			})
			payment.customerId.addressId.store = payment.customerId.addressId.store.map(store => {
				store.lastUpdate = GraphQLDateTime.parseValue(store.lastUpdate);
				store.staff = store.staff.map(staff => {
					staff.picture = GraphQLBlob.parseValue(staff.picture);
					staff.lastUpdate = GraphQLDateTime.parseValue(staff.lastUpdate);
					return staff;
				})
				if (store.managerStaffId != null) {
					store.managerStaffId.picture = GraphQLBlob.parseValue(store.managerStaffId.picture);
					store.managerStaffId.lastUpdate = GraphQLDateTime.parseValue(store.managerStaffId.lastUpdate);
				}
				return store;
			})
			payment.customerId.storeId.lastUpdate = GraphQLDateTime.parseValue(payment.customerId.storeId.lastUpdate);
			payment.customerId.storeId.staff = payment.customerId.storeId.staff.map(staff => {
				staff.picture = GraphQLBlob.parseValue(staff.picture);
				staff.lastUpdate = GraphQLDateTime.parseValue(staff.lastUpdate);
				staff.addressId.lastUpdate = GraphQLDateTime.parseValue(staff.addressId.lastUpdate);
				staff.addressId.cityId.lastUpdate = GraphQLDateTime.parseValue(staff.addressId.cityId.lastUpdate);
				return staff;
			})
			payment.customerId.storeId.addressId.lastUpdate = GraphQLDateTime.parseValue(payment.customerId.storeId.addressId.lastUpdate);
			payment.customerId.storeId.addressId.cityId.lastUpdate = GraphQLDateTime.parseValue(payment.customerId.storeId.addressId.cityId.lastUpdate);
			payment.customerId.storeId.addressId.staff = payment.customerId.storeId.addressId.staff.map(staff => {
				staff.picture = GraphQLBlob.parseValue(staff.picture);
				staff.lastUpdate = GraphQLDateTime.parseValue(staff.lastUpdate);
				return staff;
			})
			if (payment.customerId.storeId.managerStaffId != null) {
				payment.customerId.storeId.managerStaffId.picture = GraphQLBlob.parseValue(payment.customerId.storeId.managerStaffId.picture);
				payment.customerId.storeId.managerStaffId.lastUpdate = GraphQLDateTime.parseValue(payment.customerId.storeId.managerStaffId.lastUpdate);
				payment.customerId.storeId.managerStaffId.addressId.lastUpdate = GraphQLDateTime.parseValue(payment.customerId.storeId.managerStaffId.addressId.lastUpdate);
				payment.customerId.storeId.managerStaffId.addressId.cityId.lastUpdate = GraphQLDateTime.parseValue(payment.customerId.storeId.managerStaffId.addressId.cityId.lastUpdate);
			}
			payment.staffId.picture = GraphQLBlob.parseValue(payment.staffId.picture);
			payment.staffId.lastUpdate = GraphQLDateTime.parseValue(payment.staffId.lastUpdate);
			payment.staffId.addressId.lastUpdate = GraphQLDateTime.parseValue(payment.staffId.addressId.lastUpdate);
			payment.staffId.addressId.cityId.lastUpdate = GraphQLDateTime.parseValue(payment.staffId.addressId.cityId.lastUpdate);
			payment.staffId.addressId.customer = payment.staffId.addressId.customer.map(customer => {
				customer.lastUpdate = GraphQLDateTime.parseValue(customer.lastUpdate);
				customer.storeId.lastUpdate = GraphQLDateTime.parseValue(customer.storeId.lastUpdate);
				return customer;
			})
			payment.staffId.addressId.store = payment.staffId.addressId.store.map(store => {
				store.lastUpdate = GraphQLDateTime.parseValue(store.lastUpdate);
				store.customer = store.customer.map(customer => {
					customer.lastUpdate = GraphQLDateTime.parseValue(customer.lastUpdate);
					return customer;
				})
				return store;
			})
			payment.staffId.storeId.lastUpdate = GraphQLDateTime.parseValue(payment.staffId.storeId.lastUpdate);
			payment.staffId.storeId.customer = payment.staffId.storeId.customer.map(customer => {
				customer.lastUpdate = GraphQLDateTime.parseValue(customer.lastUpdate);
				customer.addressId.lastUpdate = GraphQLDateTime.parseValue(customer.addressId.lastUpdate);
				customer.addressId.cityId.lastUpdate = GraphQLDateTime.parseValue(customer.addressId.cityId.lastUpdate);
				return customer;
			})
			payment.staffId.storeId.addressId.lastUpdate = GraphQLDateTime.parseValue(payment.staffId.storeId.addressId.lastUpdate);
			payment.staffId.storeId.addressId.cityId.lastUpdate = GraphQLDateTime.parseValue(payment.staffId.storeId.addressId.cityId.lastUpdate);
			payment.staffId.storeId.addressId.customer = payment.staffId.storeId.addressId.customer.map(customer => {
				customer.lastUpdate = GraphQLDateTime.parseValue(customer.lastUpdate);
				return customer;
			})
			if (payment.staffId.managerStore != null) {
				payment.staffId.managerStore.lastUpdate = GraphQLDateTime.parseValue(payment.staffId.managerStore.lastUpdate);
				payment.staffId.managerStore.customer = payment.staffId.managerStore.customer.map(customer => {
					customer.lastUpdate = GraphQLDateTime.parseValue(customer.lastUpdate);
					customer.addressId.lastUpdate = GraphQLDateTime.parseValue(customer.addressId.lastUpdate);
					customer.addressId.cityId.lastUpdate = GraphQLDateTime.parseValue(customer.addressId.cityId.lastUpdate);
					return customer;
				})
				payment.staffId.managerStore.addressId.lastUpdate = GraphQLDateTime.parseValue(payment.staffId.managerStore.addressId.lastUpdate);
				payment.staffId.managerStore.addressId.cityId.lastUpdate = GraphQLDateTime.parseValue(payment.staffId.managerStore.addressId.cityId.lastUpdate);
				payment.staffId.managerStore.addressId.customer = payment.staffId.managerStore.addressId.customer.map(customer => {
					customer.lastUpdate = GraphQLDateTime.parseValue(customer.lastUpdate);
					return customer;
				})
			}
			return payment;
		})
		rental.customerId.lastUpdate = GraphQLDateTime.parseValue(rental.customerId.lastUpdate);
		rental.customerId.addressId.lastUpdate = GraphQLDateTime.parseValue(rental.customerId.addressId.lastUpdate);
		rental.customerId.addressId.cityId.lastUpdate = GraphQLDateTime.parseValue(rental.customerId.addressId.cityId.lastUpdate);
		rental.customerId.addressId.staff = rental.customerId.addressId.staff.map(staff => {
			staff.picture = GraphQLBlob.parseValue(staff.picture);
			staff.lastUpdate = GraphQLDateTime.parseValue(staff.lastUpdate);
			staff.payment = staff.payment.map(payment => {
				payment.lastUpdate = GraphQLDateTime.parseValue(payment.lastUpdate);
				return payment;
			})
			staff.storeId.lastUpdate = GraphQLDateTime.parseValue(staff.storeId.lastUpdate);
			if (staff.managerStore != null) {
				staff.managerStore.lastUpdate = GraphQLDateTime.parseValue(staff.managerStore.lastUpdate);
			}
			return staff;
		})
		rental.customerId.addressId.store = rental.customerId.addressId.store.map(store => {
			store.lastUpdate = GraphQLDateTime.parseValue(store.lastUpdate);
			store.staff = store.staff.map(staff => {
				staff.picture = GraphQLBlob.parseValue(staff.picture);
				staff.lastUpdate = GraphQLDateTime.parseValue(staff.lastUpdate);
				staff.payment = staff.payment.map(payment => {
					payment.lastUpdate = GraphQLDateTime.parseValue(payment.lastUpdate);
					return payment;
				})
				return staff;
			})
			if (store.managerStaffId != null) {
				store.managerStaffId.picture = GraphQLBlob.parseValue(store.managerStaffId.picture);
				store.managerStaffId.lastUpdate = GraphQLDateTime.parseValue(store.managerStaffId.lastUpdate);
				store.managerStaffId.payment = store.managerStaffId.payment.map(payment => {
					payment.lastUpdate = GraphQLDateTime.parseValue(payment.lastUpdate);
					return payment;
				})
			}
			return store;
		})
		rental.customerId.storeId.lastUpdate = GraphQLDateTime.parseValue(rental.customerId.storeId.lastUpdate);
		rental.customerId.storeId.staff = rental.customerId.storeId.staff.map(staff => {
			staff.picture = GraphQLBlob.parseValue(staff.picture);
			staff.lastUpdate = GraphQLDateTime.parseValue(staff.lastUpdate);
			staff.payment = staff.payment.map(payment => {
				payment.lastUpdate = GraphQLDateTime.parseValue(payment.lastUpdate);
				return payment;
			})
			staff.addressId.lastUpdate = GraphQLDateTime.parseValue(staff.addressId.lastUpdate);
			staff.addressId.cityId.lastUpdate = GraphQLDateTime.parseValue(staff.addressId.cityId.lastUpdate);
			return staff;
		})
		rental.customerId.storeId.addressId.lastUpdate = GraphQLDateTime.parseValue(rental.customerId.storeId.addressId.lastUpdate);
		rental.customerId.storeId.addressId.cityId.lastUpdate = GraphQLDateTime.parseValue(rental.customerId.storeId.addressId.cityId.lastUpdate);
		rental.customerId.storeId.addressId.staff = rental.customerId.storeId.addressId.staff.map(staff => {
			staff.picture = GraphQLBlob.parseValue(staff.picture);
			staff.lastUpdate = GraphQLDateTime.parseValue(staff.lastUpdate);
			staff.payment = staff.payment.map(payment => {
				payment.lastUpdate = GraphQLDateTime.parseValue(payment.lastUpdate);
				return payment;
			})
			return staff;
		})
		if (rental.customerId.storeId.managerStaffId != null) {
			rental.customerId.storeId.managerStaffId.picture = GraphQLBlob.parseValue(rental.customerId.storeId.managerStaffId.picture);
			rental.customerId.storeId.managerStaffId.lastUpdate = GraphQLDateTime.parseValue(rental.customerId.storeId.managerStaffId.lastUpdate);
			rental.customerId.storeId.managerStaffId.payment = rental.customerId.storeId.managerStaffId.payment.map(payment => {
				payment.lastUpdate = GraphQLDateTime.parseValue(payment.lastUpdate);
				return payment;
			})
			rental.customerId.storeId.managerStaffId.addressId.lastUpdate = GraphQLDateTime.parseValue(rental.customerId.storeId.managerStaffId.addressId.lastUpdate);
			rental.customerId.storeId.managerStaffId.addressId.cityId.lastUpdate = GraphQLDateTime.parseValue(rental.customerId.storeId.managerStaffId.addressId.cityId.lastUpdate);
		}
		rental.customerId.payment = rental.customerId.payment.map(payment => {
			payment.lastUpdate = GraphQLDateTime.parseValue(payment.lastUpdate);
			payment.staffId.picture = GraphQLBlob.parseValue(payment.staffId.picture);
			payment.staffId.lastUpdate = GraphQLDateTime.parseValue(payment.staffId.lastUpdate);
			payment.staffId.addressId.lastUpdate = GraphQLDateTime.parseValue(payment.staffId.addressId.lastUpdate);
			payment.staffId.addressId.cityId.lastUpdate = GraphQLDateTime.parseValue(payment.staffId.addressId.cityId.lastUpdate);
			payment.staffId.addressId.store = payment.staffId.addressId.store.map(store => {
				store.lastUpdate = GraphQLDateTime.parseValue(store.lastUpdate);
				return store;
			})
			payment.staffId.storeId.lastUpdate = GraphQLDateTime.parseValue(payment.staffId.storeId.lastUpdate);
			payment.staffId.storeId.addressId.lastUpdate = GraphQLDateTime.parseValue(payment.staffId.storeId.addressId.lastUpdate);
			payment.staffId.storeId.addressId.cityId.lastUpdate = GraphQLDateTime.parseValue(payment.staffId.storeId.addressId.cityId.lastUpdate);
			if (payment.staffId.managerStore != null) {
				payment.staffId.managerStore.lastUpdate = GraphQLDateTime.parseValue(payment.staffId.managerStore.lastUpdate);
				payment.staffId.managerStore.addressId.lastUpdate = GraphQLDateTime.parseValue(payment.staffId.managerStore.addressId.lastUpdate);
				payment.staffId.managerStore.addressId.cityId.lastUpdate = GraphQLDateTime.parseValue(payment.staffId.managerStore.addressId.cityId.lastUpdate);
			}
			return payment;
		})
		rental.staffId.picture = GraphQLBlob.parseValue(rental.staffId.picture);
		rental.staffId.lastUpdate = GraphQLDateTime.parseValue(rental.staffId.lastUpdate);
		rental.staffId.payment = rental.staffId.payment.map(payment => {
			payment.lastUpdate = GraphQLDateTime.parseValue(payment.lastUpdate);
			payment.customerId.lastUpdate = GraphQLDateTime.parseValue(payment.customerId.lastUpdate);
			payment.customerId.addressId.lastUpdate = GraphQLDateTime.parseValue(payment.customerId.addressId.lastUpdate);
			payment.customerId.addressId.cityId.lastUpdate = GraphQLDateTime.parseValue(payment.customerId.addressId.cityId.lastUpdate);
			payment.customerId.addressId.store = payment.customerId.addressId.store.map(store => {
				store.lastUpdate = GraphQLDateTime.parseValue(store.lastUpdate);
				return store;
			})
			payment.customerId.storeId.lastUpdate = GraphQLDateTime.parseValue(payment.customerId.storeId.lastUpdate);
			payment.customerId.storeId.addressId.lastUpdate = GraphQLDateTime.parseValue(payment.customerId.storeId.addressId.lastUpdate);
			payment.customerId.storeId.addressId.cityId.lastUpdate = GraphQLDateTime.parseValue(payment.customerId.storeId.addressId.cityId.lastUpdate);
			return payment;
		})
		rental.staffId.addressId.lastUpdate = GraphQLDateTime.parseValue(rental.staffId.addressId.lastUpdate);
		rental.staffId.addressId.cityId.lastUpdate = GraphQLDateTime.parseValue(rental.staffId.addressId.cityId.lastUpdate);
		rental.staffId.addressId.customer = rental.staffId.addressId.customer.map(customer => {
			customer.lastUpdate = GraphQLDateTime.parseValue(customer.lastUpdate);
			customer.storeId.lastUpdate = GraphQLDateTime.parseValue(customer.storeId.lastUpdate);
			customer.payment = customer.payment.map(payment => {
				payment.lastUpdate = GraphQLDateTime.parseValue(payment.lastUpdate);
				return payment;
			})
			return customer;
		})
		rental.staffId.addressId.store = rental.staffId.addressId.store.map(store => {
			store.lastUpdate = GraphQLDateTime.parseValue(store.lastUpdate);
			store.customer = store.customer.map(customer => {
				customer.lastUpdate = GraphQLDateTime.parseValue(customer.lastUpdate);
				customer.payment = customer.payment.map(payment => {
					payment.lastUpdate = GraphQLDateTime.parseValue(payment.lastUpdate);
					return payment;
				})
				return customer;
			})
			return store;
		})
		rental.staffId.storeId.lastUpdate = GraphQLDateTime.parseValue(rental.staffId.storeId.lastUpdate);
		rental.staffId.storeId.customer = rental.staffId.storeId.customer.map(customer => {
			customer.lastUpdate = GraphQLDateTime.parseValue(customer.lastUpdate);
			customer.addressId.lastUpdate = GraphQLDateTime.parseValue(customer.addressId.lastUpdate);
			customer.addressId.cityId.lastUpdate = GraphQLDateTime.parseValue(customer.addressId.cityId.lastUpdate);
			customer.payment = customer.payment.map(payment => {
				payment.lastUpdate = GraphQLDateTime.parseValue(payment.lastUpdate);
				return payment;
			})
			return customer;
		})
		rental.staffId.storeId.addressId.lastUpdate = GraphQLDateTime.parseValue(rental.staffId.storeId.addressId.lastUpdate);
		rental.staffId.storeId.addressId.cityId.lastUpdate = GraphQLDateTime.parseValue(rental.staffId.storeId.addressId.cityId.lastUpdate);
		rental.staffId.storeId.addressId.customer = rental.staffId.storeId.addressId.customer.map(customer => {
			customer.lastUpdate = GraphQLDateTime.parseValue(customer.lastUpdate);
			customer.payment = customer.payment.map(payment => {
				payment.lastUpdate = GraphQLDateTime.parseValue(payment.lastUpdate);
				return payment;
			})
			return customer;
		})
		if (rental.staffId.managerStore != null) {
			rental.staffId.managerStore.lastUpdate = GraphQLDateTime.parseValue(rental.staffId.managerStore.lastUpdate);
			rental.staffId.managerStore.customer = rental.staffId.managerStore.customer.map(customer => {
				customer.lastUpdate = GraphQLDateTime.parseValue(customer.lastUpdate);
				customer.addressId.lastUpdate = GraphQLDateTime.parseValue(customer.addressId.lastUpdate);
				customer.addressId.cityId.lastUpdate = GraphQLDateTime.parseValue(customer.addressId.cityId.lastUpdate);
				customer.payment = customer.payment.map(payment => {
					payment.lastUpdate = GraphQLDateTime.parseValue(payment.lastUpdate);
					return payment;
				})
				return customer;
			})
			rental.staffId.managerStore.addressId.lastUpdate = GraphQLDateTime.parseValue(rental.staffId.managerStore.addressId.lastUpdate);
			rental.staffId.managerStore.addressId.cityId.lastUpdate = GraphQLDateTime.parseValue(rental.staffId.managerStore.addressId.cityId.lastUpdate);
			rental.staffId.managerStore.addressId.customer = rental.staffId.managerStore.addressId.customer.map(customer => {
				customer.lastUpdate = GraphQLDateTime.parseValue(customer.lastUpdate);
				customer.payment = customer.payment.map(payment => {
					payment.lastUpdate = GraphQLDateTime.parseValue(payment.lastUpdate);
					return payment;
				})
				return customer;
			})
		}
		return rental;
	})

	return inventory;
}

export function decodeLanguage(args: Language): Language {
	const language: any = cloneDeep(args);

	language.lastUpdate = GraphQLDateTime.parseValue(language.lastUpdate);
	language.film = language.film.map(film => {
		film.description = GraphQLBlob.parseValue(film.description);
		film.lastUpdate = GraphQLDateTime.parseValue(film.lastUpdate);
		film.filmActor = film.filmActor.map(filmActor => {
			filmActor.lastUpdate = GraphQLDateTime.parseValue(filmActor.lastUpdate);
			filmActor.actorId.lastUpdate = GraphQLDateTime.parseValue(filmActor.actorId.lastUpdate);
			return filmActor;
		})
		film.filmCategory = film.filmCategory.map(filmCategory => {
			filmCategory.lastUpdate = GraphQLDateTime.parseValue(filmCategory.lastUpdate);
			filmCategory.categoryId.lastUpdate = GraphQLDateTime.parseValue(filmCategory.categoryId.lastUpdate);
			return filmCategory;
		})
		film.inventory = film.inventory.map(inventory => {
			inventory.lastUpdate = GraphQLDateTime.parseValue(inventory.lastUpdate);
			inventory.storeId.lastUpdate = GraphQLDateTime.parseValue(inventory.storeId.lastUpdate);
			inventory.storeId.customer = inventory.storeId.customer.map(customer => {
				customer.lastUpdate = GraphQLDateTime.parseValue(customer.lastUpdate);
				customer.addressId.lastUpdate = GraphQLDateTime.parseValue(customer.addressId.lastUpdate);
				customer.addressId.cityId.lastUpdate = GraphQLDateTime.parseValue(customer.addressId.cityId.lastUpdate);
				customer.addressId.staff = customer.addressId.staff.map(staff => {
					staff.picture = GraphQLBlob.parseValue(staff.picture);
					staff.lastUpdate = GraphQLDateTime.parseValue(staff.lastUpdate);
					staff.payment = staff.payment.map(payment => {
						payment.lastUpdate = GraphQLDateTime.parseValue(payment.lastUpdate);
						if (payment.rentalId != null) {
							payment.rentalId.lastUpdate = GraphQLDateTime.parseValue(payment.rentalId.lastUpdate);
						}
						return payment;
					})
					staff.rental = staff.rental.map(rental => {
						rental.lastUpdate = GraphQLDateTime.parseValue(rental.lastUpdate);
						rental.payment = rental.payment?.map(payment => {
							payment.lastUpdate = GraphQLDateTime.parseValue(payment.lastUpdate);
							return payment;
						})
						return rental;
					})
					return staff;
				})
				customer.payment = customer.payment.map(payment => {
					payment.lastUpdate = GraphQLDateTime.parseValue(payment.lastUpdate);
					if (payment.rentalId != null) {
						payment.rentalId.lastUpdate = GraphQLDateTime.parseValue(payment.rentalId.lastUpdate);
						payment.rentalId.staffId.picture = GraphQLBlob.parseValue(payment.rentalId.staffId.picture);
						payment.rentalId.staffId.lastUpdate = GraphQLDateTime.parseValue(payment.rentalId.staffId.lastUpdate);
						payment.rentalId.staffId.addressId.lastUpdate = GraphQLDateTime.parseValue(payment.rentalId.staffId.addressId.lastUpdate);
						payment.rentalId.staffId.addressId.cityId.lastUpdate = GraphQLDateTime.parseValue(payment.rentalId.staffId.addressId.cityId.lastUpdate);
					}
					payment.staffId.picture = GraphQLBlob.parseValue(payment.staffId.picture);
					payment.staffId.lastUpdate = GraphQLDateTime.parseValue(payment.staffId.lastUpdate);
					payment.staffId.rental = payment.staffId.rental.map(rental => {
						rental.lastUpdate = GraphQLDateTime.parseValue(rental.lastUpdate);
						return rental;
					})
					payment.staffId.addressId.lastUpdate = GraphQLDateTime.parseValue(payment.staffId.addressId.lastUpdate);
					payment.staffId.addressId.cityId.lastUpdate = GraphQLDateTime.parseValue(payment.staffId.addressId.cityId.lastUpdate);
					return payment;
				})
				customer.rental = customer.rental.map(rental => {
					rental.lastUpdate = GraphQLDateTime.parseValue(rental.lastUpdate);
					rental.payment = rental.payment?.map(payment => {
						payment.lastUpdate = GraphQLDateTime.parseValue(payment.lastUpdate);
						payment.staffId.picture = GraphQLBlob.parseValue(payment.staffId.picture);
						payment.staffId.lastUpdate = GraphQLDateTime.parseValue(payment.staffId.lastUpdate);
						payment.staffId.addressId.lastUpdate = GraphQLDateTime.parseValue(payment.staffId.addressId.lastUpdate);
						payment.staffId.addressId.cityId.lastUpdate = GraphQLDateTime.parseValue(payment.staffId.addressId.cityId.lastUpdate);
						return payment;
					})
					rental.staffId.picture = GraphQLBlob.parseValue(rental.staffId.picture);
					rental.staffId.lastUpdate = GraphQLDateTime.parseValue(rental.staffId.lastUpdate);
					rental.staffId.payment = rental.staffId.payment.map(payment => {
						payment.lastUpdate = GraphQLDateTime.parseValue(payment.lastUpdate);
						return payment;
					})
					rental.staffId.addressId.lastUpdate = GraphQLDateTime.parseValue(rental.staffId.addressId.lastUpdate);
					rental.staffId.addressId.cityId.lastUpdate = GraphQLDateTime.parseValue(rental.staffId.addressId.cityId.lastUpdate);
					return rental;
				})
				return customer;
			})
			inventory.storeId.staff = inventory.storeId.staff.map(staff => {
				staff.picture = GraphQLBlob.parseValue(staff.picture);
				staff.lastUpdate = GraphQLDateTime.parseValue(staff.lastUpdate);
				staff.payment = staff.payment.map(payment => {
					payment.lastUpdate = GraphQLDateTime.parseValue(payment.lastUpdate);
					payment.customerId.lastUpdate = GraphQLDateTime.parseValue(payment.customerId.lastUpdate);
					payment.customerId.addressId.lastUpdate = GraphQLDateTime.parseValue(payment.customerId.addressId.lastUpdate);
					payment.customerId.addressId.cityId.lastUpdate = GraphQLDateTime.parseValue(payment.customerId.addressId.cityId.lastUpdate);
					payment.customerId.rental = payment.customerId.rental.map(rental => {
						rental.lastUpdate = GraphQLDateTime.parseValue(rental.lastUpdate);
						return rental;
					})
					if (payment.rentalId != null) {
						payment.rentalId.lastUpdate = GraphQLDateTime.parseValue(payment.rentalId.lastUpdate);
						payment.rentalId.customerId.lastUpdate = GraphQLDateTime.parseValue(payment.rentalId.customerId.lastUpdate);
						payment.rentalId.customerId.addressId.lastUpdate = GraphQLDateTime.parseValue(payment.rentalId.customerId.addressId.lastUpdate);
						payment.rentalId.customerId.addressId.cityId.lastUpdate = GraphQLDateTime.parseValue(payment.rentalId.customerId.addressId.cityId.lastUpdate);
					}
					return payment;
				})
				staff.rental = staff.rental.map(rental => {
					rental.lastUpdate = GraphQLDateTime.parseValue(rental.lastUpdate);
					rental.payment = rental.payment?.map(payment => {
						payment.lastUpdate = GraphQLDateTime.parseValue(payment.lastUpdate);
						payment.customerId.lastUpdate = GraphQLDateTime.parseValue(payment.customerId.lastUpdate);
						payment.customerId.addressId.lastUpdate = GraphQLDateTime.parseValue(payment.customerId.addressId.lastUpdate);
						payment.customerId.addressId.cityId.lastUpdate = GraphQLDateTime.parseValue(payment.customerId.addressId.cityId.lastUpdate);
						return payment;
					})
					rental.customerId.lastUpdate = GraphQLDateTime.parseValue(rental.customerId.lastUpdate);
					rental.customerId.addressId.lastUpdate = GraphQLDateTime.parseValue(rental.customerId.addressId.lastUpdate);
					rental.customerId.addressId.cityId.lastUpdate = GraphQLDateTime.parseValue(rental.customerId.addressId.cityId.lastUpdate);
					rental.customerId.payment = rental.customerId.payment.map(payment => {
						payment.lastUpdate = GraphQLDateTime.parseValue(payment.lastUpdate);
						return payment;
					})
					return rental;
				})
				staff.addressId.lastUpdate = GraphQLDateTime.parseValue(staff.addressId.lastUpdate);
				staff.addressId.cityId.lastUpdate = GraphQLDateTime.parseValue(staff.addressId.cityId.lastUpdate);
				staff.addressId.customer = staff.addressId.customer.map(customer => {
					customer.lastUpdate = GraphQLDateTime.parseValue(customer.lastUpdate);
					customer.payment = customer.payment.map(payment => {
						payment.lastUpdate = GraphQLDateTime.parseValue(payment.lastUpdate);
						if (payment.rentalId != null) {
							payment.rentalId.lastUpdate = GraphQLDateTime.parseValue(payment.rentalId.lastUpdate);
						}
						return payment;
					})
					customer.rental = customer.rental.map(rental => {
						rental.lastUpdate = GraphQLDateTime.parseValue(rental.lastUpdate);
						rental.payment = rental.payment?.map(payment => {
							payment.lastUpdate = GraphQLDateTime.parseValue(payment.lastUpdate);
							return payment;
						})
						return rental;
					})
					return customer;
				})
				return staff;
			})
			inventory.storeId.addressId.lastUpdate = GraphQLDateTime.parseValue(inventory.storeId.addressId.lastUpdate);
			inventory.storeId.addressId.cityId.lastUpdate = GraphQLDateTime.parseValue(inventory.storeId.addressId.cityId.lastUpdate);
			inventory.storeId.addressId.customer = inventory.storeId.addressId.customer.map(customer => {
				customer.lastUpdate = GraphQLDateTime.parseValue(customer.lastUpdate);
				customer.payment = customer.payment.map(payment => {
					payment.lastUpdate = GraphQLDateTime.parseValue(payment.lastUpdate);
					if (payment.rentalId != null) {
						payment.rentalId.lastUpdate = GraphQLDateTime.parseValue(payment.rentalId.lastUpdate);
						payment.rentalId.staffId.picture = GraphQLBlob.parseValue(payment.rentalId.staffId.picture);
						payment.rentalId.staffId.lastUpdate = GraphQLDateTime.parseValue(payment.rentalId.staffId.lastUpdate);
					}
					payment.staffId.picture = GraphQLBlob.parseValue(payment.staffId.picture);
					payment.staffId.lastUpdate = GraphQLDateTime.parseValue(payment.staffId.lastUpdate);
					payment.staffId.rental = payment.staffId.rental.map(rental => {
						rental.lastUpdate = GraphQLDateTime.parseValue(rental.lastUpdate);
						return rental;
					})
					return payment;
				})
				customer.rental = customer.rental.map(rental => {
					rental.lastUpdate = GraphQLDateTime.parseValue(rental.lastUpdate);
					rental.payment = rental.payment?.map(payment => {
						payment.lastUpdate = GraphQLDateTime.parseValue(payment.lastUpdate);
						payment.staffId.picture = GraphQLBlob.parseValue(payment.staffId.picture);
						payment.staffId.lastUpdate = GraphQLDateTime.parseValue(payment.staffId.lastUpdate);
						return payment;
					})
					rental.staffId.picture = GraphQLBlob.parseValue(rental.staffId.picture);
					rental.staffId.lastUpdate = GraphQLDateTime.parseValue(rental.staffId.lastUpdate);
					rental.staffId.payment = rental.staffId.payment.map(payment => {
						payment.lastUpdate = GraphQLDateTime.parseValue(payment.lastUpdate);
						return payment;
					})
					return rental;
				})
				return customer;
			})
			inventory.storeId.addressId.staff = inventory.storeId.addressId.staff.map(staff => {
				staff.picture = GraphQLBlob.parseValue(staff.picture);
				staff.lastUpdate = GraphQLDateTime.parseValue(staff.lastUpdate);
				staff.payment = staff.payment.map(payment => {
					payment.lastUpdate = GraphQLDateTime.parseValue(payment.lastUpdate);
					payment.customerId.lastUpdate = GraphQLDateTime.parseValue(payment.customerId.lastUpdate);
					payment.customerId.rental = payment.customerId.rental.map(rental => {
						rental.lastUpdate = GraphQLDateTime.parseValue(rental.lastUpdate);
						return rental;
					})
					if (payment.rentalId != null) {
						payment.rentalId.lastUpdate = GraphQLDateTime.parseValue(payment.rentalId.lastUpdate);
						payment.rentalId.customerId.lastUpdate = GraphQLDateTime.parseValue(payment.rentalId.customerId.lastUpdate);
					}
					return payment;
				})
				staff.rental = staff.rental.map(rental => {
					rental.lastUpdate = GraphQLDateTime.parseValue(rental.lastUpdate);
					rental.payment = rental.payment?.map(payment => {
						payment.lastUpdate = GraphQLDateTime.parseValue(payment.lastUpdate);
						payment.customerId.lastUpdate = GraphQLDateTime.parseValue(payment.customerId.lastUpdate);
						return payment;
					})
					rental.customerId.lastUpdate = GraphQLDateTime.parseValue(rental.customerId.lastUpdate);
					rental.customerId.payment = rental.customerId.payment.map(payment => {
						payment.lastUpdate = GraphQLDateTime.parseValue(payment.lastUpdate);
						return payment;
					})
					return rental;
				})
				return staff;
			})
			if (inventory.storeId.managerStaffId != null) {
				inventory.storeId.managerStaffId.picture = GraphQLBlob.parseValue(inventory.storeId.managerStaffId.picture);
				inventory.storeId.managerStaffId.lastUpdate = GraphQLDateTime.parseValue(inventory.storeId.managerStaffId.lastUpdate);
				inventory.storeId.managerStaffId.payment = inventory.storeId.managerStaffId.payment.map(payment => {
					payment.lastUpdate = GraphQLDateTime.parseValue(payment.lastUpdate);
					payment.customerId.lastUpdate = GraphQLDateTime.parseValue(payment.customerId.lastUpdate);
					payment.customerId.addressId.lastUpdate = GraphQLDateTime.parseValue(payment.customerId.addressId.lastUpdate);
					payment.customerId.addressId.cityId.lastUpdate = GraphQLDateTime.parseValue(payment.customerId.addressId.cityId.lastUpdate);
					payment.customerId.rental = payment.customerId.rental.map(rental => {
						rental.lastUpdate = GraphQLDateTime.parseValue(rental.lastUpdate);
						return rental;
					})
					if (payment.rentalId != null) {
						payment.rentalId.lastUpdate = GraphQLDateTime.parseValue(payment.rentalId.lastUpdate);
						payment.rentalId.customerId.lastUpdate = GraphQLDateTime.parseValue(payment.rentalId.customerId.lastUpdate);
						payment.rentalId.customerId.addressId.lastUpdate = GraphQLDateTime.parseValue(payment.rentalId.customerId.addressId.lastUpdate);
						payment.rentalId.customerId.addressId.cityId.lastUpdate = GraphQLDateTime.parseValue(payment.rentalId.customerId.addressId.cityId.lastUpdate);
					}
					return payment;
				})
				inventory.storeId.managerStaffId.rental = inventory.storeId.managerStaffId.rental.map(rental => {
					rental.lastUpdate = GraphQLDateTime.parseValue(rental.lastUpdate);
					rental.payment = rental.payment?.map(payment => {
						payment.lastUpdate = GraphQLDateTime.parseValue(payment.lastUpdate);
						payment.customerId.lastUpdate = GraphQLDateTime.parseValue(payment.customerId.lastUpdate);
						payment.customerId.addressId.lastUpdate = GraphQLDateTime.parseValue(payment.customerId.addressId.lastUpdate);
						payment.customerId.addressId.cityId.lastUpdate = GraphQLDateTime.parseValue(payment.customerId.addressId.cityId.lastUpdate);
						return payment;
					})
					rental.customerId.lastUpdate = GraphQLDateTime.parseValue(rental.customerId.lastUpdate);
					rental.customerId.addressId.lastUpdate = GraphQLDateTime.parseValue(rental.customerId.addressId.lastUpdate);
					rental.customerId.addressId.cityId.lastUpdate = GraphQLDateTime.parseValue(rental.customerId.addressId.cityId.lastUpdate);
					rental.customerId.payment = rental.customerId.payment.map(payment => {
						payment.lastUpdate = GraphQLDateTime.parseValue(payment.lastUpdate);
						return payment;
					})
					return rental;
				})
				inventory.storeId.managerStaffId.addressId.lastUpdate = GraphQLDateTime.parseValue(inventory.storeId.managerStaffId.addressId.lastUpdate);
				inventory.storeId.managerStaffId.addressId.cityId.lastUpdate = GraphQLDateTime.parseValue(inventory.storeId.managerStaffId.addressId.cityId.lastUpdate);
				inventory.storeId.managerStaffId.addressId.customer = inventory.storeId.managerStaffId.addressId.customer.map(customer => {
					customer.lastUpdate = GraphQLDateTime.parseValue(customer.lastUpdate);
					customer.payment = customer.payment.map(payment => {
						payment.lastUpdate = GraphQLDateTime.parseValue(payment.lastUpdate);
						if (payment.rentalId != null) {
							payment.rentalId.lastUpdate = GraphQLDateTime.parseValue(payment.rentalId.lastUpdate);
						}
						return payment;
					})
					customer.rental = customer.rental.map(rental => {
						rental.lastUpdate = GraphQLDateTime.parseValue(rental.lastUpdate);
						rental.payment = rental.payment?.map(payment => {
							payment.lastUpdate = GraphQLDateTime.parseValue(payment.lastUpdate);
							return payment;
						})
						return rental;
					})
					return customer;
				})
			}
			inventory.rental = inventory.rental.map(rental => {
				rental.lastUpdate = GraphQLDateTime.parseValue(rental.lastUpdate);
				rental.payment = rental.payment?.map(payment => {
					payment.lastUpdate = GraphQLDateTime.parseValue(payment.lastUpdate);
					payment.customerId.lastUpdate = GraphQLDateTime.parseValue(payment.customerId.lastUpdate);
					payment.customerId.addressId.lastUpdate = GraphQLDateTime.parseValue(payment.customerId.addressId.lastUpdate);
					payment.customerId.addressId.cityId.lastUpdate = GraphQLDateTime.parseValue(payment.customerId.addressId.cityId.lastUpdate);
					payment.customerId.addressId.staff = payment.customerId.addressId.staff.map(staff => {
						staff.picture = GraphQLBlob.parseValue(staff.picture);
						staff.lastUpdate = GraphQLDateTime.parseValue(staff.lastUpdate);
						staff.storeId.lastUpdate = GraphQLDateTime.parseValue(staff.storeId.lastUpdate);
						if (staff.managerStore != null) {
							staff.managerStore.lastUpdate = GraphQLDateTime.parseValue(staff.managerStore.lastUpdate);
						}
						return staff;
					})
					payment.customerId.addressId.store = payment.customerId.addressId.store.map(store => {
						store.lastUpdate = GraphQLDateTime.parseValue(store.lastUpdate);
						store.staff = store.staff.map(staff => {
							staff.picture = GraphQLBlob.parseValue(staff.picture);
							staff.lastUpdate = GraphQLDateTime.parseValue(staff.lastUpdate);
							return staff;
						})
						if (store.managerStaffId != null) {
							store.managerStaffId.picture = GraphQLBlob.parseValue(store.managerStaffId.picture);
							store.managerStaffId.lastUpdate = GraphQLDateTime.parseValue(store.managerStaffId.lastUpdate);
						}
						return store;
					})
					payment.customerId.storeId.lastUpdate = GraphQLDateTime.parseValue(payment.customerId.storeId.lastUpdate);
					payment.customerId.storeId.staff = payment.customerId.storeId.staff.map(staff => {
						staff.picture = GraphQLBlob.parseValue(staff.picture);
						staff.lastUpdate = GraphQLDateTime.parseValue(staff.lastUpdate);
						staff.addressId.lastUpdate = GraphQLDateTime.parseValue(staff.addressId.lastUpdate);
						staff.addressId.cityId.lastUpdate = GraphQLDateTime.parseValue(staff.addressId.cityId.lastUpdate);
						return staff;
					})
					payment.customerId.storeId.addressId.lastUpdate = GraphQLDateTime.parseValue(payment.customerId.storeId.addressId.lastUpdate);
					payment.customerId.storeId.addressId.cityId.lastUpdate = GraphQLDateTime.parseValue(payment.customerId.storeId.addressId.cityId.lastUpdate);
					payment.customerId.storeId.addressId.staff = payment.customerId.storeId.addressId.staff.map(staff => {
						staff.picture = GraphQLBlob.parseValue(staff.picture);
						staff.lastUpdate = GraphQLDateTime.parseValue(staff.lastUpdate);
						return staff;
					})
					if (payment.customerId.storeId.managerStaffId != null) {
						payment.customerId.storeId.managerStaffId.picture = GraphQLBlob.parseValue(payment.customerId.storeId.managerStaffId.picture);
						payment.customerId.storeId.managerStaffId.lastUpdate = GraphQLDateTime.parseValue(payment.customerId.storeId.managerStaffId.lastUpdate);
						payment.customerId.storeId.managerStaffId.addressId.lastUpdate = GraphQLDateTime.parseValue(payment.customerId.storeId.managerStaffId.addressId.lastUpdate);
						payment.customerId.storeId.managerStaffId.addressId.cityId.lastUpdate = GraphQLDateTime.parseValue(payment.customerId.storeId.managerStaffId.addressId.cityId.lastUpdate);
					}
					payment.staffId.picture = GraphQLBlob.parseValue(payment.staffId.picture);
					payment.staffId.lastUpdate = GraphQLDateTime.parseValue(payment.staffId.lastUpdate);
					payment.staffId.addressId.lastUpdate = GraphQLDateTime.parseValue(payment.staffId.addressId.lastUpdate);
					payment.staffId.addressId.cityId.lastUpdate = GraphQLDateTime.parseValue(payment.staffId.addressId.cityId.lastUpdate);
					payment.staffId.addressId.customer = payment.staffId.addressId.customer.map(customer => {
						customer.lastUpdate = GraphQLDateTime.parseValue(customer.lastUpdate);
						customer.storeId.lastUpdate = GraphQLDateTime.parseValue(customer.storeId.lastUpdate);
						return customer;
					})
					payment.staffId.addressId.store = payment.staffId.addressId.store.map(store => {
						store.lastUpdate = GraphQLDateTime.parseValue(store.lastUpdate);
						store.customer = store.customer.map(customer => {
							customer.lastUpdate = GraphQLDateTime.parseValue(customer.lastUpdate);
							return customer;
						})
						return store;
					})
					payment.staffId.storeId.lastUpdate = GraphQLDateTime.parseValue(payment.staffId.storeId.lastUpdate);
					payment.staffId.storeId.customer = payment.staffId.storeId.customer.map(customer => {
						customer.lastUpdate = GraphQLDateTime.parseValue(customer.lastUpdate);
						customer.addressId.lastUpdate = GraphQLDateTime.parseValue(customer.addressId.lastUpdate);
						customer.addressId.cityId.lastUpdate = GraphQLDateTime.parseValue(customer.addressId.cityId.lastUpdate);
						return customer;
					})
					payment.staffId.storeId.addressId.lastUpdate = GraphQLDateTime.parseValue(payment.staffId.storeId.addressId.lastUpdate);
					payment.staffId.storeId.addressId.cityId.lastUpdate = GraphQLDateTime.parseValue(payment.staffId.storeId.addressId.cityId.lastUpdate);
					payment.staffId.storeId.addressId.customer = payment.staffId.storeId.addressId.customer.map(customer => {
						customer.lastUpdate = GraphQLDateTime.parseValue(customer.lastUpdate);
						return customer;
					})
					if (payment.staffId.managerStore != null) {
						payment.staffId.managerStore.lastUpdate = GraphQLDateTime.parseValue(payment.staffId.managerStore.lastUpdate);
						payment.staffId.managerStore.customer = payment.staffId.managerStore.customer.map(customer => {
							customer.lastUpdate = GraphQLDateTime.parseValue(customer.lastUpdate);
							customer.addressId.lastUpdate = GraphQLDateTime.parseValue(customer.addressId.lastUpdate);
							customer.addressId.cityId.lastUpdate = GraphQLDateTime.parseValue(customer.addressId.cityId.lastUpdate);
							return customer;
						})
						payment.staffId.managerStore.addressId.lastUpdate = GraphQLDateTime.parseValue(payment.staffId.managerStore.addressId.lastUpdate);
						payment.staffId.managerStore.addressId.cityId.lastUpdate = GraphQLDateTime.parseValue(payment.staffId.managerStore.addressId.cityId.lastUpdate);
						payment.staffId.managerStore.addressId.customer = payment.staffId.managerStore.addressId.customer.map(customer => {
							customer.lastUpdate = GraphQLDateTime.parseValue(customer.lastUpdate);
							return customer;
						})
					}
					return payment;
				})
				rental.customerId.lastUpdate = GraphQLDateTime.parseValue(rental.customerId.lastUpdate);
				rental.customerId.addressId.lastUpdate = GraphQLDateTime.parseValue(rental.customerId.addressId.lastUpdate);
				rental.customerId.addressId.cityId.lastUpdate = GraphQLDateTime.parseValue(rental.customerId.addressId.cityId.lastUpdate);
				rental.customerId.addressId.staff = rental.customerId.addressId.staff.map(staff => {
					staff.picture = GraphQLBlob.parseValue(staff.picture);
					staff.lastUpdate = GraphQLDateTime.parseValue(staff.lastUpdate);
					staff.payment = staff.payment.map(payment => {
						payment.lastUpdate = GraphQLDateTime.parseValue(payment.lastUpdate);
						return payment;
					})
					staff.storeId.lastUpdate = GraphQLDateTime.parseValue(staff.storeId.lastUpdate);
					if (staff.managerStore != null) {
						staff.managerStore.lastUpdate = GraphQLDateTime.parseValue(staff.managerStore.lastUpdate);
					}
					return staff;
				})
				rental.customerId.addressId.store = rental.customerId.addressId.store.map(store => {
					store.lastUpdate = GraphQLDateTime.parseValue(store.lastUpdate);
					store.staff = store.staff.map(staff => {
						staff.picture = GraphQLBlob.parseValue(staff.picture);
						staff.lastUpdate = GraphQLDateTime.parseValue(staff.lastUpdate);
						staff.payment = staff.payment.map(payment => {
							payment.lastUpdate = GraphQLDateTime.parseValue(payment.lastUpdate);
							return payment;
						})
						return staff;
					})
					if (store.managerStaffId != null) {
						store.managerStaffId.picture = GraphQLBlob.parseValue(store.managerStaffId.picture);
						store.managerStaffId.lastUpdate = GraphQLDateTime.parseValue(store.managerStaffId.lastUpdate);
						store.managerStaffId.payment = store.managerStaffId.payment.map(payment => {
							payment.lastUpdate = GraphQLDateTime.parseValue(payment.lastUpdate);
							return payment;
						})
					}
					return store;
				})
				rental.customerId.storeId.lastUpdate = GraphQLDateTime.parseValue(rental.customerId.storeId.lastUpdate);
				rental.customerId.storeId.staff = rental.customerId.storeId.staff.map(staff => {
					staff.picture = GraphQLBlob.parseValue(staff.picture);
					staff.lastUpdate = GraphQLDateTime.parseValue(staff.lastUpdate);
					staff.payment = staff.payment.map(payment => {
						payment.lastUpdate = GraphQLDateTime.parseValue(payment.lastUpdate);
						return payment;
					})
					staff.addressId.lastUpdate = GraphQLDateTime.parseValue(staff.addressId.lastUpdate);
					staff.addressId.cityId.lastUpdate = GraphQLDateTime.parseValue(staff.addressId.cityId.lastUpdate);
					return staff;
				})
				rental.customerId.storeId.addressId.lastUpdate = GraphQLDateTime.parseValue(rental.customerId.storeId.addressId.lastUpdate);
				rental.customerId.storeId.addressId.cityId.lastUpdate = GraphQLDateTime.parseValue(rental.customerId.storeId.addressId.cityId.lastUpdate);
				rental.customerId.storeId.addressId.staff = rental.customerId.storeId.addressId.staff.map(staff => {
					staff.picture = GraphQLBlob.parseValue(staff.picture);
					staff.lastUpdate = GraphQLDateTime.parseValue(staff.lastUpdate);
					staff.payment = staff.payment.map(payment => {
						payment.lastUpdate = GraphQLDateTime.parseValue(payment.lastUpdate);
						return payment;
					})
					return staff;
				})
				if (rental.customerId.storeId.managerStaffId != null) {
					rental.customerId.storeId.managerStaffId.picture = GraphQLBlob.parseValue(rental.customerId.storeId.managerStaffId.picture);
					rental.customerId.storeId.managerStaffId.lastUpdate = GraphQLDateTime.parseValue(rental.customerId.storeId.managerStaffId.lastUpdate);
					rental.customerId.storeId.managerStaffId.payment = rental.customerId.storeId.managerStaffId.payment.map(payment => {
						payment.lastUpdate = GraphQLDateTime.parseValue(payment.lastUpdate);
						return payment;
					})
					rental.customerId.storeId.managerStaffId.addressId.lastUpdate = GraphQLDateTime.parseValue(rental.customerId.storeId.managerStaffId.addressId.lastUpdate);
					rental.customerId.storeId.managerStaffId.addressId.cityId.lastUpdate = GraphQLDateTime.parseValue(rental.customerId.storeId.managerStaffId.addressId.cityId.lastUpdate);
				}
				rental.customerId.payment = rental.customerId.payment.map(payment => {
					payment.lastUpdate = GraphQLDateTime.parseValue(payment.lastUpdate);
					payment.staffId.picture = GraphQLBlob.parseValue(payment.staffId.picture);
					payment.staffId.lastUpdate = GraphQLDateTime.parseValue(payment.staffId.lastUpdate);
					payment.staffId.addressId.lastUpdate = GraphQLDateTime.parseValue(payment.staffId.addressId.lastUpdate);
					payment.staffId.addressId.cityId.lastUpdate = GraphQLDateTime.parseValue(payment.staffId.addressId.cityId.lastUpdate);
					payment.staffId.addressId.store = payment.staffId.addressId.store.map(store => {
						store.lastUpdate = GraphQLDateTime.parseValue(store.lastUpdate);
						return store;
					})
					payment.staffId.storeId.lastUpdate = GraphQLDateTime.parseValue(payment.staffId.storeId.lastUpdate);
					payment.staffId.storeId.addressId.lastUpdate = GraphQLDateTime.parseValue(payment.staffId.storeId.addressId.lastUpdate);
					payment.staffId.storeId.addressId.cityId.lastUpdate = GraphQLDateTime.parseValue(payment.staffId.storeId.addressId.cityId.lastUpdate);
					if (payment.staffId.managerStore != null) {
						payment.staffId.managerStore.lastUpdate = GraphQLDateTime.parseValue(payment.staffId.managerStore.lastUpdate);
						payment.staffId.managerStore.addressId.lastUpdate = GraphQLDateTime.parseValue(payment.staffId.managerStore.addressId.lastUpdate);
						payment.staffId.managerStore.addressId.cityId.lastUpdate = GraphQLDateTime.parseValue(payment.staffId.managerStore.addressId.cityId.lastUpdate);
					}
					return payment;
				})
				rental.staffId.picture = GraphQLBlob.parseValue(rental.staffId.picture);
				rental.staffId.lastUpdate = GraphQLDateTime.parseValue(rental.staffId.lastUpdate);
				rental.staffId.payment = rental.staffId.payment.map(payment => {
					payment.lastUpdate = GraphQLDateTime.parseValue(payment.lastUpdate);
					payment.customerId.lastUpdate = GraphQLDateTime.parseValue(payment.customerId.lastUpdate);
					payment.customerId.addressId.lastUpdate = GraphQLDateTime.parseValue(payment.customerId.addressId.lastUpdate);
					payment.customerId.addressId.cityId.lastUpdate = GraphQLDateTime.parseValue(payment.customerId.addressId.cityId.lastUpdate);
					payment.customerId.addressId.store = payment.customerId.addressId.store.map(store => {
						store.lastUpdate = GraphQLDateTime.parseValue(store.lastUpdate);
						return store;
					})
					payment.customerId.storeId.lastUpdate = GraphQLDateTime.parseValue(payment.customerId.storeId.lastUpdate);
					payment.customerId.storeId.addressId.lastUpdate = GraphQLDateTime.parseValue(payment.customerId.storeId.addressId.lastUpdate);
					payment.customerId.storeId.addressId.cityId.lastUpdate = GraphQLDateTime.parseValue(payment.customerId.storeId.addressId.cityId.lastUpdate);
					return payment;
				})
				rental.staffId.addressId.lastUpdate = GraphQLDateTime.parseValue(rental.staffId.addressId.lastUpdate);
				rental.staffId.addressId.cityId.lastUpdate = GraphQLDateTime.parseValue(rental.staffId.addressId.cityId.lastUpdate);
				rental.staffId.addressId.customer = rental.staffId.addressId.customer.map(customer => {
					customer.lastUpdate = GraphQLDateTime.parseValue(customer.lastUpdate);
					customer.storeId.lastUpdate = GraphQLDateTime.parseValue(customer.storeId.lastUpdate);
					customer.payment = customer.payment.map(payment => {
						payment.lastUpdate = GraphQLDateTime.parseValue(payment.lastUpdate);
						return payment;
					})
					return customer;
				})
				rental.staffId.addressId.store = rental.staffId.addressId.store.map(store => {
					store.lastUpdate = GraphQLDateTime.parseValue(store.lastUpdate);
					store.customer = store.customer.map(customer => {
						customer.lastUpdate = GraphQLDateTime.parseValue(customer.lastUpdate);
						customer.payment = customer.payment.map(payment => {
							payment.lastUpdate = GraphQLDateTime.parseValue(payment.lastUpdate);
							return payment;
						})
						return customer;
					})
					return store;
				})
				rental.staffId.storeId.lastUpdate = GraphQLDateTime.parseValue(rental.staffId.storeId.lastUpdate);
				rental.staffId.storeId.customer = rental.staffId.storeId.customer.map(customer => {
					customer.lastUpdate = GraphQLDateTime.parseValue(customer.lastUpdate);
					customer.addressId.lastUpdate = GraphQLDateTime.parseValue(customer.addressId.lastUpdate);
					customer.addressId.cityId.lastUpdate = GraphQLDateTime.parseValue(customer.addressId.cityId.lastUpdate);
					customer.payment = customer.payment.map(payment => {
						payment.lastUpdate = GraphQLDateTime.parseValue(payment.lastUpdate);
						return payment;
					})
					return customer;
				})
				rental.staffId.storeId.addressId.lastUpdate = GraphQLDateTime.parseValue(rental.staffId.storeId.addressId.lastUpdate);
				rental.staffId.storeId.addressId.cityId.lastUpdate = GraphQLDateTime.parseValue(rental.staffId.storeId.addressId.cityId.lastUpdate);
				rental.staffId.storeId.addressId.customer = rental.staffId.storeId.addressId.customer.map(customer => {
					customer.lastUpdate = GraphQLDateTime.parseValue(customer.lastUpdate);
					customer.payment = customer.payment.map(payment => {
						payment.lastUpdate = GraphQLDateTime.parseValue(payment.lastUpdate);
						return payment;
					})
					return customer;
				})
				if (rental.staffId.managerStore != null) {
					rental.staffId.managerStore.lastUpdate = GraphQLDateTime.parseValue(rental.staffId.managerStore.lastUpdate);
					rental.staffId.managerStore.customer = rental.staffId.managerStore.customer.map(customer => {
						customer.lastUpdate = GraphQLDateTime.parseValue(customer.lastUpdate);
						customer.addressId.lastUpdate = GraphQLDateTime.parseValue(customer.addressId.lastUpdate);
						customer.addressId.cityId.lastUpdate = GraphQLDateTime.parseValue(customer.addressId.cityId.lastUpdate);
						customer.payment = customer.payment.map(payment => {
							payment.lastUpdate = GraphQLDateTime.parseValue(payment.lastUpdate);
							return payment;
						})
						return customer;
					})
					rental.staffId.managerStore.addressId.lastUpdate = GraphQLDateTime.parseValue(rental.staffId.managerStore.addressId.lastUpdate);
					rental.staffId.managerStore.addressId.cityId.lastUpdate = GraphQLDateTime.parseValue(rental.staffId.managerStore.addressId.cityId.lastUpdate);
					rental.staffId.managerStore.addressId.customer = rental.staffId.managerStore.addressId.customer.map(customer => {
						customer.lastUpdate = GraphQLDateTime.parseValue(customer.lastUpdate);
						customer.payment = customer.payment.map(payment => {
							payment.lastUpdate = GraphQLDateTime.parseValue(payment.lastUpdate);
							return payment;
						})
						return customer;
					})
				}
				return rental;
			})
			return inventory;
		})
		return film;
	})

	return language;
}

export function decodePayment(args: Payment): Payment {
	const payment: any = cloneDeep(args);

	payment.lastUpdate = GraphQLDateTime.parseValue(payment.lastUpdate);
	payment.customerId.lastUpdate = GraphQLDateTime.parseValue(payment.customerId.lastUpdate);
	payment.customerId.addressId.lastUpdate = GraphQLDateTime.parseValue(payment.customerId.addressId.lastUpdate);
	payment.customerId.addressId.cityId.lastUpdate = GraphQLDateTime.parseValue(payment.customerId.addressId.cityId.lastUpdate);
	payment.customerId.addressId.staff = payment.customerId.addressId.staff.map(staff => {
		staff.picture = GraphQLBlob.parseValue(staff.picture);
		staff.lastUpdate = GraphQLDateTime.parseValue(staff.lastUpdate);
		staff.rental = staff.rental.map(rental => {
			rental.lastUpdate = GraphQLDateTime.parseValue(rental.lastUpdate);
			rental.inventoryId.lastUpdate = GraphQLDateTime.parseValue(rental.inventoryId.lastUpdate);
			rental.inventoryId.filmId.description = GraphQLBlob.parseValue(rental.inventoryId.filmId.description);
			rental.inventoryId.filmId.lastUpdate = GraphQLDateTime.parseValue(rental.inventoryId.filmId.lastUpdate);
			rental.inventoryId.filmId.languageId.lastUpdate = GraphQLDateTime.parseValue(rental.inventoryId.filmId.languageId.lastUpdate);
			if (rental.inventoryId.filmId.originalLanguageId != null) {
				rental.inventoryId.filmId.originalLanguageId.lastUpdate = GraphQLDateTime.parseValue(rental.inventoryId.filmId.originalLanguageId.lastUpdate);
			}
			rental.inventoryId.filmId.filmActor = rental.inventoryId.filmId.filmActor.map(filmActor => {
				filmActor.lastUpdate = GraphQLDateTime.parseValue(filmActor.lastUpdate);
				filmActor.actorId.lastUpdate = GraphQLDateTime.parseValue(filmActor.actorId.lastUpdate);
				return filmActor;
			})
			rental.inventoryId.filmId.filmCategory = rental.inventoryId.filmId.filmCategory.map(filmCategory => {
				filmCategory.lastUpdate = GraphQLDateTime.parseValue(filmCategory.lastUpdate);
				filmCategory.categoryId.lastUpdate = GraphQLDateTime.parseValue(filmCategory.categoryId.lastUpdate);
				return filmCategory;
			})
			rental.inventoryId.storeId.lastUpdate = GraphQLDateTime.parseValue(rental.inventoryId.storeId.lastUpdate);
			return rental;
		})
		staff.storeId.lastUpdate = GraphQLDateTime.parseValue(staff.storeId.lastUpdate);
		staff.storeId.inventory = staff.storeId.inventory.map(inventory => {
			inventory.lastUpdate = GraphQLDateTime.parseValue(inventory.lastUpdate);
			inventory.filmId.description = GraphQLBlob.parseValue(inventory.filmId.description);
			inventory.filmId.lastUpdate = GraphQLDateTime.parseValue(inventory.filmId.lastUpdate);
			inventory.filmId.languageId.lastUpdate = GraphQLDateTime.parseValue(inventory.filmId.languageId.lastUpdate);
			if (inventory.filmId.originalLanguageId != null) {
				inventory.filmId.originalLanguageId.lastUpdate = GraphQLDateTime.parseValue(inventory.filmId.originalLanguageId.lastUpdate);
			}
			inventory.filmId.filmActor = inventory.filmId.filmActor.map(filmActor => {
				filmActor.lastUpdate = GraphQLDateTime.parseValue(filmActor.lastUpdate);
				filmActor.actorId.lastUpdate = GraphQLDateTime.parseValue(filmActor.actorId.lastUpdate);
				return filmActor;
			})
			inventory.filmId.filmCategory = inventory.filmId.filmCategory.map(filmCategory => {
				filmCategory.lastUpdate = GraphQLDateTime.parseValue(filmCategory.lastUpdate);
				filmCategory.categoryId.lastUpdate = GraphQLDateTime.parseValue(filmCategory.categoryId.lastUpdate);
				return filmCategory;
			})
			inventory.rental = inventory.rental.map(rental => {
				rental.lastUpdate = GraphQLDateTime.parseValue(rental.lastUpdate);
				return rental;
			})
			return inventory;
		})
		if (staff.managerStore != null) {
			staff.managerStore.lastUpdate = GraphQLDateTime.parseValue(staff.managerStore.lastUpdate);
			staff.managerStore.inventory = staff.managerStore.inventory.map(inventory => {
				inventory.lastUpdate = GraphQLDateTime.parseValue(inventory.lastUpdate);
				inventory.filmId.description = GraphQLBlob.parseValue(inventory.filmId.description);
				inventory.filmId.lastUpdate = GraphQLDateTime.parseValue(inventory.filmId.lastUpdate);
				inventory.filmId.languageId.lastUpdate = GraphQLDateTime.parseValue(inventory.filmId.languageId.lastUpdate);
				if (inventory.filmId.originalLanguageId != null) {
					inventory.filmId.originalLanguageId.lastUpdate = GraphQLDateTime.parseValue(inventory.filmId.originalLanguageId.lastUpdate);
				}
				inventory.filmId.filmActor = inventory.filmId.filmActor.map(filmActor => {
					filmActor.lastUpdate = GraphQLDateTime.parseValue(filmActor.lastUpdate);
					filmActor.actorId.lastUpdate = GraphQLDateTime.parseValue(filmActor.actorId.lastUpdate);
					return filmActor;
				})
				inventory.filmId.filmCategory = inventory.filmId.filmCategory.map(filmCategory => {
					filmCategory.lastUpdate = GraphQLDateTime.parseValue(filmCategory.lastUpdate);
					filmCategory.categoryId.lastUpdate = GraphQLDateTime.parseValue(filmCategory.categoryId.lastUpdate);
					return filmCategory;
				})
				inventory.rental = inventory.rental.map(rental => {
					rental.lastUpdate = GraphQLDateTime.parseValue(rental.lastUpdate);
					return rental;
				})
				return inventory;
			})
		}
		return staff;
	})
	payment.customerId.addressId.store = payment.customerId.addressId.store.map(store => {
		store.lastUpdate = GraphQLDateTime.parseValue(store.lastUpdate);
		store.inventory = store.inventory.map(inventory => {
			inventory.lastUpdate = GraphQLDateTime.parseValue(inventory.lastUpdate);
			inventory.filmId.description = GraphQLBlob.parseValue(inventory.filmId.description);
			inventory.filmId.lastUpdate = GraphQLDateTime.parseValue(inventory.filmId.lastUpdate);
			inventory.filmId.languageId.lastUpdate = GraphQLDateTime.parseValue(inventory.filmId.languageId.lastUpdate);
			if (inventory.filmId.originalLanguageId != null) {
				inventory.filmId.originalLanguageId.lastUpdate = GraphQLDateTime.parseValue(inventory.filmId.originalLanguageId.lastUpdate);
			}
			inventory.filmId.filmActor = inventory.filmId.filmActor.map(filmActor => {
				filmActor.lastUpdate = GraphQLDateTime.parseValue(filmActor.lastUpdate);
				filmActor.actorId.lastUpdate = GraphQLDateTime.parseValue(filmActor.actorId.lastUpdate);
				return filmActor;
			})
			inventory.filmId.filmCategory = inventory.filmId.filmCategory.map(filmCategory => {
				filmCategory.lastUpdate = GraphQLDateTime.parseValue(filmCategory.lastUpdate);
				filmCategory.categoryId.lastUpdate = GraphQLDateTime.parseValue(filmCategory.categoryId.lastUpdate);
				return filmCategory;
			})
			inventory.rental = inventory.rental.map(rental => {
				rental.lastUpdate = GraphQLDateTime.parseValue(rental.lastUpdate);
				rental.staffId.picture = GraphQLBlob.parseValue(rental.staffId.picture);
				rental.staffId.lastUpdate = GraphQLDateTime.parseValue(rental.staffId.lastUpdate);
				return rental;
			})
			return inventory;
		})
		store.staff = store.staff.map(staff => {
			staff.picture = GraphQLBlob.parseValue(staff.picture);
			staff.lastUpdate = GraphQLDateTime.parseValue(staff.lastUpdate);
			staff.rental = staff.rental.map(rental => {
				rental.lastUpdate = GraphQLDateTime.parseValue(rental.lastUpdate);
				rental.inventoryId.lastUpdate = GraphQLDateTime.parseValue(rental.inventoryId.lastUpdate);
				rental.inventoryId.filmId.description = GraphQLBlob.parseValue(rental.inventoryId.filmId.description);
				rental.inventoryId.filmId.lastUpdate = GraphQLDateTime.parseValue(rental.inventoryId.filmId.lastUpdate);
				rental.inventoryId.filmId.languageId.lastUpdate = GraphQLDateTime.parseValue(rental.inventoryId.filmId.languageId.lastUpdate);
				if (rental.inventoryId.filmId.originalLanguageId != null) {
					rental.inventoryId.filmId.originalLanguageId.lastUpdate = GraphQLDateTime.parseValue(rental.inventoryId.filmId.originalLanguageId.lastUpdate);
				}
				rental.inventoryId.filmId.filmActor = rental.inventoryId.filmId.filmActor.map(filmActor => {
					filmActor.lastUpdate = GraphQLDateTime.parseValue(filmActor.lastUpdate);
					filmActor.actorId.lastUpdate = GraphQLDateTime.parseValue(filmActor.actorId.lastUpdate);
					return filmActor;
				})
				rental.inventoryId.filmId.filmCategory = rental.inventoryId.filmId.filmCategory.map(filmCategory => {
					filmCategory.lastUpdate = GraphQLDateTime.parseValue(filmCategory.lastUpdate);
					filmCategory.categoryId.lastUpdate = GraphQLDateTime.parseValue(filmCategory.categoryId.lastUpdate);
					return filmCategory;
				})
				return rental;
			})
			return staff;
		})
		if (store.managerStaffId != null) {
			store.managerStaffId.picture = GraphQLBlob.parseValue(store.managerStaffId.picture);
			store.managerStaffId.lastUpdate = GraphQLDateTime.parseValue(store.managerStaffId.lastUpdate);
			store.managerStaffId.rental = store.managerStaffId.rental.map(rental => {
				rental.lastUpdate = GraphQLDateTime.parseValue(rental.lastUpdate);
				rental.inventoryId.lastUpdate = GraphQLDateTime.parseValue(rental.inventoryId.lastUpdate);
				rental.inventoryId.filmId.description = GraphQLBlob.parseValue(rental.inventoryId.filmId.description);
				rental.inventoryId.filmId.lastUpdate = GraphQLDateTime.parseValue(rental.inventoryId.filmId.lastUpdate);
				rental.inventoryId.filmId.languageId.lastUpdate = GraphQLDateTime.parseValue(rental.inventoryId.filmId.languageId.lastUpdate);
				if (rental.inventoryId.filmId.originalLanguageId != null) {
					rental.inventoryId.filmId.originalLanguageId.lastUpdate = GraphQLDateTime.parseValue(rental.inventoryId.filmId.originalLanguageId.lastUpdate);
				}
				rental.inventoryId.filmId.filmActor = rental.inventoryId.filmId.filmActor.map(filmActor => {
					filmActor.lastUpdate = GraphQLDateTime.parseValue(filmActor.lastUpdate);
					filmActor.actorId.lastUpdate = GraphQLDateTime.parseValue(filmActor.actorId.lastUpdate);
					return filmActor;
				})
				rental.inventoryId.filmId.filmCategory = rental.inventoryId.filmId.filmCategory.map(filmCategory => {
					filmCategory.lastUpdate = GraphQLDateTime.parseValue(filmCategory.lastUpdate);
					filmCategory.categoryId.lastUpdate = GraphQLDateTime.parseValue(filmCategory.categoryId.lastUpdate);
					return filmCategory;
				})
				return rental;
			})
		}
		return store;
	})
	payment.customerId.storeId.lastUpdate = GraphQLDateTime.parseValue(payment.customerId.storeId.lastUpdate);
	payment.customerId.storeId.inventory = payment.customerId.storeId.inventory.map(inventory => {
		inventory.lastUpdate = GraphQLDateTime.parseValue(inventory.lastUpdate);
		inventory.filmId.description = GraphQLBlob.parseValue(inventory.filmId.description);
		inventory.filmId.lastUpdate = GraphQLDateTime.parseValue(inventory.filmId.lastUpdate);
		inventory.filmId.languageId.lastUpdate = GraphQLDateTime.parseValue(inventory.filmId.languageId.lastUpdate);
		if (inventory.filmId.originalLanguageId != null) {
			inventory.filmId.originalLanguageId.lastUpdate = GraphQLDateTime.parseValue(inventory.filmId.originalLanguageId.lastUpdate);
		}
		inventory.filmId.filmActor = inventory.filmId.filmActor.map(filmActor => {
			filmActor.lastUpdate = GraphQLDateTime.parseValue(filmActor.lastUpdate);
			filmActor.actorId.lastUpdate = GraphQLDateTime.parseValue(filmActor.actorId.lastUpdate);
			return filmActor;
		})
		inventory.filmId.filmCategory = inventory.filmId.filmCategory.map(filmCategory => {
			filmCategory.lastUpdate = GraphQLDateTime.parseValue(filmCategory.lastUpdate);
			filmCategory.categoryId.lastUpdate = GraphQLDateTime.parseValue(filmCategory.categoryId.lastUpdate);
			return filmCategory;
		})
		inventory.rental = inventory.rental.map(rental => {
			rental.lastUpdate = GraphQLDateTime.parseValue(rental.lastUpdate);
			rental.staffId.picture = GraphQLBlob.parseValue(rental.staffId.picture);
			rental.staffId.lastUpdate = GraphQLDateTime.parseValue(rental.staffId.lastUpdate);
			rental.staffId.addressId.lastUpdate = GraphQLDateTime.parseValue(rental.staffId.addressId.lastUpdate);
			rental.staffId.addressId.cityId.lastUpdate = GraphQLDateTime.parseValue(rental.staffId.addressId.cityId.lastUpdate);
			return rental;
		})
		return inventory;
	})
	payment.customerId.storeId.staff = payment.customerId.storeId.staff.map(staff => {
		staff.picture = GraphQLBlob.parseValue(staff.picture);
		staff.lastUpdate = GraphQLDateTime.parseValue(staff.lastUpdate);
		staff.rental = staff.rental.map(rental => {
			rental.lastUpdate = GraphQLDateTime.parseValue(rental.lastUpdate);
			rental.inventoryId.lastUpdate = GraphQLDateTime.parseValue(rental.inventoryId.lastUpdate);
			rental.inventoryId.filmId.description = GraphQLBlob.parseValue(rental.inventoryId.filmId.description);
			rental.inventoryId.filmId.lastUpdate = GraphQLDateTime.parseValue(rental.inventoryId.filmId.lastUpdate);
			rental.inventoryId.filmId.languageId.lastUpdate = GraphQLDateTime.parseValue(rental.inventoryId.filmId.languageId.lastUpdate);
			if (rental.inventoryId.filmId.originalLanguageId != null) {
				rental.inventoryId.filmId.originalLanguageId.lastUpdate = GraphQLDateTime.parseValue(rental.inventoryId.filmId.originalLanguageId.lastUpdate);
			}
			rental.inventoryId.filmId.filmActor = rental.inventoryId.filmId.filmActor.map(filmActor => {
				filmActor.lastUpdate = GraphQLDateTime.parseValue(filmActor.lastUpdate);
				filmActor.actorId.lastUpdate = GraphQLDateTime.parseValue(filmActor.actorId.lastUpdate);
				return filmActor;
			})
			rental.inventoryId.filmId.filmCategory = rental.inventoryId.filmId.filmCategory.map(filmCategory => {
				filmCategory.lastUpdate = GraphQLDateTime.parseValue(filmCategory.lastUpdate);
				filmCategory.categoryId.lastUpdate = GraphQLDateTime.parseValue(filmCategory.categoryId.lastUpdate);
				return filmCategory;
			})
			return rental;
		})
		staff.addressId.lastUpdate = GraphQLDateTime.parseValue(staff.addressId.lastUpdate);
		staff.addressId.cityId.lastUpdate = GraphQLDateTime.parseValue(staff.addressId.cityId.lastUpdate);
		return staff;
	})
	payment.customerId.storeId.addressId.lastUpdate = GraphQLDateTime.parseValue(payment.customerId.storeId.addressId.lastUpdate);
	payment.customerId.storeId.addressId.cityId.lastUpdate = GraphQLDateTime.parseValue(payment.customerId.storeId.addressId.cityId.lastUpdate);
	payment.customerId.storeId.addressId.staff = payment.customerId.storeId.addressId.staff.map(staff => {
		staff.picture = GraphQLBlob.parseValue(staff.picture);
		staff.lastUpdate = GraphQLDateTime.parseValue(staff.lastUpdate);
		staff.rental = staff.rental.map(rental => {
			rental.lastUpdate = GraphQLDateTime.parseValue(rental.lastUpdate);
			rental.inventoryId.lastUpdate = GraphQLDateTime.parseValue(rental.inventoryId.lastUpdate);
			rental.inventoryId.filmId.description = GraphQLBlob.parseValue(rental.inventoryId.filmId.description);
			rental.inventoryId.filmId.lastUpdate = GraphQLDateTime.parseValue(rental.inventoryId.filmId.lastUpdate);
			rental.inventoryId.filmId.languageId.lastUpdate = GraphQLDateTime.parseValue(rental.inventoryId.filmId.languageId.lastUpdate);
			if (rental.inventoryId.filmId.originalLanguageId != null) {
				rental.inventoryId.filmId.originalLanguageId.lastUpdate = GraphQLDateTime.parseValue(rental.inventoryId.filmId.originalLanguageId.lastUpdate);
			}
			rental.inventoryId.filmId.filmActor = rental.inventoryId.filmId.filmActor.map(filmActor => {
				filmActor.lastUpdate = GraphQLDateTime.parseValue(filmActor.lastUpdate);
				filmActor.actorId.lastUpdate = GraphQLDateTime.parseValue(filmActor.actorId.lastUpdate);
				return filmActor;
			})
			rental.inventoryId.filmId.filmCategory = rental.inventoryId.filmId.filmCategory.map(filmCategory => {
				filmCategory.lastUpdate = GraphQLDateTime.parseValue(filmCategory.lastUpdate);
				filmCategory.categoryId.lastUpdate = GraphQLDateTime.parseValue(filmCategory.categoryId.lastUpdate);
				return filmCategory;
			})
			return rental;
		})
		return staff;
	})
	if (payment.customerId.storeId.managerStaffId != null) {
		payment.customerId.storeId.managerStaffId.picture = GraphQLBlob.parseValue(payment.customerId.storeId.managerStaffId.picture);
		payment.customerId.storeId.managerStaffId.lastUpdate = GraphQLDateTime.parseValue(payment.customerId.storeId.managerStaffId.lastUpdate);
		payment.customerId.storeId.managerStaffId.rental = payment.customerId.storeId.managerStaffId.rental.map(rental => {
			rental.lastUpdate = GraphQLDateTime.parseValue(rental.lastUpdate);
			rental.inventoryId.lastUpdate = GraphQLDateTime.parseValue(rental.inventoryId.lastUpdate);
			rental.inventoryId.filmId.description = GraphQLBlob.parseValue(rental.inventoryId.filmId.description);
			rental.inventoryId.filmId.lastUpdate = GraphQLDateTime.parseValue(rental.inventoryId.filmId.lastUpdate);
			rental.inventoryId.filmId.languageId.lastUpdate = GraphQLDateTime.parseValue(rental.inventoryId.filmId.languageId.lastUpdate);
			if (rental.inventoryId.filmId.originalLanguageId != null) {
				rental.inventoryId.filmId.originalLanguageId.lastUpdate = GraphQLDateTime.parseValue(rental.inventoryId.filmId.originalLanguageId.lastUpdate);
			}
			rental.inventoryId.filmId.filmActor = rental.inventoryId.filmId.filmActor.map(filmActor => {
				filmActor.lastUpdate = GraphQLDateTime.parseValue(filmActor.lastUpdate);
				filmActor.actorId.lastUpdate = GraphQLDateTime.parseValue(filmActor.actorId.lastUpdate);
				return filmActor;
			})
			rental.inventoryId.filmId.filmCategory = rental.inventoryId.filmId.filmCategory.map(filmCategory => {
				filmCategory.lastUpdate = GraphQLDateTime.parseValue(filmCategory.lastUpdate);
				filmCategory.categoryId.lastUpdate = GraphQLDateTime.parseValue(filmCategory.categoryId.lastUpdate);
				return filmCategory;
			})
			return rental;
		})
		payment.customerId.storeId.managerStaffId.addressId.lastUpdate = GraphQLDateTime.parseValue(payment.customerId.storeId.managerStaffId.addressId.lastUpdate);
		payment.customerId.storeId.managerStaffId.addressId.cityId.lastUpdate = GraphQLDateTime.parseValue(payment.customerId.storeId.managerStaffId.addressId.cityId.lastUpdate);
	}
	payment.customerId.rental = payment.customerId.rental.map(rental => {
		rental.lastUpdate = GraphQLDateTime.parseValue(rental.lastUpdate);
		rental.inventoryId.lastUpdate = GraphQLDateTime.parseValue(rental.inventoryId.lastUpdate);
		rental.inventoryId.filmId.description = GraphQLBlob.parseValue(rental.inventoryId.filmId.description);
		rental.inventoryId.filmId.lastUpdate = GraphQLDateTime.parseValue(rental.inventoryId.filmId.lastUpdate);
		rental.inventoryId.filmId.languageId.lastUpdate = GraphQLDateTime.parseValue(rental.inventoryId.filmId.languageId.lastUpdate);
		if (rental.inventoryId.filmId.originalLanguageId != null) {
			rental.inventoryId.filmId.originalLanguageId.lastUpdate = GraphQLDateTime.parseValue(rental.inventoryId.filmId.originalLanguageId.lastUpdate);
		}
		rental.inventoryId.filmId.filmActor = rental.inventoryId.filmId.filmActor.map(filmActor => {
			filmActor.lastUpdate = GraphQLDateTime.parseValue(filmActor.lastUpdate);
			filmActor.actorId.lastUpdate = GraphQLDateTime.parseValue(filmActor.actorId.lastUpdate);
			return filmActor;
		})
		rental.inventoryId.filmId.filmCategory = rental.inventoryId.filmId.filmCategory.map(filmCategory => {
			filmCategory.lastUpdate = GraphQLDateTime.parseValue(filmCategory.lastUpdate);
			filmCategory.categoryId.lastUpdate = GraphQLDateTime.parseValue(filmCategory.categoryId.lastUpdate);
			return filmCategory;
		})
		rental.inventoryId.storeId.lastUpdate = GraphQLDateTime.parseValue(rental.inventoryId.storeId.lastUpdate);
		rental.inventoryId.storeId.staff = rental.inventoryId.storeId.staff.map(staff => {
			staff.picture = GraphQLBlob.parseValue(staff.picture);
			staff.lastUpdate = GraphQLDateTime.parseValue(staff.lastUpdate);
			staff.addressId.lastUpdate = GraphQLDateTime.parseValue(staff.addressId.lastUpdate);
			staff.addressId.cityId.lastUpdate = GraphQLDateTime.parseValue(staff.addressId.cityId.lastUpdate);
			return staff;
		})
		rental.inventoryId.storeId.addressId.lastUpdate = GraphQLDateTime.parseValue(rental.inventoryId.storeId.addressId.lastUpdate);
		rental.inventoryId.storeId.addressId.cityId.lastUpdate = GraphQLDateTime.parseValue(rental.inventoryId.storeId.addressId.cityId.lastUpdate);
		rental.inventoryId.storeId.addressId.staff = rental.inventoryId.storeId.addressId.staff.map(staff => {
			staff.picture = GraphQLBlob.parseValue(staff.picture);
			staff.lastUpdate = GraphQLDateTime.parseValue(staff.lastUpdate);
			return staff;
		})
		if (rental.inventoryId.storeId.managerStaffId != null) {
			rental.inventoryId.storeId.managerStaffId.picture = GraphQLBlob.parseValue(rental.inventoryId.storeId.managerStaffId.picture);
			rental.inventoryId.storeId.managerStaffId.lastUpdate = GraphQLDateTime.parseValue(rental.inventoryId.storeId.managerStaffId.lastUpdate);
			rental.inventoryId.storeId.managerStaffId.addressId.lastUpdate = GraphQLDateTime.parseValue(rental.inventoryId.storeId.managerStaffId.addressId.lastUpdate);
			rental.inventoryId.storeId.managerStaffId.addressId.cityId.lastUpdate = GraphQLDateTime.parseValue(rental.inventoryId.storeId.managerStaffId.addressId.cityId.lastUpdate);
		}
		rental.staffId.picture = GraphQLBlob.parseValue(rental.staffId.picture);
		rental.staffId.lastUpdate = GraphQLDateTime.parseValue(rental.staffId.lastUpdate);
		rental.staffId.addressId.lastUpdate = GraphQLDateTime.parseValue(rental.staffId.addressId.lastUpdate);
		rental.staffId.addressId.cityId.lastUpdate = GraphQLDateTime.parseValue(rental.staffId.addressId.cityId.lastUpdate);
		rental.staffId.addressId.store = rental.staffId.addressId.store.map(store => {
			store.lastUpdate = GraphQLDateTime.parseValue(store.lastUpdate);
			store.inventory = store.inventory.map(inventory => {
				inventory.lastUpdate = GraphQLDateTime.parseValue(inventory.lastUpdate);
				inventory.filmId.description = GraphQLBlob.parseValue(inventory.filmId.description);
				inventory.filmId.lastUpdate = GraphQLDateTime.parseValue(inventory.filmId.lastUpdate);
				inventory.filmId.languageId.lastUpdate = GraphQLDateTime.parseValue(inventory.filmId.languageId.lastUpdate);
				if (inventory.filmId.originalLanguageId != null) {
					inventory.filmId.originalLanguageId.lastUpdate = GraphQLDateTime.parseValue(inventory.filmId.originalLanguageId.lastUpdate);
				}
				inventory.filmId.filmActor = inventory.filmId.filmActor.map(filmActor => {
					filmActor.lastUpdate = GraphQLDateTime.parseValue(filmActor.lastUpdate);
					filmActor.actorId.lastUpdate = GraphQLDateTime.parseValue(filmActor.actorId.lastUpdate);
					return filmActor;
				})
				inventory.filmId.filmCategory = inventory.filmId.filmCategory.map(filmCategory => {
					filmCategory.lastUpdate = GraphQLDateTime.parseValue(filmCategory.lastUpdate);
					filmCategory.categoryId.lastUpdate = GraphQLDateTime.parseValue(filmCategory.categoryId.lastUpdate);
					return filmCategory;
				})
				return inventory;
			})
			return store;
		})
		rental.staffId.storeId.lastUpdate = GraphQLDateTime.parseValue(rental.staffId.storeId.lastUpdate);
		rental.staffId.storeId.inventory = rental.staffId.storeId.inventory.map(inventory => {
			inventory.lastUpdate = GraphQLDateTime.parseValue(inventory.lastUpdate);
			inventory.filmId.description = GraphQLBlob.parseValue(inventory.filmId.description);
			inventory.filmId.lastUpdate = GraphQLDateTime.parseValue(inventory.filmId.lastUpdate);
			inventory.filmId.languageId.lastUpdate = GraphQLDateTime.parseValue(inventory.filmId.languageId.lastUpdate);
			if (inventory.filmId.originalLanguageId != null) {
				inventory.filmId.originalLanguageId.lastUpdate = GraphQLDateTime.parseValue(inventory.filmId.originalLanguageId.lastUpdate);
			}
			inventory.filmId.filmActor = inventory.filmId.filmActor.map(filmActor => {
				filmActor.lastUpdate = GraphQLDateTime.parseValue(filmActor.lastUpdate);
				filmActor.actorId.lastUpdate = GraphQLDateTime.parseValue(filmActor.actorId.lastUpdate);
				return filmActor;
			})
			inventory.filmId.filmCategory = inventory.filmId.filmCategory.map(filmCategory => {
				filmCategory.lastUpdate = GraphQLDateTime.parseValue(filmCategory.lastUpdate);
				filmCategory.categoryId.lastUpdate = GraphQLDateTime.parseValue(filmCategory.categoryId.lastUpdate);
				return filmCategory;
			})
			return inventory;
		})
		rental.staffId.storeId.addressId.lastUpdate = GraphQLDateTime.parseValue(rental.staffId.storeId.addressId.lastUpdate);
		rental.staffId.storeId.addressId.cityId.lastUpdate = GraphQLDateTime.parseValue(rental.staffId.storeId.addressId.cityId.lastUpdate);
		if (rental.staffId.managerStore != null) {
			rental.staffId.managerStore.lastUpdate = GraphQLDateTime.parseValue(rental.staffId.managerStore.lastUpdate);
			rental.staffId.managerStore.inventory = rental.staffId.managerStore.inventory.map(inventory => {
				inventory.lastUpdate = GraphQLDateTime.parseValue(inventory.lastUpdate);
				inventory.filmId.description = GraphQLBlob.parseValue(inventory.filmId.description);
				inventory.filmId.lastUpdate = GraphQLDateTime.parseValue(inventory.filmId.lastUpdate);
				inventory.filmId.languageId.lastUpdate = GraphQLDateTime.parseValue(inventory.filmId.languageId.lastUpdate);
				if (inventory.filmId.originalLanguageId != null) {
					inventory.filmId.originalLanguageId.lastUpdate = GraphQLDateTime.parseValue(inventory.filmId.originalLanguageId.lastUpdate);
				}
				inventory.filmId.filmActor = inventory.filmId.filmActor.map(filmActor => {
					filmActor.lastUpdate = GraphQLDateTime.parseValue(filmActor.lastUpdate);
					filmActor.actorId.lastUpdate = GraphQLDateTime.parseValue(filmActor.actorId.lastUpdate);
					return filmActor;
				})
				inventory.filmId.filmCategory = inventory.filmId.filmCategory.map(filmCategory => {
					filmCategory.lastUpdate = GraphQLDateTime.parseValue(filmCategory.lastUpdate);
					filmCategory.categoryId.lastUpdate = GraphQLDateTime.parseValue(filmCategory.categoryId.lastUpdate);
					return filmCategory;
				})
				return inventory;
			})
			rental.staffId.managerStore.addressId.lastUpdate = GraphQLDateTime.parseValue(rental.staffId.managerStore.addressId.lastUpdate);
			rental.staffId.managerStore.addressId.cityId.lastUpdate = GraphQLDateTime.parseValue(rental.staffId.managerStore.addressId.cityId.lastUpdate);
		}
		return rental;
	})
	if (payment.rentalId != null) {
		payment.rentalId.lastUpdate = GraphQLDateTime.parseValue(payment.rentalId.lastUpdate);
		payment.rentalId.customerId.lastUpdate = GraphQLDateTime.parseValue(payment.rentalId.customerId.lastUpdate);
		payment.rentalId.customerId.addressId.lastUpdate = GraphQLDateTime.parseValue(payment.rentalId.customerId.addressId.lastUpdate);
		payment.rentalId.customerId.addressId.cityId.lastUpdate = GraphQLDateTime.parseValue(payment.rentalId.customerId.addressId.cityId.lastUpdate);
		payment.rentalId.customerId.addressId.staff = payment.rentalId.customerId.addressId.staff.map(staff => {
			staff.picture = GraphQLBlob.parseValue(staff.picture);
			staff.lastUpdate = GraphQLDateTime.parseValue(staff.lastUpdate);
			staff.storeId.lastUpdate = GraphQLDateTime.parseValue(staff.storeId.lastUpdate);
			staff.storeId.inventory = staff.storeId.inventory.map(inventory => {
				inventory.lastUpdate = GraphQLDateTime.parseValue(inventory.lastUpdate);
				inventory.filmId.description = GraphQLBlob.parseValue(inventory.filmId.description);
				inventory.filmId.lastUpdate = GraphQLDateTime.parseValue(inventory.filmId.lastUpdate);
				inventory.filmId.languageId.lastUpdate = GraphQLDateTime.parseValue(inventory.filmId.languageId.lastUpdate);
				if (inventory.filmId.originalLanguageId != null) {
					inventory.filmId.originalLanguageId.lastUpdate = GraphQLDateTime.parseValue(inventory.filmId.originalLanguageId.lastUpdate);
				}
				inventory.filmId.filmActor = inventory.filmId.filmActor.map(filmActor => {
					filmActor.lastUpdate = GraphQLDateTime.parseValue(filmActor.lastUpdate);
					filmActor.actorId.lastUpdate = GraphQLDateTime.parseValue(filmActor.actorId.lastUpdate);
					return filmActor;
				})
				inventory.filmId.filmCategory = inventory.filmId.filmCategory.map(filmCategory => {
					filmCategory.lastUpdate = GraphQLDateTime.parseValue(filmCategory.lastUpdate);
					filmCategory.categoryId.lastUpdate = GraphQLDateTime.parseValue(filmCategory.categoryId.lastUpdate);
					return filmCategory;
				})
				return inventory;
			})
			if (staff.managerStore != null) {
				staff.managerStore.lastUpdate = GraphQLDateTime.parseValue(staff.managerStore.lastUpdate);
				staff.managerStore.inventory = staff.managerStore.inventory.map(inventory => {
					inventory.lastUpdate = GraphQLDateTime.parseValue(inventory.lastUpdate);
					inventory.filmId.description = GraphQLBlob.parseValue(inventory.filmId.description);
					inventory.filmId.lastUpdate = GraphQLDateTime.parseValue(inventory.filmId.lastUpdate);
					inventory.filmId.languageId.lastUpdate = GraphQLDateTime.parseValue(inventory.filmId.languageId.lastUpdate);
					if (inventory.filmId.originalLanguageId != null) {
						inventory.filmId.originalLanguageId.lastUpdate = GraphQLDateTime.parseValue(inventory.filmId.originalLanguageId.lastUpdate);
					}
					inventory.filmId.filmActor = inventory.filmId.filmActor.map(filmActor => {
						filmActor.lastUpdate = GraphQLDateTime.parseValue(filmActor.lastUpdate);
						filmActor.actorId.lastUpdate = GraphQLDateTime.parseValue(filmActor.actorId.lastUpdate);
						return filmActor;
					})
					inventory.filmId.filmCategory = inventory.filmId.filmCategory.map(filmCategory => {
						filmCategory.lastUpdate = GraphQLDateTime.parseValue(filmCategory.lastUpdate);
						filmCategory.categoryId.lastUpdate = GraphQLDateTime.parseValue(filmCategory.categoryId.lastUpdate);
						return filmCategory;
					})
					return inventory;
				})
			}
			return staff;
		})
		payment.rentalId.customerId.addressId.store = payment.rentalId.customerId.addressId.store.map(store => {
			store.lastUpdate = GraphQLDateTime.parseValue(store.lastUpdate);
			store.inventory = store.inventory.map(inventory => {
				inventory.lastUpdate = GraphQLDateTime.parseValue(inventory.lastUpdate);
				inventory.filmId.description = GraphQLBlob.parseValue(inventory.filmId.description);
				inventory.filmId.lastUpdate = GraphQLDateTime.parseValue(inventory.filmId.lastUpdate);
				inventory.filmId.languageId.lastUpdate = GraphQLDateTime.parseValue(inventory.filmId.languageId.lastUpdate);
				if (inventory.filmId.originalLanguageId != null) {
					inventory.filmId.originalLanguageId.lastUpdate = GraphQLDateTime.parseValue(inventory.filmId.originalLanguageId.lastUpdate);
				}
				inventory.filmId.filmActor = inventory.filmId.filmActor.map(filmActor => {
					filmActor.lastUpdate = GraphQLDateTime.parseValue(filmActor.lastUpdate);
					filmActor.actorId.lastUpdate = GraphQLDateTime.parseValue(filmActor.actorId.lastUpdate);
					return filmActor;
				})
				inventory.filmId.filmCategory = inventory.filmId.filmCategory.map(filmCategory => {
					filmCategory.lastUpdate = GraphQLDateTime.parseValue(filmCategory.lastUpdate);
					filmCategory.categoryId.lastUpdate = GraphQLDateTime.parseValue(filmCategory.categoryId.lastUpdate);
					return filmCategory;
				})
				return inventory;
			})
			store.staff = store.staff.map(staff => {
				staff.picture = GraphQLBlob.parseValue(staff.picture);
				staff.lastUpdate = GraphQLDateTime.parseValue(staff.lastUpdate);
				return staff;
			})
			if (store.managerStaffId != null) {
				store.managerStaffId.picture = GraphQLBlob.parseValue(store.managerStaffId.picture);
				store.managerStaffId.lastUpdate = GraphQLDateTime.parseValue(store.managerStaffId.lastUpdate);
			}
			return store;
		})
		payment.rentalId.customerId.storeId.lastUpdate = GraphQLDateTime.parseValue(payment.rentalId.customerId.storeId.lastUpdate);
		payment.rentalId.customerId.storeId.inventory = payment.rentalId.customerId.storeId.inventory.map(inventory => {
			inventory.lastUpdate = GraphQLDateTime.parseValue(inventory.lastUpdate);
			inventory.filmId.description = GraphQLBlob.parseValue(inventory.filmId.description);
			inventory.filmId.lastUpdate = GraphQLDateTime.parseValue(inventory.filmId.lastUpdate);
			inventory.filmId.languageId.lastUpdate = GraphQLDateTime.parseValue(inventory.filmId.languageId.lastUpdate);
			if (inventory.filmId.originalLanguageId != null) {
				inventory.filmId.originalLanguageId.lastUpdate = GraphQLDateTime.parseValue(inventory.filmId.originalLanguageId.lastUpdate);
			}
			inventory.filmId.filmActor = inventory.filmId.filmActor.map(filmActor => {
				filmActor.lastUpdate = GraphQLDateTime.parseValue(filmActor.lastUpdate);
				filmActor.actorId.lastUpdate = GraphQLDateTime.parseValue(filmActor.actorId.lastUpdate);
				return filmActor;
			})
			inventory.filmId.filmCategory = inventory.filmId.filmCategory.map(filmCategory => {
				filmCategory.lastUpdate = GraphQLDateTime.parseValue(filmCategory.lastUpdate);
				filmCategory.categoryId.lastUpdate = GraphQLDateTime.parseValue(filmCategory.categoryId.lastUpdate);
				return filmCategory;
			})
			return inventory;
		})
		payment.rentalId.customerId.storeId.staff = payment.rentalId.customerId.storeId.staff.map(staff => {
			staff.picture = GraphQLBlob.parseValue(staff.picture);
			staff.lastUpdate = GraphQLDateTime.parseValue(staff.lastUpdate);
			staff.addressId.lastUpdate = GraphQLDateTime.parseValue(staff.addressId.lastUpdate);
			staff.addressId.cityId.lastUpdate = GraphQLDateTime.parseValue(staff.addressId.cityId.lastUpdate);
			return staff;
		})
		payment.rentalId.customerId.storeId.addressId.lastUpdate = GraphQLDateTime.parseValue(payment.rentalId.customerId.storeId.addressId.lastUpdate);
		payment.rentalId.customerId.storeId.addressId.cityId.lastUpdate = GraphQLDateTime.parseValue(payment.rentalId.customerId.storeId.addressId.cityId.lastUpdate);
		payment.rentalId.customerId.storeId.addressId.staff = payment.rentalId.customerId.storeId.addressId.staff.map(staff => {
			staff.picture = GraphQLBlob.parseValue(staff.picture);
			staff.lastUpdate = GraphQLDateTime.parseValue(staff.lastUpdate);
			return staff;
		})
		if (payment.rentalId.customerId.storeId.managerStaffId != null) {
			payment.rentalId.customerId.storeId.managerStaffId.picture = GraphQLBlob.parseValue(payment.rentalId.customerId.storeId.managerStaffId.picture);
			payment.rentalId.customerId.storeId.managerStaffId.lastUpdate = GraphQLDateTime.parseValue(payment.rentalId.customerId.storeId.managerStaffId.lastUpdate);
			payment.rentalId.customerId.storeId.managerStaffId.addressId.lastUpdate = GraphQLDateTime.parseValue(payment.rentalId.customerId.storeId.managerStaffId.addressId.lastUpdate);
			payment.rentalId.customerId.storeId.managerStaffId.addressId.cityId.lastUpdate = GraphQLDateTime.parseValue(payment.rentalId.customerId.storeId.managerStaffId.addressId.cityId.lastUpdate);
		}
		payment.rentalId.inventoryId.lastUpdate = GraphQLDateTime.parseValue(payment.rentalId.inventoryId.lastUpdate);
		payment.rentalId.inventoryId.filmId.description = GraphQLBlob.parseValue(payment.rentalId.inventoryId.filmId.description);
		payment.rentalId.inventoryId.filmId.lastUpdate = GraphQLDateTime.parseValue(payment.rentalId.inventoryId.filmId.lastUpdate);
		payment.rentalId.inventoryId.filmId.languageId.lastUpdate = GraphQLDateTime.parseValue(payment.rentalId.inventoryId.filmId.languageId.lastUpdate);
		if (payment.rentalId.inventoryId.filmId.originalLanguageId != null) {
			payment.rentalId.inventoryId.filmId.originalLanguageId.lastUpdate = GraphQLDateTime.parseValue(payment.rentalId.inventoryId.filmId.originalLanguageId.lastUpdate);
		}
		payment.rentalId.inventoryId.filmId.filmActor = payment.rentalId.inventoryId.filmId.filmActor.map(filmActor => {
			filmActor.lastUpdate = GraphQLDateTime.parseValue(filmActor.lastUpdate);
			filmActor.actorId.lastUpdate = GraphQLDateTime.parseValue(filmActor.actorId.lastUpdate);
			return filmActor;
		})
		payment.rentalId.inventoryId.filmId.filmCategory = payment.rentalId.inventoryId.filmId.filmCategory.map(filmCategory => {
			filmCategory.lastUpdate = GraphQLDateTime.parseValue(filmCategory.lastUpdate);
			filmCategory.categoryId.lastUpdate = GraphQLDateTime.parseValue(filmCategory.categoryId.lastUpdate);
			return filmCategory;
		})
		payment.rentalId.inventoryId.storeId.lastUpdate = GraphQLDateTime.parseValue(payment.rentalId.inventoryId.storeId.lastUpdate);
		payment.rentalId.inventoryId.storeId.customer = payment.rentalId.inventoryId.storeId.customer.map(customer => {
			customer.lastUpdate = GraphQLDateTime.parseValue(customer.lastUpdate);
			customer.addressId.lastUpdate = GraphQLDateTime.parseValue(customer.addressId.lastUpdate);
			customer.addressId.cityId.lastUpdate = GraphQLDateTime.parseValue(customer.addressId.cityId.lastUpdate);
			customer.addressId.staff = customer.addressId.staff.map(staff => {
				staff.picture = GraphQLBlob.parseValue(staff.picture);
				staff.lastUpdate = GraphQLDateTime.parseValue(staff.lastUpdate);
				return staff;
			})
			return customer;
		})
		payment.rentalId.inventoryId.storeId.staff = payment.rentalId.inventoryId.storeId.staff.map(staff => {
			staff.picture = GraphQLBlob.parseValue(staff.picture);
			staff.lastUpdate = GraphQLDateTime.parseValue(staff.lastUpdate);
			staff.addressId.lastUpdate = GraphQLDateTime.parseValue(staff.addressId.lastUpdate);
			staff.addressId.cityId.lastUpdate = GraphQLDateTime.parseValue(staff.addressId.cityId.lastUpdate);
			staff.addressId.customer = staff.addressId.customer.map(customer => {
				customer.lastUpdate = GraphQLDateTime.parseValue(customer.lastUpdate);
				return customer;
			})
			return staff;
		})
		payment.rentalId.inventoryId.storeId.addressId.lastUpdate = GraphQLDateTime.parseValue(payment.rentalId.inventoryId.storeId.addressId.lastUpdate);
		payment.rentalId.inventoryId.storeId.addressId.cityId.lastUpdate = GraphQLDateTime.parseValue(payment.rentalId.inventoryId.storeId.addressId.cityId.lastUpdate);
		payment.rentalId.inventoryId.storeId.addressId.customer = payment.rentalId.inventoryId.storeId.addressId.customer.map(customer => {
			customer.lastUpdate = GraphQLDateTime.parseValue(customer.lastUpdate);
			return customer;
		})
		payment.rentalId.inventoryId.storeId.addressId.staff = payment.rentalId.inventoryId.storeId.addressId.staff.map(staff => {
			staff.picture = GraphQLBlob.parseValue(staff.picture);
			staff.lastUpdate = GraphQLDateTime.parseValue(staff.lastUpdate);
			return staff;
		})
		if (payment.rentalId.inventoryId.storeId.managerStaffId != null) {
			payment.rentalId.inventoryId.storeId.managerStaffId.picture = GraphQLBlob.parseValue(payment.rentalId.inventoryId.storeId.managerStaffId.picture);
			payment.rentalId.inventoryId.storeId.managerStaffId.lastUpdate = GraphQLDateTime.parseValue(payment.rentalId.inventoryId.storeId.managerStaffId.lastUpdate);
			payment.rentalId.inventoryId.storeId.managerStaffId.addressId.lastUpdate = GraphQLDateTime.parseValue(payment.rentalId.inventoryId.storeId.managerStaffId.addressId.lastUpdate);
			payment.rentalId.inventoryId.storeId.managerStaffId.addressId.cityId.lastUpdate = GraphQLDateTime.parseValue(payment.rentalId.inventoryId.storeId.managerStaffId.addressId.cityId.lastUpdate);
			payment.rentalId.inventoryId.storeId.managerStaffId.addressId.customer = payment.rentalId.inventoryId.storeId.managerStaffId.addressId.customer.map(customer => {
				customer.lastUpdate = GraphQLDateTime.parseValue(customer.lastUpdate);
				return customer;
			})
		}
		payment.rentalId.staffId.picture = GraphQLBlob.parseValue(payment.rentalId.staffId.picture);
		payment.rentalId.staffId.lastUpdate = GraphQLDateTime.parseValue(payment.rentalId.staffId.lastUpdate);
		payment.rentalId.staffId.addressId.lastUpdate = GraphQLDateTime.parseValue(payment.rentalId.staffId.addressId.lastUpdate);
		payment.rentalId.staffId.addressId.cityId.lastUpdate = GraphQLDateTime.parseValue(payment.rentalId.staffId.addressId.cityId.lastUpdate);
		payment.rentalId.staffId.addressId.customer = payment.rentalId.staffId.addressId.customer.map(customer => {
			customer.lastUpdate = GraphQLDateTime.parseValue(customer.lastUpdate);
			customer.storeId.lastUpdate = GraphQLDateTime.parseValue(customer.storeId.lastUpdate);
			customer.storeId.inventory = customer.storeId.inventory.map(inventory => {
				inventory.lastUpdate = GraphQLDateTime.parseValue(inventory.lastUpdate);
				inventory.filmId.description = GraphQLBlob.parseValue(inventory.filmId.description);
				inventory.filmId.lastUpdate = GraphQLDateTime.parseValue(inventory.filmId.lastUpdate);
				inventory.filmId.languageId.lastUpdate = GraphQLDateTime.parseValue(inventory.filmId.languageId.lastUpdate);
				if (inventory.filmId.originalLanguageId != null) {
					inventory.filmId.originalLanguageId.lastUpdate = GraphQLDateTime.parseValue(inventory.filmId.originalLanguageId.lastUpdate);
				}
				inventory.filmId.filmActor = inventory.filmId.filmActor.map(filmActor => {
					filmActor.lastUpdate = GraphQLDateTime.parseValue(filmActor.lastUpdate);
					filmActor.actorId.lastUpdate = GraphQLDateTime.parseValue(filmActor.actorId.lastUpdate);
					return filmActor;
				})
				inventory.filmId.filmCategory = inventory.filmId.filmCategory.map(filmCategory => {
					filmCategory.lastUpdate = GraphQLDateTime.parseValue(filmCategory.lastUpdate);
					filmCategory.categoryId.lastUpdate = GraphQLDateTime.parseValue(filmCategory.categoryId.lastUpdate);
					return filmCategory;
				})
				return inventory;
			})
			return customer;
		})
		payment.rentalId.staffId.addressId.store = payment.rentalId.staffId.addressId.store.map(store => {
			store.lastUpdate = GraphQLDateTime.parseValue(store.lastUpdate);
			store.customer = store.customer.map(customer => {
				customer.lastUpdate = GraphQLDateTime.parseValue(customer.lastUpdate);
				return customer;
			})
			store.inventory = store.inventory.map(inventory => {
				inventory.lastUpdate = GraphQLDateTime.parseValue(inventory.lastUpdate);
				inventory.filmId.description = GraphQLBlob.parseValue(inventory.filmId.description);
				inventory.filmId.lastUpdate = GraphQLDateTime.parseValue(inventory.filmId.lastUpdate);
				inventory.filmId.languageId.lastUpdate = GraphQLDateTime.parseValue(inventory.filmId.languageId.lastUpdate);
				if (inventory.filmId.originalLanguageId != null) {
					inventory.filmId.originalLanguageId.lastUpdate = GraphQLDateTime.parseValue(inventory.filmId.originalLanguageId.lastUpdate);
				}
				inventory.filmId.filmActor = inventory.filmId.filmActor.map(filmActor => {
					filmActor.lastUpdate = GraphQLDateTime.parseValue(filmActor.lastUpdate);
					filmActor.actorId.lastUpdate = GraphQLDateTime.parseValue(filmActor.actorId.lastUpdate);
					return filmActor;
				})
				inventory.filmId.filmCategory = inventory.filmId.filmCategory.map(filmCategory => {
					filmCategory.lastUpdate = GraphQLDateTime.parseValue(filmCategory.lastUpdate);
					filmCategory.categoryId.lastUpdate = GraphQLDateTime.parseValue(filmCategory.categoryId.lastUpdate);
					return filmCategory;
				})
				return inventory;
			})
			return store;
		})
		payment.rentalId.staffId.storeId.lastUpdate = GraphQLDateTime.parseValue(payment.rentalId.staffId.storeId.lastUpdate);
		payment.rentalId.staffId.storeId.customer = payment.rentalId.staffId.storeId.customer.map(customer => {
			customer.lastUpdate = GraphQLDateTime.parseValue(customer.lastUpdate);
			customer.addressId.lastUpdate = GraphQLDateTime.parseValue(customer.addressId.lastUpdate);
			customer.addressId.cityId.lastUpdate = GraphQLDateTime.parseValue(customer.addressId.cityId.lastUpdate);
			return customer;
		})
		payment.rentalId.staffId.storeId.inventory = payment.rentalId.staffId.storeId.inventory.map(inventory => {
			inventory.lastUpdate = GraphQLDateTime.parseValue(inventory.lastUpdate);
			inventory.filmId.description = GraphQLBlob.parseValue(inventory.filmId.description);
			inventory.filmId.lastUpdate = GraphQLDateTime.parseValue(inventory.filmId.lastUpdate);
			inventory.filmId.languageId.lastUpdate = GraphQLDateTime.parseValue(inventory.filmId.languageId.lastUpdate);
			if (inventory.filmId.originalLanguageId != null) {
				inventory.filmId.originalLanguageId.lastUpdate = GraphQLDateTime.parseValue(inventory.filmId.originalLanguageId.lastUpdate);
			}
			inventory.filmId.filmActor = inventory.filmId.filmActor.map(filmActor => {
				filmActor.lastUpdate = GraphQLDateTime.parseValue(filmActor.lastUpdate);
				filmActor.actorId.lastUpdate = GraphQLDateTime.parseValue(filmActor.actorId.lastUpdate);
				return filmActor;
			})
			inventory.filmId.filmCategory = inventory.filmId.filmCategory.map(filmCategory => {
				filmCategory.lastUpdate = GraphQLDateTime.parseValue(filmCategory.lastUpdate);
				filmCategory.categoryId.lastUpdate = GraphQLDateTime.parseValue(filmCategory.categoryId.lastUpdate);
				return filmCategory;
			})
			return inventory;
		})
		payment.rentalId.staffId.storeId.addressId.lastUpdate = GraphQLDateTime.parseValue(payment.rentalId.staffId.storeId.addressId.lastUpdate);
		payment.rentalId.staffId.storeId.addressId.cityId.lastUpdate = GraphQLDateTime.parseValue(payment.rentalId.staffId.storeId.addressId.cityId.lastUpdate);
		payment.rentalId.staffId.storeId.addressId.customer = payment.rentalId.staffId.storeId.addressId.customer.map(customer => {
			customer.lastUpdate = GraphQLDateTime.parseValue(customer.lastUpdate);
			return customer;
		})
		if (payment.rentalId.staffId.managerStore != null) {
			payment.rentalId.staffId.managerStore.lastUpdate = GraphQLDateTime.parseValue(payment.rentalId.staffId.managerStore.lastUpdate);
			payment.rentalId.staffId.managerStore.customer = payment.rentalId.staffId.managerStore.customer.map(customer => {
				customer.lastUpdate = GraphQLDateTime.parseValue(customer.lastUpdate);
				customer.addressId.lastUpdate = GraphQLDateTime.parseValue(customer.addressId.lastUpdate);
				customer.addressId.cityId.lastUpdate = GraphQLDateTime.parseValue(customer.addressId.cityId.lastUpdate);
				return customer;
			})
			payment.rentalId.staffId.managerStore.inventory = payment.rentalId.staffId.managerStore.inventory.map(inventory => {
				inventory.lastUpdate = GraphQLDateTime.parseValue(inventory.lastUpdate);
				inventory.filmId.description = GraphQLBlob.parseValue(inventory.filmId.description);
				inventory.filmId.lastUpdate = GraphQLDateTime.parseValue(inventory.filmId.lastUpdate);
				inventory.filmId.languageId.lastUpdate = GraphQLDateTime.parseValue(inventory.filmId.languageId.lastUpdate);
				if (inventory.filmId.originalLanguageId != null) {
					inventory.filmId.originalLanguageId.lastUpdate = GraphQLDateTime.parseValue(inventory.filmId.originalLanguageId.lastUpdate);
				}
				inventory.filmId.filmActor = inventory.filmId.filmActor.map(filmActor => {
					filmActor.lastUpdate = GraphQLDateTime.parseValue(filmActor.lastUpdate);
					filmActor.actorId.lastUpdate = GraphQLDateTime.parseValue(filmActor.actorId.lastUpdate);
					return filmActor;
				})
				inventory.filmId.filmCategory = inventory.filmId.filmCategory.map(filmCategory => {
					filmCategory.lastUpdate = GraphQLDateTime.parseValue(filmCategory.lastUpdate);
					filmCategory.categoryId.lastUpdate = GraphQLDateTime.parseValue(filmCategory.categoryId.lastUpdate);
					return filmCategory;
				})
				return inventory;
			})
			payment.rentalId.staffId.managerStore.addressId.lastUpdate = GraphQLDateTime.parseValue(payment.rentalId.staffId.managerStore.addressId.lastUpdate);
			payment.rentalId.staffId.managerStore.addressId.cityId.lastUpdate = GraphQLDateTime.parseValue(payment.rentalId.staffId.managerStore.addressId.cityId.lastUpdate);
			payment.rentalId.staffId.managerStore.addressId.customer = payment.rentalId.staffId.managerStore.addressId.customer.map(customer => {
				customer.lastUpdate = GraphQLDateTime.parseValue(customer.lastUpdate);
				return customer;
			})
		}
	}
	payment.staffId.picture = GraphQLBlob.parseValue(payment.staffId.picture);
	payment.staffId.lastUpdate = GraphQLDateTime.parseValue(payment.staffId.lastUpdate);
	payment.staffId.rental = payment.staffId.rental.map(rental => {
		rental.lastUpdate = GraphQLDateTime.parseValue(rental.lastUpdate);
		rental.customerId.lastUpdate = GraphQLDateTime.parseValue(rental.customerId.lastUpdate);
		rental.customerId.addressId.lastUpdate = GraphQLDateTime.parseValue(rental.customerId.addressId.lastUpdate);
		rental.customerId.addressId.cityId.lastUpdate = GraphQLDateTime.parseValue(rental.customerId.addressId.cityId.lastUpdate);
		rental.customerId.addressId.store = rental.customerId.addressId.store.map(store => {
			store.lastUpdate = GraphQLDateTime.parseValue(store.lastUpdate);
			store.inventory = store.inventory.map(inventory => {
				inventory.lastUpdate = GraphQLDateTime.parseValue(inventory.lastUpdate);
				inventory.filmId.description = GraphQLBlob.parseValue(inventory.filmId.description);
				inventory.filmId.lastUpdate = GraphQLDateTime.parseValue(inventory.filmId.lastUpdate);
				inventory.filmId.languageId.lastUpdate = GraphQLDateTime.parseValue(inventory.filmId.languageId.lastUpdate);
				if (inventory.filmId.originalLanguageId != null) {
					inventory.filmId.originalLanguageId.lastUpdate = GraphQLDateTime.parseValue(inventory.filmId.originalLanguageId.lastUpdate);
				}
				inventory.filmId.filmActor = inventory.filmId.filmActor.map(filmActor => {
					filmActor.lastUpdate = GraphQLDateTime.parseValue(filmActor.lastUpdate);
					filmActor.actorId.lastUpdate = GraphQLDateTime.parseValue(filmActor.actorId.lastUpdate);
					return filmActor;
				})
				inventory.filmId.filmCategory = inventory.filmId.filmCategory.map(filmCategory => {
					filmCategory.lastUpdate = GraphQLDateTime.parseValue(filmCategory.lastUpdate);
					filmCategory.categoryId.lastUpdate = GraphQLDateTime.parseValue(filmCategory.categoryId.lastUpdate);
					return filmCategory;
				})
				return inventory;
			})
			return store;
		})
		rental.customerId.storeId.lastUpdate = GraphQLDateTime.parseValue(rental.customerId.storeId.lastUpdate);
		rental.customerId.storeId.inventory = rental.customerId.storeId.inventory.map(inventory => {
			inventory.lastUpdate = GraphQLDateTime.parseValue(inventory.lastUpdate);
			inventory.filmId.description = GraphQLBlob.parseValue(inventory.filmId.description);
			inventory.filmId.lastUpdate = GraphQLDateTime.parseValue(inventory.filmId.lastUpdate);
			inventory.filmId.languageId.lastUpdate = GraphQLDateTime.parseValue(inventory.filmId.languageId.lastUpdate);
			if (inventory.filmId.originalLanguageId != null) {
				inventory.filmId.originalLanguageId.lastUpdate = GraphQLDateTime.parseValue(inventory.filmId.originalLanguageId.lastUpdate);
			}
			inventory.filmId.filmActor = inventory.filmId.filmActor.map(filmActor => {
				filmActor.lastUpdate = GraphQLDateTime.parseValue(filmActor.lastUpdate);
				filmActor.actorId.lastUpdate = GraphQLDateTime.parseValue(filmActor.actorId.lastUpdate);
				return filmActor;
			})
			inventory.filmId.filmCategory = inventory.filmId.filmCategory.map(filmCategory => {
				filmCategory.lastUpdate = GraphQLDateTime.parseValue(filmCategory.lastUpdate);
				filmCategory.categoryId.lastUpdate = GraphQLDateTime.parseValue(filmCategory.categoryId.lastUpdate);
				return filmCategory;
			})
			return inventory;
		})
		rental.customerId.storeId.addressId.lastUpdate = GraphQLDateTime.parseValue(rental.customerId.storeId.addressId.lastUpdate);
		rental.customerId.storeId.addressId.cityId.lastUpdate = GraphQLDateTime.parseValue(rental.customerId.storeId.addressId.cityId.lastUpdate);
		rental.inventoryId.lastUpdate = GraphQLDateTime.parseValue(rental.inventoryId.lastUpdate);
		rental.inventoryId.filmId.description = GraphQLBlob.parseValue(rental.inventoryId.filmId.description);
		rental.inventoryId.filmId.lastUpdate = GraphQLDateTime.parseValue(rental.inventoryId.filmId.lastUpdate);
		rental.inventoryId.filmId.languageId.lastUpdate = GraphQLDateTime.parseValue(rental.inventoryId.filmId.languageId.lastUpdate);
		if (rental.inventoryId.filmId.originalLanguageId != null) {
			rental.inventoryId.filmId.originalLanguageId.lastUpdate = GraphQLDateTime.parseValue(rental.inventoryId.filmId.originalLanguageId.lastUpdate);
		}
		rental.inventoryId.filmId.filmActor = rental.inventoryId.filmId.filmActor.map(filmActor => {
			filmActor.lastUpdate = GraphQLDateTime.parseValue(filmActor.lastUpdate);
			filmActor.actorId.lastUpdate = GraphQLDateTime.parseValue(filmActor.actorId.lastUpdate);
			return filmActor;
		})
		rental.inventoryId.filmId.filmCategory = rental.inventoryId.filmId.filmCategory.map(filmCategory => {
			filmCategory.lastUpdate = GraphQLDateTime.parseValue(filmCategory.lastUpdate);
			filmCategory.categoryId.lastUpdate = GraphQLDateTime.parseValue(filmCategory.categoryId.lastUpdate);
			return filmCategory;
		})
		rental.inventoryId.storeId.lastUpdate = GraphQLDateTime.parseValue(rental.inventoryId.storeId.lastUpdate);
		rental.inventoryId.storeId.customer = rental.inventoryId.storeId.customer.map(customer => {
			customer.lastUpdate = GraphQLDateTime.parseValue(customer.lastUpdate);
			customer.addressId.lastUpdate = GraphQLDateTime.parseValue(customer.addressId.lastUpdate);
			customer.addressId.cityId.lastUpdate = GraphQLDateTime.parseValue(customer.addressId.cityId.lastUpdate);
			return customer;
		})
		rental.inventoryId.storeId.addressId.lastUpdate = GraphQLDateTime.parseValue(rental.inventoryId.storeId.addressId.lastUpdate);
		rental.inventoryId.storeId.addressId.cityId.lastUpdate = GraphQLDateTime.parseValue(rental.inventoryId.storeId.addressId.cityId.lastUpdate);
		rental.inventoryId.storeId.addressId.customer = rental.inventoryId.storeId.addressId.customer.map(customer => {
			customer.lastUpdate = GraphQLDateTime.parseValue(customer.lastUpdate);
			return customer;
		})
		return rental;
	})
	payment.staffId.addressId.lastUpdate = GraphQLDateTime.parseValue(payment.staffId.addressId.lastUpdate);
	payment.staffId.addressId.cityId.lastUpdate = GraphQLDateTime.parseValue(payment.staffId.addressId.cityId.lastUpdate);
	payment.staffId.addressId.customer = payment.staffId.addressId.customer.map(customer => {
		customer.lastUpdate = GraphQLDateTime.parseValue(customer.lastUpdate);
		customer.storeId.lastUpdate = GraphQLDateTime.parseValue(customer.storeId.lastUpdate);
		customer.storeId.inventory = customer.storeId.inventory.map(inventory => {
			inventory.lastUpdate = GraphQLDateTime.parseValue(inventory.lastUpdate);
			inventory.filmId.description = GraphQLBlob.parseValue(inventory.filmId.description);
			inventory.filmId.lastUpdate = GraphQLDateTime.parseValue(inventory.filmId.lastUpdate);
			inventory.filmId.languageId.lastUpdate = GraphQLDateTime.parseValue(inventory.filmId.languageId.lastUpdate);
			if (inventory.filmId.originalLanguageId != null) {
				inventory.filmId.originalLanguageId.lastUpdate = GraphQLDateTime.parseValue(inventory.filmId.originalLanguageId.lastUpdate);
			}
			inventory.filmId.filmActor = inventory.filmId.filmActor.map(filmActor => {
				filmActor.lastUpdate = GraphQLDateTime.parseValue(filmActor.lastUpdate);
				filmActor.actorId.lastUpdate = GraphQLDateTime.parseValue(filmActor.actorId.lastUpdate);
				return filmActor;
			})
			inventory.filmId.filmCategory = inventory.filmId.filmCategory.map(filmCategory => {
				filmCategory.lastUpdate = GraphQLDateTime.parseValue(filmCategory.lastUpdate);
				filmCategory.categoryId.lastUpdate = GraphQLDateTime.parseValue(filmCategory.categoryId.lastUpdate);
				return filmCategory;
			})
			inventory.rental = inventory.rental.map(rental => {
				rental.lastUpdate = GraphQLDateTime.parseValue(rental.lastUpdate);
				return rental;
			})
			return inventory;
		})
		customer.rental = customer.rental.map(rental => {
			rental.lastUpdate = GraphQLDateTime.parseValue(rental.lastUpdate);
			rental.inventoryId.lastUpdate = GraphQLDateTime.parseValue(rental.inventoryId.lastUpdate);
			rental.inventoryId.filmId.description = GraphQLBlob.parseValue(rental.inventoryId.filmId.description);
			rental.inventoryId.filmId.lastUpdate = GraphQLDateTime.parseValue(rental.inventoryId.filmId.lastUpdate);
			rental.inventoryId.filmId.languageId.lastUpdate = GraphQLDateTime.parseValue(rental.inventoryId.filmId.languageId.lastUpdate);
			if (rental.inventoryId.filmId.originalLanguageId != null) {
				rental.inventoryId.filmId.originalLanguageId.lastUpdate = GraphQLDateTime.parseValue(rental.inventoryId.filmId.originalLanguageId.lastUpdate);
			}
			rental.inventoryId.filmId.filmActor = rental.inventoryId.filmId.filmActor.map(filmActor => {
				filmActor.lastUpdate = GraphQLDateTime.parseValue(filmActor.lastUpdate);
				filmActor.actorId.lastUpdate = GraphQLDateTime.parseValue(filmActor.actorId.lastUpdate);
				return filmActor;
			})
			rental.inventoryId.filmId.filmCategory = rental.inventoryId.filmId.filmCategory.map(filmCategory => {
				filmCategory.lastUpdate = GraphQLDateTime.parseValue(filmCategory.lastUpdate);
				filmCategory.categoryId.lastUpdate = GraphQLDateTime.parseValue(filmCategory.categoryId.lastUpdate);
				return filmCategory;
			})
			rental.inventoryId.storeId.lastUpdate = GraphQLDateTime.parseValue(rental.inventoryId.storeId.lastUpdate);
			return rental;
		})
		return customer;
	})
	payment.staffId.addressId.store = payment.staffId.addressId.store.map(store => {
		store.lastUpdate = GraphQLDateTime.parseValue(store.lastUpdate);
		store.customer = store.customer.map(customer => {
			customer.lastUpdate = GraphQLDateTime.parseValue(customer.lastUpdate);
			customer.rental = customer.rental.map(rental => {
				rental.lastUpdate = GraphQLDateTime.parseValue(rental.lastUpdate);
				rental.inventoryId.lastUpdate = GraphQLDateTime.parseValue(rental.inventoryId.lastUpdate);
				rental.inventoryId.filmId.description = GraphQLBlob.parseValue(rental.inventoryId.filmId.description);
				rental.inventoryId.filmId.lastUpdate = GraphQLDateTime.parseValue(rental.inventoryId.filmId.lastUpdate);
				rental.inventoryId.filmId.languageId.lastUpdate = GraphQLDateTime.parseValue(rental.inventoryId.filmId.languageId.lastUpdate);
				if (rental.inventoryId.filmId.originalLanguageId != null) {
					rental.inventoryId.filmId.originalLanguageId.lastUpdate = GraphQLDateTime.parseValue(rental.inventoryId.filmId.originalLanguageId.lastUpdate);
				}
				rental.inventoryId.filmId.filmActor = rental.inventoryId.filmId.filmActor.map(filmActor => {
					filmActor.lastUpdate = GraphQLDateTime.parseValue(filmActor.lastUpdate);
					filmActor.actorId.lastUpdate = GraphQLDateTime.parseValue(filmActor.actorId.lastUpdate);
					return filmActor;
				})
				rental.inventoryId.filmId.filmCategory = rental.inventoryId.filmId.filmCategory.map(filmCategory => {
					filmCategory.lastUpdate = GraphQLDateTime.parseValue(filmCategory.lastUpdate);
					filmCategory.categoryId.lastUpdate = GraphQLDateTime.parseValue(filmCategory.categoryId.lastUpdate);
					return filmCategory;
				})
				return rental;
			})
			return customer;
		})
		store.inventory = store.inventory.map(inventory => {
			inventory.lastUpdate = GraphQLDateTime.parseValue(inventory.lastUpdate);
			inventory.filmId.description = GraphQLBlob.parseValue(inventory.filmId.description);
			inventory.filmId.lastUpdate = GraphQLDateTime.parseValue(inventory.filmId.lastUpdate);
			inventory.filmId.languageId.lastUpdate = GraphQLDateTime.parseValue(inventory.filmId.languageId.lastUpdate);
			if (inventory.filmId.originalLanguageId != null) {
				inventory.filmId.originalLanguageId.lastUpdate = GraphQLDateTime.parseValue(inventory.filmId.originalLanguageId.lastUpdate);
			}
			inventory.filmId.filmActor = inventory.filmId.filmActor.map(filmActor => {
				filmActor.lastUpdate = GraphQLDateTime.parseValue(filmActor.lastUpdate);
				filmActor.actorId.lastUpdate = GraphQLDateTime.parseValue(filmActor.actorId.lastUpdate);
				return filmActor;
			})
			inventory.filmId.filmCategory = inventory.filmId.filmCategory.map(filmCategory => {
				filmCategory.lastUpdate = GraphQLDateTime.parseValue(filmCategory.lastUpdate);
				filmCategory.categoryId.lastUpdate = GraphQLDateTime.parseValue(filmCategory.categoryId.lastUpdate);
				return filmCategory;
			})
			inventory.rental = inventory.rental.map(rental => {
				rental.lastUpdate = GraphQLDateTime.parseValue(rental.lastUpdate);
				rental.customerId.lastUpdate = GraphQLDateTime.parseValue(rental.customerId.lastUpdate);
				return rental;
			})
			return inventory;
		})
		return store;
	})
	payment.staffId.storeId.lastUpdate = GraphQLDateTime.parseValue(payment.staffId.storeId.lastUpdate);
	payment.staffId.storeId.customer = payment.staffId.storeId.customer.map(customer => {
		customer.lastUpdate = GraphQLDateTime.parseValue(customer.lastUpdate);
		customer.addressId.lastUpdate = GraphQLDateTime.parseValue(customer.addressId.lastUpdate);
		customer.addressId.cityId.lastUpdate = GraphQLDateTime.parseValue(customer.addressId.cityId.lastUpdate);
		customer.rental = customer.rental.map(rental => {
			rental.lastUpdate = GraphQLDateTime.parseValue(rental.lastUpdate);
			rental.inventoryId.lastUpdate = GraphQLDateTime.parseValue(rental.inventoryId.lastUpdate);
			rental.inventoryId.filmId.description = GraphQLBlob.parseValue(rental.inventoryId.filmId.description);
			rental.inventoryId.filmId.lastUpdate = GraphQLDateTime.parseValue(rental.inventoryId.filmId.lastUpdate);
			rental.inventoryId.filmId.languageId.lastUpdate = GraphQLDateTime.parseValue(rental.inventoryId.filmId.languageId.lastUpdate);
			if (rental.inventoryId.filmId.originalLanguageId != null) {
				rental.inventoryId.filmId.originalLanguageId.lastUpdate = GraphQLDateTime.parseValue(rental.inventoryId.filmId.originalLanguageId.lastUpdate);
			}
			rental.inventoryId.filmId.filmActor = rental.inventoryId.filmId.filmActor.map(filmActor => {
				filmActor.lastUpdate = GraphQLDateTime.parseValue(filmActor.lastUpdate);
				filmActor.actorId.lastUpdate = GraphQLDateTime.parseValue(filmActor.actorId.lastUpdate);
				return filmActor;
			})
			rental.inventoryId.filmId.filmCategory = rental.inventoryId.filmId.filmCategory.map(filmCategory => {
				filmCategory.lastUpdate = GraphQLDateTime.parseValue(filmCategory.lastUpdate);
				filmCategory.categoryId.lastUpdate = GraphQLDateTime.parseValue(filmCategory.categoryId.lastUpdate);
				return filmCategory;
			})
			return rental;
		})
		return customer;
	})
	payment.staffId.storeId.inventory = payment.staffId.storeId.inventory.map(inventory => {
		inventory.lastUpdate = GraphQLDateTime.parseValue(inventory.lastUpdate);
		inventory.filmId.description = GraphQLBlob.parseValue(inventory.filmId.description);
		inventory.filmId.lastUpdate = GraphQLDateTime.parseValue(inventory.filmId.lastUpdate);
		inventory.filmId.languageId.lastUpdate = GraphQLDateTime.parseValue(inventory.filmId.languageId.lastUpdate);
		if (inventory.filmId.originalLanguageId != null) {
			inventory.filmId.originalLanguageId.lastUpdate = GraphQLDateTime.parseValue(inventory.filmId.originalLanguageId.lastUpdate);
		}
		inventory.filmId.filmActor = inventory.filmId.filmActor.map(filmActor => {
			filmActor.lastUpdate = GraphQLDateTime.parseValue(filmActor.lastUpdate);
			filmActor.actorId.lastUpdate = GraphQLDateTime.parseValue(filmActor.actorId.lastUpdate);
			return filmActor;
		})
		inventory.filmId.filmCategory = inventory.filmId.filmCategory.map(filmCategory => {
			filmCategory.lastUpdate = GraphQLDateTime.parseValue(filmCategory.lastUpdate);
			filmCategory.categoryId.lastUpdate = GraphQLDateTime.parseValue(filmCategory.categoryId.lastUpdate);
			return filmCategory;
		})
		inventory.rental = inventory.rental.map(rental => {
			rental.lastUpdate = GraphQLDateTime.parseValue(rental.lastUpdate);
			rental.customerId.lastUpdate = GraphQLDateTime.parseValue(rental.customerId.lastUpdate);
			rental.customerId.addressId.lastUpdate = GraphQLDateTime.parseValue(rental.customerId.addressId.lastUpdate);
			rental.customerId.addressId.cityId.lastUpdate = GraphQLDateTime.parseValue(rental.customerId.addressId.cityId.lastUpdate);
			return rental;
		})
		return inventory;
	})
	payment.staffId.storeId.addressId.lastUpdate = GraphQLDateTime.parseValue(payment.staffId.storeId.addressId.lastUpdate);
	payment.staffId.storeId.addressId.cityId.lastUpdate = GraphQLDateTime.parseValue(payment.staffId.storeId.addressId.cityId.lastUpdate);
	payment.staffId.storeId.addressId.customer = payment.staffId.storeId.addressId.customer.map(customer => {
		customer.lastUpdate = GraphQLDateTime.parseValue(customer.lastUpdate);
		customer.rental = customer.rental.map(rental => {
			rental.lastUpdate = GraphQLDateTime.parseValue(rental.lastUpdate);
			rental.inventoryId.lastUpdate = GraphQLDateTime.parseValue(rental.inventoryId.lastUpdate);
			rental.inventoryId.filmId.description = GraphQLBlob.parseValue(rental.inventoryId.filmId.description);
			rental.inventoryId.filmId.lastUpdate = GraphQLDateTime.parseValue(rental.inventoryId.filmId.lastUpdate);
			rental.inventoryId.filmId.languageId.lastUpdate = GraphQLDateTime.parseValue(rental.inventoryId.filmId.languageId.lastUpdate);
			if (rental.inventoryId.filmId.originalLanguageId != null) {
				rental.inventoryId.filmId.originalLanguageId.lastUpdate = GraphQLDateTime.parseValue(rental.inventoryId.filmId.originalLanguageId.lastUpdate);
			}
			rental.inventoryId.filmId.filmActor = rental.inventoryId.filmId.filmActor.map(filmActor => {
				filmActor.lastUpdate = GraphQLDateTime.parseValue(filmActor.lastUpdate);
				filmActor.actorId.lastUpdate = GraphQLDateTime.parseValue(filmActor.actorId.lastUpdate);
				return filmActor;
			})
			rental.inventoryId.filmId.filmCategory = rental.inventoryId.filmId.filmCategory.map(filmCategory => {
				filmCategory.lastUpdate = GraphQLDateTime.parseValue(filmCategory.lastUpdate);
				filmCategory.categoryId.lastUpdate = GraphQLDateTime.parseValue(filmCategory.categoryId.lastUpdate);
				return filmCategory;
			})
			return rental;
		})
		return customer;
	})
	if (payment.staffId.managerStore != null) {
		payment.staffId.managerStore.lastUpdate = GraphQLDateTime.parseValue(payment.staffId.managerStore.lastUpdate);
		payment.staffId.managerStore.customer = payment.staffId.managerStore.customer.map(customer => {
			customer.lastUpdate = GraphQLDateTime.parseValue(customer.lastUpdate);
			customer.addressId.lastUpdate = GraphQLDateTime.parseValue(customer.addressId.lastUpdate);
			customer.addressId.cityId.lastUpdate = GraphQLDateTime.parseValue(customer.addressId.cityId.lastUpdate);
			customer.rental = customer.rental.map(rental => {
				rental.lastUpdate = GraphQLDateTime.parseValue(rental.lastUpdate);
				rental.inventoryId.lastUpdate = GraphQLDateTime.parseValue(rental.inventoryId.lastUpdate);
				rental.inventoryId.filmId.description = GraphQLBlob.parseValue(rental.inventoryId.filmId.description);
				rental.inventoryId.filmId.lastUpdate = GraphQLDateTime.parseValue(rental.inventoryId.filmId.lastUpdate);
				rental.inventoryId.filmId.languageId.lastUpdate = GraphQLDateTime.parseValue(rental.inventoryId.filmId.languageId.lastUpdate);
				if (rental.inventoryId.filmId.originalLanguageId != null) {
					rental.inventoryId.filmId.originalLanguageId.lastUpdate = GraphQLDateTime.parseValue(rental.inventoryId.filmId.originalLanguageId.lastUpdate);
				}
				rental.inventoryId.filmId.filmActor = rental.inventoryId.filmId.filmActor.map(filmActor => {
					filmActor.lastUpdate = GraphQLDateTime.parseValue(filmActor.lastUpdate);
					filmActor.actorId.lastUpdate = GraphQLDateTime.parseValue(filmActor.actorId.lastUpdate);
					return filmActor;
				})
				rental.inventoryId.filmId.filmCategory = rental.inventoryId.filmId.filmCategory.map(filmCategory => {
					filmCategory.lastUpdate = GraphQLDateTime.parseValue(filmCategory.lastUpdate);
					filmCategory.categoryId.lastUpdate = GraphQLDateTime.parseValue(filmCategory.categoryId.lastUpdate);
					return filmCategory;
				})
				return rental;
			})
			return customer;
		})
		payment.staffId.managerStore.inventory = payment.staffId.managerStore.inventory.map(inventory => {
			inventory.lastUpdate = GraphQLDateTime.parseValue(inventory.lastUpdate);
			inventory.filmId.description = GraphQLBlob.parseValue(inventory.filmId.description);
			inventory.filmId.lastUpdate = GraphQLDateTime.parseValue(inventory.filmId.lastUpdate);
			inventory.filmId.languageId.lastUpdate = GraphQLDateTime.parseValue(inventory.filmId.languageId.lastUpdate);
			if (inventory.filmId.originalLanguageId != null) {
				inventory.filmId.originalLanguageId.lastUpdate = GraphQLDateTime.parseValue(inventory.filmId.originalLanguageId.lastUpdate);
			}
			inventory.filmId.filmActor = inventory.filmId.filmActor.map(filmActor => {
				filmActor.lastUpdate = GraphQLDateTime.parseValue(filmActor.lastUpdate);
				filmActor.actorId.lastUpdate = GraphQLDateTime.parseValue(filmActor.actorId.lastUpdate);
				return filmActor;
			})
			inventory.filmId.filmCategory = inventory.filmId.filmCategory.map(filmCategory => {
				filmCategory.lastUpdate = GraphQLDateTime.parseValue(filmCategory.lastUpdate);
				filmCategory.categoryId.lastUpdate = GraphQLDateTime.parseValue(filmCategory.categoryId.lastUpdate);
				return filmCategory;
			})
			inventory.rental = inventory.rental.map(rental => {
				rental.lastUpdate = GraphQLDateTime.parseValue(rental.lastUpdate);
				rental.customerId.lastUpdate = GraphQLDateTime.parseValue(rental.customerId.lastUpdate);
				rental.customerId.addressId.lastUpdate = GraphQLDateTime.parseValue(rental.customerId.addressId.lastUpdate);
				rental.customerId.addressId.cityId.lastUpdate = GraphQLDateTime.parseValue(rental.customerId.addressId.cityId.lastUpdate);
				return rental;
			})
			return inventory;
		})
		payment.staffId.managerStore.addressId.lastUpdate = GraphQLDateTime.parseValue(payment.staffId.managerStore.addressId.lastUpdate);
		payment.staffId.managerStore.addressId.cityId.lastUpdate = GraphQLDateTime.parseValue(payment.staffId.managerStore.addressId.cityId.lastUpdate);
		payment.staffId.managerStore.addressId.customer = payment.staffId.managerStore.addressId.customer.map(customer => {
			customer.lastUpdate = GraphQLDateTime.parseValue(customer.lastUpdate);
			customer.rental = customer.rental.map(rental => {
				rental.lastUpdate = GraphQLDateTime.parseValue(rental.lastUpdate);
				rental.inventoryId.lastUpdate = GraphQLDateTime.parseValue(rental.inventoryId.lastUpdate);
				rental.inventoryId.filmId.description = GraphQLBlob.parseValue(rental.inventoryId.filmId.description);
				rental.inventoryId.filmId.lastUpdate = GraphQLDateTime.parseValue(rental.inventoryId.filmId.lastUpdate);
				rental.inventoryId.filmId.languageId.lastUpdate = GraphQLDateTime.parseValue(rental.inventoryId.filmId.languageId.lastUpdate);
				if (rental.inventoryId.filmId.originalLanguageId != null) {
					rental.inventoryId.filmId.originalLanguageId.lastUpdate = GraphQLDateTime.parseValue(rental.inventoryId.filmId.originalLanguageId.lastUpdate);
				}
				rental.inventoryId.filmId.filmActor = rental.inventoryId.filmId.filmActor.map(filmActor => {
					filmActor.lastUpdate = GraphQLDateTime.parseValue(filmActor.lastUpdate);
					filmActor.actorId.lastUpdate = GraphQLDateTime.parseValue(filmActor.actorId.lastUpdate);
					return filmActor;
				})
				rental.inventoryId.filmId.filmCategory = rental.inventoryId.filmId.filmCategory.map(filmCategory => {
					filmCategory.lastUpdate = GraphQLDateTime.parseValue(filmCategory.lastUpdate);
					filmCategory.categoryId.lastUpdate = GraphQLDateTime.parseValue(filmCategory.categoryId.lastUpdate);
					return filmCategory;
				})
				return rental;
			})
			return customer;
		})
	}

	return payment;
}

export function decodeRental(args: Rental): Rental {
	const rental: any = cloneDeep(args);

	rental.lastUpdate = GraphQLDateTime.parseValue(rental.lastUpdate);
	rental.payment = rental.payment?.map(payment => {
		payment.lastUpdate = GraphQLDateTime.parseValue(payment.lastUpdate);
		payment.customerId.lastUpdate = GraphQLDateTime.parseValue(payment.customerId.lastUpdate);
		payment.customerId.addressId.lastUpdate = GraphQLDateTime.parseValue(payment.customerId.addressId.lastUpdate);
		payment.customerId.addressId.cityId.lastUpdate = GraphQLDateTime.parseValue(payment.customerId.addressId.cityId.lastUpdate);
		payment.customerId.addressId.staff = payment.customerId.addressId.staff.map(staff => {
			staff.picture = GraphQLBlob.parseValue(staff.picture);
			staff.lastUpdate = GraphQLDateTime.parseValue(staff.lastUpdate);
			staff.storeId.lastUpdate = GraphQLDateTime.parseValue(staff.storeId.lastUpdate);
			staff.storeId.inventory = staff.storeId.inventory.map(inventory => {
				inventory.lastUpdate = GraphQLDateTime.parseValue(inventory.lastUpdate);
				inventory.filmId.description = GraphQLBlob.parseValue(inventory.filmId.description);
				inventory.filmId.lastUpdate = GraphQLDateTime.parseValue(inventory.filmId.lastUpdate);
				inventory.filmId.languageId.lastUpdate = GraphQLDateTime.parseValue(inventory.filmId.languageId.lastUpdate);
				if (inventory.filmId.originalLanguageId != null) {
					inventory.filmId.originalLanguageId.lastUpdate = GraphQLDateTime.parseValue(inventory.filmId.originalLanguageId.lastUpdate);
				}
				inventory.filmId.filmActor = inventory.filmId.filmActor.map(filmActor => {
					filmActor.lastUpdate = GraphQLDateTime.parseValue(filmActor.lastUpdate);
					filmActor.actorId.lastUpdate = GraphQLDateTime.parseValue(filmActor.actorId.lastUpdate);
					return filmActor;
				})
				inventory.filmId.filmCategory = inventory.filmId.filmCategory.map(filmCategory => {
					filmCategory.lastUpdate = GraphQLDateTime.parseValue(filmCategory.lastUpdate);
					filmCategory.categoryId.lastUpdate = GraphQLDateTime.parseValue(filmCategory.categoryId.lastUpdate);
					return filmCategory;
				})
				return inventory;
			})
			if (staff.managerStore != null) {
				staff.managerStore.lastUpdate = GraphQLDateTime.parseValue(staff.managerStore.lastUpdate);
				staff.managerStore.inventory = staff.managerStore.inventory.map(inventory => {
					inventory.lastUpdate = GraphQLDateTime.parseValue(inventory.lastUpdate);
					inventory.filmId.description = GraphQLBlob.parseValue(inventory.filmId.description);
					inventory.filmId.lastUpdate = GraphQLDateTime.parseValue(inventory.filmId.lastUpdate);
					inventory.filmId.languageId.lastUpdate = GraphQLDateTime.parseValue(inventory.filmId.languageId.lastUpdate);
					if (inventory.filmId.originalLanguageId != null) {
						inventory.filmId.originalLanguageId.lastUpdate = GraphQLDateTime.parseValue(inventory.filmId.originalLanguageId.lastUpdate);
					}
					inventory.filmId.filmActor = inventory.filmId.filmActor.map(filmActor => {
						filmActor.lastUpdate = GraphQLDateTime.parseValue(filmActor.lastUpdate);
						filmActor.actorId.lastUpdate = GraphQLDateTime.parseValue(filmActor.actorId.lastUpdate);
						return filmActor;
					})
					inventory.filmId.filmCategory = inventory.filmId.filmCategory.map(filmCategory => {
						filmCategory.lastUpdate = GraphQLDateTime.parseValue(filmCategory.lastUpdate);
						filmCategory.categoryId.lastUpdate = GraphQLDateTime.parseValue(filmCategory.categoryId.lastUpdate);
						return filmCategory;
					})
					return inventory;
				})
			}
			return staff;
		})
		payment.customerId.addressId.store = payment.customerId.addressId.store.map(store => {
			store.lastUpdate = GraphQLDateTime.parseValue(store.lastUpdate);
			store.inventory = store.inventory.map(inventory => {
				inventory.lastUpdate = GraphQLDateTime.parseValue(inventory.lastUpdate);
				inventory.filmId.description = GraphQLBlob.parseValue(inventory.filmId.description);
				inventory.filmId.lastUpdate = GraphQLDateTime.parseValue(inventory.filmId.lastUpdate);
				inventory.filmId.languageId.lastUpdate = GraphQLDateTime.parseValue(inventory.filmId.languageId.lastUpdate);
				if (inventory.filmId.originalLanguageId != null) {
					inventory.filmId.originalLanguageId.lastUpdate = GraphQLDateTime.parseValue(inventory.filmId.originalLanguageId.lastUpdate);
				}
				inventory.filmId.filmActor = inventory.filmId.filmActor.map(filmActor => {
					filmActor.lastUpdate = GraphQLDateTime.parseValue(filmActor.lastUpdate);
					filmActor.actorId.lastUpdate = GraphQLDateTime.parseValue(filmActor.actorId.lastUpdate);
					return filmActor;
				})
				inventory.filmId.filmCategory = inventory.filmId.filmCategory.map(filmCategory => {
					filmCategory.lastUpdate = GraphQLDateTime.parseValue(filmCategory.lastUpdate);
					filmCategory.categoryId.lastUpdate = GraphQLDateTime.parseValue(filmCategory.categoryId.lastUpdate);
					return filmCategory;
				})
				return inventory;
			})
			store.staff = store.staff.map(staff => {
				staff.picture = GraphQLBlob.parseValue(staff.picture);
				staff.lastUpdate = GraphQLDateTime.parseValue(staff.lastUpdate);
				return staff;
			})
			if (store.managerStaffId != null) {
				store.managerStaffId.picture = GraphQLBlob.parseValue(store.managerStaffId.picture);
				store.managerStaffId.lastUpdate = GraphQLDateTime.parseValue(store.managerStaffId.lastUpdate);
			}
			return store;
		})
		payment.customerId.storeId.lastUpdate = GraphQLDateTime.parseValue(payment.customerId.storeId.lastUpdate);
		payment.customerId.storeId.inventory = payment.customerId.storeId.inventory.map(inventory => {
			inventory.lastUpdate = GraphQLDateTime.parseValue(inventory.lastUpdate);
			inventory.filmId.description = GraphQLBlob.parseValue(inventory.filmId.description);
			inventory.filmId.lastUpdate = GraphQLDateTime.parseValue(inventory.filmId.lastUpdate);
			inventory.filmId.languageId.lastUpdate = GraphQLDateTime.parseValue(inventory.filmId.languageId.lastUpdate);
			if (inventory.filmId.originalLanguageId != null) {
				inventory.filmId.originalLanguageId.lastUpdate = GraphQLDateTime.parseValue(inventory.filmId.originalLanguageId.lastUpdate);
			}
			inventory.filmId.filmActor = inventory.filmId.filmActor.map(filmActor => {
				filmActor.lastUpdate = GraphQLDateTime.parseValue(filmActor.lastUpdate);
				filmActor.actorId.lastUpdate = GraphQLDateTime.parseValue(filmActor.actorId.lastUpdate);
				return filmActor;
			})
			inventory.filmId.filmCategory = inventory.filmId.filmCategory.map(filmCategory => {
				filmCategory.lastUpdate = GraphQLDateTime.parseValue(filmCategory.lastUpdate);
				filmCategory.categoryId.lastUpdate = GraphQLDateTime.parseValue(filmCategory.categoryId.lastUpdate);
				return filmCategory;
			})
			return inventory;
		})
		payment.customerId.storeId.staff = payment.customerId.storeId.staff.map(staff => {
			staff.picture = GraphQLBlob.parseValue(staff.picture);
			staff.lastUpdate = GraphQLDateTime.parseValue(staff.lastUpdate);
			staff.addressId.lastUpdate = GraphQLDateTime.parseValue(staff.addressId.lastUpdate);
			staff.addressId.cityId.lastUpdate = GraphQLDateTime.parseValue(staff.addressId.cityId.lastUpdate);
			return staff;
		})
		payment.customerId.storeId.addressId.lastUpdate = GraphQLDateTime.parseValue(payment.customerId.storeId.addressId.lastUpdate);
		payment.customerId.storeId.addressId.cityId.lastUpdate = GraphQLDateTime.parseValue(payment.customerId.storeId.addressId.cityId.lastUpdate);
		payment.customerId.storeId.addressId.staff = payment.customerId.storeId.addressId.staff.map(staff => {
			staff.picture = GraphQLBlob.parseValue(staff.picture);
			staff.lastUpdate = GraphQLDateTime.parseValue(staff.lastUpdate);
			return staff;
		})
		if (payment.customerId.storeId.managerStaffId != null) {
			payment.customerId.storeId.managerStaffId.picture = GraphQLBlob.parseValue(payment.customerId.storeId.managerStaffId.picture);
			payment.customerId.storeId.managerStaffId.lastUpdate = GraphQLDateTime.parseValue(payment.customerId.storeId.managerStaffId.lastUpdate);
			payment.customerId.storeId.managerStaffId.addressId.lastUpdate = GraphQLDateTime.parseValue(payment.customerId.storeId.managerStaffId.addressId.lastUpdate);
			payment.customerId.storeId.managerStaffId.addressId.cityId.lastUpdate = GraphQLDateTime.parseValue(payment.customerId.storeId.managerStaffId.addressId.cityId.lastUpdate);
		}
		payment.staffId.picture = GraphQLBlob.parseValue(payment.staffId.picture);
		payment.staffId.lastUpdate = GraphQLDateTime.parseValue(payment.staffId.lastUpdate);
		payment.staffId.addressId.lastUpdate = GraphQLDateTime.parseValue(payment.staffId.addressId.lastUpdate);
		payment.staffId.addressId.cityId.lastUpdate = GraphQLDateTime.parseValue(payment.staffId.addressId.cityId.lastUpdate);
		payment.staffId.addressId.customer = payment.staffId.addressId.customer.map(customer => {
			customer.lastUpdate = GraphQLDateTime.parseValue(customer.lastUpdate);
			customer.storeId.lastUpdate = GraphQLDateTime.parseValue(customer.storeId.lastUpdate);
			customer.storeId.inventory = customer.storeId.inventory.map(inventory => {
				inventory.lastUpdate = GraphQLDateTime.parseValue(inventory.lastUpdate);
				inventory.filmId.description = GraphQLBlob.parseValue(inventory.filmId.description);
				inventory.filmId.lastUpdate = GraphQLDateTime.parseValue(inventory.filmId.lastUpdate);
				inventory.filmId.languageId.lastUpdate = GraphQLDateTime.parseValue(inventory.filmId.languageId.lastUpdate);
				if (inventory.filmId.originalLanguageId != null) {
					inventory.filmId.originalLanguageId.lastUpdate = GraphQLDateTime.parseValue(inventory.filmId.originalLanguageId.lastUpdate);
				}
				inventory.filmId.filmActor = inventory.filmId.filmActor.map(filmActor => {
					filmActor.lastUpdate = GraphQLDateTime.parseValue(filmActor.lastUpdate);
					filmActor.actorId.lastUpdate = GraphQLDateTime.parseValue(filmActor.actorId.lastUpdate);
					return filmActor;
				})
				inventory.filmId.filmCategory = inventory.filmId.filmCategory.map(filmCategory => {
					filmCategory.lastUpdate = GraphQLDateTime.parseValue(filmCategory.lastUpdate);
					filmCategory.categoryId.lastUpdate = GraphQLDateTime.parseValue(filmCategory.categoryId.lastUpdate);
					return filmCategory;
				})
				return inventory;
			})
			return customer;
		})
		payment.staffId.addressId.store = payment.staffId.addressId.store.map(store => {
			store.lastUpdate = GraphQLDateTime.parseValue(store.lastUpdate);
			store.customer = store.customer.map(customer => {
				customer.lastUpdate = GraphQLDateTime.parseValue(customer.lastUpdate);
				return customer;
			})
			store.inventory = store.inventory.map(inventory => {
				inventory.lastUpdate = GraphQLDateTime.parseValue(inventory.lastUpdate);
				inventory.filmId.description = GraphQLBlob.parseValue(inventory.filmId.description);
				inventory.filmId.lastUpdate = GraphQLDateTime.parseValue(inventory.filmId.lastUpdate);
				inventory.filmId.languageId.lastUpdate = GraphQLDateTime.parseValue(inventory.filmId.languageId.lastUpdate);
				if (inventory.filmId.originalLanguageId != null) {
					inventory.filmId.originalLanguageId.lastUpdate = GraphQLDateTime.parseValue(inventory.filmId.originalLanguageId.lastUpdate);
				}
				inventory.filmId.filmActor = inventory.filmId.filmActor.map(filmActor => {
					filmActor.lastUpdate = GraphQLDateTime.parseValue(filmActor.lastUpdate);
					filmActor.actorId.lastUpdate = GraphQLDateTime.parseValue(filmActor.actorId.lastUpdate);
					return filmActor;
				})
				inventory.filmId.filmCategory = inventory.filmId.filmCategory.map(filmCategory => {
					filmCategory.lastUpdate = GraphQLDateTime.parseValue(filmCategory.lastUpdate);
					filmCategory.categoryId.lastUpdate = GraphQLDateTime.parseValue(filmCategory.categoryId.lastUpdate);
					return filmCategory;
				})
				return inventory;
			})
			return store;
		})
		payment.staffId.storeId.lastUpdate = GraphQLDateTime.parseValue(payment.staffId.storeId.lastUpdate);
		payment.staffId.storeId.customer = payment.staffId.storeId.customer.map(customer => {
			customer.lastUpdate = GraphQLDateTime.parseValue(customer.lastUpdate);
			customer.addressId.lastUpdate = GraphQLDateTime.parseValue(customer.addressId.lastUpdate);
			customer.addressId.cityId.lastUpdate = GraphQLDateTime.parseValue(customer.addressId.cityId.lastUpdate);
			return customer;
		})
		payment.staffId.storeId.inventory = payment.staffId.storeId.inventory.map(inventory => {
			inventory.lastUpdate = GraphQLDateTime.parseValue(inventory.lastUpdate);
			inventory.filmId.description = GraphQLBlob.parseValue(inventory.filmId.description);
			inventory.filmId.lastUpdate = GraphQLDateTime.parseValue(inventory.filmId.lastUpdate);
			inventory.filmId.languageId.lastUpdate = GraphQLDateTime.parseValue(inventory.filmId.languageId.lastUpdate);
			if (inventory.filmId.originalLanguageId != null) {
				inventory.filmId.originalLanguageId.lastUpdate = GraphQLDateTime.parseValue(inventory.filmId.originalLanguageId.lastUpdate);
			}
			inventory.filmId.filmActor = inventory.filmId.filmActor.map(filmActor => {
				filmActor.lastUpdate = GraphQLDateTime.parseValue(filmActor.lastUpdate);
				filmActor.actorId.lastUpdate = GraphQLDateTime.parseValue(filmActor.actorId.lastUpdate);
				return filmActor;
			})
			inventory.filmId.filmCategory = inventory.filmId.filmCategory.map(filmCategory => {
				filmCategory.lastUpdate = GraphQLDateTime.parseValue(filmCategory.lastUpdate);
				filmCategory.categoryId.lastUpdate = GraphQLDateTime.parseValue(filmCategory.categoryId.lastUpdate);
				return filmCategory;
			})
			return inventory;
		})
		payment.staffId.storeId.addressId.lastUpdate = GraphQLDateTime.parseValue(payment.staffId.storeId.addressId.lastUpdate);
		payment.staffId.storeId.addressId.cityId.lastUpdate = GraphQLDateTime.parseValue(payment.staffId.storeId.addressId.cityId.lastUpdate);
		payment.staffId.storeId.addressId.customer = payment.staffId.storeId.addressId.customer.map(customer => {
			customer.lastUpdate = GraphQLDateTime.parseValue(customer.lastUpdate);
			return customer;
		})
		if (payment.staffId.managerStore != null) {
			payment.staffId.managerStore.lastUpdate = GraphQLDateTime.parseValue(payment.staffId.managerStore.lastUpdate);
			payment.staffId.managerStore.customer = payment.staffId.managerStore.customer.map(customer => {
				customer.lastUpdate = GraphQLDateTime.parseValue(customer.lastUpdate);
				customer.addressId.lastUpdate = GraphQLDateTime.parseValue(customer.addressId.lastUpdate);
				customer.addressId.cityId.lastUpdate = GraphQLDateTime.parseValue(customer.addressId.cityId.lastUpdate);
				return customer;
			})
			payment.staffId.managerStore.inventory = payment.staffId.managerStore.inventory.map(inventory => {
				inventory.lastUpdate = GraphQLDateTime.parseValue(inventory.lastUpdate);
				inventory.filmId.description = GraphQLBlob.parseValue(inventory.filmId.description);
				inventory.filmId.lastUpdate = GraphQLDateTime.parseValue(inventory.filmId.lastUpdate);
				inventory.filmId.languageId.lastUpdate = GraphQLDateTime.parseValue(inventory.filmId.languageId.lastUpdate);
				if (inventory.filmId.originalLanguageId != null) {
					inventory.filmId.originalLanguageId.lastUpdate = GraphQLDateTime.parseValue(inventory.filmId.originalLanguageId.lastUpdate);
				}
				inventory.filmId.filmActor = inventory.filmId.filmActor.map(filmActor => {
					filmActor.lastUpdate = GraphQLDateTime.parseValue(filmActor.lastUpdate);
					filmActor.actorId.lastUpdate = GraphQLDateTime.parseValue(filmActor.actorId.lastUpdate);
					return filmActor;
				})
				inventory.filmId.filmCategory = inventory.filmId.filmCategory.map(filmCategory => {
					filmCategory.lastUpdate = GraphQLDateTime.parseValue(filmCategory.lastUpdate);
					filmCategory.categoryId.lastUpdate = GraphQLDateTime.parseValue(filmCategory.categoryId.lastUpdate);
					return filmCategory;
				})
				return inventory;
			})
			payment.staffId.managerStore.addressId.lastUpdate = GraphQLDateTime.parseValue(payment.staffId.managerStore.addressId.lastUpdate);
			payment.staffId.managerStore.addressId.cityId.lastUpdate = GraphQLDateTime.parseValue(payment.staffId.managerStore.addressId.cityId.lastUpdate);
			payment.staffId.managerStore.addressId.customer = payment.staffId.managerStore.addressId.customer.map(customer => {
				customer.lastUpdate = GraphQLDateTime.parseValue(customer.lastUpdate);
				return customer;
			})
		}
		return payment;
	})
	rental.customerId.lastUpdate = GraphQLDateTime.parseValue(rental.customerId.lastUpdate);
	rental.customerId.addressId.lastUpdate = GraphQLDateTime.parseValue(rental.customerId.addressId.lastUpdate);
	rental.customerId.addressId.cityId.lastUpdate = GraphQLDateTime.parseValue(rental.customerId.addressId.cityId.lastUpdate);
	rental.customerId.addressId.staff = rental.customerId.addressId.staff.map(staff => {
		staff.picture = GraphQLBlob.parseValue(staff.picture);
		staff.lastUpdate = GraphQLDateTime.parseValue(staff.lastUpdate);
		staff.payment = staff.payment.map(payment => {
			payment.lastUpdate = GraphQLDateTime.parseValue(payment.lastUpdate);
			return payment;
		})
		staff.storeId.lastUpdate = GraphQLDateTime.parseValue(staff.storeId.lastUpdate);
		staff.storeId.inventory = staff.storeId.inventory.map(inventory => {
			inventory.lastUpdate = GraphQLDateTime.parseValue(inventory.lastUpdate);
			inventory.filmId.description = GraphQLBlob.parseValue(inventory.filmId.description);
			inventory.filmId.lastUpdate = GraphQLDateTime.parseValue(inventory.filmId.lastUpdate);
			inventory.filmId.languageId.lastUpdate = GraphQLDateTime.parseValue(inventory.filmId.languageId.lastUpdate);
			if (inventory.filmId.originalLanguageId != null) {
				inventory.filmId.originalLanguageId.lastUpdate = GraphQLDateTime.parseValue(inventory.filmId.originalLanguageId.lastUpdate);
			}
			inventory.filmId.filmActor = inventory.filmId.filmActor.map(filmActor => {
				filmActor.lastUpdate = GraphQLDateTime.parseValue(filmActor.lastUpdate);
				filmActor.actorId.lastUpdate = GraphQLDateTime.parseValue(filmActor.actorId.lastUpdate);
				return filmActor;
			})
			inventory.filmId.filmCategory = inventory.filmId.filmCategory.map(filmCategory => {
				filmCategory.lastUpdate = GraphQLDateTime.parseValue(filmCategory.lastUpdate);
				filmCategory.categoryId.lastUpdate = GraphQLDateTime.parseValue(filmCategory.categoryId.lastUpdate);
				return filmCategory;
			})
			return inventory;
		})
		if (staff.managerStore != null) {
			staff.managerStore.lastUpdate = GraphQLDateTime.parseValue(staff.managerStore.lastUpdate);
			staff.managerStore.inventory = staff.managerStore.inventory.map(inventory => {
				inventory.lastUpdate = GraphQLDateTime.parseValue(inventory.lastUpdate);
				inventory.filmId.description = GraphQLBlob.parseValue(inventory.filmId.description);
				inventory.filmId.lastUpdate = GraphQLDateTime.parseValue(inventory.filmId.lastUpdate);
				inventory.filmId.languageId.lastUpdate = GraphQLDateTime.parseValue(inventory.filmId.languageId.lastUpdate);
				if (inventory.filmId.originalLanguageId != null) {
					inventory.filmId.originalLanguageId.lastUpdate = GraphQLDateTime.parseValue(inventory.filmId.originalLanguageId.lastUpdate);
				}
				inventory.filmId.filmActor = inventory.filmId.filmActor.map(filmActor => {
					filmActor.lastUpdate = GraphQLDateTime.parseValue(filmActor.lastUpdate);
					filmActor.actorId.lastUpdate = GraphQLDateTime.parseValue(filmActor.actorId.lastUpdate);
					return filmActor;
				})
				inventory.filmId.filmCategory = inventory.filmId.filmCategory.map(filmCategory => {
					filmCategory.lastUpdate = GraphQLDateTime.parseValue(filmCategory.lastUpdate);
					filmCategory.categoryId.lastUpdate = GraphQLDateTime.parseValue(filmCategory.categoryId.lastUpdate);
					return filmCategory;
				})
				return inventory;
			})
		}
		return staff;
	})
	rental.customerId.addressId.store = rental.customerId.addressId.store.map(store => {
		store.lastUpdate = GraphQLDateTime.parseValue(store.lastUpdate);
		store.inventory = store.inventory.map(inventory => {
			inventory.lastUpdate = GraphQLDateTime.parseValue(inventory.lastUpdate);
			inventory.filmId.description = GraphQLBlob.parseValue(inventory.filmId.description);
			inventory.filmId.lastUpdate = GraphQLDateTime.parseValue(inventory.filmId.lastUpdate);
			inventory.filmId.languageId.lastUpdate = GraphQLDateTime.parseValue(inventory.filmId.languageId.lastUpdate);
			if (inventory.filmId.originalLanguageId != null) {
				inventory.filmId.originalLanguageId.lastUpdate = GraphQLDateTime.parseValue(inventory.filmId.originalLanguageId.lastUpdate);
			}
			inventory.filmId.filmActor = inventory.filmId.filmActor.map(filmActor => {
				filmActor.lastUpdate = GraphQLDateTime.parseValue(filmActor.lastUpdate);
				filmActor.actorId.lastUpdate = GraphQLDateTime.parseValue(filmActor.actorId.lastUpdate);
				return filmActor;
			})
			inventory.filmId.filmCategory = inventory.filmId.filmCategory.map(filmCategory => {
				filmCategory.lastUpdate = GraphQLDateTime.parseValue(filmCategory.lastUpdate);
				filmCategory.categoryId.lastUpdate = GraphQLDateTime.parseValue(filmCategory.categoryId.lastUpdate);
				return filmCategory;
			})
			return inventory;
		})
		store.staff = store.staff.map(staff => {
			staff.picture = GraphQLBlob.parseValue(staff.picture);
			staff.lastUpdate = GraphQLDateTime.parseValue(staff.lastUpdate);
			staff.payment = staff.payment.map(payment => {
				payment.lastUpdate = GraphQLDateTime.parseValue(payment.lastUpdate);
				return payment;
			})
			return staff;
		})
		if (store.managerStaffId != null) {
			store.managerStaffId.picture = GraphQLBlob.parseValue(store.managerStaffId.picture);
			store.managerStaffId.lastUpdate = GraphQLDateTime.parseValue(store.managerStaffId.lastUpdate);
			store.managerStaffId.payment = store.managerStaffId.payment.map(payment => {
				payment.lastUpdate = GraphQLDateTime.parseValue(payment.lastUpdate);
				return payment;
			})
		}
		return store;
	})
	rental.customerId.storeId.lastUpdate = GraphQLDateTime.parseValue(rental.customerId.storeId.lastUpdate);
	rental.customerId.storeId.inventory = rental.customerId.storeId.inventory.map(inventory => {
		inventory.lastUpdate = GraphQLDateTime.parseValue(inventory.lastUpdate);
		inventory.filmId.description = GraphQLBlob.parseValue(inventory.filmId.description);
		inventory.filmId.lastUpdate = GraphQLDateTime.parseValue(inventory.filmId.lastUpdate);
		inventory.filmId.languageId.lastUpdate = GraphQLDateTime.parseValue(inventory.filmId.languageId.lastUpdate);
		if (inventory.filmId.originalLanguageId != null) {
			inventory.filmId.originalLanguageId.lastUpdate = GraphQLDateTime.parseValue(inventory.filmId.originalLanguageId.lastUpdate);
		}
		inventory.filmId.filmActor = inventory.filmId.filmActor.map(filmActor => {
			filmActor.lastUpdate = GraphQLDateTime.parseValue(filmActor.lastUpdate);
			filmActor.actorId.lastUpdate = GraphQLDateTime.parseValue(filmActor.actorId.lastUpdate);
			return filmActor;
		})
		inventory.filmId.filmCategory = inventory.filmId.filmCategory.map(filmCategory => {
			filmCategory.lastUpdate = GraphQLDateTime.parseValue(filmCategory.lastUpdate);
			filmCategory.categoryId.lastUpdate = GraphQLDateTime.parseValue(filmCategory.categoryId.lastUpdate);
			return filmCategory;
		})
		return inventory;
	})
	rental.customerId.storeId.staff = rental.customerId.storeId.staff.map(staff => {
		staff.picture = GraphQLBlob.parseValue(staff.picture);
		staff.lastUpdate = GraphQLDateTime.parseValue(staff.lastUpdate);
		staff.payment = staff.payment.map(payment => {
			payment.lastUpdate = GraphQLDateTime.parseValue(payment.lastUpdate);
			return payment;
		})
		staff.addressId.lastUpdate = GraphQLDateTime.parseValue(staff.addressId.lastUpdate);
		staff.addressId.cityId.lastUpdate = GraphQLDateTime.parseValue(staff.addressId.cityId.lastUpdate);
		return staff;
	})
	rental.customerId.storeId.addressId.lastUpdate = GraphQLDateTime.parseValue(rental.customerId.storeId.addressId.lastUpdate);
	rental.customerId.storeId.addressId.cityId.lastUpdate = GraphQLDateTime.parseValue(rental.customerId.storeId.addressId.cityId.lastUpdate);
	rental.customerId.storeId.addressId.staff = rental.customerId.storeId.addressId.staff.map(staff => {
		staff.picture = GraphQLBlob.parseValue(staff.picture);
		staff.lastUpdate = GraphQLDateTime.parseValue(staff.lastUpdate);
		staff.payment = staff.payment.map(payment => {
			payment.lastUpdate = GraphQLDateTime.parseValue(payment.lastUpdate);
			return payment;
		})
		return staff;
	})
	if (rental.customerId.storeId.managerStaffId != null) {
		rental.customerId.storeId.managerStaffId.picture = GraphQLBlob.parseValue(rental.customerId.storeId.managerStaffId.picture);
		rental.customerId.storeId.managerStaffId.lastUpdate = GraphQLDateTime.parseValue(rental.customerId.storeId.managerStaffId.lastUpdate);
		rental.customerId.storeId.managerStaffId.payment = rental.customerId.storeId.managerStaffId.payment.map(payment => {
			payment.lastUpdate = GraphQLDateTime.parseValue(payment.lastUpdate);
			return payment;
		})
		rental.customerId.storeId.managerStaffId.addressId.lastUpdate = GraphQLDateTime.parseValue(rental.customerId.storeId.managerStaffId.addressId.lastUpdate);
		rental.customerId.storeId.managerStaffId.addressId.cityId.lastUpdate = GraphQLDateTime.parseValue(rental.customerId.storeId.managerStaffId.addressId.cityId.lastUpdate);
	}
	rental.customerId.payment = rental.customerId.payment.map(payment => {
		payment.lastUpdate = GraphQLDateTime.parseValue(payment.lastUpdate);
		payment.staffId.picture = GraphQLBlob.parseValue(payment.staffId.picture);
		payment.staffId.lastUpdate = GraphQLDateTime.parseValue(payment.staffId.lastUpdate);
		payment.staffId.addressId.lastUpdate = GraphQLDateTime.parseValue(payment.staffId.addressId.lastUpdate);
		payment.staffId.addressId.cityId.lastUpdate = GraphQLDateTime.parseValue(payment.staffId.addressId.cityId.lastUpdate);
		payment.staffId.addressId.store = payment.staffId.addressId.store.map(store => {
			store.lastUpdate = GraphQLDateTime.parseValue(store.lastUpdate);
			store.inventory = store.inventory.map(inventory => {
				inventory.lastUpdate = GraphQLDateTime.parseValue(inventory.lastUpdate);
				inventory.filmId.description = GraphQLBlob.parseValue(inventory.filmId.description);
				inventory.filmId.lastUpdate = GraphQLDateTime.parseValue(inventory.filmId.lastUpdate);
				inventory.filmId.languageId.lastUpdate = GraphQLDateTime.parseValue(inventory.filmId.languageId.lastUpdate);
				if (inventory.filmId.originalLanguageId != null) {
					inventory.filmId.originalLanguageId.lastUpdate = GraphQLDateTime.parseValue(inventory.filmId.originalLanguageId.lastUpdate);
				}
				inventory.filmId.filmActor = inventory.filmId.filmActor.map(filmActor => {
					filmActor.lastUpdate = GraphQLDateTime.parseValue(filmActor.lastUpdate);
					filmActor.actorId.lastUpdate = GraphQLDateTime.parseValue(filmActor.actorId.lastUpdate);
					return filmActor;
				})
				inventory.filmId.filmCategory = inventory.filmId.filmCategory.map(filmCategory => {
					filmCategory.lastUpdate = GraphQLDateTime.parseValue(filmCategory.lastUpdate);
					filmCategory.categoryId.lastUpdate = GraphQLDateTime.parseValue(filmCategory.categoryId.lastUpdate);
					return filmCategory;
				})
				return inventory;
			})
			return store;
		})
		payment.staffId.storeId.lastUpdate = GraphQLDateTime.parseValue(payment.staffId.storeId.lastUpdate);
		payment.staffId.storeId.inventory = payment.staffId.storeId.inventory.map(inventory => {
			inventory.lastUpdate = GraphQLDateTime.parseValue(inventory.lastUpdate);
			inventory.filmId.description = GraphQLBlob.parseValue(inventory.filmId.description);
			inventory.filmId.lastUpdate = GraphQLDateTime.parseValue(inventory.filmId.lastUpdate);
			inventory.filmId.languageId.lastUpdate = GraphQLDateTime.parseValue(inventory.filmId.languageId.lastUpdate);
			if (inventory.filmId.originalLanguageId != null) {
				inventory.filmId.originalLanguageId.lastUpdate = GraphQLDateTime.parseValue(inventory.filmId.originalLanguageId.lastUpdate);
			}
			inventory.filmId.filmActor = inventory.filmId.filmActor.map(filmActor => {
				filmActor.lastUpdate = GraphQLDateTime.parseValue(filmActor.lastUpdate);
				filmActor.actorId.lastUpdate = GraphQLDateTime.parseValue(filmActor.actorId.lastUpdate);
				return filmActor;
			})
			inventory.filmId.filmCategory = inventory.filmId.filmCategory.map(filmCategory => {
				filmCategory.lastUpdate = GraphQLDateTime.parseValue(filmCategory.lastUpdate);
				filmCategory.categoryId.lastUpdate = GraphQLDateTime.parseValue(filmCategory.categoryId.lastUpdate);
				return filmCategory;
			})
			return inventory;
		})
		payment.staffId.storeId.addressId.lastUpdate = GraphQLDateTime.parseValue(payment.staffId.storeId.addressId.lastUpdate);
		payment.staffId.storeId.addressId.cityId.lastUpdate = GraphQLDateTime.parseValue(payment.staffId.storeId.addressId.cityId.lastUpdate);
		if (payment.staffId.managerStore != null) {
			payment.staffId.managerStore.lastUpdate = GraphQLDateTime.parseValue(payment.staffId.managerStore.lastUpdate);
			payment.staffId.managerStore.inventory = payment.staffId.managerStore.inventory.map(inventory => {
				inventory.lastUpdate = GraphQLDateTime.parseValue(inventory.lastUpdate);
				inventory.filmId.description = GraphQLBlob.parseValue(inventory.filmId.description);
				inventory.filmId.lastUpdate = GraphQLDateTime.parseValue(inventory.filmId.lastUpdate);
				inventory.filmId.languageId.lastUpdate = GraphQLDateTime.parseValue(inventory.filmId.languageId.lastUpdate);
				if (inventory.filmId.originalLanguageId != null) {
					inventory.filmId.originalLanguageId.lastUpdate = GraphQLDateTime.parseValue(inventory.filmId.originalLanguageId.lastUpdate);
				}
				inventory.filmId.filmActor = inventory.filmId.filmActor.map(filmActor => {
					filmActor.lastUpdate = GraphQLDateTime.parseValue(filmActor.lastUpdate);
					filmActor.actorId.lastUpdate = GraphQLDateTime.parseValue(filmActor.actorId.lastUpdate);
					return filmActor;
				})
				inventory.filmId.filmCategory = inventory.filmId.filmCategory.map(filmCategory => {
					filmCategory.lastUpdate = GraphQLDateTime.parseValue(filmCategory.lastUpdate);
					filmCategory.categoryId.lastUpdate = GraphQLDateTime.parseValue(filmCategory.categoryId.lastUpdate);
					return filmCategory;
				})
				return inventory;
			})
			payment.staffId.managerStore.addressId.lastUpdate = GraphQLDateTime.parseValue(payment.staffId.managerStore.addressId.lastUpdate);
			payment.staffId.managerStore.addressId.cityId.lastUpdate = GraphQLDateTime.parseValue(payment.staffId.managerStore.addressId.cityId.lastUpdate);
		}
		return payment;
	})
	rental.inventoryId.lastUpdate = GraphQLDateTime.parseValue(rental.inventoryId.lastUpdate);
	rental.inventoryId.filmId.description = GraphQLBlob.parseValue(rental.inventoryId.filmId.description);
	rental.inventoryId.filmId.lastUpdate = GraphQLDateTime.parseValue(rental.inventoryId.filmId.lastUpdate);
	rental.inventoryId.filmId.languageId.lastUpdate = GraphQLDateTime.parseValue(rental.inventoryId.filmId.languageId.lastUpdate);
	if (rental.inventoryId.filmId.originalLanguageId != null) {
		rental.inventoryId.filmId.originalLanguageId.lastUpdate = GraphQLDateTime.parseValue(rental.inventoryId.filmId.originalLanguageId.lastUpdate);
	}
	rental.inventoryId.filmId.filmActor = rental.inventoryId.filmId.filmActor.map(filmActor => {
		filmActor.lastUpdate = GraphQLDateTime.parseValue(filmActor.lastUpdate);
		filmActor.actorId.lastUpdate = GraphQLDateTime.parseValue(filmActor.actorId.lastUpdate);
		return filmActor;
	})
	rental.inventoryId.filmId.filmCategory = rental.inventoryId.filmId.filmCategory.map(filmCategory => {
		filmCategory.lastUpdate = GraphQLDateTime.parseValue(filmCategory.lastUpdate);
		filmCategory.categoryId.lastUpdate = GraphQLDateTime.parseValue(filmCategory.categoryId.lastUpdate);
		return filmCategory;
	})
	rental.inventoryId.storeId.lastUpdate = GraphQLDateTime.parseValue(rental.inventoryId.storeId.lastUpdate);
	rental.inventoryId.storeId.customer = rental.inventoryId.storeId.customer.map(customer => {
		customer.lastUpdate = GraphQLDateTime.parseValue(customer.lastUpdate);
		customer.addressId.lastUpdate = GraphQLDateTime.parseValue(customer.addressId.lastUpdate);
		customer.addressId.cityId.lastUpdate = GraphQLDateTime.parseValue(customer.addressId.cityId.lastUpdate);
		customer.addressId.staff = customer.addressId.staff.map(staff => {
			staff.picture = GraphQLBlob.parseValue(staff.picture);
			staff.lastUpdate = GraphQLDateTime.parseValue(staff.lastUpdate);
			staff.payment = staff.payment.map(payment => {
				payment.lastUpdate = GraphQLDateTime.parseValue(payment.lastUpdate);
				return payment;
			})
			return staff;
		})
		customer.payment = customer.payment.map(payment => {
			payment.lastUpdate = GraphQLDateTime.parseValue(payment.lastUpdate);
			payment.staffId.picture = GraphQLBlob.parseValue(payment.staffId.picture);
			payment.staffId.lastUpdate = GraphQLDateTime.parseValue(payment.staffId.lastUpdate);
			payment.staffId.addressId.lastUpdate = GraphQLDateTime.parseValue(payment.staffId.addressId.lastUpdate);
			payment.staffId.addressId.cityId.lastUpdate = GraphQLDateTime.parseValue(payment.staffId.addressId.cityId.lastUpdate);
			return payment;
		})
		return customer;
	})
	rental.inventoryId.storeId.staff = rental.inventoryId.storeId.staff.map(staff => {
		staff.picture = GraphQLBlob.parseValue(staff.picture);
		staff.lastUpdate = GraphQLDateTime.parseValue(staff.lastUpdate);
		staff.payment = staff.payment.map(payment => {
			payment.lastUpdate = GraphQLDateTime.parseValue(payment.lastUpdate);
			payment.customerId.lastUpdate = GraphQLDateTime.parseValue(payment.customerId.lastUpdate);
			payment.customerId.addressId.lastUpdate = GraphQLDateTime.parseValue(payment.customerId.addressId.lastUpdate);
			payment.customerId.addressId.cityId.lastUpdate = GraphQLDateTime.parseValue(payment.customerId.addressId.cityId.lastUpdate);
			return payment;
		})
		staff.addressId.lastUpdate = GraphQLDateTime.parseValue(staff.addressId.lastUpdate);
		staff.addressId.cityId.lastUpdate = GraphQLDateTime.parseValue(staff.addressId.cityId.lastUpdate);
		staff.addressId.customer = staff.addressId.customer.map(customer => {
			customer.lastUpdate = GraphQLDateTime.parseValue(customer.lastUpdate);
			customer.payment = customer.payment.map(payment => {
				payment.lastUpdate = GraphQLDateTime.parseValue(payment.lastUpdate);
				return payment;
			})
			return customer;
		})
		return staff;
	})
	rental.inventoryId.storeId.addressId.lastUpdate = GraphQLDateTime.parseValue(rental.inventoryId.storeId.addressId.lastUpdate);
	rental.inventoryId.storeId.addressId.cityId.lastUpdate = GraphQLDateTime.parseValue(rental.inventoryId.storeId.addressId.cityId.lastUpdate);
	rental.inventoryId.storeId.addressId.customer = rental.inventoryId.storeId.addressId.customer.map(customer => {
		customer.lastUpdate = GraphQLDateTime.parseValue(customer.lastUpdate);
		customer.payment = customer.payment.map(payment => {
			payment.lastUpdate = GraphQLDateTime.parseValue(payment.lastUpdate);
			payment.staffId.picture = GraphQLBlob.parseValue(payment.staffId.picture);
			payment.staffId.lastUpdate = GraphQLDateTime.parseValue(payment.staffId.lastUpdate);
			return payment;
		})
		return customer;
	})
	rental.inventoryId.storeId.addressId.staff = rental.inventoryId.storeId.addressId.staff.map(staff => {
		staff.picture = GraphQLBlob.parseValue(staff.picture);
		staff.lastUpdate = GraphQLDateTime.parseValue(staff.lastUpdate);
		staff.payment = staff.payment.map(payment => {
			payment.lastUpdate = GraphQLDateTime.parseValue(payment.lastUpdate);
			payment.customerId.lastUpdate = GraphQLDateTime.parseValue(payment.customerId.lastUpdate);
			return payment;
		})
		return staff;
	})
	if (rental.inventoryId.storeId.managerStaffId != null) {
		rental.inventoryId.storeId.managerStaffId.picture = GraphQLBlob.parseValue(rental.inventoryId.storeId.managerStaffId.picture);
		rental.inventoryId.storeId.managerStaffId.lastUpdate = GraphQLDateTime.parseValue(rental.inventoryId.storeId.managerStaffId.lastUpdate);
		rental.inventoryId.storeId.managerStaffId.payment = rental.inventoryId.storeId.managerStaffId.payment.map(payment => {
			payment.lastUpdate = GraphQLDateTime.parseValue(payment.lastUpdate);
			payment.customerId.lastUpdate = GraphQLDateTime.parseValue(payment.customerId.lastUpdate);
			payment.customerId.addressId.lastUpdate = GraphQLDateTime.parseValue(payment.customerId.addressId.lastUpdate);
			payment.customerId.addressId.cityId.lastUpdate = GraphQLDateTime.parseValue(payment.customerId.addressId.cityId.lastUpdate);
			return payment;
		})
		rental.inventoryId.storeId.managerStaffId.addressId.lastUpdate = GraphQLDateTime.parseValue(rental.inventoryId.storeId.managerStaffId.addressId.lastUpdate);
		rental.inventoryId.storeId.managerStaffId.addressId.cityId.lastUpdate = GraphQLDateTime.parseValue(rental.inventoryId.storeId.managerStaffId.addressId.cityId.lastUpdate);
		rental.inventoryId.storeId.managerStaffId.addressId.customer = rental.inventoryId.storeId.managerStaffId.addressId.customer.map(customer => {
			customer.lastUpdate = GraphQLDateTime.parseValue(customer.lastUpdate);
			customer.payment = customer.payment.map(payment => {
				payment.lastUpdate = GraphQLDateTime.parseValue(payment.lastUpdate);
				return payment;
			})
			return customer;
		})
	}
	rental.staffId.picture = GraphQLBlob.parseValue(rental.staffId.picture);
	rental.staffId.lastUpdate = GraphQLDateTime.parseValue(rental.staffId.lastUpdate);
	rental.staffId.payment = rental.staffId.payment.map(payment => {
		payment.lastUpdate = GraphQLDateTime.parseValue(payment.lastUpdate);
		payment.customerId.lastUpdate = GraphQLDateTime.parseValue(payment.customerId.lastUpdate);
		payment.customerId.addressId.lastUpdate = GraphQLDateTime.parseValue(payment.customerId.addressId.lastUpdate);
		payment.customerId.addressId.cityId.lastUpdate = GraphQLDateTime.parseValue(payment.customerId.addressId.cityId.lastUpdate);
		payment.customerId.addressId.store = payment.customerId.addressId.store.map(store => {
			store.lastUpdate = GraphQLDateTime.parseValue(store.lastUpdate);
			store.inventory = store.inventory.map(inventory => {
				inventory.lastUpdate = GraphQLDateTime.parseValue(inventory.lastUpdate);
				inventory.filmId.description = GraphQLBlob.parseValue(inventory.filmId.description);
				inventory.filmId.lastUpdate = GraphQLDateTime.parseValue(inventory.filmId.lastUpdate);
				inventory.filmId.languageId.lastUpdate = GraphQLDateTime.parseValue(inventory.filmId.languageId.lastUpdate);
				if (inventory.filmId.originalLanguageId != null) {
					inventory.filmId.originalLanguageId.lastUpdate = GraphQLDateTime.parseValue(inventory.filmId.originalLanguageId.lastUpdate);
				}
				inventory.filmId.filmActor = inventory.filmId.filmActor.map(filmActor => {
					filmActor.lastUpdate = GraphQLDateTime.parseValue(filmActor.lastUpdate);
					filmActor.actorId.lastUpdate = GraphQLDateTime.parseValue(filmActor.actorId.lastUpdate);
					return filmActor;
				})
				inventory.filmId.filmCategory = inventory.filmId.filmCategory.map(filmCategory => {
					filmCategory.lastUpdate = GraphQLDateTime.parseValue(filmCategory.lastUpdate);
					filmCategory.categoryId.lastUpdate = GraphQLDateTime.parseValue(filmCategory.categoryId.lastUpdate);
					return filmCategory;
				})
				return inventory;
			})
			return store;
		})
		payment.customerId.storeId.lastUpdate = GraphQLDateTime.parseValue(payment.customerId.storeId.lastUpdate);
		payment.customerId.storeId.inventory = payment.customerId.storeId.inventory.map(inventory => {
			inventory.lastUpdate = GraphQLDateTime.parseValue(inventory.lastUpdate);
			inventory.filmId.description = GraphQLBlob.parseValue(inventory.filmId.description);
			inventory.filmId.lastUpdate = GraphQLDateTime.parseValue(inventory.filmId.lastUpdate);
			inventory.filmId.languageId.lastUpdate = GraphQLDateTime.parseValue(inventory.filmId.languageId.lastUpdate);
			if (inventory.filmId.originalLanguageId != null) {
				inventory.filmId.originalLanguageId.lastUpdate = GraphQLDateTime.parseValue(inventory.filmId.originalLanguageId.lastUpdate);
			}
			inventory.filmId.filmActor = inventory.filmId.filmActor.map(filmActor => {
				filmActor.lastUpdate = GraphQLDateTime.parseValue(filmActor.lastUpdate);
				filmActor.actorId.lastUpdate = GraphQLDateTime.parseValue(filmActor.actorId.lastUpdate);
				return filmActor;
			})
			inventory.filmId.filmCategory = inventory.filmId.filmCategory.map(filmCategory => {
				filmCategory.lastUpdate = GraphQLDateTime.parseValue(filmCategory.lastUpdate);
				filmCategory.categoryId.lastUpdate = GraphQLDateTime.parseValue(filmCategory.categoryId.lastUpdate);
				return filmCategory;
			})
			return inventory;
		})
		payment.customerId.storeId.addressId.lastUpdate = GraphQLDateTime.parseValue(payment.customerId.storeId.addressId.lastUpdate);
		payment.customerId.storeId.addressId.cityId.lastUpdate = GraphQLDateTime.parseValue(payment.customerId.storeId.addressId.cityId.lastUpdate);
		return payment;
	})
	rental.staffId.addressId.lastUpdate = GraphQLDateTime.parseValue(rental.staffId.addressId.lastUpdate);
	rental.staffId.addressId.cityId.lastUpdate = GraphQLDateTime.parseValue(rental.staffId.addressId.cityId.lastUpdate);
	rental.staffId.addressId.customer = rental.staffId.addressId.customer.map(customer => {
		customer.lastUpdate = GraphQLDateTime.parseValue(customer.lastUpdate);
		customer.storeId.lastUpdate = GraphQLDateTime.parseValue(customer.storeId.lastUpdate);
		customer.storeId.inventory = customer.storeId.inventory.map(inventory => {
			inventory.lastUpdate = GraphQLDateTime.parseValue(inventory.lastUpdate);
			inventory.filmId.description = GraphQLBlob.parseValue(inventory.filmId.description);
			inventory.filmId.lastUpdate = GraphQLDateTime.parseValue(inventory.filmId.lastUpdate);
			inventory.filmId.languageId.lastUpdate = GraphQLDateTime.parseValue(inventory.filmId.languageId.lastUpdate);
			if (inventory.filmId.originalLanguageId != null) {
				inventory.filmId.originalLanguageId.lastUpdate = GraphQLDateTime.parseValue(inventory.filmId.originalLanguageId.lastUpdate);
			}
			inventory.filmId.filmActor = inventory.filmId.filmActor.map(filmActor => {
				filmActor.lastUpdate = GraphQLDateTime.parseValue(filmActor.lastUpdate);
				filmActor.actorId.lastUpdate = GraphQLDateTime.parseValue(filmActor.actorId.lastUpdate);
				return filmActor;
			})
			inventory.filmId.filmCategory = inventory.filmId.filmCategory.map(filmCategory => {
				filmCategory.lastUpdate = GraphQLDateTime.parseValue(filmCategory.lastUpdate);
				filmCategory.categoryId.lastUpdate = GraphQLDateTime.parseValue(filmCategory.categoryId.lastUpdate);
				return filmCategory;
			})
			return inventory;
		})
		customer.payment = customer.payment.map(payment => {
			payment.lastUpdate = GraphQLDateTime.parseValue(payment.lastUpdate);
			return payment;
		})
		return customer;
	})
	rental.staffId.addressId.store = rental.staffId.addressId.store.map(store => {
		store.lastUpdate = GraphQLDateTime.parseValue(store.lastUpdate);
		store.customer = store.customer.map(customer => {
			customer.lastUpdate = GraphQLDateTime.parseValue(customer.lastUpdate);
			customer.payment = customer.payment.map(payment => {
				payment.lastUpdate = GraphQLDateTime.parseValue(payment.lastUpdate);
				return payment;
			})
			return customer;
		})
		store.inventory = store.inventory.map(inventory => {
			inventory.lastUpdate = GraphQLDateTime.parseValue(inventory.lastUpdate);
			inventory.filmId.description = GraphQLBlob.parseValue(inventory.filmId.description);
			inventory.filmId.lastUpdate = GraphQLDateTime.parseValue(inventory.filmId.lastUpdate);
			inventory.filmId.languageId.lastUpdate = GraphQLDateTime.parseValue(inventory.filmId.languageId.lastUpdate);
			if (inventory.filmId.originalLanguageId != null) {
				inventory.filmId.originalLanguageId.lastUpdate = GraphQLDateTime.parseValue(inventory.filmId.originalLanguageId.lastUpdate);
			}
			inventory.filmId.filmActor = inventory.filmId.filmActor.map(filmActor => {
				filmActor.lastUpdate = GraphQLDateTime.parseValue(filmActor.lastUpdate);
				filmActor.actorId.lastUpdate = GraphQLDateTime.parseValue(filmActor.actorId.lastUpdate);
				return filmActor;
			})
			inventory.filmId.filmCategory = inventory.filmId.filmCategory.map(filmCategory => {
				filmCategory.lastUpdate = GraphQLDateTime.parseValue(filmCategory.lastUpdate);
				filmCategory.categoryId.lastUpdate = GraphQLDateTime.parseValue(filmCategory.categoryId.lastUpdate);
				return filmCategory;
			})
			return inventory;
		})
		return store;
	})
	rental.staffId.storeId.lastUpdate = GraphQLDateTime.parseValue(rental.staffId.storeId.lastUpdate);
	rental.staffId.storeId.customer = rental.staffId.storeId.customer.map(customer => {
		customer.lastUpdate = GraphQLDateTime.parseValue(customer.lastUpdate);
		customer.addressId.lastUpdate = GraphQLDateTime.parseValue(customer.addressId.lastUpdate);
		customer.addressId.cityId.lastUpdate = GraphQLDateTime.parseValue(customer.addressId.cityId.lastUpdate);
		customer.payment = customer.payment.map(payment => {
			payment.lastUpdate = GraphQLDateTime.parseValue(payment.lastUpdate);
			return payment;
		})
		return customer;
	})
	rental.staffId.storeId.inventory = rental.staffId.storeId.inventory.map(inventory => {
		inventory.lastUpdate = GraphQLDateTime.parseValue(inventory.lastUpdate);
		inventory.filmId.description = GraphQLBlob.parseValue(inventory.filmId.description);
		inventory.filmId.lastUpdate = GraphQLDateTime.parseValue(inventory.filmId.lastUpdate);
		inventory.filmId.languageId.lastUpdate = GraphQLDateTime.parseValue(inventory.filmId.languageId.lastUpdate);
		if (inventory.filmId.originalLanguageId != null) {
			inventory.filmId.originalLanguageId.lastUpdate = GraphQLDateTime.parseValue(inventory.filmId.originalLanguageId.lastUpdate);
		}
		inventory.filmId.filmActor = inventory.filmId.filmActor.map(filmActor => {
			filmActor.lastUpdate = GraphQLDateTime.parseValue(filmActor.lastUpdate);
			filmActor.actorId.lastUpdate = GraphQLDateTime.parseValue(filmActor.actorId.lastUpdate);
			return filmActor;
		})
		inventory.filmId.filmCategory = inventory.filmId.filmCategory.map(filmCategory => {
			filmCategory.lastUpdate = GraphQLDateTime.parseValue(filmCategory.lastUpdate);
			filmCategory.categoryId.lastUpdate = GraphQLDateTime.parseValue(filmCategory.categoryId.lastUpdate);
			return filmCategory;
		})
		return inventory;
	})
	rental.staffId.storeId.addressId.lastUpdate = GraphQLDateTime.parseValue(rental.staffId.storeId.addressId.lastUpdate);
	rental.staffId.storeId.addressId.cityId.lastUpdate = GraphQLDateTime.parseValue(rental.staffId.storeId.addressId.cityId.lastUpdate);
	rental.staffId.storeId.addressId.customer = rental.staffId.storeId.addressId.customer.map(customer => {
		customer.lastUpdate = GraphQLDateTime.parseValue(customer.lastUpdate);
		customer.payment = customer.payment.map(payment => {
			payment.lastUpdate = GraphQLDateTime.parseValue(payment.lastUpdate);
			return payment;
		})
		return customer;
	})
	if (rental.staffId.managerStore != null) {
		rental.staffId.managerStore.lastUpdate = GraphQLDateTime.parseValue(rental.staffId.managerStore.lastUpdate);
		rental.staffId.managerStore.customer = rental.staffId.managerStore.customer.map(customer => {
			customer.lastUpdate = GraphQLDateTime.parseValue(customer.lastUpdate);
			customer.addressId.lastUpdate = GraphQLDateTime.parseValue(customer.addressId.lastUpdate);
			customer.addressId.cityId.lastUpdate = GraphQLDateTime.parseValue(customer.addressId.cityId.lastUpdate);
			customer.payment = customer.payment.map(payment => {
				payment.lastUpdate = GraphQLDateTime.parseValue(payment.lastUpdate);
				return payment;
			})
			return customer;
		})
		rental.staffId.managerStore.inventory = rental.staffId.managerStore.inventory.map(inventory => {
			inventory.lastUpdate = GraphQLDateTime.parseValue(inventory.lastUpdate);
			inventory.filmId.description = GraphQLBlob.parseValue(inventory.filmId.description);
			inventory.filmId.lastUpdate = GraphQLDateTime.parseValue(inventory.filmId.lastUpdate);
			inventory.filmId.languageId.lastUpdate = GraphQLDateTime.parseValue(inventory.filmId.languageId.lastUpdate);
			if (inventory.filmId.originalLanguageId != null) {
				inventory.filmId.originalLanguageId.lastUpdate = GraphQLDateTime.parseValue(inventory.filmId.originalLanguageId.lastUpdate);
			}
			inventory.filmId.filmActor = inventory.filmId.filmActor.map(filmActor => {
				filmActor.lastUpdate = GraphQLDateTime.parseValue(filmActor.lastUpdate);
				filmActor.actorId.lastUpdate = GraphQLDateTime.parseValue(filmActor.actorId.lastUpdate);
				return filmActor;
			})
			inventory.filmId.filmCategory = inventory.filmId.filmCategory.map(filmCategory => {
				filmCategory.lastUpdate = GraphQLDateTime.parseValue(filmCategory.lastUpdate);
				filmCategory.categoryId.lastUpdate = GraphQLDateTime.parseValue(filmCategory.categoryId.lastUpdate);
				return filmCategory;
			})
			return inventory;
		})
		rental.staffId.managerStore.addressId.lastUpdate = GraphQLDateTime.parseValue(rental.staffId.managerStore.addressId.lastUpdate);
		rental.staffId.managerStore.addressId.cityId.lastUpdate = GraphQLDateTime.parseValue(rental.staffId.managerStore.addressId.cityId.lastUpdate);
		rental.staffId.managerStore.addressId.customer = rental.staffId.managerStore.addressId.customer.map(customer => {
			customer.lastUpdate = GraphQLDateTime.parseValue(customer.lastUpdate);
			customer.payment = customer.payment.map(payment => {
				payment.lastUpdate = GraphQLDateTime.parseValue(payment.lastUpdate);
				return payment;
			})
			return customer;
		})
	}

	return rental;
}

export function decodeStaff(args: Staff): Staff {
	const staff: any = cloneDeep(args);

	staff.picture = GraphQLBlob.parseValue(staff.picture);
	staff.lastUpdate = GraphQLDateTime.parseValue(staff.lastUpdate);
	staff.payment = staff.payment.map(payment => {
		payment.lastUpdate = GraphQLDateTime.parseValue(payment.lastUpdate);
		payment.customerId.lastUpdate = GraphQLDateTime.parseValue(payment.customerId.lastUpdate);
		payment.customerId.addressId.lastUpdate = GraphQLDateTime.parseValue(payment.customerId.addressId.lastUpdate);
		payment.customerId.addressId.cityId.lastUpdate = GraphQLDateTime.parseValue(payment.customerId.addressId.cityId.lastUpdate);
		payment.customerId.addressId.store = payment.customerId.addressId.store.map(store => {
			store.lastUpdate = GraphQLDateTime.parseValue(store.lastUpdate);
			store.inventory = store.inventory.map(inventory => {
				inventory.lastUpdate = GraphQLDateTime.parseValue(inventory.lastUpdate);
				inventory.filmId.description = GraphQLBlob.parseValue(inventory.filmId.description);
				inventory.filmId.lastUpdate = GraphQLDateTime.parseValue(inventory.filmId.lastUpdate);
				inventory.filmId.languageId.lastUpdate = GraphQLDateTime.parseValue(inventory.filmId.languageId.lastUpdate);
				if (inventory.filmId.originalLanguageId != null) {
					inventory.filmId.originalLanguageId.lastUpdate = GraphQLDateTime.parseValue(inventory.filmId.originalLanguageId.lastUpdate);
				}
				inventory.filmId.filmActor = inventory.filmId.filmActor.map(filmActor => {
					filmActor.lastUpdate = GraphQLDateTime.parseValue(filmActor.lastUpdate);
					filmActor.actorId.lastUpdate = GraphQLDateTime.parseValue(filmActor.actorId.lastUpdate);
					return filmActor;
				})
				inventory.filmId.filmCategory = inventory.filmId.filmCategory.map(filmCategory => {
					filmCategory.lastUpdate = GraphQLDateTime.parseValue(filmCategory.lastUpdate);
					filmCategory.categoryId.lastUpdate = GraphQLDateTime.parseValue(filmCategory.categoryId.lastUpdate);
					return filmCategory;
				})
				inventory.rental = inventory.rental.map(rental => {
					rental.lastUpdate = GraphQLDateTime.parseValue(rental.lastUpdate);
					return rental;
				})
				return inventory;
			})
			return store;
		})
		payment.customerId.storeId.lastUpdate = GraphQLDateTime.parseValue(payment.customerId.storeId.lastUpdate);
		payment.customerId.storeId.inventory = payment.customerId.storeId.inventory.map(inventory => {
			inventory.lastUpdate = GraphQLDateTime.parseValue(inventory.lastUpdate);
			inventory.filmId.description = GraphQLBlob.parseValue(inventory.filmId.description);
			inventory.filmId.lastUpdate = GraphQLDateTime.parseValue(inventory.filmId.lastUpdate);
			inventory.filmId.languageId.lastUpdate = GraphQLDateTime.parseValue(inventory.filmId.languageId.lastUpdate);
			if (inventory.filmId.originalLanguageId != null) {
				inventory.filmId.originalLanguageId.lastUpdate = GraphQLDateTime.parseValue(inventory.filmId.originalLanguageId.lastUpdate);
			}
			inventory.filmId.filmActor = inventory.filmId.filmActor.map(filmActor => {
				filmActor.lastUpdate = GraphQLDateTime.parseValue(filmActor.lastUpdate);
				filmActor.actorId.lastUpdate = GraphQLDateTime.parseValue(filmActor.actorId.lastUpdate);
				return filmActor;
			})
			inventory.filmId.filmCategory = inventory.filmId.filmCategory.map(filmCategory => {
				filmCategory.lastUpdate = GraphQLDateTime.parseValue(filmCategory.lastUpdate);
				filmCategory.categoryId.lastUpdate = GraphQLDateTime.parseValue(filmCategory.categoryId.lastUpdate);
				return filmCategory;
			})
			inventory.rental = inventory.rental.map(rental => {
				rental.lastUpdate = GraphQLDateTime.parseValue(rental.lastUpdate);
				return rental;
			})
			return inventory;
		})
		payment.customerId.storeId.addressId.lastUpdate = GraphQLDateTime.parseValue(payment.customerId.storeId.addressId.lastUpdate);
		payment.customerId.storeId.addressId.cityId.lastUpdate = GraphQLDateTime.parseValue(payment.customerId.storeId.addressId.cityId.lastUpdate);
		payment.customerId.rental = payment.customerId.rental.map(rental => {
			rental.lastUpdate = GraphQLDateTime.parseValue(rental.lastUpdate);
			rental.inventoryId.lastUpdate = GraphQLDateTime.parseValue(rental.inventoryId.lastUpdate);
			rental.inventoryId.filmId.description = GraphQLBlob.parseValue(rental.inventoryId.filmId.description);
			rental.inventoryId.filmId.lastUpdate = GraphQLDateTime.parseValue(rental.inventoryId.filmId.lastUpdate);
			rental.inventoryId.filmId.languageId.lastUpdate = GraphQLDateTime.parseValue(rental.inventoryId.filmId.languageId.lastUpdate);
			if (rental.inventoryId.filmId.originalLanguageId != null) {
				rental.inventoryId.filmId.originalLanguageId.lastUpdate = GraphQLDateTime.parseValue(rental.inventoryId.filmId.originalLanguageId.lastUpdate);
			}
			rental.inventoryId.filmId.filmActor = rental.inventoryId.filmId.filmActor.map(filmActor => {
				filmActor.lastUpdate = GraphQLDateTime.parseValue(filmActor.lastUpdate);
				filmActor.actorId.lastUpdate = GraphQLDateTime.parseValue(filmActor.actorId.lastUpdate);
				return filmActor;
			})
			rental.inventoryId.filmId.filmCategory = rental.inventoryId.filmId.filmCategory.map(filmCategory => {
				filmCategory.lastUpdate = GraphQLDateTime.parseValue(filmCategory.lastUpdate);
				filmCategory.categoryId.lastUpdate = GraphQLDateTime.parseValue(filmCategory.categoryId.lastUpdate);
				return filmCategory;
			})
			rental.inventoryId.storeId.lastUpdate = GraphQLDateTime.parseValue(rental.inventoryId.storeId.lastUpdate);
			rental.inventoryId.storeId.addressId.lastUpdate = GraphQLDateTime.parseValue(rental.inventoryId.storeId.addressId.lastUpdate);
			rental.inventoryId.storeId.addressId.cityId.lastUpdate = GraphQLDateTime.parseValue(rental.inventoryId.storeId.addressId.cityId.lastUpdate);
			return rental;
		})
		if (payment.rentalId != null) {
			payment.rentalId.lastUpdate = GraphQLDateTime.parseValue(payment.rentalId.lastUpdate);
			payment.rentalId.customerId.lastUpdate = GraphQLDateTime.parseValue(payment.rentalId.customerId.lastUpdate);
			payment.rentalId.customerId.addressId.lastUpdate = GraphQLDateTime.parseValue(payment.rentalId.customerId.addressId.lastUpdate);
			payment.rentalId.customerId.addressId.cityId.lastUpdate = GraphQLDateTime.parseValue(payment.rentalId.customerId.addressId.cityId.lastUpdate);
			payment.rentalId.customerId.addressId.store = payment.rentalId.customerId.addressId.store.map(store => {
				store.lastUpdate = GraphQLDateTime.parseValue(store.lastUpdate);
				store.inventory = store.inventory.map(inventory => {
					inventory.lastUpdate = GraphQLDateTime.parseValue(inventory.lastUpdate);
					inventory.filmId.description = GraphQLBlob.parseValue(inventory.filmId.description);
					inventory.filmId.lastUpdate = GraphQLDateTime.parseValue(inventory.filmId.lastUpdate);
					inventory.filmId.languageId.lastUpdate = GraphQLDateTime.parseValue(inventory.filmId.languageId.lastUpdate);
					if (inventory.filmId.originalLanguageId != null) {
						inventory.filmId.originalLanguageId.lastUpdate = GraphQLDateTime.parseValue(inventory.filmId.originalLanguageId.lastUpdate);
					}
					inventory.filmId.filmActor = inventory.filmId.filmActor.map(filmActor => {
						filmActor.lastUpdate = GraphQLDateTime.parseValue(filmActor.lastUpdate);
						filmActor.actorId.lastUpdate = GraphQLDateTime.parseValue(filmActor.actorId.lastUpdate);
						return filmActor;
					})
					inventory.filmId.filmCategory = inventory.filmId.filmCategory.map(filmCategory => {
						filmCategory.lastUpdate = GraphQLDateTime.parseValue(filmCategory.lastUpdate);
						filmCategory.categoryId.lastUpdate = GraphQLDateTime.parseValue(filmCategory.categoryId.lastUpdate);
						return filmCategory;
					})
					return inventory;
				})
				return store;
			})
			payment.rentalId.customerId.storeId.lastUpdate = GraphQLDateTime.parseValue(payment.rentalId.customerId.storeId.lastUpdate);
			payment.rentalId.customerId.storeId.inventory = payment.rentalId.customerId.storeId.inventory.map(inventory => {
				inventory.lastUpdate = GraphQLDateTime.parseValue(inventory.lastUpdate);
				inventory.filmId.description = GraphQLBlob.parseValue(inventory.filmId.description);
				inventory.filmId.lastUpdate = GraphQLDateTime.parseValue(inventory.filmId.lastUpdate);
				inventory.filmId.languageId.lastUpdate = GraphQLDateTime.parseValue(inventory.filmId.languageId.lastUpdate);
				if (inventory.filmId.originalLanguageId != null) {
					inventory.filmId.originalLanguageId.lastUpdate = GraphQLDateTime.parseValue(inventory.filmId.originalLanguageId.lastUpdate);
				}
				inventory.filmId.filmActor = inventory.filmId.filmActor.map(filmActor => {
					filmActor.lastUpdate = GraphQLDateTime.parseValue(filmActor.lastUpdate);
					filmActor.actorId.lastUpdate = GraphQLDateTime.parseValue(filmActor.actorId.lastUpdate);
					return filmActor;
				})
				inventory.filmId.filmCategory = inventory.filmId.filmCategory.map(filmCategory => {
					filmCategory.lastUpdate = GraphQLDateTime.parseValue(filmCategory.lastUpdate);
					filmCategory.categoryId.lastUpdate = GraphQLDateTime.parseValue(filmCategory.categoryId.lastUpdate);
					return filmCategory;
				})
				return inventory;
			})
			payment.rentalId.customerId.storeId.addressId.lastUpdate = GraphQLDateTime.parseValue(payment.rentalId.customerId.storeId.addressId.lastUpdate);
			payment.rentalId.customerId.storeId.addressId.cityId.lastUpdate = GraphQLDateTime.parseValue(payment.rentalId.customerId.storeId.addressId.cityId.lastUpdate);
			payment.rentalId.inventoryId.lastUpdate = GraphQLDateTime.parseValue(payment.rentalId.inventoryId.lastUpdate);
			payment.rentalId.inventoryId.filmId.description = GraphQLBlob.parseValue(payment.rentalId.inventoryId.filmId.description);
			payment.rentalId.inventoryId.filmId.lastUpdate = GraphQLDateTime.parseValue(payment.rentalId.inventoryId.filmId.lastUpdate);
			payment.rentalId.inventoryId.filmId.languageId.lastUpdate = GraphQLDateTime.parseValue(payment.rentalId.inventoryId.filmId.languageId.lastUpdate);
			if (payment.rentalId.inventoryId.filmId.originalLanguageId != null) {
				payment.rentalId.inventoryId.filmId.originalLanguageId.lastUpdate = GraphQLDateTime.parseValue(payment.rentalId.inventoryId.filmId.originalLanguageId.lastUpdate);
			}
			payment.rentalId.inventoryId.filmId.filmActor = payment.rentalId.inventoryId.filmId.filmActor.map(filmActor => {
				filmActor.lastUpdate = GraphQLDateTime.parseValue(filmActor.lastUpdate);
				filmActor.actorId.lastUpdate = GraphQLDateTime.parseValue(filmActor.actorId.lastUpdate);
				return filmActor;
			})
			payment.rentalId.inventoryId.filmId.filmCategory = payment.rentalId.inventoryId.filmId.filmCategory.map(filmCategory => {
				filmCategory.lastUpdate = GraphQLDateTime.parseValue(filmCategory.lastUpdate);
				filmCategory.categoryId.lastUpdate = GraphQLDateTime.parseValue(filmCategory.categoryId.lastUpdate);
				return filmCategory;
			})
			payment.rentalId.inventoryId.storeId.lastUpdate = GraphQLDateTime.parseValue(payment.rentalId.inventoryId.storeId.lastUpdate);
			payment.rentalId.inventoryId.storeId.customer = payment.rentalId.inventoryId.storeId.customer.map(customer => {
				customer.lastUpdate = GraphQLDateTime.parseValue(customer.lastUpdate);
				customer.addressId.lastUpdate = GraphQLDateTime.parseValue(customer.addressId.lastUpdate);
				customer.addressId.cityId.lastUpdate = GraphQLDateTime.parseValue(customer.addressId.cityId.lastUpdate);
				return customer;
			})
			payment.rentalId.inventoryId.storeId.addressId.lastUpdate = GraphQLDateTime.parseValue(payment.rentalId.inventoryId.storeId.addressId.lastUpdate);
			payment.rentalId.inventoryId.storeId.addressId.cityId.lastUpdate = GraphQLDateTime.parseValue(payment.rentalId.inventoryId.storeId.addressId.cityId.lastUpdate);
			payment.rentalId.inventoryId.storeId.addressId.customer = payment.rentalId.inventoryId.storeId.addressId.customer.map(customer => {
				customer.lastUpdate = GraphQLDateTime.parseValue(customer.lastUpdate);
				return customer;
			})
		}
		return payment;
	})
	staff.rental = staff.rental.map(rental => {
		rental.lastUpdate = GraphQLDateTime.parseValue(rental.lastUpdate);
		rental.payment = rental.payment?.map(payment => {
			payment.lastUpdate = GraphQLDateTime.parseValue(payment.lastUpdate);
			payment.customerId.lastUpdate = GraphQLDateTime.parseValue(payment.customerId.lastUpdate);
			payment.customerId.addressId.lastUpdate = GraphQLDateTime.parseValue(payment.customerId.addressId.lastUpdate);
			payment.customerId.addressId.cityId.lastUpdate = GraphQLDateTime.parseValue(payment.customerId.addressId.cityId.lastUpdate);
			payment.customerId.addressId.store = payment.customerId.addressId.store.map(store => {
				store.lastUpdate = GraphQLDateTime.parseValue(store.lastUpdate);
				store.inventory = store.inventory.map(inventory => {
					inventory.lastUpdate = GraphQLDateTime.parseValue(inventory.lastUpdate);
					inventory.filmId.description = GraphQLBlob.parseValue(inventory.filmId.description);
					inventory.filmId.lastUpdate = GraphQLDateTime.parseValue(inventory.filmId.lastUpdate);
					inventory.filmId.languageId.lastUpdate = GraphQLDateTime.parseValue(inventory.filmId.languageId.lastUpdate);
					if (inventory.filmId.originalLanguageId != null) {
						inventory.filmId.originalLanguageId.lastUpdate = GraphQLDateTime.parseValue(inventory.filmId.originalLanguageId.lastUpdate);
					}
					inventory.filmId.filmActor = inventory.filmId.filmActor.map(filmActor => {
						filmActor.lastUpdate = GraphQLDateTime.parseValue(filmActor.lastUpdate);
						filmActor.actorId.lastUpdate = GraphQLDateTime.parseValue(filmActor.actorId.lastUpdate);
						return filmActor;
					})
					inventory.filmId.filmCategory = inventory.filmId.filmCategory.map(filmCategory => {
						filmCategory.lastUpdate = GraphQLDateTime.parseValue(filmCategory.lastUpdate);
						filmCategory.categoryId.lastUpdate = GraphQLDateTime.parseValue(filmCategory.categoryId.lastUpdate);
						return filmCategory;
					})
					return inventory;
				})
				return store;
			})
			payment.customerId.storeId.lastUpdate = GraphQLDateTime.parseValue(payment.customerId.storeId.lastUpdate);
			payment.customerId.storeId.inventory = payment.customerId.storeId.inventory.map(inventory => {
				inventory.lastUpdate = GraphQLDateTime.parseValue(inventory.lastUpdate);
				inventory.filmId.description = GraphQLBlob.parseValue(inventory.filmId.description);
				inventory.filmId.lastUpdate = GraphQLDateTime.parseValue(inventory.filmId.lastUpdate);
				inventory.filmId.languageId.lastUpdate = GraphQLDateTime.parseValue(inventory.filmId.languageId.lastUpdate);
				if (inventory.filmId.originalLanguageId != null) {
					inventory.filmId.originalLanguageId.lastUpdate = GraphQLDateTime.parseValue(inventory.filmId.originalLanguageId.lastUpdate);
				}
				inventory.filmId.filmActor = inventory.filmId.filmActor.map(filmActor => {
					filmActor.lastUpdate = GraphQLDateTime.parseValue(filmActor.lastUpdate);
					filmActor.actorId.lastUpdate = GraphQLDateTime.parseValue(filmActor.actorId.lastUpdate);
					return filmActor;
				})
				inventory.filmId.filmCategory = inventory.filmId.filmCategory.map(filmCategory => {
					filmCategory.lastUpdate = GraphQLDateTime.parseValue(filmCategory.lastUpdate);
					filmCategory.categoryId.lastUpdate = GraphQLDateTime.parseValue(filmCategory.categoryId.lastUpdate);
					return filmCategory;
				})
				return inventory;
			})
			payment.customerId.storeId.addressId.lastUpdate = GraphQLDateTime.parseValue(payment.customerId.storeId.addressId.lastUpdate);
			payment.customerId.storeId.addressId.cityId.lastUpdate = GraphQLDateTime.parseValue(payment.customerId.storeId.addressId.cityId.lastUpdate);
			return payment;
		})
		rental.customerId.lastUpdate = GraphQLDateTime.parseValue(rental.customerId.lastUpdate);
		rental.customerId.addressId.lastUpdate = GraphQLDateTime.parseValue(rental.customerId.addressId.lastUpdate);
		rental.customerId.addressId.cityId.lastUpdate = GraphQLDateTime.parseValue(rental.customerId.addressId.cityId.lastUpdate);
		rental.customerId.addressId.store = rental.customerId.addressId.store.map(store => {
			store.lastUpdate = GraphQLDateTime.parseValue(store.lastUpdate);
			store.inventory = store.inventory.map(inventory => {
				inventory.lastUpdate = GraphQLDateTime.parseValue(inventory.lastUpdate);
				inventory.filmId.description = GraphQLBlob.parseValue(inventory.filmId.description);
				inventory.filmId.lastUpdate = GraphQLDateTime.parseValue(inventory.filmId.lastUpdate);
				inventory.filmId.languageId.lastUpdate = GraphQLDateTime.parseValue(inventory.filmId.languageId.lastUpdate);
				if (inventory.filmId.originalLanguageId != null) {
					inventory.filmId.originalLanguageId.lastUpdate = GraphQLDateTime.parseValue(inventory.filmId.originalLanguageId.lastUpdate);
				}
				inventory.filmId.filmActor = inventory.filmId.filmActor.map(filmActor => {
					filmActor.lastUpdate = GraphQLDateTime.parseValue(filmActor.lastUpdate);
					filmActor.actorId.lastUpdate = GraphQLDateTime.parseValue(filmActor.actorId.lastUpdate);
					return filmActor;
				})
				inventory.filmId.filmCategory = inventory.filmId.filmCategory.map(filmCategory => {
					filmCategory.lastUpdate = GraphQLDateTime.parseValue(filmCategory.lastUpdate);
					filmCategory.categoryId.lastUpdate = GraphQLDateTime.parseValue(filmCategory.categoryId.lastUpdate);
					return filmCategory;
				})
				return inventory;
			})
			return store;
		})
		rental.customerId.storeId.lastUpdate = GraphQLDateTime.parseValue(rental.customerId.storeId.lastUpdate);
		rental.customerId.storeId.inventory = rental.customerId.storeId.inventory.map(inventory => {
			inventory.lastUpdate = GraphQLDateTime.parseValue(inventory.lastUpdate);
			inventory.filmId.description = GraphQLBlob.parseValue(inventory.filmId.description);
			inventory.filmId.lastUpdate = GraphQLDateTime.parseValue(inventory.filmId.lastUpdate);
			inventory.filmId.languageId.lastUpdate = GraphQLDateTime.parseValue(inventory.filmId.languageId.lastUpdate);
			if (inventory.filmId.originalLanguageId != null) {
				inventory.filmId.originalLanguageId.lastUpdate = GraphQLDateTime.parseValue(inventory.filmId.originalLanguageId.lastUpdate);
			}
			inventory.filmId.filmActor = inventory.filmId.filmActor.map(filmActor => {
				filmActor.lastUpdate = GraphQLDateTime.parseValue(filmActor.lastUpdate);
				filmActor.actorId.lastUpdate = GraphQLDateTime.parseValue(filmActor.actorId.lastUpdate);
				return filmActor;
			})
			inventory.filmId.filmCategory = inventory.filmId.filmCategory.map(filmCategory => {
				filmCategory.lastUpdate = GraphQLDateTime.parseValue(filmCategory.lastUpdate);
				filmCategory.categoryId.lastUpdate = GraphQLDateTime.parseValue(filmCategory.categoryId.lastUpdate);
				return filmCategory;
			})
			return inventory;
		})
		rental.customerId.storeId.addressId.lastUpdate = GraphQLDateTime.parseValue(rental.customerId.storeId.addressId.lastUpdate);
		rental.customerId.storeId.addressId.cityId.lastUpdate = GraphQLDateTime.parseValue(rental.customerId.storeId.addressId.cityId.lastUpdate);
		rental.customerId.payment = rental.customerId.payment.map(payment => {
			payment.lastUpdate = GraphQLDateTime.parseValue(payment.lastUpdate);
			return payment;
		})
		rental.inventoryId.lastUpdate = GraphQLDateTime.parseValue(rental.inventoryId.lastUpdate);
		rental.inventoryId.filmId.description = GraphQLBlob.parseValue(rental.inventoryId.filmId.description);
		rental.inventoryId.filmId.lastUpdate = GraphQLDateTime.parseValue(rental.inventoryId.filmId.lastUpdate);
		rental.inventoryId.filmId.languageId.lastUpdate = GraphQLDateTime.parseValue(rental.inventoryId.filmId.languageId.lastUpdate);
		if (rental.inventoryId.filmId.originalLanguageId != null) {
			rental.inventoryId.filmId.originalLanguageId.lastUpdate = GraphQLDateTime.parseValue(rental.inventoryId.filmId.originalLanguageId.lastUpdate);
		}
		rental.inventoryId.filmId.filmActor = rental.inventoryId.filmId.filmActor.map(filmActor => {
			filmActor.lastUpdate = GraphQLDateTime.parseValue(filmActor.lastUpdate);
			filmActor.actorId.lastUpdate = GraphQLDateTime.parseValue(filmActor.actorId.lastUpdate);
			return filmActor;
		})
		rental.inventoryId.filmId.filmCategory = rental.inventoryId.filmId.filmCategory.map(filmCategory => {
			filmCategory.lastUpdate = GraphQLDateTime.parseValue(filmCategory.lastUpdate);
			filmCategory.categoryId.lastUpdate = GraphQLDateTime.parseValue(filmCategory.categoryId.lastUpdate);
			return filmCategory;
		})
		rental.inventoryId.storeId.lastUpdate = GraphQLDateTime.parseValue(rental.inventoryId.storeId.lastUpdate);
		rental.inventoryId.storeId.customer = rental.inventoryId.storeId.customer.map(customer => {
			customer.lastUpdate = GraphQLDateTime.parseValue(customer.lastUpdate);
			customer.addressId.lastUpdate = GraphQLDateTime.parseValue(customer.addressId.lastUpdate);
			customer.addressId.cityId.lastUpdate = GraphQLDateTime.parseValue(customer.addressId.cityId.lastUpdate);
			customer.payment = customer.payment.map(payment => {
				payment.lastUpdate = GraphQLDateTime.parseValue(payment.lastUpdate);
				return payment;
			})
			return customer;
		})
		rental.inventoryId.storeId.addressId.lastUpdate = GraphQLDateTime.parseValue(rental.inventoryId.storeId.addressId.lastUpdate);
		rental.inventoryId.storeId.addressId.cityId.lastUpdate = GraphQLDateTime.parseValue(rental.inventoryId.storeId.addressId.cityId.lastUpdate);
		rental.inventoryId.storeId.addressId.customer = rental.inventoryId.storeId.addressId.customer.map(customer => {
			customer.lastUpdate = GraphQLDateTime.parseValue(customer.lastUpdate);
			customer.payment = customer.payment.map(payment => {
				payment.lastUpdate = GraphQLDateTime.parseValue(payment.lastUpdate);
				return payment;
			})
			return customer;
		})
		return rental;
	})
	staff.addressId.lastUpdate = GraphQLDateTime.parseValue(staff.addressId.lastUpdate);
	staff.addressId.cityId.lastUpdate = GraphQLDateTime.parseValue(staff.addressId.cityId.lastUpdate);
	staff.addressId.customer = staff.addressId.customer.map(customer => {
		customer.lastUpdate = GraphQLDateTime.parseValue(customer.lastUpdate);
		customer.storeId.lastUpdate = GraphQLDateTime.parseValue(customer.storeId.lastUpdate);
		customer.storeId.inventory = customer.storeId.inventory.map(inventory => {
			inventory.lastUpdate = GraphQLDateTime.parseValue(inventory.lastUpdate);
			inventory.filmId.description = GraphQLBlob.parseValue(inventory.filmId.description);
			inventory.filmId.lastUpdate = GraphQLDateTime.parseValue(inventory.filmId.lastUpdate);
			inventory.filmId.languageId.lastUpdate = GraphQLDateTime.parseValue(inventory.filmId.languageId.lastUpdate);
			if (inventory.filmId.originalLanguageId != null) {
				inventory.filmId.originalLanguageId.lastUpdate = GraphQLDateTime.parseValue(inventory.filmId.originalLanguageId.lastUpdate);
			}
			inventory.filmId.filmActor = inventory.filmId.filmActor.map(filmActor => {
				filmActor.lastUpdate = GraphQLDateTime.parseValue(filmActor.lastUpdate);
				filmActor.actorId.lastUpdate = GraphQLDateTime.parseValue(filmActor.actorId.lastUpdate);
				return filmActor;
			})
			inventory.filmId.filmCategory = inventory.filmId.filmCategory.map(filmCategory => {
				filmCategory.lastUpdate = GraphQLDateTime.parseValue(filmCategory.lastUpdate);
				filmCategory.categoryId.lastUpdate = GraphQLDateTime.parseValue(filmCategory.categoryId.lastUpdate);
				return filmCategory;
			})
			inventory.rental = inventory.rental.map(rental => {
				rental.lastUpdate = GraphQLDateTime.parseValue(rental.lastUpdate);
				rental.payment = rental.payment?.map(payment => {
					payment.lastUpdate = GraphQLDateTime.parseValue(payment.lastUpdate);
					return payment;
				})
				return rental;
			})
			return inventory;
		})
		customer.payment = customer.payment.map(payment => {
			payment.lastUpdate = GraphQLDateTime.parseValue(payment.lastUpdate);
			if (payment.rentalId != null) {
				payment.rentalId.lastUpdate = GraphQLDateTime.parseValue(payment.rentalId.lastUpdate);
				payment.rentalId.inventoryId.lastUpdate = GraphQLDateTime.parseValue(payment.rentalId.inventoryId.lastUpdate);
				payment.rentalId.inventoryId.filmId.description = GraphQLBlob.parseValue(payment.rentalId.inventoryId.filmId.description);
				payment.rentalId.inventoryId.filmId.lastUpdate = GraphQLDateTime.parseValue(payment.rentalId.inventoryId.filmId.lastUpdate);
				payment.rentalId.inventoryId.filmId.languageId.lastUpdate = GraphQLDateTime.parseValue(payment.rentalId.inventoryId.filmId.languageId.lastUpdate);
				if (payment.rentalId.inventoryId.filmId.originalLanguageId != null) {
					payment.rentalId.inventoryId.filmId.originalLanguageId.lastUpdate = GraphQLDateTime.parseValue(payment.rentalId.inventoryId.filmId.originalLanguageId.lastUpdate);
				}
				payment.rentalId.inventoryId.filmId.filmActor = payment.rentalId.inventoryId.filmId.filmActor.map(filmActor => {
					filmActor.lastUpdate = GraphQLDateTime.parseValue(filmActor.lastUpdate);
					filmActor.actorId.lastUpdate = GraphQLDateTime.parseValue(filmActor.actorId.lastUpdate);
					return filmActor;
				})
				payment.rentalId.inventoryId.filmId.filmCategory = payment.rentalId.inventoryId.filmId.filmCategory.map(filmCategory => {
					filmCategory.lastUpdate = GraphQLDateTime.parseValue(filmCategory.lastUpdate);
					filmCategory.categoryId.lastUpdate = GraphQLDateTime.parseValue(filmCategory.categoryId.lastUpdate);
					return filmCategory;
				})
				payment.rentalId.inventoryId.storeId.lastUpdate = GraphQLDateTime.parseValue(payment.rentalId.inventoryId.storeId.lastUpdate);
			}
			return payment;
		})
		customer.rental = customer.rental.map(rental => {
			rental.lastUpdate = GraphQLDateTime.parseValue(rental.lastUpdate);
			rental.payment = rental.payment?.map(payment => {
				payment.lastUpdate = GraphQLDateTime.parseValue(payment.lastUpdate);
				return payment;
			})
			rental.inventoryId.lastUpdate = GraphQLDateTime.parseValue(rental.inventoryId.lastUpdate);
			rental.inventoryId.filmId.description = GraphQLBlob.parseValue(rental.inventoryId.filmId.description);
			rental.inventoryId.filmId.lastUpdate = GraphQLDateTime.parseValue(rental.inventoryId.filmId.lastUpdate);
			rental.inventoryId.filmId.languageId.lastUpdate = GraphQLDateTime.parseValue(rental.inventoryId.filmId.languageId.lastUpdate);
			if (rental.inventoryId.filmId.originalLanguageId != null) {
				rental.inventoryId.filmId.originalLanguageId.lastUpdate = GraphQLDateTime.parseValue(rental.inventoryId.filmId.originalLanguageId.lastUpdate);
			}
			rental.inventoryId.filmId.filmActor = rental.inventoryId.filmId.filmActor.map(filmActor => {
				filmActor.lastUpdate = GraphQLDateTime.parseValue(filmActor.lastUpdate);
				filmActor.actorId.lastUpdate = GraphQLDateTime.parseValue(filmActor.actorId.lastUpdate);
				return filmActor;
			})
			rental.inventoryId.filmId.filmCategory = rental.inventoryId.filmId.filmCategory.map(filmCategory => {
				filmCategory.lastUpdate = GraphQLDateTime.parseValue(filmCategory.lastUpdate);
				filmCategory.categoryId.lastUpdate = GraphQLDateTime.parseValue(filmCategory.categoryId.lastUpdate);
				return filmCategory;
			})
			rental.inventoryId.storeId.lastUpdate = GraphQLDateTime.parseValue(rental.inventoryId.storeId.lastUpdate);
			return rental;
		})
		return customer;
	})
	staff.addressId.store = staff.addressId.store.map(store => {
		store.lastUpdate = GraphQLDateTime.parseValue(store.lastUpdate);
		store.customer = store.customer.map(customer => {
			customer.lastUpdate = GraphQLDateTime.parseValue(customer.lastUpdate);
			customer.payment = customer.payment.map(payment => {
				payment.lastUpdate = GraphQLDateTime.parseValue(payment.lastUpdate);
				if (payment.rentalId != null) {
					payment.rentalId.lastUpdate = GraphQLDateTime.parseValue(payment.rentalId.lastUpdate);
					payment.rentalId.inventoryId.lastUpdate = GraphQLDateTime.parseValue(payment.rentalId.inventoryId.lastUpdate);
					payment.rentalId.inventoryId.filmId.description = GraphQLBlob.parseValue(payment.rentalId.inventoryId.filmId.description);
					payment.rentalId.inventoryId.filmId.lastUpdate = GraphQLDateTime.parseValue(payment.rentalId.inventoryId.filmId.lastUpdate);
					payment.rentalId.inventoryId.filmId.languageId.lastUpdate = GraphQLDateTime.parseValue(payment.rentalId.inventoryId.filmId.languageId.lastUpdate);
					if (payment.rentalId.inventoryId.filmId.originalLanguageId != null) {
						payment.rentalId.inventoryId.filmId.originalLanguageId.lastUpdate = GraphQLDateTime.parseValue(payment.rentalId.inventoryId.filmId.originalLanguageId.lastUpdate);
					}
					payment.rentalId.inventoryId.filmId.filmActor = payment.rentalId.inventoryId.filmId.filmActor.map(filmActor => {
						filmActor.lastUpdate = GraphQLDateTime.parseValue(filmActor.lastUpdate);
						filmActor.actorId.lastUpdate = GraphQLDateTime.parseValue(filmActor.actorId.lastUpdate);
						return filmActor;
					})
					payment.rentalId.inventoryId.filmId.filmCategory = payment.rentalId.inventoryId.filmId.filmCategory.map(filmCategory => {
						filmCategory.lastUpdate = GraphQLDateTime.parseValue(filmCategory.lastUpdate);
						filmCategory.categoryId.lastUpdate = GraphQLDateTime.parseValue(filmCategory.categoryId.lastUpdate);
						return filmCategory;
					})
				}
				return payment;
			})
			customer.rental = customer.rental.map(rental => {
				rental.lastUpdate = GraphQLDateTime.parseValue(rental.lastUpdate);
				rental.payment = rental.payment?.map(payment => {
					payment.lastUpdate = GraphQLDateTime.parseValue(payment.lastUpdate);
					return payment;
				})
				rental.inventoryId.lastUpdate = GraphQLDateTime.parseValue(rental.inventoryId.lastUpdate);
				rental.inventoryId.filmId.description = GraphQLBlob.parseValue(rental.inventoryId.filmId.description);
				rental.inventoryId.filmId.lastUpdate = GraphQLDateTime.parseValue(rental.inventoryId.filmId.lastUpdate);
				rental.inventoryId.filmId.languageId.lastUpdate = GraphQLDateTime.parseValue(rental.inventoryId.filmId.languageId.lastUpdate);
				if (rental.inventoryId.filmId.originalLanguageId != null) {
					rental.inventoryId.filmId.originalLanguageId.lastUpdate = GraphQLDateTime.parseValue(rental.inventoryId.filmId.originalLanguageId.lastUpdate);
				}
				rental.inventoryId.filmId.filmActor = rental.inventoryId.filmId.filmActor.map(filmActor => {
					filmActor.lastUpdate = GraphQLDateTime.parseValue(filmActor.lastUpdate);
					filmActor.actorId.lastUpdate = GraphQLDateTime.parseValue(filmActor.actorId.lastUpdate);
					return filmActor;
				})
				rental.inventoryId.filmId.filmCategory = rental.inventoryId.filmId.filmCategory.map(filmCategory => {
					filmCategory.lastUpdate = GraphQLDateTime.parseValue(filmCategory.lastUpdate);
					filmCategory.categoryId.lastUpdate = GraphQLDateTime.parseValue(filmCategory.categoryId.lastUpdate);
					return filmCategory;
				})
				return rental;
			})
			return customer;
		})
		store.inventory = store.inventory.map(inventory => {
			inventory.lastUpdate = GraphQLDateTime.parseValue(inventory.lastUpdate);
			inventory.filmId.description = GraphQLBlob.parseValue(inventory.filmId.description);
			inventory.filmId.lastUpdate = GraphQLDateTime.parseValue(inventory.filmId.lastUpdate);
			inventory.filmId.languageId.lastUpdate = GraphQLDateTime.parseValue(inventory.filmId.languageId.lastUpdate);
			if (inventory.filmId.originalLanguageId != null) {
				inventory.filmId.originalLanguageId.lastUpdate = GraphQLDateTime.parseValue(inventory.filmId.originalLanguageId.lastUpdate);
			}
			inventory.filmId.filmActor = inventory.filmId.filmActor.map(filmActor => {
				filmActor.lastUpdate = GraphQLDateTime.parseValue(filmActor.lastUpdate);
				filmActor.actorId.lastUpdate = GraphQLDateTime.parseValue(filmActor.actorId.lastUpdate);
				return filmActor;
			})
			inventory.filmId.filmCategory = inventory.filmId.filmCategory.map(filmCategory => {
				filmCategory.lastUpdate = GraphQLDateTime.parseValue(filmCategory.lastUpdate);
				filmCategory.categoryId.lastUpdate = GraphQLDateTime.parseValue(filmCategory.categoryId.lastUpdate);
				return filmCategory;
			})
			inventory.rental = inventory.rental.map(rental => {
				rental.lastUpdate = GraphQLDateTime.parseValue(rental.lastUpdate);
				rental.payment = rental.payment?.map(payment => {
					payment.lastUpdate = GraphQLDateTime.parseValue(payment.lastUpdate);
					payment.customerId.lastUpdate = GraphQLDateTime.parseValue(payment.customerId.lastUpdate);
					return payment;
				})
				rental.customerId.lastUpdate = GraphQLDateTime.parseValue(rental.customerId.lastUpdate);
				rental.customerId.payment = rental.customerId.payment.map(payment => {
					payment.lastUpdate = GraphQLDateTime.parseValue(payment.lastUpdate);
					return payment;
				})
				return rental;
			})
			return inventory;
		})
		return store;
	})
	staff.storeId.lastUpdate = GraphQLDateTime.parseValue(staff.storeId.lastUpdate);
	staff.storeId.customer = staff.storeId.customer.map(customer => {
		customer.lastUpdate = GraphQLDateTime.parseValue(customer.lastUpdate);
		customer.addressId.lastUpdate = GraphQLDateTime.parseValue(customer.addressId.lastUpdate);
		customer.addressId.cityId.lastUpdate = GraphQLDateTime.parseValue(customer.addressId.cityId.lastUpdate);
		customer.payment = customer.payment.map(payment => {
			payment.lastUpdate = GraphQLDateTime.parseValue(payment.lastUpdate);
			if (payment.rentalId != null) {
				payment.rentalId.lastUpdate = GraphQLDateTime.parseValue(payment.rentalId.lastUpdate);
				payment.rentalId.inventoryId.lastUpdate = GraphQLDateTime.parseValue(payment.rentalId.inventoryId.lastUpdate);
				payment.rentalId.inventoryId.filmId.description = GraphQLBlob.parseValue(payment.rentalId.inventoryId.filmId.description);
				payment.rentalId.inventoryId.filmId.lastUpdate = GraphQLDateTime.parseValue(payment.rentalId.inventoryId.filmId.lastUpdate);
				payment.rentalId.inventoryId.filmId.languageId.lastUpdate = GraphQLDateTime.parseValue(payment.rentalId.inventoryId.filmId.languageId.lastUpdate);
				if (payment.rentalId.inventoryId.filmId.originalLanguageId != null) {
					payment.rentalId.inventoryId.filmId.originalLanguageId.lastUpdate = GraphQLDateTime.parseValue(payment.rentalId.inventoryId.filmId.originalLanguageId.lastUpdate);
				}
				payment.rentalId.inventoryId.filmId.filmActor = payment.rentalId.inventoryId.filmId.filmActor.map(filmActor => {
					filmActor.lastUpdate = GraphQLDateTime.parseValue(filmActor.lastUpdate);
					filmActor.actorId.lastUpdate = GraphQLDateTime.parseValue(filmActor.actorId.lastUpdate);
					return filmActor;
				})
				payment.rentalId.inventoryId.filmId.filmCategory = payment.rentalId.inventoryId.filmId.filmCategory.map(filmCategory => {
					filmCategory.lastUpdate = GraphQLDateTime.parseValue(filmCategory.lastUpdate);
					filmCategory.categoryId.lastUpdate = GraphQLDateTime.parseValue(filmCategory.categoryId.lastUpdate);
					return filmCategory;
				})
			}
			return payment;
		})
		customer.rental = customer.rental.map(rental => {
			rental.lastUpdate = GraphQLDateTime.parseValue(rental.lastUpdate);
			rental.payment = rental.payment?.map(payment => {
				payment.lastUpdate = GraphQLDateTime.parseValue(payment.lastUpdate);
				return payment;
			})
			rental.inventoryId.lastUpdate = GraphQLDateTime.parseValue(rental.inventoryId.lastUpdate);
			rental.inventoryId.filmId.description = GraphQLBlob.parseValue(rental.inventoryId.filmId.description);
			rental.inventoryId.filmId.lastUpdate = GraphQLDateTime.parseValue(rental.inventoryId.filmId.lastUpdate);
			rental.inventoryId.filmId.languageId.lastUpdate = GraphQLDateTime.parseValue(rental.inventoryId.filmId.languageId.lastUpdate);
			if (rental.inventoryId.filmId.originalLanguageId != null) {
				rental.inventoryId.filmId.originalLanguageId.lastUpdate = GraphQLDateTime.parseValue(rental.inventoryId.filmId.originalLanguageId.lastUpdate);
			}
			rental.inventoryId.filmId.filmActor = rental.inventoryId.filmId.filmActor.map(filmActor => {
				filmActor.lastUpdate = GraphQLDateTime.parseValue(filmActor.lastUpdate);
				filmActor.actorId.lastUpdate = GraphQLDateTime.parseValue(filmActor.actorId.lastUpdate);
				return filmActor;
			})
			rental.inventoryId.filmId.filmCategory = rental.inventoryId.filmId.filmCategory.map(filmCategory => {
				filmCategory.lastUpdate = GraphQLDateTime.parseValue(filmCategory.lastUpdate);
				filmCategory.categoryId.lastUpdate = GraphQLDateTime.parseValue(filmCategory.categoryId.lastUpdate);
				return filmCategory;
			})
			return rental;
		})
		return customer;
	})
	staff.storeId.inventory = staff.storeId.inventory.map(inventory => {
		inventory.lastUpdate = GraphQLDateTime.parseValue(inventory.lastUpdate);
		inventory.filmId.description = GraphQLBlob.parseValue(inventory.filmId.description);
		inventory.filmId.lastUpdate = GraphQLDateTime.parseValue(inventory.filmId.lastUpdate);
		inventory.filmId.languageId.lastUpdate = GraphQLDateTime.parseValue(inventory.filmId.languageId.lastUpdate);
		if (inventory.filmId.originalLanguageId != null) {
			inventory.filmId.originalLanguageId.lastUpdate = GraphQLDateTime.parseValue(inventory.filmId.originalLanguageId.lastUpdate);
		}
		inventory.filmId.filmActor = inventory.filmId.filmActor.map(filmActor => {
			filmActor.lastUpdate = GraphQLDateTime.parseValue(filmActor.lastUpdate);
			filmActor.actorId.lastUpdate = GraphQLDateTime.parseValue(filmActor.actorId.lastUpdate);
			return filmActor;
		})
		inventory.filmId.filmCategory = inventory.filmId.filmCategory.map(filmCategory => {
			filmCategory.lastUpdate = GraphQLDateTime.parseValue(filmCategory.lastUpdate);
			filmCategory.categoryId.lastUpdate = GraphQLDateTime.parseValue(filmCategory.categoryId.lastUpdate);
			return filmCategory;
		})
		inventory.rental = inventory.rental.map(rental => {
			rental.lastUpdate = GraphQLDateTime.parseValue(rental.lastUpdate);
			rental.payment = rental.payment?.map(payment => {
				payment.lastUpdate = GraphQLDateTime.parseValue(payment.lastUpdate);
				payment.customerId.lastUpdate = GraphQLDateTime.parseValue(payment.customerId.lastUpdate);
				payment.customerId.addressId.lastUpdate = GraphQLDateTime.parseValue(payment.customerId.addressId.lastUpdate);
				payment.customerId.addressId.cityId.lastUpdate = GraphQLDateTime.parseValue(payment.customerId.addressId.cityId.lastUpdate);
				return payment;
			})
			rental.customerId.lastUpdate = GraphQLDateTime.parseValue(rental.customerId.lastUpdate);
			rental.customerId.addressId.lastUpdate = GraphQLDateTime.parseValue(rental.customerId.addressId.lastUpdate);
			rental.customerId.addressId.cityId.lastUpdate = GraphQLDateTime.parseValue(rental.customerId.addressId.cityId.lastUpdate);
			rental.customerId.payment = rental.customerId.payment.map(payment => {
				payment.lastUpdate = GraphQLDateTime.parseValue(payment.lastUpdate);
				return payment;
			})
			return rental;
		})
		return inventory;
	})
	staff.storeId.addressId.lastUpdate = GraphQLDateTime.parseValue(staff.storeId.addressId.lastUpdate);
	staff.storeId.addressId.cityId.lastUpdate = GraphQLDateTime.parseValue(staff.storeId.addressId.cityId.lastUpdate);
	staff.storeId.addressId.customer = staff.storeId.addressId.customer.map(customer => {
		customer.lastUpdate = GraphQLDateTime.parseValue(customer.lastUpdate);
		customer.payment = customer.payment.map(payment => {
			payment.lastUpdate = GraphQLDateTime.parseValue(payment.lastUpdate);
			if (payment.rentalId != null) {
				payment.rentalId.lastUpdate = GraphQLDateTime.parseValue(payment.rentalId.lastUpdate);
				payment.rentalId.inventoryId.lastUpdate = GraphQLDateTime.parseValue(payment.rentalId.inventoryId.lastUpdate);
				payment.rentalId.inventoryId.filmId.description = GraphQLBlob.parseValue(payment.rentalId.inventoryId.filmId.description);
				payment.rentalId.inventoryId.filmId.lastUpdate = GraphQLDateTime.parseValue(payment.rentalId.inventoryId.filmId.lastUpdate);
				payment.rentalId.inventoryId.filmId.languageId.lastUpdate = GraphQLDateTime.parseValue(payment.rentalId.inventoryId.filmId.languageId.lastUpdate);
				if (payment.rentalId.inventoryId.filmId.originalLanguageId != null) {
					payment.rentalId.inventoryId.filmId.originalLanguageId.lastUpdate = GraphQLDateTime.parseValue(payment.rentalId.inventoryId.filmId.originalLanguageId.lastUpdate);
				}
				payment.rentalId.inventoryId.filmId.filmActor = payment.rentalId.inventoryId.filmId.filmActor.map(filmActor => {
					filmActor.lastUpdate = GraphQLDateTime.parseValue(filmActor.lastUpdate);
					filmActor.actorId.lastUpdate = GraphQLDateTime.parseValue(filmActor.actorId.lastUpdate);
					return filmActor;
				})
				payment.rentalId.inventoryId.filmId.filmCategory = payment.rentalId.inventoryId.filmId.filmCategory.map(filmCategory => {
					filmCategory.lastUpdate = GraphQLDateTime.parseValue(filmCategory.lastUpdate);
					filmCategory.categoryId.lastUpdate = GraphQLDateTime.parseValue(filmCategory.categoryId.lastUpdate);
					return filmCategory;
				})
			}
			return payment;
		})
		customer.rental = customer.rental.map(rental => {
			rental.lastUpdate = GraphQLDateTime.parseValue(rental.lastUpdate);
			rental.payment = rental.payment?.map(payment => {
				payment.lastUpdate = GraphQLDateTime.parseValue(payment.lastUpdate);
				return payment;
			})
			rental.inventoryId.lastUpdate = GraphQLDateTime.parseValue(rental.inventoryId.lastUpdate);
			rental.inventoryId.filmId.description = GraphQLBlob.parseValue(rental.inventoryId.filmId.description);
			rental.inventoryId.filmId.lastUpdate = GraphQLDateTime.parseValue(rental.inventoryId.filmId.lastUpdate);
			rental.inventoryId.filmId.languageId.lastUpdate = GraphQLDateTime.parseValue(rental.inventoryId.filmId.languageId.lastUpdate);
			if (rental.inventoryId.filmId.originalLanguageId != null) {
				rental.inventoryId.filmId.originalLanguageId.lastUpdate = GraphQLDateTime.parseValue(rental.inventoryId.filmId.originalLanguageId.lastUpdate);
			}
			rental.inventoryId.filmId.filmActor = rental.inventoryId.filmId.filmActor.map(filmActor => {
				filmActor.lastUpdate = GraphQLDateTime.parseValue(filmActor.lastUpdate);
				filmActor.actorId.lastUpdate = GraphQLDateTime.parseValue(filmActor.actorId.lastUpdate);
				return filmActor;
			})
			rental.inventoryId.filmId.filmCategory = rental.inventoryId.filmId.filmCategory.map(filmCategory => {
				filmCategory.lastUpdate = GraphQLDateTime.parseValue(filmCategory.lastUpdate);
				filmCategory.categoryId.lastUpdate = GraphQLDateTime.parseValue(filmCategory.categoryId.lastUpdate);
				return filmCategory;
			})
			return rental;
		})
		return customer;
	})
	if (staff.managerStore != null) {
		staff.managerStore.lastUpdate = GraphQLDateTime.parseValue(staff.managerStore.lastUpdate);
		staff.managerStore.customer = staff.managerStore.customer.map(customer => {
			customer.lastUpdate = GraphQLDateTime.parseValue(customer.lastUpdate);
			customer.addressId.lastUpdate = GraphQLDateTime.parseValue(customer.addressId.lastUpdate);
			customer.addressId.cityId.lastUpdate = GraphQLDateTime.parseValue(customer.addressId.cityId.lastUpdate);
			customer.payment = customer.payment.map(payment => {
				payment.lastUpdate = GraphQLDateTime.parseValue(payment.lastUpdate);
				if (payment.rentalId != null) {
					payment.rentalId.lastUpdate = GraphQLDateTime.parseValue(payment.rentalId.lastUpdate);
					payment.rentalId.inventoryId.lastUpdate = GraphQLDateTime.parseValue(payment.rentalId.inventoryId.lastUpdate);
					payment.rentalId.inventoryId.filmId.description = GraphQLBlob.parseValue(payment.rentalId.inventoryId.filmId.description);
					payment.rentalId.inventoryId.filmId.lastUpdate = GraphQLDateTime.parseValue(payment.rentalId.inventoryId.filmId.lastUpdate);
					payment.rentalId.inventoryId.filmId.languageId.lastUpdate = GraphQLDateTime.parseValue(payment.rentalId.inventoryId.filmId.languageId.lastUpdate);
					if (payment.rentalId.inventoryId.filmId.originalLanguageId != null) {
						payment.rentalId.inventoryId.filmId.originalLanguageId.lastUpdate = GraphQLDateTime.parseValue(payment.rentalId.inventoryId.filmId.originalLanguageId.lastUpdate);
					}
					payment.rentalId.inventoryId.filmId.filmActor = payment.rentalId.inventoryId.filmId.filmActor.map(filmActor => {
						filmActor.lastUpdate = GraphQLDateTime.parseValue(filmActor.lastUpdate);
						filmActor.actorId.lastUpdate = GraphQLDateTime.parseValue(filmActor.actorId.lastUpdate);
						return filmActor;
					})
					payment.rentalId.inventoryId.filmId.filmCategory = payment.rentalId.inventoryId.filmId.filmCategory.map(filmCategory => {
						filmCategory.lastUpdate = GraphQLDateTime.parseValue(filmCategory.lastUpdate);
						filmCategory.categoryId.lastUpdate = GraphQLDateTime.parseValue(filmCategory.categoryId.lastUpdate);
						return filmCategory;
					})
				}
				return payment;
			})
			customer.rental = customer.rental.map(rental => {
				rental.lastUpdate = GraphQLDateTime.parseValue(rental.lastUpdate);
				rental.payment = rental.payment?.map(payment => {
					payment.lastUpdate = GraphQLDateTime.parseValue(payment.lastUpdate);
					return payment;
				})
				rental.inventoryId.lastUpdate = GraphQLDateTime.parseValue(rental.inventoryId.lastUpdate);
				rental.inventoryId.filmId.description = GraphQLBlob.parseValue(rental.inventoryId.filmId.description);
				rental.inventoryId.filmId.lastUpdate = GraphQLDateTime.parseValue(rental.inventoryId.filmId.lastUpdate);
				rental.inventoryId.filmId.languageId.lastUpdate = GraphQLDateTime.parseValue(rental.inventoryId.filmId.languageId.lastUpdate);
				if (rental.inventoryId.filmId.originalLanguageId != null) {
					rental.inventoryId.filmId.originalLanguageId.lastUpdate = GraphQLDateTime.parseValue(rental.inventoryId.filmId.originalLanguageId.lastUpdate);
				}
				rental.inventoryId.filmId.filmActor = rental.inventoryId.filmId.filmActor.map(filmActor => {
					filmActor.lastUpdate = GraphQLDateTime.parseValue(filmActor.lastUpdate);
					filmActor.actorId.lastUpdate = GraphQLDateTime.parseValue(filmActor.actorId.lastUpdate);
					return filmActor;
				})
				rental.inventoryId.filmId.filmCategory = rental.inventoryId.filmId.filmCategory.map(filmCategory => {
					filmCategory.lastUpdate = GraphQLDateTime.parseValue(filmCategory.lastUpdate);
					filmCategory.categoryId.lastUpdate = GraphQLDateTime.parseValue(filmCategory.categoryId.lastUpdate);
					return filmCategory;
				})
				return rental;
			})
			return customer;
		})
		staff.managerStore.inventory = staff.managerStore.inventory.map(inventory => {
			inventory.lastUpdate = GraphQLDateTime.parseValue(inventory.lastUpdate);
			inventory.filmId.description = GraphQLBlob.parseValue(inventory.filmId.description);
			inventory.filmId.lastUpdate = GraphQLDateTime.parseValue(inventory.filmId.lastUpdate);
			inventory.filmId.languageId.lastUpdate = GraphQLDateTime.parseValue(inventory.filmId.languageId.lastUpdate);
			if (inventory.filmId.originalLanguageId != null) {
				inventory.filmId.originalLanguageId.lastUpdate = GraphQLDateTime.parseValue(inventory.filmId.originalLanguageId.lastUpdate);
			}
			inventory.filmId.filmActor = inventory.filmId.filmActor.map(filmActor => {
				filmActor.lastUpdate = GraphQLDateTime.parseValue(filmActor.lastUpdate);
				filmActor.actorId.lastUpdate = GraphQLDateTime.parseValue(filmActor.actorId.lastUpdate);
				return filmActor;
			})
			inventory.filmId.filmCategory = inventory.filmId.filmCategory.map(filmCategory => {
				filmCategory.lastUpdate = GraphQLDateTime.parseValue(filmCategory.lastUpdate);
				filmCategory.categoryId.lastUpdate = GraphQLDateTime.parseValue(filmCategory.categoryId.lastUpdate);
				return filmCategory;
			})
			inventory.rental = inventory.rental.map(rental => {
				rental.lastUpdate = GraphQLDateTime.parseValue(rental.lastUpdate);
				rental.payment = rental.payment?.map(payment => {
					payment.lastUpdate = GraphQLDateTime.parseValue(payment.lastUpdate);
					payment.customerId.lastUpdate = GraphQLDateTime.parseValue(payment.customerId.lastUpdate);
					payment.customerId.addressId.lastUpdate = GraphQLDateTime.parseValue(payment.customerId.addressId.lastUpdate);
					payment.customerId.addressId.cityId.lastUpdate = GraphQLDateTime.parseValue(payment.customerId.addressId.cityId.lastUpdate);
					return payment;
				})
				rental.customerId.lastUpdate = GraphQLDateTime.parseValue(rental.customerId.lastUpdate);
				rental.customerId.addressId.lastUpdate = GraphQLDateTime.parseValue(rental.customerId.addressId.lastUpdate);
				rental.customerId.addressId.cityId.lastUpdate = GraphQLDateTime.parseValue(rental.customerId.addressId.cityId.lastUpdate);
				rental.customerId.payment = rental.customerId.payment.map(payment => {
					payment.lastUpdate = GraphQLDateTime.parseValue(payment.lastUpdate);
					return payment;
				})
				return rental;
			})
			return inventory;
		})
		staff.managerStore.addressId.lastUpdate = GraphQLDateTime.parseValue(staff.managerStore.addressId.lastUpdate);
		staff.managerStore.addressId.cityId.lastUpdate = GraphQLDateTime.parseValue(staff.managerStore.addressId.cityId.lastUpdate);
		staff.managerStore.addressId.customer = staff.managerStore.addressId.customer.map(customer => {
			customer.lastUpdate = GraphQLDateTime.parseValue(customer.lastUpdate);
			customer.payment = customer.payment.map(payment => {
				payment.lastUpdate = GraphQLDateTime.parseValue(payment.lastUpdate);
				if (payment.rentalId != null) {
					payment.rentalId.lastUpdate = GraphQLDateTime.parseValue(payment.rentalId.lastUpdate);
					payment.rentalId.inventoryId.lastUpdate = GraphQLDateTime.parseValue(payment.rentalId.inventoryId.lastUpdate);
					payment.rentalId.inventoryId.filmId.description = GraphQLBlob.parseValue(payment.rentalId.inventoryId.filmId.description);
					payment.rentalId.inventoryId.filmId.lastUpdate = GraphQLDateTime.parseValue(payment.rentalId.inventoryId.filmId.lastUpdate);
					payment.rentalId.inventoryId.filmId.languageId.lastUpdate = GraphQLDateTime.parseValue(payment.rentalId.inventoryId.filmId.languageId.lastUpdate);
					if (payment.rentalId.inventoryId.filmId.originalLanguageId != null) {
						payment.rentalId.inventoryId.filmId.originalLanguageId.lastUpdate = GraphQLDateTime.parseValue(payment.rentalId.inventoryId.filmId.originalLanguageId.lastUpdate);
					}
					payment.rentalId.inventoryId.filmId.filmActor = payment.rentalId.inventoryId.filmId.filmActor.map(filmActor => {
						filmActor.lastUpdate = GraphQLDateTime.parseValue(filmActor.lastUpdate);
						filmActor.actorId.lastUpdate = GraphQLDateTime.parseValue(filmActor.actorId.lastUpdate);
						return filmActor;
					})
					payment.rentalId.inventoryId.filmId.filmCategory = payment.rentalId.inventoryId.filmId.filmCategory.map(filmCategory => {
						filmCategory.lastUpdate = GraphQLDateTime.parseValue(filmCategory.lastUpdate);
						filmCategory.categoryId.lastUpdate = GraphQLDateTime.parseValue(filmCategory.categoryId.lastUpdate);
						return filmCategory;
					})
				}
				return payment;
			})
			customer.rental = customer.rental.map(rental => {
				rental.lastUpdate = GraphQLDateTime.parseValue(rental.lastUpdate);
				rental.payment = rental.payment?.map(payment => {
					payment.lastUpdate = GraphQLDateTime.parseValue(payment.lastUpdate);
					return payment;
				})
				rental.inventoryId.lastUpdate = GraphQLDateTime.parseValue(rental.inventoryId.lastUpdate);
				rental.inventoryId.filmId.description = GraphQLBlob.parseValue(rental.inventoryId.filmId.description);
				rental.inventoryId.filmId.lastUpdate = GraphQLDateTime.parseValue(rental.inventoryId.filmId.lastUpdate);
				rental.inventoryId.filmId.languageId.lastUpdate = GraphQLDateTime.parseValue(rental.inventoryId.filmId.languageId.lastUpdate);
				if (rental.inventoryId.filmId.originalLanguageId != null) {
					rental.inventoryId.filmId.originalLanguageId.lastUpdate = GraphQLDateTime.parseValue(rental.inventoryId.filmId.originalLanguageId.lastUpdate);
				}
				rental.inventoryId.filmId.filmActor = rental.inventoryId.filmId.filmActor.map(filmActor => {
					filmActor.lastUpdate = GraphQLDateTime.parseValue(filmActor.lastUpdate);
					filmActor.actorId.lastUpdate = GraphQLDateTime.parseValue(filmActor.actorId.lastUpdate);
					return filmActor;
				})
				rental.inventoryId.filmId.filmCategory = rental.inventoryId.filmId.filmCategory.map(filmCategory => {
					filmCategory.lastUpdate = GraphQLDateTime.parseValue(filmCategory.lastUpdate);
					filmCategory.categoryId.lastUpdate = GraphQLDateTime.parseValue(filmCategory.categoryId.lastUpdate);
					return filmCategory;
				})
				return rental;
			})
			return customer;
		})
	}

	return staff;
}

export function decodeStore(args: Store): Store {
	const store: any = cloneDeep(args);

	store.lastUpdate = GraphQLDateTime.parseValue(store.lastUpdate);
	store.customer = store.customer.map(customer => {
		customer.lastUpdate = GraphQLDateTime.parseValue(customer.lastUpdate);
		customer.addressId.lastUpdate = GraphQLDateTime.parseValue(customer.addressId.lastUpdate);
		customer.addressId.cityId.lastUpdate = GraphQLDateTime.parseValue(customer.addressId.cityId.lastUpdate);
		customer.addressId.staff = customer.addressId.staff.map(staff => {
			staff.picture = GraphQLBlob.parseValue(staff.picture);
			staff.lastUpdate = GraphQLDateTime.parseValue(staff.lastUpdate);
			staff.payment = staff.payment.map(payment => {
				payment.lastUpdate = GraphQLDateTime.parseValue(payment.lastUpdate);
				if (payment.rentalId != null) {
					payment.rentalId.lastUpdate = GraphQLDateTime.parseValue(payment.rentalId.lastUpdate);
					payment.rentalId.inventoryId.lastUpdate = GraphQLDateTime.parseValue(payment.rentalId.inventoryId.lastUpdate);
					payment.rentalId.inventoryId.filmId.description = GraphQLBlob.parseValue(payment.rentalId.inventoryId.filmId.description);
					payment.rentalId.inventoryId.filmId.lastUpdate = GraphQLDateTime.parseValue(payment.rentalId.inventoryId.filmId.lastUpdate);
					payment.rentalId.inventoryId.filmId.languageId.lastUpdate = GraphQLDateTime.parseValue(payment.rentalId.inventoryId.filmId.languageId.lastUpdate);
					if (payment.rentalId.inventoryId.filmId.originalLanguageId != null) {
						payment.rentalId.inventoryId.filmId.originalLanguageId.lastUpdate = GraphQLDateTime.parseValue(payment.rentalId.inventoryId.filmId.originalLanguageId.lastUpdate);
					}
					payment.rentalId.inventoryId.filmId.filmActor = payment.rentalId.inventoryId.filmId.filmActor.map(filmActor => {
						filmActor.lastUpdate = GraphQLDateTime.parseValue(filmActor.lastUpdate);
						filmActor.actorId.lastUpdate = GraphQLDateTime.parseValue(filmActor.actorId.lastUpdate);
						return filmActor;
					})
					payment.rentalId.inventoryId.filmId.filmCategory = payment.rentalId.inventoryId.filmId.filmCategory.map(filmCategory => {
						filmCategory.lastUpdate = GraphQLDateTime.parseValue(filmCategory.lastUpdate);
						filmCategory.categoryId.lastUpdate = GraphQLDateTime.parseValue(filmCategory.categoryId.lastUpdate);
						return filmCategory;
					})
				}
				return payment;
			})
			staff.rental = staff.rental.map(rental => {
				rental.lastUpdate = GraphQLDateTime.parseValue(rental.lastUpdate);
				rental.payment = rental.payment?.map(payment => {
					payment.lastUpdate = GraphQLDateTime.parseValue(payment.lastUpdate);
					return payment;
				})
				rental.inventoryId.lastUpdate = GraphQLDateTime.parseValue(rental.inventoryId.lastUpdate);
				rental.inventoryId.filmId.description = GraphQLBlob.parseValue(rental.inventoryId.filmId.description);
				rental.inventoryId.filmId.lastUpdate = GraphQLDateTime.parseValue(rental.inventoryId.filmId.lastUpdate);
				rental.inventoryId.filmId.languageId.lastUpdate = GraphQLDateTime.parseValue(rental.inventoryId.filmId.languageId.lastUpdate);
				if (rental.inventoryId.filmId.originalLanguageId != null) {
					rental.inventoryId.filmId.originalLanguageId.lastUpdate = GraphQLDateTime.parseValue(rental.inventoryId.filmId.originalLanguageId.lastUpdate);
				}
				rental.inventoryId.filmId.filmActor = rental.inventoryId.filmId.filmActor.map(filmActor => {
					filmActor.lastUpdate = GraphQLDateTime.parseValue(filmActor.lastUpdate);
					filmActor.actorId.lastUpdate = GraphQLDateTime.parseValue(filmActor.actorId.lastUpdate);
					return filmActor;
				})
				rental.inventoryId.filmId.filmCategory = rental.inventoryId.filmId.filmCategory.map(filmCategory => {
					filmCategory.lastUpdate = GraphQLDateTime.parseValue(filmCategory.lastUpdate);
					filmCategory.categoryId.lastUpdate = GraphQLDateTime.parseValue(filmCategory.categoryId.lastUpdate);
					return filmCategory;
				})
				return rental;
			})
			return staff;
		})
		customer.payment = customer.payment.map(payment => {
			payment.lastUpdate = GraphQLDateTime.parseValue(payment.lastUpdate);
			if (payment.rentalId != null) {
				payment.rentalId.lastUpdate = GraphQLDateTime.parseValue(payment.rentalId.lastUpdate);
				payment.rentalId.inventoryId.lastUpdate = GraphQLDateTime.parseValue(payment.rentalId.inventoryId.lastUpdate);
				payment.rentalId.inventoryId.filmId.description = GraphQLBlob.parseValue(payment.rentalId.inventoryId.filmId.description);
				payment.rentalId.inventoryId.filmId.lastUpdate = GraphQLDateTime.parseValue(payment.rentalId.inventoryId.filmId.lastUpdate);
				payment.rentalId.inventoryId.filmId.languageId.lastUpdate = GraphQLDateTime.parseValue(payment.rentalId.inventoryId.filmId.languageId.lastUpdate);
				if (payment.rentalId.inventoryId.filmId.originalLanguageId != null) {
					payment.rentalId.inventoryId.filmId.originalLanguageId.lastUpdate = GraphQLDateTime.parseValue(payment.rentalId.inventoryId.filmId.originalLanguageId.lastUpdate);
				}
				payment.rentalId.inventoryId.filmId.filmActor = payment.rentalId.inventoryId.filmId.filmActor.map(filmActor => {
					filmActor.lastUpdate = GraphQLDateTime.parseValue(filmActor.lastUpdate);
					filmActor.actorId.lastUpdate = GraphQLDateTime.parseValue(filmActor.actorId.lastUpdate);
					return filmActor;
				})
				payment.rentalId.inventoryId.filmId.filmCategory = payment.rentalId.inventoryId.filmId.filmCategory.map(filmCategory => {
					filmCategory.lastUpdate = GraphQLDateTime.parseValue(filmCategory.lastUpdate);
					filmCategory.categoryId.lastUpdate = GraphQLDateTime.parseValue(filmCategory.categoryId.lastUpdate);
					return filmCategory;
				})
				payment.rentalId.staffId.picture = GraphQLBlob.parseValue(payment.rentalId.staffId.picture);
				payment.rentalId.staffId.lastUpdate = GraphQLDateTime.parseValue(payment.rentalId.staffId.lastUpdate);
				payment.rentalId.staffId.addressId.lastUpdate = GraphQLDateTime.parseValue(payment.rentalId.staffId.addressId.lastUpdate);
				payment.rentalId.staffId.addressId.cityId.lastUpdate = GraphQLDateTime.parseValue(payment.rentalId.staffId.addressId.cityId.lastUpdate);
			}
			payment.staffId.picture = GraphQLBlob.parseValue(payment.staffId.picture);
			payment.staffId.lastUpdate = GraphQLDateTime.parseValue(payment.staffId.lastUpdate);
			payment.staffId.rental = payment.staffId.rental.map(rental => {
				rental.lastUpdate = GraphQLDateTime.parseValue(rental.lastUpdate);
				rental.inventoryId.lastUpdate = GraphQLDateTime.parseValue(rental.inventoryId.lastUpdate);
				rental.inventoryId.filmId.description = GraphQLBlob.parseValue(rental.inventoryId.filmId.description);
				rental.inventoryId.filmId.lastUpdate = GraphQLDateTime.parseValue(rental.inventoryId.filmId.lastUpdate);
				rental.inventoryId.filmId.languageId.lastUpdate = GraphQLDateTime.parseValue(rental.inventoryId.filmId.languageId.lastUpdate);
				if (rental.inventoryId.filmId.originalLanguageId != null) {
					rental.inventoryId.filmId.originalLanguageId.lastUpdate = GraphQLDateTime.parseValue(rental.inventoryId.filmId.originalLanguageId.lastUpdate);
				}
				rental.inventoryId.filmId.filmActor = rental.inventoryId.filmId.filmActor.map(filmActor => {
					filmActor.lastUpdate = GraphQLDateTime.parseValue(filmActor.lastUpdate);
					filmActor.actorId.lastUpdate = GraphQLDateTime.parseValue(filmActor.actorId.lastUpdate);
					return filmActor;
				})
				rental.inventoryId.filmId.filmCategory = rental.inventoryId.filmId.filmCategory.map(filmCategory => {
					filmCategory.lastUpdate = GraphQLDateTime.parseValue(filmCategory.lastUpdate);
					filmCategory.categoryId.lastUpdate = GraphQLDateTime.parseValue(filmCategory.categoryId.lastUpdate);
					return filmCategory;
				})
				return rental;
			})
			payment.staffId.addressId.lastUpdate = GraphQLDateTime.parseValue(payment.staffId.addressId.lastUpdate);
			payment.staffId.addressId.cityId.lastUpdate = GraphQLDateTime.parseValue(payment.staffId.addressId.cityId.lastUpdate);
			return payment;
		})
		customer.rental = customer.rental.map(rental => {
			rental.lastUpdate = GraphQLDateTime.parseValue(rental.lastUpdate);
			rental.payment = rental.payment?.map(payment => {
				payment.lastUpdate = GraphQLDateTime.parseValue(payment.lastUpdate);
				payment.staffId.picture = GraphQLBlob.parseValue(payment.staffId.picture);
				payment.staffId.lastUpdate = GraphQLDateTime.parseValue(payment.staffId.lastUpdate);
				payment.staffId.addressId.lastUpdate = GraphQLDateTime.parseValue(payment.staffId.addressId.lastUpdate);
				payment.staffId.addressId.cityId.lastUpdate = GraphQLDateTime.parseValue(payment.staffId.addressId.cityId.lastUpdate);
				return payment;
			})
			rental.inventoryId.lastUpdate = GraphQLDateTime.parseValue(rental.inventoryId.lastUpdate);
			rental.inventoryId.filmId.description = GraphQLBlob.parseValue(rental.inventoryId.filmId.description);
			rental.inventoryId.filmId.lastUpdate = GraphQLDateTime.parseValue(rental.inventoryId.filmId.lastUpdate);
			rental.inventoryId.filmId.languageId.lastUpdate = GraphQLDateTime.parseValue(rental.inventoryId.filmId.languageId.lastUpdate);
			if (rental.inventoryId.filmId.originalLanguageId != null) {
				rental.inventoryId.filmId.originalLanguageId.lastUpdate = GraphQLDateTime.parseValue(rental.inventoryId.filmId.originalLanguageId.lastUpdate);
			}
			rental.inventoryId.filmId.filmActor = rental.inventoryId.filmId.filmActor.map(filmActor => {
				filmActor.lastUpdate = GraphQLDateTime.parseValue(filmActor.lastUpdate);
				filmActor.actorId.lastUpdate = GraphQLDateTime.parseValue(filmActor.actorId.lastUpdate);
				return filmActor;
			})
			rental.inventoryId.filmId.filmCategory = rental.inventoryId.filmId.filmCategory.map(filmCategory => {
				filmCategory.lastUpdate = GraphQLDateTime.parseValue(filmCategory.lastUpdate);
				filmCategory.categoryId.lastUpdate = GraphQLDateTime.parseValue(filmCategory.categoryId.lastUpdate);
				return filmCategory;
			})
			rental.staffId.picture = GraphQLBlob.parseValue(rental.staffId.picture);
			rental.staffId.lastUpdate = GraphQLDateTime.parseValue(rental.staffId.lastUpdate);
			rental.staffId.payment = rental.staffId.payment.map(payment => {
				payment.lastUpdate = GraphQLDateTime.parseValue(payment.lastUpdate);
				return payment;
			})
			rental.staffId.addressId.lastUpdate = GraphQLDateTime.parseValue(rental.staffId.addressId.lastUpdate);
			rental.staffId.addressId.cityId.lastUpdate = GraphQLDateTime.parseValue(rental.staffId.addressId.cityId.lastUpdate);
			return rental;
		})
		return customer;
	})
	store.inventory = store.inventory.map(inventory => {
		inventory.lastUpdate = GraphQLDateTime.parseValue(inventory.lastUpdate);
		inventory.filmId.description = GraphQLBlob.parseValue(inventory.filmId.description);
		inventory.filmId.lastUpdate = GraphQLDateTime.parseValue(inventory.filmId.lastUpdate);
		inventory.filmId.languageId.lastUpdate = GraphQLDateTime.parseValue(inventory.filmId.languageId.lastUpdate);
		if (inventory.filmId.originalLanguageId != null) {
			inventory.filmId.originalLanguageId.lastUpdate = GraphQLDateTime.parseValue(inventory.filmId.originalLanguageId.lastUpdate);
		}
		inventory.filmId.filmActor = inventory.filmId.filmActor.map(filmActor => {
			filmActor.lastUpdate = GraphQLDateTime.parseValue(filmActor.lastUpdate);
			filmActor.actorId.lastUpdate = GraphQLDateTime.parseValue(filmActor.actorId.lastUpdate);
			return filmActor;
		})
		inventory.filmId.filmCategory = inventory.filmId.filmCategory.map(filmCategory => {
			filmCategory.lastUpdate = GraphQLDateTime.parseValue(filmCategory.lastUpdate);
			filmCategory.categoryId.lastUpdate = GraphQLDateTime.parseValue(filmCategory.categoryId.lastUpdate);
			return filmCategory;
		})
		inventory.rental = inventory.rental.map(rental => {
			rental.lastUpdate = GraphQLDateTime.parseValue(rental.lastUpdate);
			rental.payment = rental.payment?.map(payment => {
				payment.lastUpdate = GraphQLDateTime.parseValue(payment.lastUpdate);
				payment.customerId.lastUpdate = GraphQLDateTime.parseValue(payment.customerId.lastUpdate);
				payment.customerId.addressId.lastUpdate = GraphQLDateTime.parseValue(payment.customerId.addressId.lastUpdate);
				payment.customerId.addressId.cityId.lastUpdate = GraphQLDateTime.parseValue(payment.customerId.addressId.cityId.lastUpdate);
				payment.customerId.addressId.staff = payment.customerId.addressId.staff.map(staff => {
					staff.picture = GraphQLBlob.parseValue(staff.picture);
					staff.lastUpdate = GraphQLDateTime.parseValue(staff.lastUpdate);
					return staff;
				})
				payment.staffId.picture = GraphQLBlob.parseValue(payment.staffId.picture);
				payment.staffId.lastUpdate = GraphQLDateTime.parseValue(payment.staffId.lastUpdate);
				payment.staffId.addressId.lastUpdate = GraphQLDateTime.parseValue(payment.staffId.addressId.lastUpdate);
				payment.staffId.addressId.cityId.lastUpdate = GraphQLDateTime.parseValue(payment.staffId.addressId.cityId.lastUpdate);
				payment.staffId.addressId.customer = payment.staffId.addressId.customer.map(customer => {
					customer.lastUpdate = GraphQLDateTime.parseValue(customer.lastUpdate);
					return customer;
				})
				return payment;
			})
			rental.customerId.lastUpdate = GraphQLDateTime.parseValue(rental.customerId.lastUpdate);
			rental.customerId.addressId.lastUpdate = GraphQLDateTime.parseValue(rental.customerId.addressId.lastUpdate);
			rental.customerId.addressId.cityId.lastUpdate = GraphQLDateTime.parseValue(rental.customerId.addressId.cityId.lastUpdate);
			rental.customerId.addressId.staff = rental.customerId.addressId.staff.map(staff => {
				staff.picture = GraphQLBlob.parseValue(staff.picture);
				staff.lastUpdate = GraphQLDateTime.parseValue(staff.lastUpdate);
				staff.payment = staff.payment.map(payment => {
					payment.lastUpdate = GraphQLDateTime.parseValue(payment.lastUpdate);
					return payment;
				})
				return staff;
			})
			rental.customerId.payment = rental.customerId.payment.map(payment => {
				payment.lastUpdate = GraphQLDateTime.parseValue(payment.lastUpdate);
				payment.staffId.picture = GraphQLBlob.parseValue(payment.staffId.picture);
				payment.staffId.lastUpdate = GraphQLDateTime.parseValue(payment.staffId.lastUpdate);
				payment.staffId.addressId.lastUpdate = GraphQLDateTime.parseValue(payment.staffId.addressId.lastUpdate);
				payment.staffId.addressId.cityId.lastUpdate = GraphQLDateTime.parseValue(payment.staffId.addressId.cityId.lastUpdate);
				return payment;
			})
			rental.staffId.picture = GraphQLBlob.parseValue(rental.staffId.picture);
			rental.staffId.lastUpdate = GraphQLDateTime.parseValue(rental.staffId.lastUpdate);
			rental.staffId.payment = rental.staffId.payment.map(payment => {
				payment.lastUpdate = GraphQLDateTime.parseValue(payment.lastUpdate);
				payment.customerId.lastUpdate = GraphQLDateTime.parseValue(payment.customerId.lastUpdate);
				payment.customerId.addressId.lastUpdate = GraphQLDateTime.parseValue(payment.customerId.addressId.lastUpdate);
				payment.customerId.addressId.cityId.lastUpdate = GraphQLDateTime.parseValue(payment.customerId.addressId.cityId.lastUpdate);
				return payment;
			})
			rental.staffId.addressId.lastUpdate = GraphQLDateTime.parseValue(rental.staffId.addressId.lastUpdate);
			rental.staffId.addressId.cityId.lastUpdate = GraphQLDateTime.parseValue(rental.staffId.addressId.cityId.lastUpdate);
			rental.staffId.addressId.customer = rental.staffId.addressId.customer.map(customer => {
				customer.lastUpdate = GraphQLDateTime.parseValue(customer.lastUpdate);
				customer.payment = customer.payment.map(payment => {
					payment.lastUpdate = GraphQLDateTime.parseValue(payment.lastUpdate);
					return payment;
				})
				return customer;
			})
			return rental;
		})
		return inventory;
	})
	store.staff = store.staff.map(staff => {
		staff.picture = GraphQLBlob.parseValue(staff.picture);
		staff.lastUpdate = GraphQLDateTime.parseValue(staff.lastUpdate);
		staff.payment = staff.payment.map(payment => {
			payment.lastUpdate = GraphQLDateTime.parseValue(payment.lastUpdate);
			payment.customerId.lastUpdate = GraphQLDateTime.parseValue(payment.customerId.lastUpdate);
			payment.customerId.addressId.lastUpdate = GraphQLDateTime.parseValue(payment.customerId.addressId.lastUpdate);
			payment.customerId.addressId.cityId.lastUpdate = GraphQLDateTime.parseValue(payment.customerId.addressId.cityId.lastUpdate);
			payment.customerId.rental = payment.customerId.rental.map(rental => {
				rental.lastUpdate = GraphQLDateTime.parseValue(rental.lastUpdate);
				rental.inventoryId.lastUpdate = GraphQLDateTime.parseValue(rental.inventoryId.lastUpdate);
				rental.inventoryId.filmId.description = GraphQLBlob.parseValue(rental.inventoryId.filmId.description);
				rental.inventoryId.filmId.lastUpdate = GraphQLDateTime.parseValue(rental.inventoryId.filmId.lastUpdate);
				rental.inventoryId.filmId.languageId.lastUpdate = GraphQLDateTime.parseValue(rental.inventoryId.filmId.languageId.lastUpdate);
				if (rental.inventoryId.filmId.originalLanguageId != null) {
					rental.inventoryId.filmId.originalLanguageId.lastUpdate = GraphQLDateTime.parseValue(rental.inventoryId.filmId.originalLanguageId.lastUpdate);
				}
				rental.inventoryId.filmId.filmActor = rental.inventoryId.filmId.filmActor.map(filmActor => {
					filmActor.lastUpdate = GraphQLDateTime.parseValue(filmActor.lastUpdate);
					filmActor.actorId.lastUpdate = GraphQLDateTime.parseValue(filmActor.actorId.lastUpdate);
					return filmActor;
				})
				rental.inventoryId.filmId.filmCategory = rental.inventoryId.filmId.filmCategory.map(filmCategory => {
					filmCategory.lastUpdate = GraphQLDateTime.parseValue(filmCategory.lastUpdate);
					filmCategory.categoryId.lastUpdate = GraphQLDateTime.parseValue(filmCategory.categoryId.lastUpdate);
					return filmCategory;
				})
				return rental;
			})
			if (payment.rentalId != null) {
				payment.rentalId.lastUpdate = GraphQLDateTime.parseValue(payment.rentalId.lastUpdate);
				payment.rentalId.customerId.lastUpdate = GraphQLDateTime.parseValue(payment.rentalId.customerId.lastUpdate);
				payment.rentalId.customerId.addressId.lastUpdate = GraphQLDateTime.parseValue(payment.rentalId.customerId.addressId.lastUpdate);
				payment.rentalId.customerId.addressId.cityId.lastUpdate = GraphQLDateTime.parseValue(payment.rentalId.customerId.addressId.cityId.lastUpdate);
				payment.rentalId.inventoryId.lastUpdate = GraphQLDateTime.parseValue(payment.rentalId.inventoryId.lastUpdate);
				payment.rentalId.inventoryId.filmId.description = GraphQLBlob.parseValue(payment.rentalId.inventoryId.filmId.description);
				payment.rentalId.inventoryId.filmId.lastUpdate = GraphQLDateTime.parseValue(payment.rentalId.inventoryId.filmId.lastUpdate);
				payment.rentalId.inventoryId.filmId.languageId.lastUpdate = GraphQLDateTime.parseValue(payment.rentalId.inventoryId.filmId.languageId.lastUpdate);
				if (payment.rentalId.inventoryId.filmId.originalLanguageId != null) {
					payment.rentalId.inventoryId.filmId.originalLanguageId.lastUpdate = GraphQLDateTime.parseValue(payment.rentalId.inventoryId.filmId.originalLanguageId.lastUpdate);
				}
				payment.rentalId.inventoryId.filmId.filmActor = payment.rentalId.inventoryId.filmId.filmActor.map(filmActor => {
					filmActor.lastUpdate = GraphQLDateTime.parseValue(filmActor.lastUpdate);
					filmActor.actorId.lastUpdate = GraphQLDateTime.parseValue(filmActor.actorId.lastUpdate);
					return filmActor;
				})
				payment.rentalId.inventoryId.filmId.filmCategory = payment.rentalId.inventoryId.filmId.filmCategory.map(filmCategory => {
					filmCategory.lastUpdate = GraphQLDateTime.parseValue(filmCategory.lastUpdate);
					filmCategory.categoryId.lastUpdate = GraphQLDateTime.parseValue(filmCategory.categoryId.lastUpdate);
					return filmCategory;
				})
			}
			return payment;
		})
		staff.rental = staff.rental.map(rental => {
			rental.lastUpdate = GraphQLDateTime.parseValue(rental.lastUpdate);
			rental.payment = rental.payment?.map(payment => {
				payment.lastUpdate = GraphQLDateTime.parseValue(payment.lastUpdate);
				payment.customerId.lastUpdate = GraphQLDateTime.parseValue(payment.customerId.lastUpdate);
				payment.customerId.addressId.lastUpdate = GraphQLDateTime.parseValue(payment.customerId.addressId.lastUpdate);
				payment.customerId.addressId.cityId.lastUpdate = GraphQLDateTime.parseValue(payment.customerId.addressId.cityId.lastUpdate);
				return payment;
			})
			rental.customerId.lastUpdate = GraphQLDateTime.parseValue(rental.customerId.lastUpdate);
			rental.customerId.addressId.lastUpdate = GraphQLDateTime.parseValue(rental.customerId.addressId.lastUpdate);
			rental.customerId.addressId.cityId.lastUpdate = GraphQLDateTime.parseValue(rental.customerId.addressId.cityId.lastUpdate);
			rental.customerId.payment = rental.customerId.payment.map(payment => {
				payment.lastUpdate = GraphQLDateTime.parseValue(payment.lastUpdate);
				return payment;
			})
			rental.inventoryId.lastUpdate = GraphQLDateTime.parseValue(rental.inventoryId.lastUpdate);
			rental.inventoryId.filmId.description = GraphQLBlob.parseValue(rental.inventoryId.filmId.description);
			rental.inventoryId.filmId.lastUpdate = GraphQLDateTime.parseValue(rental.inventoryId.filmId.lastUpdate);
			rental.inventoryId.filmId.languageId.lastUpdate = GraphQLDateTime.parseValue(rental.inventoryId.filmId.languageId.lastUpdate);
			if (rental.inventoryId.filmId.originalLanguageId != null) {
				rental.inventoryId.filmId.originalLanguageId.lastUpdate = GraphQLDateTime.parseValue(rental.inventoryId.filmId.originalLanguageId.lastUpdate);
			}
			rental.inventoryId.filmId.filmActor = rental.inventoryId.filmId.filmActor.map(filmActor => {
				filmActor.lastUpdate = GraphQLDateTime.parseValue(filmActor.lastUpdate);
				filmActor.actorId.lastUpdate = GraphQLDateTime.parseValue(filmActor.actorId.lastUpdate);
				return filmActor;
			})
			rental.inventoryId.filmId.filmCategory = rental.inventoryId.filmId.filmCategory.map(filmCategory => {
				filmCategory.lastUpdate = GraphQLDateTime.parseValue(filmCategory.lastUpdate);
				filmCategory.categoryId.lastUpdate = GraphQLDateTime.parseValue(filmCategory.categoryId.lastUpdate);
				return filmCategory;
			})
			return rental;
		})
		staff.addressId.lastUpdate = GraphQLDateTime.parseValue(staff.addressId.lastUpdate);
		staff.addressId.cityId.lastUpdate = GraphQLDateTime.parseValue(staff.addressId.cityId.lastUpdate);
		staff.addressId.customer = staff.addressId.customer.map(customer => {
			customer.lastUpdate = GraphQLDateTime.parseValue(customer.lastUpdate);
			customer.payment = customer.payment.map(payment => {
				payment.lastUpdate = GraphQLDateTime.parseValue(payment.lastUpdate);
				if (payment.rentalId != null) {
					payment.rentalId.lastUpdate = GraphQLDateTime.parseValue(payment.rentalId.lastUpdate);
					payment.rentalId.inventoryId.lastUpdate = GraphQLDateTime.parseValue(payment.rentalId.inventoryId.lastUpdate);
					payment.rentalId.inventoryId.filmId.description = GraphQLBlob.parseValue(payment.rentalId.inventoryId.filmId.description);
					payment.rentalId.inventoryId.filmId.lastUpdate = GraphQLDateTime.parseValue(payment.rentalId.inventoryId.filmId.lastUpdate);
					payment.rentalId.inventoryId.filmId.languageId.lastUpdate = GraphQLDateTime.parseValue(payment.rentalId.inventoryId.filmId.languageId.lastUpdate);
					if (payment.rentalId.inventoryId.filmId.originalLanguageId != null) {
						payment.rentalId.inventoryId.filmId.originalLanguageId.lastUpdate = GraphQLDateTime.parseValue(payment.rentalId.inventoryId.filmId.originalLanguageId.lastUpdate);
					}
					payment.rentalId.inventoryId.filmId.filmActor = payment.rentalId.inventoryId.filmId.filmActor.map(filmActor => {
						filmActor.lastUpdate = GraphQLDateTime.parseValue(filmActor.lastUpdate);
						filmActor.actorId.lastUpdate = GraphQLDateTime.parseValue(filmActor.actorId.lastUpdate);
						return filmActor;
					})
					payment.rentalId.inventoryId.filmId.filmCategory = payment.rentalId.inventoryId.filmId.filmCategory.map(filmCategory => {
						filmCategory.lastUpdate = GraphQLDateTime.parseValue(filmCategory.lastUpdate);
						filmCategory.categoryId.lastUpdate = GraphQLDateTime.parseValue(filmCategory.categoryId.lastUpdate);
						return filmCategory;
					})
				}
				return payment;
			})
			customer.rental = customer.rental.map(rental => {
				rental.lastUpdate = GraphQLDateTime.parseValue(rental.lastUpdate);
				rental.payment = rental.payment?.map(payment => {
					payment.lastUpdate = GraphQLDateTime.parseValue(payment.lastUpdate);
					return payment;
				})
				rental.inventoryId.lastUpdate = GraphQLDateTime.parseValue(rental.inventoryId.lastUpdate);
				rental.inventoryId.filmId.description = GraphQLBlob.parseValue(rental.inventoryId.filmId.description);
				rental.inventoryId.filmId.lastUpdate = GraphQLDateTime.parseValue(rental.inventoryId.filmId.lastUpdate);
				rental.inventoryId.filmId.languageId.lastUpdate = GraphQLDateTime.parseValue(rental.inventoryId.filmId.languageId.lastUpdate);
				if (rental.inventoryId.filmId.originalLanguageId != null) {
					rental.inventoryId.filmId.originalLanguageId.lastUpdate = GraphQLDateTime.parseValue(rental.inventoryId.filmId.originalLanguageId.lastUpdate);
				}
				rental.inventoryId.filmId.filmActor = rental.inventoryId.filmId.filmActor.map(filmActor => {
					filmActor.lastUpdate = GraphQLDateTime.parseValue(filmActor.lastUpdate);
					filmActor.actorId.lastUpdate = GraphQLDateTime.parseValue(filmActor.actorId.lastUpdate);
					return filmActor;
				})
				rental.inventoryId.filmId.filmCategory = rental.inventoryId.filmId.filmCategory.map(filmCategory => {
					filmCategory.lastUpdate = GraphQLDateTime.parseValue(filmCategory.lastUpdate);
					filmCategory.categoryId.lastUpdate = GraphQLDateTime.parseValue(filmCategory.categoryId.lastUpdate);
					return filmCategory;
				})
				return rental;
			})
			return customer;
		})
		return staff;
	})
	store.addressId.lastUpdate = GraphQLDateTime.parseValue(store.addressId.lastUpdate);
	store.addressId.cityId.lastUpdate = GraphQLDateTime.parseValue(store.addressId.cityId.lastUpdate);
	store.addressId.customer = store.addressId.customer.map(customer => {
		customer.lastUpdate = GraphQLDateTime.parseValue(customer.lastUpdate);
		customer.payment = customer.payment.map(payment => {
			payment.lastUpdate = GraphQLDateTime.parseValue(payment.lastUpdate);
			if (payment.rentalId != null) {
				payment.rentalId.lastUpdate = GraphQLDateTime.parseValue(payment.rentalId.lastUpdate);
				payment.rentalId.inventoryId.lastUpdate = GraphQLDateTime.parseValue(payment.rentalId.inventoryId.lastUpdate);
				payment.rentalId.inventoryId.filmId.description = GraphQLBlob.parseValue(payment.rentalId.inventoryId.filmId.description);
				payment.rentalId.inventoryId.filmId.lastUpdate = GraphQLDateTime.parseValue(payment.rentalId.inventoryId.filmId.lastUpdate);
				payment.rentalId.inventoryId.filmId.languageId.lastUpdate = GraphQLDateTime.parseValue(payment.rentalId.inventoryId.filmId.languageId.lastUpdate);
				if (payment.rentalId.inventoryId.filmId.originalLanguageId != null) {
					payment.rentalId.inventoryId.filmId.originalLanguageId.lastUpdate = GraphQLDateTime.parseValue(payment.rentalId.inventoryId.filmId.originalLanguageId.lastUpdate);
				}
				payment.rentalId.inventoryId.filmId.filmActor = payment.rentalId.inventoryId.filmId.filmActor.map(filmActor => {
					filmActor.lastUpdate = GraphQLDateTime.parseValue(filmActor.lastUpdate);
					filmActor.actorId.lastUpdate = GraphQLDateTime.parseValue(filmActor.actorId.lastUpdate);
					return filmActor;
				})
				payment.rentalId.inventoryId.filmId.filmCategory = payment.rentalId.inventoryId.filmId.filmCategory.map(filmCategory => {
					filmCategory.lastUpdate = GraphQLDateTime.parseValue(filmCategory.lastUpdate);
					filmCategory.categoryId.lastUpdate = GraphQLDateTime.parseValue(filmCategory.categoryId.lastUpdate);
					return filmCategory;
				})
				payment.rentalId.staffId.picture = GraphQLBlob.parseValue(payment.rentalId.staffId.picture);
				payment.rentalId.staffId.lastUpdate = GraphQLDateTime.parseValue(payment.rentalId.staffId.lastUpdate);
			}
			payment.staffId.picture = GraphQLBlob.parseValue(payment.staffId.picture);
			payment.staffId.lastUpdate = GraphQLDateTime.parseValue(payment.staffId.lastUpdate);
			payment.staffId.rental = payment.staffId.rental.map(rental => {
				rental.lastUpdate = GraphQLDateTime.parseValue(rental.lastUpdate);
				rental.inventoryId.lastUpdate = GraphQLDateTime.parseValue(rental.inventoryId.lastUpdate);
				rental.inventoryId.filmId.description = GraphQLBlob.parseValue(rental.inventoryId.filmId.description);
				rental.inventoryId.filmId.lastUpdate = GraphQLDateTime.parseValue(rental.inventoryId.filmId.lastUpdate);
				rental.inventoryId.filmId.languageId.lastUpdate = GraphQLDateTime.parseValue(rental.inventoryId.filmId.languageId.lastUpdate);
				if (rental.inventoryId.filmId.originalLanguageId != null) {
					rental.inventoryId.filmId.originalLanguageId.lastUpdate = GraphQLDateTime.parseValue(rental.inventoryId.filmId.originalLanguageId.lastUpdate);
				}
				rental.inventoryId.filmId.filmActor = rental.inventoryId.filmId.filmActor.map(filmActor => {
					filmActor.lastUpdate = GraphQLDateTime.parseValue(filmActor.lastUpdate);
					filmActor.actorId.lastUpdate = GraphQLDateTime.parseValue(filmActor.actorId.lastUpdate);
					return filmActor;
				})
				rental.inventoryId.filmId.filmCategory = rental.inventoryId.filmId.filmCategory.map(filmCategory => {
					filmCategory.lastUpdate = GraphQLDateTime.parseValue(filmCategory.lastUpdate);
					filmCategory.categoryId.lastUpdate = GraphQLDateTime.parseValue(filmCategory.categoryId.lastUpdate);
					return filmCategory;
				})
				return rental;
			})
			return payment;
		})
		customer.rental = customer.rental.map(rental => {
			rental.lastUpdate = GraphQLDateTime.parseValue(rental.lastUpdate);
			rental.payment = rental.payment?.map(payment => {
				payment.lastUpdate = GraphQLDateTime.parseValue(payment.lastUpdate);
				payment.staffId.picture = GraphQLBlob.parseValue(payment.staffId.picture);
				payment.staffId.lastUpdate = GraphQLDateTime.parseValue(payment.staffId.lastUpdate);
				return payment;
			})
			rental.inventoryId.lastUpdate = GraphQLDateTime.parseValue(rental.inventoryId.lastUpdate);
			rental.inventoryId.filmId.description = GraphQLBlob.parseValue(rental.inventoryId.filmId.description);
			rental.inventoryId.filmId.lastUpdate = GraphQLDateTime.parseValue(rental.inventoryId.filmId.lastUpdate);
			rental.inventoryId.filmId.languageId.lastUpdate = GraphQLDateTime.parseValue(rental.inventoryId.filmId.languageId.lastUpdate);
			if (rental.inventoryId.filmId.originalLanguageId != null) {
				rental.inventoryId.filmId.originalLanguageId.lastUpdate = GraphQLDateTime.parseValue(rental.inventoryId.filmId.originalLanguageId.lastUpdate);
			}
			rental.inventoryId.filmId.filmActor = rental.inventoryId.filmId.filmActor.map(filmActor => {
				filmActor.lastUpdate = GraphQLDateTime.parseValue(filmActor.lastUpdate);
				filmActor.actorId.lastUpdate = GraphQLDateTime.parseValue(filmActor.actorId.lastUpdate);
				return filmActor;
			})
			rental.inventoryId.filmId.filmCategory = rental.inventoryId.filmId.filmCategory.map(filmCategory => {
				filmCategory.lastUpdate = GraphQLDateTime.parseValue(filmCategory.lastUpdate);
				filmCategory.categoryId.lastUpdate = GraphQLDateTime.parseValue(filmCategory.categoryId.lastUpdate);
				return filmCategory;
			})
			rental.staffId.picture = GraphQLBlob.parseValue(rental.staffId.picture);
			rental.staffId.lastUpdate = GraphQLDateTime.parseValue(rental.staffId.lastUpdate);
			rental.staffId.payment = rental.staffId.payment.map(payment => {
				payment.lastUpdate = GraphQLDateTime.parseValue(payment.lastUpdate);
				return payment;
			})
			return rental;
		})
		return customer;
	})
	store.addressId.staff = store.addressId.staff.map(staff => {
		staff.picture = GraphQLBlob.parseValue(staff.picture);
		staff.lastUpdate = GraphQLDateTime.parseValue(staff.lastUpdate);
		staff.payment = staff.payment.map(payment => {
			payment.lastUpdate = GraphQLDateTime.parseValue(payment.lastUpdate);
			payment.customerId.lastUpdate = GraphQLDateTime.parseValue(payment.customerId.lastUpdate);
			payment.customerId.rental = payment.customerId.rental.map(rental => {
				rental.lastUpdate = GraphQLDateTime.parseValue(rental.lastUpdate);
				rental.inventoryId.lastUpdate = GraphQLDateTime.parseValue(rental.inventoryId.lastUpdate);
				rental.inventoryId.filmId.description = GraphQLBlob.parseValue(rental.inventoryId.filmId.description);
				rental.inventoryId.filmId.lastUpdate = GraphQLDateTime.parseValue(rental.inventoryId.filmId.lastUpdate);
				rental.inventoryId.filmId.languageId.lastUpdate = GraphQLDateTime.parseValue(rental.inventoryId.filmId.languageId.lastUpdate);
				if (rental.inventoryId.filmId.originalLanguageId != null) {
					rental.inventoryId.filmId.originalLanguageId.lastUpdate = GraphQLDateTime.parseValue(rental.inventoryId.filmId.originalLanguageId.lastUpdate);
				}
				rental.inventoryId.filmId.filmActor = rental.inventoryId.filmId.filmActor.map(filmActor => {
					filmActor.lastUpdate = GraphQLDateTime.parseValue(filmActor.lastUpdate);
					filmActor.actorId.lastUpdate = GraphQLDateTime.parseValue(filmActor.actorId.lastUpdate);
					return filmActor;
				})
				rental.inventoryId.filmId.filmCategory = rental.inventoryId.filmId.filmCategory.map(filmCategory => {
					filmCategory.lastUpdate = GraphQLDateTime.parseValue(filmCategory.lastUpdate);
					filmCategory.categoryId.lastUpdate = GraphQLDateTime.parseValue(filmCategory.categoryId.lastUpdate);
					return filmCategory;
				})
				return rental;
			})
			if (payment.rentalId != null) {
				payment.rentalId.lastUpdate = GraphQLDateTime.parseValue(payment.rentalId.lastUpdate);
				payment.rentalId.customerId.lastUpdate = GraphQLDateTime.parseValue(payment.rentalId.customerId.lastUpdate);
				payment.rentalId.inventoryId.lastUpdate = GraphQLDateTime.parseValue(payment.rentalId.inventoryId.lastUpdate);
				payment.rentalId.inventoryId.filmId.description = GraphQLBlob.parseValue(payment.rentalId.inventoryId.filmId.description);
				payment.rentalId.inventoryId.filmId.lastUpdate = GraphQLDateTime.parseValue(payment.rentalId.inventoryId.filmId.lastUpdate);
				payment.rentalId.inventoryId.filmId.languageId.lastUpdate = GraphQLDateTime.parseValue(payment.rentalId.inventoryId.filmId.languageId.lastUpdate);
				if (payment.rentalId.inventoryId.filmId.originalLanguageId != null) {
					payment.rentalId.inventoryId.filmId.originalLanguageId.lastUpdate = GraphQLDateTime.parseValue(payment.rentalId.inventoryId.filmId.originalLanguageId.lastUpdate);
				}
				payment.rentalId.inventoryId.filmId.filmActor = payment.rentalId.inventoryId.filmId.filmActor.map(filmActor => {
					filmActor.lastUpdate = GraphQLDateTime.parseValue(filmActor.lastUpdate);
					filmActor.actorId.lastUpdate = GraphQLDateTime.parseValue(filmActor.actorId.lastUpdate);
					return filmActor;
				})
				payment.rentalId.inventoryId.filmId.filmCategory = payment.rentalId.inventoryId.filmId.filmCategory.map(filmCategory => {
					filmCategory.lastUpdate = GraphQLDateTime.parseValue(filmCategory.lastUpdate);
					filmCategory.categoryId.lastUpdate = GraphQLDateTime.parseValue(filmCategory.categoryId.lastUpdate);
					return filmCategory;
				})
			}
			return payment;
		})
		staff.rental = staff.rental.map(rental => {
			rental.lastUpdate = GraphQLDateTime.parseValue(rental.lastUpdate);
			rental.payment = rental.payment?.map(payment => {
				payment.lastUpdate = GraphQLDateTime.parseValue(payment.lastUpdate);
				payment.customerId.lastUpdate = GraphQLDateTime.parseValue(payment.customerId.lastUpdate);
				return payment;
			})
			rental.customerId.lastUpdate = GraphQLDateTime.parseValue(rental.customerId.lastUpdate);
			rental.customerId.payment = rental.customerId.payment.map(payment => {
				payment.lastUpdate = GraphQLDateTime.parseValue(payment.lastUpdate);
				return payment;
			})
			rental.inventoryId.lastUpdate = GraphQLDateTime.parseValue(rental.inventoryId.lastUpdate);
			rental.inventoryId.filmId.description = GraphQLBlob.parseValue(rental.inventoryId.filmId.description);
			rental.inventoryId.filmId.lastUpdate = GraphQLDateTime.parseValue(rental.inventoryId.filmId.lastUpdate);
			rental.inventoryId.filmId.languageId.lastUpdate = GraphQLDateTime.parseValue(rental.inventoryId.filmId.languageId.lastUpdate);
			if (rental.inventoryId.filmId.originalLanguageId != null) {
				rental.inventoryId.filmId.originalLanguageId.lastUpdate = GraphQLDateTime.parseValue(rental.inventoryId.filmId.originalLanguageId.lastUpdate);
			}
			rental.inventoryId.filmId.filmActor = rental.inventoryId.filmId.filmActor.map(filmActor => {
				filmActor.lastUpdate = GraphQLDateTime.parseValue(filmActor.lastUpdate);
				filmActor.actorId.lastUpdate = GraphQLDateTime.parseValue(filmActor.actorId.lastUpdate);
				return filmActor;
			})
			rental.inventoryId.filmId.filmCategory = rental.inventoryId.filmId.filmCategory.map(filmCategory => {
				filmCategory.lastUpdate = GraphQLDateTime.parseValue(filmCategory.lastUpdate);
				filmCategory.categoryId.lastUpdate = GraphQLDateTime.parseValue(filmCategory.categoryId.lastUpdate);
				return filmCategory;
			})
			return rental;
		})
		return staff;
	})
	if (store.managerStaffId != null) {
		store.managerStaffId.picture = GraphQLBlob.parseValue(store.managerStaffId.picture);
		store.managerStaffId.lastUpdate = GraphQLDateTime.parseValue(store.managerStaffId.lastUpdate);
		store.managerStaffId.payment = store.managerStaffId.payment.map(payment => {
			payment.lastUpdate = GraphQLDateTime.parseValue(payment.lastUpdate);
			payment.customerId.lastUpdate = GraphQLDateTime.parseValue(payment.customerId.lastUpdate);
			payment.customerId.addressId.lastUpdate = GraphQLDateTime.parseValue(payment.customerId.addressId.lastUpdate);
			payment.customerId.addressId.cityId.lastUpdate = GraphQLDateTime.parseValue(payment.customerId.addressId.cityId.lastUpdate);
			payment.customerId.rental = payment.customerId.rental.map(rental => {
				rental.lastUpdate = GraphQLDateTime.parseValue(rental.lastUpdate);
				rental.inventoryId.lastUpdate = GraphQLDateTime.parseValue(rental.inventoryId.lastUpdate);
				rental.inventoryId.filmId.description = GraphQLBlob.parseValue(rental.inventoryId.filmId.description);
				rental.inventoryId.filmId.lastUpdate = GraphQLDateTime.parseValue(rental.inventoryId.filmId.lastUpdate);
				rental.inventoryId.filmId.languageId.lastUpdate = GraphQLDateTime.parseValue(rental.inventoryId.filmId.languageId.lastUpdate);
				if (rental.inventoryId.filmId.originalLanguageId != null) {
					rental.inventoryId.filmId.originalLanguageId.lastUpdate = GraphQLDateTime.parseValue(rental.inventoryId.filmId.originalLanguageId.lastUpdate);
				}
				rental.inventoryId.filmId.filmActor = rental.inventoryId.filmId.filmActor.map(filmActor => {
					filmActor.lastUpdate = GraphQLDateTime.parseValue(filmActor.lastUpdate);
					filmActor.actorId.lastUpdate = GraphQLDateTime.parseValue(filmActor.actorId.lastUpdate);
					return filmActor;
				})
				rental.inventoryId.filmId.filmCategory = rental.inventoryId.filmId.filmCategory.map(filmCategory => {
					filmCategory.lastUpdate = GraphQLDateTime.parseValue(filmCategory.lastUpdate);
					filmCategory.categoryId.lastUpdate = GraphQLDateTime.parseValue(filmCategory.categoryId.lastUpdate);
					return filmCategory;
				})
				return rental;
			})
			if (payment.rentalId != null) {
				payment.rentalId.lastUpdate = GraphQLDateTime.parseValue(payment.rentalId.lastUpdate);
				payment.rentalId.customerId.lastUpdate = GraphQLDateTime.parseValue(payment.rentalId.customerId.lastUpdate);
				payment.rentalId.customerId.addressId.lastUpdate = GraphQLDateTime.parseValue(payment.rentalId.customerId.addressId.lastUpdate);
				payment.rentalId.customerId.addressId.cityId.lastUpdate = GraphQLDateTime.parseValue(payment.rentalId.customerId.addressId.cityId.lastUpdate);
				payment.rentalId.inventoryId.lastUpdate = GraphQLDateTime.parseValue(payment.rentalId.inventoryId.lastUpdate);
				payment.rentalId.inventoryId.filmId.description = GraphQLBlob.parseValue(payment.rentalId.inventoryId.filmId.description);
				payment.rentalId.inventoryId.filmId.lastUpdate = GraphQLDateTime.parseValue(payment.rentalId.inventoryId.filmId.lastUpdate);
				payment.rentalId.inventoryId.filmId.languageId.lastUpdate = GraphQLDateTime.parseValue(payment.rentalId.inventoryId.filmId.languageId.lastUpdate);
				if (payment.rentalId.inventoryId.filmId.originalLanguageId != null) {
					payment.rentalId.inventoryId.filmId.originalLanguageId.lastUpdate = GraphQLDateTime.parseValue(payment.rentalId.inventoryId.filmId.originalLanguageId.lastUpdate);
				}
				payment.rentalId.inventoryId.filmId.filmActor = payment.rentalId.inventoryId.filmId.filmActor.map(filmActor => {
					filmActor.lastUpdate = GraphQLDateTime.parseValue(filmActor.lastUpdate);
					filmActor.actorId.lastUpdate = GraphQLDateTime.parseValue(filmActor.actorId.lastUpdate);
					return filmActor;
				})
				payment.rentalId.inventoryId.filmId.filmCategory = payment.rentalId.inventoryId.filmId.filmCategory.map(filmCategory => {
					filmCategory.lastUpdate = GraphQLDateTime.parseValue(filmCategory.lastUpdate);
					filmCategory.categoryId.lastUpdate = GraphQLDateTime.parseValue(filmCategory.categoryId.lastUpdate);
					return filmCategory;
				})
			}
			return payment;
		})
		store.managerStaffId.rental = store.managerStaffId.rental.map(rental => {
			rental.lastUpdate = GraphQLDateTime.parseValue(rental.lastUpdate);
			rental.payment = rental.payment?.map(payment => {
				payment.lastUpdate = GraphQLDateTime.parseValue(payment.lastUpdate);
				payment.customerId.lastUpdate = GraphQLDateTime.parseValue(payment.customerId.lastUpdate);
				payment.customerId.addressId.lastUpdate = GraphQLDateTime.parseValue(payment.customerId.addressId.lastUpdate);
				payment.customerId.addressId.cityId.lastUpdate = GraphQLDateTime.parseValue(payment.customerId.addressId.cityId.lastUpdate);
				return payment;
			})
			rental.customerId.lastUpdate = GraphQLDateTime.parseValue(rental.customerId.lastUpdate);
			rental.customerId.addressId.lastUpdate = GraphQLDateTime.parseValue(rental.customerId.addressId.lastUpdate);
			rental.customerId.addressId.cityId.lastUpdate = GraphQLDateTime.parseValue(rental.customerId.addressId.cityId.lastUpdate);
			rental.customerId.payment = rental.customerId.payment.map(payment => {
				payment.lastUpdate = GraphQLDateTime.parseValue(payment.lastUpdate);
				return payment;
			})
			rental.inventoryId.lastUpdate = GraphQLDateTime.parseValue(rental.inventoryId.lastUpdate);
			rental.inventoryId.filmId.description = GraphQLBlob.parseValue(rental.inventoryId.filmId.description);
			rental.inventoryId.filmId.lastUpdate = GraphQLDateTime.parseValue(rental.inventoryId.filmId.lastUpdate);
			rental.inventoryId.filmId.languageId.lastUpdate = GraphQLDateTime.parseValue(rental.inventoryId.filmId.languageId.lastUpdate);
			if (rental.inventoryId.filmId.originalLanguageId != null) {
				rental.inventoryId.filmId.originalLanguageId.lastUpdate = GraphQLDateTime.parseValue(rental.inventoryId.filmId.originalLanguageId.lastUpdate);
			}
			rental.inventoryId.filmId.filmActor = rental.inventoryId.filmId.filmActor.map(filmActor => {
				filmActor.lastUpdate = GraphQLDateTime.parseValue(filmActor.lastUpdate);
				filmActor.actorId.lastUpdate = GraphQLDateTime.parseValue(filmActor.actorId.lastUpdate);
				return filmActor;
			})
			rental.inventoryId.filmId.filmCategory = rental.inventoryId.filmId.filmCategory.map(filmCategory => {
				filmCategory.lastUpdate = GraphQLDateTime.parseValue(filmCategory.lastUpdate);
				filmCategory.categoryId.lastUpdate = GraphQLDateTime.parseValue(filmCategory.categoryId.lastUpdate);
				return filmCategory;
			})
			return rental;
		})
		store.managerStaffId.addressId.lastUpdate = GraphQLDateTime.parseValue(store.managerStaffId.addressId.lastUpdate);
		store.managerStaffId.addressId.cityId.lastUpdate = GraphQLDateTime.parseValue(store.managerStaffId.addressId.cityId.lastUpdate);
		store.managerStaffId.addressId.customer = store.managerStaffId.addressId.customer.map(customer => {
			customer.lastUpdate = GraphQLDateTime.parseValue(customer.lastUpdate);
			customer.payment = customer.payment.map(payment => {
				payment.lastUpdate = GraphQLDateTime.parseValue(payment.lastUpdate);
				if (payment.rentalId != null) {
					payment.rentalId.lastUpdate = GraphQLDateTime.parseValue(payment.rentalId.lastUpdate);
					payment.rentalId.inventoryId.lastUpdate = GraphQLDateTime.parseValue(payment.rentalId.inventoryId.lastUpdate);
					payment.rentalId.inventoryId.filmId.description = GraphQLBlob.parseValue(payment.rentalId.inventoryId.filmId.description);
					payment.rentalId.inventoryId.filmId.lastUpdate = GraphQLDateTime.parseValue(payment.rentalId.inventoryId.filmId.lastUpdate);
					payment.rentalId.inventoryId.filmId.languageId.lastUpdate = GraphQLDateTime.parseValue(payment.rentalId.inventoryId.filmId.languageId.lastUpdate);
					if (payment.rentalId.inventoryId.filmId.originalLanguageId != null) {
						payment.rentalId.inventoryId.filmId.originalLanguageId.lastUpdate = GraphQLDateTime.parseValue(payment.rentalId.inventoryId.filmId.originalLanguageId.lastUpdate);
					}
					payment.rentalId.inventoryId.filmId.filmActor = payment.rentalId.inventoryId.filmId.filmActor.map(filmActor => {
						filmActor.lastUpdate = GraphQLDateTime.parseValue(filmActor.lastUpdate);
						filmActor.actorId.lastUpdate = GraphQLDateTime.parseValue(filmActor.actorId.lastUpdate);
						return filmActor;
					})
					payment.rentalId.inventoryId.filmId.filmCategory = payment.rentalId.inventoryId.filmId.filmCategory.map(filmCategory => {
						filmCategory.lastUpdate = GraphQLDateTime.parseValue(filmCategory.lastUpdate);
						filmCategory.categoryId.lastUpdate = GraphQLDateTime.parseValue(filmCategory.categoryId.lastUpdate);
						return filmCategory;
					})
				}
				return payment;
			})
			customer.rental = customer.rental.map(rental => {
				rental.lastUpdate = GraphQLDateTime.parseValue(rental.lastUpdate);
				rental.payment = rental.payment?.map(payment => {
					payment.lastUpdate = GraphQLDateTime.parseValue(payment.lastUpdate);
					return payment;
				})
				rental.inventoryId.lastUpdate = GraphQLDateTime.parseValue(rental.inventoryId.lastUpdate);
				rental.inventoryId.filmId.description = GraphQLBlob.parseValue(rental.inventoryId.filmId.description);
				rental.inventoryId.filmId.lastUpdate = GraphQLDateTime.parseValue(rental.inventoryId.filmId.lastUpdate);
				rental.inventoryId.filmId.languageId.lastUpdate = GraphQLDateTime.parseValue(rental.inventoryId.filmId.languageId.lastUpdate);
				if (rental.inventoryId.filmId.originalLanguageId != null) {
					rental.inventoryId.filmId.originalLanguageId.lastUpdate = GraphQLDateTime.parseValue(rental.inventoryId.filmId.originalLanguageId.lastUpdate);
				}
				rental.inventoryId.filmId.filmActor = rental.inventoryId.filmId.filmActor.map(filmActor => {
					filmActor.lastUpdate = GraphQLDateTime.parseValue(filmActor.lastUpdate);
					filmActor.actorId.lastUpdate = GraphQLDateTime.parseValue(filmActor.actorId.lastUpdate);
					return filmActor;
				})
				rental.inventoryId.filmId.filmCategory = rental.inventoryId.filmId.filmCategory.map(filmCategory => {
					filmCategory.lastUpdate = GraphQLDateTime.parseValue(filmCategory.lastUpdate);
					filmCategory.categoryId.lastUpdate = GraphQLDateTime.parseValue(filmCategory.categoryId.lastUpdate);
					return filmCategory;
				})
				return rental;
			})
			return customer;
		})
	}

	return store;
}

export async function deleteActorByActorId(url: string, actorId: number, headers: Header[]): Promise<boolean> {
	const client: MutationClient = cloneDeep(EmptyMutation);

	client.actor.deleteActorByActorId = cloneDeep(CompleteMutation.actor.deleteActorByActorId);
	client.__operation = {
		name: "deleteActorByActorId",
		arguments: [
			{ argName: "$actorId", typeName: "Int!" }
		]
	};

	const gql: string = getMutation(client);
	const args = { actorId };
	const result: GQLMutationResult = await executeMutation(url, "deleteActorByActorId", gql, args, headers);

	if (result.error != "") {
		throw new Error(result.error);
	}

	return result.mutation.actor.deleteActorByActorId;
}

export async function deleteActorByLastName(url: string, lastName: string, headers: Header[]): Promise<boolean> {
	const client: MutationClient = cloneDeep(EmptyMutation);

	client.actor.deleteActorByLastName = cloneDeep(CompleteMutation.actor.deleteActorByLastName);
	client.__operation = {
		name: "deleteActorByLastName",
		arguments: [
			{ argName: "$lastName", typeName: "String!" }
		]
	};

	const gql: string = getMutation(client);
	const args = { lastName };
	const result: GQLMutationResult = await executeMutation(url, "deleteActorByLastName", gql, args, headers);

	if (result.error != "") {
		throw new Error(result.error);
	}

	return result.mutation.actor.deleteActorByLastName;
}

export async function deleteAddressByAddressId(url: string, addressId: number, headers: Header[]): Promise<boolean> {
	const client: MutationClient = cloneDeep(EmptyMutation);

	client.address.deleteAddressByAddressId = cloneDeep(CompleteMutation.address.deleteAddressByAddressId);
	client.__operation = {
		name: "deleteAddressByAddressId",
		arguments: [
			{ argName: "$addressId", typeName: "Int!" }
		]
	};

	const gql: string = getMutation(client);
	const args = { addressId };
	const result: GQLMutationResult = await executeMutation(url, "deleteAddressByAddressId", gql, args, headers);

	if (result.error != "") {
		throw new Error(result.error);
	}

	return result.mutation.address.deleteAddressByAddressId;
}

export async function deleteAddressByCityId(url: string, cityId: CityRefInput, headers: Header[]): Promise<boolean> {
	const client: MutationClient = cloneDeep(EmptyMutation);

	client.address.deleteAddressByCityId = cloneDeep(CompleteMutation.address.deleteAddressByCityId);
	client.__operation = {
		name: "deleteAddressByCityId",
		arguments: [
			{ argName: "$cityId", typeName: "CityRefInput!" }
		]
	};

	const gql: string = getMutation(client);
	const args = { cityId };
	const result: GQLMutationResult = await executeMutation(url, "deleteAddressByCityId", gql, args, headers);

	if (result.error != "") {
		throw new Error(result.error);
	}

	return result.mutation.address.deleteAddressByCityId;
}

export async function deleteCategoryByCategoryId(url: string, categoryId: number, headers: Header[]): Promise<boolean> {
	const client: MutationClient = cloneDeep(EmptyMutation);

	client.category.deleteCategoryByCategoryId = cloneDeep(CompleteMutation.category.deleteCategoryByCategoryId);
	client.__operation = {
		name: "deleteCategoryByCategoryId",
		arguments: [
			{ argName: "$categoryId", typeName: "Int!" }
		]
	};

	const gql: string = getMutation(client);
	const args = { categoryId };
	const result: GQLMutationResult = await executeMutation(url, "deleteCategoryByCategoryId", gql, args, headers);

	if (result.error != "") {
		throw new Error(result.error);
	}

	return result.mutation.category.deleteCategoryByCategoryId;
}

export async function deleteCityByCityId(url: string, cityId: number, headers: Header[]): Promise<boolean> {
	const client: MutationClient = cloneDeep(EmptyMutation);

	client.city.deleteCityByCityId = cloneDeep(CompleteMutation.city.deleteCityByCityId);
	client.__operation = {
		name: "deleteCityByCityId",
		arguments: [
			{ argName: "$cityId", typeName: "Int!" }
		]
	};

	const gql: string = getMutation(client);
	const args = { cityId };
	const result: GQLMutationResult = await executeMutation(url, "deleteCityByCityId", gql, args, headers);

	if (result.error != "") {
		throw new Error(result.error);
	}

	return result.mutation.city.deleteCityByCityId;
}

export async function deleteCityByCountryId(url: string, countryId: CountryRefInput, headers: Header[]): Promise<boolean> {
	const client: MutationClient = cloneDeep(EmptyMutation);

	client.city.deleteCityByCountryId = cloneDeep(CompleteMutation.city.deleteCityByCountryId);
	client.__operation = {
		name: "deleteCityByCountryId",
		arguments: [
			{ argName: "$countryId", typeName: "CountryRefInput!" }
		]
	};

	const gql: string = getMutation(client);
	const args = { countryId };
	const result: GQLMutationResult = await executeMutation(url, "deleteCityByCountryId", gql, args, headers);

	if (result.error != "") {
		throw new Error(result.error);
	}

	return result.mutation.city.deleteCityByCountryId;
}

export async function deleteCountryByCountryId(url: string, countryId: number, headers: Header[]): Promise<boolean> {
	const client: MutationClient = cloneDeep(EmptyMutation);

	client.country.deleteCountryByCountryId = cloneDeep(CompleteMutation.country.deleteCountryByCountryId);
	client.__operation = {
		name: "deleteCountryByCountryId",
		arguments: [
			{ argName: "$countryId", typeName: "Int!" }
		]
	};

	const gql: string = getMutation(client);
	const args = { countryId };
	const result: GQLMutationResult = await executeMutation(url, "deleteCountryByCountryId", gql, args, headers);

	if (result.error != "") {
		throw new Error(result.error);
	}

	return result.mutation.country.deleteCountryByCountryId;
}

export async function deleteCustomerByAddressId(url: string, addressId: AddressRefInput, headers: Header[]): Promise<boolean> {
	const client: MutationClient = cloneDeep(EmptyMutation);

	client.customer.deleteCustomerByAddressId = cloneDeep(CompleteMutation.customer.deleteCustomerByAddressId);
	client.__operation = {
		name: "deleteCustomerByAddressId",
		arguments: [
			{ argName: "$addressId", typeName: "AddressRefInput!" }
		]
	};

	const gql: string = getMutation(client);
	const args = { addressId };
	const result: GQLMutationResult = await executeMutation(url, "deleteCustomerByAddressId", gql, args, headers);

	if (result.error != "") {
		throw new Error(result.error);
	}

	return result.mutation.customer.deleteCustomerByAddressId;
}

export async function deleteCustomerByCustomerId(url: string, customerId: number, headers: Header[]): Promise<boolean> {
	const client: MutationClient = cloneDeep(EmptyMutation);

	client.customer.deleteCustomerByCustomerId = cloneDeep(CompleteMutation.customer.deleteCustomerByCustomerId);
	client.__operation = {
		name: "deleteCustomerByCustomerId",
		arguments: [
			{ argName: "$customerId", typeName: "Int!" }
		]
	};

	const gql: string = getMutation(client);
	const args = { customerId };
	const result: GQLMutationResult = await executeMutation(url, "deleteCustomerByCustomerId", gql, args, headers);

	if (result.error != "") {
		throw new Error(result.error);
	}

	return result.mutation.customer.deleteCustomerByCustomerId;
}

export async function deleteCustomerByLastName(url: string, lastName: string, headers: Header[]): Promise<boolean> {
	const client: MutationClient = cloneDeep(EmptyMutation);

	client.customer.deleteCustomerByLastName = cloneDeep(CompleteMutation.customer.deleteCustomerByLastName);
	client.__operation = {
		name: "deleteCustomerByLastName",
		arguments: [
			{ argName: "$lastName", typeName: "String!" }
		]
	};

	const gql: string = getMutation(client);
	const args = { lastName };
	const result: GQLMutationResult = await executeMutation(url, "deleteCustomerByLastName", gql, args, headers);

	if (result.error != "") {
		throw new Error(result.error);
	}

	return result.mutation.customer.deleteCustomerByLastName;
}

export async function deleteCustomerByStoreId(url: string, storeId: StoreRefInput, headers: Header[]): Promise<boolean> {
	const client: MutationClient = cloneDeep(EmptyMutation);

	client.customer.deleteCustomerByStoreId = cloneDeep(CompleteMutation.customer.deleteCustomerByStoreId);
	client.__operation = {
		name: "deleteCustomerByStoreId",
		arguments: [
			{ argName: "$storeId", typeName: "StoreRefInput!" }
		]
	};

	const gql: string = getMutation(client);
	const args = { storeId };
	const result: GQLMutationResult = await executeMutation(url, "deleteCustomerByStoreId", gql, args, headers);

	if (result.error != "") {
		throw new Error(result.error);
	}

	return result.mutation.customer.deleteCustomerByStoreId;
}

export async function deleteFilmActorByActorId(url: string, actorId: ActorRefInput, headers: Header[]): Promise<boolean> {
	const client: MutationClient = cloneDeep(EmptyMutation);

	client.filmActor.deleteFilmActorByActorId = cloneDeep(CompleteMutation.filmActor.deleteFilmActorByActorId);
	client.__operation = {
		name: "deleteFilmActorByActorId",
		arguments: [
			{ argName: "$actorId", typeName: "ActorRefInput!" }
		]
	};

	const gql: string = getMutation(client);
	const args = { actorId };
	const result: GQLMutationResult = await executeMutation(url, "deleteFilmActorByActorId", gql, args, headers);

	if (result.error != "") {
		throw new Error(result.error);
	}

	return result.mutation.filmActor.deleteFilmActorByActorId;
}

export async function deleteFilmActorByActorIdFilmId(url: string, actorId: ActorRefInput, filmId: FilmRefInput, headers: Header[]): Promise<boolean> {
	const client: MutationClient = cloneDeep(EmptyMutation);

	client.filmActor.deleteFilmActorByActorIdFilmId = cloneDeep(CompleteMutation.filmActor.deleteFilmActorByActorIdFilmId);
	client.__operation = {
		name: "deleteFilmActorByActorIdFilmId",
		arguments: [
			{ argName: "$actorId", typeName: "ActorRefInput!" },
			{ argName: "$filmId", typeName: "FilmRefInput!" }
		]
	};

	const gql: string = getMutation(client);
	const args = { actorId, filmId };
	const result: GQLMutationResult = await executeMutation(url, "deleteFilmActorByActorIdFilmId", gql, args, headers);

	if (result.error != "") {
		throw new Error(result.error);
	}

	return result.mutation.filmActor.deleteFilmActorByActorIdFilmId;
}

export async function deleteFilmActorByFilmId(url: string, filmId: FilmRefInput, headers: Header[]): Promise<boolean> {
	const client: MutationClient = cloneDeep(EmptyMutation);

	client.filmActor.deleteFilmActorByFilmId = cloneDeep(CompleteMutation.filmActor.deleteFilmActorByFilmId);
	client.__operation = {
		name: "deleteFilmActorByFilmId",
		arguments: [
			{ argName: "$filmId", typeName: "FilmRefInput!" }
		]
	};

	const gql: string = getMutation(client);
	const args = { filmId };
	const result: GQLMutationResult = await executeMutation(url, "deleteFilmActorByFilmId", gql, args, headers);

	if (result.error != "") {
		throw new Error(result.error);
	}

	return result.mutation.filmActor.deleteFilmActorByFilmId;
}

export async function deleteFilmByFilmId(url: string, filmId: number, headers: Header[]): Promise<boolean> {
	const client: MutationClient = cloneDeep(EmptyMutation);

	client.film.deleteFilmByFilmId = cloneDeep(CompleteMutation.film.deleteFilmByFilmId);
	client.__operation = {
		name: "deleteFilmByFilmId",
		arguments: [
			{ argName: "$filmId", typeName: "Int!" }
		]
	};

	const gql: string = getMutation(client);
	const args = { filmId };
	const result: GQLMutationResult = await executeMutation(url, "deleteFilmByFilmId", gql, args, headers);

	if (result.error != "") {
		throw new Error(result.error);
	}

	return result.mutation.film.deleteFilmByFilmId;
}

export async function deleteFilmByLanguageId(url: string, languageId: LanguageRefInput, headers: Header[]): Promise<boolean> {
	const client: MutationClient = cloneDeep(EmptyMutation);

	client.film.deleteFilmByLanguageId = cloneDeep(CompleteMutation.film.deleteFilmByLanguageId);
	client.__operation = {
		name: "deleteFilmByLanguageId",
		arguments: [
			{ argName: "$languageId", typeName: "LanguageRefInput!" }
		]
	};

	const gql: string = getMutation(client);
	const args = { languageId };
	const result: GQLMutationResult = await executeMutation(url, "deleteFilmByLanguageId", gql, args, headers);

	if (result.error != "") {
		throw new Error(result.error);
	}

	return result.mutation.film.deleteFilmByLanguageId;
}

export async function deleteFilmByOriginalLanguageId(url: string, originalLanguageId: LanguageRefInput, headers: Header[]): Promise<boolean> {
	const client: MutationClient = cloneDeep(EmptyMutation);

	client.film.deleteFilmByOriginalLanguageId = cloneDeep(CompleteMutation.film.deleteFilmByOriginalLanguageId);
	client.__operation = {
		name: "deleteFilmByOriginalLanguageId",
		arguments: [
			{ argName: "$originalLanguageId", typeName: "LanguageRefInput!" }
		]
	};

	const gql: string = getMutation(client);
	const args = { originalLanguageId };
	const result: GQLMutationResult = await executeMutation(url, "deleteFilmByOriginalLanguageId", gql, args, headers);

	if (result.error != "") {
		throw new Error(result.error);
	}

	return result.mutation.film.deleteFilmByOriginalLanguageId;
}

export async function deleteFilmCategoryByCategoryId(url: string, categoryId: CategoryRefInput, headers: Header[]): Promise<boolean> {
	const client: MutationClient = cloneDeep(EmptyMutation);

	client.filmCategory.deleteFilmCategoryByCategoryId = cloneDeep(CompleteMutation.filmCategory.deleteFilmCategoryByCategoryId);
	client.__operation = {
		name: "deleteFilmCategoryByCategoryId",
		arguments: [
			{ argName: "$categoryId", typeName: "CategoryRefInput!" }
		]
	};

	const gql: string = getMutation(client);
	const args = { categoryId };
	const result: GQLMutationResult = await executeMutation(url, "deleteFilmCategoryByCategoryId", gql, args, headers);

	if (result.error != "") {
		throw new Error(result.error);
	}

	return result.mutation.filmCategory.deleteFilmCategoryByCategoryId;
}

export async function deleteFilmCategoryByCategoryIdFilmId(url: string, categoryId: CategoryRefInput, filmId: FilmRefInput, headers: Header[]): Promise<boolean> {
	const client: MutationClient = cloneDeep(EmptyMutation);

	client.filmCategory.deleteFilmCategoryByCategoryIdFilmId = cloneDeep(CompleteMutation.filmCategory.deleteFilmCategoryByCategoryIdFilmId);
	client.__operation = {
		name: "deleteFilmCategoryByCategoryIdFilmId",
		arguments: [
			{ argName: "$categoryId", typeName: "CategoryRefInput!" },
			{ argName: "$filmId", typeName: "FilmRefInput!" }
		]
	};

	const gql: string = getMutation(client);
	const args = { categoryId, filmId };
	const result: GQLMutationResult = await executeMutation(url, "deleteFilmCategoryByCategoryIdFilmId", gql, args, headers);

	if (result.error != "") {
		throw new Error(result.error);
	}

	return result.mutation.filmCategory.deleteFilmCategoryByCategoryIdFilmId;
}

export async function deleteFilmCategoryByFilmId(url: string, filmId: FilmRefInput, headers: Header[]): Promise<boolean> {
	const client: MutationClient = cloneDeep(EmptyMutation);

	client.filmCategory.deleteFilmCategoryByFilmId = cloneDeep(CompleteMutation.filmCategory.deleteFilmCategoryByFilmId);
	client.__operation = {
		name: "deleteFilmCategoryByFilmId",
		arguments: [
			{ argName: "$filmId", typeName: "FilmRefInput!" }
		]
	};

	const gql: string = getMutation(client);
	const args = { filmId };
	const result: GQLMutationResult = await executeMutation(url, "deleteFilmCategoryByFilmId", gql, args, headers);

	if (result.error != "") {
		throw new Error(result.error);
	}

	return result.mutation.filmCategory.deleteFilmCategoryByFilmId;
}

export async function deleteFilmTextByFilmId(url: string, filmId: number, headers: Header[]): Promise<boolean> {
	const client: MutationClient = cloneDeep(EmptyMutation);

	client.filmText.deleteFilmTextByFilmId = cloneDeep(CompleteMutation.filmText.deleteFilmTextByFilmId);
	client.__operation = {
		name: "deleteFilmTextByFilmId",
		arguments: [
			{ argName: "$filmId", typeName: "Int!" }
		]
	};

	const gql: string = getMutation(client);
	const args = { filmId };
	const result: GQLMutationResult = await executeMutation(url, "deleteFilmTextByFilmId", gql, args, headers);

	if (result.error != "") {
		throw new Error(result.error);
	}

	return result.mutation.filmText.deleteFilmTextByFilmId;
}

export async function deleteInventoryByFilmId(url: string, filmId: FilmRefInput, headers: Header[]): Promise<boolean> {
	const client: MutationClient = cloneDeep(EmptyMutation);

	client.inventory.deleteInventoryByFilmId = cloneDeep(CompleteMutation.inventory.deleteInventoryByFilmId);
	client.__operation = {
		name: "deleteInventoryByFilmId",
		arguments: [
			{ argName: "$filmId", typeName: "FilmRefInput!" }
		]
	};

	const gql: string = getMutation(client);
	const args = { filmId };
	const result: GQLMutationResult = await executeMutation(url, "deleteInventoryByFilmId", gql, args, headers);

	if (result.error != "") {
		throw new Error(result.error);
	}

	return result.mutation.inventory.deleteInventoryByFilmId;
}

export async function deleteInventoryByInventoryId(url: string, inventoryId: number, headers: Header[]): Promise<boolean> {
	const client: MutationClient = cloneDeep(EmptyMutation);

	client.inventory.deleteInventoryByInventoryId = cloneDeep(CompleteMutation.inventory.deleteInventoryByInventoryId);
	client.__operation = {
		name: "deleteInventoryByInventoryId",
		arguments: [
			{ argName: "$inventoryId", typeName: "Int!" }
		]
	};

	const gql: string = getMutation(client);
	const args = { inventoryId };
	const result: GQLMutationResult = await executeMutation(url, "deleteInventoryByInventoryId", gql, args, headers);

	if (result.error != "") {
		throw new Error(result.error);
	}

	return result.mutation.inventory.deleteInventoryByInventoryId;
}

export async function deleteInventoryByStoreId(url: string, storeId: StoreRefInput, headers: Header[]): Promise<boolean> {
	const client: MutationClient = cloneDeep(EmptyMutation);

	client.inventory.deleteInventoryByStoreId = cloneDeep(CompleteMutation.inventory.deleteInventoryByStoreId);
	client.__operation = {
		name: "deleteInventoryByStoreId",
		arguments: [
			{ argName: "$storeId", typeName: "StoreRefInput!" }
		]
	};

	const gql: string = getMutation(client);
	const args = { storeId };
	const result: GQLMutationResult = await executeMutation(url, "deleteInventoryByStoreId", gql, args, headers);

	if (result.error != "") {
		throw new Error(result.error);
	}

	return result.mutation.inventory.deleteInventoryByStoreId;
}

export async function deleteInventoryByStoreIdFilmId(url: string, storeId: StoreRefInput, filmId: FilmRefInput, headers: Header[]): Promise<boolean> {
	const client: MutationClient = cloneDeep(EmptyMutation);

	client.inventory.deleteInventoryByStoreIdFilmId = cloneDeep(CompleteMutation.inventory.deleteInventoryByStoreIdFilmId);
	client.__operation = {
		name: "deleteInventoryByStoreIdFilmId",
		arguments: [
			{ argName: "$storeId", typeName: "StoreRefInput!" },
			{ argName: "$filmId", typeName: "FilmRefInput!" }
		]
	};

	const gql: string = getMutation(client);
	const args = { storeId, filmId };
	const result: GQLMutationResult = await executeMutation(url, "deleteInventoryByStoreIdFilmId", gql, args, headers);

	if (result.error != "") {
		throw new Error(result.error);
	}

	return result.mutation.inventory.deleteInventoryByStoreIdFilmId;
}

export async function deleteLanguageByLanguageId(url: string, languageId: number, headers: Header[]): Promise<boolean> {
	const client: MutationClient = cloneDeep(EmptyMutation);

	client.language.deleteLanguageByLanguageId = cloneDeep(CompleteMutation.language.deleteLanguageByLanguageId);
	client.__operation = {
		name: "deleteLanguageByLanguageId",
		arguments: [
			{ argName: "$languageId", typeName: "Int!" }
		]
	};

	const gql: string = getMutation(client);
	const args = { languageId };
	const result: GQLMutationResult = await executeMutation(url, "deleteLanguageByLanguageId", gql, args, headers);

	if (result.error != "") {
		throw new Error(result.error);
	}

	return result.mutation.language.deleteLanguageByLanguageId;
}

export async function deletePaymentByCustomerId(url: string, customerId: CustomerRefInput, headers: Header[]): Promise<boolean> {
	const client: MutationClient = cloneDeep(EmptyMutation);

	client.payment.deletePaymentByCustomerId = cloneDeep(CompleteMutation.payment.deletePaymentByCustomerId);
	client.__operation = {
		name: "deletePaymentByCustomerId",
		arguments: [
			{ argName: "$customerId", typeName: "CustomerRefInput!" }
		]
	};

	const gql: string = getMutation(client);
	const args = { customerId };
	const result: GQLMutationResult = await executeMutation(url, "deletePaymentByCustomerId", gql, args, headers);

	if (result.error != "") {
		throw new Error(result.error);
	}

	return result.mutation.payment.deletePaymentByCustomerId;
}

export async function deletePaymentByPaymentId(url: string, paymentId: number, headers: Header[]): Promise<boolean> {
	const client: MutationClient = cloneDeep(EmptyMutation);

	client.payment.deletePaymentByPaymentId = cloneDeep(CompleteMutation.payment.deletePaymentByPaymentId);
	client.__operation = {
		name: "deletePaymentByPaymentId",
		arguments: [
			{ argName: "$paymentId", typeName: "Int!" }
		]
	};

	const gql: string = getMutation(client);
	const args = { paymentId };
	const result: GQLMutationResult = await executeMutation(url, "deletePaymentByPaymentId", gql, args, headers);

	if (result.error != "") {
		throw new Error(result.error);
	}

	return result.mutation.payment.deletePaymentByPaymentId;
}

export async function deletePaymentByRentalId(url: string, rentalId: RentalRefInput, headers: Header[]): Promise<boolean> {
	const client: MutationClient = cloneDeep(EmptyMutation);

	client.payment.deletePaymentByRentalId = cloneDeep(CompleteMutation.payment.deletePaymentByRentalId);
	client.__operation = {
		name: "deletePaymentByRentalId",
		arguments: [
			{ argName: "$rentalId", typeName: "RentalRefInput!" }
		]
	};

	const gql: string = getMutation(client);
	const args = { rentalId };
	const result: GQLMutationResult = await executeMutation(url, "deletePaymentByRentalId", gql, args, headers);

	if (result.error != "") {
		throw new Error(result.error);
	}

	return result.mutation.payment.deletePaymentByRentalId;
}

export async function deletePaymentByStaffId(url: string, staffId: StaffRefInput, headers: Header[]): Promise<boolean> {
	const client: MutationClient = cloneDeep(EmptyMutation);

	client.payment.deletePaymentByStaffId = cloneDeep(CompleteMutation.payment.deletePaymentByStaffId);
	client.__operation = {
		name: "deletePaymentByStaffId",
		arguments: [
			{ argName: "$staffId", typeName: "StaffRefInput!" }
		]
	};

	const gql: string = getMutation(client);
	const args = { staffId };
	const result: GQLMutationResult = await executeMutation(url, "deletePaymentByStaffId", gql, args, headers);

	if (result.error != "") {
		throw new Error(result.error);
	}

	return result.mutation.payment.deletePaymentByStaffId;
}

export async function deleteRentalByCustomerId(url: string, customerId: CustomerRefInput, headers: Header[]): Promise<boolean> {
	const client: MutationClient = cloneDeep(EmptyMutation);

	client.rental.deleteRentalByCustomerId = cloneDeep(CompleteMutation.rental.deleteRentalByCustomerId);
	client.__operation = {
		name: "deleteRentalByCustomerId",
		arguments: [
			{ argName: "$customerId", typeName: "CustomerRefInput!" }
		]
	};

	const gql: string = getMutation(client);
	const args = { customerId };
	const result: GQLMutationResult = await executeMutation(url, "deleteRentalByCustomerId", gql, args, headers);

	if (result.error != "") {
		throw new Error(result.error);
	}

	return result.mutation.rental.deleteRentalByCustomerId;
}

export async function deleteRentalByInventoryId(url: string, inventoryId: InventoryRefInput, headers: Header[]): Promise<boolean> {
	const client: MutationClient = cloneDeep(EmptyMutation);

	client.rental.deleteRentalByInventoryId = cloneDeep(CompleteMutation.rental.deleteRentalByInventoryId);
	client.__operation = {
		name: "deleteRentalByInventoryId",
		arguments: [
			{ argName: "$inventoryId", typeName: "InventoryRefInput!" }
		]
	};

	const gql: string = getMutation(client);
	const args = { inventoryId };
	const result: GQLMutationResult = await executeMutation(url, "deleteRentalByInventoryId", gql, args, headers);

	if (result.error != "") {
		throw new Error(result.error);
	}

	return result.mutation.rental.deleteRentalByInventoryId;
}

export async function deleteRentalByRentalId(url: string, rentalId: number, headers: Header[]): Promise<boolean> {
	const client: MutationClient = cloneDeep(EmptyMutation);

	client.rental.deleteRentalByRentalId = cloneDeep(CompleteMutation.rental.deleteRentalByRentalId);
	client.__operation = {
		name: "deleteRentalByRentalId",
		arguments: [
			{ argName: "$rentalId", typeName: "Int!" }
		]
	};

	const gql: string = getMutation(client);
	const args = { rentalId };
	const result: GQLMutationResult = await executeMutation(url, "deleteRentalByRentalId", gql, args, headers);

	if (result.error != "") {
		throw new Error(result.error);
	}

	return result.mutation.rental.deleteRentalByRentalId;
}

export async function deleteRentalByStaffId(url: string, staffId: StaffRefInput, headers: Header[]): Promise<boolean> {
	const client: MutationClient = cloneDeep(EmptyMutation);

	client.rental.deleteRentalByStaffId = cloneDeep(CompleteMutation.rental.deleteRentalByStaffId);
	client.__operation = {
		name: "deleteRentalByStaffId",
		arguments: [
			{ argName: "$staffId", typeName: "StaffRefInput!" }
		]
	};

	const gql: string = getMutation(client);
	const args = { staffId };
	const result: GQLMutationResult = await executeMutation(url, "deleteRentalByStaffId", gql, args, headers);

	if (result.error != "") {
		throw new Error(result.error);
	}

	return result.mutation.rental.deleteRentalByStaffId;
}

export async function deleteStaffByAddressId(url: string, addressId: AddressRefInput, headers: Header[]): Promise<boolean> {
	const client: MutationClient = cloneDeep(EmptyMutation);

	client.staff.deleteStaffByAddressId = cloneDeep(CompleteMutation.staff.deleteStaffByAddressId);
	client.__operation = {
		name: "deleteStaffByAddressId",
		arguments: [
			{ argName: "$addressId", typeName: "AddressRefInput!" }
		]
	};

	const gql: string = getMutation(client);
	const args = { addressId };
	const result: GQLMutationResult = await executeMutation(url, "deleteStaffByAddressId", gql, args, headers);

	if (result.error != "") {
		throw new Error(result.error);
	}

	return result.mutation.staff.deleteStaffByAddressId;
}

export async function deleteStaffByStaffId(url: string, staffId: number, headers: Header[]): Promise<boolean> {
	const client: MutationClient = cloneDeep(EmptyMutation);

	client.staff.deleteStaffByStaffId = cloneDeep(CompleteMutation.staff.deleteStaffByStaffId);
	client.__operation = {
		name: "deleteStaffByStaffId",
		arguments: [
			{ argName: "$staffId", typeName: "Int!" }
		]
	};

	const gql: string = getMutation(client);
	const args = { staffId };
	const result: GQLMutationResult = await executeMutation(url, "deleteStaffByStaffId", gql, args, headers);

	if (result.error != "") {
		throw new Error(result.error);
	}

	return result.mutation.staff.deleteStaffByStaffId;
}

export async function deleteStaffByStoreId(url: string, storeId: StoreRefInput, headers: Header[]): Promise<boolean> {
	const client: MutationClient = cloneDeep(EmptyMutation);

	client.staff.deleteStaffByStoreId = cloneDeep(CompleteMutation.staff.deleteStaffByStoreId);
	client.__operation = {
		name: "deleteStaffByStoreId",
		arguments: [
			{ argName: "$storeId", typeName: "StoreRefInput!" }
		]
	};

	const gql: string = getMutation(client);
	const args = { storeId };
	const result: GQLMutationResult = await executeMutation(url, "deleteStaffByStoreId", gql, args, headers);

	if (result.error != "") {
		throw new Error(result.error);
	}

	return result.mutation.staff.deleteStaffByStoreId;
}

export async function deleteStoreByAddressId(url: string, addressId: AddressRefInput, headers: Header[]): Promise<boolean> {
	const client: MutationClient = cloneDeep(EmptyMutation);

	client.store.deleteStoreByAddressId = cloneDeep(CompleteMutation.store.deleteStoreByAddressId);
	client.__operation = {
		name: "deleteStoreByAddressId",
		arguments: [
			{ argName: "$addressId", typeName: "AddressRefInput!" }
		]
	};

	const gql: string = getMutation(client);
	const args = { addressId };
	const result: GQLMutationResult = await executeMutation(url, "deleteStoreByAddressId", gql, args, headers);

	if (result.error != "") {
		throw new Error(result.error);
	}

	return result.mutation.store.deleteStoreByAddressId;
}

export async function deleteStoreByManagerStaffId(url: string, managerStaffId: StaffRefInput, headers: Header[]): Promise<boolean> {
	const client: MutationClient = cloneDeep(EmptyMutation);

	client.store.deleteStoreByManagerStaffId = cloneDeep(CompleteMutation.store.deleteStoreByManagerStaffId);
	client.__operation = {
		name: "deleteStoreByManagerStaffId",
		arguments: [
			{ argName: "$managerStaffId", typeName: "StaffRefInput!" }
		]
	};

	const gql: string = getMutation(client);
	const args = { managerStaffId };
	const result: GQLMutationResult = await executeMutation(url, "deleteStoreByManagerStaffId", gql, args, headers);

	if (result.error != "") {
		throw new Error(result.error);
	}

	return result.mutation.store.deleteStoreByManagerStaffId;
}

export async function deleteStoreByStoreId(url: string, storeId: number, headers: Header[]): Promise<boolean> {
	const client: MutationClient = cloneDeep(EmptyMutation);

	client.store.deleteStoreByStoreId = cloneDeep(CompleteMutation.store.deleteStoreByStoreId);
	client.__operation = {
		name: "deleteStoreByStoreId",
		arguments: [
			{ argName: "$storeId", typeName: "Int!" }
		]
	};

	const gql: string = getMutation(client);
	const args = { storeId };
	const result: GQLMutationResult = await executeMutation(url, "deleteStoreByStoreId", gql, args, headers);

	if (result.error != "") {
		throw new Error(result.error);
	}

	return result.mutation.store.deleteStoreByStoreId;
}

export function encodeActorInput(args: ActorInput): ActorInput {
	const actor: any = cloneDeep(args);

	actor.lastUpdate = GraphQLDateTime.serialize(actor.lastUpdate);
	actor.filmActor = actor.filmActor.map(filmActor => {
		filmActor.lastUpdate = GraphQLDateTime.serialize(filmActor.lastUpdate);
		return filmActor;
	})

	return actor;
}

export function encodeAddressInput(args: AddressInput): AddressInput {
	const address: any = cloneDeep(args);

	address.lastUpdate = GraphQLDateTime.serialize(address.lastUpdate);
	address.customer = address.customer.map(customer => {
		customer.lastUpdate = GraphQLDateTime.serialize(customer.lastUpdate);
		customer.payment = customer.payment.map(payment => {
			payment.lastUpdate = GraphQLDateTime.serialize(payment.lastUpdate);
			return payment;
		})
		customer.rental = customer.rental.map(rental => {
			rental.lastUpdate = GraphQLDateTime.serialize(rental.lastUpdate);
			rental.payment = rental.payment?.map(payment => {
				payment.lastUpdate = GraphQLDateTime.serialize(payment.lastUpdate);
				return payment;
			})
			return rental;
		})
		return customer;
	})
	address.staff = address.staff.map(staff => {
		staff.picture = GraphQLBlob.serialize(staff.picture);
		staff.lastUpdate = GraphQLDateTime.serialize(staff.lastUpdate);
		staff.payment = staff.payment.map(payment => {
			payment.lastUpdate = GraphQLDateTime.serialize(payment.lastUpdate);
			return payment;
		})
		staff.rental = staff.rental.map(rental => {
			rental.lastUpdate = GraphQLDateTime.serialize(rental.lastUpdate);
			rental.payment = rental.payment?.map(payment => {
				payment.lastUpdate = GraphQLDateTime.serialize(payment.lastUpdate);
				return payment;
			})
			return rental;
		})
		return staff;
	})
	address.store = address.store.map(store => {
		store.lastUpdate = GraphQLDateTime.serialize(store.lastUpdate);
		store.customer = store.customer.map(customer => {
			customer.lastUpdate = GraphQLDateTime.serialize(customer.lastUpdate);
			customer.payment = customer.payment.map(payment => {
				payment.lastUpdate = GraphQLDateTime.serialize(payment.lastUpdate);
				return payment;
			})
			customer.rental = customer.rental.map(rental => {
				rental.lastUpdate = GraphQLDateTime.serialize(rental.lastUpdate);
				rental.payment = rental.payment?.map(payment => {
					payment.lastUpdate = GraphQLDateTime.serialize(payment.lastUpdate);
					return payment;
				})
				return rental;
			})
			return customer;
		})
		store.inventory = store.inventory.map(inventory => {
			inventory.lastUpdate = GraphQLDateTime.serialize(inventory.lastUpdate);
			inventory.rental = inventory.rental.map(rental => {
				rental.lastUpdate = GraphQLDateTime.serialize(rental.lastUpdate);
				rental.payment = rental.payment?.map(payment => {
					payment.lastUpdate = GraphQLDateTime.serialize(payment.lastUpdate);
					return payment;
				})
				return rental;
			})
			return inventory;
		})
		store.staff = store.staff.map(staff => {
			staff.picture = GraphQLBlob.serialize(staff.picture);
			staff.lastUpdate = GraphQLDateTime.serialize(staff.lastUpdate);
			staff.payment = staff.payment.map(payment => {
				payment.lastUpdate = GraphQLDateTime.serialize(payment.lastUpdate);
				return payment;
			})
			staff.rental = staff.rental.map(rental => {
				rental.lastUpdate = GraphQLDateTime.serialize(rental.lastUpdate);
				rental.payment = rental.payment?.map(payment => {
					payment.lastUpdate = GraphQLDateTime.serialize(payment.lastUpdate);
					return payment;
				})
				return rental;
			})
			return staff;
		})
		return store;
	})

	return address;
}

export function encodeCategoryInput(args: CategoryInput): CategoryInput {
	const category: any = cloneDeep(args);

	category.lastUpdate = GraphQLDateTime.serialize(category.lastUpdate);
	category.filmCategory = category.filmCategory.map(filmCategory => {
		filmCategory.lastUpdate = GraphQLDateTime.serialize(filmCategory.lastUpdate);
		return filmCategory;
	})

	return category;
}

export function encodeCityInput(args: CityInput): CityInput {
	const city: any = cloneDeep(args);

	city.lastUpdate = GraphQLDateTime.serialize(city.lastUpdate);
	city.address = city.address.map(address => {
		address.lastUpdate = GraphQLDateTime.serialize(address.lastUpdate);
		address.customer = address.customer.map(customer => {
			customer.lastUpdate = GraphQLDateTime.serialize(customer.lastUpdate);
			customer.payment = customer.payment.map(payment => {
				payment.lastUpdate = GraphQLDateTime.serialize(payment.lastUpdate);
				return payment;
			})
			customer.rental = customer.rental.map(rental => {
				rental.lastUpdate = GraphQLDateTime.serialize(rental.lastUpdate);
				rental.payment = rental.payment?.map(payment => {
					payment.lastUpdate = GraphQLDateTime.serialize(payment.lastUpdate);
					return payment;
				})
				return rental;
			})
			return customer;
		})
		address.staff = address.staff.map(staff => {
			staff.picture = GraphQLBlob.serialize(staff.picture);
			staff.lastUpdate = GraphQLDateTime.serialize(staff.lastUpdate);
			staff.payment = staff.payment.map(payment => {
				payment.lastUpdate = GraphQLDateTime.serialize(payment.lastUpdate);
				return payment;
			})
			staff.rental = staff.rental.map(rental => {
				rental.lastUpdate = GraphQLDateTime.serialize(rental.lastUpdate);
				rental.payment = rental.payment?.map(payment => {
					payment.lastUpdate = GraphQLDateTime.serialize(payment.lastUpdate);
					return payment;
				})
				return rental;
			})
			return staff;
		})
		address.store = address.store.map(store => {
			store.lastUpdate = GraphQLDateTime.serialize(store.lastUpdate);
			store.customer = store.customer.map(customer => {
				customer.lastUpdate = GraphQLDateTime.serialize(customer.lastUpdate);
				customer.payment = customer.payment.map(payment => {
					payment.lastUpdate = GraphQLDateTime.serialize(payment.lastUpdate);
					return payment;
				})
				customer.rental = customer.rental.map(rental => {
					rental.lastUpdate = GraphQLDateTime.serialize(rental.lastUpdate);
					rental.payment = rental.payment?.map(payment => {
						payment.lastUpdate = GraphQLDateTime.serialize(payment.lastUpdate);
						return payment;
					})
					return rental;
				})
				return customer;
			})
			store.inventory = store.inventory.map(inventory => {
				inventory.lastUpdate = GraphQLDateTime.serialize(inventory.lastUpdate);
				inventory.rental = inventory.rental.map(rental => {
					rental.lastUpdate = GraphQLDateTime.serialize(rental.lastUpdate);
					rental.payment = rental.payment?.map(payment => {
						payment.lastUpdate = GraphQLDateTime.serialize(payment.lastUpdate);
						return payment;
					})
					return rental;
				})
				return inventory;
			})
			store.staff = store.staff.map(staff => {
				staff.picture = GraphQLBlob.serialize(staff.picture);
				staff.lastUpdate = GraphQLDateTime.serialize(staff.lastUpdate);
				staff.payment = staff.payment.map(payment => {
					payment.lastUpdate = GraphQLDateTime.serialize(payment.lastUpdate);
					return payment;
				})
				staff.rental = staff.rental.map(rental => {
					rental.lastUpdate = GraphQLDateTime.serialize(rental.lastUpdate);
					rental.payment = rental.payment?.map(payment => {
						payment.lastUpdate = GraphQLDateTime.serialize(payment.lastUpdate);
						return payment;
					})
					return rental;
				})
				return staff;
			})
			return store;
		})
		return address;
	})

	return city;
}

export function encodeCountryInput(args: CountryInput): CountryInput {
	const country: any = cloneDeep(args);

	country.city = country.city.map(city => {
		city.lastUpdate = GraphQLDateTime.serialize(city.lastUpdate);
		city.address = city.address.map(address => {
			address.lastUpdate = GraphQLDateTime.serialize(address.lastUpdate);
			address.customer = address.customer.map(customer => {
				customer.lastUpdate = GraphQLDateTime.serialize(customer.lastUpdate);
				customer.payment = customer.payment.map(payment => {
					payment.lastUpdate = GraphQLDateTime.serialize(payment.lastUpdate);
					return payment;
				})
				customer.rental = customer.rental.map(rental => {
					rental.lastUpdate = GraphQLDateTime.serialize(rental.lastUpdate);
					rental.payment = rental.payment?.map(payment => {
						payment.lastUpdate = GraphQLDateTime.serialize(payment.lastUpdate);
						return payment;
					})
					return rental;
				})
				return customer;
			})
			address.staff = address.staff.map(staff => {
				staff.picture = GraphQLBlob.serialize(staff.picture);
				staff.lastUpdate = GraphQLDateTime.serialize(staff.lastUpdate);
				staff.payment = staff.payment.map(payment => {
					payment.lastUpdate = GraphQLDateTime.serialize(payment.lastUpdate);
					return payment;
				})
				staff.rental = staff.rental.map(rental => {
					rental.lastUpdate = GraphQLDateTime.serialize(rental.lastUpdate);
					rental.payment = rental.payment?.map(payment => {
						payment.lastUpdate = GraphQLDateTime.serialize(payment.lastUpdate);
						return payment;
					})
					return rental;
				})
				return staff;
			})
			address.store = address.store.map(store => {
				store.lastUpdate = GraphQLDateTime.serialize(store.lastUpdate);
				store.customer = store.customer.map(customer => {
					customer.lastUpdate = GraphQLDateTime.serialize(customer.lastUpdate);
					customer.payment = customer.payment.map(payment => {
						payment.lastUpdate = GraphQLDateTime.serialize(payment.lastUpdate);
						return payment;
					})
					customer.rental = customer.rental.map(rental => {
						rental.lastUpdate = GraphQLDateTime.serialize(rental.lastUpdate);
						rental.payment = rental.payment?.map(payment => {
							payment.lastUpdate = GraphQLDateTime.serialize(payment.lastUpdate);
							return payment;
						})
						return rental;
					})
					return customer;
				})
				store.inventory = store.inventory.map(inventory => {
					inventory.lastUpdate = GraphQLDateTime.serialize(inventory.lastUpdate);
					inventory.rental = inventory.rental.map(rental => {
						rental.lastUpdate = GraphQLDateTime.serialize(rental.lastUpdate);
						rental.payment = rental.payment?.map(payment => {
							payment.lastUpdate = GraphQLDateTime.serialize(payment.lastUpdate);
							return payment;
						})
						return rental;
					})
					return inventory;
				})
				store.staff = store.staff.map(staff => {
					staff.picture = GraphQLBlob.serialize(staff.picture);
					staff.lastUpdate = GraphQLDateTime.serialize(staff.lastUpdate);
					staff.payment = staff.payment.map(payment => {
						payment.lastUpdate = GraphQLDateTime.serialize(payment.lastUpdate);
						return payment;
					})
					staff.rental = staff.rental.map(rental => {
						rental.lastUpdate = GraphQLDateTime.serialize(rental.lastUpdate);
						rental.payment = rental.payment?.map(payment => {
							payment.lastUpdate = GraphQLDateTime.serialize(payment.lastUpdate);
							return payment;
						})
						return rental;
					})
					return staff;
				})
				return store;
			})
			return address;
		})
		return city;
	})

	return country;
}

export function encodeCustomerInput(args: CustomerInput): CustomerInput {
	const customer: any = cloneDeep(args);

	customer.lastUpdate = GraphQLDateTime.serialize(customer.lastUpdate);
	customer.payment = customer.payment.map(payment => {
		payment.lastUpdate = GraphQLDateTime.serialize(payment.lastUpdate);
		return payment;
	})
	customer.rental = customer.rental.map(rental => {
		rental.lastUpdate = GraphQLDateTime.serialize(rental.lastUpdate);
		rental.payment = rental.payment?.map(payment => {
			payment.lastUpdate = GraphQLDateTime.serialize(payment.lastUpdate);
			return payment;
		})
		return rental;
	})

	return customer;
}

export function encodeFilmActorInput(args: FilmActorInput): FilmActorInput {
	const filmActor: any = cloneDeep(args);

	filmActor.lastUpdate = GraphQLDateTime.serialize(filmActor.lastUpdate);

	return filmActor;
}

export function encodeFilmCategoryInput(args: FilmCategoryInput): FilmCategoryInput {
	const filmCategory: any = cloneDeep(args);

	filmCategory.lastUpdate = GraphQLDateTime.serialize(filmCategory.lastUpdate);

	return filmCategory;
}

export function encodeFilmInput(args: FilmInput): FilmInput {
	const film: any = cloneDeep(args);

	film.description = GraphQLBlob.serialize(film.description);
	film.lastUpdate = GraphQLDateTime.serialize(film.lastUpdate);
	film.filmActor = film.filmActor.map(filmActor => {
		filmActor.lastUpdate = GraphQLDateTime.serialize(filmActor.lastUpdate);
		return filmActor;
	})
	film.filmCategory = film.filmCategory.map(filmCategory => {
		filmCategory.lastUpdate = GraphQLDateTime.serialize(filmCategory.lastUpdate);
		return filmCategory;
	})
	film.inventory = film.inventory.map(inventory => {
		inventory.lastUpdate = GraphQLDateTime.serialize(inventory.lastUpdate);
		inventory.rental = inventory.rental.map(rental => {
			rental.lastUpdate = GraphQLDateTime.serialize(rental.lastUpdate);
			rental.payment = rental.payment?.map(payment => {
				payment.lastUpdate = GraphQLDateTime.serialize(payment.lastUpdate);
				return payment;
			})
			return rental;
		})
		return inventory;
	})

	return film;
}

export function encodeFilmTextInput(args: FilmTextInput): FilmTextInput {
	const filmText: any = cloneDeep(args);

	filmText.description = GraphQLBlob.serialize(filmText.description);

	return filmText;
}

export function encodeInventoryInput(args: InventoryInput): InventoryInput {
	const inventory: any = cloneDeep(args);

	inventory.lastUpdate = GraphQLDateTime.serialize(inventory.lastUpdate);
	inventory.rental = inventory.rental.map(rental => {
		rental.lastUpdate = GraphQLDateTime.serialize(rental.lastUpdate);
		rental.payment = rental.payment?.map(payment => {
			payment.lastUpdate = GraphQLDateTime.serialize(payment.lastUpdate);
			return payment;
		})
		return rental;
	})

	return inventory;
}

export function encodeLanguageInput(args: LanguageInput): LanguageInput {
	const language: any = cloneDeep(args);

	language.lastUpdate = GraphQLDateTime.serialize(language.lastUpdate);
	language.film = language.film.map(film => {
		film.description = GraphQLBlob.serialize(film.description);
		film.lastUpdate = GraphQLDateTime.serialize(film.lastUpdate);
		film.filmActor = film.filmActor.map(filmActor => {
			filmActor.lastUpdate = GraphQLDateTime.serialize(filmActor.lastUpdate);
			return filmActor;
		})
		film.filmCategory = film.filmCategory.map(filmCategory => {
			filmCategory.lastUpdate = GraphQLDateTime.serialize(filmCategory.lastUpdate);
			return filmCategory;
		})
		film.inventory = film.inventory.map(inventory => {
			inventory.lastUpdate = GraphQLDateTime.serialize(inventory.lastUpdate);
			inventory.rental = inventory.rental.map(rental => {
				rental.lastUpdate = GraphQLDateTime.serialize(rental.lastUpdate);
				rental.payment = rental.payment?.map(payment => {
					payment.lastUpdate = GraphQLDateTime.serialize(payment.lastUpdate);
					return payment;
				})
				return rental;
			})
			return inventory;
		})
		return film;
	})

	return language;
}

export function encodePaymentInput(args: PaymentInput): PaymentInput {
	const payment: any = cloneDeep(args);

	payment.lastUpdate = GraphQLDateTime.serialize(payment.lastUpdate);

	return payment;
}

export function encodeRentalInput(args: RentalInput): RentalInput {
	const rental: any = cloneDeep(args);

	rental.lastUpdate = GraphQLDateTime.serialize(rental.lastUpdate);
	rental.payment = rental.payment?.map(payment => {
		payment.lastUpdate = GraphQLDateTime.serialize(payment.lastUpdate);
		return payment;
	})

	return rental;
}

export function encodeStaffInput(args: StaffInput): StaffInput {
	const staff: any = cloneDeep(args);

	staff.picture = GraphQLBlob.serialize(staff.picture);
	staff.lastUpdate = GraphQLDateTime.serialize(staff.lastUpdate);
	staff.payment = staff.payment.map(payment => {
		payment.lastUpdate = GraphQLDateTime.serialize(payment.lastUpdate);
		return payment;
	})
	staff.rental = staff.rental.map(rental => {
		rental.lastUpdate = GraphQLDateTime.serialize(rental.lastUpdate);
		rental.payment = rental.payment?.map(payment => {
			payment.lastUpdate = GraphQLDateTime.serialize(payment.lastUpdate);
			return payment;
		})
		return rental;
	})

	return staff;
}

export function encodeStoreInput(args: StoreInput): StoreInput {
	const store: any = cloneDeep(args);

	store.lastUpdate = GraphQLDateTime.serialize(store.lastUpdate);
	store.customer = store.customer.map(customer => {
		customer.lastUpdate = GraphQLDateTime.serialize(customer.lastUpdate);
		customer.payment = customer.payment.map(payment => {
			payment.lastUpdate = GraphQLDateTime.serialize(payment.lastUpdate);
			return payment;
		})
		customer.rental = customer.rental.map(rental => {
			rental.lastUpdate = GraphQLDateTime.serialize(rental.lastUpdate);
			rental.payment = rental.payment?.map(payment => {
				payment.lastUpdate = GraphQLDateTime.serialize(payment.lastUpdate);
				return payment;
			})
			return rental;
		})
		return customer;
	})
	store.inventory = store.inventory.map(inventory => {
		inventory.lastUpdate = GraphQLDateTime.serialize(inventory.lastUpdate);
		inventory.rental = inventory.rental.map(rental => {
			rental.lastUpdate = GraphQLDateTime.serialize(rental.lastUpdate);
			rental.payment = rental.payment?.map(payment => {
				payment.lastUpdate = GraphQLDateTime.serialize(payment.lastUpdate);
				return payment;
			})
			return rental;
		})
		return inventory;
	})
	store.staff = store.staff.map(staff => {
		staff.picture = GraphQLBlob.serialize(staff.picture);
		staff.lastUpdate = GraphQLDateTime.serialize(staff.lastUpdate);
		staff.payment = staff.payment.map(payment => {
			payment.lastUpdate = GraphQLDateTime.serialize(payment.lastUpdate);
			return payment;
		})
		staff.rental = staff.rental.map(rental => {
			rental.lastUpdate = GraphQLDateTime.serialize(rental.lastUpdate);
			rental.payment = rental.payment?.map(payment => {
				payment.lastUpdate = GraphQLDateTime.serialize(payment.lastUpdate);
				return payment;
			})
			return rental;
		})
		return staff;
	})

	return store;
}

export async function entitySubscription(url: string, headers: Header[], sink: GQLSubscriptionSink): Promise<GQLSubscriptionResult> {
	const client: SubscriptionClient = cloneDeep(EmptySubscription);

	client.entitySubscription = cloneDeep(CompleteSubscription.entitySubscription);
	client.__operation = {
		name: "entitySubscription",
		arguments: []
	};

	const gql: string = getSubscription(client);
	const args = {};
	const result: GQLSubscriptionResult = await executeSubscription(url, gql, args, headers, sink);

	if (result.error != "") {
		throw new Error(result.error);
	}

	return result;
}

export async function readActorByActorId(url: string, actorId: number, headers: Header[]): Promise<Actor | undefined> {
	const client: QueryClient = cloneDeep(EmptyQuery);

	client.actor.readActorByActorId = cloneDeep(CompleteQuery.actor.readActorByActorId);
	client.__operation = {
		name: "readActorByActorId",
		arguments: [
			{ argName: "$actorId", typeName: "Int!" }
		]
	};

	const gql: string = getQuery(client);
	const args = { actorId };
	const result: GQLQueryResult = await executeQuery(url, "readActorByActorId", gql, args, headers);

	if (result.error != "") {
		throw new Error(result.error);
	}

	if (!result.query.actor.readActorByActorId) {
		return undefined;
	}

	return decodeActor(result.query.actor.readActorByActorId);
}

export async function readActorByLastNamePageAfter(url: string, lastName: string, limit: number, headers: Header[]): Promise<Actor[]> {
	const client: QueryClient = cloneDeep(EmptyQuery);

	client.actor.readActorByLastNamePageAfter = cloneDeep(CompleteQuery.actor.readActorByLastNamePageAfter);
	client.__operation = {
		name: "readActorByLastNamePageAfter",
		arguments: [
			{ argName: "$lastName", typeName: "String!" },
			{ argName: "$limit", typeName: "Int!" }
		]
	};

	const gql: string = getQuery(client);
	const args = { lastName, limit };
	const result: GQLQueryResult = await executeQuery(url, "readActorByLastNamePageAfter", gql, args, headers);

	if (result.error != "") {
		throw new Error(result.error);
	}

	return result.query.actor.readActorByLastNamePageAfter.map(value => decodeActor(value));
}

export async function readActorByLastNamePageFrom(url: string, lastName: string, limit: number, headers: Header[]): Promise<Actor[]> {
	const client: QueryClient = cloneDeep(EmptyQuery);

	client.actor.readActorByLastNamePageFrom = cloneDeep(CompleteQuery.actor.readActorByLastNamePageFrom);
	client.__operation = {
		name: "readActorByLastNamePageFrom",
		arguments: [
			{ argName: "$lastName", typeName: "String!" },
			{ argName: "$limit", typeName: "Int!" }
		]
	};

	const gql: string = getQuery(client);
	const args = { lastName, limit };
	const result: GQLQueryResult = await executeQuery(url, "readActorByLastNamePageFrom", gql, args, headers);

	if (result.error != "") {
		throw new Error(result.error);
	}

	return result.query.actor.readActorByLastNamePageFrom.map(value => decodeActor(value));
}

export async function readActorByPage(url: string, start: number, limit: number, order: SortOrder[], headers: Header[]): Promise<Actor[]> {
	const client: QueryClient = cloneDeep(EmptyQuery);

	client.actor.readActorByPage = cloneDeep(CompleteQuery.actor.readActorByPage);
	client.__operation = {
		name: "readActorByPage",
		arguments: [
			{ argName: "$start", typeName: "Int!" },
			{ argName: "$limit", typeName: "Int!" },
			{ argName: "$order", typeName: "[SortOrder!]!" }
		]
	};

	const gql: string = getQuery(client);
	const args = { start, limit, order };
	const result: GQLQueryResult = await executeQuery(url, "readActorByPage", gql, args, headers);

	if (result.error != "") {
		throw new Error(result.error);
	}

	return result.query.actor.readActorByPage.map(value => decodeActor(value));
}

export async function readActorCount(url: string, headers: Header[]): Promise<number> {
	const client: QueryClient = cloneDeep(EmptyQuery);

	client.actor.readActorCount = cloneDeep(CompleteQuery.actor.readActorCount);
	client.__operation = {
		name: "readActorCount",
		arguments: []
	};

	const gql: string = getQuery(client);
	const args = {};
	const result: GQLQueryResult = await executeQuery(url, "readActorCount", gql, args, headers);

	if (result.error != "") {
		throw new Error(result.error);
	}

	return result.query.actor.readActorCount;
}

export async function readAddressByAddressId(url: string, addressId: number, headers: Header[]): Promise<Address | undefined> {
	const client: QueryClient = cloneDeep(EmptyQuery);

	client.address.readAddressByAddressId = cloneDeep(CompleteQuery.address.readAddressByAddressId);
	client.__operation = {
		name: "readAddressByAddressId",
		arguments: [
			{ argName: "$addressId", typeName: "Int!" }
		]
	};

	const gql: string = getQuery(client);
	const args = { addressId };
	const result: GQLQueryResult = await executeQuery(url, "readAddressByAddressId", gql, args, headers);

	if (result.error != "") {
		throw new Error(result.error);
	}

	if (!result.query.address.readAddressByAddressId) {
		return undefined;
	}

	return decodeAddress(result.query.address.readAddressByAddressId);
}

export async function readAddressByCityIdPageAfter(url: string, cityId: CityRefInput, limit: number, headers: Header[]): Promise<Address[]> {
	const client: QueryClient = cloneDeep(EmptyQuery);

	client.address.readAddressByCityIdPageAfter = cloneDeep(CompleteQuery.address.readAddressByCityIdPageAfter);
	client.__operation = {
		name: "readAddressByCityIdPageAfter",
		arguments: [
			{ argName: "$cityId", typeName: "CityRefInput!" },
			{ argName: "$limit", typeName: "Int!" }
		]
	};

	const gql: string = getQuery(client);
	const args = { cityId, limit };
	const result: GQLQueryResult = await executeQuery(url, "readAddressByCityIdPageAfter", gql, args, headers);

	if (result.error != "") {
		throw new Error(result.error);
	}

	return result.query.address.readAddressByCityIdPageAfter.map(value => decodeAddress(value));
}

export async function readAddressByCityIdPageFrom(url: string, cityId: CityRefInput, limit: number, headers: Header[]): Promise<Address[]> {
	const client: QueryClient = cloneDeep(EmptyQuery);

	client.address.readAddressByCityIdPageFrom = cloneDeep(CompleteQuery.address.readAddressByCityIdPageFrom);
	client.__operation = {
		name: "readAddressByCityIdPageFrom",
		arguments: [
			{ argName: "$cityId", typeName: "CityRefInput!" },
			{ argName: "$limit", typeName: "Int!" }
		]
	};

	const gql: string = getQuery(client);
	const args = { cityId, limit };
	const result: GQLQueryResult = await executeQuery(url, "readAddressByCityIdPageFrom", gql, args, headers);

	if (result.error != "") {
		throw new Error(result.error);
	}

	return result.query.address.readAddressByCityIdPageFrom.map(value => decodeAddress(value));
}

export async function readAddressByPage(url: string, start: number, limit: number, order: SortOrder[], headers: Header[]): Promise<Address[]> {
	const client: QueryClient = cloneDeep(EmptyQuery);

	client.address.readAddressByPage = cloneDeep(CompleteQuery.address.readAddressByPage);
	client.__operation = {
		name: "readAddressByPage",
		arguments: [
			{ argName: "$start", typeName: "Int!" },
			{ argName: "$limit", typeName: "Int!" },
			{ argName: "$order", typeName: "[SortOrder!]!" }
		]
	};

	const gql: string = getQuery(client);
	const args = { start, limit, order };
	const result: GQLQueryResult = await executeQuery(url, "readAddressByPage", gql, args, headers);

	if (result.error != "") {
		throw new Error(result.error);
	}

	return result.query.address.readAddressByPage.map(value => decodeAddress(value));
}

export async function readAddressCount(url: string, headers: Header[]): Promise<number> {
	const client: QueryClient = cloneDeep(EmptyQuery);

	client.address.readAddressCount = cloneDeep(CompleteQuery.address.readAddressCount);
	client.__operation = {
		name: "readAddressCount",
		arguments: []
	};

	const gql: string = getQuery(client);
	const args = {};
	const result: GQLQueryResult = await executeQuery(url, "readAddressCount", gql, args, headers);

	if (result.error != "") {
		throw new Error(result.error);
	}

	return result.query.address.readAddressCount;
}

export async function readCategoryByCategoryId(url: string, categoryId: number, headers: Header[]): Promise<Category | undefined> {
	const client: QueryClient = cloneDeep(EmptyQuery);

	client.category.readCategoryByCategoryId = cloneDeep(CompleteQuery.category.readCategoryByCategoryId);
	client.__operation = {
		name: "readCategoryByCategoryId",
		arguments: [
			{ argName: "$categoryId", typeName: "Int!" }
		]
	};

	const gql: string = getQuery(client);
	const args = { categoryId };
	const result: GQLQueryResult = await executeQuery(url, "readCategoryByCategoryId", gql, args, headers);

	if (result.error != "") {
		throw new Error(result.error);
	}

	if (!result.query.category.readCategoryByCategoryId) {
		return undefined;
	}

	return decodeCategory(result.query.category.readCategoryByCategoryId);
}

export async function readCategoryByPage(url: string, start: number, limit: number, order: SortOrder[], headers: Header[]): Promise<Category[]> {
	const client: QueryClient = cloneDeep(EmptyQuery);

	client.category.readCategoryByPage = cloneDeep(CompleteQuery.category.readCategoryByPage);
	client.__operation = {
		name: "readCategoryByPage",
		arguments: [
			{ argName: "$start", typeName: "Int!" },
			{ argName: "$limit", typeName: "Int!" },
			{ argName: "$order", typeName: "[SortOrder!]!" }
		]
	};

	const gql: string = getQuery(client);
	const args = { start, limit, order };
	const result: GQLQueryResult = await executeQuery(url, "readCategoryByPage", gql, args, headers);

	if (result.error != "") {
		throw new Error(result.error);
	}

	return result.query.category.readCategoryByPage.map(value => decodeCategory(value));
}

export async function readCategoryCount(url: string, headers: Header[]): Promise<number> {
	const client: QueryClient = cloneDeep(EmptyQuery);

	client.category.readCategoryCount = cloneDeep(CompleteQuery.category.readCategoryCount);
	client.__operation = {
		name: "readCategoryCount",
		arguments: []
	};

	const gql: string = getQuery(client);
	const args = {};
	const result: GQLQueryResult = await executeQuery(url, "readCategoryCount", gql, args, headers);

	if (result.error != "") {
		throw new Error(result.error);
	}

	return result.query.category.readCategoryCount;
}

export async function readCityByCityId(url: string, cityId: number, headers: Header[]): Promise<City | undefined> {
	const client: QueryClient = cloneDeep(EmptyQuery);

	client.city.readCityByCityId = cloneDeep(CompleteQuery.city.readCityByCityId);
	client.__operation = {
		name: "readCityByCityId",
		arguments: [
			{ argName: "$cityId", typeName: "Int!" }
		]
	};

	const gql: string = getQuery(client);
	const args = { cityId };
	const result: GQLQueryResult = await executeQuery(url, "readCityByCityId", gql, args, headers);

	if (result.error != "") {
		throw new Error(result.error);
	}

	if (!result.query.city.readCityByCityId) {
		return undefined;
	}

	return decodeCity(result.query.city.readCityByCityId);
}

export async function readCityByCountryIdPageAfter(url: string, countryId: CountryRefInput, limit: number, headers: Header[]): Promise<City[]> {
	const client: QueryClient = cloneDeep(EmptyQuery);

	client.city.readCityByCountryIdPageAfter = cloneDeep(CompleteQuery.city.readCityByCountryIdPageAfter);
	client.__operation = {
		name: "readCityByCountryIdPageAfter",
		arguments: [
			{ argName: "$countryId", typeName: "CountryRefInput!" },
			{ argName: "$limit", typeName: "Int!" }
		]
	};

	const gql: string = getQuery(client);
	const args = { countryId, limit };
	const result: GQLQueryResult = await executeQuery(url, "readCityByCountryIdPageAfter", gql, args, headers);

	if (result.error != "") {
		throw new Error(result.error);
	}

	return result.query.city.readCityByCountryIdPageAfter.map(value => decodeCity(value));
}

export async function readCityByCountryIdPageFrom(url: string, countryId: CountryRefInput, limit: number, headers: Header[]): Promise<City[]> {
	const client: QueryClient = cloneDeep(EmptyQuery);

	client.city.readCityByCountryIdPageFrom = cloneDeep(CompleteQuery.city.readCityByCountryIdPageFrom);
	client.__operation = {
		name: "readCityByCountryIdPageFrom",
		arguments: [
			{ argName: "$countryId", typeName: "CountryRefInput!" },
			{ argName: "$limit", typeName: "Int!" }
		]
	};

	const gql: string = getQuery(client);
	const args = { countryId, limit };
	const result: GQLQueryResult = await executeQuery(url, "readCityByCountryIdPageFrom", gql, args, headers);

	if (result.error != "") {
		throw new Error(result.error);
	}

	return result.query.city.readCityByCountryIdPageFrom.map(value => decodeCity(value));
}

export async function readCityByPage(url: string, start: number, limit: number, order: SortOrder[], headers: Header[]): Promise<City[]> {
	const client: QueryClient = cloneDeep(EmptyQuery);

	client.city.readCityByPage = cloneDeep(CompleteQuery.city.readCityByPage);
	client.__operation = {
		name: "readCityByPage",
		arguments: [
			{ argName: "$start", typeName: "Int!" },
			{ argName: "$limit", typeName: "Int!" },
			{ argName: "$order", typeName: "[SortOrder!]!" }
		]
	};

	const gql: string = getQuery(client);
	const args = { start, limit, order };
	const result: GQLQueryResult = await executeQuery(url, "readCityByPage", gql, args, headers);

	if (result.error != "") {
		throw new Error(result.error);
	}

	return result.query.city.readCityByPage.map(value => decodeCity(value));
}

export async function readCityCount(url: string, headers: Header[]): Promise<number> {
	const client: QueryClient = cloneDeep(EmptyQuery);

	client.city.readCityCount = cloneDeep(CompleteQuery.city.readCityCount);
	client.__operation = {
		name: "readCityCount",
		arguments: []
	};

	const gql: string = getQuery(client);
	const args = {};
	const result: GQLQueryResult = await executeQuery(url, "readCityCount", gql, args, headers);

	if (result.error != "") {
		throw new Error(result.error);
	}

	return result.query.city.readCityCount;
}

export async function readCountryByCountryId(url: string, countryId: number, headers: Header[]): Promise<Country | undefined> {
	const client: QueryClient = cloneDeep(EmptyQuery);

	client.country.readCountryByCountryId = cloneDeep(CompleteQuery.country.readCountryByCountryId);
	client.__operation = {
		name: "readCountryByCountryId",
		arguments: [
			{ argName: "$countryId", typeName: "Int!" }
		]
	};

	const gql: string = getQuery(client);
	const args = { countryId };
	const result: GQLQueryResult = await executeQuery(url, "readCountryByCountryId", gql, args, headers);

	if (result.error != "") {
		throw new Error(result.error);
	}

	if (!result.query.country.readCountryByCountryId) {
		return undefined;
	}

	return decodeCountry(result.query.country.readCountryByCountryId);
}

export async function readCountryByPage(url: string, start: number, limit: number, order: SortOrder[], headers: Header[]): Promise<Country[]> {
	const client: QueryClient = cloneDeep(EmptyQuery);

	client.country.readCountryByPage = cloneDeep(CompleteQuery.country.readCountryByPage);
	client.__operation = {
		name: "readCountryByPage",
		arguments: [
			{ argName: "$start", typeName: "Int!" },
			{ argName: "$limit", typeName: "Int!" },
			{ argName: "$order", typeName: "[SortOrder!]!" }
		]
	};

	const gql: string = getQuery(client);
	const args = { start, limit, order };
	const result: GQLQueryResult = await executeQuery(url, "readCountryByPage", gql, args, headers);

	if (result.error != "") {
		throw new Error(result.error);
	}

	return result.query.country.readCountryByPage.map(value => decodeCountry(value));
}

export async function readCountryCount(url: string, headers: Header[]): Promise<number> {
	const client: QueryClient = cloneDeep(EmptyQuery);

	client.country.readCountryCount = cloneDeep(CompleteQuery.country.readCountryCount);
	client.__operation = {
		name: "readCountryCount",
		arguments: []
	};

	const gql: string = getQuery(client);
	const args = {};
	const result: GQLQueryResult = await executeQuery(url, "readCountryCount", gql, args, headers);

	if (result.error != "") {
		throw new Error(result.error);
	}

	return result.query.country.readCountryCount;
}

export async function readCustomerByAddressIdPageAfter(url: string, addressId: AddressRefInput, limit: number, headers: Header[]): Promise<Customer[]> {
	const client: QueryClient = cloneDeep(EmptyQuery);

	client.customer.readCustomerByAddressIdPageAfter = cloneDeep(CompleteQuery.customer.readCustomerByAddressIdPageAfter);
	client.__operation = {
		name: "readCustomerByAddressIdPageAfter",
		arguments: [
			{ argName: "$addressId", typeName: "AddressRefInput!" },
			{ argName: "$limit", typeName: "Int!" }
		]
	};

	const gql: string = getQuery(client);
	const args = { addressId, limit };
	const result: GQLQueryResult = await executeQuery(url, "readCustomerByAddressIdPageAfter", gql, args, headers);

	if (result.error != "") {
		throw new Error(result.error);
	}

	return result.query.customer.readCustomerByAddressIdPageAfter.map(value => decodeCustomer(value));
}

export async function readCustomerByAddressIdPageFrom(url: string, addressId: AddressRefInput, limit: number, headers: Header[]): Promise<Customer[]> {
	const client: QueryClient = cloneDeep(EmptyQuery);

	client.customer.readCustomerByAddressIdPageFrom = cloneDeep(CompleteQuery.customer.readCustomerByAddressIdPageFrom);
	client.__operation = {
		name: "readCustomerByAddressIdPageFrom",
		arguments: [
			{ argName: "$addressId", typeName: "AddressRefInput!" },
			{ argName: "$limit", typeName: "Int!" }
		]
	};

	const gql: string = getQuery(client);
	const args = { addressId, limit };
	const result: GQLQueryResult = await executeQuery(url, "readCustomerByAddressIdPageFrom", gql, args, headers);

	if (result.error != "") {
		throw new Error(result.error);
	}

	return result.query.customer.readCustomerByAddressIdPageFrom.map(value => decodeCustomer(value));
}

export async function readCustomerByCustomerId(url: string, customerId: number, headers: Header[]): Promise<Customer | undefined> {
	const client: QueryClient = cloneDeep(EmptyQuery);

	client.customer.readCustomerByCustomerId = cloneDeep(CompleteQuery.customer.readCustomerByCustomerId);
	client.__operation = {
		name: "readCustomerByCustomerId",
		arguments: [
			{ argName: "$customerId", typeName: "Int!" }
		]
	};

	const gql: string = getQuery(client);
	const args = { customerId };
	const result: GQLQueryResult = await executeQuery(url, "readCustomerByCustomerId", gql, args, headers);

	if (result.error != "") {
		throw new Error(result.error);
	}

	if (!result.query.customer.readCustomerByCustomerId) {
		return undefined;
	}

	return decodeCustomer(result.query.customer.readCustomerByCustomerId);
}

export async function readCustomerByLastNamePageAfter(url: string, lastName: string, limit: number, headers: Header[]): Promise<Customer[]> {
	const client: QueryClient = cloneDeep(EmptyQuery);

	client.customer.readCustomerByLastNamePageAfter = cloneDeep(CompleteQuery.customer.readCustomerByLastNamePageAfter);
	client.__operation = {
		name: "readCustomerByLastNamePageAfter",
		arguments: [
			{ argName: "$lastName", typeName: "String!" },
			{ argName: "$limit", typeName: "Int!" }
		]
	};

	const gql: string = getQuery(client);
	const args = { lastName, limit };
	const result: GQLQueryResult = await executeQuery(url, "readCustomerByLastNamePageAfter", gql, args, headers);

	if (result.error != "") {
		throw new Error(result.error);
	}

	return result.query.customer.readCustomerByLastNamePageAfter.map(value => decodeCustomer(value));
}

export async function readCustomerByLastNamePageFrom(url: string, lastName: string, limit: number, headers: Header[]): Promise<Customer[]> {
	const client: QueryClient = cloneDeep(EmptyQuery);

	client.customer.readCustomerByLastNamePageFrom = cloneDeep(CompleteQuery.customer.readCustomerByLastNamePageFrom);
	client.__operation = {
		name: "readCustomerByLastNamePageFrom",
		arguments: [
			{ argName: "$lastName", typeName: "String!" },
			{ argName: "$limit", typeName: "Int!" }
		]
	};

	const gql: string = getQuery(client);
	const args = { lastName, limit };
	const result: GQLQueryResult = await executeQuery(url, "readCustomerByLastNamePageFrom", gql, args, headers);

	if (result.error != "") {
		throw new Error(result.error);
	}

	return result.query.customer.readCustomerByLastNamePageFrom.map(value => decodeCustomer(value));
}

export async function readCustomerByPage(url: string, start: number, limit: number, order: SortOrder[], headers: Header[]): Promise<Customer[]> {
	const client: QueryClient = cloneDeep(EmptyQuery);

	client.customer.readCustomerByPage = cloneDeep(CompleteQuery.customer.readCustomerByPage);
	client.__operation = {
		name: "readCustomerByPage",
		arguments: [
			{ argName: "$start", typeName: "Int!" },
			{ argName: "$limit", typeName: "Int!" },
			{ argName: "$order", typeName: "[SortOrder!]!" }
		]
	};

	const gql: string = getQuery(client);
	const args = { start, limit, order };
	const result: GQLQueryResult = await executeQuery(url, "readCustomerByPage", gql, args, headers);

	if (result.error != "") {
		throw new Error(result.error);
	}

	return result.query.customer.readCustomerByPage.map(value => decodeCustomer(value));
}

export async function readCustomerByStoreIdPageAfter(url: string, storeId: StoreRefInput, limit: number, headers: Header[]): Promise<Customer[]> {
	const client: QueryClient = cloneDeep(EmptyQuery);

	client.customer.readCustomerByStoreIdPageAfter = cloneDeep(CompleteQuery.customer.readCustomerByStoreIdPageAfter);
	client.__operation = {
		name: "readCustomerByStoreIdPageAfter",
		arguments: [
			{ argName: "$storeId", typeName: "StoreRefInput!" },
			{ argName: "$limit", typeName: "Int!" }
		]
	};

	const gql: string = getQuery(client);
	const args = { storeId, limit };
	const result: GQLQueryResult = await executeQuery(url, "readCustomerByStoreIdPageAfter", gql, args, headers);

	if (result.error != "") {
		throw new Error(result.error);
	}

	return result.query.customer.readCustomerByStoreIdPageAfter.map(value => decodeCustomer(value));
}

export async function readCustomerByStoreIdPageFrom(url: string, storeId: StoreRefInput, limit: number, headers: Header[]): Promise<Customer[]> {
	const client: QueryClient = cloneDeep(EmptyQuery);

	client.customer.readCustomerByStoreIdPageFrom = cloneDeep(CompleteQuery.customer.readCustomerByStoreIdPageFrom);
	client.__operation = {
		name: "readCustomerByStoreIdPageFrom",
		arguments: [
			{ argName: "$storeId", typeName: "StoreRefInput!" },
			{ argName: "$limit", typeName: "Int!" }
		]
	};

	const gql: string = getQuery(client);
	const args = { storeId, limit };
	const result: GQLQueryResult = await executeQuery(url, "readCustomerByStoreIdPageFrom", gql, args, headers);

	if (result.error != "") {
		throw new Error(result.error);
	}

	return result.query.customer.readCustomerByStoreIdPageFrom.map(value => decodeCustomer(value));
}

export async function readCustomerCount(url: string, headers: Header[]): Promise<number> {
	const client: QueryClient = cloneDeep(EmptyQuery);

	client.customer.readCustomerCount = cloneDeep(CompleteQuery.customer.readCustomerCount);
	client.__operation = {
		name: "readCustomerCount",
		arguments: []
	};

	const gql: string = getQuery(client);
	const args = {};
	const result: GQLQueryResult = await executeQuery(url, "readCustomerCount", gql, args, headers);

	if (result.error != "") {
		throw new Error(result.error);
	}

	return result.query.customer.readCustomerCount;
}

export async function readCustomerListByPage(url: string, start: number, limit: number, order: SortOrder[], headers: Header[]): Promise<CustomerList[]> {
	const client: QueryClient = cloneDeep(EmptyQuery);

	client.customerList.readCustomerListByPage = cloneDeep(CompleteQuery.customerList.readCustomerListByPage);
	client.__operation = {
		name: "readCustomerListByPage",
		arguments: [
			{ argName: "$start", typeName: "Int!" },
			{ argName: "$limit", typeName: "Int!" },
			{ argName: "$order", typeName: "[SortOrder!]!" }
		]
	};

	const gql: string = getQuery(client);
	const args = { start, limit, order };
	const result: GQLQueryResult = await executeQuery(url, "readCustomerListByPage", gql, args, headers);

	if (result.error != "") {
		throw new Error(result.error);
	}

	return result.query.customerList.readCustomerListByPage;
}

export async function readCustomerListCount(url: string, headers: Header[]): Promise<number> {
	const client: QueryClient = cloneDeep(EmptyQuery);

	client.customerList.readCustomerListCount = cloneDeep(CompleteQuery.customerList.readCustomerListCount);
	client.__operation = {
		name: "readCustomerListCount",
		arguments: []
	};

	const gql: string = getQuery(client);
	const args = {};
	const result: GQLQueryResult = await executeQuery(url, "readCustomerListCount", gql, args, headers);

	if (result.error != "") {
		throw new Error(result.error);
	}

	return result.query.customerList.readCustomerListCount;
}

export async function readFilmActorByActorIdFilmId(url: string, actorId: ActorRefInput, filmId: FilmRefInput, headers: Header[]): Promise<FilmActor | undefined> {
	const client: QueryClient = cloneDeep(EmptyQuery);

	client.filmActor.readFilmActorByActorIdFilmId = cloneDeep(CompleteQuery.filmActor.readFilmActorByActorIdFilmId);
	client.__operation = {
		name: "readFilmActorByActorIdFilmId",
		arguments: [
			{ argName: "$actorId", typeName: "ActorRefInput!" },
			{ argName: "$filmId", typeName: "FilmRefInput!" }
		]
	};

	const gql: string = getQuery(client);
	const args = { actorId, filmId };
	const result: GQLQueryResult = await executeQuery(url, "readFilmActorByActorIdFilmId", gql, args, headers);

	if (result.error != "") {
		throw new Error(result.error);
	}

	if (!result.query.filmActor.readFilmActorByActorIdFilmId) {
		return undefined;
	}

	return decodeFilmActor(result.query.filmActor.readFilmActorByActorIdFilmId);
}

export async function readFilmActorByActorIdPageAfter(url: string, actorId: ActorRefInput, limit: number, headers: Header[]): Promise<FilmActor[]> {
	const client: QueryClient = cloneDeep(EmptyQuery);

	client.filmActor.readFilmActorByActorIdPageAfter = cloneDeep(CompleteQuery.filmActor.readFilmActorByActorIdPageAfter);
	client.__operation = {
		name: "readFilmActorByActorIdPageAfter",
		arguments: [
			{ argName: "$actorId", typeName: "ActorRefInput!" },
			{ argName: "$limit", typeName: "Int!" }
		]
	};

	const gql: string = getQuery(client);
	const args = { actorId, limit };
	const result: GQLQueryResult = await executeQuery(url, "readFilmActorByActorIdPageAfter", gql, args, headers);

	if (result.error != "") {
		throw new Error(result.error);
	}

	return result.query.filmActor.readFilmActorByActorIdPageAfter.map(value => decodeFilmActor(value));
}

export async function readFilmActorByActorIdPageFrom(url: string, actorId: ActorRefInput, limit: number, headers: Header[]): Promise<FilmActor[]> {
	const client: QueryClient = cloneDeep(EmptyQuery);

	client.filmActor.readFilmActorByActorIdPageFrom = cloneDeep(CompleteQuery.filmActor.readFilmActorByActorIdPageFrom);
	client.__operation = {
		name: "readFilmActorByActorIdPageFrom",
		arguments: [
			{ argName: "$actorId", typeName: "ActorRefInput!" },
			{ argName: "$limit", typeName: "Int!" }
		]
	};

	const gql: string = getQuery(client);
	const args = { actorId, limit };
	const result: GQLQueryResult = await executeQuery(url, "readFilmActorByActorIdPageFrom", gql, args, headers);

	if (result.error != "") {
		throw new Error(result.error);
	}

	return result.query.filmActor.readFilmActorByActorIdPageFrom.map(value => decodeFilmActor(value));
}

export async function readFilmActorByFilmIdPageAfter(url: string, filmId: FilmRefInput, limit: number, headers: Header[]): Promise<FilmActor[]> {
	const client: QueryClient = cloneDeep(EmptyQuery);

	client.filmActor.readFilmActorByFilmIdPageAfter = cloneDeep(CompleteQuery.filmActor.readFilmActorByFilmIdPageAfter);
	client.__operation = {
		name: "readFilmActorByFilmIdPageAfter",
		arguments: [
			{ argName: "$filmId", typeName: "FilmRefInput!" },
			{ argName: "$limit", typeName: "Int!" }
		]
	};

	const gql: string = getQuery(client);
	const args = { filmId, limit };
	const result: GQLQueryResult = await executeQuery(url, "readFilmActorByFilmIdPageAfter", gql, args, headers);

	if (result.error != "") {
		throw new Error(result.error);
	}

	return result.query.filmActor.readFilmActorByFilmIdPageAfter.map(value => decodeFilmActor(value));
}

export async function readFilmActorByFilmIdPageFrom(url: string, filmId: FilmRefInput, limit: number, headers: Header[]): Promise<FilmActor[]> {
	const client: QueryClient = cloneDeep(EmptyQuery);

	client.filmActor.readFilmActorByFilmIdPageFrom = cloneDeep(CompleteQuery.filmActor.readFilmActorByFilmIdPageFrom);
	client.__operation = {
		name: "readFilmActorByFilmIdPageFrom",
		arguments: [
			{ argName: "$filmId", typeName: "FilmRefInput!" },
			{ argName: "$limit", typeName: "Int!" }
		]
	};

	const gql: string = getQuery(client);
	const args = { filmId, limit };
	const result: GQLQueryResult = await executeQuery(url, "readFilmActorByFilmIdPageFrom", gql, args, headers);

	if (result.error != "") {
		throw new Error(result.error);
	}

	return result.query.filmActor.readFilmActorByFilmIdPageFrom.map(value => decodeFilmActor(value));
}

export async function readFilmActorByPage(url: string, start: number, limit: number, order: SortOrder[], headers: Header[]): Promise<FilmActor[]> {
	const client: QueryClient = cloneDeep(EmptyQuery);

	client.filmActor.readFilmActorByPage = cloneDeep(CompleteQuery.filmActor.readFilmActorByPage);
	client.__operation = {
		name: "readFilmActorByPage",
		arguments: [
			{ argName: "$start", typeName: "Int!" },
			{ argName: "$limit", typeName: "Int!" },
			{ argName: "$order", typeName: "[SortOrder!]!" }
		]
	};

	const gql: string = getQuery(client);
	const args = { start, limit, order };
	const result: GQLQueryResult = await executeQuery(url, "readFilmActorByPage", gql, args, headers);

	if (result.error != "") {
		throw new Error(result.error);
	}

	return result.query.filmActor.readFilmActorByPage.map(value => decodeFilmActor(value));
}

export async function readFilmActorCount(url: string, headers: Header[]): Promise<number> {
	const client: QueryClient = cloneDeep(EmptyQuery);

	client.filmActor.readFilmActorCount = cloneDeep(CompleteQuery.filmActor.readFilmActorCount);
	client.__operation = {
		name: "readFilmActorCount",
		arguments: []
	};

	const gql: string = getQuery(client);
	const args = {};
	const result: GQLQueryResult = await executeQuery(url, "readFilmActorCount", gql, args, headers);

	if (result.error != "") {
		throw new Error(result.error);
	}

	return result.query.filmActor.readFilmActorCount;
}

export async function readFilmByFilmId(url: string, filmId: number, headers: Header[]): Promise<Film | undefined> {
	const client: QueryClient = cloneDeep(EmptyQuery);

	client.film.readFilmByFilmId = cloneDeep(CompleteQuery.film.readFilmByFilmId);
	client.__operation = {
		name: "readFilmByFilmId",
		arguments: [
			{ argName: "$filmId", typeName: "Int!" }
		]
	};

	const gql: string = getQuery(client);
	const args = { filmId };
	const result: GQLQueryResult = await executeQuery(url, "readFilmByFilmId", gql, args, headers);

	if (result.error != "") {
		throw new Error(result.error);
	}

	if (!result.query.film.readFilmByFilmId) {
		return undefined;
	}

	return decodeFilm(result.query.film.readFilmByFilmId);
}

export async function readFilmByLanguageIdPageAfter(url: string, languageId: LanguageRefInput, limit: number, headers: Header[]): Promise<Film[]> {
	const client: QueryClient = cloneDeep(EmptyQuery);

	client.film.readFilmByLanguageIdPageAfter = cloneDeep(CompleteQuery.film.readFilmByLanguageIdPageAfter);
	client.__operation = {
		name: "readFilmByLanguageIdPageAfter",
		arguments: [
			{ argName: "$languageId", typeName: "LanguageRefInput!" },
			{ argName: "$limit", typeName: "Int!" }
		]
	};

	const gql: string = getQuery(client);
	const args = { languageId, limit };
	const result: GQLQueryResult = await executeQuery(url, "readFilmByLanguageIdPageAfter", gql, args, headers);

	if (result.error != "") {
		throw new Error(result.error);
	}

	return result.query.film.readFilmByLanguageIdPageAfter.map(value => decodeFilm(value));
}

export async function readFilmByLanguageIdPageFrom(url: string, languageId: LanguageRefInput, limit: number, headers: Header[]): Promise<Film[]> {
	const client: QueryClient = cloneDeep(EmptyQuery);

	client.film.readFilmByLanguageIdPageFrom = cloneDeep(CompleteQuery.film.readFilmByLanguageIdPageFrom);
	client.__operation = {
		name: "readFilmByLanguageIdPageFrom",
		arguments: [
			{ argName: "$languageId", typeName: "LanguageRefInput!" },
			{ argName: "$limit", typeName: "Int!" }
		]
	};

	const gql: string = getQuery(client);
	const args = { languageId, limit };
	const result: GQLQueryResult = await executeQuery(url, "readFilmByLanguageIdPageFrom", gql, args, headers);

	if (result.error != "") {
		throw new Error(result.error);
	}

	return result.query.film.readFilmByLanguageIdPageFrom.map(value => decodeFilm(value));
}

export async function readFilmByOriginalLanguageIdPageAfter(url: string, originalLanguageId: LanguageRefInput, limit: number, headers: Header[]): Promise<Film[]> {
	const client: QueryClient = cloneDeep(EmptyQuery);

	client.film.readFilmByOriginalLanguageIdPageAfter = cloneDeep(CompleteQuery.film.readFilmByOriginalLanguageIdPageAfter);
	client.__operation = {
		name: "readFilmByOriginalLanguageIdPageAfter",
		arguments: [
			{ argName: "$originalLanguageId", typeName: "LanguageRefInput!" },
			{ argName: "$limit", typeName: "Int!" }
		]
	};

	const gql: string = getQuery(client);
	const args = { originalLanguageId, limit };
	const result: GQLQueryResult = await executeQuery(url, "readFilmByOriginalLanguageIdPageAfter", gql, args, headers);

	if (result.error != "") {
		throw new Error(result.error);
	}

	return result.query.film.readFilmByOriginalLanguageIdPageAfter.map(value => decodeFilm(value));
}

export async function readFilmByOriginalLanguageIdPageFrom(url: string, originalLanguageId: LanguageRefInput, limit: number, headers: Header[]): Promise<Film[]> {
	const client: QueryClient = cloneDeep(EmptyQuery);

	client.film.readFilmByOriginalLanguageIdPageFrom = cloneDeep(CompleteQuery.film.readFilmByOriginalLanguageIdPageFrom);
	client.__operation = {
		name: "readFilmByOriginalLanguageIdPageFrom",
		arguments: [
			{ argName: "$originalLanguageId", typeName: "LanguageRefInput!" },
			{ argName: "$limit", typeName: "Int!" }
		]
	};

	const gql: string = getQuery(client);
	const args = { originalLanguageId, limit };
	const result: GQLQueryResult = await executeQuery(url, "readFilmByOriginalLanguageIdPageFrom", gql, args, headers);

	if (result.error != "") {
		throw new Error(result.error);
	}

	return result.query.film.readFilmByOriginalLanguageIdPageFrom.map(value => decodeFilm(value));
}

export async function readFilmByPage(url: string, start: number, limit: number, order: SortOrder[], headers: Header[]): Promise<Film[]> {
	const client: QueryClient = cloneDeep(EmptyQuery);

	client.film.readFilmByPage = cloneDeep(CompleteQuery.film.readFilmByPage);
	client.__operation = {
		name: "readFilmByPage",
		arguments: [
			{ argName: "$start", typeName: "Int!" },
			{ argName: "$limit", typeName: "Int!" },
			{ argName: "$order", typeName: "[SortOrder!]!" }
		]
	};

	const gql: string = getQuery(client);
	const args = { start, limit, order };
	const result: GQLQueryResult = await executeQuery(url, "readFilmByPage", gql, args, headers);

	if (result.error != "") {
		throw new Error(result.error);
	}

	return result.query.film.readFilmByPage.map(value => decodeFilm(value));
}

export async function readFilmCategoryByCategoryIdFilmId(url: string, categoryId: CategoryRefInput, filmId: FilmRefInput, headers: Header[]): Promise<FilmCategory | undefined> {
	const client: QueryClient = cloneDeep(EmptyQuery);

	client.filmCategory.readFilmCategoryByCategoryIdFilmId = cloneDeep(CompleteQuery.filmCategory.readFilmCategoryByCategoryIdFilmId);
	client.__operation = {
		name: "readFilmCategoryByCategoryIdFilmId",
		arguments: [
			{ argName: "$categoryId", typeName: "CategoryRefInput!" },
			{ argName: "$filmId", typeName: "FilmRefInput!" }
		]
	};

	const gql: string = getQuery(client);
	const args = { categoryId, filmId };
	const result: GQLQueryResult = await executeQuery(url, "readFilmCategoryByCategoryIdFilmId", gql, args, headers);

	if (result.error != "") {
		throw new Error(result.error);
	}

	if (!result.query.filmCategory.readFilmCategoryByCategoryIdFilmId) {
		return undefined;
	}

	return decodeFilmCategory(result.query.filmCategory.readFilmCategoryByCategoryIdFilmId);
}

export async function readFilmCategoryByCategoryIdPageAfter(url: string, categoryId: CategoryRefInput, limit: number, headers: Header[]): Promise<FilmCategory[]> {
	const client: QueryClient = cloneDeep(EmptyQuery);

	client.filmCategory.readFilmCategoryByCategoryIdPageAfter = cloneDeep(CompleteQuery.filmCategory.readFilmCategoryByCategoryIdPageAfter);
	client.__operation = {
		name: "readFilmCategoryByCategoryIdPageAfter",
		arguments: [
			{ argName: "$categoryId", typeName: "CategoryRefInput!" },
			{ argName: "$limit", typeName: "Int!" }
		]
	};

	const gql: string = getQuery(client);
	const args = { categoryId, limit };
	const result: GQLQueryResult = await executeQuery(url, "readFilmCategoryByCategoryIdPageAfter", gql, args, headers);

	if (result.error != "") {
		throw new Error(result.error);
	}

	return result.query.filmCategory.readFilmCategoryByCategoryIdPageAfter.map(value => decodeFilmCategory(value));
}

export async function readFilmCategoryByCategoryIdPageFrom(url: string, categoryId: CategoryRefInput, limit: number, headers: Header[]): Promise<FilmCategory[]> {
	const client: QueryClient = cloneDeep(EmptyQuery);

	client.filmCategory.readFilmCategoryByCategoryIdPageFrom = cloneDeep(CompleteQuery.filmCategory.readFilmCategoryByCategoryIdPageFrom);
	client.__operation = {
		name: "readFilmCategoryByCategoryIdPageFrom",
		arguments: [
			{ argName: "$categoryId", typeName: "CategoryRefInput!" },
			{ argName: "$limit", typeName: "Int!" }
		]
	};

	const gql: string = getQuery(client);
	const args = { categoryId, limit };
	const result: GQLQueryResult = await executeQuery(url, "readFilmCategoryByCategoryIdPageFrom", gql, args, headers);

	if (result.error != "") {
		throw new Error(result.error);
	}

	return result.query.filmCategory.readFilmCategoryByCategoryIdPageFrom.map(value => decodeFilmCategory(value));
}

export async function readFilmCategoryByFilmIdPageAfter(url: string, filmId: FilmRefInput, limit: number, headers: Header[]): Promise<FilmCategory[]> {
	const client: QueryClient = cloneDeep(EmptyQuery);

	client.filmCategory.readFilmCategoryByFilmIdPageAfter = cloneDeep(CompleteQuery.filmCategory.readFilmCategoryByFilmIdPageAfter);
	client.__operation = {
		name: "readFilmCategoryByFilmIdPageAfter",
		arguments: [
			{ argName: "$filmId", typeName: "FilmRefInput!" },
			{ argName: "$limit", typeName: "Int!" }
		]
	};

	const gql: string = getQuery(client);
	const args = { filmId, limit };
	const result: GQLQueryResult = await executeQuery(url, "readFilmCategoryByFilmIdPageAfter", gql, args, headers);

	if (result.error != "") {
		throw new Error(result.error);
	}

	return result.query.filmCategory.readFilmCategoryByFilmIdPageAfter.map(value => decodeFilmCategory(value));
}

export async function readFilmCategoryByFilmIdPageFrom(url: string, filmId: FilmRefInput, limit: number, headers: Header[]): Promise<FilmCategory[]> {
	const client: QueryClient = cloneDeep(EmptyQuery);

	client.filmCategory.readFilmCategoryByFilmIdPageFrom = cloneDeep(CompleteQuery.filmCategory.readFilmCategoryByFilmIdPageFrom);
	client.__operation = {
		name: "readFilmCategoryByFilmIdPageFrom",
		arguments: [
			{ argName: "$filmId", typeName: "FilmRefInput!" },
			{ argName: "$limit", typeName: "Int!" }
		]
	};

	const gql: string = getQuery(client);
	const args = { filmId, limit };
	const result: GQLQueryResult = await executeQuery(url, "readFilmCategoryByFilmIdPageFrom", gql, args, headers);

	if (result.error != "") {
		throw new Error(result.error);
	}

	return result.query.filmCategory.readFilmCategoryByFilmIdPageFrom.map(value => decodeFilmCategory(value));
}

export async function readFilmCategoryByPage(url: string, start: number, limit: number, order: SortOrder[], headers: Header[]): Promise<FilmCategory[]> {
	const client: QueryClient = cloneDeep(EmptyQuery);

	client.filmCategory.readFilmCategoryByPage = cloneDeep(CompleteQuery.filmCategory.readFilmCategoryByPage);
	client.__operation = {
		name: "readFilmCategoryByPage",
		arguments: [
			{ argName: "$start", typeName: "Int!" },
			{ argName: "$limit", typeName: "Int!" },
			{ argName: "$order", typeName: "[SortOrder!]!" }
		]
	};

	const gql: string = getQuery(client);
	const args = { start, limit, order };
	const result: GQLQueryResult = await executeQuery(url, "readFilmCategoryByPage", gql, args, headers);

	if (result.error != "") {
		throw new Error(result.error);
	}

	return result.query.filmCategory.readFilmCategoryByPage.map(value => decodeFilmCategory(value));
}

export async function readFilmCategoryCount(url: string, headers: Header[]): Promise<number> {
	const client: QueryClient = cloneDeep(EmptyQuery);

	client.filmCategory.readFilmCategoryCount = cloneDeep(CompleteQuery.filmCategory.readFilmCategoryCount);
	client.__operation = {
		name: "readFilmCategoryCount",
		arguments: []
	};

	const gql: string = getQuery(client);
	const args = {};
	const result: GQLQueryResult = await executeQuery(url, "readFilmCategoryCount", gql, args, headers);

	if (result.error != "") {
		throw new Error(result.error);
	}

	return result.query.filmCategory.readFilmCategoryCount;
}

export async function readFilmCount(url: string, headers: Header[]): Promise<number> {
	const client: QueryClient = cloneDeep(EmptyQuery);

	client.film.readFilmCount = cloneDeep(CompleteQuery.film.readFilmCount);
	client.__operation = {
		name: "readFilmCount",
		arguments: []
	};

	const gql: string = getQuery(client);
	const args = {};
	const result: GQLQueryResult = await executeQuery(url, "readFilmCount", gql, args, headers);

	if (result.error != "") {
		throw new Error(result.error);
	}

	return result.query.film.readFilmCount;
}

export async function readFilmListByPage(url: string, start: number, limit: number, order: SortOrder[], headers: Header[]): Promise<FilmList[]> {
	const client: QueryClient = cloneDeep(EmptyQuery);

	client.filmList.readFilmListByPage = cloneDeep(CompleteQuery.filmList.readFilmListByPage);
	client.__operation = {
		name: "readFilmListByPage",
		arguments: [
			{ argName: "$start", typeName: "Int!" },
			{ argName: "$limit", typeName: "Int!" },
			{ argName: "$order", typeName: "[SortOrder!]!" }
		]
	};

	const gql: string = getQuery(client);
	const args = { start, limit, order };
	const result: GQLQueryResult = await executeQuery(url, "readFilmListByPage", gql, args, headers);

	if (result.error != "") {
		throw new Error(result.error);
	}

	return result.query.filmList.readFilmListByPage.map(value => decodeFilmList(value));
}

export async function readFilmListCount(url: string, headers: Header[]): Promise<number> {
	const client: QueryClient = cloneDeep(EmptyQuery);

	client.filmList.readFilmListCount = cloneDeep(CompleteQuery.filmList.readFilmListCount);
	client.__operation = {
		name: "readFilmListCount",
		arguments: []
	};

	const gql: string = getQuery(client);
	const args = {};
	const result: GQLQueryResult = await executeQuery(url, "readFilmListCount", gql, args, headers);

	if (result.error != "") {
		throw new Error(result.error);
	}

	return result.query.filmList.readFilmListCount;
}

export async function readFilmTextByFilmId(url: string, filmId: number, headers: Header[]): Promise<FilmText | undefined> {
	const client: QueryClient = cloneDeep(EmptyQuery);

	client.filmText.readFilmTextByFilmId = cloneDeep(CompleteQuery.filmText.readFilmTextByFilmId);
	client.__operation = {
		name: "readFilmTextByFilmId",
		arguments: [
			{ argName: "$filmId", typeName: "Int!" }
		]
	};

	const gql: string = getQuery(client);
	const args = { filmId };
	const result: GQLQueryResult = await executeQuery(url, "readFilmTextByFilmId", gql, args, headers);

	if (result.error != "") {
		throw new Error(result.error);
	}

	if (!result.query.filmText.readFilmTextByFilmId) {
		return undefined;
	}

	return decodeFilmText(result.query.filmText.readFilmTextByFilmId);
}

export async function readFilmTextByPage(url: string, start: number, limit: number, order: SortOrder[], headers: Header[]): Promise<FilmText[]> {
	const client: QueryClient = cloneDeep(EmptyQuery);

	client.filmText.readFilmTextByPage = cloneDeep(CompleteQuery.filmText.readFilmTextByPage);
	client.__operation = {
		name: "readFilmTextByPage",
		arguments: [
			{ argName: "$start", typeName: "Int!" },
			{ argName: "$limit", typeName: "Int!" },
			{ argName: "$order", typeName: "[SortOrder!]!" }
		]
	};

	const gql: string = getQuery(client);
	const args = { start, limit, order };
	const result: GQLQueryResult = await executeQuery(url, "readFilmTextByPage", gql, args, headers);

	if (result.error != "") {
		throw new Error(result.error);
	}

	return result.query.filmText.readFilmTextByPage.map(value => decodeFilmText(value));
}

export async function readFilmTextCount(url: string, headers: Header[]): Promise<number> {
	const client: QueryClient = cloneDeep(EmptyQuery);

	client.filmText.readFilmTextCount = cloneDeep(CompleteQuery.filmText.readFilmTextCount);
	client.__operation = {
		name: "readFilmTextCount",
		arguments: []
	};

	const gql: string = getQuery(client);
	const args = {};
	const result: GQLQueryResult = await executeQuery(url, "readFilmTextCount", gql, args, headers);

	if (result.error != "") {
		throw new Error(result.error);
	}

	return result.query.filmText.readFilmTextCount;
}

export async function readInventoryByFilmIdPageAfter(url: string, filmId: FilmRefInput, limit: number, headers: Header[]): Promise<Inventory[]> {
	const client: QueryClient = cloneDeep(EmptyQuery);

	client.inventory.readInventoryByFilmIdPageAfter = cloneDeep(CompleteQuery.inventory.readInventoryByFilmIdPageAfter);
	client.__operation = {
		name: "readInventoryByFilmIdPageAfter",
		arguments: [
			{ argName: "$filmId", typeName: "FilmRefInput!" },
			{ argName: "$limit", typeName: "Int!" }
		]
	};

	const gql: string = getQuery(client);
	const args = { filmId, limit };
	const result: GQLQueryResult = await executeQuery(url, "readInventoryByFilmIdPageAfter", gql, args, headers);

	if (result.error != "") {
		throw new Error(result.error);
	}

	return result.query.inventory.readInventoryByFilmIdPageAfter.map(value => decodeInventory(value));
}

export async function readInventoryByFilmIdPageFrom(url: string, filmId: FilmRefInput, limit: number, headers: Header[]): Promise<Inventory[]> {
	const client: QueryClient = cloneDeep(EmptyQuery);

	client.inventory.readInventoryByFilmIdPageFrom = cloneDeep(CompleteQuery.inventory.readInventoryByFilmIdPageFrom);
	client.__operation = {
		name: "readInventoryByFilmIdPageFrom",
		arguments: [
			{ argName: "$filmId", typeName: "FilmRefInput!" },
			{ argName: "$limit", typeName: "Int!" }
		]
	};

	const gql: string = getQuery(client);
	const args = { filmId, limit };
	const result: GQLQueryResult = await executeQuery(url, "readInventoryByFilmIdPageFrom", gql, args, headers);

	if (result.error != "") {
		throw new Error(result.error);
	}

	return result.query.inventory.readInventoryByFilmIdPageFrom.map(value => decodeInventory(value));
}

export async function readInventoryByInventoryId(url: string, inventoryId: number, headers: Header[]): Promise<Inventory | undefined> {
	const client: QueryClient = cloneDeep(EmptyQuery);

	client.inventory.readInventoryByInventoryId = cloneDeep(CompleteQuery.inventory.readInventoryByInventoryId);
	client.__operation = {
		name: "readInventoryByInventoryId",
		arguments: [
			{ argName: "$inventoryId", typeName: "Int!" }
		]
	};

	const gql: string = getQuery(client);
	const args = { inventoryId };
	const result: GQLQueryResult = await executeQuery(url, "readInventoryByInventoryId", gql, args, headers);

	if (result.error != "") {
		throw new Error(result.error);
	}

	if (!result.query.inventory.readInventoryByInventoryId) {
		return undefined;
	}

	return decodeInventory(result.query.inventory.readInventoryByInventoryId);
}

export async function readInventoryByPage(url: string, start: number, limit: number, order: SortOrder[], headers: Header[]): Promise<Inventory[]> {
	const client: QueryClient = cloneDeep(EmptyQuery);

	client.inventory.readInventoryByPage = cloneDeep(CompleteQuery.inventory.readInventoryByPage);
	client.__operation = {
		name: "readInventoryByPage",
		arguments: [
			{ argName: "$start", typeName: "Int!" },
			{ argName: "$limit", typeName: "Int!" },
			{ argName: "$order", typeName: "[SortOrder!]!" }
		]
	};

	const gql: string = getQuery(client);
	const args = { start, limit, order };
	const result: GQLQueryResult = await executeQuery(url, "readInventoryByPage", gql, args, headers);

	if (result.error != "") {
		throw new Error(result.error);
	}

	return result.query.inventory.readInventoryByPage.map(value => decodeInventory(value));
}

export async function readInventoryByStoreIdFilmIdPageAfter(url: string, storeId: StoreRefInput, filmId: FilmRefInput, limit: number, headers: Header[]): Promise<Inventory[]> {
	const client: QueryClient = cloneDeep(EmptyQuery);

	client.inventory.readInventoryByStoreIdFilmIdPageAfter = cloneDeep(CompleteQuery.inventory.readInventoryByStoreIdFilmIdPageAfter);
	client.__operation = {
		name: "readInventoryByStoreIdFilmIdPageAfter",
		arguments: [
			{ argName: "$storeId", typeName: "StoreRefInput!" },
			{ argName: "$filmId", typeName: "FilmRefInput!" },
			{ argName: "$limit", typeName: "Int!" }
		]
	};

	const gql: string = getQuery(client);
	const args = { storeId, filmId, limit };
	const result: GQLQueryResult = await executeQuery(url, "readInventoryByStoreIdFilmIdPageAfter", gql, args, headers);

	if (result.error != "") {
		throw new Error(result.error);
	}

	return result.query.inventory.readInventoryByStoreIdFilmIdPageAfter.map(value => decodeInventory(value));
}

export async function readInventoryByStoreIdFilmIdPageFrom(url: string, storeId: StoreRefInput, filmId: FilmRefInput, limit: number, headers: Header[]): Promise<Inventory[]> {
	const client: QueryClient = cloneDeep(EmptyQuery);

	client.inventory.readInventoryByStoreIdFilmIdPageFrom = cloneDeep(CompleteQuery.inventory.readInventoryByStoreIdFilmIdPageFrom);
	client.__operation = {
		name: "readInventoryByStoreIdFilmIdPageFrom",
		arguments: [
			{ argName: "$storeId", typeName: "StoreRefInput!" },
			{ argName: "$filmId", typeName: "FilmRefInput!" },
			{ argName: "$limit", typeName: "Int!" }
		]
	};

	const gql: string = getQuery(client);
	const args = { storeId, filmId, limit };
	const result: GQLQueryResult = await executeQuery(url, "readInventoryByStoreIdFilmIdPageFrom", gql, args, headers);

	if (result.error != "") {
		throw new Error(result.error);
	}

	return result.query.inventory.readInventoryByStoreIdFilmIdPageFrom.map(value => decodeInventory(value));
}

export async function readInventoryByStoreIdPageAfter(url: string, storeId: StoreRefInput, limit: number, headers: Header[]): Promise<Inventory[]> {
	const client: QueryClient = cloneDeep(EmptyQuery);

	client.inventory.readInventoryByStoreIdPageAfter = cloneDeep(CompleteQuery.inventory.readInventoryByStoreIdPageAfter);
	client.__operation = {
		name: "readInventoryByStoreIdPageAfter",
		arguments: [
			{ argName: "$storeId", typeName: "StoreRefInput!" },
			{ argName: "$limit", typeName: "Int!" }
		]
	};

	const gql: string = getQuery(client);
	const args = { storeId, limit };
	const result: GQLQueryResult = await executeQuery(url, "readInventoryByStoreIdPageAfter", gql, args, headers);

	if (result.error != "") {
		throw new Error(result.error);
	}

	return result.query.inventory.readInventoryByStoreIdPageAfter.map(value => decodeInventory(value));
}

export async function readInventoryByStoreIdPageFrom(url: string, storeId: StoreRefInput, limit: number, headers: Header[]): Promise<Inventory[]> {
	const client: QueryClient = cloneDeep(EmptyQuery);

	client.inventory.readInventoryByStoreIdPageFrom = cloneDeep(CompleteQuery.inventory.readInventoryByStoreIdPageFrom);
	client.__operation = {
		name: "readInventoryByStoreIdPageFrom",
		arguments: [
			{ argName: "$storeId", typeName: "StoreRefInput!" },
			{ argName: "$limit", typeName: "Int!" }
		]
	};

	const gql: string = getQuery(client);
	const args = { storeId, limit };
	const result: GQLQueryResult = await executeQuery(url, "readInventoryByStoreIdPageFrom", gql, args, headers);

	if (result.error != "") {
		throw new Error(result.error);
	}

	return result.query.inventory.readInventoryByStoreIdPageFrom.map(value => decodeInventory(value));
}

export async function readInventoryCount(url: string, headers: Header[]): Promise<number> {
	const client: QueryClient = cloneDeep(EmptyQuery);

	client.inventory.readInventoryCount = cloneDeep(CompleteQuery.inventory.readInventoryCount);
	client.__operation = {
		name: "readInventoryCount",
		arguments: []
	};

	const gql: string = getQuery(client);
	const args = {};
	const result: GQLQueryResult = await executeQuery(url, "readInventoryCount", gql, args, headers);

	if (result.error != "") {
		throw new Error(result.error);
	}

	return result.query.inventory.readInventoryCount;
}

export async function readLanguageByLanguageId(url: string, languageId: number, headers: Header[]): Promise<Language | undefined> {
	const client: QueryClient = cloneDeep(EmptyQuery);

	client.language.readLanguageByLanguageId = cloneDeep(CompleteQuery.language.readLanguageByLanguageId);
	client.__operation = {
		name: "readLanguageByLanguageId",
		arguments: [
			{ argName: "$languageId", typeName: "Int!" }
		]
	};

	const gql: string = getQuery(client);
	const args = { languageId };
	const result: GQLQueryResult = await executeQuery(url, "readLanguageByLanguageId", gql, args, headers);

	if (result.error != "") {
		throw new Error(result.error);
	}

	if (!result.query.language.readLanguageByLanguageId) {
		return undefined;
	}

	return decodeLanguage(result.query.language.readLanguageByLanguageId);
}

export async function readLanguageByPage(url: string, start: number, limit: number, order: SortOrder[], headers: Header[]): Promise<Language[]> {
	const client: QueryClient = cloneDeep(EmptyQuery);

	client.language.readLanguageByPage = cloneDeep(CompleteQuery.language.readLanguageByPage);
	client.__operation = {
		name: "readLanguageByPage",
		arguments: [
			{ argName: "$start", typeName: "Int!" },
			{ argName: "$limit", typeName: "Int!" },
			{ argName: "$order", typeName: "[SortOrder!]!" }
		]
	};

	const gql: string = getQuery(client);
	const args = { start, limit, order };
	const result: GQLQueryResult = await executeQuery(url, "readLanguageByPage", gql, args, headers);

	if (result.error != "") {
		throw new Error(result.error);
	}

	return result.query.language.readLanguageByPage.map(value => decodeLanguage(value));
}

export async function readLanguageCount(url: string, headers: Header[]): Promise<number> {
	const client: QueryClient = cloneDeep(EmptyQuery);

	client.language.readLanguageCount = cloneDeep(CompleteQuery.language.readLanguageCount);
	client.__operation = {
		name: "readLanguageCount",
		arguments: []
	};

	const gql: string = getQuery(client);
	const args = {};
	const result: GQLQueryResult = await executeQuery(url, "readLanguageCount", gql, args, headers);

	if (result.error != "") {
		throw new Error(result.error);
	}

	return result.query.language.readLanguageCount;
}

export async function readPaymentByCustomerIdPageAfter(url: string, customerId: CustomerRefInput, limit: number, headers: Header[]): Promise<Payment[]> {
	const client: QueryClient = cloneDeep(EmptyQuery);

	client.payment.readPaymentByCustomerIdPageAfter = cloneDeep(CompleteQuery.payment.readPaymentByCustomerIdPageAfter);
	client.__operation = {
		name: "readPaymentByCustomerIdPageAfter",
		arguments: [
			{ argName: "$customerId", typeName: "CustomerRefInput!" },
			{ argName: "$limit", typeName: "Int!" }
		]
	};

	const gql: string = getQuery(client);
	const args = { customerId, limit };
	const result: GQLQueryResult = await executeQuery(url, "readPaymentByCustomerIdPageAfter", gql, args, headers);

	if (result.error != "") {
		throw new Error(result.error);
	}

	return result.query.payment.readPaymentByCustomerIdPageAfter.map(value => decodePayment(value));
}

export async function readPaymentByCustomerIdPageFrom(url: string, customerId: CustomerRefInput, limit: number, headers: Header[]): Promise<Payment[]> {
	const client: QueryClient = cloneDeep(EmptyQuery);

	client.payment.readPaymentByCustomerIdPageFrom = cloneDeep(CompleteQuery.payment.readPaymentByCustomerIdPageFrom);
	client.__operation = {
		name: "readPaymentByCustomerIdPageFrom",
		arguments: [
			{ argName: "$customerId", typeName: "CustomerRefInput!" },
			{ argName: "$limit", typeName: "Int!" }
		]
	};

	const gql: string = getQuery(client);
	const args = { customerId, limit };
	const result: GQLQueryResult = await executeQuery(url, "readPaymentByCustomerIdPageFrom", gql, args, headers);

	if (result.error != "") {
		throw new Error(result.error);
	}

	return result.query.payment.readPaymentByCustomerIdPageFrom.map(value => decodePayment(value));
}

export async function readPaymentByPage(url: string, start: number, limit: number, order: SortOrder[], headers: Header[]): Promise<Payment[]> {
	const client: QueryClient = cloneDeep(EmptyQuery);

	client.payment.readPaymentByPage = cloneDeep(CompleteQuery.payment.readPaymentByPage);
	client.__operation = {
		name: "readPaymentByPage",
		arguments: [
			{ argName: "$start", typeName: "Int!" },
			{ argName: "$limit", typeName: "Int!" },
			{ argName: "$order", typeName: "[SortOrder!]!" }
		]
	};

	const gql: string = getQuery(client);
	const args = { start, limit, order };
	const result: GQLQueryResult = await executeQuery(url, "readPaymentByPage", gql, args, headers);

	if (result.error != "") {
		throw new Error(result.error);
	}

	return result.query.payment.readPaymentByPage.map(value => decodePayment(value));
}

export async function readPaymentByPaymentId(url: string, paymentId: number, headers: Header[]): Promise<Payment | undefined> {
	const client: QueryClient = cloneDeep(EmptyQuery);

	client.payment.readPaymentByPaymentId = cloneDeep(CompleteQuery.payment.readPaymentByPaymentId);
	client.__operation = {
		name: "readPaymentByPaymentId",
		arguments: [
			{ argName: "$paymentId", typeName: "Int!" }
		]
	};

	const gql: string = getQuery(client);
	const args = { paymentId };
	const result: GQLQueryResult = await executeQuery(url, "readPaymentByPaymentId", gql, args, headers);

	if (result.error != "") {
		throw new Error(result.error);
	}

	if (!result.query.payment.readPaymentByPaymentId) {
		return undefined;
	}

	return decodePayment(result.query.payment.readPaymentByPaymentId);
}

export async function readPaymentByRentalIdPageAfter(url: string, rentalId: RentalRefInput, limit: number, headers: Header[]): Promise<Payment[]> {
	const client: QueryClient = cloneDeep(EmptyQuery);

	client.payment.readPaymentByRentalIdPageAfter = cloneDeep(CompleteQuery.payment.readPaymentByRentalIdPageAfter);
	client.__operation = {
		name: "readPaymentByRentalIdPageAfter",
		arguments: [
			{ argName: "$rentalId", typeName: "RentalRefInput!" },
			{ argName: "$limit", typeName: "Int!" }
		]
	};

	const gql: string = getQuery(client);
	const args = { rentalId, limit };
	const result: GQLQueryResult = await executeQuery(url, "readPaymentByRentalIdPageAfter", gql, args, headers);

	if (result.error != "") {
		throw new Error(result.error);
	}

	return result.query.payment.readPaymentByRentalIdPageAfter.map(value => decodePayment(value));
}

export async function readPaymentByRentalIdPageFrom(url: string, rentalId: RentalRefInput, limit: number, headers: Header[]): Promise<Payment[]> {
	const client: QueryClient = cloneDeep(EmptyQuery);

	client.payment.readPaymentByRentalIdPageFrom = cloneDeep(CompleteQuery.payment.readPaymentByRentalIdPageFrom);
	client.__operation = {
		name: "readPaymentByRentalIdPageFrom",
		arguments: [
			{ argName: "$rentalId", typeName: "RentalRefInput!" },
			{ argName: "$limit", typeName: "Int!" }
		]
	};

	const gql: string = getQuery(client);
	const args = { rentalId, limit };
	const result: GQLQueryResult = await executeQuery(url, "readPaymentByRentalIdPageFrom", gql, args, headers);

	if (result.error != "") {
		throw new Error(result.error);
	}

	return result.query.payment.readPaymentByRentalIdPageFrom.map(value => decodePayment(value));
}

export async function readPaymentByStaffIdPageAfter(url: string, staffId: StaffRefInput, limit: number, headers: Header[]): Promise<Payment[]> {
	const client: QueryClient = cloneDeep(EmptyQuery);

	client.payment.readPaymentByStaffIdPageAfter = cloneDeep(CompleteQuery.payment.readPaymentByStaffIdPageAfter);
	client.__operation = {
		name: "readPaymentByStaffIdPageAfter",
		arguments: [
			{ argName: "$staffId", typeName: "StaffRefInput!" },
			{ argName: "$limit", typeName: "Int!" }
		]
	};

	const gql: string = getQuery(client);
	const args = { staffId, limit };
	const result: GQLQueryResult = await executeQuery(url, "readPaymentByStaffIdPageAfter", gql, args, headers);

	if (result.error != "") {
		throw new Error(result.error);
	}

	return result.query.payment.readPaymentByStaffIdPageAfter.map(value => decodePayment(value));
}

export async function readPaymentByStaffIdPageFrom(url: string, staffId: StaffRefInput, limit: number, headers: Header[]): Promise<Payment[]> {
	const client: QueryClient = cloneDeep(EmptyQuery);

	client.payment.readPaymentByStaffIdPageFrom = cloneDeep(CompleteQuery.payment.readPaymentByStaffIdPageFrom);
	client.__operation = {
		name: "readPaymentByStaffIdPageFrom",
		arguments: [
			{ argName: "$staffId", typeName: "StaffRefInput!" },
			{ argName: "$limit", typeName: "Int!" }
		]
	};

	const gql: string = getQuery(client);
	const args = { staffId, limit };
	const result: GQLQueryResult = await executeQuery(url, "readPaymentByStaffIdPageFrom", gql, args, headers);

	if (result.error != "") {
		throw new Error(result.error);
	}

	return result.query.payment.readPaymentByStaffIdPageFrom.map(value => decodePayment(value));
}

export async function readPaymentCount(url: string, headers: Header[]): Promise<number> {
	const client: QueryClient = cloneDeep(EmptyQuery);

	client.payment.readPaymentCount = cloneDeep(CompleteQuery.payment.readPaymentCount);
	client.__operation = {
		name: "readPaymentCount",
		arguments: []
	};

	const gql: string = getQuery(client);
	const args = {};
	const result: GQLQueryResult = await executeQuery(url, "readPaymentCount", gql, args, headers);

	if (result.error != "") {
		throw new Error(result.error);
	}

	return result.query.payment.readPaymentCount;
}

export async function readRentalByCustomerIdPageAfter(url: string, customerId: CustomerRefInput, limit: number, headers: Header[]): Promise<Rental[]> {
	const client: QueryClient = cloneDeep(EmptyQuery);

	client.rental.readRentalByCustomerIdPageAfter = cloneDeep(CompleteQuery.rental.readRentalByCustomerIdPageAfter);
	client.__operation = {
		name: "readRentalByCustomerIdPageAfter",
		arguments: [
			{ argName: "$customerId", typeName: "CustomerRefInput!" },
			{ argName: "$limit", typeName: "Int!" }
		]
	};

	const gql: string = getQuery(client);
	const args = { customerId, limit };
	const result: GQLQueryResult = await executeQuery(url, "readRentalByCustomerIdPageAfter", gql, args, headers);

	if (result.error != "") {
		throw new Error(result.error);
	}

	return result.query.rental.readRentalByCustomerIdPageAfter.map(value => decodeRental(value));
}

export async function readRentalByCustomerIdPageFrom(url: string, customerId: CustomerRefInput, limit: number, headers: Header[]): Promise<Rental[]> {
	const client: QueryClient = cloneDeep(EmptyQuery);

	client.rental.readRentalByCustomerIdPageFrom = cloneDeep(CompleteQuery.rental.readRentalByCustomerIdPageFrom);
	client.__operation = {
		name: "readRentalByCustomerIdPageFrom",
		arguments: [
			{ argName: "$customerId", typeName: "CustomerRefInput!" },
			{ argName: "$limit", typeName: "Int!" }
		]
	};

	const gql: string = getQuery(client);
	const args = { customerId, limit };
	const result: GQLQueryResult = await executeQuery(url, "readRentalByCustomerIdPageFrom", gql, args, headers);

	if (result.error != "") {
		throw new Error(result.error);
	}

	return result.query.rental.readRentalByCustomerIdPageFrom.map(value => decodeRental(value));
}

export async function readRentalByInventoryIdPageAfter(url: string, inventoryId: InventoryRefInput, limit: number, headers: Header[]): Promise<Rental[]> {
	const client: QueryClient = cloneDeep(EmptyQuery);

	client.rental.readRentalByInventoryIdPageAfter = cloneDeep(CompleteQuery.rental.readRentalByInventoryIdPageAfter);
	client.__operation = {
		name: "readRentalByInventoryIdPageAfter",
		arguments: [
			{ argName: "$inventoryId", typeName: "InventoryRefInput!" },
			{ argName: "$limit", typeName: "Int!" }
		]
	};

	const gql: string = getQuery(client);
	const args = { inventoryId, limit };
	const result: GQLQueryResult = await executeQuery(url, "readRentalByInventoryIdPageAfter", gql, args, headers);

	if (result.error != "") {
		throw new Error(result.error);
	}

	return result.query.rental.readRentalByInventoryIdPageAfter.map(value => decodeRental(value));
}

export async function readRentalByInventoryIdPageFrom(url: string, inventoryId: InventoryRefInput, limit: number, headers: Header[]): Promise<Rental[]> {
	const client: QueryClient = cloneDeep(EmptyQuery);

	client.rental.readRentalByInventoryIdPageFrom = cloneDeep(CompleteQuery.rental.readRentalByInventoryIdPageFrom);
	client.__operation = {
		name: "readRentalByInventoryIdPageFrom",
		arguments: [
			{ argName: "$inventoryId", typeName: "InventoryRefInput!" },
			{ argName: "$limit", typeName: "Int!" }
		]
	};

	const gql: string = getQuery(client);
	const args = { inventoryId, limit };
	const result: GQLQueryResult = await executeQuery(url, "readRentalByInventoryIdPageFrom", gql, args, headers);

	if (result.error != "") {
		throw new Error(result.error);
	}

	return result.query.rental.readRentalByInventoryIdPageFrom.map(value => decodeRental(value));
}

export async function readRentalByPage(url: string, start: number, limit: number, order: SortOrder[], headers: Header[]): Promise<Rental[]> {
	const client: QueryClient = cloneDeep(EmptyQuery);

	client.rental.readRentalByPage = cloneDeep(CompleteQuery.rental.readRentalByPage);
	client.__operation = {
		name: "readRentalByPage",
		arguments: [
			{ argName: "$start", typeName: "Int!" },
			{ argName: "$limit", typeName: "Int!" },
			{ argName: "$order", typeName: "[SortOrder!]!" }
		]
	};

	const gql: string = getQuery(client);
	const args = { start, limit, order };
	const result: GQLQueryResult = await executeQuery(url, "readRentalByPage", gql, args, headers);

	if (result.error != "") {
		throw new Error(result.error);
	}

	return result.query.rental.readRentalByPage.map(value => decodeRental(value));
}

export async function readRentalByRentalId(url: string, rentalId: number, headers: Header[]): Promise<Rental | undefined> {
	const client: QueryClient = cloneDeep(EmptyQuery);

	client.rental.readRentalByRentalId = cloneDeep(CompleteQuery.rental.readRentalByRentalId);
	client.__operation = {
		name: "readRentalByRentalId",
		arguments: [
			{ argName: "$rentalId", typeName: "Int!" }
		]
	};

	const gql: string = getQuery(client);
	const args = { rentalId };
	const result: GQLQueryResult = await executeQuery(url, "readRentalByRentalId", gql, args, headers);

	if (result.error != "") {
		throw new Error(result.error);
	}

	if (!result.query.rental.readRentalByRentalId) {
		return undefined;
	}

	return decodeRental(result.query.rental.readRentalByRentalId);
}

export async function readRentalByStaffIdPageAfter(url: string, staffId: StaffRefInput, limit: number, headers: Header[]): Promise<Rental[]> {
	const client: QueryClient = cloneDeep(EmptyQuery);

	client.rental.readRentalByStaffIdPageAfter = cloneDeep(CompleteQuery.rental.readRentalByStaffIdPageAfter);
	client.__operation = {
		name: "readRentalByStaffIdPageAfter",
		arguments: [
			{ argName: "$staffId", typeName: "StaffRefInput!" },
			{ argName: "$limit", typeName: "Int!" }
		]
	};

	const gql: string = getQuery(client);
	const args = { staffId, limit };
	const result: GQLQueryResult = await executeQuery(url, "readRentalByStaffIdPageAfter", gql, args, headers);

	if (result.error != "") {
		throw new Error(result.error);
	}

	return result.query.rental.readRentalByStaffIdPageAfter.map(value => decodeRental(value));
}

export async function readRentalByStaffIdPageFrom(url: string, staffId: StaffRefInput, limit: number, headers: Header[]): Promise<Rental[]> {
	const client: QueryClient = cloneDeep(EmptyQuery);

	client.rental.readRentalByStaffIdPageFrom = cloneDeep(CompleteQuery.rental.readRentalByStaffIdPageFrom);
	client.__operation = {
		name: "readRentalByStaffIdPageFrom",
		arguments: [
			{ argName: "$staffId", typeName: "StaffRefInput!" },
			{ argName: "$limit", typeName: "Int!" }
		]
	};

	const gql: string = getQuery(client);
	const args = { staffId, limit };
	const result: GQLQueryResult = await executeQuery(url, "readRentalByStaffIdPageFrom", gql, args, headers);

	if (result.error != "") {
		throw new Error(result.error);
	}

	return result.query.rental.readRentalByStaffIdPageFrom.map(value => decodeRental(value));
}

export async function readRentalCount(url: string, headers: Header[]): Promise<number> {
	const client: QueryClient = cloneDeep(EmptyQuery);

	client.rental.readRentalCount = cloneDeep(CompleteQuery.rental.readRentalCount);
	client.__operation = {
		name: "readRentalCount",
		arguments: []
	};

	const gql: string = getQuery(client);
	const args = {};
	const result: GQLQueryResult = await executeQuery(url, "readRentalCount", gql, args, headers);

	if (result.error != "") {
		throw new Error(result.error);
	}

	return result.query.rental.readRentalCount;
}

export async function readSalesByFilmCategoryByPage(url: string, start: number, limit: number, order: SortOrder[], headers: Header[]): Promise<SalesByFilmCategory[]> {
	const client: QueryClient = cloneDeep(EmptyQuery);

	client.salesByFilmCategory.readSalesByFilmCategoryByPage = cloneDeep(CompleteQuery.salesByFilmCategory.readSalesByFilmCategoryByPage);
	client.__operation = {
		name: "readSalesByFilmCategoryByPage",
		arguments: [
			{ argName: "$start", typeName: "Int!" },
			{ argName: "$limit", typeName: "Int!" },
			{ argName: "$order", typeName: "[SortOrder!]!" }
		]
	};

	const gql: string = getQuery(client);
	const args = { start, limit, order };
	const result: GQLQueryResult = await executeQuery(url, "readSalesByFilmCategoryByPage", gql, args, headers);

	if (result.error != "") {
		throw new Error(result.error);
	}

	return result.query.salesByFilmCategory.readSalesByFilmCategoryByPage;
}

export async function readSalesByFilmCategoryCount(url: string, headers: Header[]): Promise<number> {
	const client: QueryClient = cloneDeep(EmptyQuery);

	client.salesByFilmCategory.readSalesByFilmCategoryCount = cloneDeep(CompleteQuery.salesByFilmCategory.readSalesByFilmCategoryCount);
	client.__operation = {
		name: "readSalesByFilmCategoryCount",
		arguments: []
	};

	const gql: string = getQuery(client);
	const args = {};
	const result: GQLQueryResult = await executeQuery(url, "readSalesByFilmCategoryCount", gql, args, headers);

	if (result.error != "") {
		throw new Error(result.error);
	}

	return result.query.salesByFilmCategory.readSalesByFilmCategoryCount;
}

export async function readSalesByStoreByPage(url: string, start: number, limit: number, order: SortOrder[], headers: Header[]): Promise<SalesByStore[]> {
	const client: QueryClient = cloneDeep(EmptyQuery);

	client.salesByStore.readSalesByStoreByPage = cloneDeep(CompleteQuery.salesByStore.readSalesByStoreByPage);
	client.__operation = {
		name: "readSalesByStoreByPage",
		arguments: [
			{ argName: "$start", typeName: "Int!" },
			{ argName: "$limit", typeName: "Int!" },
			{ argName: "$order", typeName: "[SortOrder!]!" }
		]
	};

	const gql: string = getQuery(client);
	const args = { start, limit, order };
	const result: GQLQueryResult = await executeQuery(url, "readSalesByStoreByPage", gql, args, headers);

	if (result.error != "") {
		throw new Error(result.error);
	}

	return result.query.salesByStore.readSalesByStoreByPage;
}

export async function readSalesByStoreCount(url: string, headers: Header[]): Promise<number> {
	const client: QueryClient = cloneDeep(EmptyQuery);

	client.salesByStore.readSalesByStoreCount = cloneDeep(CompleteQuery.salesByStore.readSalesByStoreCount);
	client.__operation = {
		name: "readSalesByStoreCount",
		arguments: []
	};

	const gql: string = getQuery(client);
	const args = {};
	const result: GQLQueryResult = await executeQuery(url, "readSalesByStoreCount", gql, args, headers);

	if (result.error != "") {
		throw new Error(result.error);
	}

	return result.query.salesByStore.readSalesByStoreCount;
}

export async function readStaffByAddressIdPageAfter(url: string, addressId: AddressRefInput, limit: number, headers: Header[]): Promise<Staff[]> {
	const client: QueryClient = cloneDeep(EmptyQuery);

	client.staff.readStaffByAddressIdPageAfter = cloneDeep(CompleteQuery.staff.readStaffByAddressIdPageAfter);
	client.__operation = {
		name: "readStaffByAddressIdPageAfter",
		arguments: [
			{ argName: "$addressId", typeName: "AddressRefInput!" },
			{ argName: "$limit", typeName: "Int!" }
		]
	};

	const gql: string = getQuery(client);
	const args = { addressId, limit };
	const result: GQLQueryResult = await executeQuery(url, "readStaffByAddressIdPageAfter", gql, args, headers);

	if (result.error != "") {
		throw new Error(result.error);
	}

	return result.query.staff.readStaffByAddressIdPageAfter.map(value => decodeStaff(value));
}

export async function readStaffByAddressIdPageFrom(url: string, addressId: AddressRefInput, limit: number, headers: Header[]): Promise<Staff[]> {
	const client: QueryClient = cloneDeep(EmptyQuery);

	client.staff.readStaffByAddressIdPageFrom = cloneDeep(CompleteQuery.staff.readStaffByAddressIdPageFrom);
	client.__operation = {
		name: "readStaffByAddressIdPageFrom",
		arguments: [
			{ argName: "$addressId", typeName: "AddressRefInput!" },
			{ argName: "$limit", typeName: "Int!" }
		]
	};

	const gql: string = getQuery(client);
	const args = { addressId, limit };
	const result: GQLQueryResult = await executeQuery(url, "readStaffByAddressIdPageFrom", gql, args, headers);

	if (result.error != "") {
		throw new Error(result.error);
	}

	return result.query.staff.readStaffByAddressIdPageFrom.map(value => decodeStaff(value));
}

export async function readStaffByPage(url: string, start: number, limit: number, order: SortOrder[], headers: Header[]): Promise<Staff[]> {
	const client: QueryClient = cloneDeep(EmptyQuery);

	client.staff.readStaffByPage = cloneDeep(CompleteQuery.staff.readStaffByPage);
	client.__operation = {
		name: "readStaffByPage",
		arguments: [
			{ argName: "$start", typeName: "Int!" },
			{ argName: "$limit", typeName: "Int!" },
			{ argName: "$order", typeName: "[SortOrder!]!" }
		]
	};

	const gql: string = getQuery(client);
	const args = { start, limit, order };
	const result: GQLQueryResult = await executeQuery(url, "readStaffByPage", gql, args, headers);

	if (result.error != "") {
		throw new Error(result.error);
	}

	return result.query.staff.readStaffByPage.map(value => decodeStaff(value));
}

export async function readStaffByStaffId(url: string, staffId: number, headers: Header[]): Promise<Staff | undefined> {
	const client: QueryClient = cloneDeep(EmptyQuery);

	client.staff.readStaffByStaffId = cloneDeep(CompleteQuery.staff.readStaffByStaffId);
	client.__operation = {
		name: "readStaffByStaffId",
		arguments: [
			{ argName: "$staffId", typeName: "Int!" }
		]
	};

	const gql: string = getQuery(client);
	const args = { staffId };
	const result: GQLQueryResult = await executeQuery(url, "readStaffByStaffId", gql, args, headers);

	if (result.error != "") {
		throw new Error(result.error);
	}

	if (!result.query.staff.readStaffByStaffId) {
		return undefined;
	}

	return decodeStaff(result.query.staff.readStaffByStaffId);
}

export async function readStaffByStoreIdPageAfter(url: string, storeId: StoreRefInput, limit: number, headers: Header[]): Promise<Staff[]> {
	const client: QueryClient = cloneDeep(EmptyQuery);

	client.staff.readStaffByStoreIdPageAfter = cloneDeep(CompleteQuery.staff.readStaffByStoreIdPageAfter);
	client.__operation = {
		name: "readStaffByStoreIdPageAfter",
		arguments: [
			{ argName: "$storeId", typeName: "StoreRefInput!" },
			{ argName: "$limit", typeName: "Int!" }
		]
	};

	const gql: string = getQuery(client);
	const args = { storeId, limit };
	const result: GQLQueryResult = await executeQuery(url, "readStaffByStoreIdPageAfter", gql, args, headers);

	if (result.error != "") {
		throw new Error(result.error);
	}

	return result.query.staff.readStaffByStoreIdPageAfter.map(value => decodeStaff(value));
}

export async function readStaffByStoreIdPageFrom(url: string, storeId: StoreRefInput, limit: number, headers: Header[]): Promise<Staff[]> {
	const client: QueryClient = cloneDeep(EmptyQuery);

	client.staff.readStaffByStoreIdPageFrom = cloneDeep(CompleteQuery.staff.readStaffByStoreIdPageFrom);
	client.__operation = {
		name: "readStaffByStoreIdPageFrom",
		arguments: [
			{ argName: "$storeId", typeName: "StoreRefInput!" },
			{ argName: "$limit", typeName: "Int!" }
		]
	};

	const gql: string = getQuery(client);
	const args = { storeId, limit };
	const result: GQLQueryResult = await executeQuery(url, "readStaffByStoreIdPageFrom", gql, args, headers);

	if (result.error != "") {
		throw new Error(result.error);
	}

	return result.query.staff.readStaffByStoreIdPageFrom.map(value => decodeStaff(value));
}

export async function readStaffCount(url: string, headers: Header[]): Promise<number> {
	const client: QueryClient = cloneDeep(EmptyQuery);

	client.staff.readStaffCount = cloneDeep(CompleteQuery.staff.readStaffCount);
	client.__operation = {
		name: "readStaffCount",
		arguments: []
	};

	const gql: string = getQuery(client);
	const args = {};
	const result: GQLQueryResult = await executeQuery(url, "readStaffCount", gql, args, headers);

	if (result.error != "") {
		throw new Error(result.error);
	}

	return result.query.staff.readStaffCount;
}

export async function readStaffListByPage(url: string, start: number, limit: number, order: SortOrder[], headers: Header[]): Promise<StaffList[]> {
	const client: QueryClient = cloneDeep(EmptyQuery);

	client.staffList.readStaffListByPage = cloneDeep(CompleteQuery.staffList.readStaffListByPage);
	client.__operation = {
		name: "readStaffListByPage",
		arguments: [
			{ argName: "$start", typeName: "Int!" },
			{ argName: "$limit", typeName: "Int!" },
			{ argName: "$order", typeName: "[SortOrder!]!" }
		]
	};

	const gql: string = getQuery(client);
	const args = { start, limit, order };
	const result: GQLQueryResult = await executeQuery(url, "readStaffListByPage", gql, args, headers);

	if (result.error != "") {
		throw new Error(result.error);
	}

	return result.query.staffList.readStaffListByPage;
}

export async function readStaffListCount(url: string, headers: Header[]): Promise<number> {
	const client: QueryClient = cloneDeep(EmptyQuery);

	client.staffList.readStaffListCount = cloneDeep(CompleteQuery.staffList.readStaffListCount);
	client.__operation = {
		name: "readStaffListCount",
		arguments: []
	};

	const gql: string = getQuery(client);
	const args = {};
	const result: GQLQueryResult = await executeQuery(url, "readStaffListCount", gql, args, headers);

	if (result.error != "") {
		throw new Error(result.error);
	}

	return result.query.staffList.readStaffListCount;
}

export async function readStoreByAddressIdPageAfter(url: string, addressId: AddressRefInput, limit: number, headers: Header[]): Promise<Store[]> {
	const client: QueryClient = cloneDeep(EmptyQuery);

	client.store.readStoreByAddressIdPageAfter = cloneDeep(CompleteQuery.store.readStoreByAddressIdPageAfter);
	client.__operation = {
		name: "readStoreByAddressIdPageAfter",
		arguments: [
			{ argName: "$addressId", typeName: "AddressRefInput!" },
			{ argName: "$limit", typeName: "Int!" }
		]
	};

	const gql: string = getQuery(client);
	const args = { addressId, limit };
	const result: GQLQueryResult = await executeQuery(url, "readStoreByAddressIdPageAfter", gql, args, headers);

	if (result.error != "") {
		throw new Error(result.error);
	}

	return result.query.store.readStoreByAddressIdPageAfter.map(value => decodeStore(value));
}

export async function readStoreByAddressIdPageFrom(url: string, addressId: AddressRefInput, limit: number, headers: Header[]): Promise<Store[]> {
	const client: QueryClient = cloneDeep(EmptyQuery);

	client.store.readStoreByAddressIdPageFrom = cloneDeep(CompleteQuery.store.readStoreByAddressIdPageFrom);
	client.__operation = {
		name: "readStoreByAddressIdPageFrom",
		arguments: [
			{ argName: "$addressId", typeName: "AddressRefInput!" },
			{ argName: "$limit", typeName: "Int!" }
		]
	};

	const gql: string = getQuery(client);
	const args = { addressId, limit };
	const result: GQLQueryResult = await executeQuery(url, "readStoreByAddressIdPageFrom", gql, args, headers);

	if (result.error != "") {
		throw new Error(result.error);
	}

	return result.query.store.readStoreByAddressIdPageFrom.map(value => decodeStore(value));
}

export async function readStoreByManagerStaffId(url: string, managerStaffId: StaffRefInput, headers: Header[]): Promise<Store | undefined> {
	const client: QueryClient = cloneDeep(EmptyQuery);

	client.store.readStoreByManagerStaffId = cloneDeep(CompleteQuery.store.readStoreByManagerStaffId);
	client.__operation = {
		name: "readStoreByManagerStaffId",
		arguments: [
			{ argName: "$managerStaffId", typeName: "StaffRefInput!" }
		]
	};

	const gql: string = getQuery(client);
	const args = { managerStaffId };
	const result: GQLQueryResult = await executeQuery(url, "readStoreByManagerStaffId", gql, args, headers);

	if (result.error != "") {
		throw new Error(result.error);
	}

	if (!result.query.store.readStoreByManagerStaffId) {
		return undefined;
	}

	return decodeStore(result.query.store.readStoreByManagerStaffId);
}

export async function readStoreByPage(url: string, start: number, limit: number, order: SortOrder[], headers: Header[]): Promise<Store[]> {
	const client: QueryClient = cloneDeep(EmptyQuery);

	client.store.readStoreByPage = cloneDeep(CompleteQuery.store.readStoreByPage);
	client.__operation = {
		name: "readStoreByPage",
		arguments: [
			{ argName: "$start", typeName: "Int!" },
			{ argName: "$limit", typeName: "Int!" },
			{ argName: "$order", typeName: "[SortOrder!]!" }
		]
	};

	const gql: string = getQuery(client);
	const args = { start, limit, order };
	const result: GQLQueryResult = await executeQuery(url, "readStoreByPage", gql, args, headers);

	if (result.error != "") {
		throw new Error(result.error);
	}

	return result.query.store.readStoreByPage.map(value => decodeStore(value));
}

export async function readStoreByStoreId(url: string, storeId: number, headers: Header[]): Promise<Store | undefined> {
	const client: QueryClient = cloneDeep(EmptyQuery);

	client.store.readStoreByStoreId = cloneDeep(CompleteQuery.store.readStoreByStoreId);
	client.__operation = {
		name: "readStoreByStoreId",
		arguments: [
			{ argName: "$storeId", typeName: "Int!" }
		]
	};

	const gql: string = getQuery(client);
	const args = { storeId };
	const result: GQLQueryResult = await executeQuery(url, "readStoreByStoreId", gql, args, headers);

	if (result.error != "") {
		throw new Error(result.error);
	}

	if (!result.query.store.readStoreByStoreId) {
		return undefined;
	}

	return decodeStore(result.query.store.readStoreByStoreId);
}

export async function readStoreCount(url: string, headers: Header[]): Promise<number> {
	const client: QueryClient = cloneDeep(EmptyQuery);

	client.store.readStoreCount = cloneDeep(CompleteQuery.store.readStoreCount);
	client.__operation = {
		name: "readStoreCount",
		arguments: []
	};

	const gql: string = getQuery(client);
	const args = {};
	const result: GQLQueryResult = await executeQuery(url, "readStoreCount", gql, args, headers);

	if (result.error != "") {
		throw new Error(result.error);
	}

	return result.query.store.readStoreCount;
}

export async function updateActor(url: string, actor: ActorInput, headers: Header[]): Promise<Actor | undefined> {
	const client: MutationClient = cloneDeep(EmptyMutation);

	client.actor.updateActor = cloneDeep(CompleteMutation.actor.updateActor);
	client.__operation = {
		name: "updateActor",
		arguments: [
			{ argName: "$actor", typeName: "ActorInput!" }
		]
	};

	const gql: string = getMutation(client);
	const args = { actor: encodeActorInput(actor) };
	const result: GQLMutationResult = await executeMutation(url, "updateActor", gql, args, headers);

	if (result.error != "") {
		throw new Error(result.error);
	}

	if (!result.mutation.actor.updateActor) {
		return undefined;
	}

	return decodeActor(result.mutation.actor.updateActor);
}

export async function updateAddress(url: string, address: AddressInput, headers: Header[]): Promise<Address | undefined> {
	const client: MutationClient = cloneDeep(EmptyMutation);

	client.address.updateAddress = cloneDeep(CompleteMutation.address.updateAddress);
	client.__operation = {
		name: "updateAddress",
		arguments: [
			{ argName: "$address", typeName: "AddressInput!" }
		]
	};

	const gql: string = getMutation(client);
	const args = { address: encodeAddressInput(address) };
	const result: GQLMutationResult = await executeMutation(url, "updateAddress", gql, args, headers);

	if (result.error != "") {
		throw new Error(result.error);
	}

	if (!result.mutation.address.updateAddress) {
		return undefined;
	}

	return decodeAddress(result.mutation.address.updateAddress);
}

export async function updateCategory(url: string, category: CategoryInput, headers: Header[]): Promise<Category | undefined> {
	const client: MutationClient = cloneDeep(EmptyMutation);

	client.category.updateCategory = cloneDeep(CompleteMutation.category.updateCategory);
	client.__operation = {
		name: "updateCategory",
		arguments: [
			{ argName: "$category", typeName: "CategoryInput!" }
		]
	};

	const gql: string = getMutation(client);
	const args = { category: encodeCategoryInput(category) };
	const result: GQLMutationResult = await executeMutation(url, "updateCategory", gql, args, headers);

	if (result.error != "") {
		throw new Error(result.error);
	}

	if (!result.mutation.category.updateCategory) {
		return undefined;
	}

	return decodeCategory(result.mutation.category.updateCategory);
}

export async function updateCity(url: string, city: CityInput, headers: Header[]): Promise<City | undefined> {
	const client: MutationClient = cloneDeep(EmptyMutation);

	client.city.updateCity = cloneDeep(CompleteMutation.city.updateCity);
	client.__operation = {
		name: "updateCity",
		arguments: [
			{ argName: "$city", typeName: "CityInput!" }
		]
	};

	const gql: string = getMutation(client);
	const args = { city: encodeCityInput(city) };
	const result: GQLMutationResult = await executeMutation(url, "updateCity", gql, args, headers);

	if (result.error != "") {
		throw new Error(result.error);
	}

	if (!result.mutation.city.updateCity) {
		return undefined;
	}

	return decodeCity(result.mutation.city.updateCity);
}

export async function updateCountry(url: string, country: CountryInput, headers: Header[]): Promise<Country | undefined> {
	const client: MutationClient = cloneDeep(EmptyMutation);

	client.country.updateCountry = cloneDeep(CompleteMutation.country.updateCountry);
	client.__operation = {
		name: "updateCountry",
		arguments: [
			{ argName: "$country", typeName: "CountryInput!" }
		]
	};

	const gql: string = getMutation(client);
	const args = { country: encodeCountryInput(country) };
	const result: GQLMutationResult = await executeMutation(url, "updateCountry", gql, args, headers);

	if (result.error != "") {
		throw new Error(result.error);
	}

	if (!result.mutation.country.updateCountry) {
		return undefined;
	}

	return decodeCountry(result.mutation.country.updateCountry);
}

export async function updateCustomer(url: string, customer: CustomerInput, headers: Header[]): Promise<Customer | undefined> {
	const client: MutationClient = cloneDeep(EmptyMutation);

	client.customer.updateCustomer = cloneDeep(CompleteMutation.customer.updateCustomer);
	client.__operation = {
		name: "updateCustomer",
		arguments: [
			{ argName: "$customer", typeName: "CustomerInput!" }
		]
	};

	const gql: string = getMutation(client);
	const args = { customer: encodeCustomerInput(customer) };
	const result: GQLMutationResult = await executeMutation(url, "updateCustomer", gql, args, headers);

	if (result.error != "") {
		throw new Error(result.error);
	}

	if (!result.mutation.customer.updateCustomer) {
		return undefined;
	}

	return decodeCustomer(result.mutation.customer.updateCustomer);
}

export async function updateFilm(url: string, film: FilmInput, headers: Header[]): Promise<Film | undefined> {
	const client: MutationClient = cloneDeep(EmptyMutation);

	client.film.updateFilm = cloneDeep(CompleteMutation.film.updateFilm);
	client.__operation = {
		name: "updateFilm",
		arguments: [
			{ argName: "$film", typeName: "FilmInput!" }
		]
	};

	const gql: string = getMutation(client);
	const args = { film: encodeFilmInput(film) };
	const result: GQLMutationResult = await executeMutation(url, "updateFilm", gql, args, headers);

	if (result.error != "") {
		throw new Error(result.error);
	}

	if (!result.mutation.film.updateFilm) {
		return undefined;
	}

	return decodeFilm(result.mutation.film.updateFilm);
}

export async function updateFilmActor(url: string, filmActor: FilmActorInput, headers: Header[]): Promise<FilmActor | undefined> {
	const client: MutationClient = cloneDeep(EmptyMutation);

	client.filmActor.updateFilmActor = cloneDeep(CompleteMutation.filmActor.updateFilmActor);
	client.__operation = {
		name: "updateFilmActor",
		arguments: [
			{ argName: "$filmActor", typeName: "FilmActorInput!" }
		]
	};

	const gql: string = getMutation(client);
	const args = { filmActor: encodeFilmActorInput(filmActor) };
	const result: GQLMutationResult = await executeMutation(url, "updateFilmActor", gql, args, headers);

	if (result.error != "") {
		throw new Error(result.error);
	}

	if (!result.mutation.filmActor.updateFilmActor) {
		return undefined;
	}

	return decodeFilmActor(result.mutation.filmActor.updateFilmActor);
}

export async function updateFilmCategory(url: string, filmCategory: FilmCategoryInput, headers: Header[]): Promise<FilmCategory | undefined> {
	const client: MutationClient = cloneDeep(EmptyMutation);

	client.filmCategory.updateFilmCategory = cloneDeep(CompleteMutation.filmCategory.updateFilmCategory);
	client.__operation = {
		name: "updateFilmCategory",
		arguments: [
			{ argName: "$filmCategory", typeName: "FilmCategoryInput!" }
		]
	};

	const gql: string = getMutation(client);
	const args = { filmCategory: encodeFilmCategoryInput(filmCategory) };
	const result: GQLMutationResult = await executeMutation(url, "updateFilmCategory", gql, args, headers);

	if (result.error != "") {
		throw new Error(result.error);
	}

	if (!result.mutation.filmCategory.updateFilmCategory) {
		return undefined;
	}

	return decodeFilmCategory(result.mutation.filmCategory.updateFilmCategory);
}

export async function updateFilmText(url: string, filmText: FilmTextInput, headers: Header[]): Promise<FilmText | undefined> {
	const client: MutationClient = cloneDeep(EmptyMutation);

	client.filmText.updateFilmText = cloneDeep(CompleteMutation.filmText.updateFilmText);
	client.__operation = {
		name: "updateFilmText",
		arguments: [
			{ argName: "$filmText", typeName: "FilmTextInput!" }
		]
	};

	const gql: string = getMutation(client);
	const args = { filmText: encodeFilmTextInput(filmText) };
	const result: GQLMutationResult = await executeMutation(url, "updateFilmText", gql, args, headers);

	if (result.error != "") {
		throw new Error(result.error);
	}

	if (!result.mutation.filmText.updateFilmText) {
		return undefined;
	}

	return decodeFilmText(result.mutation.filmText.updateFilmText);
}

export async function updateInventory(url: string, inventory: InventoryInput, headers: Header[]): Promise<Inventory | undefined> {
	const client: MutationClient = cloneDeep(EmptyMutation);

	client.inventory.updateInventory = cloneDeep(CompleteMutation.inventory.updateInventory);
	client.__operation = {
		name: "updateInventory",
		arguments: [
			{ argName: "$inventory", typeName: "InventoryInput!" }
		]
	};

	const gql: string = getMutation(client);
	const args = { inventory: encodeInventoryInput(inventory) };
	const result: GQLMutationResult = await executeMutation(url, "updateInventory", gql, args, headers);

	if (result.error != "") {
		throw new Error(result.error);
	}

	if (!result.mutation.inventory.updateInventory) {
		return undefined;
	}

	return decodeInventory(result.mutation.inventory.updateInventory);
}

export async function updateLanguage(url: string, language: LanguageInput, headers: Header[]): Promise<Language | undefined> {
	const client: MutationClient = cloneDeep(EmptyMutation);

	client.language.updateLanguage = cloneDeep(CompleteMutation.language.updateLanguage);
	client.__operation = {
		name: "updateLanguage",
		arguments: [
			{ argName: "$language", typeName: "LanguageInput!" }
		]
	};

	const gql: string = getMutation(client);
	const args = { language: encodeLanguageInput(language) };
	const result: GQLMutationResult = await executeMutation(url, "updateLanguage", gql, args, headers);

	if (result.error != "") {
		throw new Error(result.error);
	}

	if (!result.mutation.language.updateLanguage) {
		return undefined;
	}

	return decodeLanguage(result.mutation.language.updateLanguage);
}

export async function updatePayment(url: string, payment: PaymentInput, headers: Header[]): Promise<Payment | undefined> {
	const client: MutationClient = cloneDeep(EmptyMutation);

	client.payment.updatePayment = cloneDeep(CompleteMutation.payment.updatePayment);
	client.__operation = {
		name: "updatePayment",
		arguments: [
			{ argName: "$payment", typeName: "PaymentInput!" }
		]
	};

	const gql: string = getMutation(client);
	const args = { payment: encodePaymentInput(payment) };
	const result: GQLMutationResult = await executeMutation(url, "updatePayment", gql, args, headers);

	if (result.error != "") {
		throw new Error(result.error);
	}

	if (!result.mutation.payment.updatePayment) {
		return undefined;
	}

	return decodePayment(result.mutation.payment.updatePayment);
}

export async function updateRental(url: string, rental: RentalInput, headers: Header[]): Promise<Rental | undefined> {
	const client: MutationClient = cloneDeep(EmptyMutation);

	client.rental.updateRental = cloneDeep(CompleteMutation.rental.updateRental);
	client.__operation = {
		name: "updateRental",
		arguments: [
			{ argName: "$rental", typeName: "RentalInput!" }
		]
	};

	const gql: string = getMutation(client);
	const args = { rental: encodeRentalInput(rental) };
	const result: GQLMutationResult = await executeMutation(url, "updateRental", gql, args, headers);

	if (result.error != "") {
		throw new Error(result.error);
	}

	if (!result.mutation.rental.updateRental) {
		return undefined;
	}

	return decodeRental(result.mutation.rental.updateRental);
}

export async function updateStaff(url: string, staff: StaffInput, headers: Header[]): Promise<Staff | undefined> {
	const client: MutationClient = cloneDeep(EmptyMutation);

	client.staff.updateStaff = cloneDeep(CompleteMutation.staff.updateStaff);
	client.__operation = {
		name: "updateStaff",
		arguments: [
			{ argName: "$staff", typeName: "StaffInput!" }
		]
	};

	const gql: string = getMutation(client);
	const args = { staff: encodeStaffInput(staff) };
	const result: GQLMutationResult = await executeMutation(url, "updateStaff", gql, args, headers);

	if (result.error != "") {
		throw new Error(result.error);
	}

	if (!result.mutation.staff.updateStaff) {
		return undefined;
	}

	return decodeStaff(result.mutation.staff.updateStaff);
}

export async function updateStore(url: string, store: StoreInput, headers: Header[]): Promise<Store | undefined> {
	const client: MutationClient = cloneDeep(EmptyMutation);

	client.store.updateStore = cloneDeep(CompleteMutation.store.updateStore);
	client.__operation = {
		name: "updateStore",
		arguments: [
			{ argName: "$store", typeName: "StoreInput!" }
		]
	};

	const gql: string = getMutation(client);
	const args = { store: encodeStoreInput(store) };
	const result: GQLMutationResult = await executeMutation(url, "updateStore", gql, args, headers);

	if (result.error != "") {
		throw new Error(result.error);
	}

	if (!result.mutation.store.updateStore) {
		return undefined;
	}

	return decodeStore(result.mutation.store.updateStore);
}

