type CategoryProductOrderDetailPurchaseOrderEmployee = {
	employeeId: boolean;
	lastName: boolean;
	firstName: boolean;
	birthDate: boolean;
	photo: boolean;
	notes: boolean;
}

type CategoryProductOrderDetailPurchaseOrderCustomer = {
	customerId: boolean;
	customerName: boolean;
	contactName: boolean;
	address: boolean;
	city: boolean;
	postalCode: boolean;
	country: boolean;
}

type CategoryProductOrderDetailPurchaseOrderShipper = {
	shipperId: boolean;
	shipperName: boolean;
	phone: boolean;
}

type CategoryProductOrderDetailPurchaseOrder = {
	orderId: boolean;
	orderDate: boolean;
	employee: CategoryProductOrderDetailPurchaseOrderEmployee;
	customer: CategoryProductOrderDetailPurchaseOrderCustomer;
	shipper: CategoryProductOrderDetailPurchaseOrderShipper;
}

type CategoryProductOrderDetail = {
	orderDetailId: boolean;
	quantity: boolean;
	purchaseOrder: CategoryProductOrderDetailPurchaseOrder;
}

type CategoryProductSupplier = {
	supplierId: boolean;
	supplierName: boolean;
	contactName: boolean;
	address: boolean;
	city: boolean;
	postalCode: boolean;
	country: boolean;
	phone: boolean;
}

type CategoryProduct = {
	productId: boolean;
	productName: boolean;
	unit: boolean;
	price: boolean;
	orderDetail: CategoryProductOrderDetail;
	supplier: CategoryProductSupplier;
}

type Category = {
	categoryId: boolean;
	categoryName: boolean;
	description: boolean;
	product: CategoryProduct;
}

type CategoryMutation = {
	createCategory: Category & {
		__args: GraphQLArgs;
	};
	deleteCategoryByCategoryId: {
		__args: GraphQLArgs;
	};
	updateCategory: Category & {
		__args: GraphQLArgs;
	};
}

type CustomerPurchaseOrderOrderDetailProductSupplier = {
	supplierId: boolean;
	supplierName: boolean;
	contactName: boolean;
	address: boolean;
	city: boolean;
	postalCode: boolean;
	country: boolean;
	phone: boolean;
}

type CustomerPurchaseOrderOrderDetailProductCategory = {
	categoryId: boolean;
	categoryName: boolean;
	description: boolean;
}

type CustomerPurchaseOrderOrderDetailProduct = {
	productId: boolean;
	productName: boolean;
	unit: boolean;
	price: boolean;
	supplier: CustomerPurchaseOrderOrderDetailProductSupplier;
	category: CustomerPurchaseOrderOrderDetailProductCategory;
}

type CustomerPurchaseOrderOrderDetail = {
	orderDetailId: boolean;
	quantity: boolean;
	product: CustomerPurchaseOrderOrderDetailProduct;
}

type CustomerPurchaseOrderEmployee = {
	employeeId: boolean;
	lastName: boolean;
	firstName: boolean;
	birthDate: boolean;
	photo: boolean;
	notes: boolean;
}

type CustomerPurchaseOrderShipper = {
	shipperId: boolean;
	shipperName: boolean;
	phone: boolean;
}

type CustomerPurchaseOrder = {
	orderId: boolean;
	orderDate: boolean;
	orderDetail: CustomerPurchaseOrderOrderDetail;
	employee: CustomerPurchaseOrderEmployee;
	shipper: CustomerPurchaseOrderShipper;
}

type Customer = {
	customerId: boolean;
	customerName: boolean;
	contactName: boolean;
	address: boolean;
	city: boolean;
	postalCode: boolean;
	country: boolean;
	purchaseOrder: CustomerPurchaseOrder;
}

type CustomerMutation = {
	createCustomer: Customer & {
		__args: GraphQLArgs;
	};
	deleteCustomerByCustomerId: {
		__args: GraphQLArgs;
	};
	updateCustomer: Customer & {
		__args: GraphQLArgs;
	};
}

type EmployeePurchaseOrderOrderDetailProductSupplier = {
	supplierId: boolean;
	supplierName: boolean;
	contactName: boolean;
	address: boolean;
	city: boolean;
	postalCode: boolean;
	country: boolean;
	phone: boolean;
}

type EmployeePurchaseOrderOrderDetailProductCategory = {
	categoryId: boolean;
	categoryName: boolean;
	description: boolean;
}

type EmployeePurchaseOrderOrderDetailProduct = {
	productId: boolean;
	productName: boolean;
	unit: boolean;
	price: boolean;
	supplier: EmployeePurchaseOrderOrderDetailProductSupplier;
	category: EmployeePurchaseOrderOrderDetailProductCategory;
}

type EmployeePurchaseOrderOrderDetail = {
	orderDetailId: boolean;
	quantity: boolean;
	product: EmployeePurchaseOrderOrderDetailProduct;
}

type EmployeePurchaseOrderCustomer = {
	customerId: boolean;
	customerName: boolean;
	contactName: boolean;
	address: boolean;
	city: boolean;
	postalCode: boolean;
	country: boolean;
}

type EmployeePurchaseOrderShipper = {
	shipperId: boolean;
	shipperName: boolean;
	phone: boolean;
}

type EmployeePurchaseOrder = {
	orderId: boolean;
	orderDate: boolean;
	orderDetail: EmployeePurchaseOrderOrderDetail;
	customer: EmployeePurchaseOrderCustomer;
	shipper: EmployeePurchaseOrderShipper;
}

type Employee = {
	employeeId: boolean;
	lastName: boolean;
	firstName: boolean;
	birthDate: boolean;
	photo: boolean;
	notes: boolean;
	purchaseOrder: EmployeePurchaseOrder;
}

type EmployeeMutation = {
	createEmployee: Employee & {
		__args: GraphQLArgs;
	};
	deleteEmployeeByEmployeeId: {
		__args: GraphQLArgs;
	};
	updateEmployee: Employee & {
		__args: GraphQLArgs;
	};
}

type OrderDetailProductSupplier = {
	supplierId: boolean;
	supplierName: boolean;
	contactName: boolean;
	address: boolean;
	city: boolean;
	postalCode: boolean;
	country: boolean;
	phone: boolean;
}

type OrderDetailProductCategory = {
	categoryId: boolean;
	categoryName: boolean;
	description: boolean;
}

type OrderDetailProduct = {
	productId: boolean;
	productName: boolean;
	unit: boolean;
	price: boolean;
	supplier: OrderDetailProductSupplier;
	category: OrderDetailProductCategory;
}

type OrderDetailPurchaseOrderEmployee = {
	employeeId: boolean;
	lastName: boolean;
	firstName: boolean;
	birthDate: boolean;
	photo: boolean;
	notes: boolean;
}

type OrderDetailPurchaseOrderCustomer = {
	customerId: boolean;
	customerName: boolean;
	contactName: boolean;
	address: boolean;
	city: boolean;
	postalCode: boolean;
	country: boolean;
}

type OrderDetailPurchaseOrderShipper = {
	shipperId: boolean;
	shipperName: boolean;
	phone: boolean;
}

type OrderDetailPurchaseOrder = {
	orderId: boolean;
	orderDate: boolean;
	employee: OrderDetailPurchaseOrderEmployee;
	customer: OrderDetailPurchaseOrderCustomer;
	shipper: OrderDetailPurchaseOrderShipper;
}

type OrderDetail = {
	orderDetailId: boolean;
	quantity: boolean;
	product: OrderDetailProduct;
	purchaseOrder: OrderDetailPurchaseOrder;
}

type OrderDetailMutation = {
	createOrderDetail: OrderDetail & {
		__args: GraphQLArgs;
	};
	deleteOrderDetailByOrderDetailId: {
		__args: GraphQLArgs;
	};
	deleteOrderDetailByProduct: {
		__args: GraphQLArgs;
	};
	deleteOrderDetailByPurchaseOrder: {
		__args: GraphQLArgs;
	};
	updateOrderDetail: OrderDetail & {
		__args: GraphQLArgs;
	};
}

type ProductOrderDetailPurchaseOrderEmployee = {
	employeeId: boolean;
	lastName: boolean;
	firstName: boolean;
	birthDate: boolean;
	photo: boolean;
	notes: boolean;
}

type ProductOrderDetailPurchaseOrderCustomer = {
	customerId: boolean;
	customerName: boolean;
	contactName: boolean;
	address: boolean;
	city: boolean;
	postalCode: boolean;
	country: boolean;
}

type ProductOrderDetailPurchaseOrderShipper = {
	shipperId: boolean;
	shipperName: boolean;
	phone: boolean;
}

type ProductOrderDetailPurchaseOrder = {
	orderId: boolean;
	orderDate: boolean;
	employee: ProductOrderDetailPurchaseOrderEmployee;
	customer: ProductOrderDetailPurchaseOrderCustomer;
	shipper: ProductOrderDetailPurchaseOrderShipper;
}

type ProductOrderDetail = {
	orderDetailId: boolean;
	quantity: boolean;
	purchaseOrder: ProductOrderDetailPurchaseOrder;
}

type ProductSupplier = {
	supplierId: boolean;
	supplierName: boolean;
	contactName: boolean;
	address: boolean;
	city: boolean;
	postalCode: boolean;
	country: boolean;
	phone: boolean;
}

type ProductCategory = {
	categoryId: boolean;
	categoryName: boolean;
	description: boolean;
}

type Product = {
	productId: boolean;
	productName: boolean;
	unit: boolean;
	price: boolean;
	orderDetail: ProductOrderDetail;
	supplier: ProductSupplier;
	category: ProductCategory;
}

type ProductMutation = {
	createProduct: Product & {
		__args: GraphQLArgs;
	};
	deleteProductByCategory: {
		__args: GraphQLArgs;
	};
	deleteProductByProductId: {
		__args: GraphQLArgs;
	};
	deleteProductBySupplier: {
		__args: GraphQLArgs;
	};
	updateProduct: Product & {
		__args: GraphQLArgs;
	};
}

type PurchaseOrderOrderDetailProductSupplier = {
	supplierId: boolean;
	supplierName: boolean;
	contactName: boolean;
	address: boolean;
	city: boolean;
	postalCode: boolean;
	country: boolean;
	phone: boolean;
}

type PurchaseOrderOrderDetailProductCategory = {
	categoryId: boolean;
	categoryName: boolean;
	description: boolean;
}

type PurchaseOrderOrderDetailProduct = {
	productId: boolean;
	productName: boolean;
	unit: boolean;
	price: boolean;
	supplier: PurchaseOrderOrderDetailProductSupplier;
	category: PurchaseOrderOrderDetailProductCategory;
}

type PurchaseOrderOrderDetail = {
	orderDetailId: boolean;
	quantity: boolean;
	product: PurchaseOrderOrderDetailProduct;
}

type PurchaseOrderEmployee = {
	employeeId: boolean;
	lastName: boolean;
	firstName: boolean;
	birthDate: boolean;
	photo: boolean;
	notes: boolean;
}

type PurchaseOrderCustomer = {
	customerId: boolean;
	customerName: boolean;
	contactName: boolean;
	address: boolean;
	city: boolean;
	postalCode: boolean;
	country: boolean;
}

type PurchaseOrderShipper = {
	shipperId: boolean;
	shipperName: boolean;
	phone: boolean;
}

type PurchaseOrder = {
	orderId: boolean;
	orderDate: boolean;
	orderDetail: PurchaseOrderOrderDetail;
	employee: PurchaseOrderEmployee;
	customer: PurchaseOrderCustomer;
	shipper: PurchaseOrderShipper;
}

