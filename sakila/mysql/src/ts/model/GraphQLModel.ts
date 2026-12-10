import { GraphQLBlob } from '../scalars/CustomScalars.js';
import { GraphQLDateTime } from 'graphql-scalars';
import { GraphQLTimestamp } from 'graphql-scalars';
import { GraphQLYear } from '../scalars/CustomScalars.js';

export enum SubscriptionAction {
	created = 'created',
	deleted = 'deleted',
	updated = 'updated'
}

// types

export type Actor = {
	actorId: number;
	firstName: string;
	lastName: string;
	lastUpdate: Date;
	filmActor: FilmActor[];
}

export type ActorInfo = {
	actorId: number;
	firstName: string;
	lastName: string;
	filmInfo?: string;
}

export type Address = {
	addressId: number;
	address: string;
	address2?: string;
	district: string;
	postalCode?: string;
	phone: string;
	lastUpdate: Date;
	cityId: City;
	customer: Customer[];
	staff: Staff[];
	store: Store[];
}

export type Category = {
	categoryId: number;
	name: string;
	lastUpdate: Date;
	filmCategory: FilmCategory[];
}

export type City = {
	cityId: number;
	city: string;
	lastUpdate: Date;
	address: Address[];
	countryId: Country;
}

export type Country = {
	countryId: number;
	country: string;
	lastUpdate: Date;
	city: City[];
}

export type Customer = {
	customerId: number;
	firstName: string;
	lastName: string;
	email?: string;
	active: number;
	createDate: Date;
	lastUpdate?: Date;
	addressId: Address;
	storeId: Store;
	payment: Payment[];
	rental: Rental[];
}

export type CustomerList = {
	id: number;
	name?: string;
	address: string;
	zipCode?: string;
	phone: string;
	city: string;
	country: string;
	notes: string;
	sid: number;
}

export type EntitySubscriptionPayload = {
	entity: string;
	action: SubscriptionAction;
	data: SubscriptionData;
}

export type Film = {
	filmId: number;
	title: string;
	description?: string;
	releaseYear?: number;
	rentalDuration: number;
	rentalRate: number;
	length?: number;
	replacementCost: number;
	rating?: string;
	specialFeatures?: string[];
	lastUpdate: Date;
	originalLanguageId?: Language;
	languageId: Language;
	filmActor: FilmActor[];
	filmCategory: FilmCategory[];
	inventory: Inventory[];
}

export type FilmActor = {
	lastUpdate: Date;
	actorId: Actor;
	filmId: Film;
}

export type FilmCategory = {
	lastUpdate: Date;
	filmId: Film;
	categoryId: Category;
}

export type FilmList = {
	fid?: number;
	title?: string;
	description?: string;
	category: string;
	price?: number;
	length?: number;
	rating?: string;
	actors?: string;
}

export type FilmText = {
	filmId: number;
	title: string;
	description?: string;
}

export type Inventory = {
	inventoryId: number;
	lastUpdate: Date;
	storeId: Store;
	filmId: Film;
	rental: Rental[];
}

export type Language = {
	languageId: number;
	name: string;
	lastUpdate: Date;
	film?: Film[];
}

export type NicerButSlowerFilmList = {
	fid?: number;
	title?: string;
	description?: string;
	category: string;
	price?: number;
	length?: number;
	rating?: string;
	actors?: string;
}

export type Payment = {
	paymentId: number;
	amount: number;
	paymentDate: Date;
	lastUpdate?: Date;
	customerId: Customer;
	rentalId?: Rental;
	staffId: Staff;
}

export type Rental = {
	rentalId: number;
	rentalDate: Date;
	returnDate?: Date;
	lastUpdate: Date;
	payment?: Payment[];
	customerId: Customer;
	inventoryId: Inventory;
	staffId: Staff;
}

export type SalesByFilmCategory = {
	category: string;
	totalSales?: number;
}

export type SalesByStore = {
	store?: string;
	manager?: string;
	totalSales?: number;
}

export type Staff = {
	staffId: number;
	firstName: string;
	lastName: string;
	picture?: any;
	email?: string;
	active: number;
	username: string;
	password?: string;
	lastUpdate: Date;
	payment: Payment[];
	rental: Rental[];
	addressId: Address;
	storeId: Store;
	managerStore?: Store;
}

export type StaffList = {
	id: number;
	name?: string;
	address: string;
	zipCode?: string;
	phone: string;
	city: string;
	country: string;
	sid: number;
}

export type Store = {
	storeId: number;
	lastUpdate: Date;
	customer: Customer[];
	inventory: Inventory[];
	staff: Staff[];
	managerStaffId?: Staff;
	addressId: Address;
}

export type SubscriptionEntityDelete = {
	entity: string;
	rowsDeleted: number;
}

// input types

export type ActorFilmActorInput = {
	lastUpdate: Date;
	filmId: FilmRefInput;
}

export type ActorInfoInput = {
	actorId: number;
	firstName: string;
	lastName: string;
	filmInfo?: string;
}

export type ActorInput = {
	actorId?: number;
	firstName: string;
	lastName: string;
	lastUpdate: Date;
	filmActor: ActorFilmActorInput[];
}

export type ActorRefInput = {
	actorId: number;
}

export type AddressCustomerInput = {
	customerId?: number;
	firstName: string;
	lastName: string;
	email?: string;
	active: number;
	createDate: Date;
	lastUpdate?: Date;
	storeId: StoreRefInput;
	payment: CustomerPaymentInput[];
	rental: CustomerRentalInput[];
}

export type AddressInput = {
	addressId?: number;
	address: string;
	address2?: string;
	district: string;
	postalCode?: string;
	phone: string;
	lastUpdate: Date;
	cityId: CityRefInput;
	customer: AddressCustomerInput[];
	staff: AddressStaffInput[];
	store: AddressStoreInput[];
}

export type AddressRefInput = {
	addressId: number;
}

export type AddressStaffInput = {
	staffId?: number;
	firstName: string;
	lastName: string;
	picture?: any;
	email?: string;
	active: number;
	username: string;
	password?: string;
	lastUpdate: Date;
	payment: StaffPaymentInput[];
	rental: StaffRentalInput[];
	storeId: StoreRefInput;
}

export type AddressStoreInput = {
	storeId?: number;
	lastUpdate: Date;
	customer: StoreCustomerInput[];
	inventory: StoreInventoryInput[];
	staff: StoreStaffInput[];
	managerStaffId?: StaffRefInput;
}

export type CategoryFilmCategoryInput = {
	lastUpdate: Date;
	filmId: FilmRefInput;
}

export type CategoryInput = {
	categoryId?: number;
	name: string;
	lastUpdate: Date;
	filmCategory: CategoryFilmCategoryInput[];
}

export type CategoryRefInput = {
	categoryId: number;
}

export type CityAddressInput = {
	addressId?: number;
	address: string;
	address2?: string;
	district: string;
	postalCode?: string;
	phone: string;
	lastUpdate: Date;
	customer: AddressCustomerInput[];
	staff: AddressStaffInput[];
	store: AddressStoreInput[];
}

export type CityInput = {
	cityId?: number;
	city: string;
	lastUpdate: Date;
	address: CityAddressInput[];
	countryId: CountryRefInput;
}

export type CityRefInput = {
	cityId: number;
}

export type CountryCityInput = {
	cityId?: number;
	city: string;
	lastUpdate: Date;
	address: CityAddressInput[];
}

export type CountryInput = {
	countryId?: number;
	country: string;
	lastUpdate: Date;
	city: CountryCityInput[];
}

export type CountryRefInput = {
	countryId: number;
}

export type CustomerInput = {
	customerId?: number;
	firstName: string;
	lastName: string;
	email?: string;
	active: number;
	createDate: Date;
	lastUpdate?: Date;
	addressId: AddressRefInput;
	storeId: StoreRefInput;
	payment: CustomerPaymentInput[];
	rental: CustomerRentalInput[];
}

export type CustomerListInput = {
	id: number;
	name?: string;
	address: string;
	zipCode?: string;
	phone: string;
	city: string;
	country: string;
	notes: string;
	sid: number;
}

export type CustomerPaymentInput = {
	paymentId?: number;
	amount: number;
	paymentDate: Date;
	lastUpdate?: Date;
	rentalId?: RentalRefInput;
	staffId: StaffRefInput;
}

export type CustomerRefInput = {
	customerId: number;
}

export type CustomerRentalInput = {
	rentalId?: number;
	rentalDate: Date;
	returnDate?: Date;
	lastUpdate: Date;
	payment?: RentalPaymentInput[];
	inventoryId: InventoryRefInput;
	staffId: StaffRefInput;
}

export type FilmActorInput = {
	lastUpdate: Date;
	actorId: ActorRefInput;
	filmId: FilmRefInput;
}

export type FilmCategoryInput = {
	lastUpdate: Date;
	filmId: FilmRefInput;
	categoryId: CategoryRefInput;
}

export type FilmFilmActorInput = {
	lastUpdate: Date;
	actorId: ActorRefInput;
}

export type FilmFilmCategoryInput = {
	lastUpdate: Date;
	categoryId: CategoryRefInput;
}

export type FilmInput = {
	filmId?: number;
	title: string;
	description?: string;
	releaseYear?: number;
	rentalDuration: number;
	rentalRate: number;
	length?: number;
	replacementCost: number;
	rating?: string;
	specialFeatures?: string[];
	lastUpdate: Date;
	originalLanguageId?: LanguageRefInput;
	languageId: LanguageRefInput;
	filmActor: FilmFilmActorInput[];
	filmCategory: FilmFilmCategoryInput[];
	inventory: FilmInventoryInput[];
}

export type FilmInventoryInput = {
	inventoryId?: number;
	lastUpdate: Date;
	storeId: StoreRefInput;
	rental: InventoryRentalInput[];
}

export type FilmListInput = {
	fid?: number;
	title?: string;
	description?: string;
	category: string;
	price?: number;
	length?: number;
	rating?: string;
	actors?: string;
}

export type FilmRefInput = {
	filmId: number;
}

export type FilmTextInput = {
	filmId: number;
	title: string;
	description?: string;
}

export type InventoryInput = {
	inventoryId?: number;
	lastUpdate: Date;
	storeId: StoreRefInput;
	filmId: FilmRefInput;
	rental: InventoryRentalInput[];
}

export type InventoryRefInput = {
	inventoryId: number;
}

export type InventoryRentalInput = {
	rentalId?: number;
	rentalDate: Date;
	returnDate?: Date;
	lastUpdate: Date;
	payment?: RentalPaymentInput[];
	customerId: CustomerRefInput;
	staffId: StaffRefInput;
}

export type LanguageFilmInput = {
	filmId?: number;
	title: string;
	description?: string;
	releaseYear?: number;
	rentalDuration: number;
	rentalRate: number;
	length?: number;
	replacementCost: number;
	rating?: string;
	specialFeatures?: string[];
	lastUpdate: Date;
	filmActor: FilmFilmActorInput[];
	filmCategory: FilmFilmCategoryInput[];
	inventory: FilmInventoryInput[];
}

export type LanguageInput = {
	languageId?: number;
	name: string;
	lastUpdate: Date;
	film?: LanguageFilmInput[];
}

export type LanguageRefInput = {
	languageId: number;
}

export type NicerButSlowerFilmListInput = {
	fid?: number;
	title?: string;
	description?: string;
	category: string;
	price?: number;
	length?: number;
	rating?: string;
	actors?: string;
}

export type PaymentInput = {
	paymentId?: number;
	amount: number;
	paymentDate: Date;
	lastUpdate?: Date;
	customerId: CustomerRefInput;
	rentalId?: RentalRefInput;
	staffId: StaffRefInput;
}

export type RentalInput = {
	rentalId?: number;
	rentalDate: Date;
	returnDate?: Date;
	lastUpdate: Date;
	payment?: RentalPaymentInput[];
	customerId: CustomerRefInput;
	inventoryId: InventoryRefInput;
	staffId: StaffRefInput;
}

