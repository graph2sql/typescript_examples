import { isEqual } from 'es-toolkit';

import { Category, CategoryInput, Customer, CustomerInput, Employee, EmployeeInput, OrderDetail, OrderDetailInput, Product, ProductInput, PurchaseOrder, PurchaseOrderInput, Shipper, ShipperInput, Supplier, SupplierInput } from '../model/GraphQLModel.js';
import { createCategory, createCustomer, createEmployee, createOrderDetail, createProduct, createPurchaseOrder, createShipper, createSupplier, deleteCategoryByCategoryId, deleteCustomerByCustomerId, deleteEmployeeByEmployeeId, deleteOrderDetailByOrderDetailId, deleteOrderDetailByProduct, deleteOrderDetailByPurchaseOrder, deleteProductByCategory, deleteProductByProductId, deleteProductBySupplier, deletePurchaseOrderByCustomer, deletePurchaseOrderByEmployee, deletePurchaseOrderByOrderId, deletePurchaseOrderByShipper, deleteShipperByShipperId, deleteSupplierBySupplierId, readCategoryByCategoryId, readCategoryByPage, readCategoryCount, readCustomerByCustomerId, readCustomerByPage, readCustomerCount, readEmployeeByEmployeeId, readEmployeeByPage, readEmployeeCount, readOrderDetailByOrderDetailId, readOrderDetailByPage, readOrderDetailByProductPageAfter, readOrderDetailByProductPageFrom, readOrderDetailByPurchaseOrderPageAfter, readOrderDetailByPurchaseOrderPageFrom, readOrderDetailCount, readProductByCategoryPageAfter, readProductByCategoryPageFrom, readProductByPage, readProductByProductId, readProductBySupplierPageAfter, readProductBySupplierPageFrom, readProductCount, readPurchaseOrderByCustomerPageAfter, readPurchaseOrderByCustomerPageFrom, readPurchaseOrderByEmployeePageAfter, readPurchaseOrderByEmployeePageFrom, readPurchaseOrderByOrderId, readPurchaseOrderByPage, readPurchaseOrderByShipperPageAfter, readPurchaseOrderByShipperPageFrom, readPurchaseOrderCount, readShipperByPage, readShipperByShipperId, readShipperCount, readSupplierByPage, readSupplierBySupplierId, readSupplierCount, updateCategory, updateCustomer, updateEmployee, updateOrderDetail, updateProduct, updatePurchaseOrder, updateShipper, updateSupplier } from '../client/EntityClient.js';
import { copyCategoryInput, copyCustomerInput, copyEmployeeInput, copyOrderDetailInput, copyProductInput, copyPurchaseOrderInput, copyShipperInput, copySupplierInput, createCategoryInput, createCustomerInput, createEmployeeInput, createOrderDetailInput, createProductInput, createPurchaseOrderInput, createShipperInput, createSupplierInput, randomBoolean, randomDecimal, randomFixed, randomFixedString, randomFloat, randomInteger, randomString, randomTiny } from '../test/TestData.js';

import ICategoryDao from '../server/dao/ICategoryDao.js';
import ICustomerDao from '../server/dao/ICustomerDao.js';
import IEmployeeDao from '../server/dao/IEmployeeDao.js';
import IOrderDetailDao from '../server/dao/IOrderDetailDao.js';
import IProductDao from '../server/dao/IProductDao.js';
import IPurchaseOrderDao from '../server/dao/IPurchaseOrderDao.js';
import IShipperDao from '../server/dao/IShipperDao.js';
import ISupplierDao from '../server/dao/ISupplierDao.js';


import AppContext, { IAppContext } from '../server/AppContext.js';
import { IDao } from '../server/dao/IDao.js';

const appContext: IAppContext = await AppContext.getInstance();
const dao = appContext.daoManager.getDao();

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

async function testCustomer(dao: IDao) {
	const max: number = 10;
	const customerDao: ICustomerDao = dao.getCustomerDao();
	const initialCount: number = await customerDao.readCustomerCount();
	const createdCustomer: Customer[] = [];

	for (const _ of Array(max)) {
		const customerInput: CustomerInput = createCustomerInput();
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
	}
}

async function testEmployee(dao: IDao) {
	const max: number = 10;
	const employeeDao: IEmployeeDao = dao.getEmployeeDao();
	const initialCount: number = await employeeDao.readEmployeeCount();
	const createdEmployee: Employee[] = [];

	for (const _ of Array(max)) {
		const employeeInput: EmployeeInput = createEmployeeInput();
		const employee = await employeeDao.createEmployee(employeeInput);

		createdEmployee.push(employee!);
	}

	const postCreateCount: number = await employeeDao.readEmployeeCount();

	if (!(postCreateCount >= initialCount + 1)) {
		throw new Error("Number of Employee entities should be greater than " + (initialCount + 1));
	}

	const pagedEmployee: Employee[] = await dao.getEmployeeDao().readEmployeeByPage(initialCount, 1, []);

	if (!(pagedEmployee.length > 0)) {
		throw new Error("Number of Employee entities should be greater than 0");
	}

	const foundEmployeeByEmployeeId: Employee | null = await dao.getEmployeeDao().readEmployeeByEmployeeId(createdEmployee[0].employeeId);

	if (!foundEmployeeByEmployeeId) {
		throw new Error("Cannot find Employee");
	}

	if (!isEqual(foundEmployeeByEmployeeId, createdEmployee[0])) {
		throw new Error("Cannot find Employee");
	}

	const foundEmployeePageAfterByEmployeeId: Employee[] = await dao.getEmployeeDao().readEmployeeByEmployeeIdPageAfter(createdEmployee[0].employeeId, 9);
	const filteredEmployeePageAfterByEmployeeId: Employee[] = foundEmployeePageAfterByEmployeeId.filter((entity, index) => {
		return isEqual(entity, createdEmployee[index + 1]);
	});

	if (!(filteredEmployeePageAfterByEmployeeId.length == 9)) {
		throw new Error("Cannot find Employee");
	}

	for (const [index, entity] of createdEmployee.entries()) {
		const deleted: number = await dao.getEmployeeDao().deleteEmployeeByEmployeeId(entity.employeeId);

		if (!deleted) {
			throw new Error("Cannot delete Employee");
		}
	}
}