type PurchaseOrderMutation = {
	createPurchaseOrder: PurchaseOrder & {
		__args: GraphQLArgs;
	};
	deletePurchaseOrderByCustomer: {
		__args: GraphQLArgs;
	};
	deletePurchaseOrderByEmployee: {
		__args: GraphQLArgs;
	};
	deletePurchaseOrderByOrderId: {
		__args: GraphQLArgs;
	};
	deletePurchaseOrderByShipper: {
		__args: GraphQLArgs;
	};
	updatePurchaseOrder: PurchaseOrder & {
		__args: GraphQLArgs;
	};
}

type ShipperPurchaseOrderOrderDetailProductSupplier = {
	supplierId: boolean;
	supplierName: boolean;
	contactName: boolean;
	address: boolean;
	city: boolean;
	postalCode: boolean;
	country: boolean;
	phone: boolean;
}

type ShipperPurchaseOrderOrderDetailProductCategory = {
	categoryId: boolean;
	categoryName: boolean;
	description: boolean;
}

type ShipperPurchaseOrderOrderDetailProduct = {
	productId: boolean;
	productName: boolean;
	unit: boolean;
	price: boolean;
	supplier: ShipperPurchaseOrderOrderDetailProductSupplier;
	category: ShipperPurchaseOrderOrderDetailProductCategory;
}

type ShipperPurchaseOrderOrderDetail = {
	orderDetailId: boolean;
	quantity: boolean;
	product: ShipperPurchaseOrderOrderDetailProduct;
}

type ShipperPurchaseOrderEmployee = {
	employeeId: boolean;
	lastName: boolean;
	firstName: boolean;
	birthDate: boolean;
	photo: boolean;
	notes: boolean;
}

type ShipperPurchaseOrderCustomer = {
	customerId: boolean;
	customerName: boolean;
	contactName: boolean;
	address: boolean;
	city: boolean;
	postalCode: boolean;
	country: boolean;
}

type ShipperPurchaseOrder = {
	orderId: boolean;
	orderDate: boolean;
	orderDetail: ShipperPurchaseOrderOrderDetail;
	employee: ShipperPurchaseOrderEmployee;
	customer: ShipperPurchaseOrderCustomer;
}

type Shipper = {
	shipperId: boolean;
	shipperName: boolean;
	phone: boolean;
	purchaseOrder: ShipperPurchaseOrder;
}

type ShipperMutation = {
	createShipper: Shipper & {
		__args: GraphQLArgs;
	};
	deleteShipperByShipperId: {
		__args: GraphQLArgs;
	};
	updateShipper: Shipper & {
		__args: GraphQLArgs;
	};
}

type SupplierProductOrderDetailPurchaseOrderEmployee = {
	employeeId: boolean;
	lastName: boolean;
	firstName: boolean;
	birthDate: boolean;
	photo: boolean;
	notes: boolean;
}

type SupplierProductOrderDetailPurchaseOrderCustomer = {
	customerId: boolean;
	customerName: boolean;
	contactName: boolean;
	address: boolean;
	city: boolean;
	postalCode: boolean;
	country: boolean;
}

type SupplierProductOrderDetailPurchaseOrderShipper = {
	shipperId: boolean;
	shipperName: boolean;
	phone: boolean;
}

type SupplierProductOrderDetailPurchaseOrder = {
	orderId: boolean;
	orderDate: boolean;
	employee: SupplierProductOrderDetailPurchaseOrderEmployee;
	customer: SupplierProductOrderDetailPurchaseOrderCustomer;
	shipper: SupplierProductOrderDetailPurchaseOrderShipper;
}

type SupplierProductOrderDetail = {
	orderDetailId: boolean;
	quantity: boolean;
	purchaseOrder: SupplierProductOrderDetailPurchaseOrder;
}

type SupplierProductCategory = {
	categoryId: boolean;
	categoryName: boolean;
	description: boolean;
}

type SupplierProduct = {
	productId: boolean;
	productName: boolean;
	unit: boolean;
	price: boolean;
	orderDetail: SupplierProductOrderDetail;
	category: SupplierProductCategory;
}

type Supplier = {
	supplierId: boolean;
	supplierName: boolean;
	contactName: boolean;
	address: boolean;
	city: boolean;
	postalCode: boolean;
	country: boolean;
	phone: boolean;
	product: SupplierProduct;
}

type SupplierMutation = {
	createSupplier: Supplier & {
		__args: GraphQLArgs;
	};
	deleteSupplierBySupplierId: {
		__args: GraphQLArgs;
	};
	updateSupplier: Supplier & {
		__args: GraphQLArgs;
	};
}

type CategoryQuery = {
	readCategoryByCategoryId: Category & {
		__args: GraphQLArgs;
	};
	readCategoryByCategoryIdPageAfter: Category & {
		__args: GraphQLArgs;
	};
	readCategoryByCategoryIdPageFrom: Category & {
		__args: GraphQLArgs;
	};
	readCategoryByPage: Category & {
		__args: GraphQLArgs;
	};
	readCategoryCount: boolean;
}

type CustomerQuery = {
	readCustomerByCustomerId: Customer & {
		__args: GraphQLArgs;
	};
	readCustomerByCustomerIdPageAfter: Customer & {
		__args: GraphQLArgs;
	};
	readCustomerByCustomerIdPageFrom: Customer & {
		__args: GraphQLArgs;
	};
	readCustomerByPage: Customer & {
		__args: GraphQLArgs;
	};
	readCustomerCount: boolean;
}

type EmployeeQuery = {
	readEmployeeByEmployeeId: Employee & {
		__args: GraphQLArgs;
	};
	readEmployeeByEmployeeIdPageAfter: Employee & {
		__args: GraphQLArgs;
	};
	readEmployeeByEmployeeIdPageFrom: Employee & {
		__args: GraphQLArgs;
	};
	readEmployeeByPage: Employee & {
		__args: GraphQLArgs;
	};
	readEmployeeCount: boolean;
}

type OrderDetailQuery = {
	readOrderDetailByOrderDetailId: OrderDetail & {
		__args: GraphQLArgs;
	};
	readOrderDetailByOrderDetailIdPageAfter: OrderDetail & {
		__args: GraphQLArgs;
	};
	readOrderDetailByOrderDetailIdPageFrom: OrderDetail & {
		__args: GraphQLArgs;
	};
	readOrderDetailByPage: OrderDetail & {
		__args: GraphQLArgs;
	};
	readOrderDetailByProductPageAfter: OrderDetail & {
		__args: GraphQLArgs;
	};
	readOrderDetailByProductPageFrom: OrderDetail & {
		__args: GraphQLArgs;
	};
	readOrderDetailByPurchaseOrderPageAfter: OrderDetail & {
		__args: GraphQLArgs;
	};
	readOrderDetailByPurchaseOrderPageFrom: OrderDetail & {
		__args: GraphQLArgs;
	};
	readOrderDetailCount: boolean;
}

type ProductQuery = {
	readProductByCategoryPageAfter: Product & {
		__args: GraphQLArgs;
	};
	readProductByCategoryPageFrom: Product & {
		__args: GraphQLArgs;
	};
	readProductByPage: Product & {
		__args: GraphQLArgs;
	};
	readProductByProductId: Product & {
		__args: GraphQLArgs;
	};
	readProductByProductIdPageAfter: Product & {
		__args: GraphQLArgs;
	};
	readProductByProductIdPageFrom: Product & {
		__args: GraphQLArgs;
	};
	readProductBySupplierPageAfter: Product & {
		__args: GraphQLArgs;
	};
	readProductBySupplierPageFrom: Product & {
		__args: GraphQLArgs;
	};
	readProductCount: boolean;
}

type PurchaseOrderQuery = {
	readPurchaseOrderByCustomerPageAfter: PurchaseOrder & {
		__args: GraphQLArgs;
	};
	readPurchaseOrderByCustomerPageFrom: PurchaseOrder & {
		__args: GraphQLArgs;
	};
	readPurchaseOrderByEmployeePageAfter: PurchaseOrder & {
		__args: GraphQLArgs;
	};
	readPurchaseOrderByEmployeePageFrom: PurchaseOrder & {
		__args: GraphQLArgs;
	};
	readPurchaseOrderByOrderId: PurchaseOrder & {
		__args: GraphQLArgs;
	};
	readPurchaseOrderByOrderIdPageAfter: PurchaseOrder & {
		__args: GraphQLArgs;
	};
	readPurchaseOrderByOrderIdPageFrom: PurchaseOrder & {
		__args: GraphQLArgs;
	};
	readPurchaseOrderByPage: PurchaseOrder & {
		__args: GraphQLArgs;
	};
	readPurchaseOrderByShipperPageAfter: PurchaseOrder & {
		__args: GraphQLArgs;
	};
	readPurchaseOrderByShipperPageFrom: PurchaseOrder & {
		__args: GraphQLArgs;
	};
	readPurchaseOrderCount: boolean;
}

type ShipperQuery = {
	readShipperByPage: Shipper & {
		__args: GraphQLArgs;
	};
	readShipperByShipperId: Shipper & {
		__args: GraphQLArgs;
	};
	readShipperByShipperIdPageAfter: Shipper & {
		__args: GraphQLArgs;
	};
	readShipperByShipperIdPageFrom: Shipper & {
		__args: GraphQLArgs;
	};
	readShipperCount: boolean;
}

type SupplierQuery = {
	readSupplierByPage: Supplier & {
		__args: GraphQLArgs;
	};
	readSupplierBySupplierId: Supplier & {
		__args: GraphQLArgs;
	};
	readSupplierBySupplierIdPageAfter: Supplier & {
		__args: GraphQLArgs;
	};
	readSupplierBySupplierIdPageFrom: Supplier & {
		__args: GraphQLArgs;
	};
	readSupplierCount: boolean;
}

type SubscriptionEntityDelete = {
	entity: boolean;
	rowsDeleted: boolean;
}

type EntitySubscription = {
	createdCategory: Category;
	createdCustomer: Customer;
	createdEmployee: Employee;
	createdOrderDetail: OrderDetail;
	createdProduct: Product;
	createdPurchaseOrder: PurchaseOrder;
	createdShipper: Shipper;
	createdSupplier: Supplier;
	deletedCategory: SubscriptionEntityDelete;
	deletedCustomer: SubscriptionEntityDelete;
	deletedEmployee: SubscriptionEntityDelete;
	deletedOrderDetail: SubscriptionEntityDelete;
	deletedProduct: SubscriptionEntityDelete;
	deletedPurchaseOrder: SubscriptionEntityDelete;
	deletedShipper: SubscriptionEntityDelete;
	deletedSupplier: SubscriptionEntityDelete;
	updatedCategory: Category;
	updatedCustomer: Customer;
	updatedEmployee: Employee;
	updatedOrderDetail: OrderDetail;
	updatedProduct: Product;
	updatedPurchaseOrder: PurchaseOrder;
	updatedShipper: Shipper;
	updatedSupplier: Supplier;
}

const CompleteCategoryProductOrderDetailPurchaseOrderEmployee: CategoryProductOrderDetailPurchaseOrderEmployee = {
	employeeId: true,
	lastName: true,
	firstName: true,
	birthDate: true,
	photo: true,
	notes: true,
}

const CompleteCategoryProductOrderDetailPurchaseOrderCustomer: CategoryProductOrderDetailPurchaseOrderCustomer = {
	customerId: true,
	customerName: true,
	contactName: true,
	address: true,
	city: true,
	postalCode: true,
	country: true,
}

const CompleteCategoryProductOrderDetailPurchaseOrderShipper: CategoryProductOrderDetailPurchaseOrderShipper = {
	shipperId: true,
	shipperName: true,
	phone: true,
}

