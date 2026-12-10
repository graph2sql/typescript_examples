import { PubSub } from 'graphql-subscriptions';

import { Category, CategoryMutationCreateCategory, CategoryMutationDeleteCategoryByCategoryId, CategoryMutationResolvers, CategoryMutationUpdateCategory, CategoryQueryReadCategoryByCategoryId, CategoryQueryReadCategoryByCategoryIdPageAfter, CategoryQueryReadCategoryByCategoryIdPageFrom, CategoryQueryReadCategoryByPage, CategoryQueryResolvers, Customer, CustomerMutationCreateCustomer, CustomerMutationDeleteCustomerByCustomerId, CustomerMutationResolvers, CustomerMutationUpdateCustomer, CustomerQueryReadCustomerByCustomerId, CustomerQueryReadCustomerByCustomerIdPageAfter, CustomerQueryReadCustomerByCustomerIdPageFrom, CustomerQueryReadCustomerByPage, CustomerQueryResolvers, Employee, EmployeeMutationCreateEmployee, EmployeeMutationDeleteEmployeeByEmployeeId, EmployeeMutationResolvers, EmployeeMutationUpdateEmployee, EmployeeQueryReadEmployeeByEmployeeId, EmployeeQueryReadEmployeeByEmployeeIdPageAfter, EmployeeQueryReadEmployeeByEmployeeIdPageFrom, EmployeeQueryReadEmployeeByPage, EmployeeQueryResolvers, EntitySubscriptionPayload, EntitySubscriptionResolvers, OrderDetail, OrderDetailMutationCreateOrderDetail, OrderDetailMutationDeleteOrderDetailByOrderDetailId, OrderDetailMutationDeleteOrderDetailByProduct, OrderDetailMutationDeleteOrderDetailByPurchaseOrder, OrderDetailMutationResolvers, OrderDetailMutationUpdateOrderDetail, OrderDetailQueryReadOrderDetailByOrderDetailId, OrderDetailQueryReadOrderDetailByOrderDetailIdPageAfter, OrderDetailQueryReadOrderDetailByOrderDetailIdPageFrom, OrderDetailQueryReadOrderDetailByPage, OrderDetailQueryReadOrderDetailByProductPageAfter, OrderDetailQueryReadOrderDetailByProductPageFrom, OrderDetailQueryReadOrderDetailByPurchaseOrderPageAfter, OrderDetailQueryReadOrderDetailByPurchaseOrderPageFrom, OrderDetailQueryResolvers, Product, ProductMutationCreateProduct, ProductMutationDeleteProductByCategory, ProductMutationDeleteProductByProductId, ProductMutationDeleteProductBySupplier, ProductMutationResolvers, ProductMutationUpdateProduct, ProductQueryReadProductByCategoryPageAfter, ProductQueryReadProductByCategoryPageFrom, ProductQueryReadProductByPage, ProductQueryReadProductByProductId, ProductQueryReadProductByProductIdPageAfter, ProductQueryReadProductByProductIdPageFrom, ProductQueryReadProductBySupplierPageAfter, ProductQueryReadProductBySupplierPageFrom, ProductQueryResolvers, PurchaseOrder, PurchaseOrderMutationCreatePurchaseOrder, PurchaseOrderMutationDeletePurchaseOrderByCustomer, PurchaseOrderMutationDeletePurchaseOrderByEmployee, PurchaseOrderMutationDeletePurchaseOrderByOrderId, PurchaseOrderMutationDeletePurchaseOrderByShipper, PurchaseOrderMutationResolvers, PurchaseOrderMutationUpdatePurchaseOrder, PurchaseOrderQueryReadPurchaseOrderByCustomerPageAfter, PurchaseOrderQueryReadPurchaseOrderByCustomerPageFrom, PurchaseOrderQueryReadPurchaseOrderByEmployeePageAfter, PurchaseOrderQueryReadPurchaseOrderByEmployeePageFrom, PurchaseOrderQueryReadPurchaseOrderByOrderId, PurchaseOrderQueryReadPurchaseOrderByOrderIdPageAfter, PurchaseOrderQueryReadPurchaseOrderByOrderIdPageFrom, PurchaseOrderQueryReadPurchaseOrderByPage, PurchaseOrderQueryReadPurchaseOrderByShipperPageAfter, PurchaseOrderQueryReadPurchaseOrderByShipperPageFrom, PurchaseOrderQueryResolvers, Shipper, ShipperMutationCreateShipper, ShipperMutationDeleteShipperByShipperId, ShipperMutationResolvers, ShipperMutationUpdateShipper, ShipperQueryReadShipperByPage, ShipperQueryReadShipperByShipperId, ShipperQueryReadShipperByShipperIdPageAfter, ShipperQueryReadShipperByShipperIdPageFrom, ShipperQueryResolvers, SubscriptionAction, SubscriptionEntityDelete, Supplier, SupplierMutationCreateSupplier, SupplierMutationDeleteSupplierBySupplierId, SupplierMutationResolvers, SupplierMutationUpdateSupplier, SupplierQueryReadSupplierByPage, SupplierQueryReadSupplierBySupplierId, SupplierQueryReadSupplierBySupplierIdPageAfter, SupplierQueryReadSupplierBySupplierIdPageFrom, SupplierQueryResolvers } from '../model/GraphQLModel.js';
import { IAppContext } from './AppContext.js';
import { IDao } from './dao/IDao.js';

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
		deleteCustomerByCustomerId: async (obj, args: CustomerMutationDeleteCustomerByCustomerId, context, info): Promise<boolean> => {
			const rowsDeleted: number = await dao.getCustomerDao().deleteCustomerByCustomerId(args.customerId);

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

export function getEmployeeMutationResolvers(appContext: IAppContext): EmployeeMutationResolvers {
	const dao: IDao = appContext.daoManager.getDao();
	const pubsub: PubSub = appContext.pubsub;

	return {
		createEmployee: async (obj, args: EmployeeMutationCreateEmployee, context, info): Promise<Employee | null> => {
			const employee: Employee | null = await dao.getEmployeeDao().createEmployee(args.employee);

			if (employee) {
				pubsub.publish("EntitySubscription", { entity: "Employee", action: SubscriptionAction.created, data: employee });
			}
			return employee;
		},
		deleteEmployeeByEmployeeId: async (obj, args: EmployeeMutationDeleteEmployeeByEmployeeId, context, info): Promise<boolean> => {
			const rowsDeleted: number = await dao.getEmployeeDao().deleteEmployeeByEmployeeId(args.employeeId);

			if (rowsDeleted > 0) {
				pubsub.publish("EntitySubscription", { entity: "Employee", action: SubscriptionAction.deleted, data: { entity: "Employee", rowsDeleted: rowsDeleted } });
			}
			return rowsDeleted > 0;
		},
		updateEmployee: async (obj, args: EmployeeMutationUpdateEmployee, context, info): Promise<Employee | null> => {
			const employee: Employee | null = await dao.getEmployeeDao().updateEmployee(args.employee);

			if (employee) {
				pubsub.publish("EntitySubscription", { entity: "Employee", action: SubscriptionAction.updated, data: employee });
			}
			return employee;
		},
	};
}

export function getOrderDetailMutationResolvers(appContext: IAppContext): OrderDetailMutationResolvers {
	const dao: IDao = appContext.daoManager.getDao();
	const pubsub: PubSub = appContext.pubsub;

	return {
		createOrderDetail: async (obj, args: OrderDetailMutationCreateOrderDetail, context, info): Promise<OrderDetail | null> => {
			const orderDetail: OrderDetail | null = await dao.getOrderDetailDao().createOrderDetail(args.orderDetail);

			if (orderDetail) {
				pubsub.publish("EntitySubscription", { entity: "OrderDetail", action: SubscriptionAction.created, data: orderDetail });
			}
			return orderDetail;
		},
		deleteOrderDetailByOrderDetailId: async (obj, args: OrderDetailMutationDeleteOrderDetailByOrderDetailId, context, info): Promise<boolean> => {
			const rowsDeleted: number = await dao.getOrderDetailDao().deleteOrderDetailByOrderDetailId(args.orderDetailId);

			if (rowsDeleted > 0) {
				pubsub.publish("EntitySubscription", { entity: "OrderDetail", action: SubscriptionAction.deleted, data: { entity: "OrderDetail", rowsDeleted: rowsDeleted } });
			}
			return rowsDeleted > 0;
		},
		deleteOrderDetailByProduct: async (obj, args: OrderDetailMutationDeleteOrderDetailByProduct, context, info): Promise<boolean> => {
			const rowsDeleted: number = await dao.getOrderDetailDao().deleteOrderDetailByProduct(args.product);

			if (rowsDeleted > 0) {
				pubsub.publish("EntitySubscription", { entity: "OrderDetail", action: SubscriptionAction.deleted, data: { entity: "OrderDetail", rowsDeleted: rowsDeleted } });
			}
			return rowsDeleted > 0;
		},
		deleteOrderDetailByPurchaseOrder: async (obj, args: OrderDetailMutationDeleteOrderDetailByPurchaseOrder, context, info): Promise<boolean> => {
			const rowsDeleted: number = await dao.getOrderDetailDao().deleteOrderDetailByPurchaseOrder(args.purchaseOrder);

			if (rowsDeleted > 0) {
				pubsub.publish("EntitySubscription", { entity: "OrderDetail", action: SubscriptionAction.deleted, data: { entity: "OrderDetail", rowsDeleted: rowsDeleted } });
			}
			return rowsDeleted > 0;
		},
		updateOrderDetail: async (obj, args: OrderDetailMutationUpdateOrderDetail, context, info): Promise<OrderDetail | null> => {
			const orderDetail: OrderDetail | null = await dao.getOrderDetailDao().updateOrderDetail(args.orderDetail);

			if (orderDetail) {
				pubsub.publish("EntitySubscription", { entity: "OrderDetail", action: SubscriptionAction.updated, data: orderDetail });
			}
			return orderDetail;
		},
	};
}

export function getProductMutationResolvers(appContext: IAppContext): ProductMutationResolvers {
	const dao: IDao = appContext.daoManager.getDao();
	const pubsub: PubSub = appContext.pubsub;

	return {
		createProduct: async (obj, args: ProductMutationCreateProduct, context, info): Promise<Product | null> => {
			const product: Product | null = await dao.getProductDao().createProduct(args.product);

			if (product) {
				pubsub.publish("EntitySubscription", { entity: "Product", action: SubscriptionAction.created, data: product });
			}
			return product;
		},
		deleteProductByCategory: async (obj, args: ProductMutationDeleteProductByCategory, context, info): Promise<boolean> => {
			const rowsDeleted: number = await dao.getProductDao().deleteProductByCategory(args.category);

			if (rowsDeleted > 0) {
				pubsub.publish("EntitySubscription", { entity: "Product", action: SubscriptionAction.deleted, data: { entity: "Product", rowsDeleted: rowsDeleted } });
			}
			return rowsDeleted > 0;
		},
		deleteProductByProductId: async (obj, args: ProductMutationDeleteProductByProductId, context, info): Promise<boolean> => {
			const rowsDeleted: number = await dao.getProductDao().deleteProductByProductId(args.productId);

			if (rowsDeleted > 0) {
				pubsub.publish("EntitySubscription", { entity: "Product", action: SubscriptionAction.deleted, data: { entity: "Product", rowsDeleted: rowsDeleted } });
			}
			return rowsDeleted > 0;
		},
		deleteProductBySupplier: async (obj, args: ProductMutationDeleteProductBySupplier, context, info): Promise<boolean> => {
			const rowsDeleted: number = await dao.getProductDao().deleteProductBySupplier(args.supplier);

			if (rowsDeleted > 0) {
				pubsub.publish("EntitySubscription", { entity: "Product", action: SubscriptionAction.deleted, data: { entity: "Product", rowsDeleted: rowsDeleted } });
			}
			return rowsDeleted > 0;
		},
		updateProduct: async (obj, args: ProductMutationUpdateProduct, context, info): Promise<Product | null> => {
			const product: Product | null = await dao.getProductDao().updateProduct(args.product);

			if (product) {
				pubsub.publish("EntitySubscription", { entity: "Product", action: SubscriptionAction.updated, data: product });
			}
			return product;
		},
	};
}

export function getPurchaseOrderMutationResolvers(appContext: IAppContext): PurchaseOrderMutationResolvers {
	const dao: IDao = appContext.daoManager.getDao();
	const pubsub: PubSub = appContext.pubsub;

	return {
		createPurchaseOrder: async (obj, args: PurchaseOrderMutationCreatePurchaseOrder, context, info): Promise<PurchaseOrder | null> => {
			const purchaseOrder: PurchaseOrder | null = await dao.getPurchaseOrderDao().createPurchaseOrder(args.purchaseOrder);

			if (purchaseOrder) {
				pubsub.publish("EntitySubscription", { entity: "PurchaseOrder", action: SubscriptionAction.created, data: purchaseOrder });
			}
			return purchaseOrder;
		},
		deletePurchaseOrderByCustomer: async (obj, args: PurchaseOrderMutationDeletePurchaseOrderByCustomer, context, info): Promise<boolean> => {
			const rowsDeleted: number = await dao.getPurchaseOrderDao().deletePurchaseOrderByCustomer(args.customer);

			if (rowsDeleted > 0) {
				pubsub.publish("EntitySubscription", { entity: "PurchaseOrder", action: SubscriptionAction.deleted, data: { entity: "PurchaseOrder", rowsDeleted: rowsDeleted } });
			}
			return rowsDeleted > 0;
		},
		deletePurchaseOrderByEmployee: async (obj, args: PurchaseOrderMutationDeletePurchaseOrderByEmployee, context, info): Promise<boolean> => {
			const rowsDeleted: number = await dao.getPurchaseOrderDao().deletePurchaseOrderByEmployee(args.employee);

			if (rowsDeleted > 0) {
				pubsub.publish("EntitySubscription", { entity: "PurchaseOrder", action: SubscriptionAction.deleted, data: { entity: "PurchaseOrder", rowsDeleted: rowsDeleted } });
			}
			return rowsDeleted > 0;
		},
		deletePurchaseOrderByOrderId: async (obj, args: PurchaseOrderMutationDeletePurchaseOrderByOrderId, context, info): Promise<boolean> => {
			const rowsDeleted: number = await dao.getPurchaseOrderDao().deletePurchaseOrderByOrderId(args.orderId);

			if (rowsDeleted > 0) {
				pubsub.publish("EntitySubscription", { entity: "PurchaseOrder", action: SubscriptionAction.deleted, data: { entity: "PurchaseOrder", rowsDeleted: rowsDeleted } });
			}
			return rowsDeleted > 0;
		},
		deletePurchaseOrderByShipper: async (obj, args: PurchaseOrderMutationDeletePurchaseOrderByShipper, context, info): Promise<boolean> => {
			const rowsDeleted: number = await dao.getPurchaseOrderDao().deletePurchaseOrderByShipper(args.shipper);

			if (rowsDeleted > 0) {
				pubsub.publish("EntitySubscription", { entity: "PurchaseOrder", action: SubscriptionAction.deleted, data: { entity: "PurchaseOrder", rowsDeleted: rowsDeleted } });
			}
			return rowsDeleted > 0;
		},
		updatePurchaseOrder: async (obj, args: PurchaseOrderMutationUpdatePurchaseOrder, context, info): Promise<PurchaseOrder | null> => {
			const purchaseOrder: PurchaseOrder | null = await dao.getPurchaseOrderDao().updatePurchaseOrder(args.purchaseOrder);

			if (purchaseOrder) {
				pubsub.publish("EntitySubscription", { entity: "PurchaseOrder", action: SubscriptionAction.updated, data: purchaseOrder });
			}
			return purchaseOrder;
		},
	};
}

export function getShipperMutationResolvers(appContext: IAppContext): ShipperMutationResolvers {
	const dao: IDao = appContext.daoManager.getDao();
	const pubsub: PubSub = appContext.pubsub;

	return {
		createShipper: async (obj, args: ShipperMutationCreateShipper, context, info): Promise<Shipper | null> => {
			const shipper: Shipper | null = await dao.getShipperDao().createShipper(args.shipper);

			if (shipper) {
				pubsub.publish("EntitySubscription", { entity: "Shipper", action: SubscriptionAction.created, data: shipper });
			}
			return shipper;
		},
		deleteShipperByShipperId: async (obj, args: ShipperMutationDeleteShipperByShipperId, context, info): Promise<boolean> => {
			const rowsDeleted: number = await dao.getShipperDao().deleteShipperByShipperId(args.shipperId);

			if (rowsDeleted > 0) {
				pubsub.publish("EntitySubscription", { entity: "Shipper", action: SubscriptionAction.deleted, data: { entity: "Shipper", rowsDeleted: rowsDeleted } });
			}
			return rowsDeleted > 0;
		},
		updateShipper: async (obj, args: ShipperMutationUpdateShipper, context, info): Promise<Shipper | null> => {
			const shipper: Shipper | null = await dao.getShipperDao().updateShipper(args.shipper);

			if (shipper) {
				pubsub.publish("EntitySubscription", { entity: "Shipper", action: SubscriptionAction.updated, data: shipper });
			}
			return shipper;
		},
	};
}

export function getSupplierMutationResolvers(appContext: IAppContext): SupplierMutationResolvers {
	const dao: IDao = appContext.daoManager.getDao();
	const pubsub: PubSub = appContext.pubsub;

	return {
		createSupplier: async (obj, args: SupplierMutationCreateSupplier, context, info): Promise<Supplier | null> => {
			const supplier: Supplier | null = await dao.getSupplierDao().createSupplier(args.supplier);

			if (supplier) {
				pubsub.publish("EntitySubscription", { entity: "Supplier", action: SubscriptionAction.created, data: supplier });
			}
			return supplier;
		},
		deleteSupplierBySupplierId: async (obj, args: SupplierMutationDeleteSupplierBySupplierId, context, info): Promise<boolean> => {
			const rowsDeleted: number = await dao.getSupplierDao().deleteSupplierBySupplierId(args.supplierId);

			if (rowsDeleted > 0) {
				pubsub.publish("EntitySubscription", { entity: "Supplier", action: SubscriptionAction.deleted, data: { entity: "Supplier", rowsDeleted: rowsDeleted } });
			}
			return rowsDeleted > 0;
		},
		updateSupplier: async (obj, args: SupplierMutationUpdateSupplier, context, info): Promise<Supplier | null> => {
			const supplier: Supplier | null = await dao.getSupplierDao().updateSupplier(args.supplier);

			if (supplier) {
				pubsub.publish("EntitySubscription", { entity: "Supplier", action: SubscriptionAction.updated, data: supplier });
			}
			return supplier;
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

export function getCustomerQueryResolvers(appContext: IAppContext): CustomerQueryResolvers {
	const dao: IDao = appContext.daoManager.getDao();

	return {
		readCustomerByCustomerId: async (obj, args: CustomerQueryReadCustomerByCustomerId, context, info): Promise<Customer | null> => {
			return await dao.getCustomerDao().readCustomerByCustomerId(args.customerId);
		},
		readCustomerByCustomerIdPageAfter: async (obj, args: CustomerQueryReadCustomerByCustomerIdPageAfter, context, info): Promise<Customer[]> => {
			return await dao.getCustomerDao().readCustomerByCustomerIdPageAfter(args.customerId, args.limit);
		},
		readCustomerByCustomerIdPageFrom: async (obj, args: CustomerQueryReadCustomerByCustomerIdPageFrom, context, info): Promise<Customer[]> => {
			return await dao.getCustomerDao().readCustomerByCustomerIdPageFrom(args.customerId, args.limit);
		},
		readCustomerByPage: async (obj, args: CustomerQueryReadCustomerByPage, context, info): Promise<Customer[]> => {
			return await dao.getCustomerDao().readCustomerByPage(args.start, args.limit, args.order);
		},
		readCustomerCount: async (obj, args, context, info): Promise<number> => {
			return await dao.getCustomerDao().readCustomerCount();
		},
	};
}

export function getEmployeeQueryResolvers(appContext: IAppContext): EmployeeQueryResolvers {
	const dao: IDao = appContext.daoManager.getDao();

	return {
		readEmployeeByEmployeeId: async (obj, args: EmployeeQueryReadEmployeeByEmployeeId, context, info): Promise<Employee | null> => {
			return await dao.getEmployeeDao().readEmployeeByEmployeeId(args.employeeId);
		},
		readEmployeeByEmployeeIdPageAfter: async (obj, args: EmployeeQueryReadEmployeeByEmployeeIdPageAfter, context, info): Promise<Employee[]> => {
			return await dao.getEmployeeDao().readEmployeeByEmployeeIdPageAfter(args.employeeId, args.limit);
		},
		readEmployeeByEmployeeIdPageFrom: async (obj, args: EmployeeQueryReadEmployeeByEmployeeIdPageFrom, context, info): Promise<Employee[]> => {
			return await dao.getEmployeeDao().readEmployeeByEmployeeIdPageFrom(args.employeeId, args.limit);
		},
		readEmployeeByPage: async (obj, args: EmployeeQueryReadEmployeeByPage, context, info): Promise<Employee[]> => {
			return await dao.getEmployeeDao().readEmployeeByPage(args.start, args.limit, args.order);
		},
		readEmployeeCount: async (obj, args, context, info): Promise<number> => {
			return await dao.getEmployeeDao().readEmployeeCount();
		},
	};
}

export function getOrderDetailQueryResolvers(appContext: IAppContext): OrderDetailQueryResolvers {
	const dao: IDao = appContext.daoManager.getDao();

	return {
		readOrderDetailByOrderDetailId: async (obj, args: OrderDetailQueryReadOrderDetailByOrderDetailId, context, info): Promise<OrderDetail | null> => {
			return await dao.getOrderDetailDao().readOrderDetailByOrderDetailId(args.orderDetailId);
		},
		readOrderDetailByOrderDetailIdPageAfter: async (obj, args: OrderDetailQueryReadOrderDetailByOrderDetailIdPageAfter, context, info): Promise<OrderDetail[]> => {
			return await dao.getOrderDetailDao().readOrderDetailByOrderDetailIdPageAfter(args.orderDetailId, args.limit);
		},
		readOrderDetailByOrderDetailIdPageFrom: async (obj, args: OrderDetailQueryReadOrderDetailByOrderDetailIdPageFrom, context, info): Promise<OrderDetail[]> => {
			return await dao.getOrderDetailDao().readOrderDetailByOrderDetailIdPageFrom(args.orderDetailId, args.limit);
		},
		readOrderDetailByPage: async (obj, args: OrderDetailQueryReadOrderDetailByPage, context, info): Promise<OrderDetail[]> => {
			return await dao.getOrderDetailDao().readOrderDetailByPage(args.start, args.limit, args.order);
		},
		readOrderDetailByProductPageAfter: async (obj, args: OrderDetailQueryReadOrderDetailByProductPageAfter, context, info): Promise<OrderDetail[]> => {
			return await dao.getOrderDetailDao().readOrderDetailByProductPageAfter(args.product, args.limit);
		},
		readOrderDetailByProductPageFrom: async (obj, args: OrderDetailQueryReadOrderDetailByProductPageFrom, context, info): Promise<OrderDetail[]> => {
			return await dao.getOrderDetailDao().readOrderDetailByProductPageFrom(args.product, args.limit);
		},
		readOrderDetailByPurchaseOrderPageAfter: async (obj, args: OrderDetailQueryReadOrderDetailByPurchaseOrderPageAfter, context, info): Promise<OrderDetail[]> => {
			return await dao.getOrderDetailDao().readOrderDetailByPurchaseOrderPageAfter(args.purchaseOrder, args.limit);
		},
		readOrderDetailByPurchaseOrderPageFrom: async (obj, args: OrderDetailQueryReadOrderDetailByPurchaseOrderPageFrom, context, info): Promise<OrderDetail[]> => {
			return await dao.getOrderDetailDao().readOrderDetailByPurchaseOrderPageFrom(args.purchaseOrder, args.limit);
		},
		readOrderDetailCount: async (obj, args, context, info): Promise<number> => {
			return await dao.getOrderDetailDao().readOrderDetailCount();
		},
	};
}

export function getProductQueryResolvers(appContext: IAppContext): ProductQueryResolvers {
	const dao: IDao = appContext.daoManager.getDao();

	return {
		readProductByCategoryPageAfter: async (obj, args: ProductQueryReadProductByCategoryPageAfter, context, info): Promise<Product[]> => {
			return await dao.getProductDao().readProductByCategoryPageAfter(args.category, args.limit);
		},
		readProductByCategoryPageFrom: async (obj, args: ProductQueryReadProductByCategoryPageFrom, context, info): Promise<Product[]> => {
			return await dao.getProductDao().readProductByCategoryPageFrom(args.category, args.limit);
		},
		readProductByPage: async (obj, args: ProductQueryReadProductByPage, context, info): Promise<Product[]> => {
			return await dao.getProductDao().readProductByPage(args.start, args.limit, args.order);
		},
		readProductByProductId: async (obj, args: ProductQueryReadProductByProductId, context, info): Promise<Product | null> => {
			return await dao.getProductDao().readProductByProductId(args.productId);
		},
		readProductByProductIdPageAfter: async (obj, args: ProductQueryReadProductByProductIdPageAfter, context, info): Promise<Product[]> => {
			return await dao.getProductDao().readProductByProductIdPageAfter(args.productId, args.limit);
		},
		readProductByProductIdPageFrom: async (obj, args: ProductQueryReadProductByProductIdPageFrom, context, info): Promise<Product[]> => {
			return await dao.getProductDao().readProductByProductIdPageFrom(args.productId, args.limit);
		},
		readProductBySupplierPageAfter: async (obj, args: ProductQueryReadProductBySupplierPageAfter, context, info): Promise<Product[]> => {
			return await dao.getProductDao().readProductBySupplierPageAfter(args.supplier, args.limit);
		},
		readProductBySupplierPageFrom: async (obj, args: ProductQueryReadProductBySupplierPageFrom, context, info): Promise<Product[]> => {
			return await dao.getProductDao().readProductBySupplierPageFrom(args.supplier, args.limit);
		},
		readProductCount: async (obj, args, context, info): Promise<number> => {
			return await dao.getProductDao().readProductCount();
		},
	};
}

export function getPurchaseOrderQueryResolvers(appContext: IAppContext): PurchaseOrderQueryResolvers {
	const dao: IDao = appContext.daoManager.getDao();

	return {
		readPurchaseOrderByCustomerPageAfter: async (obj, args: PurchaseOrderQueryReadPurchaseOrderByCustomerPageAfter, context, info): Promise<PurchaseOrder[]> => {
			return await dao.getPurchaseOrderDao().readPurchaseOrderByCustomerPageAfter(args.customer, args.limit);
		},
		readPurchaseOrderByCustomerPageFrom: async (obj, args: PurchaseOrderQueryReadPurchaseOrderByCustomerPageFrom, context, info): Promise<PurchaseOrder[]> => {
			return await dao.getPurchaseOrderDao().readPurchaseOrderByCustomerPageFrom(args.customer, args.limit);
		},
		readPurchaseOrderByEmployeePageAfter: async (obj, args: PurchaseOrderQueryReadPurchaseOrderByEmployeePageAfter, context, info): Promise<PurchaseOrder[]> => {
			return await dao.getPurchaseOrderDao().readPurchaseOrderByEmployeePageAfter(args.employee, args.limit);
		},
		readPurchaseOrderByEmployeePageFrom: async (obj, args: PurchaseOrderQueryReadPurchaseOrderByEmployeePageFrom, context, info): Promise<PurchaseOrder[]> => {
			return await dao.getPurchaseOrderDao().readPurchaseOrderByEmployeePageFrom(args.employee, args.limit);
		},
		readPurchaseOrderByOrderId: async (obj, args: PurchaseOrderQueryReadPurchaseOrderByOrderId, context, info): Promise<PurchaseOrder | null> => {
			return await dao.getPurchaseOrderDao().readPurchaseOrderByOrderId(args.orderId);
		},
		readPurchaseOrderByOrderIdPageAfter: async (obj, args: PurchaseOrderQueryReadPurchaseOrderByOrderIdPageAfter, context, info): Promise<PurchaseOrder[]> => {
			return await dao.getPurchaseOrderDao().readPurchaseOrderByOrderIdPageAfter(args.orderId, args.limit);
		},
		readPurchaseOrderByOrderIdPageFrom: async (obj, args: PurchaseOrderQueryReadPurchaseOrderByOrderIdPageFrom, context, info): Promise<PurchaseOrder[]> => {
			return await dao.getPurchaseOrderDao().readPurchaseOrderByOrderIdPageFrom(args.orderId, args.limit);
		},
		readPurchaseOrderByPage: async (obj, args: PurchaseOrderQueryReadPurchaseOrderByPage, context, info): Promise<PurchaseOrder[]> => {
			return await dao.getPurchaseOrderDao().readPurchaseOrderByPage(args.start, args.limit, args.order);
		},
		readPurchaseOrderByShipperPageAfter: async (obj, args: PurchaseOrderQueryReadPurchaseOrderByShipperPageAfter, context, info): Promise<PurchaseOrder[]> => {
			return await dao.getPurchaseOrderDao().readPurchaseOrderByShipperPageAfter(args.shipper, args.limit);
		},
		readPurchaseOrderByShipperPageFrom: async (obj, args: PurchaseOrderQueryReadPurchaseOrderByShipperPageFrom, context, info): Promise<PurchaseOrder[]> => {
			return await dao.getPurchaseOrderDao().readPurchaseOrderByShipperPageFrom(args.shipper, args.limit);
		},
		readPurchaseOrderCount: async (obj, args, context, info): Promise<number> => {
			return await dao.getPurchaseOrderDao().readPurchaseOrderCount();
		},
	};
}

export function getShipperQueryResolvers(appContext: IAppContext): ShipperQueryResolvers {
	const dao: IDao = appContext.daoManager.getDao();

	return {
		readShipperByPage: async (obj, args: ShipperQueryReadShipperByPage, context, info): Promise<Shipper[]> => {
			return await dao.getShipperDao().readShipperByPage(args.start, args.limit, args.order);
		},
		readShipperByShipperId: async (obj, args: ShipperQueryReadShipperByShipperId, context, info): Promise<Shipper | null> => {
			return await dao.getShipperDao().readShipperByShipperId(args.shipperId);
		},
		readShipperByShipperIdPageAfter: async (obj, args: ShipperQueryReadShipperByShipperIdPageAfter, context, info): Promise<Shipper[]> => {
			return await dao.getShipperDao().readShipperByShipperIdPageAfter(args.shipperId, args.limit);
		},
		readShipperByShipperIdPageFrom: async (obj, args: ShipperQueryReadShipperByShipperIdPageFrom, context, info): Promise<Shipper[]> => {
			return await dao.getShipperDao().readShipperByShipperIdPageFrom(args.shipperId, args.limit);
		},
		readShipperCount: async (obj, args, context, info): Promise<number> => {
			return await dao.getShipperDao().readShipperCount();
		},
	};
}

export function getSupplierQueryResolvers(appContext: IAppContext): SupplierQueryResolvers {
	const dao: IDao = appContext.daoManager.getDao();

	return {
		readSupplierByPage: async (obj, args: SupplierQueryReadSupplierByPage, context, info): Promise<Supplier[]> => {
			return await dao.getSupplierDao().readSupplierByPage(args.start, args.limit, args.order);
		},
		readSupplierBySupplierId: async (obj, args: SupplierQueryReadSupplierBySupplierId, context, info): Promise<Supplier | null> => {
			return await dao.getSupplierDao().readSupplierBySupplierId(args.supplierId);
		},
		readSupplierBySupplierIdPageAfter: async (obj, args: SupplierQueryReadSupplierBySupplierIdPageAfter, context, info): Promise<Supplier[]> => {
			return await dao.getSupplierDao().readSupplierBySupplierIdPageAfter(args.supplierId, args.limit);
		},
		readSupplierBySupplierIdPageFrom: async (obj, args: SupplierQueryReadSupplierBySupplierIdPageFrom, context, info): Promise<Supplier[]> => {
			return await dao.getSupplierDao().readSupplierBySupplierIdPageFrom(args.supplierId, args.limit);
		},
		readSupplierCount: async (obj, args, context, info): Promise<number> => {
			return await dao.getSupplierDao().readSupplierCount();
		},
	};
}

export function getEntitySubscriptionResolvers(appContext: IAppContext): EntitySubscriptionResolvers {

	return {
		createdCategory: {
			resolve: (payload: EntitySubscriptionPayload): Category | null => {
				return payload.entity === "Category" && payload.action === SubscriptionAction.created ? payload.data as Category : null;
			}
		},
		createdCustomer: {
			resolve: (payload: EntitySubscriptionPayload): Customer | null => {
				return payload.entity === "Customer" && payload.action === SubscriptionAction.created ? payload.data as Customer : null;
			}
		},
		createdEmployee: {
			resolve: (payload: EntitySubscriptionPayload): Employee | null => {
				return payload.entity === "Employee" && payload.action === SubscriptionAction.created ? payload.data as Employee : null;
			}
		},
		createdOrderDetail: {
			resolve: (payload: EntitySubscriptionPayload): OrderDetail | null => {
				return payload.entity === "OrderDetail" && payload.action === SubscriptionAction.created ? payload.data as OrderDetail : null;
			}
		},
		createdProduct: {
			resolve: (payload: EntitySubscriptionPayload): Product | null => {
				return payload.entity === "Product" && payload.action === SubscriptionAction.created ? payload.data as Product : null;
			}
		},
		createdPurchaseOrder: {
			resolve: (payload: EntitySubscriptionPayload): PurchaseOrder | null => {
				return payload.entity === "PurchaseOrder" && payload.action === SubscriptionAction.created ? payload.data as PurchaseOrder : null;
			}
		},
		createdShipper: {
			resolve: (payload: EntitySubscriptionPayload): Shipper | null => {
				return payload.entity === "Shipper" && payload.action === SubscriptionAction.created ? payload.data as Shipper : null;
			}
		},
		createdSupplier: {
			resolve: (payload: EntitySubscriptionPayload): Supplier | null => {
				return payload.entity === "Supplier" && payload.action === SubscriptionAction.created ? payload.data as Supplier : null;
			}
		},
		deletedCategory: {
			resolve: (payload: EntitySubscriptionPayload): SubscriptionEntityDelete | null => {
				return payload.entity === "Category" && payload.action === SubscriptionAction.deleted ? payload.data as SubscriptionEntityDelete : null;
			}
		},
		deletedCustomer: {
			resolve: (payload: EntitySubscriptionPayload): SubscriptionEntityDelete | null => {
				return payload.entity === "Customer" && payload.action === SubscriptionAction.deleted ? payload.data as SubscriptionEntityDelete : null;
			}
		},
		deletedEmployee: {
			resolve: (payload: EntitySubscriptionPayload): SubscriptionEntityDelete | null => {
				return payload.entity === "Employee" && payload.action === SubscriptionAction.deleted ? payload.data as SubscriptionEntityDelete : null;
			}
		},
		deletedOrderDetail: {
			resolve: (payload: EntitySubscriptionPayload): SubscriptionEntityDelete | null => {
				return payload.entity === "OrderDetail" && payload.action === SubscriptionAction.deleted ? payload.data as SubscriptionEntityDelete : null;
			}
		},
		deletedProduct: {
			resolve: (payload: EntitySubscriptionPayload): SubscriptionEntityDelete | null => {
				return payload.entity === "Product" && payload.action === SubscriptionAction.deleted ? payload.data as SubscriptionEntityDelete : null;
			}
		},
		deletedPurchaseOrder: {
			resolve: (payload: EntitySubscriptionPayload): SubscriptionEntityDelete | null => {
				return payload.entity === "PurchaseOrder" && payload.action === SubscriptionAction.deleted ? payload.data as SubscriptionEntityDelete : null;
			}
		},
		deletedShipper: {
			resolve: (payload: EntitySubscriptionPayload): SubscriptionEntityDelete | null => {
				return payload.entity === "Shipper" && payload.action === SubscriptionAction.deleted ? payload.data as SubscriptionEntityDelete : null;
			}
		},
		deletedSupplier: {
			resolve: (payload: EntitySubscriptionPayload): SubscriptionEntityDelete | null => {
				return payload.entity === "Supplier" && payload.action === SubscriptionAction.deleted ? payload.data as SubscriptionEntityDelete : null;
			}
		},
		updatedCategory: {
			resolve: (payload: EntitySubscriptionPayload): Category | null => {
				return payload.entity === "Category" && payload.action === SubscriptionAction.updated ? payload.data as Category : null;
			}
		},
		updatedCustomer: {
			resolve: (payload: EntitySubscriptionPayload): Customer | null => {
				return payload.entity === "Customer" && payload.action === SubscriptionAction.updated ? payload.data as Customer : null;
			}
		},
		updatedEmployee: {
			resolve: (payload: EntitySubscriptionPayload): Employee | null => {
				return payload.entity === "Employee" && payload.action === SubscriptionAction.updated ? payload.data as Employee : null;
			}
		},
		updatedOrderDetail: {
			resolve: (payload: EntitySubscriptionPayload): OrderDetail | null => {
				return payload.entity === "OrderDetail" && payload.action === SubscriptionAction.updated ? payload.data as OrderDetail : null;
			}
		},
		updatedProduct: {
			resolve: (payload: EntitySubscriptionPayload): Product | null => {
				return payload.entity === "Product" && payload.action === SubscriptionAction.updated ? payload.data as Product : null;
			}
		},
		updatedPurchaseOrder: {
			resolve: (payload: EntitySubscriptionPayload): PurchaseOrder | null => {
				return payload.entity === "PurchaseOrder" && payload.action === SubscriptionAction.updated ? payload.data as PurchaseOrder : null;
			}
		},
		updatedShipper: {
			resolve: (payload: EntitySubscriptionPayload): Shipper | null => {
				return payload.entity === "Shipper" && payload.action === SubscriptionAction.updated ? payload.data as Shipper : null;
			}
		},
		updatedSupplier: {
			resolve: (payload: EntitySubscriptionPayload): Supplier | null => {
				return payload.entity === "Supplier" && payload.action === SubscriptionAction.updated ? payload.data as Supplier : null;
			}
		}
	}
}