export type RentalPaymentInput = {
	paymentId?: number;
	amount: number;
	paymentDate: Date;
	lastUpdate?: Date;
	customerId: CustomerRefInput;
	staffId: StaffRefInput;
}

export type RentalRefInput = {
	rentalId: number;
}

export type SalesByFilmCategoryInput = {
	category: string;
	totalSales?: number;
}

export type SalesByStoreInput = {
	store?: string;
	manager?: string;
	totalSales?: number;
}

export type SortOrder = {
	columnName: string;
	ascending: boolean;
}

export type StaffInput = {
	staffId?: number;
	firstName: string;
	lastName: string;
	picture?: any;
	email?: string;
	active: number;
	username: string;
	password?: string;
	lastUpdate: Date;
	payment: StaffPaymentInput[];
	rental: StaffRentalInput[];
	addressId: AddressRefInput;
	storeId: StoreRefInput;
}

export type StaffListInput = {
	id: number;
	name?: string;
	address: string;
	zipCode?: string;
	phone: string;
	city: string;
	country: string;
	sid: number;
}

export type StaffPaymentInput = {
	paymentId?: number;
	amount: number;
	paymentDate: Date;
	lastUpdate?: Date;
	customerId: CustomerRefInput;
	rentalId?: RentalRefInput;
}

export type StaffRefInput = {
	staffId: number;
}

export type StaffRentalInput = {
	rentalId?: number;
	rentalDate: Date;
	returnDate?: Date;
	lastUpdate: Date;
	payment?: RentalPaymentInput[];
	customerId: CustomerRefInput;
	inventoryId: InventoryRefInput;
}

export type StoreCustomerInput = {
	customerId?: number;
	firstName: string;
	lastName: string;
	email?: string;
	active: number;
	createDate: Date;
	lastUpdate?: Date;
	addressId: AddressRefInput;
	payment: CustomerPaymentInput[];
	rental: CustomerRentalInput[];
}

export type StoreInput = {
	storeId?: number;
	lastUpdate: Date;
	customer: StoreCustomerInput[];
	inventory: StoreInventoryInput[];
	staff: StoreStaffInput[];
	managerStaffId?: StaffRefInput;
	addressId: AddressRefInput;
}

export type StoreInventoryInput = {
	inventoryId?: number;
	lastUpdate: Date;
	filmId: FilmRefInput;
	rental: InventoryRentalInput[];
}

export type StoreRefInput = {
	storeId: number;
}

export type StoreStaffInput = {
	staffId?: number;
	firstName: string;
	lastName: string;
	picture?: any;
	email?: string;
	active: number;
	username: string;
	password?: string;
	lastUpdate: Date;
	payment: StaffPaymentInput[];
	rental: StaffRentalInput[];
	addressId: AddressRefInput;
}

// Unions

export type SubscriptionData = Actor | Address | Category | City | Country | Customer | Film | FilmActor | FilmCategory | FilmText | Inventory | Language | Payment | Rental | Staff | Store | SubscriptionEntityDelete;

// Mutation Entity types

export type ActorMutation = {
	createActor?: Actor;
	deleteActorByActorId: boolean;
	deleteActorByLastName: boolean;
	updateActor?: Actor;
}

export type AddressMutation = {
	createAddress?: Address;
	deleteAddressByAddressId: boolean;
	deleteAddressByCityId: boolean;
	updateAddress?: Address;
}

export type CategoryMutation = {
	createCategory?: Category;
	deleteCategoryByCategoryId: boolean;
	updateCategory?: Category;
}

export type CityMutation = {
	createCity?: City;
	deleteCityByCityId: boolean;
	deleteCityByCountryId: boolean;
	updateCity?: City;
}

export type CountryMutation = {
	createCountry?: Country;
	deleteCountryByCountryId: boolean;
	updateCountry?: Country;
}

export type CustomerMutation = {
	createCustomer?: Customer;
	deleteCustomerByAddressId: boolean;
	deleteCustomerByCustomerId: boolean;
	deleteCustomerByLastName: boolean;
	deleteCustomerByStoreId: boolean;
	updateCustomer?: Customer;
}

export type FilmMutation = {
	createFilm?: Film;
	deleteFilmByFilmId: boolean;
	deleteFilmByLanguageId: boolean;
	deleteFilmByOriginalLanguageId: boolean;
	deleteFilmByTitle: boolean;
	updateFilm?: Film;
}

export type FilmActorMutation = {
	createFilmActor?: FilmActor;
	deleteFilmActorByActorId: boolean;
	deleteFilmActorByActorIdFilmId: boolean;
	deleteFilmActorByFilmId: boolean;
	updateFilmActor?: FilmActor;
}

export type FilmCategoryMutation = {
	createFilmCategory?: FilmCategory;
	deleteFilmCategoryByCategoryId: boolean;
	deleteFilmCategoryByFilmId: boolean;
	deleteFilmCategoryByFilmIdCategoryId: boolean;
	updateFilmCategory?: FilmCategory;
}

export type FilmTextMutation = {
	createFilmText?: FilmText;
	deleteFilmTextByFilmId: boolean;
	deleteFilmTextByTitleDescription: boolean;
	updateFilmText?: FilmText;
}

export type InventoryMutation = {
	createInventory?: Inventory;
	deleteInventoryByFilmId: boolean;
	deleteInventoryByInventoryId: boolean;
	deleteInventoryByStoreId: boolean;
	deleteInventoryByStoreIdFilmId: boolean;
	updateInventory?: Inventory;
}

export type LanguageMutation = {
	createLanguage?: Language;
	deleteLanguageByLanguageId: boolean;
	updateLanguage?: Language;
}

export type PaymentMutation = {
	createPayment?: Payment;
	deletePaymentByCustomerId: boolean;
	deletePaymentByPaymentId: boolean;
	deletePaymentByRentalId: boolean;
	deletePaymentByStaffId: boolean;
	updatePayment?: Payment;
}

export type RentalMutation = {
	createRental?: Rental;
	deleteRentalByCustomerId: boolean;
	deleteRentalByInventoryId: boolean;
	deleteRentalByRentalDateInventoryIdCustomerId: boolean;
	deleteRentalByRentalId: boolean;
	deleteRentalByStaffId: boolean;
	updateRental?: Rental;
}

export type StaffMutation = {
	createStaff?: Staff;
	deleteStaffByAddressId: boolean;
	deleteStaffByStaffId: boolean;
	deleteStaffByStoreId: boolean;
	updateStaff?: Staff;
}

export type StoreMutation = {
	createStore?: Store;
	deleteStoreByAddressId: boolean;
	deleteStoreByManagerStaffId: boolean;
	deleteStoreByStoreId: boolean;
	updateStore?: Store;
}

export type Mutation = {
	actor: ActorMutation;
	address: AddressMutation;
	category: CategoryMutation;
	city: CityMutation;
	country: CountryMutation;
	customer: CustomerMutation;
	film: FilmMutation;
	filmActor: FilmActorMutation;
	filmCategory: FilmCategoryMutation;
	filmText: FilmTextMutation;
	inventory: InventoryMutation;
	language: LanguageMutation;
	payment: PaymentMutation;
	rental: RentalMutation;
	staff: StaffMutation;
	store: StoreMutation;
}

// Query Entity types

export type ActorQuery = {
	readActorByActorId?: Actor;
	readActorByActorIdPageAfter: Actor[];
	readActorByActorIdPageFrom: Actor[];
	readActorByLastNamePageAfter: Actor[];
	readActorByLastNamePageFrom: Actor[];
	readActorByPage: Actor[];
	readActorCount: number;
}

export type ActorInfoQuery = {
	readActorInfoByPage: ActorInfo[];
	readActorInfoCount: number;
}

export type AddressQuery = {
	readAddressByAddressId?: Address;
	readAddressByAddressIdPageAfter: Address[];
	readAddressByAddressIdPageFrom: Address[];
	readAddressByCityIdPageAfter: Address[];
	readAddressByCityIdPageFrom: Address[];
	readAddressByPage: Address[];
	readAddressCount: number;
}

export type CategoryQuery = {
	readCategoryByCategoryId?: Category;
	readCategoryByCategoryIdPageAfter: Category[];
	readCategoryByCategoryIdPageFrom: Category[];
	readCategoryByPage: Category[];
	readCategoryCount: number;
}

export type CityQuery = {
	readCityByCityId?: City;
	readCityByCityIdPageAfter: City[];
	readCityByCityIdPageFrom: City[];
	readCityByCountryIdPageAfter: City[];
	readCityByCountryIdPageFrom: City[];
	readCityByPage: City[];
	readCityCount: number;
}

export type CountryQuery = {
	readCountryByCountryId?: Country;
	readCountryByCountryIdPageAfter: Country[];
	readCountryByCountryIdPageFrom: Country[];
	readCountryByPage: Country[];
	readCountryCount: number;
}

export type CustomerQuery = {
	readCustomerByAddressIdPageAfter: Customer[];
	readCustomerByAddressIdPageFrom: Customer[];
	readCustomerByCustomerId?: Customer;
	readCustomerByCustomerIdPageAfter: Customer[];
	readCustomerByCustomerIdPageFrom: Customer[];
	readCustomerByLastNamePageAfter: Customer[];
	readCustomerByLastNamePageFrom: Customer[];
	readCustomerByPage: Customer[];
	readCustomerByStoreIdPageAfter: Customer[];
	readCustomerByStoreIdPageFrom: Customer[];
	readCustomerCount: number;
}

export type CustomerListQuery = {
	readCustomerListByPage: CustomerList[];
	readCustomerListCount: number;
}

export type FilmQuery = {
	readFilmByFilmId?: Film;
	readFilmByFilmIdPageAfter: Film[];
	readFilmByFilmIdPageFrom: Film[];
	readFilmByLanguageIdPageAfter: Film[];
	readFilmByLanguageIdPageFrom: Film[];
	readFilmByOriginalLanguageIdPageAfter: Film[];
	readFilmByOriginalLanguageIdPageFrom: Film[];
	readFilmByPage: Film[];
	readFilmByTitlePageAfter: Film[];
	readFilmByTitlePageFrom: Film[];
	readFilmCount: number;
}

export type FilmActorQuery = {
	readFilmActorByActorIdFilmId?: FilmActor;
	readFilmActorByActorIdFilmIdPageAfter: FilmActor[];
	readFilmActorByActorIdFilmIdPageFrom: FilmActor[];
	readFilmActorByActorIdPageAfter: FilmActor[];
	readFilmActorByActorIdPageFrom: FilmActor[];
	readFilmActorByFilmIdPageAfter: FilmActor[];
	readFilmActorByFilmIdPageFrom: FilmActor[];
	readFilmActorByPage: FilmActor[];
	readFilmActorCount: number;
}

export type FilmCategoryQuery = {
	readFilmCategoryByCategoryIdPageAfter: FilmCategory[];
	readFilmCategoryByCategoryIdPageFrom: FilmCategory[];
	readFilmCategoryByFilmIdCategoryId?: FilmCategory;
	readFilmCategoryByFilmIdCategoryIdPageAfter: FilmCategory[];
	readFilmCategoryByFilmIdCategoryIdPageFrom: FilmCategory[];
	readFilmCategoryByFilmIdPageAfter: FilmCategory[];
	readFilmCategoryByFilmIdPageFrom: FilmCategory[];
	readFilmCategoryByPage: FilmCategory[];
	readFilmCategoryCount: number;
}

export type FilmListQuery = {
	readFilmListByPage: FilmList[];
	readFilmListCount: number;
}

export type FilmTextQuery = {
	readFilmTextByFilmId?: FilmText;
	readFilmTextByFilmIdPageAfter: FilmText[];
	readFilmTextByFilmIdPageFrom: FilmText[];
	readFilmTextByPage: FilmText[];
	readFilmTextByTitleDescriptionPageAfter: FilmText[];
	readFilmTextByTitleDescriptionPageFrom: FilmText[];
	readFilmTextCount: number;
}