const CompleteCategoryProductOrderDetailPurchaseOrder: CategoryProductOrderDetailPurchaseOrder = {
	orderId: true,
	orderDate: true,
	employee: { ...CompleteCategoryProductOrderDetailPurchaseOrderEmployee },
	customer: { ...CompleteCategoryProductOrderDetailPurchaseOrderCustomer },
	shipper: { ...CompleteCategoryProductOrderDetailPurchaseOrderShipper },
}

const CompleteCategoryProductOrderDetail: CategoryProductOrderDetail = {
	orderDetailId: true,
	quantity: true,
	purchaseOrder: { ...CompleteCategoryProductOrderDetailPurchaseOrder },
}

const CompleteCategoryProductSupplier: CategoryProductSupplier = {
	supplierId: true,
	supplierName: true,
	contactName: true,
	address: true,
	city: true,
	postalCode: true,
	country: true,
	phone: true,
}

const CompleteCategoryProduct: CategoryProduct = {
	productId: true,
	productName: true,
	unit: true,
	price: true,
	orderDetail: { ...CompleteCategoryProductOrderDetail },
	supplier: { ...CompleteCategoryProductSupplier },
}

const CompleteCategory: Category = {
	categoryId: true,
	categoryName: true,
	description: true,
	product: { ...CompleteCategoryProduct },
}

const CompleteCategoryMutation: CategoryMutation = {
	createCategory: {
		__args: {
			args: [{ name: "category", value: "$category" }],
			selected: true
		},
		...CompleteCategory
	},
	deleteCategoryByCategoryId: {
		__args: {
			args: [{ name: "categoryId", value: "$categoryId" }],
			selected: true
		},
	},
	updateCategory: {
		__args: {
			args: [{ name: "category", value: "$category" }],
			selected: true
		},
		...CompleteCategory
	},
}

const CompleteCustomerPurchaseOrderOrderDetailProductSupplier: CustomerPurchaseOrderOrderDetailProductSupplier = {
	supplierId: true,
	supplierName: true,
	contactName: true,
	address: true,
	city: true,
	postalCode: true,
	country: true,
	phone: true,
}

const CompleteCustomerPurchaseOrderOrderDetailProductCategory: CustomerPurchaseOrderOrderDetailProductCategory = {
	categoryId: true,
	categoryName: true,
	description: true,
}

const CompleteCustomerPurchaseOrderOrderDetailProduct: CustomerPurchaseOrderOrderDetailProduct = {
	productId: true,
	productName: true,
	unit: true,
	price: true,
	supplier: { ...CompleteCustomerPurchaseOrderOrderDetailProductSupplier },
	category: { ...CompleteCustomerPurchaseOrderOrderDetailProductCategory },
}

const CompleteCustomerPurchaseOrderOrderDetail: CustomerPurchaseOrderOrderDetail = {
	orderDetailId: true,
	quantity: true,
	product: { ...CompleteCustomerPurchaseOrderOrderDetailProduct },
}

const CompleteCustomerPurchaseOrderEmployee: CustomerPurchaseOrderEmployee = {
	employeeId: true,
	lastName: true,
	firstName: true,
	birthDate: true,
	photo: true,
	notes: true,
}

const CompleteCustomerPurchaseOrderShipper: CustomerPurchaseOrderShipper = {
	shipperId: true,
	shipperName: true,
	phone: true,
}

const CompleteCustomerPurchaseOrder: CustomerPurchaseOrder = {
	orderId: true,
	orderDate: true,
	orderDetail: { ...CompleteCustomerPurchaseOrderOrderDetail },
	employee: { ...CompleteCustomerPurchaseOrderEmployee },
	shipper: { ...CompleteCustomerPurchaseOrderShipper },
}

const CompleteCustomer: Customer = {
	customerId: true,
	customerName: true,
	contactName: true,
	address: true,
	city: true,
	postalCode: true,
	country: true,
	purchaseOrder: { ...CompleteCustomerPurchaseOrder },
}

const CompleteCustomerMutation: CustomerMutation = {
	createCustomer: {
		__args: {
			args: [{ name: "customer", value: "$customer" }],
			selected: true
		},
		...CompleteCustomer
	},
	deleteCustomerByCustomerId: {
		__args: {
			args: [{ name: "customerId", value: "$customerId" }],
			selected: true
		},
	},
	updateCustomer: {
		__args: {
			args: [{ name: "customer", value: "$customer" }],
			selected: true
		},
		...CompleteCustomer
	},
}

const CompleteEmployeePurchaseOrderOrderDetailProductSupplier: EmployeePurchaseOrderOrderDetailProductSupplier = {
	supplierId: true,
	supplierName: true,
	contactName: true,
	address: true,
	city: true,
	postalCode: true,
	country: true,
	phone: true,
}

const CompleteEmployeePurchaseOrderOrderDetailProductCategory: EmployeePurchaseOrderOrderDetailProductCategory = {
	categoryId: true,
	categoryName: true,
	description: true,
}

const CompleteEmployeePurchaseOrderOrderDetailProduct: EmployeePurchaseOrderOrderDetailProduct = {
	productId: true,
	productName: true,
	unit: true,
	price: true,
	supplier: { ...CompleteEmployeePurchaseOrderOrderDetailProductSupplier },
	category: { ...CompleteEmployeePurchaseOrderOrderDetailProductCategory },
}

const CompleteEmployeePurchaseOrderOrderDetail: EmployeePurchaseOrderOrderDetail = {
	orderDetailId: true,
	quantity: true,
	product: { ...CompleteEmployeePurchaseOrderOrderDetailProduct },
}

const CompleteEmployeePurchaseOrderCustomer: EmployeePurchaseOrderCustomer = {
	customerId: true,
	customerName: true,
	contactName: true,
	address: true,
	city: true,
	postalCode: true,
	country: true,
}

const CompleteEmployeePurchaseOrderShipper: EmployeePurchaseOrderShipper = {
	shipperId: true,
	shipperName: true,
	phone: true,
}

const CompleteEmployeePurchaseOrder: EmployeePurchaseOrder = {
	orderId: true,
	orderDate: true,
	orderDetail: { ...CompleteEmployeePurchaseOrderOrderDetail },
	customer: { ...CompleteEmployeePurchaseOrderCustomer },
	shipper: { ...CompleteEmployeePurchaseOrderShipper },
}

const CompleteEmployee: Employee = {
	employeeId: true,
	lastName: true,
	firstName: true,
	birthDate: true,
	photo: true,
	notes: true,
	purchaseOrder: { ...CompleteEmployeePurchaseOrder },
}

const CompleteEmployeeMutation: EmployeeMutation = {
	createEmployee: {
		__args: {
			args: [{ name: "employee", value: "$employee" }],
			selected: true
		},
		...CompleteEmployee
	},
	deleteEmployeeByEmployeeId: {
		__args: {
			args: [{ name: "employeeId", value: "$employeeId" }],
			selected: true
		},
	},
	updateEmployee: {
		__args: {
			args: [{ name: "employee", value: "$employee" }],
			selected: true
		},
		...CompleteEmployee
	},
}

const CompleteOrderDetailProductSupplier: OrderDetailProductSupplier = {
	supplierId: true,
	supplierName: true,
	contactName: true,
	address: true,
	city: true,
	postalCode: true,
	country: true,
	phone: true,
}

const CompleteOrderDetailProductCategory: OrderDetailProductCategory = {
	categoryId: true,
	categoryName: true,
	description: true,
}

const CompleteOrderDetailProduct: OrderDetailProduct = {
	productId: true,
	productName: true,
	unit: true,
	price: true,
	supplier: { ...CompleteOrderDetailProductSupplier },
	category: { ...CompleteOrderDetailProductCategory },
}

const CompleteOrderDetailPurchaseOrderEmployee: OrderDetailPurchaseOrderEmployee = {
	employeeId: true,
	lastName: true,
	firstName: true,
	birthDate: true,
	photo: true,
	notes: true,
}

const CompleteOrderDetailPurchaseOrderCustomer: OrderDetailPurchaseOrderCustomer = {
	customerId: true,
	customerName: true,
	contactName: true,
	address: true,
	city: true,
	postalCode: true,
	country: true,
}

const CompleteOrderDetailPurchaseOrderShipper: OrderDetailPurchaseOrderShipper = {
	shipperId: true,
	shipperName: true,
	phone: true,
}

const CompleteOrderDetailPurchaseOrder: OrderDetailPurchaseOrder = {
	orderId: true,
	orderDate: true,
	employee: { ...CompleteOrderDetailPurchaseOrderEmployee },
	customer: { ...CompleteOrderDetailPurchaseOrderCustomer },
	shipper: { ...CompleteOrderDetailPurchaseOrderShipper },
}

const CompleteOrderDetail: OrderDetail = {
	orderDetailId: true,
	quantity: true,
	product: { ...CompleteOrderDetailProduct },
	purchaseOrder: { ...CompleteOrderDetailPurchaseOrder },
}

const CompleteOrderDetailMutation: OrderDetailMutation = {
	createOrderDetail: {
		__args: {
			args: [{ name: "orderDetail", value: "$orderDetail" }],
			selected: true
		},
		...CompleteOrderDetail
	},
	deleteOrderDetailByOrderDetailId: {
		__args: {
			args: [{ name: "orderDetailId", value: "$orderDetailId" }],
			selected: true
		},
	},
	deleteOrderDetailByProduct: {
		__args: {
			args: [{ name: "product", value: "$product" }],
			selected: true
		},
	},
	deleteOrderDetailByPurchaseOrder: {
		__args: {
			args: [{ name: "purchaseOrder", value: "$purchaseOrder" }],
			selected: true
		},
	},
	updateOrderDetail: {
		__args: {
			args: [{ name: "orderDetail", value: "$orderDetail" }],
			selected: true
		},
		...CompleteOrderDetail
	},
}

const CompleteProductOrderDetailPurchaseOrderEmployee: ProductOrderDetailPurchaseOrderEmployee = {
	employeeId: true,
	lastName: true,
	firstName: true,
	birthDate: true,
	photo: true,
	notes: true,
}

const CompleteProductOrderDetailPurchaseOrderCustomer: ProductOrderDetailPurchaseOrderCustomer = {
	customerId: true,
	customerName: true,
	contactName: true,
	address: true,
	city: true,
	postalCode: true,
	country: true,
}

const CompleteProductOrderDetailPurchaseOrderShipper: ProductOrderDetailPurchaseOrderShipper = {
	shipperId: true,
	shipperName: true,
	phone: true,
}

const CompleteProductOrderDetailPurchaseOrder: ProductOrderDetailPurchaseOrder = {
	orderId: true,
	orderDate: true,
	employee: { ...CompleteProductOrderDetailPurchaseOrderEmployee },
	customer: { ...CompleteProductOrderDetailPurchaseOrderCustomer },
	shipper: { ...CompleteProductOrderDetailPurchaseOrderShipper },
}

const CompleteProductOrderDetail: ProductOrderDetail = {
	orderDetailId: true,
	quantity: true,
	purchaseOrder: { ...CompleteProductOrderDetailPurchaseOrder },
}

const CompleteProductSupplier: ProductSupplier = {
	supplierId: true,
	supplierName: true,
	contactName: true,
	address: true,
	city: true,
	postalCode: true,
	country: true,
	phone: true,
}

const CompleteProductCategory: ProductCategory = {
	categoryId: true,
	categoryName: true,
	description: true,
}

const CompleteProduct: Product = {
	productId: true,
	productName: true,
	unit: true,
	price: true,
	orderDetail: { ...CompleteProductOrderDetail },
	supplier: { ...CompleteProductSupplier },
	category: { ...CompleteProductCategory },
}

