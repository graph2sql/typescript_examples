import { GraphQLDate } from 'graphql-scalars';

export enum SubscriptionAction {
	created = 'created',
	deleted = 'deleted',
	updated = 'updated'
}

// types

export type Category = {
	categoryId: number;
	categoryName: string;
	description: string;
	product: Product[];
}

export type Customer = {
	customerId: number;
	customerName: string;
	contactName: string;
	address: string;
	city: string;
	postalCode: string;
	country: string;
	purchaseOrder: PurchaseOrder[];
}

export type Employee = {
	employeeId: number;
	lastName: string;
	firstName: string;
	photo: string;
	notes: string;
	birthDate: Date;
	purchaseOrder: PurchaseOrder[];
}

export type EntitySubscriptionPayload = {
	entity: string;
	action: SubscriptionAction;
	data: SubscriptionData;
}

export type OrderDetail = {
	orderDetailId: number;
	quantity: number;
	product: Product;
	purchaseOrder: PurchaseOrder;
}

export type Product = {
	productId: number;
	productName: string;
	unit: string;
	price: number;
	orderDetail: OrderDetail[];
	supplier: Supplier;
	category: Category;
}

export type PurchaseOrder = {
	orderId: number;
	orderDate: Date;
	orderDetail: OrderDetail[];
	employee: Employee;
	customer: Customer;
	shipper: Shipper;
}

export type Shipper = {
	shipperId: number;
	shipperName: string;
	phone: string;
	purchaseOrder: PurchaseOrder[];
}

export type SubscriptionEntityDelete = {
	entity: string;
	rowsDeleted: number;
}

export type Supplier = {
	supplierId: number;
	supplierName: string;
	contactName: string;
	address: string;
	city: string;
	postalCode: string;
	country: string;
	phone: string;
	product: Product[];
}

// input types

export type CategoryInput = {
	categoryId?: number;
	categoryName: string;
	description: string;
	product: CategoryProductInput[];
}

export type CategoryProductInput = {
	productId?: number;
	productName: string;
	unit: string;
	price: number;
	orderDetail: ProductOrderDetailInput[];
	supplier: SupplierRefInput;
}

export type CategoryRefInput = {
	categoryId: number;
}

export type CustomerInput = {
	customerId?: number;
	customerName: string;
	contactName: string;
	address: string;
	city: string;
	postalCode: string;
	country: string;
	purchaseOrder: CustomerPurchaseOrderInput[];
}

export type CustomerPurchaseOrderInput = {
	orderId?: number;
	orderDate: Date;
	orderDetail: PurchaseOrderOrderDetailInput[];
	employee: EmployeeRefInput;
	shipper: ShipperRefInput;
}

export type CustomerRefInput = {
	customerId: number;
}

export type EmployeeInput = {
	employeeId?: number;
	lastName: string;
	firstName: string;
	photo: string;
	notes: string;
	birthDate: Date;
	purchaseOrder: EmployeePurchaseOrderInput[];
}

export type EmployeePurchaseOrderInput = {
	orderId?: number;
	orderDate: Date;
	orderDetail: PurchaseOrderOrderDetailInput[];
	customer: CustomerRefInput;
	shipper: ShipperRefInput;
}

export type EmployeeRefInput = {
	employeeId: number;
}

export type OrderDetailInput = {
	orderDetailId?: number;
	quantity: number;
	product: ProductRefInput;
	purchaseOrder: PurchaseOrderRefInput;
}

export type ProductInput = {
	productId?: number;
	productName: string;
	unit: string;
	price: number;
	orderDetail: ProductOrderDetailInput[];
	supplier: SupplierRefInput;
	category: CategoryRefInput;
}

export type ProductOrderDetailInput = {
	orderDetailId?: number;
	quantity: number;
	purchaseOrder: PurchaseOrderRefInput;
}

export type ProductRefInput = {
	productId: number;
}

export type PurchaseOrderInput = {
	orderId?: number;
	orderDate: Date;
	orderDetail: PurchaseOrderOrderDetailInput[];
	employee: EmployeeRefInput;
	customer: CustomerRefInput;
	shipper: ShipperRefInput;
}

export type PurchaseOrderOrderDetailInput = {
	orderDetailId?: number;
	quantity: number;
	product: ProductRefInput;
}

export type PurchaseOrderRefInput = {
	orderId: number;
}

export type ShipperInput = {
	shipperId?: number;
	shipperName: string;
	phone: string;
	purchaseOrder: ShipperPurchaseOrderInput[];
}

export type ShipperPurchaseOrderInput = {
	orderId?: number;
	orderDate: Date;
	orderDetail: PurchaseOrderOrderDetailInput[];
	employee: EmployeeRefInput;
	customer: CustomerRefInput;
}

