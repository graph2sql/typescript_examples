export const Schema = `
scalar Date

directive @api(enabled: Boolean, create: Boolean!, read: Boolean!, update: Boolean!, delete: Boolean!, subscribe: Boolean!) on OBJECT
directive @autoIncrement on FIELD_DEFINITION
directive @cascade(values: [String!]) on FIELD_DEFINITION
directive @dao(enabled: Boolean, custom: Boolean, create: Boolean!, read: Boolean!, update: Boolean!, delete: Boolean!, pageSize: Int) on OBJECT
directive @eager(deep: Boolean) on FIELD_DEFINITION
directive @indexKeys(constraint: String!, columns: [String!]!, ascending: [Boolean!], unique: Boolean!, filter: String) repeatable on OBJECT
directive @length(value: Int!) on FIELD_DEFINITION
directive @numeric on FIELD_DEFINITION
directive @onDelete(value: String!) on FIELD_DEFINITION
directive @onUpdate(value: String!) on FIELD_DEFINITION
directive @precision(value: Int!) on FIELD_DEFINITION
directive @primaryKey on FIELD_DEFINITION
directive @scale(value: Int!) on FIELD_DEFINITION
directive @variable on FIELD_DEFINITION

type Category
	@api(create: true, read: true, update: true, delete: true, subscribe: true)
	@dao(create: true, read: true, update: true, delete: true) {
	categoryId: Int! @autoIncrement @primaryKey
	categoryName: String! @length(value:25) @variable
	description: String! @length(value:255) @variable
	product: [Product!]!
}

type Customer
	@api(create: true, read: true, update: true, delete: true, subscribe: true)
	@dao(create: true, read: true, update: true, delete: true) {
	customerId: Int! @autoIncrement @primaryKey
	customerName: String! @length(value:50) @variable
	contactName: String! @length(value:50) @variable
	address: String! @length(value:50) @variable
	city: String! @length(value:20) @variable
	postalCode: String! @length(value:10) @variable
	country: String! @length(value:15) @variable
	purchaseOrder: [PurchaseOrder!]!
}

type Employee
	@api(create: true, read: true, update: true, delete: true, subscribe: true)
	@dao(create: true, read: true, update: true, delete: true) {
	employeeId: Int! @autoIncrement @primaryKey
	lastName: String! @length(value:15) @variable
	firstName: String! @length(value:15) @variable
	birthDate: Date!
	photo: String! @length(value:25) @variable
	notes: String! @length(value:1024) @variable
	purchaseOrder: [PurchaseOrder!]!
}

type OrderDetail
	@api(create: true, read: true, update: true, delete: true, subscribe: true)
	@dao(create: true, read: true, update: true, delete: true)
	@indexKeys(constraint: "idx_order_detail_product", columns: ["product"], ascending: [true], unique: false)
	@indexKeys(constraint: "idx_order_detail_purchase_order", columns: ["purchaseOrder"], ascending: [true], unique: false) {
	orderDetailId: Int! @autoIncrement @primaryKey
	quantity: Int!
	product: Product! @eager(deep: true) @onDelete(value: "CASCADE") @onUpdate(value: "CASCADE")
	purchaseOrder: PurchaseOrder! @eager(deep: true) @onDelete(value: "CASCADE") @onUpdate(value: "CASCADE")
}

type Product
	@api(create: true, read: true, update: true, delete: true, subscribe: true)
	@dao(create: true, read: true, update: true, delete: true)
	@indexKeys(constraint: "idx_product_category", columns: ["category"], ascending: [true], unique: false)
	@indexKeys(constraint: "idx_product_supplier", columns: ["supplier"], ascending: [true], unique: false) {
	productId: Int! @autoIncrement @primaryKey
	productName: String! @length(value:50) @variable
	unit: String! @length(value:25) @variable
	price: Float! @numeric @precision(value:10) @scale(value:2)
	orderDetail: [OrderDetail!]!
	supplier: Supplier! @eager(deep: true) @onDelete(value: "CASCADE") @onUpdate(value: "CASCADE")
	category: Category! @eager @onDelete(value: "CASCADE") @onUpdate(value: "CASCADE")
}

type PurchaseOrder
	@api(create: true, read: true, update: true, delete: true, subscribe: true)
	@dao(create: true, read: true, update: true, delete: true)
	@indexKeys(constraint: "idx_purchase_order_customer", columns: ["customer"], ascending: [true], unique: false)
	@indexKeys(constraint: "idx_purchase_order_employee", columns: ["employee"], ascending: [true], unique: false)
	@indexKeys(constraint: "idx_purchase_order_shipper", columns: ["shipper"], ascending: [true], unique: false) {
	orderId: Int! @autoIncrement @primaryKey
	orderDate: Date!
	orderDetail: [OrderDetail!]! @cascade
	shipper: Shipper! @eager @onDelete(value: "CASCADE") @onUpdate(value: "CASCADE")
	customer: Customer! @eager @onDelete(value: "CASCADE") @onUpdate(value: "CASCADE")
	employee: Employee! @eager @onDelete(value: "CASCADE") @onUpdate(value: "CASCADE")
}

type Shipper
	@api(create: true, read: true, update: true, delete: true, subscribe: true)
	@dao(create: true, read: true, update: true, delete: true) {
	shipperId: Int! @autoIncrement @primaryKey
	shipperName: String! @length(value:25) @variable
	phone: String! @length(value:15) @variable
	purchaseOrder: [PurchaseOrder!]!
}

type Supplier
	@api(create: true, read: true, update: true, delete: true, subscribe: true)
	@dao(create: true, read: true, update: true, delete: true) {
	supplierId: Int! @autoIncrement @primaryKey
	supplierName: String! @length(value:50) @variable
	contactName: String! @length(value:50) @variable
	address: String! @length(value:50) @variable
	city: String! @length(value:20) @variable
	postalCode: String! @length(value:10) @variable
	country: String! @length(value:15) @variable
	phone: String! @length(value:15) @variable
	product: [Product!]! @cascade
}


input CategoryInput {
	categoryId: Int
	categoryName: String!
	description: String!
	product: [CategoryProductInput!]!
}

input CategoryProductInput {
	productId: Int
	productName: String!
	unit: String!
	price: Float!
	orderDetail: [ProductOrderDetailInput!]!
	supplier: SupplierRefInput!
}

input CategoryRefInput {
	categoryId: Int!
}

input CustomerInput {
	customerId: Int
	customerName: String!
	contactName: String!
	address: String!
	city: String!
	postalCode: String!
	country: String!
	purchaseOrder: [CustomerPurchaseOrderInput!]!
}

input CustomerPurchaseOrderInput {
	orderId: Int
	orderDate: Date!
	orderDetail: [PurchaseOrderOrderDetailInput!]!
	shipper: ShipperRefInput!
	employee: EmployeeRefInput!
}

input CustomerRefInput {
	customerId: Int!
}

input EmployeeInput {
	employeeId: Int
	lastName: String!
	firstName: String!
	birthDate: Date!
	photo: String!
	notes: String!
	purchaseOrder: [EmployeePurchaseOrderInput!]!
}

input EmployeePurchaseOrderInput {
	orderId: Int
	orderDate: Date!
	orderDetail: [PurchaseOrderOrderDetailInput!]!
	shipper: ShipperRefInput!
	customer: CustomerRefInput!
}

input EmployeeRefInput {
	employeeId: Int!
}

input OrderDetailInput {
	orderDetailId: Int
	quantity: Int!
	product: ProductRefInput!
	purchaseOrder: PurchaseOrderRefInput!
}

input ProductInput {
	productId: Int
	productName: String!
	unit: String!
	price: Float!
	orderDetail: [ProductOrderDetailInput!]!
	supplier: SupplierRefInput!
	category: CategoryRefInput!
}

input ProductOrderDetailInput {
	orderDetailId: Int
	quantity: Int!
	purchaseOrder: PurchaseOrderRefInput!
}

input ProductRefInput {
	productId: Int!
}

input PurchaseOrderInput {
	orderId: Int
	orderDate: Date!
	orderDetail: [PurchaseOrderOrderDetailInput!]!
	shipper: ShipperRefInput!
	customer: CustomerRefInput!
	employee: EmployeeRefInput!
}

input PurchaseOrderOrderDetailInput {
	orderDetailId: Int
	quantity: Int!
	product: ProductRefInput!
}

input PurchaseOrderRefInput {
	orderId: Int!
}

input ShipperInput {
	shipperId: Int
	shipperName: String!
	phone: String!
	purchaseOrder: [ShipperPurchaseOrderInput!]!
}

input ShipperPurchaseOrderInput {
	orderId: Int
	orderDate: Date!
	orderDetail: [PurchaseOrderOrderDetailInput!]!
	customer: CustomerRefInput!
	employee: EmployeeRefInput!
}

input ShipperRefInput {
	shipperId: Int!
}

input SupplierInput {
	supplierId: Int
	supplierName: String!
	contactName: String!
	address: String!
	city: String!
	postalCode: String!
	country: String!
	phone: String!
	product: [SupplierProductInput!]!
}

input SupplierProductInput {
	productId: Int
	productName: String!
	unit: String!
	price: Float!
	orderDetail: [ProductOrderDetailInput!]!
	category: CategoryRefInput!
}

input SupplierRefInput {
	supplierId: Int!
}
type Mutation {
	category: CategoryMutation!
	customer: CustomerMutation!
	employee: EmployeeMutation!
	orderDetail: OrderDetailMutation!
	product: ProductMutation!
	purchaseOrder: PurchaseOrderMutation!
	shipper: ShipperMutation!
	supplier: SupplierMutation!
}

type Query {
	category: CategoryQuery!
	customer: CustomerQuery!
	employee: EmployeeQuery!
	orderDetail: OrderDetailQuery!
	product: ProductQuery!
	purchaseOrder: PurchaseOrderQuery!
	shipper: ShipperQuery!
	supplier: SupplierQuery!
}

type Subscription {
	entitySubscription: EntitySubscription!
}

enum SubscriptionAction {
	created
	deleted
	updated
}

union SubscriptionData = Category | Customer | Employee | OrderDetail | Product | PurchaseOrder | Shipper | Supplier | SubscriptionEntityDelete

type EntitySubscriptionPayload {
	entity: String!
	action: SubscriptionAction!
	data: SubscriptionData!
}

input SortOrder {
	columnName: String!
	ascending: Boolean!
}

type CategoryMutation {
	createCategory(category: CategoryInput!): Category
	deleteCategoryByCategoryId(categoryId: Int!): Boolean!
	updateCategory(category: CategoryInput!): Category
}

type CustomerMutation {
	createCustomer(customer: CustomerInput!): Customer
	deleteCustomerByCustomerId(customerId: Int!): Boolean!
	updateCustomer(customer: CustomerInput!): Customer
}

type EmployeeMutation {
	createEmployee(employee: EmployeeInput!): Employee
	deleteEmployeeByEmployeeId(employeeId: Int!): Boolean!
	updateEmployee(employee: EmployeeInput!): Employee
}

type OrderDetailMutation {
	createOrderDetail(orderDetail: OrderDetailInput!): OrderDetail
	deleteOrderDetailByOrderDetailId(orderDetailId: Int!): Boolean!
	deleteOrderDetailByProduct(product: ProductRefInput!): Boolean!
	deleteOrderDetailByPurchaseOrder(purchaseOrder: PurchaseOrderRefInput!): Boolean!
	updateOrderDetail(orderDetail: OrderDetailInput!): OrderDetail
}

type ProductMutation {
	createProduct(product: ProductInput!): Product
	deleteProductByCategory(category: CategoryRefInput!): Boolean!
	deleteProductByProductId(productId: Int!): Boolean!
	deleteProductBySupplier(supplier: SupplierRefInput!): Boolean!
	updateProduct(product: ProductInput!): Product
}

type PurchaseOrderMutation {
	createPurchaseOrder(purchaseOrder: PurchaseOrderInput!): PurchaseOrder
	deletePurchaseOrderByCustomer(customer: CustomerRefInput!): Boolean!
	deletePurchaseOrderByEmployee(employee: EmployeeRefInput!): Boolean!
	deletePurchaseOrderByOrderId(orderId: Int!): Boolean!
	deletePurchaseOrderByShipper(shipper: ShipperRefInput!): Boolean!
	updatePurchaseOrder(purchaseOrder: PurchaseOrderInput!): PurchaseOrder
}

type ShipperMutation {
	createShipper(shipper: ShipperInput!): Shipper
	deleteShipperByShipperId(shipperId: Int!): Boolean!
	updateShipper(shipper: ShipperInput!): Shipper
}

type SupplierMutation {
	createSupplier(supplier: SupplierInput!): Supplier
	deleteSupplierBySupplierId(supplierId: Int!): Boolean!
	updateSupplier(supplier: SupplierInput!): Supplier
}

type CategoryQuery {
	readCategoryByCategoryId(categoryId: Int!): Category
	readCategoryByCategoryIdPageAfter(categoryId: Int!, limit: Int!, ): [Category!]!
	readCategoryByCategoryIdPageFrom(categoryId: Int!, limit: Int!, ): [Category!]!
	readCategoryByPage(start: Int!, limit: Int!, order: [SortOrder!]!): [Category!]!
	readCategoryCount: Int!
}

type CustomerQuery {
	readCustomerByCustomerId(customerId: Int!): Customer
	readCustomerByCustomerIdPageAfter(customerId: Int!, limit: Int!, ): [Customer!]!
	readCustomerByCustomerIdPageFrom(customerId: Int!, limit: Int!, ): [Customer!]!
	readCustomerByPage(start: Int!, limit: Int!, order: [SortOrder!]!): [Customer!]!
	readCustomerCount: Int!
}

type EmployeeQuery {
	readEmployeeByEmployeeId(employeeId: Int!): Employee
	readEmployeeByEmployeeIdPageAfter(employeeId: Int!, limit: Int!, ): [Employee!]!
	readEmployeeByEmployeeIdPageFrom(employeeId: Int!, limit: Int!, ): [Employee!]!
	readEmployeeByPage(start: Int!, limit: Int!, order: [SortOrder!]!): [Employee!]!
	readEmployeeCount: Int!
}

type OrderDetailQuery {
	readOrderDetailByOrderDetailId(orderDetailId: Int!): OrderDetail
	readOrderDetailByOrderDetailIdPageAfter(orderDetailId: Int!, limit: Int!, ): [OrderDetail!]!
	readOrderDetailByOrderDetailIdPageFrom(orderDetailId: Int!, limit: Int!, ): [OrderDetail!]!
	readOrderDetailByPage(start: Int!, limit: Int!, order: [SortOrder!]!): [OrderDetail!]!
	readOrderDetailByProductPageAfter(product: ProductRefInput!, limit: Int!, ): [OrderDetail!]!
	readOrderDetailByProductPageFrom(product: ProductRefInput!, limit: Int!, ): [OrderDetail!]!
	readOrderDetailByPurchaseOrderPageAfter(purchaseOrder: PurchaseOrderRefInput!, limit: Int!, ): [OrderDetail!]!
	readOrderDetailByPurchaseOrderPageFrom(purchaseOrder: PurchaseOrderRefInput!, limit: Int!, ): [OrderDetail!]!
	readOrderDetailCount: Int!
}

type ProductQuery {
	readProductByCategoryPageAfter(category: CategoryRefInput!, limit: Int!, ): [Product!]!
	readProductByCategoryPageFrom(category: CategoryRefInput!, limit: Int!, ): [Product!]!
	readProductByPage(start: Int!, limit: Int!, order: [SortOrder!]!): [Product!]!
	readProductByProductId(productId: Int!): Product
	readProductByProductIdPageAfter(productId: Int!, limit: Int!, ): [Product!]!
	readProductByProductIdPageFrom(productId: Int!, limit: Int!, ): [Product!]!
	readProductBySupplierPageAfter(supplier: SupplierRefInput!, limit: Int!, ): [Product!]!
	readProductBySupplierPageFrom(supplier: SupplierRefInput!, limit: Int!, ): [Product!]!
	readProductCount: Int!
}

type PurchaseOrderQuery {
	readPurchaseOrderByCustomerPageAfter(customer: CustomerRefInput!, limit: Int!, ): [PurchaseOrder!]!
	readPurchaseOrderByCustomerPageFrom(customer: CustomerRefInput!, limit: Int!, ): [PurchaseOrder!]!
	readPurchaseOrderByEmployeePageAfter(employee: EmployeeRefInput!, limit: Int!, ): [PurchaseOrder!]!
	readPurchaseOrderByEmployeePageFrom(employee: EmployeeRefInput!, limit: Int!, ): [PurchaseOrder!]!
	readPurchaseOrderByOrderId(orderId: Int!): PurchaseOrder
	readPurchaseOrderByOrderIdPageAfter(orderId: Int!, limit: Int!, ): [PurchaseOrder!]!
	readPurchaseOrderByOrderIdPageFrom(orderId: Int!, limit: Int!, ): [PurchaseOrder!]!
	readPurchaseOrderByPage(start: Int!, limit: Int!, order: [SortOrder!]!): [PurchaseOrder!]!
	readPurchaseOrderByShipperPageAfter(shipper: ShipperRefInput!, limit: Int!, ): [PurchaseOrder!]!
	readPurchaseOrderByShipperPageFrom(shipper: ShipperRefInput!, limit: Int!, ): [PurchaseOrder!]!
	readPurchaseOrderCount: Int!
}

type ShipperQuery {
	readShipperByPage(start: Int!, limit: Int!, order: [SortOrder!]!): [Shipper!]!
	readShipperByShipperId(shipperId: Int!): Shipper
	readShipperByShipperIdPageAfter(shipperId: Int!, limit: Int!, ): [Shipper!]!
	readShipperByShipperIdPageFrom(shipperId: Int!, limit: Int!, ): [Shipper!]!
	readShipperCount: Int!
}

type SupplierQuery {
	readSupplierByPage(start: Int!, limit: Int!, order: [SortOrder!]!): [Supplier!]!
	readSupplierBySupplierId(supplierId: Int!): Supplier
	readSupplierBySupplierIdPageAfter(supplierId: Int!, limit: Int!, ): [Supplier!]!
	readSupplierBySupplierIdPageFrom(supplierId: Int!, limit: Int!, ): [Supplier!]!
	readSupplierCount: Int!
}

type SubscriptionEntityDelete {
	entity: String!
	rowsDeleted: Int!
}

type EntitySubscription {
	createdCategory: Category
	createdCustomer: Customer
	createdEmployee: Employee
	createdOrderDetail: OrderDetail
	createdProduct: Product
	createdPurchaseOrder: PurchaseOrder
	createdShipper: Shipper
	createdSupplier: Supplier
	deletedCategory: SubscriptionEntityDelete
	deletedCustomer: SubscriptionEntityDelete
	deletedEmployee: SubscriptionEntityDelete
	deletedOrderDetail: SubscriptionEntityDelete
	deletedProduct: SubscriptionEntityDelete
	deletedPurchaseOrder: SubscriptionEntityDelete
	deletedShipper: SubscriptionEntityDelete
	deletedSupplier: SubscriptionEntityDelete
	updatedCategory: Category
	updatedCustomer: Customer
	updatedEmployee: Employee
	updatedOrderDetail: OrderDetail
	updatedProduct: Product
	updatedPurchaseOrder: PurchaseOrder
	updatedShipper: Shipper
	updatedSupplier: Supplier
}

`;