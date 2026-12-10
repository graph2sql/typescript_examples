export const Schema = `
scalar Blob
scalar DateTime
scalar Timestamp
scalar Year

directive @api(enabled: Boolean, create: Boolean!, read: Boolean!, update: Boolean!, delete: Boolean!, subscribe: Boolean!) on OBJECT
directive @autoIncrement on FIELD_DEFINITION
directive @cascade(values: [String!]) on FIELD_DEFINITION
directive @dao(enabled: Boolean, custom: Boolean, create: Boolean!, read: Boolean!, update: Boolean!, delete: Boolean!, pageSize: Int) on OBJECT
directive @decimal on FIELD_DEFINITION
directive @default(expression: String!) on FIELD_DEFINITION
directive @eager(deep: Boolean) on FIELD_DEFINITION
directive @enum(name: String!, values: [String!]!) on FIELD_DEFINITION
directive @fixed on FIELD_DEFINITION
directive @indexKeys(constraint: String!, columns: [String!]!, ascending: [Boolean!], unique: Boolean!, filter: String) repeatable on OBJECT
directive @inverse on FIELD_DEFINITION
directive @length(value: Int!) on FIELD_DEFINITION
directive @medium on FIELD_DEFINITION
directive @onDelete(value: String!) on FIELD_DEFINITION
directive @onUpdate(value: String!) on FIELD_DEFINITION
directive @owner on FIELD_DEFINITION
directive @precision(value: Int!) on FIELD_DEFINITION
directive @primaryKey on FIELD_DEFINITION
directive @primaryKeys(constraint: String!, columns: [String!]!, ascending: [Boolean!]) on OBJECT
directive @scale(value: Int!) on FIELD_DEFINITION
directive @small on FIELD_DEFINITION
directive @sqlType(type: String!) on FIELD_DEFINITION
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
	lastUpdate: Timestamp! @default(expression:"CURRENT_TIMESTAMP")
	filmActor: [FilmActor!]!
}

type ActorInfo
	@view(sql: """select a.actor_id AS actor_id,a.first_name AS first_name,a.last_name AS last_name,group_concat(distinct concat(c.name,': ',(select group_concat(f.title order by f.title ASC separator ', ') from ((sakila.film f join sakila.film_category fc on((f.film_id = fc.film_id))) join sakila.film_actor fa on((f.film_id = fa.film_id))) where ((fc.category_id = c.category_id) and (fa.actor_id = a.actor_id)))) order by c.name ASC separator '; ') AS film_info from (((sakila.actor a left join sakila.film_actor fa on((a.actor_id = fa.actor_id))) left join sakila.film_category fc on((fa.film_id = fc.film_id))) left join sakila.category c on((fc.category_id = c.category_id))) group by a.actor_id,a.first_name,a.last_name""") {
	actorId: Int! @default(expression:"0")
	firstName: String! @length(value:45) @variable
	lastName: String! @length(value:45) @variable
	filmInfo: String
}

type Address
	@api(create: true, read: true, update: true, delete: true, subscribe: true)
	@dao(create: true, read: true, update: true, delete: true)
	@indexKeys(constraint: "idx_fk_city_id", columns: ["cityId"], ascending: [true], unique: false) {
	addressId: Int! @autoIncrement @primaryKey
	address: String! @length(value:50) @variable
	address2: String @length(value:50) @variable
	district: String! @length(value:20) @variable
	postalCode: String @length(value:10) @variable
	phone: String! @length(value:20) @variable
	lastUpdate: Timestamp! @default(expression:"CURRENT_TIMESTAMP")
	cityId: City! @eager @onDelete(value: "CASCADE") @onUpdate(value: "CASCADE")
	customer: [Customer!]!
	staff: [Staff!]!
	store: [Store!]!
}

type Category
	@api(create: true, read: true, update: true, delete: true, subscribe: true)
	@dao(create: true, read: true, update: true, delete: true) {
	categoryId: Int! @autoIncrement @primaryKey
	name: String! @length(value:25) @variable
	lastUpdate: Timestamp! @default(expression:"CURRENT_TIMESTAMP")
	filmCategory: [FilmCategory!]!
}

type City
	@api(create: true, read: true, update: true, delete: true, subscribe: true)
	@dao(create: true, read: true, update: true, delete: true)
	@indexKeys(constraint: "idx_fk_country_id", columns: ["countryId"], ascending: [true], unique: false) {
	cityId: Int! @autoIncrement @primaryKey
	city: String! @length(value:50) @variable
	lastUpdate: Timestamp! @default(expression:"CURRENT_TIMESTAMP")
	address: [Address!]!
	countryId: Country! @eager @onDelete(value: "CASCADE") @onUpdate(value: "CASCADE")
}

type Country
	@api(create: true, read: true, update: true, delete: true, subscribe: true)
	@dao(create: true, read: true, update: true, delete: true) {
	countryId: Int! @autoIncrement @primaryKey
	country: String! @length(value:50) @variable
	lastUpdate: Timestamp! @default(expression:"CURRENT_TIMESTAMP")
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
	email: String @length(value:50) @variable
	active: Int! @default(expression:"1") @tiny
	createDate: DateTime!
	lastUpdate: Timestamp @default(expression:"CURRENT_TIMESTAMP")
	addressId: Address! @eager @onDelete(value: "CASCADE") @onUpdate(value: "CASCADE")
	storeId: Store! @eager @onDelete(value: "CASCADE") @onUpdate(value: "CASCADE")
	payment: [Payment!]!
	rental: [Rental!]!
}

type CustomerList
	@view(sql: """select cu.customer_id AS ID,concat(cu.first_name,' ',cu.last_name) AS name,a.address AS address,a.postal_code AS zipCode,a.phone AS phone,sakila.city.city AS city,sakila.country.country AS country,if(cu.active,'active','') AS notes,cu.store_id AS SID from (((sakila.customer cu join sakila.address a on((cu.address_id = a.address_id))) join sakila.city on((a.city_id = sakila.city.city_id))) join sakila.country on((sakila.city.country_id = sakila.country.country_id)))""") {
	id: Int! @default(expression:"0")
	name: String @length(value:91) @variable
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
	@indexKeys(constraint: "idx_fk_original_language_id", columns: ["originalLanguageId"], ascending: [true], unique: false)
	@indexKeys(constraint: "idx_title", columns: ["title"], ascending: [true], unique: false) {
	filmId: Int! @autoIncrement @primaryKey
	title: String! @length(value:255) @variable
	description: String @length(value:255) @variable
	releaseYear: Year
	rentalDuration: Int! @default(expression:"3") @tiny
	rentalRate: Float! @decimal @default(expression:"9.99") @precision(value:4) @scale(value:2)
	length: Int @small
	replacementCost: Float! @decimal @default(expression:"19.99") @precision(value:5) @scale(value:2)
	rating: String @default(expression:"G") @enum(name: "", values:["G", "PG", "PG-13", "R", "NC-17"]) @sqlType(type: "ENUM")
	specialFeatures: [String]! @enum(name: "", values:["Trailers", "Commentaries", "Deleted Scenes", "Behind the Scenes"]) @sqlType(type: "SET")
	lastUpdate: Timestamp! @default(expression:"CURRENT_TIMESTAMP")
	originalLanguageId: Language @eager @onDelete(value: "CASCADE") @onUpdate(value: "CASCADE")
	languageId: Language! @eager @onDelete(value: "CASCADE") @onUpdate(value: "CASCADE")
	filmActor: [FilmActor!]!
	filmCategory: [FilmCategory!]!
	inventory: [Inventory!]!
}

type FilmActor
	@api(create: true, read: true, update: true, delete: true, subscribe: true)
	@dao(create: true, read: true, update: true, delete: true)
	@indexKeys(constraint: "idx_film_actor_actor_id", columns: ["actorId"], ascending: [true], unique: false)
	@indexKeys(constraint: "idx_fk_film_id", columns: ["filmId"], ascending: [true], unique: false)
	@primaryKeys(constraint: "PRIMARY", columns: ["actorId", "filmId"], ascending: [true,true]) {
	lastUpdate: Timestamp! @default(expression:"CURRENT_TIMESTAMP")
	actorId: Actor! @eager @onDelete(value: "CASCADE") @onUpdate(value: "CASCADE")
	filmId: Film! @eager @onDelete(value: "CASCADE") @onUpdate(value: "CASCADE")
}

type FilmCategory
	@api(create: true, read: true, update: true, delete: true, subscribe: true)
	@dao(create: true, read: true, update: true, delete: true)
	@indexKeys(constraint: "idx_film_category_category_id", columns: ["categoryId"], ascending: [true], unique: false)
	@indexKeys(constraint: "idx_film_category_film_id", columns: ["filmId"], ascending: [true], unique: false)
	@primaryKeys(constraint: "PRIMARY", columns: ["filmId", "categoryId"], ascending: [true,true]) {
	lastUpdate: Timestamp! @default(expression:"CURRENT_TIMESTAMP")
	filmId: Film! @eager @onDelete(value: "CASCADE") @onUpdate(value: "CASCADE")
	categoryId: Category! @eager @onDelete(value: "CASCADE") @onUpdate(value: "CASCADE")
}

type FilmList
	@view(sql: """select sakila.film.film_id AS FID,sakila.film.title AS title,sakila.film.description AS description,sakila.category.name AS category,sakila.film.rental_rate AS price,sakila.film.length AS length,sakila.film.rating AS rating,group_concat(concat(sakila.actor.first_name,' ',sakila.actor.last_name) separator ', ') AS actors from ((((sakila.category left join sakila.film_category on((sakila.category.category_id = sakila.film_category.category_id))) left join sakila.film on((sakila.film_category.film_id = sakila.film.film_id))) join sakila.film_actor on((sakila.film.film_id = sakila.film_actor.film_id))) join sakila.actor on((sakila.film_actor.actor_id = sakila.actor.actor_id))) group by sakila.film.film_id,sakila.film.title,sakila.film.description,sakila.film.rental_rate,sakila.film.length,sakila.film.rating,sakila.category.name""") {
	fid: Int @default(expression:"0")
	title: String @length(value:255) @variable
	description: String @length(value:255) @variable
	category: String! @length(value:25) @variable
	price: Float @decimal @default(expression:"9.99") @precision(value:4) @scale(value:2)
	length: Int @small
	rating: String @default(expression:"G") @enum(name: "", values:["G", "PG", "PG-13", "R", "NC-17"]) @sqlType(type: "ENUM")
	actors: String
}

type FilmText
	@api(create: true, read: true, update: true, delete: true, subscribe: true)
	@dao(create: true, read: true, update: true, delete: true)
	@indexKeys(constraint: "idx_title_description", columns: ["title", "description"], ascending: [true,true], unique: false) {
	filmId: Int! @primaryKey
	title: String! @length(value:255) @variable
	description: String @length(value:255) @variable
}

type Inventory
	@api(create: true, read: true, update: true, delete: true, subscribe: true)
	@dao(create: true, read: true, update: true, delete: true)
	@indexKeys(constraint: "idx_fk_film_id", columns: ["filmId"], ascending: [true], unique: false)
	@indexKeys(constraint: "idx_inventory_store_id", columns: ["storeId"], ascending: [true], unique: false)
	@indexKeys(constraint: "idx_store_id_film_id", columns: ["storeId", "filmId"], ascending: [true,true], unique: false) {
	inventoryId: Int! @autoIncrement @primaryKey
	lastUpdate: Timestamp! @default(expression:"CURRENT_TIMESTAMP")
	storeId: Store! @eager @onDelete(value: "CASCADE") @onUpdate(value: "CASCADE")
	filmId: Film! @eager @onDelete(value: "CASCADE") @onUpdate(value: "CASCADE")
	rental: [Rental!]!
}

type Language
	@api(create: true, read: true, update: true, delete: true, subscribe: true)
	@dao(create: true, read: true, update: true, delete: true) {
	languageId: Int! @autoIncrement @primaryKey
	name: String! @fixed @length(value:20)
	lastUpdate: Timestamp! @default(expression:"CURRENT_TIMESTAMP")
	film: [Film]
}

type NicerButSlowerFilmList
	@view(sql: """select sakila.film.film_id AS FID,sakila.film.title AS title,sakila.film.description AS description,sakila.category.name AS category,sakila.film.rental_rate AS price,sakila.film.length AS length,sakila.film.rating AS rating,group_concat(concat(concat(upper(substr(sakila.actor.first_name,1,1)),lower(substr(sakila.actor.first_name,2,length(sakila.actor.first_name))),' ',concat(upper(substr(sakila.actor.last_name,1,1)),lower(substr(sakila.actor.last_name,2,length(sakila.actor.last_name)))))) separator ', ') AS actors from ((((sakila.category left join sakila.film_category on((sakila.category.category_id = sakila.film_category.category_id))) left join sakila.film on((sakila.film_category.film_id = sakila.film.film_id))) join sakila.film_actor on((sakila.film.film_id = sakila.film_actor.film_id))) join sakila.actor on((sakila.film_actor.actor_id = sakila.actor.actor_id))) group by sakila.film.film_id,sakila.film.title,sakila.film.description,sakila.film.rental_rate,sakila.film.length,sakila.film.rating,sakila.category.name""") {
	fid: Int @default(expression:"0")
	title: String @length(value:255) @variable
	description: String @length(value:255) @variable
	category: String! @length(value:25) @variable
	price: Float @decimal @default(expression:"9.99") @precision(value:4) @scale(value:2)
	length: Int @small
	rating: String @default(expression:"G") @enum(name: "", values:["G", "PG", "PG-13", "R", "NC-17"]) @sqlType(type: "ENUM")
	actors: String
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
	lastUpdate: Timestamp @default(expression:"CURRENT_TIMESTAMP")
	customerId: Customer! @eager @onDelete(value: "CASCADE") @onUpdate(value: "CASCADE")
	rentalId: Rental @eager @onDelete(value: "CASCADE") @onUpdate(value: "CASCADE")
	staffId: Staff! @eager @onDelete(value: "CASCADE") @onUpdate(value: "CASCADE")
}

type Rental
	@api(create: true, read: true, update: true, delete: true, subscribe: true)
	@dao(create: true, read: true, update: true, delete: true)
	@indexKeys(constraint: "idx_fk_customer_id", columns: ["customerId"], ascending: [true], unique: false)
	@indexKeys(constraint: "idx_fk_inventory_id", columns: ["inventoryId"], ascending: [true], unique: false)
	@indexKeys(constraint: "idx_fk_staff_id", columns: ["staffId"], ascending: [true], unique: false)
	@indexKeys(constraint: "rental_date", columns: ["rentalDate", "inventoryId", "customerId"], ascending: [true,true,true], unique: true) {
	rentalId: Int! @autoIncrement @primaryKey
	rentalDate: DateTime!
	returnDate: DateTime
	lastUpdate: Timestamp! @default(expression:"CURRENT_TIMESTAMP")
	payment: [Payment]
	customerId: Customer! @eager @onDelete(value: "CASCADE") @onUpdate(value: "CASCADE")
	inventoryId: Inventory! @eager @onDelete(value: "CASCADE") @onUpdate(value: "CASCADE")
	staffId: Staff! @eager @onDelete(value: "CASCADE") @onUpdate(value: "CASCADE")
}

type SalesByFilmCategory
	@view(sql: """select c.name AS category,sum(p.amount) AS total_sales from (((((sakila.payment p join sakila.rental r on((p.rental_id = r.rental_id))) join sakila.inventory i on((r.inventory_id = i.inventory_id))) join sakila.film f on((i.film_id = f.film_id))) join sakila.film_category fc on((f.film_id = fc.film_id))) join sakila.category c on((fc.category_id = c.category_id))) group by c.name order by total_sales desc""") {
	category: String! @length(value:25) @variable
	totalSales: Float @decimal @precision(value:27) @scale(value:2)
}

type SalesByStore
	@view(sql: """select concat(c.city,',',cy.country) AS store,concat(m.first_name,' ',m.last_name) AS manager,sum(p.amount) AS total_sales from (((((((sakila.payment p join sakila.rental r on((p.rental_id = r.rental_id))) join sakila.inventory i on((r.inventory_id = i.inventory_id))) join sakila.store s on((i.store_id = s.store_id))) join sakila.address a on((s.address_id = a.address_id))) join sakila.city c on((a.city_id = c.city_id))) join sakila.country cy on((c.country_id = cy.country_id))) join sakila.staff m on((s.manager_staff_id = m.staff_id))) group by s.store_id order by cy.country,c.city""") {
	store: String @length(value:101) @variable
	manager: String @length(value:91) @variable
	totalSales: Float @decimal @precision(value:27) @scale(value:2)
}

type Staff
	@api(create: true, read: true, update: true, delete: true, subscribe: true)
	@dao(create: true, read: true, update: true, delete: true)
	@indexKeys(constraint: "idx_fk_address_id", columns: ["addressId"], ascending: [true], unique: false)
	@indexKeys(constraint: "idx_fk_store_id", columns: ["storeId"], ascending: [true], unique: false) {
	staffId: Int! @autoIncrement @primaryKey
	firstName: String! @length(value:45) @variable
	lastName: String! @length(value:45) @variable
	picture: Blob @medium
	email: String @length(value:50) @variable
	active: Int! @default(expression:"1") @tiny
	username: String! @length(value:16) @variable
	password: String @length(value:40) @variable
	lastUpdate: Timestamp! @default(expression:"CURRENT_TIMESTAMP")
	payment: [Payment!]!
	rental: [Rental!]!
	addressId: Address! @eager @onDelete(value: "CASCADE") @onUpdate(value: "CASCADE")
	storeId: Store! @eager @onDelete(value: "CASCADE") @onUpdate(value: "CASCADE")
	managerStore: Store @inverse @unique
}

type StaffList
	@view(sql: """select s.staff_id AS ID,concat(s.first_name,' ',s.last_name) AS name,a.address AS address,a.postal_code AS zipCode,a.phone AS phone,sakila.city.city AS city,sakila.country.country AS country,s.store_id AS SID from (((sakila.staff s join sakila.address a on((s.address_id = a.address_id))) join sakila.city on((a.city_id = sakila.city.city_id))) join sakila.country on((sakila.city.country_id = sakila.country.country_id)))""") {
	id: Int! @default(expression:"0")
	name: String @length(value:91) @variable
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
	@indexKeys(constraint: "idx_fk_address_id", columns: ["addressId"], ascending: [true], unique: false) {
	storeId: Int! @autoIncrement @primaryKey
	lastUpdate: Timestamp! @default(expression:"CURRENT_TIMESTAMP")
	customer: [Customer!]!
	inventory: [Inventory!]!
	staff: [Staff!]!
	managerStaffId: Staff @cascade @eager(deep: true) @owner @unique
	addressId: Address! @eager @onDelete(value: "CASCADE") @onUpdate(value: "CASCADE")
}


input ActorFilmActorInput {
	lastUpdate: Timestamp!
	filmId: FilmRefInput!
}

input ActorInfoInput {
	actorId: Int!
	firstName: String!
	lastName: String!
	filmInfo: String
}

input ActorInput {
	actorId: Int
	firstName: String!
	lastName: String!
	lastUpdate: Timestamp!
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
	active: Int!
	createDate: DateTime!
	lastUpdate: Timestamp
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
	lastUpdate: Timestamp!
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
	picture: Blob
	email: String
	active: Int!
	username: String!
	password: String
	lastUpdate: Timestamp!
	payment: [StaffPaymentInput!]!
	rental: [StaffRentalInput!]!
	storeId: StoreRefInput!
}

input AddressStoreInput {
	storeId: Int
	lastUpdate: Timestamp!
	customer: [StoreCustomerInput!]!
	inventory: [StoreInventoryInput!]!
	staff: [StoreStaffInput!]!
	managerStaffId: StaffRefInput
}

input CategoryFilmCategoryInput {
	lastUpdate: Timestamp!
	filmId: FilmRefInput!
}

input CategoryInput {
	categoryId: Int
	name: String!
	lastUpdate: Timestamp!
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
	lastUpdate: Timestamp!
	customer: [AddressCustomerInput!]!
	staff: [AddressStaffInput!]!
	store: [AddressStoreInput!]!
}

input CityInput {
	cityId: Int
	city: String!
	lastUpdate: Timestamp!
	address: [CityAddressInput!]!
	countryId: CountryRefInput!
}

input CityRefInput {
	cityId: Int!
}

input CountryCityInput {
	cityId: Int
	city: String!
	lastUpdate: Timestamp!
	address: [CityAddressInput!]!
}

input CountryInput {
	countryId: Int
	country: String!
	lastUpdate: Timestamp!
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
	active: Int!
	createDate: DateTime!
	lastUpdate: Timestamp
	addressId: AddressRefInput!
	storeId: StoreRefInput!
	payment: [CustomerPaymentInput!]!
	rental: [CustomerRentalInput!]!
}

input CustomerListInput {
	id: Int!
	name: String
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
	lastUpdate: Timestamp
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
	lastUpdate: Timestamp!
	payment: [RentalPaymentInput]!
	inventoryId: InventoryRefInput!
	staffId: StaffRefInput!
}

input FilmActorInput {
	lastUpdate: Timestamp!
	actorId: ActorRefInput!
	filmId: FilmRefInput!
}

input FilmCategoryInput {
	lastUpdate: Timestamp!
	filmId: FilmRefInput!
	categoryId: CategoryRefInput!
}

input FilmFilmActorInput {
	lastUpdate: Timestamp!
	actorId: ActorRefInput!
}

input FilmFilmCategoryInput {
	lastUpdate: Timestamp!
	categoryId: CategoryRefInput!
}

input FilmInput {
	filmId: Int
	title: String!
	description: String
	releaseYear: Year
	rentalDuration: Int!
	rentalRate: Float!
	length: Int
	replacementCost: Float!
	rating: String
	specialFeatures: [String]!
	lastUpdate: Timestamp!
	originalLanguageId: LanguageRefInput
	languageId: LanguageRefInput!
	filmActor: [FilmFilmActorInput!]!
	filmCategory: [FilmFilmCategoryInput!]!
	inventory: [FilmInventoryInput!]!
}

input FilmInventoryInput {
	inventoryId: Int
	lastUpdate: Timestamp!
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
	actors: String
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
	lastUpdate: Timestamp!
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
	lastUpdate: Timestamp!
	payment: [RentalPaymentInput]!
	customerId: CustomerRefInput!
	staffId: StaffRefInput!
}

input LanguageFilmInput {
	filmId: Int
	title: String!
	description: String
	releaseYear: Year
	rentalDuration: Int!
	rentalRate: Float!
	length: Int
	replacementCost: Float!
	rating: String
	specialFeatures: [String]!
	lastUpdate: Timestamp!
	filmActor: [FilmFilmActorInput!]!
	filmCategory: [FilmFilmCategoryInput!]!
	inventory: [FilmInventoryInput!]!
}

input LanguageInput {
	languageId: Int
	name: String!
	lastUpdate: Timestamp!
	film: [LanguageFilmInput]!
}

input LanguageRefInput {
	languageId: Int!
}

input NicerButSlowerFilmListInput {
	fid: Int
	title: String
	description: String
	category: String!
	price: Float
	length: Int
	rating: String
	actors: String
}

input PaymentInput {
	paymentId: Int
	amount: Float!
	paymentDate: DateTime!
	lastUpdate: Timestamp
	customerId: CustomerRefInput!
	rentalId: RentalRefInput
	staffId: StaffRefInput!
}

input RentalInput {
	rentalId: Int
	rentalDate: DateTime!
	returnDate: DateTime
	lastUpdate: Timestamp!
	payment: [RentalPaymentInput]!
	customerId: CustomerRefInput!
	inventoryId: InventoryRefInput!
	staffId: StaffRefInput!
}

input RentalPaymentInput {
	paymentId: Int
	amount: Float!
	paymentDate: DateTime!
	lastUpdate: Timestamp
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
	store: String
	manager: String
	totalSales: Float
}

input StaffInput {
	staffId: Int
	firstName: String!
	lastName: String!
	picture: Blob
	email: String
	active: Int!
	username: String!
	password: String
	lastUpdate: Timestamp!
	payment: [StaffPaymentInput!]!
	rental: [StaffRentalInput!]!
	addressId: AddressRefInput!
	storeId: StoreRefInput!
}

input StaffListInput {
	id: Int!
	name: String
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
	lastUpdate: Timestamp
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
	lastUpdate: Timestamp!
	payment: [RentalPaymentInput]!
	customerId: CustomerRefInput!
	inventoryId: InventoryRefInput!
}

input StoreCustomerInput {
	customerId: Int
	firstName: String!
	lastName: String!
	email: String
	active: Int!
	createDate: DateTime!
	lastUpdate: Timestamp
	addressId: AddressRefInput!
	payment: [CustomerPaymentInput!]!
	rental: [CustomerRentalInput!]!
}

input StoreInput {
	storeId: Int
	lastUpdate: Timestamp!
	customer: [StoreCustomerInput!]!
	inventory: [StoreInventoryInput!]!
	staff: [StoreStaffInput!]!
	managerStaffId: StaffRefInput
	addressId: AddressRefInput!
}

input StoreInventoryInput {
	inventoryId: Int
	lastUpdate: Timestamp!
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
	picture: Blob
	email: String
	active: Int!
	username: String!
	password: String
	lastUpdate: Timestamp!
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
	actorInfo: ActorInfoQuery!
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
	nicerButSlowerFilmList: NicerButSlowerFilmListQuery!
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
	deleteFilmByTitle(title: String!): Boolean!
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
	deleteFilmTextByTitleDescription(title: String!, description: String!): Boolean!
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

type ActorInfoQuery {
	readActorInfoByPage(start: Int!, limit: Int!, order: [SortOrder!]!): [ActorInfo!]!
	readActorInfoCount: Int!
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
	readFilmByTitlePageAfter(title: String!, limit: Int!, ): [Film!]!
	readFilmByTitlePageFrom(title: String!, limit: Int!, ): [Film!]!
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
	readFilmTextByTitleDescriptionPageAfter(title: String!, description: String!, limit: Int!, ): [FilmText!]!
	readFilmTextByTitleDescriptionPageFrom(title: String!, description: String!, limit: Int!, ): [FilmText!]!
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

type NicerButSlowerFilmListQuery {
	readNicerButSlowerFilmListByPage(start: Int!, limit: Int!, order: [SortOrder!]!): [NicerButSlowerFilmList!]!
	readNicerButSlowerFilmListCount: Int!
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