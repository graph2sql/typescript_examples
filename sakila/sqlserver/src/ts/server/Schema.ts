export const Schema = `
scalar DateTime
scalar Image

directive @api(enabled: Boolean, create: Boolean!, read: Boolean!, update: Boolean!, delete: Boolean!, subscribe: Boolean!) on OBJECT
directive @autoIncrement on FIELD_DEFINITION
directive @cascade(values: [String!]) on FIELD_DEFINITION
directive @check(expression: String!) on FIELD_DEFINITION
directive @dao(enabled: Boolean, custom: Boolean, create: Boolean!, read: Boolean!, update: Boolean!, delete: Boolean!, pageSize: Int) on OBJECT
directive @decimal on FIELD_DEFINITION
directive @default(expression: String!) on FIELD_DEFINITION
directive @eager(deep: Boolean) on FIELD_DEFINITION
directive @fixed on FIELD_DEFINITION
directive @indexKeys(constraint: String!, columns: [String!]!, ascending: [Boolean!], unique: Boolean!, filter: String) repeatable on OBJECT
directive @inverse on FIELD_DEFINITION
directive @length(value: Int!) on FIELD_DEFINITION
directive @onDelete(value: String!) on FIELD_DEFINITION
directive @owner on FIELD_DEFINITION
directive @precision(value: Int!) on FIELD_DEFINITION
directive @primaryKey on FIELD_DEFINITION
directive @primaryKeys(constraint: String!, columns: [String!]!, ascending: [Boolean!]) on OBJECT
directive @scale(value: Int!) on FIELD_DEFINITION
directive @small on FIELD_DEFINITION
directive @tiny on FIELD_DEFINITION
directive @unique on FIELD_DEFINITION
directive @variable on FIELD_DEFINITION
directive @view(sql: String!) on OBJECT

type Actor
	@api(create: true, read: true, update: true, delete: true, subscribe: true)
	@dao(create: true, read: true, update: true, delete: true)
	@indexKeys(constraint: "idx_actor_last_name", columns: ["lastName"], ascending: [true], unique: false) {
	actorId: Int! @autoIncrement @primaryKey
	firstName: String! @length(value:45) @variable
	lastName: String! @length(value:45) @variable
	lastUpdate: DateTime! @default(expression:"getdate()")
	filmActor: [FilmActor!]!
}

type Address
	@api(create: true, read: true, update: true, delete: true, subscribe: true)
	@dao(create: true, read: true, update: true, delete: true)
	@indexKeys(constraint: "idx_fk_city_id", columns: ["cityId"], ascending: [true], unique: false) {
	addressId: Int! @autoIncrement @primaryKey
	address: String! @length(value:50) @variable
	address2: String @default(expression:"NULL") @length(value:50) @variable
	district: String! @length(value:20) @variable
	postalCode: String @default(expression:"NULL") @length(value:10) @variable
	phone: String! @length(value:20) @variable
	lastUpdate: DateTime! @default(expression:"getdate()")
	cityId: City! @eager @onDelete(value: "CASCADE")
	customer: [Customer!]!
	staff: [Staff!]!
	store: [Store!]!
}

type Category
	@api(create: true, read: true, update: true, delete: true, subscribe: true)
	@dao(create: true, read: true, update: true, delete: true) {
	categoryId: Int! @autoIncrement @primaryKey
	name: String! @length(value:25) @variable
	lastUpdate: DateTime! @default(expression:"getdate()")
	filmCategory: [FilmCategory!]!
}

type City
	@api(create: true, read: true, update: true, delete: true, subscribe: true)
	@dao(create: true, read: true, update: true, delete: true)
	@indexKeys(constraint: "idx_fk_country_id", columns: ["countryId"], ascending: [true], unique: false) {
	cityId: Int! @autoIncrement @primaryKey
	city: String! @length(value:50) @variable
	lastUpdate: DateTime! @default(expression:"getdate()")
	address: [Address!]!
	countryId: Country! @eager @onDelete(value: "CASCADE")
}

type Country
	@api(create: true, read: true, update: true, delete: true, subscribe: true)
	@dao(create: true, read: true, update: true, delete: true) {
	countryId: Int! @autoIncrement @primaryKey
	country: String! @length(value:50) @variable
	lastUpdate: DateTime @default(expression:"getdate()")
	city: [City!]!
}

type Customer
	@api(create: true, read: true, update: true, delete: true, subscribe: true)
	@dao(create: true, read: true, update: true, delete: true)
	@indexKeys(constraint: "idx_fk_address_id", columns: ["addressId"], ascending: [true], unique: false)
	@indexKeys(constraint: "idx_fk_store_id", columns: ["storeId"], ascending: [true], unique: false)
	@indexKeys(constraint: "idx_last_name", columns: ["lastName"], ascending: [true], unique: false) {
	customerId: Int! @autoIncrement @primaryKey
	firstName: String! @length(value:45) @variable
	lastName: String! @length(value:45) @variable
	email: String @default(expression:"NULL") @length(value:50) @variable
	active: String! @default(expression:"Y") @fixed @length(value:1)
	createDate: DateTime! @default(expression:"getdate()")
	lastUpdate: DateTime! @default(expression:"getdate()")
	addressId: Address! @eager @onDelete(value: "CASCADE")
	storeId: Store! @eager
	payment: [Payment!]!
	rental: [Rental!]!
}

type CustomerList
	@view(sql: """SELECT cu.customer_id AS ID, 
       cu.first_name + ' ' + cu.last_name AS name, 
       a.address AS address, 
       a.postal_code AS zip_code,
	   a.phone AS phone, 
	   city.city AS city, 
	   country.country AS country, 
	   case when cu.active=1 then 'active' else '' end AS notes, 
	   cu.store_id AS SID
FROM customer AS cu JOIN address AS a ON cu.address_id = a.address_id JOIN city ON a.city_id = city.city_id
	JOIN country ON city.country_id = country.country_id""") {
	id: Int!
	name: String! @length(value:91) @variable
	address: String! @length(value:50) @variable
	zipCode: String @length(value:10) @variable
	phone: String! @length(value:20) @variable
	city: String! @length(value:50) @variable
	country: String! @length(value:50) @variable
	notes: String! @length(value:6) @variable
	sid: Int!
}

type Film
	@api(create: true, read: true, update: true, delete: true, subscribe: true)
	@dao(create: true, read: true, update: true, delete: true)
	@indexKeys(constraint: "idx_fk_language_id", columns: ["languageId"], ascending: [true], unique: false)
	@indexKeys(constraint: "idx_fk_original_language_id", columns: ["originalLanguageId"], ascending: [true], unique: false) {
	filmId: Int! @autoIncrement @primaryKey
	title: String! @length(value:255) @variable
	description: String @default(expression:"NULL")
	releaseYear: String @length(value:4) @variable
	rentalDuration: Int! @default(expression:"(3)") @tiny
	rentalRate: Float! @decimal @default(expression:"(4.99)") @precision(value:4) @scale(value:2)
	length: Int @default(expression:"NULL") @small
	replacementCost: Float! @decimal @default(expression:"(19.99)") @precision(value:5) @scale(value:2)
	rating: String @check(expression:"([rating]='NC-17' OR [rating]='R' OR [rating]='PG-13' OR [rating]='PG' OR [rating]='G')") @default(expression:"G") @length(value:10) @variable
	specialFeatures: String @check(expression:"([special_features] IS NULL OR [special_features] like '%Trailers%' OR [special_features] like '%Commentaries%' OR [special_features] like '%Deleted Scenes%' OR [special_features] like '%Behind the Scenes%')") @default(expression:"NULL") @length(value:255) @variable
	lastUpdate: DateTime! @default(expression:"getdate()")
	originalLanguageId: Language @eager @onDelete(value: "CASCADE")
	languageId: Language! @eager
	filmActor: [FilmActor!]!
	filmCategory: [FilmCategory!]!
	inventory: [Inventory!]!
}

type FilmActor
	@api(create: true, read: true, update: true, delete: true, subscribe: true)
	@dao(create: true, read: true, update: true, delete: true)
	@indexKeys(constraint: "idx_fk_film_actor_actor", columns: ["actorId"], ascending: [true], unique: false)
	@indexKeys(constraint: "idx_fk_film_actor_film", columns: ["filmId"], ascending: [true], unique: false)
	@primaryKeys(constraint: "PK__film_act__086D31FF96B58E15", columns: ["actorId", "filmId"], ascending: [true,true]) {
	lastUpdate: DateTime! @default(expression:"getdate()")
	actorId: Actor! @eager
	filmId: Film! @eager
}

type FilmCategory
	@api(create: true, read: true, update: true, delete: true, subscribe: true)
	@dao(create: true, read: true, update: true, delete: true)
	@indexKeys(constraint: "idx_fk_film_category_category", columns: ["categoryId"], ascending: [true], unique: false)
	@indexKeys(constraint: "idx_fk_film_category_film", columns: ["filmId"], ascending: [true], unique: false)
	@primaryKeys(constraint: "PK__film_cat__69C38A338DF044E6", columns: ["filmId", "categoryId"], ascending: [true,true]) {
	lastUpdate: DateTime! @default(expression:"getdate()")
	filmId: Film! @eager
	categoryId: Category! @eager
}

type FilmList
	@view(sql: """SELECT film.film_id AS FID, 
       film.title AS title, 
       film.description AS description, 
       category.name AS category, 
       film.rental_rate AS price,
	   film.length AS length, 
	   film.rating AS rating, 
	   actor.first_name+' '+actor.last_name AS actors
FROM category LEFT JOIN film_category ON category.category_id = film_category.category_id LEFT JOIN film ON film_category.film_id = film.film_id
        JOIN film_actor ON film.film_id = film_actor.film_id
	JOIN actor ON film_actor.actor_id = actor.actor_id""") {
	fid: Int
	title: String @length(value:255) @variable
	description: String
	category: String! @length(value:25) @variable
	price: Float @decimal @precision(value:4) @scale(value:2)
	length: Int @small
	rating: String @length(value:10) @variable
	actors: String! @length(value:91) @variable
}

type FilmText
	@api(create: true, read: true, update: true, delete: true, subscribe: true)
	@dao(create: true, read: true, update: true, delete: true) {
	filmId: Int! @primaryKey
	title: String! @length(value:255) @variable
	description: String
}

type Inventory
	@api(create: true, read: true, update: true, delete: true, subscribe: true)
	@dao(create: true, read: true, update: true, delete: true)
	@indexKeys(constraint: "idx_fk_film_id", columns: ["filmId"], ascending: [true], unique: false)
	@indexKeys(constraint: "idx_fk_film_id_store_id", columns: ["storeId", "filmId"], ascending: [true,true], unique: false)
	@indexKeys(constraint: "idx_inventory_store_id", columns: ["storeId"], ascending: [true], unique: false) {
	inventoryId: Int! @autoIncrement @primaryKey
	lastUpdate: DateTime! @default(expression:"getdate()")
	storeId: Store! @eager @onDelete(value: "CASCADE")
	filmId: Film! @eager
	rental: [Rental!]!
}

type Language
	@api(create: true, read: true, update: true, delete: true, subscribe: true)
	@dao(create: true, read: true, update: true, delete: true) {
	languageId: Int! @autoIncrement @primaryKey
	name: String! @fixed @length(value:20)
	lastUpdate: DateTime! @default(expression:"getdate()")
	film: [Film]
}

type Payment
	@api(create: true, read: true, update: true, delete: true, subscribe: true)
	@dao(create: true, read: true, update: true, delete: true)
	@indexKeys(constraint: "idx_fk_customer_id", columns: ["customerId"], ascending: [true], unique: false)
	@indexKeys(constraint: "idx_fk_staff_id", columns: ["staffId"], ascending: [true], unique: false)
	@indexKeys(constraint: "idx_payment_rental_id", columns: ["rentalId"], ascending: [true], unique: false) {
	paymentId: Int! @autoIncrement @primaryKey
	amount: Float! @decimal @precision(value:5) @scale(value:2)
	paymentDate: DateTime!
	lastUpdate: DateTime! @default(expression:"getdate()")
	customerId: Customer! @eager
	rentalId: Rental @eager
	staffId: Staff! @eager
}

type Rental
	@api(create: true, read: true, update: true, delete: true, subscribe: true)
	@dao(create: true, read: true, update: true, delete: true)
	@indexKeys(constraint: "idx_fk_customer_id", columns: ["customerId"], ascending: [true], unique: false)
	@indexKeys(constraint: "idx_fk_inventory_id", columns: ["inventoryId"], ascending: [true], unique: false)
	@indexKeys(constraint: "idx_fk_staff_id", columns: ["staffId"], ascending: [true], unique: false)
	@indexKeys(constraint: "idx_uq", columns: ["rentalDate", "inventoryId", "customerId"], ascending: [true,true,true], unique: true) {
	rentalId: Int! @autoIncrement @primaryKey
	rentalDate: DateTime!
	returnDate: DateTime @default(expression:"NULL")
	lastUpdate: DateTime! @default(expression:"getdate()")
	payment: [Payment]
	customerId: Customer! @eager
	inventoryId: Inventory! @eager @onDelete(value: "CASCADE")
	staffId: Staff! @eager
}

type SalesByFilmCategory
	@view(sql: """SELECT
c.name AS category
, SUM(p.amount) AS total_sales
FROM payment AS p
INNER JOIN rental AS r ON p.rental_id = r.rental_id
INNER JOIN inventory AS i ON r.inventory_id = i.inventory_id
INNER JOIN film AS f ON i.film_id = f.film_id
INNER JOIN film_category AS fc ON f.film_id = fc.film_id
INNER JOIN category AS c ON fc.category_id = c.category_id
GROUP BY c.name""") {
	category: String! @length(value:25) @variable
	totalSales: Float @decimal @precision(value:38) @scale(value:2)
}

type SalesByStore
	@view(sql: """SELECT
  s.store_id
 ,c.city+','+cy.country AS store
 ,m.first_name+' '+ m.last_name AS manager
 ,SUM(p.amount) AS total_sales
FROM payment AS p
INNER JOIN rental AS r ON p.rental_id = r.rental_id
INNER JOIN inventory AS i ON r.inventory_id = i.inventory_id
INNER JOIN store AS s ON i.store_id = s.store_id
INNER JOIN address AS a ON s.address_id = a.address_id
INNER JOIN city AS c ON a.city_id = c.city_id
INNER JOIN country AS cy ON c.country_id = cy.country_id
INNER JOIN staff AS m ON s.manager_staff_id = m.staff_id
GROUP BY   
  s.store_id
, c.city+ ','+cy.country 
, m.first_name+' '+ m.last_name""") {
	storeId: Int!
	store: String! @length(value:101) @variable
	manager: String! @length(value:91) @variable
	totalSales: Float @decimal @precision(value:38) @scale(value:2)
}

type Staff
	@api(create: true, read: true, update: true, delete: true, subscribe: true)
	@dao(create: true, read: true, update: true, delete: true)
	@indexKeys(constraint: "idx_fk_address_id", columns: ["addressId"], ascending: [true], unique: false)
	@indexKeys(constraint: "idx_fk_store_id", columns: ["storeId"], ascending: [true], unique: false) {
	staffId: Int! @autoIncrement @primaryKey
	firstName: String! @length(value:45) @variable
	lastName: String! @length(value:45) @variable
	picture: Image @default(expression:"NULL")
	email: String @default(expression:"NULL") @length(value:50) @variable
	active: Boolean! @default(expression:"(1)")
	username: String! @length(value:16) @variable
	password: String @default(expression:"NULL") @length(value:40) @variable
	lastUpdate: DateTime! @default(expression:"getdate()")
	payment: [Payment!]!
	rental: [Rental!]!
	addressId: Address! @eager
	storeId: Store! @eager @onDelete(value: "CASCADE")
	managerStore: Store @inverse @unique
}

type StaffList
	@view(sql: """SELECT s.staff_id AS ID, 
       s.first_name+' '+s.last_name AS name, 
       a.address AS address, 
       a.postal_code AS zip_code, 
       a.phone AS phone,
	   city.city AS city, 
	   country.country AS country, 
	   s.store_id AS SID
FROM staff AS s JOIN address AS a ON s.address_id = a.address_id JOIN city ON a.city_id = city.city_id
	JOIN country ON city.country_id = country.country_id""") {
	id: Int!
	name: String! @length(value:91) @variable
	address: String! @length(value:50) @variable
	zipCode: String @length(value:10) @variable
	phone: String! @length(value:20) @variable
	city: String! @length(value:50) @variable
	country: String! @length(value:50) @variable
	sid: Int!
}

type Store
	@api(create: true, read: true, update: true, delete: true, subscribe: true)
	@dao(create: true, read: true, update: true, delete: true)
	@indexKeys(constraint: "idx_fk_store_address", columns: ["addressId"], ascending: [true], unique: false) {
	storeId: Int! @autoIncrement @primaryKey
	lastUpdate: DateTime! @default(expression:"getdate()")
	customer: [Customer!]!
	inventory: [Inventory!]!
	staff: [Staff!]!
	managerStaffId: Staff @cascade @eager(deep: true) @owner @unique
	addressId: Address! @eager @onDelete(value: "CASCADE")
}


input ActorFilmActorInput {
	lastUpdate: DateTime!
	filmId: FilmRefInput!
}

input ActorInput {
	actorId: Int
	firstName: String!
	lastName: String!
	lastUpdate: DateTime!
	filmActor: [ActorFilmActorInput!]!
}

input ActorRefInput {
	actorId: Int!
}

input AddressCustomerInput {
	customerId: Int
	firstName: String!
	lastName: String!
	email: String
	active: String!
	createDate: DateTime!
	lastUpdate: DateTime!
	storeId: StoreRefInput!
	payment: [CustomerPaymentInput!]!
	rental: [CustomerRentalInput!]!
}

input AddressInput {
	addressId: Int
	address: String!
	address2: String
	district: String!
	postalCode: String
	phone: String!
	lastUpdate: DateTime!
	cityId: CityRefInput!
	customer: [AddressCustomerInput!]!
	staff: [AddressStaffInput!]!
	store: [AddressStoreInput!]!
}

input AddressRefInput {
	addressId: Int!
}

input AddressStaffInput {
	staffId: Int
	firstName: String!
	lastName: String!
	picture: Image
	email: String
	active: Boolean!
	username: String!
	password: String
	lastUpdate: DateTime!
	payment: [StaffPaymentInput!]!
	rental: [StaffRentalInput!]!
	storeId: StoreRefInput!
}

input AddressStoreInput {
	storeId: Int
	lastUpdate: DateTime!
	customer: [StoreCustomerInput!]!
	inventory: [StoreInventoryInput!]!
	staff: [StoreStaffInput!]!
	managerStaffId: StaffRefInput
}

input CategoryFilmCategoryInput {
	lastUpdate: DateTime!
	filmId: FilmRefInput!
}

input CategoryInput {
	categoryId: Int
	name: String!
	lastUpdate: DateTime!
	filmCategory: [CategoryFilmCategoryInput!]!
}

input CategoryRefInput {
	categoryId: Int!
}

input CityAddressInput {
	addressId: Int
	address: String!
	address2: String
	district: String!
	postalCode: String
	phone: String!
	lastUpdate: DateTime!
	customer: [AddressCustomerInput!]!
	staff: [AddressStaffInput!]!
	store: [AddressStoreInput!]!
}

input CityInput {
	cityId: Int
	city: String!
	lastUpdate: DateTime!
	address: [CityAddressInput!]!
	countryId: CountryRefInput!
}

input CityRefInput {
	cityId: Int!
}

input CountryCityInput {
	cityId: Int
	city: String!
	lastUpdate: DateTime!
	address: [CityAddressInput!]!
}

input CountryInput {
	countryId: Int
	country: String!
	lastUpdate: DateTime
	city: [CountryCityInput!]!
}

input CountryRefInput {
	countryId: Int!
}

input CustomerInput {
	customerId: Int
	firstName: String!
	lastName: String!
	email: String
	active: String!
	createDate: DateTime!
	lastUpdate: DateTime!
	addressId: AddressRefInput!
	storeId: StoreRefInput!
	payment: [CustomerPaymentInput!]!
	rental: [CustomerRentalInput!]!
}

input CustomerListInput {
	id: Int!
	name: String!
	address: String!
	zipCode: String
	phone: String!
	city: String!
	country: String!
	notes: String!
	sid: Int!
}

input CustomerPaymentInput {
	paymentId: Int
	amount: Float!
	paymentDate: DateTime!
	lastUpdate: DateTime!
	rentalId: RentalRefInput
	staffId: StaffRefInput!
}

input CustomerRefInput {
	customerId: Int!
}

input CustomerRentalInput {
	rentalId: Int
	rentalDate: DateTime!
	returnDate: DateTime
	lastUpdate: DateTime!
	payment: [RentalPaymentInput]!
	inventoryId: InventoryRefInput!
	staffId: StaffRefInput!
}

input FilmActorInput {
	lastUpdate: DateTime!
	actorId: ActorRefInput!
	filmId: FilmRefInput!
}

input FilmCategoryInput {
	lastUpdate: DateTime!
	filmId: FilmRefInput!
	categoryId: CategoryRefInput!
}

input FilmFilmActorInput {
	lastUpdate: DateTime!
	actorId: ActorRefInput!
}

input FilmFilmCategoryInput {
	lastUpdate: DateTime!
	categoryId: CategoryRefInput!
}

input FilmInput {
	filmId: Int
	title: String!
	description: String
	releaseYear: String
	rentalDuration: Int!
	rentalRate: Float!
	length: Int
	replacementCost: Float!
	rating: String
	specialFeatures: String
	lastUpdate: DateTime!
	originalLanguageId: LanguageRefInput
	languageId: LanguageRefInput!
	filmActor: [FilmFilmActorInput!]!
	filmCategory: [FilmFilmCategoryInput!]!
	inventory: [FilmInventoryInput!]!
}

input FilmInventoryInput {
	inventoryId: Int
	lastUpdate: DateTime!
	storeId: StoreRefInput!
	rental: [InventoryRentalInput!]!
}

input FilmListInput {
	fid: Int
	title: String
	description: String
	category: String!
	price: Float
	length: Int
	rating: String
	actors: String!
}

input FilmRefInput {
	filmId: Int!
}

input FilmTextInput {
	filmId: Int!
	title: String!
	description: String
}

input InventoryInput {
	inventoryId: Int
	lastUpdate: DateTime!
	storeId: StoreRefInput!
	filmId: FilmRefInput!
	rental: [InventoryRentalInput!]!
}

input InventoryRefInput {
	inventoryId: Int!
}

input InventoryRentalInput {
	rentalId: Int
	rentalDate: DateTime!
	returnDate: DateTime
	lastUpdate: DateTime!
	payment: [RentalPaymentInput]!
	customerId: CustomerRefInput!
	staffId: StaffRefInput!
}

input LanguageFilmInput {
	filmId: Int
	title: String!
	description: String
	releaseYear: String
	rentalDuration: Int!
	rentalRate: Float!
	length: Int
	replacementCost: Float!
	rating: String
	specialFeatures: String
	lastUpdate: DateTime!
	filmActor: [FilmFilmActorInput!]!
	filmCategory: [FilmFilmCategoryInput!]!
	inventory: [FilmInventoryInput!]!
}

input LanguageInput {
	languageId: Int
	name: String!
	lastUpdate: DateTime!
	film: [LanguageFilmInput]!
}

input LanguageRefInput {
	languageId: Int!
}

input PaymentInput {
	paymentId: Int
	amount: Float!
	paymentDate: DateTime!
	lastUpdate: DateTime!
	customerId: CustomerRefInput!
	rentalId: RentalRefInput
	staffId: StaffRefInput!
}

input RentalInput {
	rentalId: Int
	rentalDate: DateTime!
	returnDate: DateTime
	lastUpdate: DateTime!
	payment: [RentalPaymentInput]!
	customerId: CustomerRefInput!
	inventoryId: InventoryRefInput!
	staffId: StaffRefInput!
}

input RentalPaymentInput {
	paymentId: Int
	amount: Float!
	paymentDate: DateTime!
	lastUpdate: DateTime!
	customerId: CustomerRefInput!
	staffId: StaffRefInput!
}

input RentalRefInput {
	rentalId: Int!
}

input SalesByFilmCategoryInput {
	category: String!
	totalSales: Float
}

input SalesByStoreInput {
	storeId: Int!
	store: String!
	manager: String!
	totalSales: Float
}

input StaffInput {
	staffId: Int
	firstName: String!
	lastName: String!
	picture: Image
	email: String
	active: Boolean!
	username: String!
	password: String
	lastUpdate: DateTime!
	payment: [StaffPaymentInput!]!
	rental: [StaffRentalInput!]!
	addressId: AddressRefInput!
	storeId: StoreRefInput!
}

input StaffListInput {
	id: Int!
	name: String!
	address: String!
	zipCode: String
	phone: String!
	city: String!
	country: String!
	sid: Int!
}

input StaffPaymentInput {
	paymentId: Int
	amount: Float!
	paymentDate: DateTime!
	lastUpdate: DateTime!
	customerId: CustomerRefInput!
	rentalId: RentalRefInput
}

input StaffRefInput {
	staffId: Int!
}

input StaffRentalInput {
	rentalId: Int
	rentalDate: DateTime!
	returnDate: DateTime
	lastUpdate: DateTime!
	payment: [RentalPaymentInput]!
	customerId: CustomerRefInput!
	inventoryId: InventoryRefInput!
}

input StoreCustomerInput {
	customerId: Int
	firstName: String!
	lastName: String!
	email: String
	active: String!
	createDate: DateTime!
	lastUpdate: DateTime!
	addressId: AddressRefInput!
	payment: [CustomerPaymentInput!]!
	rental: [CustomerRentalInput!]!
}

input StoreInput {
	storeId: Int
	lastUpdate: DateTime!
	customer: [StoreCustomerInput!]!
	inventory: [StoreInventoryInput!]!
	staff: [StoreStaffInput!]!
	managerStaffId: StaffRefInput
	addressId: AddressRefInput!
}

input StoreInventoryInput {
	inventoryId: Int
	lastUpdate: DateTime!
	filmId: FilmRefInput!
	rental: [InventoryRentalInput!]!
}

input StoreRefInput {
	storeId: Int!
}

input StoreStaffInput {
	staffId: Int
	firstName: String!
	lastName: String!
	picture: Image
	email: String
	active: Boolean!
	username: String!
	password: String
	lastUpdate: DateTime!
	payment: [StaffPaymentInput!]!
	rental: [StaffRentalInput!]!
	addressId: AddressRefInput!
}
type Mutation {
	actor: ActorMutation!
	address: AddressMutation!
	category: CategoryMutation!
	city: CityMutation!
	country: CountryMutation!
	customer: CustomerMutation!
	film: FilmMutation!
	filmActor: FilmActorMutation!
	filmCategory: FilmCategoryMutation!
	filmText: FilmTextMutation!
	inventory: InventoryMutation!
	language: LanguageMutation!
	payment: PaymentMutation!
	rental: RentalMutation!
	staff: StaffMutation!
	store: StoreMutation!
}

type Query {
	actor: ActorQuery!
	address: AddressQuery!
	category: CategoryQuery!
	city: CityQuery!
	country: CountryQuery!
	customer: CustomerQuery!
	customerList: CustomerListQuery!
	film: FilmQuery!
	filmActor: FilmActorQuery!
	filmCategory: FilmCategoryQuery!
	filmList: FilmListQuery!
	filmText: FilmTextQuery!
	inventory: InventoryQuery!
	language: LanguageQuery!
	payment: PaymentQuery!
	rental: RentalQuery!
	salesByFilmCategory: SalesByFilmCategoryQuery!
	salesByStore: SalesByStoreQuery!
	staff: StaffQuery!
	staffList: StaffListQuery!
	store: StoreQuery!
}

type Subscription {
	entitySubscription: EntitySubscription!
}

enum SubscriptionAction {
	created
	deleted
	updated
}

union SubscriptionData = Actor | Address | Category | City | Country | Customer | Film | FilmActor | FilmCategory | FilmText | Inventory | Language | Payment | Rental | Staff | Store | SubscriptionEntityDelete

type EntitySubscriptionPayload {
	entity: String!
	action: SubscriptionAction!
	data: SubscriptionData!
}

input SortOrder {
	columnName: String!
	ascending: Boolean!
}

type ActorMutation {
	createActor(actor: ActorInput!): Actor
	deleteActorByActorId(actorId: Int!): Boolean!
	deleteActorByLastName(lastName: String!): Boolean!
	updateActor(actor: ActorInput!): Actor
}

type AddressMutation {
	createAddress(address: AddressInput!): Address
	deleteAddressByAddressId(addressId: Int!): Boolean!
	deleteAddressByCityId(cityId: CityRefInput!): Boolean!
	updateAddress(address: AddressInput!): Address
}

type CategoryMutation {
	createCategory(category: CategoryInput!): Category
	deleteCategoryByCategoryId(categoryId: Int!): Boolean!
	updateCategory(category: CategoryInput!): Category
}

type CityMutation {
	createCity(city: CityInput!): City
	deleteCityByCityId(cityId: Int!): Boolean!
	deleteCityByCountryId(countryId: CountryRefInput!): Boolean!
	updateCity(city: CityInput!): City
}

type CountryMutation {
	createCountry(country: CountryInput!): Country
	deleteCountryByCountryId(countryId: Int!): Boolean!
	updateCountry(country: CountryInput!): Country
}

type CustomerMutation {
	createCustomer(customer: CustomerInput!): Customer
	deleteCustomerByAddressId(addressId: AddressRefInput!): Boolean!
	deleteCustomerByCustomerId(customerId: Int!): Boolean!
	deleteCustomerByLastName(lastName: String!): Boolean!
	deleteCustomerByStoreId(storeId: StoreRefInput!): Boolean!
	updateCustomer(customer: CustomerInput!): Customer
}

type FilmMutation {
	createFilm(film: FilmInput!): Film
	deleteFilmByFilmId(filmId: Int!): Boolean!
	deleteFilmByLanguageId(languageId: LanguageRefInput!): Boolean!
	deleteFilmByOriginalLanguageId(originalLanguageId: LanguageRefInput!): Boolean!
	updateFilm(film: FilmInput!): Film
}

type FilmActorMutation {
	createFilmActor(filmActor: FilmActorInput!): FilmActor
	deleteFilmActorByActorId(actorId: ActorRefInput!): Boolean!
	deleteFilmActorByActorIdFilmId(actorId: ActorRefInput!, filmId: FilmRefInput!): Boolean!
	deleteFilmActorByFilmId(filmId: FilmRefInput!): Boolean!
	updateFilmActor(filmActor: FilmActorInput!): FilmActor
}

type FilmCategoryMutation {
	createFilmCategory(filmCategory: FilmCategoryInput!): FilmCategory
	deleteFilmCategoryByCategoryId(categoryId: CategoryRefInput!): Boolean!
	deleteFilmCategoryByFilmId(filmId: FilmRefInput!): Boolean!
	deleteFilmCategoryByFilmIdCategoryId(filmId: FilmRefInput!, categoryId: CategoryRefInput!): Boolean!
	updateFilmCategory(filmCategory: FilmCategoryInput!): FilmCategory
}

type FilmTextMutation {
	createFilmText(filmText: FilmTextInput!): FilmText
	deleteFilmTextByFilmId(filmId: Int!): Boolean!
	updateFilmText(filmText: FilmTextInput!): FilmText
}

type InventoryMutation {
	createInventory(inventory: InventoryInput!): Inventory
	deleteInventoryByFilmId(filmId: FilmRefInput!): Boolean!
	deleteInventoryByInventoryId(inventoryId: Int!): Boolean!
	deleteInventoryByStoreId(storeId: StoreRefInput!): Boolean!
	deleteInventoryByStoreIdFilmId(storeId: StoreRefInput!, filmId: FilmRefInput!): Boolean!
	updateInventory(inventory: InventoryInput!): Inventory
}

type LanguageMutation {
	createLanguage(language: LanguageInput!): Language
	deleteLanguageByLanguageId(languageId: Int!): Boolean!
	updateLanguage(language: LanguageInput!): Language
}

type PaymentMutation {
	createPayment(payment: PaymentInput!): Payment
	deletePaymentByCustomerId(customerId: CustomerRefInput!): Boolean!
	deletePaymentByPaymentId(paymentId: Int!): Boolean!
	deletePaymentByRentalId(rentalId: RentalRefInput!): Boolean!
	deletePaymentByStaffId(staffId: StaffRefInput!): Boolean!
	updatePayment(payment: PaymentInput!): Payment
}

type RentalMutation {
	createRental(rental: RentalInput!): Rental
	deleteRentalByCustomerId(customerId: CustomerRefInput!): Boolean!
	deleteRentalByInventoryId(inventoryId: InventoryRefInput!): Boolean!
	deleteRentalByRentalDateInventoryIdCustomerId(rentalDate: DateTime!, inventoryId: InventoryRefInput!, customerId: CustomerRefInput!): Boolean!
	deleteRentalByRentalId(rentalId: Int!): Boolean!
	deleteRentalByStaffId(staffId: StaffRefInput!): Boolean!
	updateRental(rental: RentalInput!): Rental
}

type StaffMutation {
	createStaff(staff: StaffInput!): Staff
	deleteStaffByAddressId(addressId: AddressRefInput!): Boolean!
	deleteStaffByStaffId(staffId: Int!): Boolean!
	deleteStaffByStoreId(storeId: StoreRefInput!): Boolean!
	updateStaff(staff: StaffInput!): Staff
}

type StoreMutation {
	createStore(store: StoreInput!): Store
	deleteStoreByAddressId(addressId: AddressRefInput!): Boolean!
	deleteStoreByManagerStaffId(managerStaffId: StaffRefInput!): Boolean!
	deleteStoreByStoreId(storeId: Int!): Boolean!
	updateStore(store: StoreInput!): Store
}

type ActorQuery {
	readActorByActorId(actorId: Int!): Actor
	readActorByActorIdPageAfter(actorId: Int!, limit: Int!, ): [Actor!]!
	readActorByActorIdPageFrom(actorId: Int!, limit: Int!, ): [Actor!]!
	readActorByLastNamePageAfter(lastName: String!, limit: Int!, ): [Actor!]!
	readActorByLastNamePageFrom(lastName: String!, limit: Int!, ): [Actor!]!
	readActorByPage(start: Int!, limit: Int!, order: [SortOrder!]!): [Actor!]!
	readActorCount: Int!
}

type AddressQuery {
	readAddressByAddressId(addressId: Int!): Address
	readAddressByAddressIdPageAfter(addressId: Int!, limit: Int!, ): [Address!]!
	readAddressByAddressIdPageFrom(addressId: Int!, limit: Int!, ): [Address!]!
	readAddressByCityIdPageAfter(cityId: CityRefInput!, limit: Int!, ): [Address!]!
	readAddressByCityIdPageFrom(cityId: CityRefInput!, limit: Int!, ): [Address!]!
	readAddressByPage(start: Int!, limit: Int!, order: [SortOrder!]!): [Address!]!
	readAddressCount: Int!
}

type CategoryQuery {
	readCategoryByCategoryId(categoryId: Int!): Category
	readCategoryByCategoryIdPageAfter(categoryId: Int!, limit: Int!, ): [Category!]!
	readCategoryByCategoryIdPageFrom(categoryId: Int!, limit: Int!, ): [Category!]!
	readCategoryByPage(start: Int!, limit: Int!, order: [SortOrder!]!): [Category!]!
	readCategoryCount: Int!
}

type CityQuery {
	readCityByCityId(cityId: Int!): City
	readCityByCityIdPageAfter(cityId: Int!, limit: Int!, ): [City!]!
	readCityByCityIdPageFrom(cityId: Int!, limit: Int!, ): [City!]!
	readCityByCountryIdPageAfter(countryId: CountryRefInput!, limit: Int!, ): [City!]!
	readCityByCountryIdPageFrom(countryId: CountryRefInput!, limit: Int!, ): [City!]!
	readCityByPage(start: Int!, limit: Int!, order: [SortOrder!]!): [City!]!
	readCityCount: Int!
}

type CountryQuery {
	readCountryByCountryId(countryId: Int!): Country
	readCountryByCountryIdPageAfter(countryId: Int!, limit: Int!, ): [Country!]!
	readCountryByCountryIdPageFrom(countryId: Int!, limit: Int!, ): [Country!]!
	readCountryByPage(start: Int!, limit: Int!, order: [SortOrder!]!): [Country!]!
	readCountryCount: Int!
}

type CustomerQuery {
	readCustomerByAddressIdPageAfter(addressId: AddressRefInput!, limit: Int!, ): [Customer!]!
	readCustomerByAddressIdPageFrom(addressId: AddressRefInput!, limit: Int!, ): [Customer!]!
	readCustomerByCustomerId(customerId: Int!): Customer
	readCustomerByCustomerIdPageAfter(customerId: Int!, limit: Int!, ): [Customer!]!
	readCustomerByCustomerIdPageFrom(customerId: Int!, limit: Int!, ): [Customer!]!
	readCustomerByLastNamePageAfter(lastName: String!, limit: Int!, ): [Customer!]!
	readCustomerByLastNamePageFrom(lastName: String!, limit: Int!, ): [Customer!]!
	readCustomerByPage(start: Int!, limit: Int!, order: [SortOrder!]!): [Customer!]!
	readCustomerByStoreIdPageAfter(storeId: StoreRefInput!, limit: Int!, ): [Customer!]!
	readCustomerByStoreIdPageFrom(storeId: StoreRefInput!, limit: Int!, ): [Customer!]!
	readCustomerCount: Int!
}

type CustomerListQuery {
	readCustomerListByPage(start: Int!, limit: Int!, order: [SortOrder!]!): [CustomerList!]!
	readCustomerListCount: Int!
}

type FilmQuery {
	readFilmByFilmId(filmId: Int!): Film
	readFilmByFilmIdPageAfter(filmId: Int!, limit: Int!, ): [Film!]!
	readFilmByFilmIdPageFrom(filmId: Int!, limit: Int!, ): [Film!]!
	readFilmByLanguageIdPageAfter(languageId: LanguageRefInput!, limit: Int!, ): [Film!]!
	readFilmByLanguageIdPageFrom(languageId: LanguageRefInput!, limit: Int!, ): [Film!]!
	readFilmByOriginalLanguageIdPageAfter(originalLanguageId: LanguageRefInput!, limit: Int!, ): [Film!]!
	readFilmByOriginalLanguageIdPageFrom(originalLanguageId: LanguageRefInput!, limit: Int!, ): [Film!]!
	readFilmByPage(start: Int!, limit: Int!, order: [SortOrder!]!): [Film!]!
	readFilmCount: Int!
}

type FilmActorQuery {
	readFilmActorByActorIdFilmId(actorId: ActorRefInput!, filmId: FilmRefInput!): FilmActor
	readFilmActorByActorIdFilmIdPageAfter(actorId: ActorRefInput!, filmId: FilmRefInput!, limit: Int!, ): [FilmActor!]!
	readFilmActorByActorIdFilmIdPageFrom(actorId: ActorRefInput!, filmId: FilmRefInput!, limit: Int!, ): [FilmActor!]!
	readFilmActorByActorIdPageAfter(actorId: ActorRefInput!, limit: Int!, ): [FilmActor!]!
	readFilmActorByActorIdPageFrom(actorId: ActorRefInput!, limit: Int!, ): [FilmActor!]!
	readFilmActorByFilmIdPageAfter(filmId: FilmRefInput!, limit: Int!, ): [FilmActor!]!
	readFilmActorByFilmIdPageFrom(filmId: FilmRefInput!, limit: Int!, ): [FilmActor!]!
	readFilmActorByPage(start: Int!, limit: Int!, order: [SortOrder!]!): [FilmActor!]!
	readFilmActorCount: Int!
}

type FilmCategoryQuery {
	readFilmCategoryByCategoryIdPageAfter(categoryId: CategoryRefInput!, limit: Int!, ): [FilmCategory!]!
	readFilmCategoryByCategoryIdPageFrom(categoryId: CategoryRefInput!, limit: Int!, ): [FilmCategory!]!
	readFilmCategoryByFilmIdCategoryId(filmId: FilmRefInput!, categoryId: CategoryRefInput!): FilmCategory
	readFilmCategoryByFilmIdCategoryIdPageAfter(filmId: FilmRefInput!, categoryId: CategoryRefInput!, limit: Int!, ): [FilmCategory!]!
	readFilmCategoryByFilmIdCategoryIdPageFrom(filmId: FilmRefInput!, categoryId: CategoryRefInput!, limit: Int!, ): [FilmCategory!]!
	readFilmCategoryByFilmIdPageAfter(filmId: FilmRefInput!, limit: Int!, ): [FilmCategory!]!
	readFilmCategoryByFilmIdPageFrom(filmId: FilmRefInput!, limit: Int!, ): [FilmCategory!]!
	readFilmCategoryByPage(start: Int!, limit: Int!, order: [SortOrder!]!): [FilmCategory!]!
	readFilmCategoryCount: Int!
}

type FilmListQuery {
	readFilmListByPage(start: Int!, limit: Int!, order: [SortOrder!]!): [FilmList!]!
	readFilmListCount: Int!
}

type FilmTextQuery {
	readFilmTextByFilmId(filmId: Int!): FilmText
	readFilmTextByFilmIdPageAfter(filmId: Int!, limit: Int!, ): [FilmText!]!
	readFilmTextByFilmIdPageFrom(filmId: Int!, limit: Int!, ): [FilmText!]!
	readFilmTextByPage(start: Int!, limit: Int!, order: [SortOrder!]!): [FilmText!]!
	readFilmTextCount: Int!
}

type InventoryQuery {
	readInventoryByFilmIdPageAfter(filmId: FilmRefInput!, limit: Int!, ): [Inventory!]!
	readInventoryByFilmIdPageFrom(filmId: FilmRefInput!, limit: Int!, ): [Inventory!]!
	readInventoryByInventoryId(inventoryId: Int!): Inventory
	readInventoryByInventoryIdPageAfter(inventoryId: Int!, limit: Int!, ): [Inventory!]!
	readInventoryByInventoryIdPageFrom(inventoryId: Int!, limit: Int!, ): [Inventory!]!
	readInventoryByPage(start: Int!, limit: Int!, order: [SortOrder!]!): [Inventory!]!
	readInventoryByStoreIdFilmIdPageAfter(storeId: StoreRefInput!, filmId: FilmRefInput!, limit: Int!, ): [Inventory!]!
	readInventoryByStoreIdFilmIdPageFrom(storeId: StoreRefInput!, filmId: FilmRefInput!, limit: Int!, ): [Inventory!]!
	readInventoryByStoreIdPageAfter(storeId: StoreRefInput!, limit: Int!, ): [Inventory!]!
	readInventoryByStoreIdPageFrom(storeId: StoreRefInput!, limit: Int!, ): [Inventory!]!
	readInventoryCount: Int!
}

type LanguageQuery {
	readLanguageByLanguageId(languageId: Int!): Language
	readLanguageByLanguageIdPageAfter(languageId: Int!, limit: Int!, ): [Language!]!
	readLanguageByLanguageIdPageFrom(languageId: Int!, limit: Int!, ): [Language!]!
	readLanguageByPage(start: Int!, limit: Int!, order: [SortOrder!]!): [Language!]!
	readLanguageCount: Int!
}

type PaymentQuery {
	readPaymentByCustomerIdPageAfter(customerId: CustomerRefInput!, limit: Int!, ): [Payment!]!
	readPaymentByCustomerIdPageFrom(customerId: CustomerRefInput!, limit: Int!, ): [Payment!]!
	readPaymentByPage(start: Int!, limit: Int!, order: [SortOrder!]!): [Payment!]!
	readPaymentByPaymentId(paymentId: Int!): Payment
	readPaymentByPaymentIdPageAfter(paymentId: Int!, limit: Int!, ): [Payment!]!
	readPaymentByPaymentIdPageFrom(paymentId: Int!, limit: Int!, ): [Payment!]!
	readPaymentByRentalIdPageAfter(rentalId: RentalRefInput!, limit: Int!, ): [Payment!]!
	readPaymentByRentalIdPageFrom(rentalId: RentalRefInput!, limit: Int!, ): [Payment!]!
	readPaymentByStaffIdPageAfter(staffId: StaffRefInput!, limit: Int!, ): [Payment!]!
	readPaymentByStaffIdPageFrom(staffId: StaffRefInput!, limit: Int!, ): [Payment!]!
	readPaymentCount: Int!
}

type RentalQuery {
	readRentalByCustomerIdPageAfter(customerId: CustomerRefInput!, limit: Int!, ): [Rental!]!
	readRentalByCustomerIdPageFrom(customerId: CustomerRefInput!, limit: Int!, ): [Rental!]!
	readRentalByInventoryIdPageAfter(inventoryId: InventoryRefInput!, limit: Int!, ): [Rental!]!
	readRentalByInventoryIdPageFrom(inventoryId: InventoryRefInput!, limit: Int!, ): [Rental!]!
	readRentalByPage(start: Int!, limit: Int!, order: [SortOrder!]!): [Rental!]!
	readRentalByRentalDateInventoryIdCustomerId(rentalDate: DateTime!, inventoryId: InventoryRefInput!, customerId: CustomerRefInput!): Rental
	readRentalByRentalDateInventoryIdCustomerIdPageAfter(rentalDate: DateTime!, inventoryId: InventoryRefInput!, customerId: CustomerRefInput!, limit: Int!, ): [Rental!]!
	readRentalByRentalDateInventoryIdCustomerIdPageFrom(rentalDate: DateTime!, inventoryId: InventoryRefInput!, customerId: CustomerRefInput!, limit: Int!, ): [Rental!]!
	readRentalByRentalId(rentalId: Int!): Rental
	readRentalByRentalIdPageAfter(rentalId: Int!, limit: Int!, ): [Rental!]!
	readRentalByRentalIdPageFrom(rentalId: Int!, limit: Int!, ): [Rental!]!
	readRentalByStaffIdPageAfter(staffId: StaffRefInput!, limit: Int!, ): [Rental!]!
	readRentalByStaffIdPageFrom(staffId: StaffRefInput!, limit: Int!, ): [Rental!]!
	readRentalCount: Int!
}

type SalesByFilmCategoryQuery {
	readSalesByFilmCategoryByPage(start: Int!, limit: Int!, order: [SortOrder!]!): [SalesByFilmCategory!]!
	readSalesByFilmCategoryCount: Int!
}

type SalesByStoreQuery {
	readSalesByStoreByPage(start: Int!, limit: Int!, order: [SortOrder!]!): [SalesByStore!]!
	readSalesByStoreCount: Int!
}

type StaffQuery {
	readStaffByAddressIdPageAfter(addressId: AddressRefInput!, limit: Int!, ): [Staff!]!
	readStaffByAddressIdPageFrom(addressId: AddressRefInput!, limit: Int!, ): [Staff!]!
	readStaffByPage(start: Int!, limit: Int!, order: [SortOrder!]!): [Staff!]!
	readStaffByStaffId(staffId: Int!): Staff
	readStaffByStaffIdPageAfter(staffId: Int!, limit: Int!, ): [Staff!]!
	readStaffByStaffIdPageFrom(staffId: Int!, limit: Int!, ): [Staff!]!
	readStaffByStoreIdPageAfter(storeId: StoreRefInput!, limit: Int!, ): [Staff!]!
	readStaffByStoreIdPageFrom(storeId: StoreRefInput!, limit: Int!, ): [Staff!]!
	readStaffCount: Int!
}

type StaffListQuery {
	readStaffListByPage(start: Int!, limit: Int!, order: [SortOrder!]!): [StaffList!]!
	readStaffListCount: Int!
}

type StoreQuery {
	readStoreByAddressIdPageAfter(addressId: AddressRefInput!, limit: Int!, ): [Store!]!
	readStoreByAddressIdPageFrom(addressId: AddressRefInput!, limit: Int!, ): [Store!]!
	readStoreByManagerStaffId(managerStaffId: StaffRefInput!): Store
	readStoreByManagerStaffIdPageAfter(managerStaffId: StaffRefInput!, limit: Int!, ): [Store!]!
	readStoreByManagerStaffIdPageFrom(managerStaffId: StaffRefInput!, limit: Int!, ): [Store!]!
	readStoreByPage(start: Int!, limit: Int!, order: [SortOrder!]!): [Store!]!
	readStoreByStoreId(storeId: Int!): Store
	readStoreByStoreIdPageAfter(storeId: Int!, limit: Int!, ): [Store!]!
	readStoreByStoreIdPageFrom(storeId: Int!, limit: Int!, ): [Store!]!
	readStoreCount: Int!
}

type SubscriptionEntityDelete {
	entity: String!
	rowsDeleted: Int!
}

type EntitySubscription {
	createdActor: Actor
	createdAddress: Address
	createdCategory: Category
	createdCity: City
	createdCountry: Country
	createdCustomer: Customer
	createdFilm: Film
	createdFilmActor: FilmActor
	createdFilmCategory: FilmCategory
	createdFilmText: FilmText
	createdInventory: Inventory
	createdLanguage: Language
	createdPayment: Payment
	createdRental: Rental
	createdStaff: Staff
	createdStore: Store
	deletedActor: SubscriptionEntityDelete
	deletedAddress: SubscriptionEntityDelete
	deletedCategory: SubscriptionEntityDelete
	deletedCity: SubscriptionEntityDelete
	deletedCountry: SubscriptionEntityDelete
	deletedCustomer: SubscriptionEntityDelete
	deletedFilm: SubscriptionEntityDelete
	deletedFilmActor: SubscriptionEntityDelete
	deletedFilmCategory: SubscriptionEntityDelete
	deletedFilmText: SubscriptionEntityDelete
	deletedInventory: SubscriptionEntityDelete
	deletedLanguage: SubscriptionEntityDelete
	deletedPayment: SubscriptionEntityDelete
	deletedRental: SubscriptionEntityDelete
	deletedStaff: SubscriptionEntityDelete
	deletedStore: SubscriptionEntityDelete
	updatedActor: Actor
	updatedAddress: Address
	updatedCategory: Category
	updatedCity: City
	updatedCountry: Country
	updatedCustomer: Customer
	updatedFilm: Film
	updatedFilmActor: FilmActor
	updatedFilmCategory: FilmCategory
	updatedFilmText: FilmText
	updatedInventory: Inventory
	updatedLanguage: Language
	updatedPayment: Payment
	updatedRental: Rental
	updatedStaff: Staff
	updatedStore: Store
}

`;