async function testOrderDetail(dao: IDao) {
	const max: number = 10;
	const orderDetailDao: IOrderDetailDao = dao.getOrderDetailDao();
	const initialCount: number = await orderDetailDao.readOrderDetailCount();
	const createdOrderDetail: OrderDetail[] = [];
	let createdCategoryHierarchy: Category[] = [];
	let createdSupplierHierarchy: Supplier[] = [];
	let createdProductHierarchy: Product[] = [];
	let createdCustomerHierarchy: Customer[] = [];
	let createdEmployeeHierarchy: Employee[] = [];
	let createdShipperHierarchy: Shipper[] = [];
	let createdPurchaseOrderHierarchy: PurchaseOrder[] = [];

	for (const _ of Array(max)) {
		const categoryInput: CategoryInput = createCategoryInput();
		const createdCategory: Category | null = await dao.getCategoryDao().createCategory(categoryInput);

		if (!createdCategory) {
			throw new Error("Cannot create Category");
		}

		createdCategoryHierarchy.push(createdCategory);

		const supplierInput: SupplierInput = createSupplierInput(false);
		const createdSupplier: Supplier | null = await dao.getSupplierDao().createSupplier(supplierInput);

		if (!createdSupplier) {
			throw new Error("Cannot create Supplier");
		}

		createdSupplierHierarchy.push(createdSupplier);

		const productInput: ProductInput = createProductInput();

		productInput.category.categoryId = createdCategory.categoryId;
		productInput.supplier.supplierId = createdSupplier.supplierId;

		const createdProduct: Product | null = await dao.getProductDao().createProduct(productInput);

		if (!createdProduct) {
			throw new Error("Cannot create Product");
		}

		createdProductHierarchy.push(createdProduct);

		const customerInput: CustomerInput = createCustomerInput();
		const createdCustomer: Customer | null = await dao.getCustomerDao().createCustomer(customerInput);

		if (!createdCustomer) {
			throw new Error("Cannot create Customer");
		}

		createdCustomerHierarchy.push(createdCustomer);

		const employeeInput: EmployeeInput = createEmployeeInput();
		const createdEmployee: Employee | null = await dao.getEmployeeDao().createEmployee(employeeInput);

		if (!createdEmployee) {
			throw new Error("Cannot create Employee");
		}

		createdEmployeeHierarchy.push(createdEmployee);

		const shipperInput: ShipperInput = createShipperInput();
		const createdShipper: Shipper | null = await dao.getShipperDao().createShipper(shipperInput);

		if (!createdShipper) {
			throw new Error("Cannot create Shipper");
		}

		createdShipperHierarchy.push(createdShipper);

		const purchaseOrderInput: PurchaseOrderInput = createPurchaseOrderInput(false);

		purchaseOrderInput.customer.customerId = createdCustomer.customerId;
		purchaseOrderInput.employee.employeeId = createdEmployee.employeeId;
		purchaseOrderInput.shipper.shipperId = createdShipper.shipperId;

		const createdPurchaseOrder: PurchaseOrder | null = await dao.getPurchaseOrderDao().createPurchaseOrder(purchaseOrderInput);

		if (!createdPurchaseOrder) {
			throw new Error("Cannot create PurchaseOrder");
		}

		createdPurchaseOrderHierarchy.push(createdPurchaseOrder);

		const orderDetailInput: OrderDetailInput = createOrderDetailInput();

		orderDetailInput.product.productId = createdProduct.productId;
		orderDetailInput.purchaseOrder.orderId = createdPurchaseOrder.orderId;

		const orderDetail = await orderDetailDao.createOrderDetail(orderDetailInput);

		createdOrderDetail.push(orderDetail!);
	}

	const postCreateCount: number = await orderDetailDao.readOrderDetailCount();

	if (!(postCreateCount >= initialCount + 1)) {
		throw new Error("Number of OrderDetail entities should be greater than " + (initialCount + 1));
	}

	const pagedOrderDetail: OrderDetail[] = await dao.getOrderDetailDao().readOrderDetailByPage(initialCount, 1, []);

	if (!(pagedOrderDetail.length > 0)) {
		throw new Error("Number of OrderDetail entities should be greater than 0");
	}

	const foundOrderDetailByOrderDetailId: OrderDetail | null = await dao.getOrderDetailDao().readOrderDetailByOrderDetailId(createdOrderDetail[0].orderDetailId);

	if (!foundOrderDetailByOrderDetailId) {
		throw new Error("Cannot find OrderDetail");
	}

	if (!isEqual(foundOrderDetailByOrderDetailId, createdOrderDetail[0])) {
		throw new Error("Cannot find OrderDetail");
	}

	const foundOrderDetailPageFromByProduct: OrderDetail[] = await dao.getOrderDetailDao().readOrderDetailByProductPageFrom({ productId: createdOrderDetail[0].product.productId }, 1);
	const filteredOrderDetailPageFromByProduct: OrderDetail[] = foundOrderDetailPageFromByProduct.filter(entity => {
		return isEqual(entity, createdOrderDetail[0]);
	});

	if (!(filteredOrderDetailPageFromByProduct.length == 1)) {
		throw new Error("Cannot find OrderDetail");
	}

	const foundOrderDetailPageFromByPurchaseOrder: OrderDetail[] = await dao.getOrderDetailDao().readOrderDetailByPurchaseOrderPageFrom({ orderId: createdOrderDetail[0].purchaseOrder.orderId }, 1);
	const filteredOrderDetailPageFromByPurchaseOrder: OrderDetail[] = foundOrderDetailPageFromByPurchaseOrder.filter(entity => {
		return isEqual(entity, createdOrderDetail[0]);
	});

	if (!(filteredOrderDetailPageFromByPurchaseOrder.length == 1)) {
		throw new Error("Cannot find OrderDetail");
	}

	const foundOrderDetailPageAfterByOrderDetailId: OrderDetail[] = await dao.getOrderDetailDao().readOrderDetailByOrderDetailIdPageAfter(createdOrderDetail[0].orderDetailId, 9);
	const filteredOrderDetailPageAfterByOrderDetailId: OrderDetail[] = foundOrderDetailPageAfterByOrderDetailId.filter((entity, index) => {
		return isEqual(entity, createdOrderDetail[index + 1]);
	});

	if (!(filteredOrderDetailPageAfterByOrderDetailId.length == 9)) {
		throw new Error("Cannot find OrderDetail");
	}

	for (const [index, entity] of createdOrderDetail.entries()) {
		const deleted: number = await dao.getOrderDetailDao().deleteOrderDetailByOrderDetailId(entity.orderDetailId);

		if (!deleted) {
			throw new Error("Cannot delete OrderDetail");
		}

		await dao.getCategoryDao().deleteCategoryByCategoryId(createdCategoryHierarchy[index].categoryId);
		await dao.getSupplierDao().deleteSupplierBySupplierId(createdSupplierHierarchy[index].supplierId);
		await dao.getProductDao().deleteProductByProductId(createdProductHierarchy[index].productId);
		await dao.getCustomerDao().deleteCustomerByCustomerId(createdCustomerHierarchy[index].customerId);
		await dao.getEmployeeDao().deleteEmployeeByEmployeeId(createdEmployeeHierarchy[index].employeeId);
		await dao.getShipperDao().deleteShipperByShipperId(createdShipperHierarchy[index].shipperId);
		await dao.getPurchaseOrderDao().deletePurchaseOrderByOrderId(createdPurchaseOrderHierarchy[index].orderId);
	}
}

async function testProduct(dao: IDao) {
	const max: number = 10;
	const productDao: IProductDao = dao.getProductDao();
	const initialCount: number = await productDao.readProductCount();
	const createdProduct: Product[] = [];
	let createdCategoryHierarchy: Category[] = [];
	let createdSupplierHierarchy: Supplier[] = [];

	for (const _ of Array(max)) {
		const categoryInput: CategoryInput = createCategoryInput();
		const createdCategory: Category | null = await dao.getCategoryDao().createCategory(categoryInput);

		if (!createdCategory) {
			throw new Error("Cannot create Category");
		}

		createdCategoryHierarchy.push(createdCategory);

		const supplierInput: SupplierInput = createSupplierInput(false);
		const createdSupplier: Supplier | null = await dao.getSupplierDao().createSupplier(supplierInput);

		if (!createdSupplier) {
			throw new Error("Cannot create Supplier");
		}

		createdSupplierHierarchy.push(createdSupplier);

		const productInput: ProductInput = createProductInput();

		productInput.category.categoryId = createdCategory.categoryId;
		productInput.supplier.supplierId = createdSupplier.supplierId;

		const product = await productDao.createProduct(productInput);

		createdProduct.push(product!);
	}

	const postCreateCount: number = await productDao.readProductCount();

	if (!(postCreateCount >= initialCount + 1)) {
		throw new Error("Number of Product entities should be greater than " + (initialCount + 1));
	}

	const pagedProduct: Product[] = await dao.getProductDao().readProductByPage(initialCount, 1, []);

	if (!(pagedProduct.length > 0)) {
		throw new Error("Number of Product entities should be greater than 0");
	}

	const foundProductByProductId: Product | null = await dao.getProductDao().readProductByProductId(createdProduct[0].productId);

	if (!foundProductByProductId) {
		throw new Error("Cannot find Product");
	}

	if (!isEqual(foundProductByProductId, createdProduct[0])) {
		throw new Error("Cannot find Product");
	}

	const foundProductPageFromByCategory: Product[] = await dao.getProductDao().readProductByCategoryPageFrom({ categoryId: createdProduct[0].category.categoryId }, 1);
	const filteredProductPageFromByCategory: Product[] = foundProductPageFromByCategory.filter(entity => {
		return isEqual(entity, createdProduct[0]);
	});

	if (!(filteredProductPageFromByCategory.length == 1)) {
		throw new Error("Cannot find Product");
	}

	const foundProductPageFromBySupplier: Product[] = await dao.getProductDao().readProductBySupplierPageFrom({ supplierId: createdProduct[0].supplier.supplierId }, 1);
	const filteredProductPageFromBySupplier: Product[] = foundProductPageFromBySupplier.filter(entity => {
		return isEqual(entity, createdProduct[0]);
	});

	if (!(filteredProductPageFromBySupplier.length == 1)) {
		throw new Error("Cannot find Product");
	}

	const foundProductPageAfterByProductId: Product[] = await dao.getProductDao().readProductByProductIdPageAfter(createdProduct[0].productId, 9);
	const filteredProductPageAfterByProductId: Product[] = foundProductPageAfterByProductId.filter((entity, index) => {
		return isEqual(entity, createdProduct[index + 1]);
	});

	if (!(filteredProductPageAfterByProductId.length == 9)) {
		throw new Error("Cannot find Product");
	}

	for (const [index, entity] of createdProduct.entries()) {
		const deleted: number = await dao.getProductDao().deleteProductByProductId(entity.productId);

		if (!deleted) {
			throw new Error("Cannot delete Product");
		}

		await dao.getCategoryDao().deleteCategoryByCategoryId(createdCategoryHierarchy[index].categoryId);
		await dao.getSupplierDao().deleteSupplierBySupplierId(createdSupplierHierarchy[index].supplierId);
	}
}