export type InventoryQuery = {
	readInventoryByFilmIdPageAfter: Inventory[];
	readInventoryByFilmIdPageFrom: Inventory[];
	readInventoryByInventoryId?: Inventory;
	readInventoryByInventoryIdPageAfter: Inventory[];
	readInventoryByInventoryIdPageFrom: Inventory[];
	readInventoryByPage: Inventory[];
	readInventoryByStoreIdFilmIdPageAfter: Inventory[];
	readInventoryByStoreIdFilmIdPageFrom: Inventory[];
	readInventoryByStoreIdPageAfter: Inventory[];
	readInventoryByStoreIdPageFrom: Inventory[];
	readInventoryCount: number;
}

export type LanguageQuery = {
	readLanguageByLanguageId?: Language;
	readLanguageByLanguageIdPageAfter: Language[];
	readLanguageByLanguageIdPageFrom: Language[];
	readLanguageByPage: Language[];
	readLanguageCount: number;
}

export type NicerButSlowerFilmListQuery = {
	readNicerButSlowerFilmListByPage: NicerButSlowerFilmList[];
	readNicerButSlowerFilmListCount: number;
}

export type PaymentQuery = {
	readPaymentByCustomerIdPageAfter: Payment[];
	readPaymentByCustomerIdPageFrom: Payment[];
	readPaymentByPage: Payment[];
	readPaymentByPaymentId?: Payment;
	readPaymentByPaymentIdPageAfter: Payment[];
	readPaymentByPaymentIdPageFrom: Payment[];
	readPaymentByRentalIdPageAfter: Payment[];
	readPaymentByRentalIdPageFrom: Payment[];
	readPaymentByStaffIdPageAfter: Payment[];
	readPaymentByStaffIdPageFrom: Payment[];
	readPaymentCount: number;
}

export type RentalQuery = {
	readRentalByCustomerIdPageAfter: Rental[];
	readRentalByCustomerIdPageFrom: Rental[];
	readRentalByInventoryIdPageAfter: Rental[];
	readRentalByInventoryIdPageFrom: Rental[];
	readRentalByPage: Rental[];
	readRentalByRentalDateInventoryIdCustomerId?: Rental;
	readRentalByRentalDateInventoryIdCustomerIdPageAfter: Rental[];
	readRentalByRentalDateInventoryIdCustomerIdPageFrom: Rental[];
	readRentalByRentalId?: Rental;
	readRentalByRentalIdPageAfter: Rental[];
	readRentalByRentalIdPageFrom: Rental[];
	readRentalByStaffIdPageAfter: Rental[];
	readRentalByStaffIdPageFrom: Rental[];
	readRentalCount: number;
}

export type SalesByFilmCategoryQuery = {
	readSalesByFilmCategoryByPage: SalesByFilmCategory[];
	readSalesByFilmCategoryCount: number;
}

export type SalesByStoreQuery = {
	readSalesByStoreByPage: SalesByStore[];
	readSalesByStoreCount: number;
}

export type StaffQuery = {
	readStaffByAddressIdPageAfter: Staff[];
	readStaffByAddressIdPageFrom: Staff[];
	readStaffByPage: Staff[];
	readStaffByStaffId?: Staff;
	readStaffByStaffIdPageAfter: Staff[];
	readStaffByStaffIdPageFrom: Staff[];
	readStaffByStoreIdPageAfter: Staff[];
	readStaffByStoreIdPageFrom: Staff[];
	readStaffCount: number;
}

export type StaffListQuery = {
	readStaffListByPage: StaffList[];
	readStaffListCount: number;
}

export type StoreQuery = {
	readStoreByAddressIdPageAfter: Store[];
	readStoreByAddressIdPageFrom: Store[];
	readStoreByManagerStaffId?: Store;
	readStoreByManagerStaffIdPageAfter: Store[];
	readStoreByManagerStaffIdPageFrom: Store[];
	readStoreByPage: Store[];
	readStoreByStoreId?: Store;
	readStoreByStoreIdPageAfter: Store[];
	readStoreByStoreIdPageFrom: Store[];
	readStoreCount: number;
}

export type Query = {
	actor: ActorQuery;
	actorInfo: ActorInfoQuery;
	address: AddressQuery;
	category: CategoryQuery;
	city: CityQuery;
	country: CountryQuery;
	customer: CustomerQuery;
	customerList: CustomerListQuery;
	film: FilmQuery;
	filmActor: FilmActorQuery;
	filmCategory: FilmCategoryQuery;
	filmList: FilmListQuery;
	filmText: FilmTextQuery;
	inventory: InventoryQuery;
	language: LanguageQuery;
	nicerButSlowerFilmList: NicerButSlowerFilmListQuery;
	payment: PaymentQuery;
	rental: RentalQuery;
	salesByFilmCategory: SalesByFilmCategoryQuery;
	salesByStore: SalesByStoreQuery;
	staff: StaffQuery;
	staffList: StaffListQuery;
	store: StoreQuery;
}

// Subscription Entity types

export type EntitySubscription = {
	createdActor?: Actor;
	createdAddress?: Address;
	createdCategory?: Category;
	createdCity?: City;
	createdCountry?: Country;
	createdCustomer?: Customer;
	createdFilm?: Film;
	createdFilmActor?: FilmActor;
	createdFilmCategory?: FilmCategory;
	createdFilmText?: FilmText;
	createdInventory?: Inventory;
	createdLanguage?: Language;
	createdPayment?: Payment;
	createdRental?: Rental;
	createdStaff?: Staff;
	createdStore?: Store;
	deletedActor?: SubscriptionEntityDelete;
	deletedAddress?: SubscriptionEntityDelete;
	deletedCategory?: SubscriptionEntityDelete;
	deletedCity?: SubscriptionEntityDelete;
	deletedCountry?: SubscriptionEntityDelete;
	deletedCustomer?: SubscriptionEntityDelete;
	deletedFilm?: SubscriptionEntityDelete;
	deletedFilmActor?: SubscriptionEntityDelete;
	deletedFilmCategory?: SubscriptionEntityDelete;
	deletedFilmText?: SubscriptionEntityDelete;
	deletedInventory?: SubscriptionEntityDelete;
	deletedLanguage?: SubscriptionEntityDelete;
	deletedPayment?: SubscriptionEntityDelete;
	deletedRental?: SubscriptionEntityDelete;
	deletedStaff?: SubscriptionEntityDelete;
	deletedStore?: SubscriptionEntityDelete;
	updatedActor?: Actor;
	updatedAddress?: Address;
	updatedCategory?: Category;
	updatedCity?: City;
	updatedCountry?: Country;
	updatedCustomer?: Customer;
	updatedFilm?: Film;
	updatedFilmActor?: FilmActor;
	updatedFilmCategory?: FilmCategory;
	updatedFilmText?: FilmText;
	updatedInventory?: Inventory;
	updatedLanguage?: Language;
	updatedPayment?: Payment;
	updatedRental?: Rental;
	updatedStaff?: Staff;
	updatedStore?: Store;
}

export type Subscription = {
	entitySubscription: EntitySubscription;
}

// Resolver Argument types

export type ActorMutationCreateActor = {
	actor: ActorInput;
}

export type ActorMutationDeleteActorByActorId = {
	actorId: number;
}

export type ActorMutationDeleteActorByLastName = {
	lastName: string;
}

export type ActorMutationUpdateActor = {
	actor: ActorInput;
}

export type AddressMutationCreateAddress = {
	address: AddressInput;
}

export type AddressMutationDeleteAddressByAddressId = {
	addressId: number;
}

export type AddressMutationDeleteAddressByCityId = {
	cityId: CityRefInput;
}

export type AddressMutationUpdateAddress = {
	address: AddressInput;
}

export type CategoryMutationCreateCategory = {
	category: CategoryInput;
}

export type CategoryMutationDeleteCategoryByCategoryId = {
	categoryId: number;
}

export type CategoryMutationUpdateCategory = {
	category: CategoryInput;
}

export type CityMutationCreateCity = {
	city: CityInput;
}

export type CityMutationDeleteCityByCityId = {
	cityId: number;
}

export type CityMutationDeleteCityByCountryId = {
	countryId: CountryRefInput;
}

export type CityMutationUpdateCity = {
	city: CityInput;
}

export type CountryMutationCreateCountry = {
	country: CountryInput;
}

export type CountryMutationDeleteCountryByCountryId = {
	countryId: number;
}

export type CountryMutationUpdateCountry = {
	country: CountryInput;
}

export type CustomerMutationCreateCustomer = {
	customer: CustomerInput;
}

export type CustomerMutationDeleteCustomerByAddressId = {
	addressId: AddressRefInput;
}

export type CustomerMutationDeleteCustomerByCustomerId = {
	customerId: number;
}

export type CustomerMutationDeleteCustomerByLastName = {
	lastName: string;
}

export type CustomerMutationDeleteCustomerByStoreId = {
	storeId: StoreRefInput;
}

export type CustomerMutationUpdateCustomer = {
	customer: CustomerInput;
}

export type FilmMutationCreateFilm = {
	film: FilmInput;
}

export type FilmMutationDeleteFilmByFilmId = {
	filmId: number;
}

export type FilmMutationDeleteFilmByLanguageId = {
	languageId: LanguageRefInput;
}

export type FilmMutationDeleteFilmByOriginalLanguageId = {
	originalLanguageId: LanguageRefInput;
}

export type FilmMutationDeleteFilmByTitle = {
	title: string;
}

export type FilmMutationUpdateFilm = {
	film: FilmInput;
}

export type FilmActorMutationCreateFilmActor = {
	filmActor: FilmActorInput;
}

export type FilmActorMutationDeleteFilmActorByActorId = {
	actorId: ActorRefInput;
}

export type FilmActorMutationDeleteFilmActorByActorIdFilmId = {
	actorId: ActorRefInput;
	filmId: FilmRefInput;
}

export type FilmActorMutationDeleteFilmActorByFilmId = {
	filmId: FilmRefInput;
}

export type FilmActorMutationUpdateFilmActor = {
	filmActor: FilmActorInput;
}

export type FilmCategoryMutationCreateFilmCategory = {
	filmCategory: FilmCategoryInput;
}

export type FilmCategoryMutationDeleteFilmCategoryByCategoryId = {
	categoryId: CategoryRefInput;
}

export type FilmCategoryMutationDeleteFilmCategoryByFilmId = {
	filmId: FilmRefInput;
}

export type FilmCategoryMutationDeleteFilmCategoryByFilmIdCategoryId = {
	filmId: FilmRefInput;
	categoryId: CategoryRefInput;
}

export type FilmCategoryMutationUpdateFilmCategory = {
	filmCategory: FilmCategoryInput;
}

export type FilmTextMutationCreateFilmText = {
	filmText: FilmTextInput;
}

export type FilmTextMutationDeleteFilmTextByFilmId = {
	filmId: number;
}

export type FilmTextMutationDeleteFilmTextByTitleDescription = {
	title: string;
	description: string;
}

export type FilmTextMutationUpdateFilmText = {
	filmText: FilmTextInput;
}

export type InventoryMutationCreateInventory = {
	inventory: InventoryInput;
}

export type InventoryMutationDeleteInventoryByFilmId = {
	filmId: FilmRefInput;
}

export type InventoryMutationDeleteInventoryByInventoryId = {
	inventoryId: number;
}

export type InventoryMutationDeleteInventoryByStoreId = {
	storeId: StoreRefInput;
}

export type InventoryMutationDeleteInventoryByStoreIdFilmId = {
	storeId: StoreRefInput;
	filmId: FilmRefInput;
}

export type InventoryMutationUpdateInventory = {
	inventory: InventoryInput;
}

export type LanguageMutationCreateLanguage = {
	language: LanguageInput;
}

export type LanguageMutationDeleteLanguageByLanguageId = {
	languageId: number;
}

export type LanguageMutationUpdateLanguage = {
	language: LanguageInput;
}

export type PaymentMutationCreatePayment = {
	payment: PaymentInput;
}