const CompleteProductMutation: ProductMutation = {
	createProduct: {
		__args: {
			args: [{ name: "product", value: "$product" }],
			selected: true
		},
		...CompleteProduct
	},
	deleteProductByCategory: {
		__args: {
			args: [{ name: "category", value: "$category" }],
			selected: true
		},
	},
	deleteProductByProductId: {
		__args: {
			args: [{ name: "productId", value: "$productId" }],
			selected: true
		},
	},
	deleteProductBySupplier: {
		__args: {
			args: [{ name: "supplier", value: "$supplier" }],
			selected: true
		},
	},
	updateProduct: {
		__args: {
			args: [{ name: "product", value: "$product" }],
			selected: true
		},
		...CompleteProduct
	},
}

const CompletePurchaseOrderOrderDetailProductSupplier: PurchaseOrderOrderDetailProductSupplier = {
	supplierId: true,
	supplierName: true,
	contactName: true,
	address: true,
	city: true,
	postalCode: true,
	country: true,
	phone: true,
}

const CompletePurchaseOrderOrderDetailProductCategory: PurchaseOrderOrderDetailProductCategory = {
	categoryId: true,
	categoryName: true,
	description: true,
}

const CompletePurchaseOrderOrderDetailProduct: PurchaseOrderOrderDetailProduct = {
	productId: true,
	productName: true,
	unit: true,
	price: true,
	supplier: { ...CompletePurchaseOrderOrderDetailProductSupplier },
	category: { ...CompletePurchaseOrderOrderDetailProductCategory },
}

const CompletePurchaseOrderOrderDetail: PurchaseOrderOrderDetail = {
	orderDetailId: true,
	quantity: true,
	product: { ...CompletePurchaseOrderOrderDetailProduct },
}

const CompletePurchaseOrderEmployee: PurchaseOrderEmployee = {
	employeeId: true,
	lastName: true,
	firstName: true,
	birthDate: true,
	photo: true,
	notes: true,
}

const CompletePurchaseOrderCustomer: PurchaseOrderCustomer = {
	customerId: true,
	customerName: true,
	contactName: true,
	address: true,
	city: true,
	postalCode: true,
	country: true,
}

const CompletePurchaseOrderShipper: PurchaseOrderShipper = {
	shipperId: true,
	shipperName: true,
	phone: true,
}

const CompletePurchaseOrder: PurchaseOrder = {
	orderId: true,
	orderDate: true,
	orderDetail: { ...CompletePurchaseOrderOrderDetail },
	employee: { ...CompletePurchaseOrderEmployee },
	customer: { ...CompletePurchaseOrderCustomer },
	shipper: { ...CompletePurchaseOrderShipper },
}

const CompletePurchaseOrderMutation: PurchaseOrderMutation = {
	createPurchaseOrder: {
		__args: {
			args: [{ name: "purchaseOrder", value: "$purchaseOrder" }],
			selected: true
		},
		...CompletePurchaseOrder
	},
	deletePurchaseOrderByCustomer: {
		__args: {
			args: [{ name: "customer", value: "$customer" }],
			selected: true
		},
	},
	deletePurchaseOrderByEmployee: {
		__args: {
			args: [{ name: "employee", value: "$employee" }],
			selected: true
		},
	},
	deletePurchaseOrderByOrderId: {
		__args: {
			args: [{ name: "orderId", value: "$orderId" }],
			selected: true
		},
	},
	deletePurchaseOrderByShipper: {
		__args: {
			args: [{ name: "shipper", value: "$shipper" }],
			selected: true
		},
	},
	updatePurchaseOrder: {
		__args: {
			args: [{ name: "purchaseOrder", value: "$purchaseOrder" }],
			selected: true
		},
		...CompletePurchaseOrder
	},
}

const CompleteShipperPurchaseOrderOrderDetailProductSupplier: ShipperPurchaseOrderOrderDetailProductSupplier = {
	supplierId: true,
	supplierName: true,
	contactName: true,
	address: true,
	city: true,
	postalCode: true,
	country: true,
	phone: true,
}

const CompleteShipperPurchaseOrderOrderDetailProductCategory: ShipperPurchaseOrderOrderDetailProductCategory = {
	categoryId: true,
	categoryName: true,
	description: true,
}

const CompleteShipperPurchaseOrderOrderDetailProduct: ShipperPurchaseOrderOrderDetailProduct = {
	productId: true,
	productName: true,
	unit: true,
	price: true,
	supplier: { ...CompleteShipperPurchaseOrderOrderDetailProductSupplier },
	category: { ...CompleteShipperPurchaseOrderOrderDetailProductCategory },
}

const CompleteShipperPurchaseOrderOrderDetail: ShipperPurchaseOrderOrderDetail = {
	orderDetailId: true,
	quantity: true,
	product: { ...CompleteShipperPurchaseOrderOrderDetailProduct },
}

const CompleteShipperPurchaseOrderEmployee: ShipperPurchaseOrderEmployee = {
	employeeId: true,
	lastName: true,
	firstName: true,
	birthDate: true,
	photo: true,
	notes: true,
}

const CompleteShipperPurchaseOrderCustomer: ShipperPurchaseOrderCustomer = {
	customerId: true,
	customerName: true,
	contactName: true,
	address: true,
	city: true,
	postalCode: true,
	country: true,
}

const CompleteShipperPurchaseOrder: ShipperPurchaseOrder = {
	orderId: true,
	orderDate: true,
	orderDetail: { ...CompleteShipperPurchaseOrderOrderDetail },
	employee: { ...CompleteShipperPurchaseOrderEmployee },
	customer: { ...CompleteShipperPurchaseOrderCustomer },
}

const CompleteShipper: Shipper = {
	shipperId: true,
	shipperName: true,
	phone: true,
	purchaseOrder: { ...CompleteShipperPurchaseOrder },
}

const CompleteShipperMutation: ShipperMutation = {
	createShipper: {
		__args: {
			args: [{ name: "shipper", value: "$shipper" }],
			selected: true
		},
		...CompleteShipper
	},
	deleteShipperByShipperId: {
		__args: {
			args: [{ name: "shipperId", value: "$shipperId" }],
			selected: true
		},
	},
	updateShipper: {
		__args: {
			args: [{ name: "shipper", value: "$shipper" }],
			selected: true
		},
		...CompleteShipper
	},
}

const CompleteSupplierProductOrderDetailPurchaseOrderEmployee: SupplierProductOrderDetailPurchaseOrderEmployee = {
	employeeId: true,
	lastName: true,
	firstName: true,
	birthDate: true,
	photo: true,
	notes: true,
}

const CompleteSupplierProductOrderDetailPurchaseOrderCustomer: SupplierProductOrderDetailPurchaseOrderCustomer = {
	customerId: true,
	customerName: true,
	contactName: true,
	address: true,
	city: true,
	postalCode: true,
	country: true,
}

const CompleteSupplierProductOrderDetailPurchaseOrderShipper: SupplierProductOrderDetailPurchaseOrderShipper = {
	shipperId: true,
	shipperName: true,
	phone: true,
}

const CompleteSupplierProductOrderDetailPurchaseOrder: SupplierProductOrderDetailPurchaseOrder = {
	orderId: true,
	orderDate: true,
	employee: { ...CompleteSupplierProductOrderDetailPurchaseOrderEmployee },
	customer: { ...CompleteSupplierProductOrderDetailPurchaseOrderCustomer },
	shipper: { ...CompleteSupplierProductOrderDetailPurchaseOrderShipper },
}

const CompleteSupplierProductOrderDetail: SupplierProductOrderDetail = {
	orderDetailId: true,
	quantity: true,
	purchaseOrder: { ...CompleteSupplierProductOrderDetailPurchaseOrder },
}

const CompleteSupplierProductCategory: SupplierProductCategory = {
	categoryId: true,
	categoryName: true,
	description: true,
}

const CompleteSupplierProduct: SupplierProduct = {
	productId: true,
	productName: true,
	unit: true,
	price: true,
	orderDetail: { ...CompleteSupplierProductOrderDetail },
	category: { ...CompleteSupplierProductCategory },
}

const CompleteSupplier: Supplier = {
	supplierId: true,
	supplierName: true,
	contactName: true,
	address: true,
	city: true,
	postalCode: true,
	country: true,
	phone: true,
	product: { ...CompleteSupplierProduct },
}

const CompleteSupplierMutation: SupplierMutation = {
	createSupplier: {
		__args: {
			args: [{ name: "supplier", value: "$supplier" }],
			selected: true
		},
		...CompleteSupplier
	},
	deleteSupplierBySupplierId: {
		__args: {
			args: [{ name: "supplierId", value: "$supplierId" }],
			selected: true
		},
	},
	updateSupplier: {
		__args: {
			args: [{ name: "supplier", value: "$supplier" }],
			selected: true
		},
		...CompleteSupplier
	},
}

const CompleteCategoryQuery: CategoryQuery = {
	readCategoryByCategoryId: {
		__args: {
			args: [{ name: "categoryId", value: "$categoryId" }],
			selected: true
		},
		...CompleteCategory
	},
	readCategoryByCategoryIdPageAfter: {
		__args: {
			args: [{ name: "categoryId", value: "$categoryId" }, { name: "limit", value: "$limit" }],
			selected: true
		},
		...CompleteCategory
	},
	readCategoryByCategoryIdPageFrom: {
		__args: {
			args: [{ name: "categoryId", value: "$categoryId" }, { name: "limit", value: "$limit" }],
			selected: true
		},
		...CompleteCategory
	},
	readCategoryByPage: {
		__args: {
			args: [{ name: "start", value: "$start" }, { name: "limit", value: "$limit" }, { name: "order", value: "$order" }],
			selected: true
		},
		...CompleteCategory
	},
	readCategoryCount: true,
}

const CompleteCustomerQuery: CustomerQuery = {
	readCustomerByCustomerId: {
		__args: {
			args: [{ name: "customerId", value: "$customerId" }],
			selected: true
		},
		...CompleteCustomer
	},
	readCustomerByCustomerIdPageAfter: {
		__args: {
			args: [{ name: "customerId", value: "$customerId" }, { name: "limit", value: "$limit" }],
			selected: true
		},
		...CompleteCustomer
	},
	readCustomerByCustomerIdPageFrom: {
		__args: {
			args: [{ name: "customerId", value: "$customerId" }, { name: "limit", value: "$limit" }],
			selected: true
		},
		...CompleteCustomer
	},
	readCustomerByPage: {
		__args: {
			args: [{ name: "start", value: "$start" }, { name: "limit", value: "$limit" }, { name: "order", value: "$order" }],
			selected: true
		},
		...CompleteCustomer
	},
	readCustomerCount: true,
}

const CompleteEmployeeQuery: EmployeeQuery = {
	readEmployeeByEmployeeId: {
		__args: {
			args: [{ name: "employeeId", value: "$employeeId" }],
			selected: true
		},
		...CompleteEmployee
	},
	readEmployeeByEmployeeIdPageAfter: {
		__args: {
			args: [{ name: "employeeId", value: "$employeeId" }, { name: "limit", value: "$limit" }],
			selected: true
		},
		...CompleteEmployee
	},
	readEmployeeByEmployeeIdPageFrom: {
		__args: {
			args: [{ name: "employeeId", value: "$employeeId" }, { name: "limit", value: "$limit" }],
			selected: true
		},
		...CompleteEmployee
	},
	readEmployeeByPage: {
		__args: {
			args: [{ name: "start", value: "$start" }, { name: "limit", value: "$limit" }, { name: "order", value: "$order" }],
			selected: true
		},
		...CompleteEmployee
	},
	readEmployeeCount: true,
}