async function testPurchaseOrder(dao: IDao) {
	const max: number = 10;
	const purchaseOrderDao: IPurchaseOrderDao = dao.getPurchaseOrderDao();
	const initialCount: number = await purchaseOrderDao.readPurchaseOrderCount();
	const createdPurchaseOrder: PurchaseOrder[] = [];
	let createdCategoryHierarchy: Category[] = [];
	let createdSupplierHierarchy: Supplier[] = [];
	let createdProductHierarchy: Product[] = [];
	let createdCustomerHierarchy: Customer[] = [];
	let createdEmployeeHierarchy: Employee[] = [];
	let createdShipperHierarchy: Shipper[] = [];

	for (const _ of Array(max)) {
		const categoryInput: CategoryInput = createCategoryInput();
		const createdCategory: Category | null = await dao.getCategoryDao().createCategory(categoryInput);

		if (!createdCategory) {
			throw new Error("Cannot create Category");
		}

		createdCategoryHierarchy.push(createdCategory);

		const supplierInput: SupplierInput = createSupplierInput(false);
		const createdSupplier: Supplier | null = await dao.getSupplierDao().createSupplier(supplierInput);

		if (!createdSupplier) {
			throw new Error("Cannot create Supplier");
		}

		createdSupplierHierarchy.push(createdSupplier);

		const productInput: ProductInput = createProductInput();

		productInput.category.categoryId = createdCategory.categoryId;
		productInput.supplier.supplierId = createdSupplier.supplierId;

		const createdProduct: Product | null = await dao.getProductDao().createProduct(productInput);

		if (!createdProduct) {
			throw new Error("Cannot create Product");
		}

		createdProductHierarchy.push(createdProduct);

		const customerInput: CustomerInput = createCustomerInput();
		const createdCustomer: Customer | null = await dao.getCustomerDao().createCustomer(customerInput);

		if (!createdCustomer) {
			throw new Error("Cannot create Customer");
		}

		createdCustomerHierarchy.push(createdCustomer);

		const employeeInput: EmployeeInput = createEmployeeInput();
		const createdEmployee: Employee | null = await dao.getEmployeeDao().createEmployee(employeeInput);

		if (!createdEmployee) {
			throw new Error("Cannot create Employee");
		}

		createdEmployeeHierarchy.push(createdEmployee);

		const shipperInput: ShipperInput = createShipperInput();
		const createdShipper: Shipper | null = await dao.getShipperDao().createShipper(shipperInput);

		if (!createdShipper) {
			throw new Error("Cannot create Shipper");
		}

		createdShipperHierarchy.push(createdShipper);

		const purchaseOrderInput: PurchaseOrderInput = createPurchaseOrderInput(true);

		purchaseOrderInput.orderDetail[0].product.productId = createdProduct.productId;
		purchaseOrderInput.customer.customerId = createdCustomer.customerId;
		purchaseOrderInput.employee.employeeId = createdEmployee.employeeId;
		purchaseOrderInput.shipper.shipperId = createdShipper.shipperId;

		const purchaseOrder = await purchaseOrderDao.createPurchaseOrder(purchaseOrderInput);

		createdPurchaseOrder.push(purchaseOrder!);
	}

	const postCreateCount: number = await purchaseOrderDao.readPurchaseOrderCount();

	if (!(postCreateCount >= initialCount + 1)) {
		throw new Error("Number of PurchaseOrder entities should be greater than " + (initialCount + 1));
	}

	const pagedPurchaseOrder: PurchaseOrder[] = await dao.getPurchaseOrderDao().readPurchaseOrderByPage(initialCount, 1, []);

	if (!(pagedPurchaseOrder.length > 0)) {
		throw new Error("Number of PurchaseOrder entities should be greater than 0");
	}

	const foundPurchaseOrderByOrderId: PurchaseOrder | null = await dao.getPurchaseOrderDao().readPurchaseOrderByOrderId(createdPurchaseOrder[0].orderId);

	if (!foundPurchaseOrderByOrderId) {
		throw new Error("Cannot find PurchaseOrder");
	}

	if (!isEqual(foundPurchaseOrderByOrderId, createdPurchaseOrder[0])) {
		throw new Error("Cannot find PurchaseOrder");
	}

	const foundPurchaseOrderPageFromByCustomer: PurchaseOrder[] = await dao.getPurchaseOrderDao().readPurchaseOrderByCustomerPageFrom({ customerId: createdPurchaseOrder[0].customer.customerId }, 1);
	const filteredPurchaseOrderPageFromByCustomer: PurchaseOrder[] = foundPurchaseOrderPageFromByCustomer.filter(entity => {
		return isEqual(entity, createdPurchaseOrder[0]);
	});

	if (!(filteredPurchaseOrderPageFromByCustomer.length == 1)) {
		throw new Error("Cannot find PurchaseOrder");
	}

	const foundPurchaseOrderPageFromByEmployee: PurchaseOrder[] = await dao.getPurchaseOrderDao().readPurchaseOrderByEmployeePageFrom({ employeeId: createdPurchaseOrder[0].employee.employeeId }, 1);
	const filteredPurchaseOrderPageFromByEmployee: PurchaseOrder[] = foundPurchaseOrderPageFromByEmployee.filter(entity => {
		return isEqual(entity, createdPurchaseOrder[0]);
	});

	if (!(filteredPurchaseOrderPageFromByEmployee.length == 1)) {
		throw new Error("Cannot find PurchaseOrder");
	}

	const foundPurchaseOrderPageFromByShipper: PurchaseOrder[] = await dao.getPurchaseOrderDao().readPurchaseOrderByShipperPageFrom({ shipperId: createdPurchaseOrder[0].shipper.shipperId }, 1);
	const filteredPurchaseOrderPageFromByShipper: PurchaseOrder[] = foundPurchaseOrderPageFromByShipper.filter(entity => {
		return isEqual(entity, createdPurchaseOrder[0]);
	});

	if (!(filteredPurchaseOrderPageFromByShipper.length == 1)) {
		throw new Error("Cannot find PurchaseOrder");
	}

	const foundPurchaseOrderPageAfterByOrderId: PurchaseOrder[] = await dao.getPurchaseOrderDao().readPurchaseOrderByOrderIdPageAfter(createdPurchaseOrder[0].orderId, 9);
	const filteredPurchaseOrderPageAfterByOrderId: PurchaseOrder[] = foundPurchaseOrderPageAfterByOrderId.filter((entity, index) => {
		return isEqual(entity, createdPurchaseOrder[index + 1]);
	});

	if (!(filteredPurchaseOrderPageAfterByOrderId.length == 9)) {
		throw new Error("Cannot find PurchaseOrder");
	}

	for (const [index, entity] of createdPurchaseOrder.entries()) {
		const deleted: number = await dao.getPurchaseOrderDao().deletePurchaseOrderByOrderId(entity.orderId);

		if (!deleted) {
			throw new Error("Cannot delete PurchaseOrder");
		}

		await dao.getCategoryDao().deleteCategoryByCategoryId(createdCategoryHierarchy[index].categoryId);
		await dao.getSupplierDao().deleteSupplierBySupplierId(createdSupplierHierarchy[index].supplierId);
		await dao.getProductDao().deleteProductByProductId(createdProductHierarchy[index].productId);
		await dao.getCustomerDao().deleteCustomerByCustomerId(createdCustomerHierarchy[index].customerId);
		await dao.getEmployeeDao().deleteEmployeeByEmployeeId(createdEmployeeHierarchy[index].employeeId);
		await dao.getShipperDao().deleteShipperByShipperId(createdShipperHierarchy[index].shipperId);
	}
}

async function testShipper(dao: IDao) {
	const max: number = 10;
	const shipperDao: IShipperDao = dao.getShipperDao();
	const initialCount: number = await shipperDao.readShipperCount();
	const createdShipper: Shipper[] = [];

	for (const _ of Array(max)) {
		const shipperInput: ShipperInput = createShipperInput();
		const shipper = await shipperDao.createShipper(shipperInput);

		createdShipper.push(shipper!);
	}

	const postCreateCount: number = await shipperDao.readShipperCount();

	if (!(postCreateCount >= initialCount + 1)) {
		throw new Error("Number of Shipper entities should be greater than " + (initialCount + 1));
	}

	const pagedShipper: Shipper[] = await dao.getShipperDao().readShipperByPage(initialCount, 1, []);

	if (!(pagedShipper.length > 0)) {
		throw new Error("Number of Shipper entities should be greater than 0");
	}

	const foundShipperByShipperId: Shipper | null = await dao.getShipperDao().readShipperByShipperId(createdShipper[0].shipperId);

	if (!foundShipperByShipperId) {
		throw new Error("Cannot find Shipper");
	}

	if (!isEqual(foundShipperByShipperId, createdShipper[0])) {
		throw new Error("Cannot find Shipper");
	}

	const foundShipperPageAfterByShipperId: Shipper[] = await dao.getShipperDao().readShipperByShipperIdPageAfter(createdShipper[0].shipperId, 9);
	const filteredShipperPageAfterByShipperId: Shipper[] = foundShipperPageAfterByShipperId.filter((entity, index) => {
		return isEqual(entity, createdShipper[index + 1]);
	});

	if (!(filteredShipperPageAfterByShipperId.length == 9)) {
		throw new Error("Cannot find Shipper");
	}

	for (const [index, entity] of createdShipper.entries()) {
		const deleted: number = await dao.getShipperDao().deleteShipperByShipperId(entity.shipperId);

		if (!deleted) {
			throw new Error("Cannot delete Shipper");
		}
	}
}

async function testSupplier(dao: IDao) {
	const max: number = 10;
	const supplierDao: ISupplierDao = dao.getSupplierDao();
	const initialCount: number = await supplierDao.readSupplierCount();
	const createdSupplier: Supplier[] = [];
	let createdCategoryHierarchy: Category[] = [];

	for (const _ of Array(max)) {
		const categoryInput: CategoryInput = createCategoryInput();
		const createdCategory: Category | null = await dao.getCategoryDao().createCategory(categoryInput);

		if (!createdCategory) {
			throw new Error("Cannot create Category");
		}

		createdCategoryHierarchy.push(createdCategory);

		const supplierInput: SupplierInput = createSupplierInput(true);

		supplierInput.product[0].category.categoryId = createdCategory.categoryId;

		const supplier = await supplierDao.createSupplier(supplierInput);

		createdSupplier.push(supplier!);
	}

	const postCreateCount: number = await supplierDao.readSupplierCount();

	if (!(postCreateCount >= initialCount + 1)) {
		throw new Error("Number of Supplier entities should be greater than " + (initialCount + 1));
	}

	const pagedSupplier: Supplier[] = await dao.getSupplierDao().readSupplierByPage(initialCount, 1, []);

	if (!(pagedSupplier.length > 0)) {
		throw new Error("Number of Supplier entities should be greater than 0");
	}

	const foundSupplierBySupplierId: Supplier | null = await dao.getSupplierDao().readSupplierBySupplierId(createdSupplier[0].supplierId);

	if (!foundSupplierBySupplierId) {
		throw new Error("Cannot find Supplier");
	}

	if (!isEqual(foundSupplierBySupplierId, createdSupplier[0])) {
		throw new Error("Cannot find Supplier");
	}

	const foundSupplierPageAfterBySupplierId: Supplier[] = await dao.getSupplierDao().readSupplierBySupplierIdPageAfter(createdSupplier[0].supplierId, 9);
	const filteredSupplierPageAfterBySupplierId: Supplier[] = foundSupplierPageAfterBySupplierId.filter((entity, index) => {
		return isEqual(entity, createdSupplier[index + 1]);
	});

	if (!(filteredSupplierPageAfterBySupplierId.length == 9)) {
		throw new Error("Cannot find Supplier");
	}

	for (const [index, entity] of createdSupplier.entries()) {
		const deleted: number = await dao.getSupplierDao().deleteSupplierBySupplierId(entity.supplierId);

		if (!deleted) {
			throw new Error("Cannot delete Supplier");
		}

		await dao.getCategoryDao().deleteCategoryByCategoryId(createdCategoryHierarchy[index].categoryId);
	}
}