export type PaymentMutationDeletePaymentByCustomerId = {
	customerId: CustomerRefInput;
}

export type PaymentMutationDeletePaymentByPaymentId = {
	paymentId: number;
}

export type PaymentMutationDeletePaymentByRentalId = {
	rentalId: RentalRefInput;
}

export type PaymentMutationDeletePaymentByStaffId = {
	staffId: StaffRefInput;
}

export type PaymentMutationUpdatePayment = {
	payment: PaymentInput;
}

export type RentalMutationCreateRental = {
	rental: RentalInput;
}

export type RentalMutationDeleteRentalByCustomerId = {
	customerId: CustomerRefInput;
}

export type RentalMutationDeleteRentalByInventoryId = {
	inventoryId: InventoryRefInput;
}

export type RentalMutationDeleteRentalByRentalDateInventoryIdCustomerId = {
	rentalDate: Date;
	inventoryId: InventoryRefInput;
	customerId: CustomerRefInput;
}

export type RentalMutationDeleteRentalByRentalId = {
	rentalId: number;
}

export type RentalMutationDeleteRentalByStaffId = {
	staffId: StaffRefInput;
}

export type RentalMutationUpdateRental = {
	rental: RentalInput;
}

export type StaffMutationCreateStaff = {
	staff: StaffInput;
}

export type StaffMutationDeleteStaffByAddressId = {
	addressId: AddressRefInput;
}

export type StaffMutationDeleteStaffByStaffId = {
	staffId: number;
}

export type StaffMutationDeleteStaffByStoreId = {
	storeId: StoreRefInput;
}

export type StaffMutationUpdateStaff = {
	staff: StaffInput;
}

export type StoreMutationCreateStore = {
	store: StoreInput;
}

export type StoreMutationDeleteStoreByAddressId = {
	addressId: AddressRefInput;
}

export type StoreMutationDeleteStoreByManagerStaffId = {
	managerStaffId: StaffRefInput;
}

export type StoreMutationDeleteStoreByStoreId = {
	storeId: number;
}

export type StoreMutationUpdateStore = {
	store: StoreInput;
}

export type ActorQueryReadActorByActorId = {
	actorId: number;
}

export type ActorQueryReadActorByActorIdPageAfter = {
	actorId: number;
	limit: number;
}

export type ActorQueryReadActorByActorIdPageFrom = {
	actorId: number;
	limit: number;
}

export type ActorQueryReadActorByLastNamePageAfter = {
	lastName: string;
	limit: number;
}

export type ActorQueryReadActorByLastNamePageFrom = {
	lastName: string;
	limit: number;
}

export type ActorQueryReadActorByPage = {
	start: number;
	limit: number;
	order: SortOrder[];
}

export type ActorInfoQueryReadActorInfoByPage = {
	start: number;
	limit: number;
	order: SortOrder[];
}

export type AddressQueryReadAddressByAddressId = {
	addressId: number;
}

export type AddressQueryReadAddressByAddressIdPageAfter = {
	addressId: number;
	limit: number;
}

export type AddressQueryReadAddressByAddressIdPageFrom = {
	addressId: number;
	limit: number;
}

export type AddressQueryReadAddressByCityIdPageAfter = {
	cityId: CityRefInput;
	limit: number;
}

export type AddressQueryReadAddressByCityIdPageFrom = {
	cityId: CityRefInput;
	limit: number;
}

export type AddressQueryReadAddressByPage = {
	start: number;
	limit: number;
	order: SortOrder[];
}

export type CategoryQueryReadCategoryByCategoryId = {
	categoryId: number;
}

export type CategoryQueryReadCategoryByCategoryIdPageAfter = {
	categoryId: number;
	limit: number;
}

export type CategoryQueryReadCategoryByCategoryIdPageFrom = {
	categoryId: number;
	limit: number;
}

export type CategoryQueryReadCategoryByPage = {
	start: number;
	limit: number;
	order: SortOrder[];
}

export type CityQueryReadCityByCityId = {
	cityId: number;
}

export type CityQueryReadCityByCityIdPageAfter = {
	cityId: number;
	limit: number;
}

export type CityQueryReadCityByCityIdPageFrom = {
	cityId: number;
	limit: number;
}

export type CityQueryReadCityByCountryIdPageAfter = {
	countryId: CountryRefInput;
	limit: number;
}

export type CityQueryReadCityByCountryIdPageFrom = {
	countryId: CountryRefInput;
	limit: number;
}

export type CityQueryReadCityByPage = {
	start: number;
	limit: number;
	order: SortOrder[];
}

export type CountryQueryReadCountryByCountryId = {
	countryId: number;
}

export type CountryQueryReadCountryByCountryIdPageAfter = {
	countryId: number;
	limit: number;
}

export type CountryQueryReadCountryByCountryIdPageFrom = {
	countryId: number;
	limit: number;
}

export type CountryQueryReadCountryByPage = {
	start: number;
	limit: number;
	order: SortOrder[];
}

export type CustomerQueryReadCustomerByAddressIdPageAfter = {
	addressId: AddressRefInput;
	limit: number;
}

export type CustomerQueryReadCustomerByAddressIdPageFrom = {
	addressId: AddressRefInput;
	limit: number;
}

export type CustomerQueryReadCustomerByCustomerId = {
	customerId: number;
}

export type CustomerQueryReadCustomerByCustomerIdPageAfter = {
	customerId: number;
	limit: number;
}

export type CustomerQueryReadCustomerByCustomerIdPageFrom = {
	customerId: number;
	limit: number;
}

export type CustomerQueryReadCustomerByLastNamePageAfter = {
	lastName: string;
	limit: number;
}

export type CustomerQueryReadCustomerByLastNamePageFrom = {
	lastName: string;
	limit: number;
}

export type CustomerQueryReadCustomerByPage = {
	start: number;
	limit: number;
	order: SortOrder[];
}

export type CustomerQueryReadCustomerByStoreIdPageAfter = {
	storeId: StoreRefInput;
	limit: number;
}

export type CustomerQueryReadCustomerByStoreIdPageFrom = {
	storeId: StoreRefInput;
	limit: number;
}

export type CustomerListQueryReadCustomerListByPage = {
	start: number;
	limit: number;
	order: SortOrder[];
}

export type FilmQueryReadFilmByFilmId = {
	filmId: number;
}

export type FilmQueryReadFilmByFilmIdPageAfter = {
	filmId: number;
	limit: number;
}

export type FilmQueryReadFilmByFilmIdPageFrom = {
	filmId: number;
	limit: number;
}

export type FilmQueryReadFilmByLanguageIdPageAfter = {
	languageId: LanguageRefInput;
	limit: number;
}

export type FilmQueryReadFilmByLanguageIdPageFrom = {
	languageId: LanguageRefInput;
	limit: number;
}

export type FilmQueryReadFilmByOriginalLanguageIdPageAfter = {
	originalLanguageId: LanguageRefInput;
	limit: number;
}

export type FilmQueryReadFilmByOriginalLanguageIdPageFrom = {
	originalLanguageId: LanguageRefInput;
	limit: number;
}

export type FilmQueryReadFilmByPage = {
	start: number;
	limit: number;
	order: SortOrder[];
}

export type FilmQueryReadFilmByTitlePageAfter = {
	title: string;
	limit: number;
}

export type FilmQueryReadFilmByTitlePageFrom = {
	title: string;
	limit: number;
}

export type FilmActorQueryReadFilmActorByActorIdFilmId = {
	actorId: ActorRefInput;
	filmId: FilmRefInput;
}

export type FilmActorQueryReadFilmActorByActorIdFilmIdPageAfter = {
	actorId: ActorRefInput;
	filmId: FilmRefInput;
	limit: number;
}

export type FilmActorQueryReadFilmActorByActorIdFilmIdPageFrom = {
	actorId: ActorRefInput;
	filmId: FilmRefInput;
	limit: number;
}

export type FilmActorQueryReadFilmActorByActorIdPageAfter = {
	actorId: ActorRefInput;
	limit: number;
}

export type FilmActorQueryReadFilmActorByActorIdPageFrom = {
	actorId: ActorRefInput;
	limit: number;
}

export type FilmActorQueryReadFilmActorByFilmIdPageAfter = {
	filmId: FilmRefInput;
	limit: number;
}

export type FilmActorQueryReadFilmActorByFilmIdPageFrom = {
	filmId: FilmRefInput;
	limit: number;
}

export type FilmActorQueryReadFilmActorByPage = {
	start: number;
	limit: number;
	order: SortOrder[];
}

export type FilmCategoryQueryReadFilmCategoryByCategoryIdPageAfter = {
	categoryId: CategoryRefInput;
	limit: number;
}

export type FilmCategoryQueryReadFilmCategoryByCategoryIdPageFrom = {
	categoryId: CategoryRefInput;
	limit: number;
}

export type FilmCategoryQueryReadFilmCategoryByFilmIdCategoryId = {
	filmId: FilmRefInput;
	categoryId: CategoryRefInput;
}

export type FilmCategoryQueryReadFilmCategoryByFilmIdCategoryIdPageAfter = {
	filmId: FilmRefInput;
	categoryId: CategoryRefInput;
	limit: number;
}

export type FilmCategoryQueryReadFilmCategoryByFilmIdCategoryIdPageFrom = {
	filmId: FilmRefInput;
	categoryId: CategoryRefInput;
	limit: number;
}

export type FilmCategoryQueryReadFilmCategoryByFilmIdPageAfter = {
	filmId: FilmRefInput;
	limit: number;
}

export type FilmCategoryQueryReadFilmCategoryByFilmIdPageFrom = {
	filmId: FilmRefInput;
	limit: number;
}

export type FilmCategoryQueryReadFilmCategoryByPage = {
	start: number;
	limit: number;
	order: SortOrder[];
}

export type FilmListQueryReadFilmListByPage = {
	start: number;
	limit: number;
	order: SortOrder[];
}

export type FilmTextQueryReadFilmTextByFilmId = {
	filmId: number;
}

export type FilmTextQueryReadFilmTextByFilmIdPageAfter = {
	filmId: number;
	limit: number;
}

export type FilmTextQueryReadFilmTextByFilmIdPageFrom = {
	filmId: number;
	limit: number;
}

export type FilmTextQueryReadFilmTextByPage = {
	start: number;
	limit: number;
	order: SortOrder[];
}

export type FilmTextQueryReadFilmTextByTitleDescriptionPageAfter = {
	title: string;
	description: string;
	limit: number;
}

export type FilmTextQueryReadFilmTextByTitleDescriptionPageFrom = {
	title: string;
	description: string;
	limit: number;
}

export type InventoryQueryReadInventoryByFilmIdPageAfter = {
	filmId: FilmRefInput;
	limit: number;
}

export type InventoryQueryReadInventoryByFilmIdPageFrom = {
	filmId: FilmRefInput;
	limit: number;
}

export type InventoryQueryReadInventoryByInventoryId = {
	inventoryId: number;
}

export type InventoryQueryReadInventoryByInventoryIdPageAfter = {
	inventoryId: number;
	limit: number;
}

export type InventoryQueryReadInventoryByInventoryIdPageFrom = {
	inventoryId: number;
	limit: number;
}

export type InventoryQueryReadInventoryByPage = {
	start: number;
	limit: number;
	order: SortOrder[];
}

export type InventoryQueryReadInventoryByStoreIdFilmIdPageAfter = {
	storeId: StoreRefInput;
	filmId: FilmRefInput;
	limit: number;
}

export type InventoryQueryReadInventoryByStoreIdFilmIdPageFrom = {
	storeId: StoreRefInput;
	filmId: FilmRefInput;
	limit: number;
}

export type InventoryQueryReadInventoryByStoreIdPageAfter = {
	storeId: StoreRefInput;
	limit: number;
}

export type InventoryQueryReadInventoryByStoreIdPageFrom = {
	storeId: StoreRefInput;
	limit: number;
}

export type LanguageQueryReadLanguageByLanguageId = {
	languageId: number;
}