export type ShipperRefInput = {
	shipperId: number;
}

export type SortOrder = {
	columnName: string;
	ascending: boolean;
}

export type SupplierInput = {
	supplierId?: number;
	supplierName: string;
	contactName: string;
	address: string;
	city: string;
	postalCode: string;
	country: string;
	phone: string;
	product: SupplierProductInput[];
}

export type SupplierProductInput = {
	productId?: number;
	productName: string;
	unit: string;
	price: number;
	orderDetail: ProductOrderDetailInput[];
	category: CategoryRefInput;
}

export type SupplierRefInput = {
	supplierId: number;
}

// Unions

export type SubscriptionData = Category | Customer | Employee | OrderDetail | Product | PurchaseOrder | Shipper | Supplier | SubscriptionEntityDelete;

// Mutation Entity types

export type CategoryMutation = {
	createCategory?: Category;
	deleteCategoryByCategoryId: boolean;
	updateCategory?: Category;
}

export type CustomerMutation = {
	createCustomer?: Customer;
	deleteCustomerByCustomerId: boolean;
	updateCustomer?: Customer;
}

export type EmployeeMutation = {
	createEmployee?: Employee;
	deleteEmployeeByEmployeeId: boolean;
	updateEmployee?: Employee;
}

export type OrderDetailMutation = {
	createOrderDetail?: OrderDetail;
	deleteOrderDetailByOrderDetailId: boolean;
	deleteOrderDetailByProduct: boolean;
	deleteOrderDetailByPurchaseOrder: boolean;
	updateOrderDetail?: OrderDetail;
}

export type ProductMutation = {
	createProduct?: Product;
	deleteProductByCategory: boolean;
	deleteProductByProductId: boolean;
	deleteProductBySupplier: boolean;
	updateProduct?: Product;
}

export type PurchaseOrderMutation = {
	createPurchaseOrder?: PurchaseOrder;
	deletePurchaseOrderByCustomer: boolean;
	deletePurchaseOrderByEmployee: boolean;
	deletePurchaseOrderByOrderId: boolean;
	deletePurchaseOrderByShipper: boolean;
	updatePurchaseOrder?: PurchaseOrder;
}

export type ShipperMutation = {
	createShipper?: Shipper;
	deleteShipperByShipperId: boolean;
	updateShipper?: Shipper;
}

export type SupplierMutation = {
	createSupplier?: Supplier;
	deleteSupplierBySupplierId: boolean;
	updateSupplier?: Supplier;
}

export type Mutation = {
	category: CategoryMutation;
	customer: CustomerMutation;
	employee: EmployeeMutation;
	orderDetail: OrderDetailMutation;
	product: ProductMutation;
	purchaseOrder: PurchaseOrderMutation;
	shipper: ShipperMutation;
	supplier: SupplierMutation;
}

// Query Entity types

export type CategoryQuery = {
	readCategoryByCategoryId?: Category;
	readCategoryByCategoryIdPageAfter: Category[];
	readCategoryByCategoryIdPageFrom: Category[];
	readCategoryByPage: Category[];
	readCategoryCount: number;
}

export type CustomerQuery = {
	readCustomerByCustomerId?: Customer;
	readCustomerByCustomerIdPageAfter: Customer[];
	readCustomerByCustomerIdPageFrom: Customer[];
	readCustomerByPage: Customer[];
	readCustomerCount: number;
}

export type EmployeeQuery = {
	readEmployeeByEmployeeId?: Employee;
	readEmployeeByEmployeeIdPageAfter: Employee[];
	readEmployeeByEmployeeIdPageFrom: Employee[];
	readEmployeeByPage: Employee[];
	readEmployeeCount: number;
}

export type OrderDetailQuery = {
	readOrderDetailByOrderDetailId?: OrderDetail;
	readOrderDetailByOrderDetailIdPageAfter: OrderDetail[];
	readOrderDetailByOrderDetailIdPageFrom: OrderDetail[];
	readOrderDetailByPage: OrderDetail[];
	readOrderDetailByProductPageAfter: OrderDetail[];
	readOrderDetailByProductPageFrom: OrderDetail[];
	readOrderDetailByPurchaseOrderPageAfter: OrderDetail[];
	readOrderDetailByPurchaseOrderPageFrom: OrderDetail[];
	readOrderDetailCount: number;
}

export type ProductQuery = {
	readProductByCategoryPageAfter: Product[];
	readProductByCategoryPageFrom: Product[];
	readProductByPage: Product[];
	readProductByProductId?: Product;
	readProductByProductIdPageAfter: Product[];
	readProductByProductIdPageFrom: Product[];
	readProductBySupplierPageAfter: Product[];
	readProductBySupplierPageFrom: Product[];
	readProductCount: number;
}