type DAOFunction = (dao: IDao) => Promise<void>;

const daoFunctions: DAOFunction[] = [
	testCategory,
	testCustomer,
	testEmployee,
	testOrderDetail,
	testProduct,
	testPurchaseOrder,
	testShipper,
	testSupplier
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

	changeCategory.categoryName = randomFixedString(25);
	changeCategory.description = randomFixedString(255);

	const updatedCategory: Category | undefined = await updateCategory(url, changeCategory, []);

	if (!updatedCategory) {
		throw new Error("Cannot update Category");
	}

	const deleted: boolean = await deleteCategoryByCategoryId(url, createdCategory.categoryId, []);

	if (!deleted) {
		throw new Error("Cannot delete Category");
	}
}

async function testCustomerByCustomerId(url: string) {
	const initialCount: number = await readCustomerCount(url, []);
	const customerInput: CustomerInput = createCustomerInput();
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

	changeCustomer.customerName = randomFixedString(50);
	changeCustomer.contactName = randomFixedString(50);
	changeCustomer.address = randomFixedString(50);
	changeCustomer.city = randomFixedString(20);
	changeCustomer.postalCode = randomFixedString(10);
	changeCustomer.country = randomFixedString(15);

	const updatedCustomer: Customer | undefined = await updateCustomer(url, changeCustomer, []);

	if (!updatedCustomer) {
		throw new Error("Cannot update Customer");
	}

	const deleted: boolean = await deleteCustomerByCustomerId(url, createdCustomer.customerId, []);

	if (!deleted) {
		throw new Error("Cannot delete Customer");
	}
}

async function testEmployeeByEmployeeId(url: string) {
	const initialCount: number = await readEmployeeCount(url, []);
	const employeeInput: EmployeeInput = createEmployeeInput();
	const createdEmployee: Employee | undefined = await createEmployee(url, employeeInput, []);

	if (!createdEmployee) {
		throw new Error("Cannot create Employee");
	}

	const postCreateCount: number = await readEmployeeCount(url, []);

	if (!(postCreateCount >= initialCount + 1)) {
		throw new Error("Number of Employee entities should be greater than " + (initialCount + 1));
	}

	const pagedEmployee: Employee[] = await readEmployeeByPage(url, initialCount, 1, [], []);

	if (!(pagedEmployee.length > 0)) {
		throw new Error("Number of Employee entities should be greater than 0");
	}

	const foundEmployeeByEmployeeId: Employee | undefined = await readEmployeeByEmployeeId(url, createdEmployee.employeeId, []);

	if (!foundEmployeeByEmployeeId) {
		throw new Error("Cannot find Employee");
	}

	if (!isEqual(foundEmployeeByEmployeeId, createdEmployee)) {
		throw new Error("Cannot find Employee");
	}

	const changeEmployee: EmployeeInput = copyEmployeeInput(createdEmployee);

	changeEmployee.lastName = randomFixedString(15);
	changeEmployee.firstName = randomFixedString(15);
	changeEmployee.photo = randomFixedString(25);
	changeEmployee.notes = randomFixedString(1024);

	const updatedEmployee: Employee | undefined = await updateEmployee(url, changeEmployee, []);

	if (!updatedEmployee) {
		throw new Error("Cannot update Employee");
	}

	const deleted: boolean = await deleteEmployeeByEmployeeId(url, createdEmployee.employeeId, []);

	if (!deleted) {
		throw new Error("Cannot delete Employee");
	}
}

async function testOrderDetailByOrderDetailId(url: string) {
	const initialCount: number = await readOrderDetailCount(url, []);
	const categoryInput: CategoryInput = createCategoryInput();
	const createdCategory: Category | undefined = await createCategory(url, categoryInput, []);

	if (!createdCategory) {
		throw new Error("Cannot create Category");
	}

	const supplierInput: SupplierInput = createSupplierInput(false);
	const createdSupplier: Supplier | undefined = await createSupplier(url, supplierInput, []);

	if (!createdSupplier) {
		throw new Error("Cannot create Supplier");
	}

	const productInput: ProductInput = createProductInput();

	productInput.category.categoryId = createdCategory.categoryId;
	productInput.supplier.supplierId = createdSupplier.supplierId;

	const createdProduct: Product | undefined = await createProduct(url, productInput, []);

	if (!createdProduct) {
		throw new Error("Cannot create Product");
	}

	const customerInput: CustomerInput = createCustomerInput();
	const createdCustomer: Customer | undefined = await createCustomer(url, customerInput, []);

	if (!createdCustomer) {
		throw new Error("Cannot create Customer");
	}

	const employeeInput: EmployeeInput = createEmployeeInput();
	const createdEmployee: Employee | undefined = await createEmployee(url, employeeInput, []);

	if (!createdEmployee) {
		throw new Error("Cannot create Employee");
	}

	const shipperInput: ShipperInput = createShipperInput();
	const createdShipper: Shipper | undefined = await createShipper(url, shipperInput, []);

	if (!createdShipper) {
		throw new Error("Cannot create Shipper");
	}

	const purchaseOrderInput: PurchaseOrderInput = createPurchaseOrderInput(false);

	purchaseOrderInput.customer.customerId = createdCustomer.customerId;
	purchaseOrderInput.employee.employeeId = createdEmployee.employeeId;
	purchaseOrderInput.shipper.shipperId = createdShipper.shipperId;

	const createdPurchaseOrder: PurchaseOrder | undefined = await createPurchaseOrder(url, purchaseOrderInput, []);

	if (!createdPurchaseOrder) {
		throw new Error("Cannot create PurchaseOrder");
	}

	const orderDetailInput: OrderDetailInput = createOrderDetailInput();

	orderDetailInput.product.productId = createdProduct.productId;
	orderDetailInput.purchaseOrder.orderId = createdPurchaseOrder.orderId;

	const createdOrderDetail: OrderDetail | undefined = await createOrderDetail(url, orderDetailInput, []);

	if (!createdOrderDetail) {
		throw new Error("Cannot create OrderDetail");
	}

	const postCreateCount: number = await readOrderDetailCount(url, []);

	if (!(postCreateCount >= initialCount + 1)) {
		throw new Error("Number of OrderDetail entities should be greater than " + (initialCount + 1));
	}

	const pagedOrderDetail: OrderDetail[] = await readOrderDetailByPage(url, initialCount, 1, [], []);

	if (!(pagedOrderDetail.length > 0)) {
		throw new Error("Number of OrderDetail entities should be greater than 0");
	}

	const foundOrderDetailByOrderDetailId: OrderDetail | undefined = await readOrderDetailByOrderDetailId(url, createdOrderDetail.orderDetailId, []);

	if (!foundOrderDetailByOrderDetailId) {
		throw new Error("Cannot find OrderDetail");
	}

	if (!isEqual(foundOrderDetailByOrderDetailId, createdOrderDetail)) {
		throw new Error("Cannot find OrderDetail");
	}

	const changeOrderDetail: OrderDetailInput = copyOrderDetailInput(createdOrderDetail);

	changeOrderDetail.quantity = randomInteger();

	const updatedOrderDetail: OrderDetail | undefined = await updateOrderDetail(url, changeOrderDetail, []);

	if (!updatedOrderDetail) {
		throw new Error("Cannot update OrderDetail");
	}

	const deleted: boolean = await deleteOrderDetailByOrderDetailId(url, createdOrderDetail.orderDetailId, []);

	if (!deleted) {
		throw new Error("Cannot delete OrderDetail");
	}

	await deletePurchaseOrderByOrderId(url, createdPurchaseOrder.orderId, []);
	await deleteShipperByShipperId(url, createdShipper.shipperId, []);
	await deleteEmployeeByEmployeeId(url, createdEmployee.employeeId, []);
	await deleteCustomerByCustomerId(url, createdCustomer.customerId, []);
	await deleteProductByProductId(url, createdProduct.productId, []);
	await deleteSupplierBySupplierId(url, createdSupplier.supplierId, []);
	await deleteCategoryByCategoryId(url, createdCategory.categoryId, []);
}