export type LanguageQueryReadLanguageByLanguageIdPageAfter = {
	languageId: number;
	limit: number;
}

export type LanguageQueryReadLanguageByLanguageIdPageFrom = {
	languageId: number;
	limit: number;
}

export type LanguageQueryReadLanguageByPage = {
	start: number;
	limit: number;
	order: SortOrder[];
}

export type NicerButSlowerFilmListQueryReadNicerButSlowerFilmListByPage = {
	start: number;
	limit: number;
	order: SortOrder[];
}

export type PaymentQueryReadPaymentByCustomerIdPageAfter = {
	customerId: CustomerRefInput;
	limit: number;
}

export type PaymentQueryReadPaymentByCustomerIdPageFrom = {
	customerId: CustomerRefInput;
	limit: number;
}

export type PaymentQueryReadPaymentByPage = {
	start: number;
	limit: number;
	order: SortOrder[];
}

export type PaymentQueryReadPaymentByPaymentId = {
	paymentId: number;
}

export type PaymentQueryReadPaymentByPaymentIdPageAfter = {
	paymentId: number;
	limit: number;
}

export type PaymentQueryReadPaymentByPaymentIdPageFrom = {
	paymentId: number;
	limit: number;
}

export type PaymentQueryReadPaymentByRentalIdPageAfter = {
	rentalId: RentalRefInput;
	limit: number;
}

export type PaymentQueryReadPaymentByRentalIdPageFrom = {
	rentalId: RentalRefInput;
	limit: number;
}

export type PaymentQueryReadPaymentByStaffIdPageAfter = {
	staffId: StaffRefInput;
	limit: number;
}

export type PaymentQueryReadPaymentByStaffIdPageFrom = {
	staffId: StaffRefInput;
	limit: number;
}

export type RentalQueryReadRentalByCustomerIdPageAfter = {
	customerId: CustomerRefInput;
	limit: number;
}

export type RentalQueryReadRentalByCustomerIdPageFrom = {
	customerId: CustomerRefInput;
	limit: number;
}

export type RentalQueryReadRentalByInventoryIdPageAfter = {
	inventoryId: InventoryRefInput;
	limit: number;
}

export type RentalQueryReadRentalByInventoryIdPageFrom = {
	inventoryId: InventoryRefInput;
	limit: number;
}

export type RentalQueryReadRentalByPage = {
	start: number;
	limit: number;
	order: SortOrder[];
}

export type RentalQueryReadRentalByRentalDateInventoryIdCustomerId = {
	rentalDate: Date;
	inventoryId: InventoryRefInput;
	customerId: CustomerRefInput;
}

export type RentalQueryReadRentalByRentalDateInventoryIdCustomerIdPageAfter = {
	rentalDate: Date;
	inventoryId: InventoryRefInput;
	customerId: CustomerRefInput;
	limit: number;
}

export type RentalQueryReadRentalByRentalDateInventoryIdCustomerIdPageFrom = {
	rentalDate: Date;
	inventoryId: InventoryRefInput;
	customerId: CustomerRefInput;
	limit: number;
}

export type RentalQueryReadRentalByRentalId = {
	rentalId: number;
}

export type RentalQueryReadRentalByRentalIdPageAfter = {
	rentalId: number;
	limit: number;
}

export type RentalQueryReadRentalByRentalIdPageFrom = {
	rentalId: number;
	limit: number;
}

export type RentalQueryReadRentalByStaffIdPageAfter = {
	staffId: StaffRefInput;
	limit: number;
}

export type RentalQueryReadRentalByStaffIdPageFrom = {
	staffId: StaffRefInput;
	limit: number;
}

export type SalesByFilmCategoryQueryReadSalesByFilmCategoryByPage = {
	start: number;
	limit: number;
	order: SortOrder[];
}

export type SalesByStoreQueryReadSalesByStoreByPage = {
	start: number;
	limit: number;
	order: SortOrder[];
}

export type StaffQueryReadStaffByAddressIdPageAfter = {
	addressId: AddressRefInput;
	limit: number;
}

export type StaffQueryReadStaffByAddressIdPageFrom = {
	addressId: AddressRefInput;
	limit: number;
}

export type StaffQueryReadStaffByPage = {
	start: number;
	limit: number;
	order: SortOrder[];
}

export type StaffQueryReadStaffByStaffId = {
	staffId: number;
}

export type StaffQueryReadStaffByStaffIdPageAfter = {
	staffId: number;
	limit: number;
}

export type StaffQueryReadStaffByStaffIdPageFrom = {
	staffId: number;
	limit: number;
}

export type StaffQueryReadStaffByStoreIdPageAfter = {
	storeId: StoreRefInput;
	limit: number;
}

export type StaffQueryReadStaffByStoreIdPageFrom = {
	storeId: StoreRefInput;
	limit: number;
}

export type StaffListQueryReadStaffListByPage = {
	start: number;
	limit: number;
	order: SortOrder[];
}

export type StoreQueryReadStoreByAddressIdPageAfter = {
	addressId: AddressRefInput;
	limit: number;
}

export type StoreQueryReadStoreByAddressIdPageFrom = {
	addressId: AddressRefInput;
	limit: number;
}

export type StoreQueryReadStoreByManagerStaffId = {
	managerStaffId: StaffRefInput;
}

export type StoreQueryReadStoreByManagerStaffIdPageAfter = {
	managerStaffId: StaffRefInput;
	limit: number;
}

export type StoreQueryReadStoreByManagerStaffIdPageFrom = {
	managerStaffId: StaffRefInput;
	limit: number;
}

export type StoreQueryReadStoreByPage = {
	start: number;
	limit: number;
	order: SortOrder[];
}

export type StoreQueryReadStoreByStoreId = {
	storeId: number;
}

export type StoreQueryReadStoreByStoreIdPageAfter = {
	storeId: number;
	limit: number;
}

export type StoreQueryReadStoreByStoreIdPageFrom = {
	storeId: number;
	limit: number;
}

export type ActorMutationResolvers = {
	createActor(obj, args: ActorMutationCreateActor, context, info): Promise<Actor | null>;
	deleteActorByActorId(obj, args: ActorMutationDeleteActorByActorId, context, info): Promise<boolean>;
	deleteActorByLastName(obj, args: ActorMutationDeleteActorByLastName, context, info): Promise<boolean>;
	updateActor(obj, args: ActorMutationUpdateActor, context, info): Promise<Actor | null>;
}

export type AddressMutationResolvers = {
	createAddress(obj, args: AddressMutationCreateAddress, context, info): Promise<Address | null>;
	deleteAddressByAddressId(obj, args: AddressMutationDeleteAddressByAddressId, context, info): Promise<boolean>;
	deleteAddressByCityId(obj, args: AddressMutationDeleteAddressByCityId, context, info): Promise<boolean>;
	updateAddress(obj, args: AddressMutationUpdateAddress, context, info): Promise<Address | null>;
}

export type CategoryMutationResolvers = {
	createCategory(obj, args: CategoryMutationCreateCategory, context, info): Promise<Category | null>;
	deleteCategoryByCategoryId(obj, args: CategoryMutationDeleteCategoryByCategoryId, context, info): Promise<boolean>;
	updateCategory(obj, args: CategoryMutationUpdateCategory, context, info): Promise<Category | null>;
}

export type CityMutationResolvers = {
	createCity(obj, args: CityMutationCreateCity, context, info): Promise<City | null>;
	deleteCityByCityId(obj, args: CityMutationDeleteCityByCityId, context, info): Promise<boolean>;
	deleteCityByCountryId(obj, args: CityMutationDeleteCityByCountryId, context, info): Promise<boolean>;
	updateCity(obj, args: CityMutationUpdateCity, context, info): Promise<City | null>;
}

export type CountryMutationResolvers = {
	createCountry(obj, args: CountryMutationCreateCountry, context, info): Promise<Country | null>;
	deleteCountryByCountryId(obj, args: CountryMutationDeleteCountryByCountryId, context, info): Promise<boolean>;
	updateCountry(obj, args: CountryMutationUpdateCountry, context, info): Promise<Country | null>;
}

export type CustomerMutationResolvers = {
	createCustomer(obj, args: CustomerMutationCreateCustomer, context, info): Promise<Customer | null>;
	deleteCustomerByAddressId(obj, args: CustomerMutationDeleteCustomerByAddressId, context, info): Promise<boolean>;
	deleteCustomerByCustomerId(obj, args: CustomerMutationDeleteCustomerByCustomerId, context, info): Promise<boolean>;
	deleteCustomerByLastName(obj, args: CustomerMutationDeleteCustomerByLastName, context, info): Promise<boolean>;
	deleteCustomerByStoreId(obj, args: CustomerMutationDeleteCustomerByStoreId, context, info): Promise<boolean>;
	updateCustomer(obj, args: CustomerMutationUpdateCustomer, context, info): Promise<Customer | null>;
}

export type FilmMutationResolvers = {
	createFilm(obj, args: FilmMutationCreateFilm, context, info): Promise<Film | null>;
	deleteFilmByFilmId(obj, args: FilmMutationDeleteFilmByFilmId, context, info): Promise<boolean>;
	deleteFilmByLanguageId(obj, args: FilmMutationDeleteFilmByLanguageId, context, info): Promise<boolean>;
	deleteFilmByOriginalLanguageId(obj, args: FilmMutationDeleteFilmByOriginalLanguageId, context, info): Promise<boolean>;
	deleteFilmByTitle(obj, args: FilmMutationDeleteFilmByTitle, context, info): Promise<boolean>;
	updateFilm(obj, args: FilmMutationUpdateFilm, context, info): Promise<Film | null>;
}

export type FilmActorMutationResolvers = {
	createFilmActor(obj, args: FilmActorMutationCreateFilmActor, context, info): Promise<FilmActor | null>;
	deleteFilmActorByActorId(obj, args: FilmActorMutationDeleteFilmActorByActorId, context, info): Promise<boolean>;
	deleteFilmActorByActorIdFilmId(obj, args: FilmActorMutationDeleteFilmActorByActorIdFilmId, context, info): Promise<boolean>;
	deleteFilmActorByFilmId(obj, args: FilmActorMutationDeleteFilmActorByFilmId, context, info): Promise<boolean>;
	updateFilmActor(obj, args: FilmActorMutationUpdateFilmActor, context, info): Promise<FilmActor | null>;
}

export type FilmCategoryMutationResolvers = {
	createFilmCategory(obj, args: FilmCategoryMutationCreateFilmCategory, context, info): Promise<FilmCategory | null>;
	deleteFilmCategoryByCategoryId(obj, args: FilmCategoryMutationDeleteFilmCategoryByCategoryId, context, info): Promise<boolean>;
	deleteFilmCategoryByFilmId(obj, args: FilmCategoryMutationDeleteFilmCategoryByFilmId, context, info): Promise<boolean>;
	deleteFilmCategoryByFilmIdCategoryId(obj, args: FilmCategoryMutationDeleteFilmCategoryByFilmIdCategoryId, context, info): Promise<boolean>;
	updateFilmCategory(obj, args: FilmCategoryMutationUpdateFilmCategory, context, info): Promise<FilmCategory | null>;
}

export type FilmTextMutationResolvers = {
	createFilmText(obj, args: FilmTextMutationCreateFilmText, context, info): Promise<FilmText | null>;
	deleteFilmTextByFilmId(obj, args: FilmTextMutationDeleteFilmTextByFilmId, context, info): Promise<boolean>;
	deleteFilmTextByTitleDescription(obj, args: FilmTextMutationDeleteFilmTextByTitleDescription, context, info): Promise<boolean>;
	updateFilmText(obj, args: FilmTextMutationUpdateFilmText, context, info): Promise<FilmText | null>;
}