const CompleteOrderDetailQuery: OrderDetailQuery = {
	readOrderDetailByOrderDetailId: {
		__args: {
			args: [{ name: "orderDetailId", value: "$orderDetailId" }],
			selected: true
		},
		...CompleteOrderDetail
	},
	readOrderDetailByOrderDetailIdPageAfter: {
		__args: {
			args: [{ name: "orderDetailId", value: "$orderDetailId" }, { name: "limit", value: "$limit" }],
			selected: true
		},
		...CompleteOrderDetail
	},
	readOrderDetailByOrderDetailIdPageFrom: {
		__args: {
			args: [{ name: "orderDetailId", value: "$orderDetailId" }, { name: "limit", value: "$limit" }],
			selected: true
		},
		...CompleteOrderDetail
	},
	readOrderDetailByPage: {
		__args: {
			args: [{ name: "start", value: "$start" }, { name: "limit", value: "$limit" }, { name: "order", value: "$order" }],
			selected: true
		},
		...CompleteOrderDetail
	},
	readOrderDetailByProductPageAfter: {
		__args: {
			args: [{ name: "product", value: "$product" }, { name: "limit", value: "$limit" }],
			selected: true
		},
		...CompleteOrderDetail
	},
	readOrderDetailByProductPageFrom: {
		__args: {
			args: [{ name: "product", value: "$product" }, { name: "limit", value: "$limit" }],
			selected: true
		},
		...CompleteOrderDetail
	},
	readOrderDetailByPurchaseOrderPageAfter: {
		__args: {
			args: [{ name: "purchaseOrder", value: "$purchaseOrder" }, { name: "limit", value: "$limit" }],
			selected: true
		},
		...CompleteOrderDetail
	},
	readOrderDetailByPurchaseOrderPageFrom: {
		__args: {
			args: [{ name: "purchaseOrder", value: "$purchaseOrder" }, { name: "limit", value: "$limit" }],
			selected: true
		},
		...CompleteOrderDetail
	},
	readOrderDetailCount: true,
}

const CompleteProductQuery: ProductQuery = {
	readProductByCategoryPageAfter: {
		__args: {
			args: [{ name: "category", value: "$category" }, { name: "limit", value: "$limit" }],
			selected: true
		},
		...CompleteProduct
	},
	readProductByCategoryPageFrom: {
		__args: {
			args: [{ name: "category", value: "$category" }, { name: "limit", value: "$limit" }],
			selected: true
		},
		...CompleteProduct
	},
	readProductByPage: {
		__args: {
			args: [{ name: "start", value: "$start" }, { name: "limit", value: "$limit" }, { name: "order", value: "$order" }],
			selected: true
		},
		...CompleteProduct
	},
	readProductByProductId: {
		__args: {
			args: [{ name: "productId", value: "$productId" }],
			selected: true
		},
		...CompleteProduct
	},
	readProductByProductIdPageAfter: {
		__args: {
			args: [{ name: "productId", value: "$productId" }, { name: "limit", value: "$limit" }],
			selected: true
		},
		...CompleteProduct
	},
	readProductByProductIdPageFrom: {
		__args: {
			args: [{ name: "productId", value: "$productId" }, { name: "limit", value: "$limit" }],
			selected: true
		},
		...CompleteProduct
	},
	readProductBySupplierPageAfter: {
		__args: {
			args: [{ name: "supplier", value: "$supplier" }, { name: "limit", value: "$limit" }],
			selected: true
		},
		...CompleteProduct
	},
	readProductBySupplierPageFrom: {
		__args: {
			args: [{ name: "supplier", value: "$supplier" }, { name: "limit", value: "$limit" }],
			selected: true
		},
		...CompleteProduct
	},
	readProductCount: true,
}

const CompletePurchaseOrderQuery: PurchaseOrderQuery = {
	readPurchaseOrderByCustomerPageAfter: {
		__args: {
			args: [{ name: "customer", value: "$customer" }, { name: "limit", value: "$limit" }],
			selected: true
		},
		...CompletePurchaseOrder
	},
	readPurchaseOrderByCustomerPageFrom: {
		__args: {
			args: [{ name: "customer", value: "$customer" }, { name: "limit", value: "$limit" }],
			selected: true
		},
		...CompletePurchaseOrder
	},
	readPurchaseOrderByEmployeePageAfter: {
		__args: {
			args: [{ name: "employee", value: "$employee" }, { name: "limit", value: "$limit" }],
			selected: true
		},
		...CompletePurchaseOrder
	},
	readPurchaseOrderByEmployeePageFrom: {
		__args: {
			args: [{ name: "employee", value: "$employee" }, { name: "limit", value: "$limit" }],
			selected: true
		},
		...CompletePurchaseOrder
	},
	readPurchaseOrderByOrderId: {
		__args: {
			args: [{ name: "orderId", value: "$orderId" }],
			selected: true
		},
		...CompletePurchaseOrder
	},
	readPurchaseOrderByOrderIdPageAfter: {
		__args: {
			args: [{ name: "orderId", value: "$orderId" }, { name: "limit", value: "$limit" }],
			selected: true
		},
		...CompletePurchaseOrder
	},
	readPurchaseOrderByOrderIdPageFrom: {
		__args: {
			args: [{ name: "orderId", value: "$orderId" }, { name: "limit", value: "$limit" }],
			selected: true
		},
		...CompletePurchaseOrder
	},
	readPurchaseOrderByPage: {
		__args: {
			args: [{ name: "start", value: "$start" }, { name: "limit", value: "$limit" }, { name: "order", value: "$order" }],
			selected: true
		},
		...CompletePurchaseOrder
	},
	readPurchaseOrderByShipperPageAfter: {
		__args: {
			args: [{ name: "shipper", value: "$shipper" }, { name: "limit", value: "$limit" }],
			selected: true
		},
		...CompletePurchaseOrder
	},
	readPurchaseOrderByShipperPageFrom: {
		__args: {
			args: [{ name: "shipper", value: "$shipper" }, { name: "limit", value: "$limit" }],
			selected: true
		},
		...CompletePurchaseOrder
	},
	readPurchaseOrderCount: true,
}

const CompleteShipperQuery: ShipperQuery = {
	readShipperByPage: {
		__args: {
			args: [{ name: "start", value: "$start" }, { name: "limit", value: "$limit" }, { name: "order", value: "$order" }],
			selected: true
		},
		...CompleteShipper
	},
	readShipperByShipperId: {
		__args: {
			args: [{ name: "shipperId", value: "$shipperId" }],
			selected: true
		},
		...CompleteShipper
	},
	readShipperByShipperIdPageAfter: {
		__args: {
			args: [{ name: "shipperId", value: "$shipperId" }, { name: "limit", value: "$limit" }],
			selected: true
		},
		...CompleteShipper
	},
	readShipperByShipperIdPageFrom: {
		__args: {
			args: [{ name: "shipperId", value: "$shipperId" }, { name: "limit", value: "$limit" }],
			selected: true
		},
		...CompleteShipper
	},
	readShipperCount: true,
}

const CompleteSupplierQuery: SupplierQuery = {
	readSupplierByPage: {
		__args: {
			args: [{ name: "start", value: "$start" }, { name: "limit", value: "$limit" }, { name: "order", value: "$order" }],
			selected: true
		},
		...CompleteSupplier
	},
	readSupplierBySupplierId: {
		__args: {
			args: [{ name: "supplierId", value: "$supplierId" }],
			selected: true
		},
		...CompleteSupplier
	},
	readSupplierBySupplierIdPageAfter: {
		__args: {
			args: [{ name: "supplierId", value: "$supplierId" }, { name: "limit", value: "$limit" }],
			selected: true
		},
		...CompleteSupplier
	},
	readSupplierBySupplierIdPageFrom: {
		__args: {
			args: [{ name: "supplierId", value: "$supplierId" }, { name: "limit", value: "$limit" }],
			selected: true
		},
		...CompleteSupplier
	},
	readSupplierCount: true,
}

const CompleteSubscriptionEntityDelete: SubscriptionEntityDelete = {
	entity: true,
	rowsDeleted: true,
}

const CompleteEntitySubscription: EntitySubscription = {
	createdCategory: { ...CompleteCategory },
	createdCustomer: { ...CompleteCustomer },
	createdEmployee: { ...CompleteEmployee },
	createdOrderDetail: { ...CompleteOrderDetail },
	createdProduct: { ...CompleteProduct },
	createdPurchaseOrder: { ...CompletePurchaseOrder },
	createdShipper: { ...CompleteShipper },
	createdSupplier: { ...CompleteSupplier },
	deletedCategory: { ...CompleteSubscriptionEntityDelete },
	deletedCustomer: { ...CompleteSubscriptionEntityDelete },
	deletedEmployee: { ...CompleteSubscriptionEntityDelete },
	deletedOrderDetail: { ...CompleteSubscriptionEntityDelete },
	deletedProduct: { ...CompleteSubscriptionEntityDelete },
	deletedPurchaseOrder: { ...CompleteSubscriptionEntityDelete },
	deletedShipper: { ...CompleteSubscriptionEntityDelete },
	deletedSupplier: { ...CompleteSubscriptionEntityDelete },
	updatedCategory: { ...CompleteCategory },
	updatedCustomer: { ...CompleteCustomer },
	updatedEmployee: { ...CompleteEmployee },
	updatedOrderDetail: { ...CompleteOrderDetail },
	updatedProduct: { ...CompleteProduct },
	updatedPurchaseOrder: { ...CompletePurchaseOrder },
	updatedShipper: { ...CompleteShipper },
	updatedSupplier: { ...CompleteSupplier },
}

const EmptyCategoryProductOrderDetailPurchaseOrderEmployee: CategoryProductOrderDetailPurchaseOrderEmployee = {
	employeeId: false,
	lastName: false,
	firstName: false,
	birthDate: false,
	photo: false,
	notes: false,
}

const EmptyCategoryProductOrderDetailPurchaseOrderCustomer: CategoryProductOrderDetailPurchaseOrderCustomer = {
	customerId: false,
	customerName: false,
	contactName: false,
	address: false,
	city: false,
	postalCode: false,
	country: false,
}

const EmptyCategoryProductOrderDetailPurchaseOrderShipper: CategoryProductOrderDetailPurchaseOrderShipper = {
	shipperId: false,
	shipperName: false,
	phone: false,
}

const EmptyCategoryProductOrderDetailPurchaseOrder: CategoryProductOrderDetailPurchaseOrder = {
	orderId: false,
	orderDate: false,
	employee: { ...EmptyCategoryProductOrderDetailPurchaseOrderEmployee },
	customer: { ...EmptyCategoryProductOrderDetailPurchaseOrderCustomer },
	shipper: { ...EmptyCategoryProductOrderDetailPurchaseOrderShipper },
}

const EmptyCategoryProductOrderDetail: CategoryProductOrderDetail = {
	orderDetailId: false,
	quantity: false,
	purchaseOrder: { ...EmptyCategoryProductOrderDetailPurchaseOrder },
}

const EmptyCategoryProductSupplier: CategoryProductSupplier = {
	supplierId: false,
	supplierName: false,
	contactName: false,
	address: false,
	city: false,
	postalCode: false,
	country: false,
	phone: false,
}

const EmptyCategoryProduct: CategoryProduct = {
	productId: false,
	productName: false,
	unit: false,
	price: false,
	orderDetail: { ...EmptyCategoryProductOrderDetail },
	supplier: { ...EmptyCategoryProductSupplier },
}

const EmptyCategory: Category = {
	categoryId: false,
	categoryName: false,
	description: false,
	product: { ...EmptyCategoryProduct },
}