async function testOrderDetailByProduct(url: string) {
	const initialCount: number = await readOrderDetailCount(url, []);
	const categoryInput: CategoryInput = createCategoryInput();
	const createdCategory: Category | undefined = await createCategory(url, categoryInput, []);

	if (!createdCategory) {
		throw new Error("Cannot create Category");
	}

	const supplierInput: SupplierInput = createSupplierInput(false);
	const createdSupplier: Supplier | undefined = await createSupplier(url, supplierInput, []);

	if (!createdSupplier) {
		throw new Error("Cannot create Supplier");
	}

	const productInput: ProductInput = createProductInput();

	productInput.category.categoryId = createdCategory.categoryId;
	productInput.supplier.supplierId = createdSupplier.supplierId;

	const createdProduct: Product | undefined = await createProduct(url, productInput, []);

	if (!createdProduct) {
		throw new Error("Cannot create Product");
	}

	const customerInput: CustomerInput = createCustomerInput();
	const createdCustomer: Customer | undefined = await createCustomer(url, customerInput, []);

	if (!createdCustomer) {
		throw new Error("Cannot create Customer");
	}

	const employeeInput: EmployeeInput = createEmployeeInput();
	const createdEmployee: Employee | undefined = await createEmployee(url, employeeInput, []);

	if (!createdEmployee) {
		throw new Error("Cannot create Employee");
	}

	const shipperInput: ShipperInput = createShipperInput();
	const createdShipper: Shipper | undefined = await createShipper(url, shipperInput, []);

	if (!createdShipper) {
		throw new Error("Cannot create Shipper");
	}

	const purchaseOrderInput: PurchaseOrderInput = createPurchaseOrderInput(false);

	purchaseOrderInput.customer.customerId = createdCustomer.customerId;
	purchaseOrderInput.employee.employeeId = createdEmployee.employeeId;
	purchaseOrderInput.shipper.shipperId = createdShipper.shipperId;

	const createdPurchaseOrder: PurchaseOrder | undefined = await createPurchaseOrder(url, purchaseOrderInput, []);

	if (!createdPurchaseOrder) {
		throw new Error("Cannot create PurchaseOrder");
	}

	const orderDetailInput: OrderDetailInput = createOrderDetailInput();

	orderDetailInput.product.productId = createdProduct.productId;
	orderDetailInput.purchaseOrder.orderId = createdPurchaseOrder.orderId;

	const createdOrderDetail: OrderDetail | undefined = await createOrderDetail(url, orderDetailInput, []);

	if (!createdOrderDetail) {
		throw new Error("Cannot create OrderDetail");
	}

	const postCreateCount: number = await readOrderDetailCount(url, []);

	if (!(postCreateCount >= initialCount + 1)) {
		throw new Error("Number of OrderDetail entities should be greater than " + (initialCount + 1));
	}

	const pagedOrderDetail: OrderDetail[] = await readOrderDetailByPage(url, initialCount, 1, [], []);

	if (!(pagedOrderDetail.length > 0)) {
		throw new Error("Number of OrderDetail entities should be greater than 0");
	}

	const foundOrderDetailPageFromByProduct: OrderDetail[] = await readOrderDetailByProductPageFrom(url, { productId: createdOrderDetail.product.productId }, 1, []);
	const filteredOrderDetailPageFromByProduct: OrderDetail[] = foundOrderDetailPageFromByProduct.filter(entity => {
		return isEqual(entity, createdOrderDetail);
	});

	if (!(filteredOrderDetailPageFromByProduct.length == 1)) {
		throw new Error("Cannot find OrderDetail");
	}

	const changeOrderDetail: OrderDetailInput = copyOrderDetailInput(createdOrderDetail);

	changeOrderDetail.quantity = randomInteger();

	const updatedOrderDetail: OrderDetail | undefined = await updateOrderDetail(url, changeOrderDetail, []);

	if (!updatedOrderDetail) {
		throw new Error("Cannot update OrderDetail");
	}

	const deleted: boolean = await deleteOrderDetailByProduct(url, { productId: createdOrderDetail.product.productId }, []);

	if (!deleted) {
		throw new Error("Cannot delete OrderDetail");
	}

	await deletePurchaseOrderByOrderId(url, createdPurchaseOrder.orderId, []);
	await deleteShipperByShipperId(url, createdShipper.shipperId, []);
	await deleteEmployeeByEmployeeId(url, createdEmployee.employeeId, []);
	await deleteCustomerByCustomerId(url, createdCustomer.customerId, []);
	await deleteProductByProductId(url, createdProduct.productId, []);
	await deleteSupplierBySupplierId(url, createdSupplier.supplierId, []);
	await deleteCategoryByCategoryId(url, createdCategory.categoryId, []);
}

async function testOrderDetailByPurchaseOrder(url: string) {
	const initialCount: number = await readOrderDetailCount(url, []);
	const categoryInput: CategoryInput = createCategoryInput();
	const createdCategory: Category | undefined = await createCategory(url, categoryInput, []);

	if (!createdCategory) {
		throw new Error("Cannot create Category");
	}

	const supplierInput: SupplierInput = createSupplierInput(false);
	const createdSupplier: Supplier | undefined = await createSupplier(url, supplierInput, []);

	if (!createdSupplier) {
		throw new Error("Cannot create Supplier");
	}

	const productInput: ProductInput = createProductInput();

	productInput.category.categoryId = createdCategory.categoryId;
	productInput.supplier.supplierId = createdSupplier.supplierId;

	const createdProduct: Product | undefined = await createProduct(url, productInput, []);

	if (!createdProduct) {
		throw new Error("Cannot create Product");
	}

	const customerInput: CustomerInput = createCustomerInput();
	const createdCustomer: Customer | undefined = await createCustomer(url, customerInput, []);

	if (!createdCustomer) {
		throw new Error("Cannot create Customer");
	}

	const employeeInput: EmployeeInput = createEmployeeInput();
	const createdEmployee: Employee | undefined = await createEmployee(url, employeeInput, []);

	if (!createdEmployee) {
		throw new Error("Cannot create Employee");
	}

	const shipperInput: ShipperInput = createShipperInput();
	const createdShipper: Shipper | undefined = await createShipper(url, shipperInput, []);

	if (!createdShipper) {
		throw new Error("Cannot create Shipper");
	}

	const purchaseOrderInput: PurchaseOrderInput = createPurchaseOrderInput(false);

	purchaseOrderInput.customer.customerId = createdCustomer.customerId;
	purchaseOrderInput.employee.employeeId = createdEmployee.employeeId;
	purchaseOrderInput.shipper.shipperId = createdShipper.shipperId;

	const createdPurchaseOrder: PurchaseOrder | undefined = await createPurchaseOrder(url, purchaseOrderInput, []);

	if (!createdPurchaseOrder) {
		throw new Error("Cannot create PurchaseOrder");
	}

	const orderDetailInput: OrderDetailInput = createOrderDetailInput();

	orderDetailInput.product.productId = createdProduct.productId;
	orderDetailInput.purchaseOrder.orderId = createdPurchaseOrder.orderId;

	const createdOrderDetail: OrderDetail | undefined = await createOrderDetail(url, orderDetailInput, []);

	if (!createdOrderDetail) {
		throw new Error("Cannot create OrderDetail");
	}

	const postCreateCount: number = await readOrderDetailCount(url, []);

	if (!(postCreateCount >= initialCount + 1)) {
		throw new Error("Number of OrderDetail entities should be greater than " + (initialCount + 1));
	}

	const pagedOrderDetail: OrderDetail[] = await readOrderDetailByPage(url, initialCount, 1, [], []);

	if (!(pagedOrderDetail.length > 0)) {
		throw new Error("Number of OrderDetail entities should be greater than 0");
	}

	const foundOrderDetailPageFromByPurchaseOrder: OrderDetail[] = await readOrderDetailByPurchaseOrderPageFrom(url, { orderId: createdOrderDetail.purchaseOrder.orderId }, 1, []);
	const filteredOrderDetailPageFromByPurchaseOrder: OrderDetail[] = foundOrderDetailPageFromByPurchaseOrder.filter(entity => {
		return isEqual(entity, createdOrderDetail);
	});

	if (!(filteredOrderDetailPageFromByPurchaseOrder.length == 1)) {
		throw new Error("Cannot find OrderDetail");
	}

	const changeOrderDetail: OrderDetailInput = copyOrderDetailInput(createdOrderDetail);

	changeOrderDetail.quantity = randomInteger();

	const updatedOrderDetail: OrderDetail | undefined = await updateOrderDetail(url, changeOrderDetail, []);

	if (!updatedOrderDetail) {
		throw new Error("Cannot update OrderDetail");
	}

	const deleted: boolean = await deleteOrderDetailByPurchaseOrder(url, { orderId: createdOrderDetail.purchaseOrder.orderId }, []);

	if (!deleted) {
		throw new Error("Cannot delete OrderDetail");
	}

	await deletePurchaseOrderByOrderId(url, createdPurchaseOrder.orderId, []);
	await deleteShipperByShipperId(url, createdShipper.shipperId, []);
	await deleteEmployeeByEmployeeId(url, createdEmployee.employeeId, []);
	await deleteCustomerByCustomerId(url, createdCustomer.customerId, []);
	await deleteProductByProductId(url, createdProduct.productId, []);
	await deleteSupplierBySupplierId(url, createdSupplier.supplierId, []);
	await deleteCategoryByCategoryId(url, createdCategory.categoryId, []);
}