export type InventoryMutationResolvers = {
	createInventory(obj, args: InventoryMutationCreateInventory, context, info): Promise<Inventory | null>;
	deleteInventoryByFilmId(obj, args: InventoryMutationDeleteInventoryByFilmId, context, info): Promise<boolean>;
	deleteInventoryByInventoryId(obj, args: InventoryMutationDeleteInventoryByInventoryId, context, info): Promise<boolean>;
	deleteInventoryByStoreId(obj, args: InventoryMutationDeleteInventoryByStoreId, context, info): Promise<boolean>;
	deleteInventoryByStoreIdFilmId(obj, args: InventoryMutationDeleteInventoryByStoreIdFilmId, context, info): Promise<boolean>;
	updateInventory(obj, args: InventoryMutationUpdateInventory, context, info): Promise<Inventory | null>;
}

export type LanguageMutationResolvers = {
	createLanguage(obj, args: LanguageMutationCreateLanguage, context, info): Promise<Language | null>;
	deleteLanguageByLanguageId(obj, args: LanguageMutationDeleteLanguageByLanguageId, context, info): Promise<boolean>;
	updateLanguage(obj, args: LanguageMutationUpdateLanguage, context, info): Promise<Language | null>;
}

export type PaymentMutationResolvers = {
	createPayment(obj, args: PaymentMutationCreatePayment, context, info): Promise<Payment | null>;
	deletePaymentByCustomerId(obj, args: PaymentMutationDeletePaymentByCustomerId, context, info): Promise<boolean>;
	deletePaymentByPaymentId(obj, args: PaymentMutationDeletePaymentByPaymentId, context, info): Promise<boolean>;
	deletePaymentByRentalId(obj, args: PaymentMutationDeletePaymentByRentalId, context, info): Promise<boolean>;
	deletePaymentByStaffId(obj, args: PaymentMutationDeletePaymentByStaffId, context, info): Promise<boolean>;
	updatePayment(obj, args: PaymentMutationUpdatePayment, context, info): Promise<Payment | null>;
}

export type RentalMutationResolvers = {
	createRental(obj, args: RentalMutationCreateRental, context, info): Promise<Rental | null>;
	deleteRentalByCustomerId(obj, args: RentalMutationDeleteRentalByCustomerId, context, info): Promise<boolean>;
	deleteRentalByInventoryId(obj, args: RentalMutationDeleteRentalByInventoryId, context, info): Promise<boolean>;
	deleteRentalByRentalDateInventoryIdCustomerId(obj, args: RentalMutationDeleteRentalByRentalDateInventoryIdCustomerId, context, info): Promise<boolean>;
	deleteRentalByRentalId(obj, args: RentalMutationDeleteRentalByRentalId, context, info): Promise<boolean>;
	deleteRentalByStaffId(obj, args: RentalMutationDeleteRentalByStaffId, context, info): Promise<boolean>;
	updateRental(obj, args: RentalMutationUpdateRental, context, info): Promise<Rental | null>;
}

export type StaffMutationResolvers = {
	createStaff(obj, args: StaffMutationCreateStaff, context, info): Promise<Staff | null>;
	deleteStaffByAddressId(obj, args: StaffMutationDeleteStaffByAddressId, context, info): Promise<boolean>;
	deleteStaffByStaffId(obj, args: StaffMutationDeleteStaffByStaffId, context, info): Promise<boolean>;
	deleteStaffByStoreId(obj, args: StaffMutationDeleteStaffByStoreId, context, info): Promise<boolean>;
	updateStaff(obj, args: StaffMutationUpdateStaff, context, info): Promise<Staff | null>;
}

export type StoreMutationResolvers = {
	createStore(obj, args: StoreMutationCreateStore, context, info): Promise<Store | null>;
	deleteStoreByAddressId(obj, args: StoreMutationDeleteStoreByAddressId, context, info): Promise<boolean>;
	deleteStoreByManagerStaffId(obj, args: StoreMutationDeleteStoreByManagerStaffId, context, info): Promise<boolean>;
	deleteStoreByStoreId(obj, args: StoreMutationDeleteStoreByStoreId, context, info): Promise<boolean>;
	updateStore(obj, args: StoreMutationUpdateStore, context, info): Promise<Store | null>;
}

export type ActorQueryResolvers = {
	readActorByActorId(obj, args: ActorQueryReadActorByActorId, context, info): Promise<Actor | null>;
	readActorByActorIdPageAfter(obj, args: ActorQueryReadActorByActorIdPageAfter, context, info): Promise<Actor[]>;
	readActorByActorIdPageFrom(obj, args: ActorQueryReadActorByActorIdPageFrom, context, info): Promise<Actor[]>;
	readActorByLastNamePageAfter(obj, args: ActorQueryReadActorByLastNamePageAfter, context, info): Promise<Actor[]>;
	readActorByLastNamePageFrom(obj, args: ActorQueryReadActorByLastNamePageFrom, context, info): Promise<Actor[]>;
	readActorByPage(obj, args: ActorQueryReadActorByPage, context, info): Promise<Actor[]>;
	readActorCount(obj, args, context, info): Promise<number>;
}

export type ActorInfoQueryResolvers = {
	readActorInfoByPage(obj, args: ActorInfoQueryReadActorInfoByPage, context, info): Promise<ActorInfo[]>;
	readActorInfoCount(obj, args, context, info): Promise<number>;
}

export type AddressQueryResolvers = {
	readAddressByAddressId(obj, args: AddressQueryReadAddressByAddressId, context, info): Promise<Address | null>;
	readAddressByAddressIdPageAfter(obj, args: AddressQueryReadAddressByAddressIdPageAfter, context, info): Promise<Address[]>;
	readAddressByAddressIdPageFrom(obj, args: AddressQueryReadAddressByAddressIdPageFrom, context, info): Promise<Address[]>;
	readAddressByCityIdPageAfter(obj, args: AddressQueryReadAddressByCityIdPageAfter, context, info): Promise<Address[]>;
	readAddressByCityIdPageFrom(obj, args: AddressQueryReadAddressByCityIdPageFrom, context, info): Promise<Address[]>;
	readAddressByPage(obj, args: AddressQueryReadAddressByPage, context, info): Promise<Address[]>;
	readAddressCount(obj, args, context, info): Promise<number>;
}

export type CategoryQueryResolvers = {
	readCategoryByCategoryId(obj, args: CategoryQueryReadCategoryByCategoryId, context, info): Promise<Category | null>;
	readCategoryByCategoryIdPageAfter(obj, args: CategoryQueryReadCategoryByCategoryIdPageAfter, context, info): Promise<Category[]>;
	readCategoryByCategoryIdPageFrom(obj, args: CategoryQueryReadCategoryByCategoryIdPageFrom, context, info): Promise<Category[]>;
	readCategoryByPage(obj, args: CategoryQueryReadCategoryByPage, context, info): Promise<Category[]>;
	readCategoryCount(obj, args, context, info): Promise<number>;
}

export type CityQueryResolvers = {
	readCityByCityId(obj, args: CityQueryReadCityByCityId, context, info): Promise<City | null>;
	readCityByCityIdPageAfter(obj, args: CityQueryReadCityByCityIdPageAfter, context, info): Promise<City[]>;
	readCityByCityIdPageFrom(obj, args: CityQueryReadCityByCityIdPageFrom, context, info): Promise<City[]>;
	readCityByCountryIdPageAfter(obj, args: CityQueryReadCityByCountryIdPageAfter, context, info): Promise<City[]>;
	readCityByCountryIdPageFrom(obj, args: CityQueryReadCityByCountryIdPageFrom, context, info): Promise<City[]>;
	readCityByPage(obj, args: CityQueryReadCityByPage, context, info): Promise<City[]>;
	readCityCount(obj, args, context, info): Promise<number>;
}

export type CountryQueryResolvers = {
	readCountryByCountryId(obj, args: CountryQueryReadCountryByCountryId, context, info): Promise<Country | null>;
	readCountryByCountryIdPageAfter(obj, args: CountryQueryReadCountryByCountryIdPageAfter, context, info): Promise<Country[]>;
	readCountryByCountryIdPageFrom(obj, args: CountryQueryReadCountryByCountryIdPageFrom, context, info): Promise<Country[]>;
	readCountryByPage(obj, args: CountryQueryReadCountryByPage, context, info): Promise<Country[]>;
	readCountryCount(obj, args, context, info): Promise<number>;
}

export type CustomerQueryResolvers = {
	readCustomerByAddressIdPageAfter(obj, args: CustomerQueryReadCustomerByAddressIdPageAfter, context, info): Promise<Customer[]>;
	readCustomerByAddressIdPageFrom(obj, args: CustomerQueryReadCustomerByAddressIdPageFrom, context, info): Promise<Customer[]>;
	readCustomerByCustomerId(obj, args: CustomerQueryReadCustomerByCustomerId, context, info): Promise<Customer | null>;
	readCustomerByCustomerIdPageAfter(obj, args: CustomerQueryReadCustomerByCustomerIdPageAfter, context, info): Promise<Customer[]>;
	readCustomerByCustomerIdPageFrom(obj, args: CustomerQueryReadCustomerByCustomerIdPageFrom, context, info): Promise<Customer[]>;
	readCustomerByLastNamePageAfter(obj, args: CustomerQueryReadCustomerByLastNamePageAfter, context, info): Promise<Customer[]>;
	readCustomerByLastNamePageFrom(obj, args: CustomerQueryReadCustomerByLastNamePageFrom, context, info): Promise<Customer[]>;
	readCustomerByPage(obj, args: CustomerQueryReadCustomerByPage, context, info): Promise<Customer[]>;
	readCustomerByStoreIdPageAfter(obj, args: CustomerQueryReadCustomerByStoreIdPageAfter, context, info): Promise<Customer[]>;
	readCustomerByStoreIdPageFrom(obj, args: CustomerQueryReadCustomerByStoreIdPageFrom, context, info): Promise<Customer[]>;
	readCustomerCount(obj, args, context, info): Promise<number>;
}

export type CustomerListQueryResolvers = {
	readCustomerListByPage(obj, args: CustomerListQueryReadCustomerListByPage, context, info): Promise<CustomerList[]>;
	readCustomerListCount(obj, args, context, info): Promise<number>;
}

export type FilmQueryResolvers = {
	readFilmByFilmId(obj, args: FilmQueryReadFilmByFilmId, context, info): Promise<Film | null>;
	readFilmByFilmIdPageAfter(obj, args: FilmQueryReadFilmByFilmIdPageAfter, context, info): Promise<Film[]>;
	readFilmByFilmIdPageFrom(obj, args: FilmQueryReadFilmByFilmIdPageFrom, context, info): Promise<Film[]>;
	readFilmByLanguageIdPageAfter(obj, args: FilmQueryReadFilmByLanguageIdPageAfter, context, info): Promise<Film[]>;
	readFilmByLanguageIdPageFrom(obj, args: FilmQueryReadFilmByLanguageIdPageFrom, context, info): Promise<Film[]>;
	readFilmByOriginalLanguageIdPageAfter(obj, args: FilmQueryReadFilmByOriginalLanguageIdPageAfter, context, info): Promise<Film[]>;
	readFilmByOriginalLanguageIdPageFrom(obj, args: FilmQueryReadFilmByOriginalLanguageIdPageFrom, context, info): Promise<Film[]>;
	readFilmByPage(obj, args: FilmQueryReadFilmByPage, context, info): Promise<Film[]>;
	readFilmByTitlePageAfter(obj, args: FilmQueryReadFilmByTitlePageAfter, context, info): Promise<Film[]>;
	readFilmByTitlePageFrom(obj, args: FilmQueryReadFilmByTitlePageFrom, context, info): Promise<Film[]>;
	readFilmCount(obj, args, context, info): Promise<number>;
}