const EmptyCategoryMutation: CategoryMutation = {
	createCategory: {
		__args: {
			args: [{ name: "category", value: "$category" }],
			selected: false
		},
		...EmptyCategory
	},
	deleteCategoryByCategoryId: {
		__args: {
			args: [{ name: "categoryId", value: "$categoryId" }],
			selected: false
		},
	},
	updateCategory: {
		__args: {
			args: [{ name: "category", value: "$category" }],
			selected: false
		},
		...EmptyCategory
	},
}

const EmptyCustomerPurchaseOrderOrderDetailProductSupplier: CustomerPurchaseOrderOrderDetailProductSupplier = {
	supplierId: false,
	supplierName: false,
	contactName: false,
	address: false,
	city: false,
	postalCode: false,
	country: false,
	phone: false,
}

const EmptyCustomerPurchaseOrderOrderDetailProductCategory: CustomerPurchaseOrderOrderDetailProductCategory = {
	categoryId: false,
	categoryName: false,
	description: false,
}

const EmptyCustomerPurchaseOrderOrderDetailProduct: CustomerPurchaseOrderOrderDetailProduct = {
	productId: false,
	productName: false,
	unit: false,
	price: false,
	supplier: { ...EmptyCustomerPurchaseOrderOrderDetailProductSupplier },
	category: { ...EmptyCustomerPurchaseOrderOrderDetailProductCategory },
}

const EmptyCustomerPurchaseOrderOrderDetail: CustomerPurchaseOrderOrderDetail = {
	orderDetailId: false,
	quantity: false,
	product: { ...EmptyCustomerPurchaseOrderOrderDetailProduct },
}

const EmptyCustomerPurchaseOrderEmployee: CustomerPurchaseOrderEmployee = {
	employeeId: false,
	lastName: false,
	firstName: false,
	birthDate: false,
	photo: false,
	notes: false,
}

const EmptyCustomerPurchaseOrderShipper: CustomerPurchaseOrderShipper = {
	shipperId: false,
	shipperName: false,
	phone: false,
}

const EmptyCustomerPurchaseOrder: CustomerPurchaseOrder = {
	orderId: false,
	orderDate: false,
	orderDetail: { ...EmptyCustomerPurchaseOrderOrderDetail },
	employee: { ...EmptyCustomerPurchaseOrderEmployee },
	shipper: { ...EmptyCustomerPurchaseOrderShipper },
}

const EmptyCustomer: Customer = {
	customerId: false,
	customerName: false,
	contactName: false,
	address: false,
	city: false,
	postalCode: false,
	country: false,
	purchaseOrder: { ...EmptyCustomerPurchaseOrder },
}

const EmptyCustomerMutation: CustomerMutation = {
	createCustomer: {
		__args: {
			args: [{ name: "customer", value: "$customer" }],
			selected: false
		},
		...EmptyCustomer
	},
	deleteCustomerByCustomerId: {
		__args: {
			args: [{ name: "customerId", value: "$customerId" }],
			selected: false
		},
	},
	updateCustomer: {
		__args: {
			args: [{ name: "customer", value: "$customer" }],
			selected: false
		},
		...EmptyCustomer
	},
}

const EmptyEmployeePurchaseOrderOrderDetailProductSupplier: EmployeePurchaseOrderOrderDetailProductSupplier = {
	supplierId: false,
	supplierName: false,
	contactName: false,
	address: false,
	city: false,
	postalCode: false,
	country: false,
	phone: false,
}

const EmptyEmployeePurchaseOrderOrderDetailProductCategory: EmployeePurchaseOrderOrderDetailProductCategory = {
	categoryId: false,
	categoryName: false,
	description: false,
}

const EmptyEmployeePurchaseOrderOrderDetailProduct: EmployeePurchaseOrderOrderDetailProduct = {
	productId: false,
	productName: false,
	unit: false,
	price: false,
	supplier: { ...EmptyEmployeePurchaseOrderOrderDetailProductSupplier },
	category: { ...EmptyEmployeePurchaseOrderOrderDetailProductCategory },
}

const EmptyEmployeePurchaseOrderOrderDetail: EmployeePurchaseOrderOrderDetail = {
	orderDetailId: false,
	quantity: false,
	product: { ...EmptyEmployeePurchaseOrderOrderDetailProduct },
}

const EmptyEmployeePurchaseOrderCustomer: EmployeePurchaseOrderCustomer = {
	customerId: false,
	customerName: false,
	contactName: false,
	address: false,
	city: false,
	postalCode: false,
	country: false,
}

const EmptyEmployeePurchaseOrderShipper: EmployeePurchaseOrderShipper = {
	shipperId: false,
	shipperName: false,
	phone: false,
}

const EmptyEmployeePurchaseOrder: EmployeePurchaseOrder = {
	orderId: false,
	orderDate: false,
	orderDetail: { ...EmptyEmployeePurchaseOrderOrderDetail },
	customer: { ...EmptyEmployeePurchaseOrderCustomer },
	shipper: { ...EmptyEmployeePurchaseOrderShipper },
}

const EmptyEmployee: Employee = {
	employeeId: false,
	lastName: false,
	firstName: false,
	birthDate: false,
	photo: false,
	notes: false,
	purchaseOrder: { ...EmptyEmployeePurchaseOrder },
}

const EmptyEmployeeMutation: EmployeeMutation = {
	createEmployee: {
		__args: {
			args: [{ name: "employee", value: "$employee" }],
			selected: false
		},
		...EmptyEmployee
	},
	deleteEmployeeByEmployeeId: {
		__args: {
			args: [{ name: "employeeId", value: "$employeeId" }],
			selected: false
		},
	},
	updateEmployee: {
		__args: {
			args: [{ name: "employee", value: "$employee" }],
			selected: false
		},
		...EmptyEmployee
	},
}

const EmptyOrderDetailProductSupplier: OrderDetailProductSupplier = {
	supplierId: false,
	supplierName: false,
	contactName: false,
	address: false,
	city: false,
	postalCode: false,
	country: false,
	phone: false,
}

const EmptyOrderDetailProductCategory: OrderDetailProductCategory = {
	categoryId: false,
	categoryName: false,
	description: false,
}

const EmptyOrderDetailProduct: OrderDetailProduct = {
	productId: false,
	productName: false,
	unit: false,
	price: false,
	supplier: { ...EmptyOrderDetailProductSupplier },
	category: { ...EmptyOrderDetailProductCategory },
}

const EmptyOrderDetailPurchaseOrderEmployee: OrderDetailPurchaseOrderEmployee = {
	employeeId: false,
	lastName: false,
	firstName: false,
	birthDate: false,
	photo: false,
	notes: false,
}

const EmptyOrderDetailPurchaseOrderCustomer: OrderDetailPurchaseOrderCustomer = {
	customerId: false,
	customerName: false,
	contactName: false,
	address: false,
	city: false,
	postalCode: false,
	country: false,
}

const EmptyOrderDetailPurchaseOrderShipper: OrderDetailPurchaseOrderShipper = {
	shipperId: false,
	shipperName: false,
	phone: false,
}

const EmptyOrderDetailPurchaseOrder: OrderDetailPurchaseOrder = {
	orderId: false,
	orderDate: false,
	employee: { ...EmptyOrderDetailPurchaseOrderEmployee },
	customer: { ...EmptyOrderDetailPurchaseOrderCustomer },
	shipper: { ...EmptyOrderDetailPurchaseOrderShipper },
}

const EmptyOrderDetail: OrderDetail = {
	orderDetailId: false,
	quantity: false,
	product: { ...EmptyOrderDetailProduct },
	purchaseOrder: { ...EmptyOrderDetailPurchaseOrder },
}

const EmptyOrderDetailMutation: OrderDetailMutation = {
	createOrderDetail: {
		__args: {
			args: [{ name: "orderDetail", value: "$orderDetail" }],
			selected: false
		},
		...EmptyOrderDetail
	},
	deleteOrderDetailByOrderDetailId: {
		__args: {
			args: [{ name: "orderDetailId", value: "$orderDetailId" }],
			selected: false
		},
	},
	deleteOrderDetailByProduct: {
		__args: {
			args: [{ name: "product", value: "$product" }],
			selected: false
		},
	},
	deleteOrderDetailByPurchaseOrder: {
		__args: {
			args: [{ name: "purchaseOrder", value: "$purchaseOrder" }],
			selected: false
		},
	},
	updateOrderDetail: {
		__args: {
			args: [{ name: "orderDetail", value: "$orderDetail" }],
			selected: false
		},
		...EmptyOrderDetail
	},
}

const EmptyProductOrderDetailPurchaseOrderEmployee: ProductOrderDetailPurchaseOrderEmployee = {
	employeeId: false,
	lastName: false,
	firstName: false,
	birthDate: false,
	photo: false,
	notes: false,
}

const EmptyProductOrderDetailPurchaseOrderCustomer: ProductOrderDetailPurchaseOrderCustomer = {
	customerId: false,
	customerName: false,
	contactName: false,
	address: false,
	city: false,
	postalCode: false,
	country: false,
}

const EmptyProductOrderDetailPurchaseOrderShipper: ProductOrderDetailPurchaseOrderShipper = {
	shipperId: false,
	shipperName: false,
	phone: false,
}

const EmptyProductOrderDetailPurchaseOrder: ProductOrderDetailPurchaseOrder = {
	orderId: false,
	orderDate: false,
	employee: { ...EmptyProductOrderDetailPurchaseOrderEmployee },
	customer: { ...EmptyProductOrderDetailPurchaseOrderCustomer },
	shipper: { ...EmptyProductOrderDetailPurchaseOrderShipper },
}

const EmptyProductOrderDetail: ProductOrderDetail = {
	orderDetailId: false,
	quantity: false,
	purchaseOrder: { ...EmptyProductOrderDetailPurchaseOrder },
}

const EmptyProductSupplier: ProductSupplier = {
	supplierId: false,
	supplierName: false,
	contactName: false,
	address: false,
	city: false,
	postalCode: false,
	country: false,
	phone: false,
}

const EmptyProductCategory: ProductCategory = {
	categoryId: false,
	categoryName: false,
	description: false,
}

const EmptyProduct: Product = {
	productId: false,
	productName: false,
	unit: false,
	price: false,
	orderDetail: { ...EmptyProductOrderDetail },
	supplier: { ...EmptyProductSupplier },
	category: { ...EmptyProductCategory },
}

const EmptyProductMutation: ProductMutation = {
	createProduct: {
		__args: {
			args: [{ name: "product", value: "$product" }],
			selected: false
		},
		...EmptyProduct
	},
	deleteProductByCategory: {
		__args: {
			args: [{ name: "category", value: "$category" }],
			selected: false
		},
	},
	deleteProductByProductId: {
		__args: {
			args: [{ name: "productId", value: "$productId" }],
			selected: false
		},
	},
	deleteProductBySupplier: {
		__args: {
			args: [{ name: "supplier", value: "$supplier" }],
			selected: false
		},
	},
	updateProduct: {
		__args: {
			args: [{ name: "product", value: "$product" }],
			selected: false
		},
		...EmptyProduct
	},
}

const EmptyPurchaseOrderOrderDetailProductSupplier: PurchaseOrderOrderDetailProductSupplier = {
	supplierId: false,
	supplierName: false,
	contactName: false,
	address: false,
	city: false,
	postalCode: false,
	country: false,
	phone: false,
}

const EmptyPurchaseOrderOrderDetailProductCategory: PurchaseOrderOrderDetailProductCategory = {
	categoryId: false,
	categoryName: false,
	description: false,
}