export type PurchaseOrderQuery = {
	readPurchaseOrderByCustomerPageAfter: PurchaseOrder[];
	readPurchaseOrderByCustomerPageFrom: PurchaseOrder[];
	readPurchaseOrderByEmployeePageAfter: PurchaseOrder[];
	readPurchaseOrderByEmployeePageFrom: PurchaseOrder[];
	readPurchaseOrderByOrderId?: PurchaseOrder;
	readPurchaseOrderByOrderIdPageAfter: PurchaseOrder[];
	readPurchaseOrderByOrderIdPageFrom: PurchaseOrder[];
	readPurchaseOrderByPage: PurchaseOrder[];
	readPurchaseOrderByShipperPageAfter: PurchaseOrder[];
	readPurchaseOrderByShipperPageFrom: PurchaseOrder[];
	readPurchaseOrderCount: number;
}

export type ShipperQuery = {
	readShipperByPage: Shipper[];
	readShipperByShipperId?: Shipper;
	readShipperByShipperIdPageAfter: Shipper[];
	readShipperByShipperIdPageFrom: Shipper[];
	readShipperCount: number;
}

export type SupplierQuery = {
	readSupplierByPage: Supplier[];
	readSupplierBySupplierId?: Supplier;
	readSupplierBySupplierIdPageAfter: Supplier[];
	readSupplierBySupplierIdPageFrom: Supplier[];
	readSupplierCount: number;
}

export type Query = {
	category: CategoryQuery;
	customer: CustomerQuery;
	employee: EmployeeQuery;
	orderDetail: OrderDetailQuery;
	product: ProductQuery;
	purchaseOrder: PurchaseOrderQuery;
	shipper: ShipperQuery;
	supplier: SupplierQuery;
}

// Subscription Entity types

export type EntitySubscription = {
	createdCategory?: Category;
	createdCustomer?: Customer;
	createdEmployee?: Employee;
	createdOrderDetail?: OrderDetail;
	createdProduct?: Product;
	createdPurchaseOrder?: PurchaseOrder;
	createdShipper?: Shipper;
	createdSupplier?: Supplier;
	deletedCategory?: SubscriptionEntityDelete;
	deletedCustomer?: SubscriptionEntityDelete;
	deletedEmployee?: SubscriptionEntityDelete;
	deletedOrderDetail?: SubscriptionEntityDelete;
	deletedProduct?: SubscriptionEntityDelete;
	deletedPurchaseOrder?: SubscriptionEntityDelete;
	deletedShipper?: SubscriptionEntityDelete;
	deletedSupplier?: SubscriptionEntityDelete;
	updatedCategory?: Category;
	updatedCustomer?: Customer;
	updatedEmployee?: Employee;
	updatedOrderDetail?: OrderDetail;
	updatedProduct?: Product;
	updatedPurchaseOrder?: PurchaseOrder;
	updatedShipper?: Shipper;
	updatedSupplier?: Supplier;
}

export type Subscription = {
	entitySubscription: EntitySubscription;
}

// Resolver Argument types

export type CategoryMutationCreateCategory = {
	category: CategoryInput;
}

export type CategoryMutationDeleteCategoryByCategoryId = {
	categoryId: number;
}

export type CategoryMutationUpdateCategory = {
	category: CategoryInput;
}

export type CustomerMutationCreateCustomer = {
	customer: CustomerInput;
}

export type CustomerMutationDeleteCustomerByCustomerId = {
	customerId: number;
}

export type CustomerMutationUpdateCustomer = {
	customer: CustomerInput;
}

export type EmployeeMutationCreateEmployee = {
	employee: EmployeeInput;
}

export type EmployeeMutationDeleteEmployeeByEmployeeId = {
	employeeId: number;
}

export type EmployeeMutationUpdateEmployee = {
	employee: EmployeeInput;
}

export type OrderDetailMutationCreateOrderDetail = {
	orderDetail: OrderDetailInput;
}

export type OrderDetailMutationDeleteOrderDetailByOrderDetailId = {
	orderDetailId: number;
}

export type OrderDetailMutationDeleteOrderDetailByProduct = {
	product: ProductRefInput;
}

export type OrderDetailMutationDeleteOrderDetailByPurchaseOrder = {
	purchaseOrder: PurchaseOrderRefInput;
}

export type OrderDetailMutationUpdateOrderDetail = {
	orderDetail: OrderDetailInput;
}

export type ProductMutationCreateProduct = {
	product: ProductInput;
}

export type ProductMutationDeleteProductByCategory = {
	category: CategoryRefInput;
}

export type ProductMutationDeleteProductByProductId = {
	productId: number;
}

export type ProductMutationDeleteProductBySupplier = {
	supplier: SupplierRefInput;
}

export type ProductMutationUpdateProduct = {
	product: ProductInput;
}