export type FilmActorQueryResolvers = {
	readFilmActorByActorIdFilmId(obj, args: FilmActorQueryReadFilmActorByActorIdFilmId, context, info): Promise<FilmActor | null>;
	readFilmActorByActorIdFilmIdPageAfter(obj, args: FilmActorQueryReadFilmActorByActorIdFilmIdPageAfter, context, info): Promise<FilmActor[]>;
	readFilmActorByActorIdFilmIdPageFrom(obj, args: FilmActorQueryReadFilmActorByActorIdFilmIdPageFrom, context, info): Promise<FilmActor[]>;
	readFilmActorByActorIdPageAfter(obj, args: FilmActorQueryReadFilmActorByActorIdPageAfter, context, info): Promise<FilmActor[]>;
	readFilmActorByActorIdPageFrom(obj, args: FilmActorQueryReadFilmActorByActorIdPageFrom, context, info): Promise<FilmActor[]>;
	readFilmActorByFilmIdPageAfter(obj, args: FilmActorQueryReadFilmActorByFilmIdPageAfter, context, info): Promise<FilmActor[]>;
	readFilmActorByFilmIdPageFrom(obj, args: FilmActorQueryReadFilmActorByFilmIdPageFrom, context, info): Promise<FilmActor[]>;
	readFilmActorByPage(obj, args: FilmActorQueryReadFilmActorByPage, context, info): Promise<FilmActor[]>;
	readFilmActorCount(obj, args, context, info): Promise<number>;
}

export type FilmCategoryQueryResolvers = {
	readFilmCategoryByCategoryIdPageAfter(obj, args: FilmCategoryQueryReadFilmCategoryByCategoryIdPageAfter, context, info): Promise<FilmCategory[]>;
	readFilmCategoryByCategoryIdPageFrom(obj, args: FilmCategoryQueryReadFilmCategoryByCategoryIdPageFrom, context, info): Promise<FilmCategory[]>;
	readFilmCategoryByFilmIdCategoryId(obj, args: FilmCategoryQueryReadFilmCategoryByFilmIdCategoryId, context, info): Promise<FilmCategory | null>;
	readFilmCategoryByFilmIdCategoryIdPageAfter(obj, args: FilmCategoryQueryReadFilmCategoryByFilmIdCategoryIdPageAfter, context, info): Promise<FilmCategory[]>;
	readFilmCategoryByFilmIdCategoryIdPageFrom(obj, args: FilmCategoryQueryReadFilmCategoryByFilmIdCategoryIdPageFrom, context, info): Promise<FilmCategory[]>;
	readFilmCategoryByFilmIdPageAfter(obj, args: FilmCategoryQueryReadFilmCategoryByFilmIdPageAfter, context, info): Promise<FilmCategory[]>;
	readFilmCategoryByFilmIdPageFrom(obj, args: FilmCategoryQueryReadFilmCategoryByFilmIdPageFrom, context, info): Promise<FilmCategory[]>;
	readFilmCategoryByPage(obj, args: FilmCategoryQueryReadFilmCategoryByPage, context, info): Promise<FilmCategory[]>;
	readFilmCategoryCount(obj, args, context, info): Promise<number>;
}

export type FilmListQueryResolvers = {
	readFilmListByPage(obj, args: FilmListQueryReadFilmListByPage, context, info): Promise<FilmList[]>;
	readFilmListCount(obj, args, context, info): Promise<number>;
}

export type FilmTextQueryResolvers = {
	readFilmTextByFilmId(obj, args: FilmTextQueryReadFilmTextByFilmId, context, info): Promise<FilmText | null>;
	readFilmTextByFilmIdPageAfter(obj, args: FilmTextQueryReadFilmTextByFilmIdPageAfter, context, info): Promise<FilmText[]>;
	readFilmTextByFilmIdPageFrom(obj, args: FilmTextQueryReadFilmTextByFilmIdPageFrom, context, info): Promise<FilmText[]>;
	readFilmTextByPage(obj, args: FilmTextQueryReadFilmTextByPage, context, info): Promise<FilmText[]>;
	readFilmTextByTitleDescriptionPageAfter(obj, args: FilmTextQueryReadFilmTextByTitleDescriptionPageAfter, context, info): Promise<FilmText[]>;
	readFilmTextByTitleDescriptionPageFrom(obj, args: FilmTextQueryReadFilmTextByTitleDescriptionPageFrom, context, info): Promise<FilmText[]>;
	readFilmTextCount(obj, args, context, info): Promise<number>;
}

export type InventoryQueryResolvers = {
	readInventoryByFilmIdPageAfter(obj, args: InventoryQueryReadInventoryByFilmIdPageAfter, context, info): Promise<Inventory[]>;
	readInventoryByFilmIdPageFrom(obj, args: InventoryQueryReadInventoryByFilmIdPageFrom, context, info): Promise<Inventory[]>;
	readInventoryByInventoryId(obj, args: InventoryQueryReadInventoryByInventoryId, context, info): Promise<Inventory | null>;
	readInventoryByInventoryIdPageAfter(obj, args: InventoryQueryReadInventoryByInventoryIdPageAfter, context, info): Promise<Inventory[]>;
	readInventoryByInventoryIdPageFrom(obj, args: InventoryQueryReadInventoryByInventoryIdPageFrom, context, info): Promise<Inventory[]>;
	readInventoryByPage(obj, args: InventoryQueryReadInventoryByPage, context, info): Promise<Inventory[]>;
	readInventoryByStoreIdFilmIdPageAfter(obj, args: InventoryQueryReadInventoryByStoreIdFilmIdPageAfter, context, info): Promise<Inventory[]>;
	readInventoryByStoreIdFilmIdPageFrom(obj, args: InventoryQueryReadInventoryByStoreIdFilmIdPageFrom, context, info): Promise<Inventory[]>;
	readInventoryByStoreIdPageAfter(obj, args: InventoryQueryReadInventoryByStoreIdPageAfter, context, info): Promise<Inventory[]>;
	readInventoryByStoreIdPageFrom(obj, args: InventoryQueryReadInventoryByStoreIdPageFrom, context, info): Promise<Inventory[]>;
	readInventoryCount(obj, args, context, info): Promise<number>;
}

export type LanguageQueryResolvers = {
	readLanguageByLanguageId(obj, args: LanguageQueryReadLanguageByLanguageId, context, info): Promise<Language | null>;
	readLanguageByLanguageIdPageAfter(obj, args: LanguageQueryReadLanguageByLanguageIdPageAfter, context, info): Promise<Language[]>;
	readLanguageByLanguageIdPageFrom(obj, args: LanguageQueryReadLanguageByLanguageIdPageFrom, context, info): Promise<Language[]>;
	readLanguageByPage(obj, args: LanguageQueryReadLanguageByPage, context, info): Promise<Language[]>;
	readLanguageCount(obj, args, context, info): Promise<number>;
}

export type NicerButSlowerFilmListQueryResolvers = {
	readNicerButSlowerFilmListByPage(obj, args: NicerButSlowerFilmListQueryReadNicerButSlowerFilmListByPage, context, info): Promise<NicerButSlowerFilmList[]>;
	readNicerButSlowerFilmListCount(obj, args, context, info): Promise<number>;
}

export type PaymentQueryResolvers = {
	readPaymentByCustomerIdPageAfter(obj, args: PaymentQueryReadPaymentByCustomerIdPageAfter, context, info): Promise<Payment[]>;
	readPaymentByCustomerIdPageFrom(obj, args: PaymentQueryReadPaymentByCustomerIdPageFrom, context, info): Promise<Payment[]>;
	readPaymentByPage(obj, args: PaymentQueryReadPaymentByPage, context, info): Promise<Payment[]>;
	readPaymentByPaymentId(obj, args: PaymentQueryReadPaymentByPaymentId, context, info): Promise<Payment | null>;
	readPaymentByPaymentIdPageAfter(obj, args: PaymentQueryReadPaymentByPaymentIdPageAfter, context, info): Promise<Payment[]>;
	readPaymentByPaymentIdPageFrom(obj, args: PaymentQueryReadPaymentByPaymentIdPageFrom, context, info): Promise<Payment[]>;
	readPaymentByRentalIdPageAfter(obj, args: PaymentQueryReadPaymentByRentalIdPageAfter, context, info): Promise<Payment[]>;
	readPaymentByRentalIdPageFrom(obj, args: PaymentQueryReadPaymentByRentalIdPageFrom, context, info): Promise<Payment[]>;
	readPaymentByStaffIdPageAfter(obj, args: PaymentQueryReadPaymentByStaffIdPageAfter, context, info): Promise<Payment[]>;
	readPaymentByStaffIdPageFrom(obj, args: PaymentQueryReadPaymentByStaffIdPageFrom, context, info): Promise<Payment[]>;
	readPaymentCount(obj, args, context, info): Promise<number>;
}

export type RentalQueryResolvers = {
	readRentalByCustomerIdPageAfter(obj, args: RentalQueryReadRentalByCustomerIdPageAfter, context, info): Promise<Rental[]>;
	readRentalByCustomerIdPageFrom(obj, args: RentalQueryReadRentalByCustomerIdPageFrom, context, info): Promise<Rental[]>;
	readRentalByInventoryIdPageAfter(obj, args: RentalQueryReadRentalByInventoryIdPageAfter, context, info): Promise<Rental[]>;
	readRentalByInventoryIdPageFrom(obj, args: RentalQueryReadRentalByInventoryIdPageFrom, context, info): Promise<Rental[]>;
	readRentalByPage(obj, args: RentalQueryReadRentalByPage, context, info): Promise<Rental[]>;
	readRentalByRentalDateInventoryIdCustomerId(obj, args: RentalQueryReadRentalByRentalDateInventoryIdCustomerId, context, info): Promise<Rental | null>;
	readRentalByRentalDateInventoryIdCustomerIdPageAfter(obj, args: RentalQueryReadRentalByRentalDateInventoryIdCustomerIdPageAfter, context, info): Promise<Rental[]>;
	readRentalByRentalDateInventoryIdCustomerIdPageFrom(obj, args: RentalQueryReadRentalByRentalDateInventoryIdCustomerIdPageFrom, context, info): Promise<Rental[]>;
	readRentalByRentalId(obj, args: RentalQueryReadRentalByRentalId, context, info): Promise<Rental | null>;
	readRentalByRentalIdPageAfter(obj, args: RentalQueryReadRentalByRentalIdPageAfter, context, info): Promise<Rental[]>;
	readRentalByRentalIdPageFrom(obj, args: RentalQueryReadRentalByRentalIdPageFrom, context, info): Promise<Rental[]>;
	readRentalByStaffIdPageAfter(obj, args: RentalQueryReadRentalByStaffIdPageAfter, context, info): Promise<Rental[]>;
	readRentalByStaffIdPageFrom(obj, args: RentalQueryReadRentalByStaffIdPageFrom, context, info): Promise<Rental[]>;
	readRentalCount(obj, args, context, info): Promise<number>;
}

export type SalesByFilmCategoryQueryResolvers = {
	readSalesByFilmCategoryByPage(obj, args: SalesByFilmCategoryQueryReadSalesByFilmCategoryByPage, context, info): Promise<SalesByFilmCategory[]>;
	readSalesByFilmCategoryCount(obj, args, context, info): Promise<number>;
}

export type SalesByStoreQueryResolvers = {
	readSalesByStoreByPage(obj, args: SalesByStoreQueryReadSalesByStoreByPage, context, info): Promise<SalesByStore[]>;
	readSalesByStoreCount(obj, args, context, info): Promise<number>;
}

export type StaffQueryResolvers = {
	readStaffByAddressIdPageAfter(obj, args: StaffQueryReadStaffByAddressIdPageAfter, context, info): Promise<Staff[]>;
	readStaffByAddressIdPageFrom(obj, args: StaffQueryReadStaffByAddressIdPageFrom, context, info): Promise<Staff[]>;
	readStaffByPage(obj, args: StaffQueryReadStaffByPage, context, info): Promise<Staff[]>;
	readStaffByStaffId(obj, args: StaffQueryReadStaffByStaffId, context, info): Promise<Staff | null>;
	readStaffByStaffIdPageAfter(obj, args: StaffQueryReadStaffByStaffIdPageAfter, context, info): Promise<Staff[]>;
	readStaffByStaffIdPageFrom(obj, args: StaffQueryReadStaffByStaffIdPageFrom, context, info): Promise<Staff[]>;
	readStaffByStoreIdPageAfter(obj, args: StaffQueryReadStaffByStoreIdPageAfter, context, info): Promise<Staff[]>;
	readStaffByStoreIdPageFrom(obj, args: StaffQueryReadStaffByStoreIdPageFrom, context, info): Promise<Staff[]>;
	readStaffCount(obj, args, context, info): Promise<number>;
}