const EmptyPurchaseOrderOrderDetailProduct: PurchaseOrderOrderDetailProduct = {
	productId: false,
	productName: false,
	unit: false,
	price: false,
	supplier: { ...EmptyPurchaseOrderOrderDetailProductSupplier },
	category: { ...EmptyPurchaseOrderOrderDetailProductCategory },
}

const EmptyPurchaseOrderOrderDetail: PurchaseOrderOrderDetail = {
	orderDetailId: false,
	quantity: false,
	product: { ...EmptyPurchaseOrderOrderDetailProduct },
}

const EmptyPurchaseOrderEmployee: PurchaseOrderEmployee = {
	employeeId: false,
	lastName: false,
	firstName: false,
	birthDate: false,
	photo: false,
	notes: false,
}

const EmptyPurchaseOrderCustomer: PurchaseOrderCustomer = {
	customerId: false,
	customerName: false,
	contactName: false,
	address: false,
	city: false,
	postalCode: false,
	country: false,
}

const EmptyPurchaseOrderShipper: PurchaseOrderShipper = {
	shipperId: false,
	shipperName: false,
	phone: false,
}

const EmptyPurchaseOrder: PurchaseOrder = {
	orderId: false,
	orderDate: false,
	orderDetail: { ...EmptyPurchaseOrderOrderDetail },
	employee: { ...EmptyPurchaseOrderEmployee },
	customer: { ...EmptyPurchaseOrderCustomer },
	shipper: { ...EmptyPurchaseOrderShipper },
}

const EmptyPurchaseOrderMutation: PurchaseOrderMutation = {
	createPurchaseOrder: {
		__args: {
			args: [{ name: "purchaseOrder", value: "$purchaseOrder" }],
			selected: false
		},
		...EmptyPurchaseOrder
	},
	deletePurchaseOrderByCustomer: {
		__args: {
			args: [{ name: "customer", value: "$customer" }],
			selected: false
		},
	},
	deletePurchaseOrderByEmployee: {
		__args: {
			args: [{ name: "employee", value: "$employee" }],
			selected: false
		},
	},
	deletePurchaseOrderByOrderId: {
		__args: {
			args: [{ name: "orderId", value: "$orderId" }],
			selected: false
		},
	},
	deletePurchaseOrderByShipper: {
		__args: {
			args: [{ name: "shipper", value: "$shipper" }],
			selected: false
		},
	},
	updatePurchaseOrder: {
		__args: {
			args: [{ name: "purchaseOrder", value: "$purchaseOrder" }],
			selected: false
		},
		...EmptyPurchaseOrder
	},
}

const EmptyShipperPurchaseOrderOrderDetailProductSupplier: ShipperPurchaseOrderOrderDetailProductSupplier = {
	supplierId: false,
	supplierName: false,
	contactName: false,
	address: false,
	city: false,
	postalCode: false,
	country: false,
	phone: false,
}

const EmptyShipperPurchaseOrderOrderDetailProductCategory: ShipperPurchaseOrderOrderDetailProductCategory = {
	categoryId: false,
	categoryName: false,
	description: false,
}

const EmptyShipperPurchaseOrderOrderDetailProduct: ShipperPurchaseOrderOrderDetailProduct = {
	productId: false,
	productName: false,
	unit: false,
	price: false,
	supplier: { ...EmptyShipperPurchaseOrderOrderDetailProductSupplier },
	category: { ...EmptyShipperPurchaseOrderOrderDetailProductCategory },
}

const EmptyShipperPurchaseOrderOrderDetail: ShipperPurchaseOrderOrderDetail = {
	orderDetailId: false,
	quantity: false,
	product: { ...EmptyShipperPurchaseOrderOrderDetailProduct },
}

const EmptyShipperPurchaseOrderEmployee: ShipperPurchaseOrderEmployee = {
	employeeId: false,
	lastName: false,
	firstName: false,
	birthDate: false,
	photo: false,
	notes: false,
}

const EmptyShipperPurchaseOrderCustomer: ShipperPurchaseOrderCustomer = {
	customerId: false,
	customerName: false,
	contactName: false,
	address: false,
	city: false,
	postalCode: false,
	country: false,
}

const EmptyShipperPurchaseOrder: ShipperPurchaseOrder = {
	orderId: false,
	orderDate: false,
	orderDetail: { ...EmptyShipperPurchaseOrderOrderDetail },
	employee: { ...EmptyShipperPurchaseOrderEmployee },
	customer: { ...EmptyShipperPurchaseOrderCustomer },
}

const EmptyShipper: Shipper = {
	shipperId: false,
	shipperName: false,
	phone: false,
	purchaseOrder: { ...EmptyShipperPurchaseOrder },
}

const EmptyShipperMutation: ShipperMutation = {
	createShipper: {
		__args: {
			args: [{ name: "shipper", value: "$shipper" }],
			selected: false
		},
		...EmptyShipper
	},
	deleteShipperByShipperId: {
		__args: {
			args: [{ name: "shipperId", value: "$shipperId" }],
			selected: false
		},
	},
	updateShipper: {
		__args: {
			args: [{ name: "shipper", value: "$shipper" }],
			selected: false
		},
		...EmptyShipper
	},
}

const EmptySupplierProductOrderDetailPurchaseOrderEmployee: SupplierProductOrderDetailPurchaseOrderEmployee = {
	employeeId: false,
	lastName: false,
	firstName: false,
	birthDate: false,
	photo: false,
	notes: false,
}

const EmptySupplierProductOrderDetailPurchaseOrderCustomer: SupplierProductOrderDetailPurchaseOrderCustomer = {
	customerId: false,
	customerName: false,
	contactName: false,
	address: false,
	city: false,
	postalCode: false,
	country: false,
}

const EmptySupplierProductOrderDetailPurchaseOrderShipper: SupplierProductOrderDetailPurchaseOrderShipper = {
	shipperId: false,
	shipperName: false,
	phone: false,
}

const EmptySupplierProductOrderDetailPurchaseOrder: SupplierProductOrderDetailPurchaseOrder = {
	orderId: false,
	orderDate: false,
	employee: { ...EmptySupplierProductOrderDetailPurchaseOrderEmployee },
	customer: { ...EmptySupplierProductOrderDetailPurchaseOrderCustomer },
	shipper: { ...EmptySupplierProductOrderDetailPurchaseOrderShipper },
}

const EmptySupplierProductOrderDetail: SupplierProductOrderDetail = {
	orderDetailId: false,
	quantity: false,
	purchaseOrder: { ...EmptySupplierProductOrderDetailPurchaseOrder },
}

const EmptySupplierProductCategory: SupplierProductCategory = {
	categoryId: false,
	categoryName: false,
	description: false,
}

const EmptySupplierProduct: SupplierProduct = {
	productId: false,
	productName: false,
	unit: false,
	price: false,
	orderDetail: { ...EmptySupplierProductOrderDetail },
	category: { ...EmptySupplierProductCategory },
}

const EmptySupplier: Supplier = {
	supplierId: false,
	supplierName: false,
	contactName: false,
	address: false,
	city: false,
	postalCode: false,
	country: false,
	phone: false,
	product: { ...EmptySupplierProduct },
}

const EmptySupplierMutation: SupplierMutation = {
	createSupplier: {
		__args: {
			args: [{ name: "supplier", value: "$supplier" }],
			selected: false
		},
		...EmptySupplier
	},
	deleteSupplierBySupplierId: {
		__args: {
			args: [{ name: "supplierId", value: "$supplierId" }],
			selected: false
		},
	},
	updateSupplier: {
		__args: {
			args: [{ name: "supplier", value: "$supplier" }],
			selected: false
		},
		...EmptySupplier
	},
}

const EmptyCategoryQuery: CategoryQuery = {
	readCategoryByCategoryId: {
		__args: {
			args: [{ name: "categoryId", value: "$categoryId" }],
			selected: false
		},
		...EmptyCategory
	},
	readCategoryByCategoryIdPageAfter: {
		__args: {
			args: [{ name: "categoryId", value: "$categoryId" }, { name: "limit", value: "$limit" }],
			selected: false
		},
		...EmptyCategory
	},
	readCategoryByCategoryIdPageFrom: {
		__args: {
			args: [{ name: "categoryId", value: "$categoryId" }, { name: "limit", value: "$limit" }],
			selected: false
		},
		...EmptyCategory
	},
	readCategoryByPage: {
		__args: {
			args: [{ name: "start", value: "$start" }, { name: "limit", value: "$limit" }, { name: "order", value: "$order" }],
			selected: false
		},
		...EmptyCategory
	},
	readCategoryCount: false,
}

const EmptyCustomerQuery: CustomerQuery = {
	readCustomerByCustomerId: {
		__args: {
			args: [{ name: "customerId", value: "$customerId" }],
			selected: false
		},
		...EmptyCustomer
	},
	readCustomerByCustomerIdPageAfter: {
		__args: {
			args: [{ name: "customerId", value: "$customerId" }, { name: "limit", value: "$limit" }],
			selected: false
		},
		...EmptyCustomer
	},
	readCustomerByCustomerIdPageFrom: {
		__args: {
			args: [{ name: "customerId", value: "$customerId" }, { name: "limit", value: "$limit" }],
			selected: false
		},
		...EmptyCustomer
	},
	readCustomerByPage: {
		__args: {
			args: [{ name: "start", value: "$start" }, { name: "limit", value: "$limit" }, { name: "order", value: "$order" }],
			selected: false
		},
		...EmptyCustomer
	},
	readCustomerCount: false,
}

const EmptyEmployeeQuery: EmployeeQuery = {
	readEmployeeByEmployeeId: {
		__args: {
			args: [{ name: "employeeId", value: "$employeeId" }],
			selected: false
		},
		...EmptyEmployee
	},
	readEmployeeByEmployeeIdPageAfter: {
		__args: {
			args: [{ name: "employeeId", value: "$employeeId" }, { name: "limit", value: "$limit" }],
			selected: false
		},
		...EmptyEmployee
	},
	readEmployeeByEmployeeIdPageFrom: {
		__args: {
			args: [{ name: "employeeId", value: "$employeeId" }, { name: "limit", value: "$limit" }],
			selected: false
		},
		...EmptyEmployee
	},
	readEmployeeByPage: {
		__args: {
			args: [{ name: "start", value: "$start" }, { name: "limit", value: "$limit" }, { name: "order", value: "$order" }],
			selected: false
		},
		...EmptyEmployee
	},
	readEmployeeCount: false,
}

const EmptyOrderDetailQuery: OrderDetailQuery = {
	readOrderDetailByOrderDetailId: {
		__args: {
			args: [{ name: "orderDetailId", value: "$orderDetailId" }],
			selected: false
		},
		...EmptyOrderDetail
	},
	readOrderDetailByOrderDetailIdPageAfter: {
		__args: {
			args: [{ name: "orderDetailId", value: "$orderDetailId" }, { name: "limit", value: "$limit" }],
			selected: false
		},
		...EmptyOrderDetail
	},
	readOrderDetailByOrderDetailIdPageFrom: {
		__args: {
			args: [{ name: "orderDetailId", value: "$orderDetailId" }, { name: "limit", value: "$limit" }],
			selected: false
		},
		...EmptyOrderDetail
	},
	readOrderDetailByPage: {
		__args: {
			args: [{ name: "start", value: "$start" }, { name: "limit", value: "$limit" }, { name: "order", value: "$order" }],
			selected: false
		},
		...EmptyOrderDetail
	},
	readOrderDetailByProductPageAfter: {
		__args: {
			args: [{ name: "product", value: "$product" }, { name: "limit", value: "$limit" }],
			selected: false
		},
		...EmptyOrderDetail
	},
	readOrderDetailByProductPageFrom: {
		__args: {
			args: [{ name: "product", value: "$product" }, { name: "limit", value: "$limit" }],
			selected: false
		},
		...EmptyOrderDetail
	},
	readOrderDetailByPurchaseOrderPageAfter: {
		__args: {
			args: [{ name: "purchaseOrder", value: "$purchaseOrder" }, { name: "limit", value: "$limit" }],
			selected: false
		},
		...EmptyOrderDetail
	},
	readOrderDetailByPurchaseOrderPageFrom: {
		__args: {
			args: [{ name: "purchaseOrder", value: "$purchaseOrder" }, { name: "limit", value: "$limit" }],
			selected: false
		},
		...EmptyOrderDetail
	},
	readOrderDetailCount: false,
}