export type PurchaseOrderMutationCreatePurchaseOrder = {
	purchaseOrder: PurchaseOrderInput;
}

export type PurchaseOrderMutationDeletePurchaseOrderByCustomer = {
	customer: CustomerRefInput;
}

export type PurchaseOrderMutationDeletePurchaseOrderByEmployee = {
	employee: EmployeeRefInput;
}

export type PurchaseOrderMutationDeletePurchaseOrderByOrderId = {
	orderId: number;
}

export type PurchaseOrderMutationDeletePurchaseOrderByShipper = {
	shipper: ShipperRefInput;
}

export type PurchaseOrderMutationUpdatePurchaseOrder = {
	purchaseOrder: PurchaseOrderInput;
}

export type ShipperMutationCreateShipper = {
	shipper: ShipperInput;
}

export type ShipperMutationDeleteShipperByShipperId = {
	shipperId: number;
}

export type ShipperMutationUpdateShipper = {
	shipper: ShipperInput;
}

export type SupplierMutationCreateSupplier = {
	supplier: SupplierInput;
}

export type SupplierMutationDeleteSupplierBySupplierId = {
	supplierId: number;
}

export type SupplierMutationUpdateSupplier = {
	supplier: SupplierInput;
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

export type CustomerQueryReadCustomerByPage = {
	start: number;
	limit: number;
	order: SortOrder[];
}

export type EmployeeQueryReadEmployeeByEmployeeId = {
	employeeId: number;
}

export type EmployeeQueryReadEmployeeByEmployeeIdPageAfter = {
	employeeId: number;
	limit: number;
}

export type EmployeeQueryReadEmployeeByEmployeeIdPageFrom = {
	employeeId: number;
	limit: number;
}

export type EmployeeQueryReadEmployeeByPage = {
	start: number;
	limit: number;
	order: SortOrder[];
}

export type OrderDetailQueryReadOrderDetailByOrderDetailId = {
	orderDetailId: number;
}

export type OrderDetailQueryReadOrderDetailByOrderDetailIdPageAfter = {
	orderDetailId: number;
	limit: number;
}

export type OrderDetailQueryReadOrderDetailByOrderDetailIdPageFrom = {
	orderDetailId: number;
	limit: number;
}

export type OrderDetailQueryReadOrderDetailByPage = {
	start: number;
	limit: number;
	order: SortOrder[];
}

export type OrderDetailQueryReadOrderDetailByProductPageAfter = {
	product: ProductRefInput;
	limit: number;
}

export type OrderDetailQueryReadOrderDetailByProductPageFrom = {
	product: ProductRefInput;
	limit: number;
}

export type OrderDetailQueryReadOrderDetailByPurchaseOrderPageAfter = {
	purchaseOrder: PurchaseOrderRefInput;
	limit: number;
}

export type OrderDetailQueryReadOrderDetailByPurchaseOrderPageFrom = {
	purchaseOrder: PurchaseOrderRefInput;
	limit: number;
}

export type ProductQueryReadProductByCategoryPageAfter = {
	category: CategoryRefInput;
	limit: number;
}

export type ProductQueryReadProductByCategoryPageFrom = {
	category: CategoryRefInput;
	limit: number;
}

export type ProductQueryReadProductByPage = {
	start: number;
	limit: number;
	order: SortOrder[];
}

export type ProductQueryReadProductByProductId = {
	productId: number;
}

export type ProductQueryReadProductByProductIdPageAfter = {
	productId: number;
	limit: number;
}

export type ProductQueryReadProductByProductIdPageFrom = {
	productId: number;
	limit: number;
}

export type ProductQueryReadProductBySupplierPageAfter = {
	supplier: SupplierRefInput;
	limit: number;
}

export type ProductQueryReadProductBySupplierPageFrom = {
	supplier: SupplierRefInput;
	limit: number;
}

export type PurchaseOrderQueryReadPurchaseOrderByCustomerPageAfter = {
	customer: CustomerRefInput;
	limit: number;
}

export type PurchaseOrderQueryReadPurchaseOrderByCustomerPageFrom = {
	customer: CustomerRefInput;
	limit: number;
}

export type PurchaseOrderQueryReadPurchaseOrderByEmployeePageAfter = {
	employee: EmployeeRefInput;
	limit: number;
}

export type PurchaseOrderQueryReadPurchaseOrderByEmployeePageFrom = {
	employee: EmployeeRefInput;
	limit: number;
}

export type PurchaseOrderQueryReadPurchaseOrderByOrderId = {
	orderId: number;
}

export type PurchaseOrderQueryReadPurchaseOrderByOrderIdPageAfter = {
	orderId: number;
	limit: number;
}

export type PurchaseOrderQueryReadPurchaseOrderByOrderIdPageFrom = {
	orderId: number;
	limit: number;
}

export type PurchaseOrderQueryReadPurchaseOrderByPage = {
	start: number;
	limit: number;
	order: SortOrder[];
}

export type PurchaseOrderQueryReadPurchaseOrderByShipperPageAfter = {
	shipper: ShipperRefInput;
	limit: number;
}

export type PurchaseOrderQueryReadPurchaseOrderByShipperPageFrom = {
	shipper: ShipperRefInput;
	limit: number;
}

export type ShipperQueryReadShipperByPage = {
	start: number;
	limit: number;
	order: SortOrder[];
}

export type ShipperQueryReadShipperByShipperId = {
	shipperId: number;
}

export type ShipperQueryReadShipperByShipperIdPageAfter = {
	shipperId: number;
	limit: number;
}

export type ShipperQueryReadShipperByShipperIdPageFrom = {
	shipperId: number;
	limit: number;
}

export type SupplierQueryReadSupplierByPage = {
	start: number;
	limit: number;
	order: SortOrder[];
}

export type SupplierQueryReadSupplierBySupplierId = {
	supplierId: number;
}

export type SupplierQueryReadSupplierBySupplierIdPageAfter = {
	supplierId: number;
	limit: number;
}

export type SupplierQueryReadSupplierBySupplierIdPageFrom = {
	supplierId: number;
	limit: number;
}

export type CategoryMutationResolvers = {
	createCategory(obj, args: CategoryMutationCreateCategory, context, info): Promise<Category | null>;
	deleteCategoryByCategoryId(obj, args: CategoryMutationDeleteCategoryByCategoryId, context, info): Promise<boolean>;
	updateCategory(obj, args: CategoryMutationUpdateCategory, context, info): Promise<Category | null>;
}

export type CustomerMutationResolvers = {
	createCustomer(obj, args: CustomerMutationCreateCustomer, context, info): Promise<Customer | null>;
	deleteCustomerByCustomerId(obj, args: CustomerMutationDeleteCustomerByCustomerId, context, info): Promise<boolean>;
	updateCustomer(obj, args: CustomerMutationUpdateCustomer, context, info): Promise<Customer | null>;
}

export type EmployeeMutationResolvers = {
	createEmployee(obj, args: EmployeeMutationCreateEmployee, context, info): Promise<Employee | null>;
	deleteEmployeeByEmployeeId(obj, args: EmployeeMutationDeleteEmployeeByEmployeeId, context, info): Promise<boolean>;
	updateEmployee(obj, args: EmployeeMutationUpdateEmployee, context, info): Promise<Employee | null>;
}

export type OrderDetailMutationResolvers = {
	createOrderDetail(obj, args: OrderDetailMutationCreateOrderDetail, context, info): Promise<OrderDetail | null>;
	deleteOrderDetailByOrderDetailId(obj, args: OrderDetailMutationDeleteOrderDetailByOrderDetailId, context, info): Promise<boolean>;
	deleteOrderDetailByProduct(obj, args: OrderDetailMutationDeleteOrderDetailByProduct, context, info): Promise<boolean>;
	deleteOrderDetailByPurchaseOrder(obj, args: OrderDetailMutationDeleteOrderDetailByPurchaseOrder, context, info): Promise<boolean>;
	updateOrderDetail(obj, args: OrderDetailMutationUpdateOrderDetail, context, info): Promise<OrderDetail | null>;
}

export type ProductMutationResolvers = {
	createProduct(obj, args: ProductMutationCreateProduct, context, info): Promise<Product | null>;
	deleteProductByCategory(obj, args: ProductMutationDeleteProductByCategory, context, info): Promise<boolean>;
	deleteProductByProductId(obj, args: ProductMutationDeleteProductByProductId, context, info): Promise<boolean>;
	deleteProductBySupplier(obj, args: ProductMutationDeleteProductBySupplier, context, info): Promise<boolean>;
	updateProduct(obj, args: ProductMutationUpdateProduct, context, info): Promise<Product | null>;
}

export type PurchaseOrderMutationResolvers = {
	createPurchaseOrder(obj, args: PurchaseOrderMutationCreatePurchaseOrder, context, info): Promise<PurchaseOrder | null>;
	deletePurchaseOrderByCustomer(obj, args: PurchaseOrderMutationDeletePurchaseOrderByCustomer, context, info): Promise<boolean>;
	deletePurchaseOrderByEmployee(obj, args: PurchaseOrderMutationDeletePurchaseOrderByEmployee, context, info): Promise<boolean>;
	deletePurchaseOrderByOrderId(obj, args: PurchaseOrderMutationDeletePurchaseOrderByOrderId, context, info): Promise<boolean>;
	deletePurchaseOrderByShipper(obj, args: PurchaseOrderMutationDeletePurchaseOrderByShipper, context, info): Promise<boolean>;
	updatePurchaseOrder(obj, args: PurchaseOrderMutationUpdatePurchaseOrder, context, info): Promise<PurchaseOrder | null>;
}

export type ShipperMutationResolvers = {
	createShipper(obj, args: ShipperMutationCreateShipper, context, info): Promise<Shipper | null>;
	deleteShipperByShipperId(obj, args: ShipperMutationDeleteShipperByShipperId, context, info): Promise<boolean>;
	updateShipper(obj, args: ShipperMutationUpdateShipper, context, info): Promise<Shipper | null>;
}

export type SupplierMutationResolvers = {
	createSupplier(obj, args: SupplierMutationCreateSupplier, context, info): Promise<Supplier | null>;
	deleteSupplierBySupplierId(obj, args: SupplierMutationDeleteSupplierBySupplierId, context, info): Promise<boolean>;
	updateSupplier(obj, args: SupplierMutationUpdateSupplier, context, info): Promise<Supplier | null>;
}

export type CategoryQueryResolvers = {
	readCategoryByCategoryId(obj, args: CategoryQueryReadCategoryByCategoryId, context, info): Promise<Category | null>;
	readCategoryByCategoryIdPageAfter(obj, args: CategoryQueryReadCategoryByCategoryIdPageAfter, context, info): Promise<Category[]>;
	readCategoryByCategoryIdPageFrom(obj, args: CategoryQueryReadCategoryByCategoryIdPageFrom, context, info): Promise<Category[]>;
	readCategoryByPage(obj, args: CategoryQueryReadCategoryByPage, context, info): Promise<Category[]>;
	readCategoryCount(obj, args, context, info): Promise<number>;
}

export type CustomerQueryResolvers = {
	readCustomerByCustomerId(obj, args: CustomerQueryReadCustomerByCustomerId, context, info): Promise<Customer | null>;
	readCustomerByCustomerIdPageAfter(obj, args: CustomerQueryReadCustomerByCustomerIdPageAfter, context, info): Promise<Customer[]>;
	readCustomerByCustomerIdPageFrom(obj, args: CustomerQueryReadCustomerByCustomerIdPageFrom, context, info): Promise<Customer[]>;
	readCustomerByPage(obj, args: CustomerQueryReadCustomerByPage, context, info): Promise<Customer[]>;
	readCustomerCount(obj, args, context, info): Promise<number>;
}

export type EmployeeQueryResolvers = {
	readEmployeeByEmployeeId(obj, args: EmployeeQueryReadEmployeeByEmployeeId, context, info): Promise<Employee | null>;
	readEmployeeByEmployeeIdPageAfter(obj, args: EmployeeQueryReadEmployeeByEmployeeIdPageAfter, context, info): Promise<Employee[]>;
	readEmployeeByEmployeeIdPageFrom(obj, args: EmployeeQueryReadEmployeeByEmployeeIdPageFrom, context, info): Promise<Employee[]>;
	readEmployeeByPage(obj, args: EmployeeQueryReadEmployeeByPage, context, info): Promise<Employee[]>;
	readEmployeeCount(obj, args, context, info): Promise<number>;
}

export type OrderDetailQueryResolvers = {
	readOrderDetailByOrderDetailId(obj, args: OrderDetailQueryReadOrderDetailByOrderDetailId, context, info): Promise<OrderDetail | null>;
	readOrderDetailByOrderDetailIdPageAfter(obj, args: OrderDetailQueryReadOrderDetailByOrderDetailIdPageAfter, context, info): Promise<OrderDetail[]>;
	readOrderDetailByOrderDetailIdPageFrom(obj, args: OrderDetailQueryReadOrderDetailByOrderDetailIdPageFrom, context, info): Promise<OrderDetail[]>;
	readOrderDetailByPage(obj, args: OrderDetailQueryReadOrderDetailByPage, context, info): Promise<OrderDetail[]>;
	readOrderDetailByProductPageAfter(obj, args: OrderDetailQueryReadOrderDetailByProductPageAfter, context, info): Promise<OrderDetail[]>;
	readOrderDetailByProductPageFrom(obj, args: OrderDetailQueryReadOrderDetailByProductPageFrom, context, info): Promise<OrderDetail[]>;
	readOrderDetailByPurchaseOrderPageAfter(obj, args: OrderDetailQueryReadOrderDetailByPurchaseOrderPageAfter, context, info): Promise<OrderDetail[]>;
	readOrderDetailByPurchaseOrderPageFrom(obj, args: OrderDetailQueryReadOrderDetailByPurchaseOrderPageFrom, context, info): Promise<OrderDetail[]>;
	readOrderDetailCount(obj, args, context, info): Promise<number>;
}

export type ProductQueryResolvers = {
	readProductByCategoryPageAfter(obj, args: ProductQueryReadProductByCategoryPageAfter, context, info): Promise<Product[]>;
	readProductByCategoryPageFrom(obj, args: ProductQueryReadProductByCategoryPageFrom, context, info): Promise<Product[]>;
	readProductByPage(obj, args: ProductQueryReadProductByPage, context, info): Promise<Product[]>;
	readProductByProductId(obj, args: ProductQueryReadProductByProductId, context, info): Promise<Product | null>;
	readProductByProductIdPageAfter(obj, args: ProductQueryReadProductByProductIdPageAfter, context, info): Promise<Product[]>;
	readProductByProductIdPageFrom(obj, args: ProductQueryReadProductByProductIdPageFrom, context, info): Promise<Product[]>;
	readProductBySupplierPageAfter(obj, args: ProductQueryReadProductBySupplierPageAfter, context, info): Promise<Product[]>;
	readProductBySupplierPageFrom(obj, args: ProductQueryReadProductBySupplierPageFrom, context, info): Promise<Product[]>;
	readProductCount(obj, args, context, info): Promise<number>;
}

export type PurchaseOrderQueryResolvers = {
	readPurchaseOrderByCustomerPageAfter(obj, args: PurchaseOrderQueryReadPurchaseOrderByCustomerPageAfter, context, info): Promise<PurchaseOrder[]>;
	readPurchaseOrderByCustomerPageFrom(obj, args: PurchaseOrderQueryReadPurchaseOrderByCustomerPageFrom, context, info): Promise<PurchaseOrder[]>;
	readPurchaseOrderByEmployeePageAfter(obj, args: PurchaseOrderQueryReadPurchaseOrderByEmployeePageAfter, context, info): Promise<PurchaseOrder[]>;
	readPurchaseOrderByEmployeePageFrom(obj, args: PurchaseOrderQueryReadPurchaseOrderByEmployeePageFrom, context, info): Promise<PurchaseOrder[]>;
	readPurchaseOrderByOrderId(obj, args: PurchaseOrderQueryReadPurchaseOrderByOrderId, context, info): Promise<PurchaseOrder | null>;
	readPurchaseOrderByOrderIdPageAfter(obj, args: PurchaseOrderQueryReadPurchaseOrderByOrderIdPageAfter, context, info): Promise<PurchaseOrder[]>;
	readPurchaseOrderByOrderIdPageFrom(obj, args: PurchaseOrderQueryReadPurchaseOrderByOrderIdPageFrom, context, info): Promise<PurchaseOrder[]>;
	readPurchaseOrderByPage(obj, args: PurchaseOrderQueryReadPurchaseOrderByPage, context, info): Promise<PurchaseOrder[]>;
	readPurchaseOrderByShipperPageAfter(obj, args: PurchaseOrderQueryReadPurchaseOrderByShipperPageAfter, context, info): Promise<PurchaseOrder[]>;
	readPurchaseOrderByShipperPageFrom(obj, args: PurchaseOrderQueryReadPurchaseOrderByShipperPageFrom, context, info): Promise<PurchaseOrder[]>;
	readPurchaseOrderCount(obj, args, context, info): Promise<number>;
}

export type ShipperQueryResolvers = {
	readShipperByPage(obj, args: ShipperQueryReadShipperByPage, context, info): Promise<Shipper[]>;
	readShipperByShipperId(obj, args: ShipperQueryReadShipperByShipperId, context, info): Promise<Shipper | null>;
	readShipperByShipperIdPageAfter(obj, args: ShipperQueryReadShipperByShipperIdPageAfter, context, info): Promise<Shipper[]>;
	readShipperByShipperIdPageFrom(obj, args: ShipperQueryReadShipperByShipperIdPageFrom, context, info): Promise<Shipper[]>;
	readShipperCount(obj, args, context, info): Promise<number>;
}

export type SupplierQueryResolvers = {
	readSupplierByPage(obj, args: SupplierQueryReadSupplierByPage, context, info): Promise<Supplier[]>;
	readSupplierBySupplierId(obj, args: SupplierQueryReadSupplierBySupplierId, context, info): Promise<Supplier | null>;
	readSupplierBySupplierIdPageAfter(obj, args: SupplierQueryReadSupplierBySupplierIdPageAfter, context, info): Promise<Supplier[]>;
	readSupplierBySupplierIdPageFrom(obj, args: SupplierQueryReadSupplierBySupplierIdPageFrom, context, info): Promise<Supplier[]>;
	readSupplierCount(obj, args, context, info): Promise<number>;
}

export type EntitySubscriptionResolvers = {
	createdCategory: { resolve(payload: EntitySubscriptionPayload): Category | null };
	createdCustomer: { resolve(payload: EntitySubscriptionPayload): Customer | null };
	createdEmployee: { resolve(payload: EntitySubscriptionPayload): Employee | null };
	createdOrderDetail: { resolve(payload: EntitySubscriptionPayload): OrderDetail | null };
	createdProduct: { resolve(payload: EntitySubscriptionPayload): Product | null };
	createdPurchaseOrder: { resolve(payload: EntitySubscriptionPayload): PurchaseOrder | null };
	createdShipper: { resolve(payload: EntitySubscriptionPayload): Shipper | null };
	createdSupplier: { resolve(payload: EntitySubscriptionPayload): Supplier | null };
	deletedCategory: { resolve(payload: EntitySubscriptionPayload): SubscriptionEntityDelete | null };
	deletedCustomer: { resolve(payload: EntitySubscriptionPayload): SubscriptionEntityDelete | null };
	deletedEmployee: { resolve(payload: EntitySubscriptionPayload): SubscriptionEntityDelete | null };
	deletedOrderDetail: { resolve(payload: EntitySubscriptionPayload): SubscriptionEntityDelete | null };
	deletedProduct: { resolve(payload: EntitySubscriptionPayload): SubscriptionEntityDelete | null };
	deletedPurchaseOrder: { resolve(payload: EntitySubscriptionPayload): SubscriptionEntityDelete | null };
	deletedShipper: { resolve(payload: EntitySubscriptionPayload): SubscriptionEntityDelete | null };
	deletedSupplier: { resolve(payload: EntitySubscriptionPayload): SubscriptionEntityDelete | null };
	updatedCategory: { resolve(payload: EntitySubscriptionPayload): Category | null };
	updatedCustomer: { resolve(payload: EntitySubscriptionPayload): Customer | null };
	updatedEmployee: { resolve(payload: EntitySubscriptionPayload): Employee | null };
	updatedOrderDetail: { resolve(payload: EntitySubscriptionPayload): OrderDetail | null };
	updatedProduct: { resolve(payload: EntitySubscriptionPayload): Product | null };
	updatedPurchaseOrder: { resolve(payload: EntitySubscriptionPayload): PurchaseOrder | null };
	updatedShipper: { resolve(payload: EntitySubscriptionPayload): Shipper | null };
	updatedSupplier: { resolve(payload: EntitySubscriptionPayload): Supplier | null };
}

export type Resolvers = {
	Date: typeof GraphQLDate;
	Mutation: {
		category(obj, args, context, info): CategoryMutationResolvers;
		customer(obj, args, context, info): CustomerMutationResolvers;
		employee(obj, args, context, info): EmployeeMutationResolvers;
		orderDetail(obj, args, context, info): OrderDetailMutationResolvers;
		product(obj, args, context, info): ProductMutationResolvers;
		purchaseOrder(obj, args, context, info): PurchaseOrderMutationResolvers;
		shipper(obj, args, context, info): ShipperMutationResolvers;
		supplier(obj, args, context, info): SupplierMutationResolvers;
	};
	CategoryMutation: CategoryMutationResolvers;
	CustomerMutation: CustomerMutationResolvers;
	EmployeeMutation: EmployeeMutationResolvers;
	OrderDetailMutation: OrderDetailMutationResolvers;
	ProductMutation: ProductMutationResolvers;
	PurchaseOrderMutation: PurchaseOrderMutationResolvers;
	ShipperMutation: ShipperMutationResolvers;
	SupplierMutation: SupplierMutationResolvers;
	Query: {
		category(obj, args, context, info): CategoryQueryResolvers;
		customer(obj, args, context, info): CustomerQueryResolvers;
		employee(obj, args, context, info): EmployeeQueryResolvers;
		orderDetail(obj, args, context, info): OrderDetailQueryResolvers;
		product(obj, args, context, info): ProductQueryResolvers;
		purchaseOrder(obj, args, context, info): PurchaseOrderQueryResolvers;
		shipper(obj, args, context, info): ShipperQueryResolvers;
		supplier(obj, args, context, info): SupplierQueryResolvers;
	};
	CategoryQuery: CategoryQueryResolvers;
	CustomerQuery: CustomerQueryResolvers;
	EmployeeQuery: EmployeeQueryResolvers;
	OrderDetailQuery: OrderDetailQueryResolvers;
	ProductQuery: ProductQueryResolvers;
	PurchaseOrderQuery: PurchaseOrderQueryResolvers;
	ShipperQuery: ShipperQueryResolvers;
	SupplierQuery: SupplierQueryResolvers;
	Subscription: {
		entitySubscription: {
			resolve(payload: EntitySubscription): EntitySubscription;
			subscribe(obj, args, context, info): Promise<AsyncIterator<EntitySubscription>>;
		};
	};
	EntitySubscription: EntitySubscriptionResolvers;
}