async function testProductByProductId(url: string) {
	const initialCount: number = await readProductCount(url, []);
	const categoryInput: CategoryInput = createCategoryInput();
	const createdCategory: Category | undefined = await createCategory(url, categoryInput, []);

	if (!createdCategory) {
		throw new Error("Cannot create Category");
	}

	const supplierInput: SupplierInput = createSupplierInput(false);
	const createdSupplier: Supplier | undefined = await createSupplier(url, supplierInput, []);

	if (!createdSupplier) {
		throw new Error("Cannot create Supplier");
	}

	const productInput: ProductInput = createProductInput();

	productInput.category.categoryId = createdCategory.categoryId;
	productInput.supplier.supplierId = createdSupplier.supplierId;

	const createdProduct: Product | undefined = await createProduct(url, productInput, []);

	if (!createdProduct) {
		throw new Error("Cannot create Product");
	}

	const postCreateCount: number = await readProductCount(url, []);

	if (!(postCreateCount >= initialCount + 1)) {
		throw new Error("Number of Product entities should be greater than " + (initialCount + 1));
	}

	const pagedProduct: Product[] = await readProductByPage(url, initialCount, 1, [], []);

	if (!(pagedProduct.length > 0)) {
		throw new Error("Number of Product entities should be greater than 0");
	}

	const foundProductByProductId: Product | undefined = await readProductByProductId(url, createdProduct.productId, []);

	if (!foundProductByProductId) {
		throw new Error("Cannot find Product");
	}

	if (!isEqual(foundProductByProductId, createdProduct)) {
		throw new Error("Cannot find Product");
	}

	const changeProduct: ProductInput = copyProductInput(createdProduct);

	changeProduct.productName = randomFixedString(50);
	changeProduct.unit = randomFixedString(25);
	changeProduct.price = randomDecimal(10, 2);

	const updatedProduct: Product | undefined = await updateProduct(url, changeProduct, []);

	if (!updatedProduct) {
		throw new Error("Cannot update Product");
	}

	const deleted: boolean = await deleteProductByProductId(url, createdProduct.productId, []);

	if (!deleted) {
		throw new Error("Cannot delete Product");
	}

	await deleteSupplierBySupplierId(url, createdSupplier.supplierId, []);
	await deleteCategoryByCategoryId(url, createdCategory.categoryId, []);
}

async function testProductByCategory(url: string) {
	const initialCount: number = await readProductCount(url, []);
	const categoryInput: CategoryInput = createCategoryInput();
	const createdCategory: Category | undefined = await createCategory(url, categoryInput, []);

	if (!createdCategory) {
		throw new Error("Cannot create Category");
	}

	const supplierInput: SupplierInput = createSupplierInput(false);
	const createdSupplier: Supplier | undefined = await createSupplier(url, supplierInput, []);

	if (!createdSupplier) {
		throw new Error("Cannot create Supplier");
	}

	const productInput: ProductInput = createProductInput();

	productInput.category.categoryId = createdCategory.categoryId;
	productInput.supplier.supplierId = createdSupplier.supplierId;

	const createdProduct: Product | undefined = await createProduct(url, productInput, []);

	if (!createdProduct) {
		throw new Error("Cannot create Product");
	}

	const postCreateCount: number = await readProductCount(url, []);

	if (!(postCreateCount >= initialCount + 1)) {
		throw new Error("Number of Product entities should be greater than " + (initialCount + 1));
	}

	const pagedProduct: Product[] = await readProductByPage(url, initialCount, 1, [], []);

	if (!(pagedProduct.length > 0)) {
		throw new Error("Number of Product entities should be greater than 0");
	}

	const foundProductPageFromByCategory: Product[] = await readProductByCategoryPageFrom(url, { categoryId: createdProduct.category.categoryId }, 1, []);
	const filteredProductPageFromByCategory: Product[] = foundProductPageFromByCategory.filter(entity => {
		return isEqual(entity, createdProduct);
	});

	if (!(filteredProductPageFromByCategory.length == 1)) {
		throw new Error("Cannot find Product");
	}

	const changeProduct: ProductInput = copyProductInput(createdProduct);

	changeProduct.productName = randomFixedString(50);
	changeProduct.unit = randomFixedString(25);
	changeProduct.price = randomDecimal(10, 2);

	const updatedProduct: Product | undefined = await updateProduct(url, changeProduct, []);

	if (!updatedProduct) {
		throw new Error("Cannot update Product");
	}

	const deleted: boolean = await deleteProductByCategory(url, { categoryId: createdProduct.category.categoryId }, []);

	if (!deleted) {
		throw new Error("Cannot delete Product");
	}

	await deleteSupplierBySupplierId(url, createdSupplier.supplierId, []);
	await deleteCategoryByCategoryId(url, createdCategory.categoryId, []);
}

async function testProductBySupplier(url: string) {
	const initialCount: number = await readProductCount(url, []);
	const categoryInput: CategoryInput = createCategoryInput();
	const createdCategory: Category | undefined = await createCategory(url, categoryInput, []);

	if (!createdCategory) {
		throw new Error("Cannot create Category");
	}

	const supplierInput: SupplierInput = createSupplierInput(false);
	const createdSupplier: Supplier | undefined = await createSupplier(url, supplierInput, []);

	if (!createdSupplier) {
		throw new Error("Cannot create Supplier");
	}

	const productInput: ProductInput = createProductInput();

	productInput.category.categoryId = createdCategory.categoryId;
	productInput.supplier.supplierId = createdSupplier.supplierId;

	const createdProduct: Product | undefined = await createProduct(url, productInput, []);

	if (!createdProduct) {
		throw new Error("Cannot create Product");
	}

	const postCreateCount: number = await readProductCount(url, []);

	if (!(postCreateCount >= initialCount + 1)) {
		throw new Error("Number of Product entities should be greater than " + (initialCount + 1));
	}

	const pagedProduct: Product[] = await readProductByPage(url, initialCount, 1, [], []);

	if (!(pagedProduct.length > 0)) {
		throw new Error("Number of Product entities should be greater than 0");
	}

	const foundProductPageFromBySupplier: Product[] = await readProductBySupplierPageFrom(url, { supplierId: createdProduct.supplier.supplierId }, 1, []);
	const filteredProductPageFromBySupplier: Product[] = foundProductPageFromBySupplier.filter(entity => {
		return isEqual(entity, createdProduct);
	});

	if (!(filteredProductPageFromBySupplier.length == 1)) {
		throw new Error("Cannot find Product");
	}

	const changeProduct: ProductInput = copyProductInput(createdProduct);

	changeProduct.productName = randomFixedString(50);
	changeProduct.unit = randomFixedString(25);
	changeProduct.price = randomDecimal(10, 2);

	const updatedProduct: Product | undefined = await updateProduct(url, changeProduct, []);

	if (!updatedProduct) {
		throw new Error("Cannot update Product");
	}

	const deleted: boolean = await deleteProductBySupplier(url, { supplierId: createdProduct.supplier.supplierId }, []);

	if (!deleted) {
		throw new Error("Cannot delete Product");
	}

	await deleteSupplierBySupplierId(url, createdSupplier.supplierId, []);
	await deleteCategoryByCategoryId(url, createdCategory.categoryId, []);
}

async function testPurchaseOrderByOrderId(url: string) {
	const initialCount: number = await readPurchaseOrderCount(url, []);
	const categoryInput: CategoryInput = createCategoryInput();
	const createdCategory: Category | undefined = await createCategory(url, categoryInput, []);

	if (!createdCategory) {
		throw new Error("Cannot create Category");
	}

	const supplierInput: SupplierInput = createSupplierInput(false);
	const createdSupplier: Supplier | undefined = await createSupplier(url, supplierInput, []);

	if (!createdSupplier) {
		throw new Error("Cannot create Supplier");
	}

	const productInput: ProductInput = createProductInput();

	productInput.category.categoryId = createdCategory.categoryId;
	productInput.supplier.supplierId = createdSupplier.supplierId;

	const createdProduct: Product | undefined = await createProduct(url, productInput, []);

	if (!createdProduct) {
		throw new Error("Cannot create Product");
	}

	const customerInput: CustomerInput = createCustomerInput();
	const createdCustomer: Customer | undefined = await createCustomer(url, customerInput, []);

	if (!createdCustomer) {
		throw new Error("Cannot create Customer");
	}

	const employeeInput: EmployeeInput = createEmployeeInput();
	const createdEmployee: Employee | undefined = await createEmployee(url, employeeInput, []);

	if (!createdEmployee) {
		throw new Error("Cannot create Employee");
	}

	const shipperInput: ShipperInput = createShipperInput();
	const createdShipper: Shipper | undefined = await createShipper(url, shipperInput, []);

	if (!createdShipper) {
		throw new Error("Cannot create Shipper");
	}

	const purchaseOrderInput: PurchaseOrderInput = createPurchaseOrderInput(true);

	purchaseOrderInput.orderDetail[0].product.productId = createdProduct.productId;
	purchaseOrderInput.customer.customerId = createdCustomer.customerId;
	purchaseOrderInput.employee.employeeId = createdEmployee.employeeId;
	purchaseOrderInput.shipper.shipperId = createdShipper.shipperId;

	const createdPurchaseOrder: PurchaseOrder | undefined = await createPurchaseOrder(url, purchaseOrderInput, []);

	if (!createdPurchaseOrder) {
		throw new Error("Cannot create PurchaseOrder");
	}

	const postCreateCount: number = await readPurchaseOrderCount(url, []);

	if (!(postCreateCount >= initialCount + 1)) {
		throw new Error("Number of PurchaseOrder entities should be greater than " + (initialCount + 1));
	}

	const pagedPurchaseOrder: PurchaseOrder[] = await readPurchaseOrderByPage(url, initialCount, 1, [], []);

	if (!(pagedPurchaseOrder.length > 0)) {
		throw new Error("Number of PurchaseOrder entities should be greater than 0");
	}

	const foundPurchaseOrderByOrderId: PurchaseOrder | undefined = await readPurchaseOrderByOrderId(url, createdPurchaseOrder.orderId, []);

	if (!foundPurchaseOrderByOrderId) {
		throw new Error("Cannot find PurchaseOrder");
	}

	if (!isEqual(foundPurchaseOrderByOrderId, createdPurchaseOrder)) {
		throw new Error("Cannot find PurchaseOrder");
	}

	const changePurchaseOrder: PurchaseOrderInput = copyPurchaseOrderInput(createdPurchaseOrder);
	const updatedPurchaseOrder: PurchaseOrder | undefined = await updatePurchaseOrder(url, changePurchaseOrder, []);

	if (!updatedPurchaseOrder) {
		throw new Error("Cannot update PurchaseOrder");
	}

	if (!isEqual(createdPurchaseOrder, updatedPurchaseOrder)) {
		throw new Error("Update failed for PurchaseOrder");
	}

	const deleted: boolean = await deletePurchaseOrderByOrderId(url, createdPurchaseOrder.orderId, []);

	if (!deleted) {
		throw new Error("Cannot delete PurchaseOrder");
	}

	await deleteShipperByShipperId(url, createdShipper.shipperId, []);
	await deleteEmployeeByEmployeeId(url, createdEmployee.employeeId, []);
	await deleteCustomerByCustomerId(url, createdCustomer.customerId, []);
	await deleteProductByProductId(url, createdProduct.productId, []);
	await deleteSupplierBySupplierId(url, createdSupplier.supplierId, []);
	await deleteCategoryByCategoryId(url, createdCategory.categoryId, []);
}