export type StaffListQueryResolvers = {
	readStaffListByPage(obj, args: StaffListQueryReadStaffListByPage, context, info): Promise<StaffList[]>;
	readStaffListCount(obj, args, context, info): Promise<number>;
}

export type StoreQueryResolvers = {
	readStoreByAddressIdPageAfter(obj, args: StoreQueryReadStoreByAddressIdPageAfter, context, info): Promise<Store[]>;
	readStoreByAddressIdPageFrom(obj, args: StoreQueryReadStoreByAddressIdPageFrom, context, info): Promise<Store[]>;
	readStoreByManagerStaffId(obj, args: StoreQueryReadStoreByManagerStaffId, context, info): Promise<Store | null>;
	readStoreByManagerStaffIdPageAfter(obj, args: StoreQueryReadStoreByManagerStaffIdPageAfter, context, info): Promise<Store[]>;
	readStoreByManagerStaffIdPageFrom(obj, args: StoreQueryReadStoreByManagerStaffIdPageFrom, context, info): Promise<Store[]>;
	readStoreByPage(obj, args: StoreQueryReadStoreByPage, context, info): Promise<Store[]>;
	readStoreByStoreId(obj, args: StoreQueryReadStoreByStoreId, context, info): Promise<Store | null>;
	readStoreByStoreIdPageAfter(obj, args: StoreQueryReadStoreByStoreIdPageAfter, context, info): Promise<Store[]>;
	readStoreByStoreIdPageFrom(obj, args: StoreQueryReadStoreByStoreIdPageFrom, context, info): Promise<Store[]>;
	readStoreCount(obj, args, context, info): Promise<number>;
}

export type EntitySubscriptionResolvers = {
	createdActor: { resolve(payload: EntitySubscriptionPayload): Actor | null };
	createdAddress: { resolve(payload: EntitySubscriptionPayload): Address | null };
	createdCategory: { resolve(payload: EntitySubscriptionPayload): Category | null };
	createdCity: { resolve(payload: EntitySubscriptionPayload): City | null };
	createdCountry: { resolve(payload: EntitySubscriptionPayload): Country | null };
	createdCustomer: { resolve(payload: EntitySubscriptionPayload): Customer | null };
	createdFilm: { resolve(payload: EntitySubscriptionPayload): Film | null };
	createdFilmActor: { resolve(payload: EntitySubscriptionPayload): FilmActor | null };
	createdFilmCategory: { resolve(payload: EntitySubscriptionPayload): FilmCategory | null };
	createdFilmText: { resolve(payload: EntitySubscriptionPayload): FilmText | null };
	createdInventory: { resolve(payload: EntitySubscriptionPayload): Inventory | null };
	createdLanguage: { resolve(payload: EntitySubscriptionPayload): Language | null };
	createdPayment: { resolve(payload: EntitySubscriptionPayload): Payment | null };
	createdRental: { resolve(payload: EntitySubscriptionPayload): Rental | null };
	createdStaff: { resolve(payload: EntitySubscriptionPayload): Staff | null };
	createdStore: { resolve(payload: EntitySubscriptionPayload): Store | null };
	deletedActor: { resolve(payload: EntitySubscriptionPayload): SubscriptionEntityDelete | null };
	deletedAddress: { resolve(payload: EntitySubscriptionPayload): SubscriptionEntityDelete | null };
	deletedCategory: { resolve(payload: EntitySubscriptionPayload): SubscriptionEntityDelete | null };
	deletedCity: { resolve(payload: EntitySubscriptionPayload): SubscriptionEntityDelete | null };
	deletedCountry: { resolve(payload: EntitySubscriptionPayload): SubscriptionEntityDelete | null };
	deletedCustomer: { resolve(payload: EntitySubscriptionPayload): SubscriptionEntityDelete | null };
	deletedFilm: { resolve(payload: EntitySubscriptionPayload): SubscriptionEntityDelete | null };
	deletedFilmActor: { resolve(payload: EntitySubscriptionPayload): SubscriptionEntityDelete | null };
	deletedFilmCategory: { resolve(payload: EntitySubscriptionPayload): SubscriptionEntityDelete | null };
	deletedFilmText: { resolve(payload: EntitySubscriptionPayload): SubscriptionEntityDelete | null };
	deletedInventory: { resolve(payload: EntitySubscriptionPayload): SubscriptionEntityDelete | null };
	deletedLanguage: { resolve(payload: EntitySubscriptionPayload): SubscriptionEntityDelete | null };
	deletedPayment: { resolve(payload: EntitySubscriptionPayload): SubscriptionEntityDelete | null };
	deletedRental: { resolve(payload: EntitySubscriptionPayload): SubscriptionEntityDelete | null };
	deletedStaff: { resolve(payload: EntitySubscriptionPayload): SubscriptionEntityDelete | null };
	deletedStore: { resolve(payload: EntitySubscriptionPayload): SubscriptionEntityDelete | null };
	updatedActor: { resolve(payload: EntitySubscriptionPayload): Actor | null };
	updatedAddress: { resolve(payload: EntitySubscriptionPayload): Address | null };
	updatedCategory: { resolve(payload: EntitySubscriptionPayload): Category | null };
	updatedCity: { resolve(payload: EntitySubscriptionPayload): City | null };
	updatedCountry: { resolve(payload: EntitySubscriptionPayload): Country | null };
	updatedCustomer: { resolve(payload: EntitySubscriptionPayload): Customer | null };
	updatedFilm: { resolve(payload: EntitySubscriptionPayload): Film | null };
	updatedFilmActor: { resolve(payload: EntitySubscriptionPayload): FilmActor | null };
	updatedFilmCategory: { resolve(payload: EntitySubscriptionPayload): FilmCategory | null };
	updatedFilmText: { resolve(payload: EntitySubscriptionPayload): FilmText | null };
	updatedInventory: { resolve(payload: EntitySubscriptionPayload): Inventory | null };
	updatedLanguage: { resolve(payload: EntitySubscriptionPayload): Language | null };
	updatedPayment: { resolve(payload: EntitySubscriptionPayload): Payment | null };
	updatedRental: { resolve(payload: EntitySubscriptionPayload): Rental | null };
	updatedStaff: { resolve(payload: EntitySubscriptionPayload): Staff | null };
	updatedStore: { resolve(payload: EntitySubscriptionPayload): Store | null };
}

export type Resolvers = {
	Blob: typeof GraphQLBlob;
	DateTime: typeof GraphQLDateTime;
	Timestamp: typeof GraphQLTimestamp;
	Year: typeof GraphQLYear;
	Mutation: {
		actor(obj, args, context, info): ActorMutationResolvers;
		address(obj, args, context, info): AddressMutationResolvers;
		category(obj, args, context, info): CategoryMutationResolvers;
		city(obj, args, context, info): CityMutationResolvers;
		country(obj, args, context, info): CountryMutationResolvers;
		customer(obj, args, context, info): CustomerMutationResolvers;
		film(obj, args, context, info): FilmMutationResolvers;
		filmActor(obj, args, context, info): FilmActorMutationResolvers;
		filmCategory(obj, args, context, info): FilmCategoryMutationResolvers;
		filmText(obj, args, context, info): FilmTextMutationResolvers;
		inventory(obj, args, context, info): InventoryMutationResolvers;
		language(obj, args, context, info): LanguageMutationResolvers;
		payment(obj, args, context, info): PaymentMutationResolvers;
		rental(obj, args, context, info): RentalMutationResolvers;
		staff(obj, args, context, info): StaffMutationResolvers;
		store(obj, args, context, info): StoreMutationResolvers;
	};
	ActorMutation: ActorMutationResolvers;
	AddressMutation: AddressMutationResolvers;
	CategoryMutation: CategoryMutationResolvers;
	CityMutation: CityMutationResolvers;
	CountryMutation: CountryMutationResolvers;
	CustomerMutation: CustomerMutationResolvers;
	FilmMutation: FilmMutationResolvers;
	FilmActorMutation: FilmActorMutationResolvers;
	FilmCategoryMutation: FilmCategoryMutationResolvers;
	FilmTextMutation: FilmTextMutationResolvers;
	InventoryMutation: InventoryMutationResolvers;
	LanguageMutation: LanguageMutationResolvers;
	PaymentMutation: PaymentMutationResolvers;
	RentalMutation: RentalMutationResolvers;
	StaffMutation: StaffMutationResolvers;
	StoreMutation: StoreMutationResolvers;
	Query: {
		actor(obj, args, context, info): ActorQueryResolvers;
		actorInfo(obj, args, context, info): ActorInfoQueryResolvers;
		address(obj, args, context, info): AddressQueryResolvers;
		category(obj, args, context, info): CategoryQueryResolvers;
		city(obj, args, context, info): CityQueryResolvers;
		country(obj, args, context, info): CountryQueryResolvers;
		customer(obj, args, context, info): CustomerQueryResolvers;
		customerList(obj, args, context, info): CustomerListQueryResolvers;
		film(obj, args, context, info): FilmQueryResolvers;
		filmActor(obj, args, context, info): FilmActorQueryResolvers;
		filmCategory(obj, args, context, info): FilmCategoryQueryResolvers;
		filmList(obj, args, context, info): FilmListQueryResolvers;
		filmText(obj, args, context, info): FilmTextQueryResolvers;
		inventory(obj, args, context, info): InventoryQueryResolvers;
		language(obj, args, context, info): LanguageQueryResolvers;
		nicerButSlowerFilmList(obj, args, context, info): NicerButSlowerFilmListQueryResolvers;
		payment(obj, args, context, info): PaymentQueryResolvers;
		rental(obj, args, context, info): RentalQueryResolvers;
		salesByFilmCategory(obj, args, context, info): SalesByFilmCategoryQueryResolvers;
		salesByStore(obj, args, context, info): SalesByStoreQueryResolvers;
		staff(obj, args, context, info): StaffQueryResolvers;
		staffList(obj, args, context, info): StaffListQueryResolvers;
		store(obj, args, context, info): StoreQueryResolvers;
	};
	ActorQuery: ActorQueryResolvers;
	ActorInfoQuery: ActorInfoQueryResolvers;
	AddressQuery: AddressQueryResolvers;
	CategoryQuery: CategoryQueryResolvers;
	CityQuery: CityQueryResolvers;
	CountryQuery: CountryQueryResolvers;
	CustomerQuery: CustomerQueryResolvers;
	CustomerListQuery: CustomerListQueryResolvers;
	FilmQuery: FilmQueryResolvers;
	FilmActorQuery: FilmActorQueryResolvers;
	FilmCategoryQuery: FilmCategoryQueryResolvers;
	FilmListQuery: FilmListQueryResolvers;
	FilmTextQuery: FilmTextQueryResolvers;
	InventoryQuery: InventoryQueryResolvers;
	LanguageQuery: LanguageQueryResolvers;
	NicerButSlowerFilmListQuery: NicerButSlowerFilmListQueryResolvers;
	PaymentQuery: PaymentQueryResolvers;
	RentalQuery: RentalQueryResolvers;
	SalesByFilmCategoryQuery: SalesByFilmCategoryQueryResolvers;
	SalesByStoreQuery: SalesByStoreQueryResolvers;
	StaffQuery: StaffQueryResolvers;
	StaffListQuery: StaffListQueryResolvers;
	StoreQuery: StoreQueryResolvers;
	Subscription: {
		entitySubscription: {
			resolve(payload: EntitySubscription): EntitySubscription;
			subscribe(obj, args, context, info): Promise<AsyncIterator<EntitySubscription>>;
		};
	};
	EntitySubscription: EntitySubscriptionResolvers;
}