const EmptyProductQuery: ProductQuery = {
	readProductByCategoryPageAfter: {
		__args: {
			args: [{ name: "category", value: "$category" }, { name: "limit", value: "$limit" }],
			selected: false
		},
		...EmptyProduct
	},
	readProductByCategoryPageFrom: {
		__args: {
			args: [{ name: "category", value: "$category" }, { name: "limit", value: "$limit" }],
			selected: false
		},
		...EmptyProduct
	},
	readProductByPage: {
		__args: {
			args: [{ name: "start", value: "$start" }, { name: "limit", value: "$limit" }, { name: "order", value: "$order" }],
			selected: false
		},
		...EmptyProduct
	},
	readProductByProductId: {
		__args: {
			args: [{ name: "productId", value: "$productId" }],
			selected: false
		},
		...EmptyProduct
	},
	readProductByProductIdPageAfter: {
		__args: {
			args: [{ name: "productId", value: "$productId" }, { name: "limit", value: "$limit" }],
			selected: false
		},
		...EmptyProduct
	},
	readProductByProductIdPageFrom: {
		__args: {
			args: [{ name: "productId", value: "$productId" }, { name: "limit", value: "$limit" }],
			selected: false
		},
		...EmptyProduct
	},
	readProductBySupplierPageAfter: {
		__args: {
			args: [{ name: "supplier", value: "$supplier" }, { name: "limit", value: "$limit" }],
			selected: false
		},
		...EmptyProduct
	},
	readProductBySupplierPageFrom: {
		__args: {
			args: [{ name: "supplier", value: "$supplier" }, { name: "limit", value: "$limit" }],
			selected: false
		},
		...EmptyProduct
	},
	readProductCount: false,
}

const EmptyPurchaseOrderQuery: PurchaseOrderQuery = {
	readPurchaseOrderByCustomerPageAfter: {
		__args: {
			args: [{ name: "customer", value: "$customer" }, { name: "limit", value: "$limit" }],
			selected: false
		},
		...EmptyPurchaseOrder
	},
	readPurchaseOrderByCustomerPageFrom: {
		__args: {
			args: [{ name: "customer", value: "$customer" }, { name: "limit", value: "$limit" }],
			selected: false
		},
		...EmptyPurchaseOrder
	},
	readPurchaseOrderByEmployeePageAfter: {
		__args: {
			args: [{ name: "employee", value: "$employee" }, { name: "limit", value: "$limit" }],
			selected: false
		},
		...EmptyPurchaseOrder
	},
	readPurchaseOrderByEmployeePageFrom: {
		__args: {
			args: [{ name: "employee", value: "$employee" }, { name: "limit", value: "$limit" }],
			selected: false
		},
		...EmptyPurchaseOrder
	},
	readPurchaseOrderByOrderId: {
		__args: {
			args: [{ name: "orderId", value: "$orderId" }],
			selected: false
		},
		...EmptyPurchaseOrder
	},
	readPurchaseOrderByOrderIdPageAfter: {
		__args: {
			args: [{ name: "orderId", value: "$orderId" }, { name: "limit", value: "$limit" }],
			selected: false
		},
		...EmptyPurchaseOrder
	},
	readPurchaseOrderByOrderIdPageFrom: {
		__args: {
			args: [{ name: "orderId", value: "$orderId" }, { name: "limit", value: "$limit" }],
			selected: false
		},
		...EmptyPurchaseOrder
	},
	readPurchaseOrderByPage: {
		__args: {
			args: [{ name: "start", value: "$start" }, { name: "limit", value: "$limit" }, { name: "order", value: "$order" }],
			selected: false
		},
		...EmptyPurchaseOrder
	},
	readPurchaseOrderByShipperPageAfter: {
		__args: {
			args: [{ name: "shipper", value: "$shipper" }, { name: "limit", value: "$limit" }],
			selected: false
		},
		...EmptyPurchaseOrder
	},
	readPurchaseOrderByShipperPageFrom: {
		__args: {
			args: [{ name: "shipper", value: "$shipper" }, { name: "limit", value: "$limit" }],
			selected: false
		},
		...EmptyPurchaseOrder
	},
	readPurchaseOrderCount: false,
}

const EmptyShipperQuery: ShipperQuery = {
	readShipperByPage: {
		__args: {
			args: [{ name: "start", value: "$start" }, { name: "limit", value: "$limit" }, { name: "order", value: "$order" }],
			selected: false
		},
		...EmptyShipper
	},
	readShipperByShipperId: {
		__args: {
			args: [{ name: "shipperId", value: "$shipperId" }],
			selected: false
		},
		...EmptyShipper
	},
	readShipperByShipperIdPageAfter: {
		__args: {
			args: [{ name: "shipperId", value: "$shipperId" }, { name: "limit", value: "$limit" }],
			selected: false
		},
		...EmptyShipper
	},
	readShipperByShipperIdPageFrom: {
		__args: {
			args: [{ name: "shipperId", value: "$shipperId" }, { name: "limit", value: "$limit" }],
			selected: false
		},
		...EmptyShipper
	},
	readShipperCount: false,
}

const EmptySupplierQuery: SupplierQuery = {
	readSupplierByPage: {
		__args: {
			args: [{ name: "start", value: "$start" }, { name: "limit", value: "$limit" }, { name: "order", value: "$order" }],
			selected: false
		},
		...EmptySupplier
	},
	readSupplierBySupplierId: {
		__args: {
			args: [{ name: "supplierId", value: "$supplierId" }],
			selected: false
		},
		...EmptySupplier
	},
	readSupplierBySupplierIdPageAfter: {
		__args: {
			args: [{ name: "supplierId", value: "$supplierId" }, { name: "limit", value: "$limit" }],
			selected: false
		},
		...EmptySupplier
	},
	readSupplierBySupplierIdPageFrom: {
		__args: {
			args: [{ name: "supplierId", value: "$supplierId" }, { name: "limit", value: "$limit" }],
			selected: false
		},
		...EmptySupplier
	},
	readSupplierCount: false,
}

const EmptySubscriptionEntityDelete: SubscriptionEntityDelete = {
	entity: false,
	rowsDeleted: false,
}

const EmptyEntitySubscription: EntitySubscription = {
	createdCategory: { ...EmptyCategory },
	createdCustomer: { ...EmptyCustomer },
	createdEmployee: { ...EmptyEmployee },
	createdOrderDetail: { ...EmptyOrderDetail },
	createdProduct: { ...EmptyProduct },
	createdPurchaseOrder: { ...EmptyPurchaseOrder },
	createdShipper: { ...EmptyShipper },
	createdSupplier: { ...EmptySupplier },
	deletedCategory: { ...EmptySubscriptionEntityDelete },
	deletedCustomer: { ...EmptySubscriptionEntityDelete },
	deletedEmployee: { ...EmptySubscriptionEntityDelete },
	deletedOrderDetail: { ...EmptySubscriptionEntityDelete },
	deletedProduct: { ...EmptySubscriptionEntityDelete },
	deletedPurchaseOrder: { ...EmptySubscriptionEntityDelete },
	deletedShipper: { ...EmptySubscriptionEntityDelete },
	deletedSupplier: { ...EmptySubscriptionEntityDelete },
	updatedCategory: { ...EmptyCategory },
	updatedCustomer: { ...EmptyCustomer },
	updatedEmployee: { ...EmptyEmployee },
	updatedOrderDetail: { ...EmptyOrderDetail },
	updatedProduct: { ...EmptyProduct },
	updatedPurchaseOrder: { ...EmptyPurchaseOrder },
	updatedShipper: { ...EmptyShipper },
	updatedSupplier: { ...EmptySupplier },
}

export type GraphQLOperationArg = {
	argName: string;
	typeName: string;
}

export type GraphQLOperation = {
	name: string;
	arguments: GraphQLOperationArg[];
}

export type GraphQLArg = {
	name: string;
	value: string;
}

export type GraphQLArgs = {
	args: GraphQLArg[];
	selected: boolean;
}

export const GRAPHQL_ARGS = "__args";

export const GRAPHQL_OPERATION_NAME = "__operation";

export const GRAPHQL_UNION = "__on";

export type QueryClient = {
	__operation?: GraphQLOperation;
	category: CategoryQuery;
	customer: CustomerQuery;
	employee: EmployeeQuery;
	orderDetail: OrderDetailQuery;
	product: ProductQuery;
	purchaseOrder: PurchaseOrderQuery;
	shipper: ShipperQuery;
	supplier: SupplierQuery;
}

export const CompleteQuery: QueryClient = {
	category: { ...CompleteCategoryQuery },
	customer: { ...CompleteCustomerQuery },
	employee: { ...CompleteEmployeeQuery },
	orderDetail: { ...CompleteOrderDetailQuery },
	product: { ...CompleteProductQuery },
	purchaseOrder: { ...CompletePurchaseOrderQuery },
	shipper: { ...CompleteShipperQuery },
	supplier: { ...CompleteSupplierQuery },
}

export const EmptyQuery: QueryClient = {
	category: { ...EmptyCategoryQuery },
	customer: { ...EmptyCustomerQuery },
	employee: { ...EmptyEmployeeQuery },
	orderDetail: { ...EmptyOrderDetailQuery },
	product: { ...EmptyProductQuery },
	purchaseOrder: { ...EmptyPurchaseOrderQuery },
	shipper: { ...EmptyShipperQuery },
	supplier: { ...EmptySupplierQuery },
}

export type MutationClient = {
	__operation?: GraphQLOperation;
	category: CategoryMutation;
	customer: CustomerMutation;
	employee: EmployeeMutation;
	orderDetail: OrderDetailMutation;
	product: ProductMutation;
	purchaseOrder: PurchaseOrderMutation;
	shipper: ShipperMutation;
	supplier: SupplierMutation;
}

export const CompleteMutation: MutationClient = {
	category: { ...CompleteCategoryMutation },
	customer: { ...CompleteCustomerMutation },
	employee: { ...CompleteEmployeeMutation },
	orderDetail: { ...CompleteOrderDetailMutation },
	product: { ...CompleteProductMutation },
	purchaseOrder: { ...CompletePurchaseOrderMutation },
	shipper: { ...CompleteShipperMutation },
	supplier: { ...CompleteSupplierMutation },
}

export const EmptyMutation: MutationClient = {
	category: { ...EmptyCategoryMutation },
	customer: { ...EmptyCustomerMutation },
	employee: { ...EmptyEmployeeMutation },
	orderDetail: { ...EmptyOrderDetailMutation },
	product: { ...EmptyProductMutation },
	purchaseOrder: { ...EmptyPurchaseOrderMutation },
	shipper: { ...EmptyShipperMutation },
	supplier: { ...EmptySupplierMutation },
}

export type SubscriptionClient = {
	__operation?: GraphQLOperation;
	entitySubscription: EntitySubscription;
}

export const CompleteSubscription: SubscriptionClient = {
	entitySubscription: { ...CompleteEntitySubscription },
}

export const EmptySubscription: SubscriptionClient = {
	entitySubscription: { ...EmptyEntitySubscription },
}