async function testPurchaseOrderByCustomer(url: string) {
	const initialCount: number = await readPurchaseOrderCount(url, []);
	const categoryInput: CategoryInput = createCategoryInput();
	const createdCategory: Category | undefined = await createCategory(url, categoryInput, []);

	if (!createdCategory) {
		throw new Error("Cannot create Category");
	}

	const supplierInput: SupplierInput = createSupplierInput(false);
	const createdSupplier: Supplier | undefined = await createSupplier(url, supplierInput, []);

	if (!createdSupplier) {
		throw new Error("Cannot create Supplier");
	}

	const productInput: ProductInput = createProductInput();

	productInput.category.categoryId = createdCategory.categoryId;
	productInput.supplier.supplierId = createdSupplier.supplierId;

	const createdProduct: Product | undefined = await createProduct(url, productInput, []);

	if (!createdProduct) {
		throw new Error("Cannot create Product");
	}

	const customerInput: CustomerInput = createCustomerInput();
	const createdCustomer: Customer | undefined = await createCustomer(url, customerInput, []);

	if (!createdCustomer) {
		throw new Error("Cannot create Customer");
	}

	const employeeInput: EmployeeInput = createEmployeeInput();
	const createdEmployee: Employee | undefined = await createEmployee(url, employeeInput, []);

	if (!createdEmployee) {
		throw new Error("Cannot create Employee");
	}

	const shipperInput: ShipperInput = createShipperInput();
	const createdShipper: Shipper | undefined = await createShipper(url, shipperInput, []);

	if (!createdShipper) {
		throw new Error("Cannot create Shipper");
	}

	const purchaseOrderInput: PurchaseOrderInput = createPurchaseOrderInput(true);

	purchaseOrderInput.orderDetail[0].product.productId = createdProduct.productId;
	purchaseOrderInput.customer.customerId = createdCustomer.customerId;
	purchaseOrderInput.employee.employeeId = createdEmployee.employeeId;
	purchaseOrderInput.shipper.shipperId = createdShipper.shipperId;

	const createdPurchaseOrder: PurchaseOrder | undefined = await createPurchaseOrder(url, purchaseOrderInput, []);

	if (!createdPurchaseOrder) {
		throw new Error("Cannot create PurchaseOrder");
	}

	const postCreateCount: number = await readPurchaseOrderCount(url, []);

	if (!(postCreateCount >= initialCount + 1)) {
		throw new Error("Number of PurchaseOrder entities should be greater than " + (initialCount + 1));
	}

	const pagedPurchaseOrder: PurchaseOrder[] = await readPurchaseOrderByPage(url, initialCount, 1, [], []);

	if (!(pagedPurchaseOrder.length > 0)) {
		throw new Error("Number of PurchaseOrder entities should be greater than 0");
	}

	const foundPurchaseOrderPageFromByCustomer: PurchaseOrder[] = await readPurchaseOrderByCustomerPageFrom(url, { customerId: createdPurchaseOrder.customer.customerId }, 1, []);
	const filteredPurchaseOrderPageFromByCustomer: PurchaseOrder[] = foundPurchaseOrderPageFromByCustomer.filter(entity => {
		return isEqual(entity, createdPurchaseOrder);
	});

	if (!(filteredPurchaseOrderPageFromByCustomer.length == 1)) {
		throw new Error("Cannot find PurchaseOrder");
	}

	const changePurchaseOrder: PurchaseOrderInput = copyPurchaseOrderInput(createdPurchaseOrder);
	const updatedPurchaseOrder: PurchaseOrder | undefined = await updatePurchaseOrder(url, changePurchaseOrder, []);

	if (!updatedPurchaseOrder) {
		throw new Error("Cannot update PurchaseOrder");
	}

	if (!isEqual(createdPurchaseOrder, updatedPurchaseOrder)) {
		throw new Error("Update failed for PurchaseOrder");
	}

	const deleted: boolean = await deletePurchaseOrderByCustomer(url, { customerId: createdPurchaseOrder.customer.customerId }, []);

	if (!deleted) {
		throw new Error("Cannot delete PurchaseOrder");
	}

	await deleteShipperByShipperId(url, createdShipper.shipperId, []);
	await deleteEmployeeByEmployeeId(url, createdEmployee.employeeId, []);
	await deleteCustomerByCustomerId(url, createdCustomer.customerId, []);
	await deleteProductByProductId(url, createdProduct.productId, []);
	await deleteSupplierBySupplierId(url, createdSupplier.supplierId, []);
	await deleteCategoryByCategoryId(url, createdCategory.categoryId, []);
}

async function testPurchaseOrderByEmployee(url: string) {
	const initialCount: number = await readPurchaseOrderCount(url, []);
	const categoryInput: CategoryInput = createCategoryInput();
	const createdCategory: Category | undefined = await createCategory(url, categoryInput, []);

	if (!createdCategory) {
		throw new Error("Cannot create Category");
	}

	const supplierInput: SupplierInput = createSupplierInput(false);
	const createdSupplier: Supplier | undefined = await createSupplier(url, supplierInput, []);

	if (!createdSupplier) {
		throw new Error("Cannot create Supplier");
	}

	const productInput: ProductInput = createProductInput();

	productInput.category.categoryId = createdCategory.categoryId;
	productInput.supplier.supplierId = createdSupplier.supplierId;

	const createdProduct: Product | undefined = await createProduct(url, productInput, []);

	if (!createdProduct) {
		throw new Error("Cannot create Product");
	}

	const customerInput: CustomerInput = createCustomerInput();
	const createdCustomer: Customer | undefined = await createCustomer(url, customerInput, []);

	if (!createdCustomer) {
		throw new Error("Cannot create Customer");
	}

	const employeeInput: EmployeeInput = createEmployeeInput();
	const createdEmployee: Employee | undefined = await createEmployee(url, employeeInput, []);

	if (!createdEmployee) {
		throw new Error("Cannot create Employee");
	}

	const shipperInput: ShipperInput = createShipperInput();
	const createdShipper: Shipper | undefined = await createShipper(url, shipperInput, []);

	if (!createdShipper) {
		throw new Error("Cannot create Shipper");
	}

	const purchaseOrderInput: PurchaseOrderInput = createPurchaseOrderInput(true);

	purchaseOrderInput.orderDetail[0].product.productId = createdProduct.productId;
	purchaseOrderInput.customer.customerId = createdCustomer.customerId;
	purchaseOrderInput.employee.employeeId = createdEmployee.employeeId;
	purchaseOrderInput.shipper.shipperId = createdShipper.shipperId;

	const createdPurchaseOrder: PurchaseOrder | undefined = await createPurchaseOrder(url, purchaseOrderInput, []);

	if (!createdPurchaseOrder) {
		throw new Error("Cannot create PurchaseOrder");
	}

	const postCreateCount: number = await readPurchaseOrderCount(url, []);

	if (!(postCreateCount >= initialCount + 1)) {
		throw new Error("Number of PurchaseOrder entities should be greater than " + (initialCount + 1));
	}

	const pagedPurchaseOrder: PurchaseOrder[] = await readPurchaseOrderByPage(url, initialCount, 1, [], []);

	if (!(pagedPurchaseOrder.length > 0)) {
		throw new Error("Number of PurchaseOrder entities should be greater than 0");
	}

	const foundPurchaseOrderPageFromByEmployee: PurchaseOrder[] = await readPurchaseOrderByEmployeePageFrom(url, { employeeId: createdPurchaseOrder.employee.employeeId }, 1, []);
	const filteredPurchaseOrderPageFromByEmployee: PurchaseOrder[] = foundPurchaseOrderPageFromByEmployee.filter(entity => {
		return isEqual(entity, createdPurchaseOrder);
	});

	if (!(filteredPurchaseOrderPageFromByEmployee.length == 1)) {
		throw new Error("Cannot find PurchaseOrder");
	}

	const changePurchaseOrder: PurchaseOrderInput = copyPurchaseOrderInput(createdPurchaseOrder);
	const updatedPurchaseOrder: PurchaseOrder | undefined = await updatePurchaseOrder(url, changePurchaseOrder, []);

	if (!updatedPurchaseOrder) {
		throw new Error("Cannot update PurchaseOrder");
	}

	if (!isEqual(createdPurchaseOrder, updatedPurchaseOrder)) {
		throw new Error("Update failed for PurchaseOrder");
	}

	const deleted: boolean = await deletePurchaseOrderByEmployee(url, { employeeId: createdPurchaseOrder.employee.employeeId }, []);

	if (!deleted) {
		throw new Error("Cannot delete PurchaseOrder");
	}

	await deleteShipperByShipperId(url, createdShipper.shipperId, []);
	await deleteEmployeeByEmployeeId(url, createdEmployee.employeeId, []);
	await deleteCustomerByCustomerId(url, createdCustomer.customerId, []);
	await deleteProductByProductId(url, createdProduct.productId, []);
	await deleteSupplierBySupplierId(url, createdSupplier.supplierId, []);
	await deleteCategoryByCategoryId(url, createdCategory.categoryId, []);
}

async function testPurchaseOrderByShipper(url: string) {
	const initialCount: number = await readPurchaseOrderCount(url, []);
	const categoryInput: CategoryInput = createCategoryInput();
	const createdCategory: Category | undefined = await createCategory(url, categoryInput, []);

	if (!createdCategory) {
		throw new Error("Cannot create Category");
	}

	const supplierInput: SupplierInput = createSupplierInput(false);
	const createdSupplier: Supplier | undefined = await createSupplier(url, supplierInput, []);

	if (!createdSupplier) {
		throw new Error("Cannot create Supplier");
	}

	const productInput: ProductInput = createProductInput();

	productInput.category.categoryId = createdCategory.categoryId;
	productInput.supplier.supplierId = createdSupplier.supplierId;

	const createdProduct: Product | undefined = await createProduct(url, productInput, []);

	if (!createdProduct) {
		throw new Error("Cannot create Product");
	}

	const customerInput: CustomerInput = createCustomerInput();
	const createdCustomer: Customer | undefined = await createCustomer(url, customerInput, []);

	if (!createdCustomer) {
		throw new Error("Cannot create Customer");
	}

	const employeeInput: EmployeeInput = createEmployeeInput();
	const createdEmployee: Employee | undefined = await createEmployee(url, employeeInput, []);

	if (!createdEmployee) {
		throw new Error("Cannot create Employee");
	}

	const shipperInput: ShipperInput = createShipperInput();
	const createdShipper: Shipper | undefined = await createShipper(url, shipperInput, []);

	if (!createdShipper) {
		throw new Error("Cannot create Shipper");
	}

	const purchaseOrderInput: PurchaseOrderInput = createPurchaseOrderInput(true);

	purchaseOrderInput.orderDetail[0].product.productId = createdProduct.productId;
	purchaseOrderInput.customer.customerId = createdCustomer.customerId;
	purchaseOrderInput.employee.employeeId = createdEmployee.employeeId;
	purchaseOrderInput.shipper.shipperId = createdShipper.shipperId;

	const createdPurchaseOrder: PurchaseOrder | undefined = await createPurchaseOrder(url, purchaseOrderInput, []);

	if (!createdPurchaseOrder) {
		throw new Error("Cannot create PurchaseOrder");
	}

	const postCreateCount: number = await readPurchaseOrderCount(url, []);

	if (!(postCreateCount >= initialCount + 1)) {
		throw new Error("Number of PurchaseOrder entities should be greater than " + (initialCount + 1));
	}

	const pagedPurchaseOrder: PurchaseOrder[] = await readPurchaseOrderByPage(url, initialCount, 1, [], []);

	if (!(pagedPurchaseOrder.length > 0)) {
		throw new Error("Number of PurchaseOrder entities should be greater than 0");
	}

	const foundPurchaseOrderPageFromByShipper: PurchaseOrder[] = await readPurchaseOrderByShipperPageFrom(url, { shipperId: createdPurchaseOrder.shipper.shipperId }, 1, []);
	const filteredPurchaseOrderPageFromByShipper: PurchaseOrder[] = foundPurchaseOrderPageFromByShipper.filter(entity => {
		return isEqual(entity, createdPurchaseOrder);
	});

	if (!(filteredPurchaseOrderPageFromByShipper.length == 1)) {
		throw new Error("Cannot find PurchaseOrder");
	}

	const changePurchaseOrder: PurchaseOrderInput = copyPurchaseOrderInput(createdPurchaseOrder);
	const updatedPurchaseOrder: PurchaseOrder | undefined = await updatePurchaseOrder(url, changePurchaseOrder, []);

	if (!updatedPurchaseOrder) {
		throw new Error("Cannot update PurchaseOrder");
	}

	if (!isEqual(createdPurchaseOrder, updatedPurchaseOrder)) {
		throw new Error("Update failed for PurchaseOrder");
	}

	const deleted: boolean = await deletePurchaseOrderByShipper(url, { shipperId: createdPurchaseOrder.shipper.shipperId }, []);

	if (!deleted) {
		throw new Error("Cannot delete PurchaseOrder");
	}

	await deleteShipperByShipperId(url, createdShipper.shipperId, []);
	await deleteEmployeeByEmployeeId(url, createdEmployee.employeeId, []);
	await deleteCustomerByCustomerId(url, createdCustomer.customerId, []);
	await deleteProductByProductId(url, createdProduct.productId, []);
	await deleteSupplierBySupplierId(url, createdSupplier.supplierId, []);
	await deleteCategoryByCategoryId(url, createdCategory.categoryId, []);
}

async function testShipperByShipperId(url: string) {
	const initialCount: number = await readShipperCount(url, []);
	const shipperInput: ShipperInput = createShipperInput();
	const createdShipper: Shipper | undefined = await createShipper(url, shipperInput, []);

	if (!createdShipper) {
		throw new Error("Cannot create Shipper");
	}

	const postCreateCount: number = await readShipperCount(url, []);

	if (!(postCreateCount >= initialCount + 1)) {
		throw new Error("Number of Shipper entities should be greater than " + (initialCount + 1));
	}

	const pagedShipper: Shipper[] = await readShipperByPage(url, initialCount, 1, [], []);

	if (!(pagedShipper.length > 0)) {
		throw new Error("Number of Shipper entities should be greater than 0");
	}

	const foundShipperByShipperId: Shipper | undefined = await readShipperByShipperId(url, createdShipper.shipperId, []);

	if (!foundShipperByShipperId) {
		throw new Error("Cannot find Shipper");
	}

	if (!isEqual(foundShipperByShipperId, createdShipper)) {
		throw new Error("Cannot find Shipper");
	}

	const changeShipper: ShipperInput = copyShipperInput(createdShipper);

	changeShipper.shipperName = randomFixedString(25);
	changeShipper.phone = randomFixedString(15);

	const updatedShipper: Shipper | undefined = await updateShipper(url, changeShipper, []);

	if (!updatedShipper) {
		throw new Error("Cannot update Shipper");
	}

	const deleted: boolean = await deleteShipperByShipperId(url, createdShipper.shipperId, []);

	if (!deleted) {
		throw new Error("Cannot delete Shipper");
	}
}

async function testSupplierBySupplierId(url: string) {
	const initialCount: number = await readSupplierCount(url, []);
	const categoryInput: CategoryInput = createCategoryInput();
	const createdCategory: Category | undefined = await createCategory(url, categoryInput, []);

	if (!createdCategory) {
		throw new Error("Cannot create Category");
	}

	const supplierInput: SupplierInput = createSupplierInput(true);

	supplierInput.product[0].category.categoryId = createdCategory.categoryId;

	const createdSupplier: Supplier | undefined = await createSupplier(url, supplierInput, []);

	if (!createdSupplier) {
		throw new Error("Cannot create Supplier");
	}

	const postCreateCount: number = await readSupplierCount(url, []);

	if (!(postCreateCount >= initialCount + 1)) {
		throw new Error("Number of Supplier entities should be greater than " + (initialCount + 1));
	}

	const pagedSupplier: Supplier[] = await readSupplierByPage(url, initialCount, 1, [], []);

	if (!(pagedSupplier.length > 0)) {
		throw new Error("Number of Supplier entities should be greater than 0");
	}

	const foundSupplierBySupplierId: Supplier | undefined = await readSupplierBySupplierId(url, createdSupplier.supplierId, []);

	if (!foundSupplierBySupplierId) {
		throw new Error("Cannot find Supplier");
	}

	if (!isEqual(foundSupplierBySupplierId, createdSupplier)) {
		throw new Error("Cannot find Supplier");
	}

	const changeSupplier: SupplierInput = copySupplierInput(createdSupplier);

	changeSupplier.supplierName = randomFixedString(50);
	changeSupplier.contactName = randomFixedString(50);
	changeSupplier.address = randomFixedString(50);
	changeSupplier.city = randomFixedString(20);
	changeSupplier.postalCode = randomFixedString(10);
	changeSupplier.country = randomFixedString(15);
	changeSupplier.phone = randomFixedString(15);

	const updatedSupplier: Supplier | undefined = await updateSupplier(url, changeSupplier, []);

	if (!updatedSupplier) {
		throw new Error("Cannot update Supplier");
	}

	const deleted: boolean = await deleteSupplierBySupplierId(url, createdSupplier.supplierId, []);

	if (!deleted) {
		throw new Error("Cannot delete Supplier");
	}

	await deleteCategoryByCategoryId(url, createdCategory.categoryId, []);
}

type APIFunction = (url: string) => Promise<void>;

const apiFunctions: APIFunction[] = [
	testCategoryByCategoryId,
	testCustomerByCustomerId,
	testEmployeeByEmployeeId,
	testOrderDetailByOrderDetailId,
	testOrderDetailByProduct,
	testOrderDetailByPurchaseOrder,
	testProductByProductId,
	testProductByCategory,
	testProductBySupplier,
	testPurchaseOrderByOrderId,
	testPurchaseOrderByCustomer,
	testPurchaseOrderByEmployee,
	testPurchaseOrderByShipper,
	testShipperByShipperId,
	testSupplierBySupplierId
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

