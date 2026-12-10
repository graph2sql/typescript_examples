import { afterAll, beforeAll, describe, expect, test } from '@jest/globals';
import http from 'http';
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

function compareCategory(categoryInput: CategoryInput, category: Category) {
	expect(category.categoryName).toEqual(categoryInput.categoryName);
	expect(category.description).toEqual(categoryInput.description);

	for (let productCount = 0; productCount < category.product.length; productCount++) {
		expect(category.product[productCount].productName).toEqual(categoryInput.product[productCount].productName);
		expect(category.product[productCount].unit).toEqual(categoryInput.product[productCount].unit);
		expect(category.product[productCount].price).toBeCloseTo(categoryInput.product[productCount].price);

		for (let orderDetailCount = 0; orderDetailCount < category.product[productCount].orderDetail.length; orderDetailCount++) {
			expect(category.product[productCount].orderDetail[orderDetailCount].quantity).toEqual(categoryInput.product[productCount].orderDetail[orderDetailCount].quantity);
		}
	}
}

function compareCustomer(customerInput: CustomerInput, customer: Customer) {
	expect(customer.customerName).toEqual(customerInput.customerName);
	expect(customer.contactName).toEqual(customerInput.contactName);
	expect(customer.address).toEqual(customerInput.address);
	expect(customer.city).toEqual(customerInput.city);
	expect(customer.postalCode).toEqual(customerInput.postalCode);
	expect(customer.country).toEqual(customerInput.country);

	for (let purchaseOrderCount = 0; purchaseOrderCount < customer.purchaseOrder.length; purchaseOrderCount++) {
		expect(customer.purchaseOrder[purchaseOrderCount].orderDate.toDateString()).toEqual(customerInput.purchaseOrder[purchaseOrderCount].orderDate.toDateString());

		for (let orderDetailCount = 0; orderDetailCount < customer.purchaseOrder[purchaseOrderCount].orderDetail.length; orderDetailCount++) {
			expect(customer.purchaseOrder[purchaseOrderCount].orderDetail[orderDetailCount].quantity).toEqual(customerInput.purchaseOrder[purchaseOrderCount].orderDetail[orderDetailCount].quantity);
		}
	}
}

function compareEmployee(employeeInput: EmployeeInput, employee: Employee) {
	expect(employee.lastName).toEqual(employeeInput.lastName);
	expect(employee.firstName).toEqual(employeeInput.firstName);
	expect(employee.birthDate.toDateString()).toEqual(employeeInput.birthDate.toDateString());
	expect(employee.photo).toEqual(employeeInput.photo);
	expect(employee.notes).toEqual(employeeInput.notes);

	for (let purchaseOrderCount = 0; purchaseOrderCount < employee.purchaseOrder.length; purchaseOrderCount++) {
		expect(employee.purchaseOrder[purchaseOrderCount].orderDate.toDateString()).toEqual(employeeInput.purchaseOrder[purchaseOrderCount].orderDate.toDateString());

		for (let orderDetailCount = 0; orderDetailCount < employee.purchaseOrder[purchaseOrderCount].orderDetail.length; orderDetailCount++) {
			expect(employee.purchaseOrder[purchaseOrderCount].orderDetail[orderDetailCount].quantity).toEqual(employeeInput.purchaseOrder[purchaseOrderCount].orderDetail[orderDetailCount].quantity);
		}
	}
}

function compareOrderDetail(orderDetailInput: OrderDetailInput, orderDetail: OrderDetail) {
	expect(orderDetail.quantity).toEqual(orderDetailInput.quantity);
}

function compareProduct(productInput: ProductInput, product: Product) {
	expect(product.productName).toEqual(productInput.productName);
	expect(product.unit).toEqual(productInput.unit);
	expect(product.price).toBeCloseTo(productInput.price);

	for (let orderDetailCount = 0; orderDetailCount < product.orderDetail.length; orderDetailCount++) {
		expect(product.orderDetail[orderDetailCount].quantity).toEqual(productInput.orderDetail[orderDetailCount].quantity);
	}
}

function comparePurchaseOrder(purchaseOrderInput: PurchaseOrderInput, purchaseOrder: PurchaseOrder) {
	expect(purchaseOrder.orderDate.toDateString()).toEqual(purchaseOrderInput.orderDate.toDateString());

	for (let orderDetailCount = 0; orderDetailCount < purchaseOrder.orderDetail.length; orderDetailCount++) {
		expect(purchaseOrder.orderDetail[orderDetailCount].quantity).toEqual(purchaseOrderInput.orderDetail[orderDetailCount].quantity);
	}
}

function compareShipper(shipperInput: ShipperInput, shipper: Shipper) {
	expect(shipper.shipperName).toEqual(shipperInput.shipperName);
	expect(shipper.phone).toEqual(shipperInput.phone);

	for (let purchaseOrderCount = 0; purchaseOrderCount < shipper.purchaseOrder.length; purchaseOrderCount++) {
		expect(shipper.purchaseOrder[purchaseOrderCount].orderDate.toDateString()).toEqual(shipperInput.purchaseOrder[purchaseOrderCount].orderDate.toDateString());

		for (let orderDetailCount = 0; orderDetailCount < shipper.purchaseOrder[purchaseOrderCount].orderDetail.length; orderDetailCount++) {
			expect(shipper.purchaseOrder[purchaseOrderCount].orderDetail[orderDetailCount].quantity).toEqual(shipperInput.purchaseOrder[purchaseOrderCount].orderDetail[orderDetailCount].quantity);
		}
	}
}

function compareSupplier(supplierInput: SupplierInput, supplier: Supplier) {
	expect(supplier.supplierName).toEqual(supplierInput.supplierName);
	expect(supplier.contactName).toEqual(supplierInput.contactName);
	expect(supplier.address).toEqual(supplierInput.address);
	expect(supplier.city).toEqual(supplierInput.city);
	expect(supplier.postalCode).toEqual(supplierInput.postalCode);
	expect(supplier.country).toEqual(supplierInput.country);
	expect(supplier.phone).toEqual(supplierInput.phone);

	for (let productCount = 0; productCount < supplier.product.length; productCount++) {
		expect(supplier.product[productCount].productName).toEqual(supplierInput.product[productCount].productName);
		expect(supplier.product[productCount].unit).toEqual(supplierInput.product[productCount].unit);
		expect(supplier.product[productCount].price).toBeCloseTo(supplierInput.product[productCount].price);

		for (let orderDetailCount = 0; orderDetailCount < supplier.product[productCount].orderDetail.length; orderDetailCount++) {
			expect(supplier.product[productCount].orderDetail[orderDetailCount].quantity).toEqual(supplierInput.product[productCount].orderDetail[orderDetailCount].quantity);
		}
	}
}

describe("API Tests", () => {
	const url: string = "http://127.0.0.1:9000/api";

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

		changeCategory.categoryName = randomFixedString(25);
		changeCategory.description = randomFixedString(255);

		const updatedCategory: Category | undefined = await updateCategory(url, changeCategory, []);

		if (!updatedCategory) {
			throw new Error("Cannot update Category");
		}

		compareCategory(changeCategory, updatedCategory);

		const deleted: boolean = await deleteCategoryByCategoryId(url, createdCategory.categoryId, []);

		expect(deleted).toBeTruthy();
	})

	test("Test Customer.readCustomerByCustomerId", async () => {
		const initialCount: number = await readCustomerCount(url, []);
		const customerInput: CustomerInput = createCustomerInput();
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

		compareCustomer(changeCustomer, updatedCustomer);

		const deleted: boolean = await deleteCustomerByCustomerId(url, createdCustomer.customerId, []);

		expect(deleted).toBeTruthy();
	})

	test("Test Employee.readEmployeeByEmployeeId", async () => {
		const initialCount: number = await readEmployeeCount(url, []);
		const employeeInput: EmployeeInput = createEmployeeInput();
		const createdEmployee: Employee | undefined = await createEmployee(url, employeeInput, []);

		if (!createdEmployee) {
			throw new Error("Cannot create Employee");
		}

		compareEmployee(employeeInput, createdEmployee);

		const postCreateCount: number = await readEmployeeCount(url, []);

		expect(postCreateCount).toBeGreaterThanOrEqual(initialCount + 1);

		const pagedEmployee: Employee[] = await readEmployeeByPage(url, initialCount, 1, [], []);

		expect(pagedEmployee.length).toBeGreaterThan(0);

		const foundEmployeeByEmployeeId: Employee | undefined = await readEmployeeByEmployeeId(url, createdEmployee.employeeId, []);

		if (!foundEmployeeByEmployeeId) {
			throw new Error("Cannot find Employee");
		}

		expect(isEqual(foundEmployeeByEmployeeId, createdEmployee)).toBeTruthy();

		const changeEmployee: EmployeeInput = copyEmployeeInput(createdEmployee);

		changeEmployee.lastName = randomFixedString(15);
		changeEmployee.firstName = randomFixedString(15);
		changeEmployee.photo = randomFixedString(25);
		changeEmployee.notes = randomFixedString(1024);

		const updatedEmployee: Employee | undefined = await updateEmployee(url, changeEmployee, []);

		if (!updatedEmployee) {
			throw new Error("Cannot update Employee");
		}

		compareEmployee(changeEmployee, updatedEmployee);

		const deleted: boolean = await deleteEmployeeByEmployeeId(url, createdEmployee.employeeId, []);

		expect(deleted).toBeTruthy();
	})

	test("Test OrderDetail.readOrderDetailByOrderDetailId", async () => {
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

		compareOrderDetail(orderDetailInput, createdOrderDetail);

		const postCreateCount: number = await readOrderDetailCount(url, []);

		expect(postCreateCount).toBeGreaterThanOrEqual(initialCount + 1);

		const pagedOrderDetail: OrderDetail[] = await readOrderDetailByPage(url, initialCount, 1, [], []);

		expect(pagedOrderDetail.length).toBeGreaterThan(0);

		const foundOrderDetailByOrderDetailId: OrderDetail | undefined = await readOrderDetailByOrderDetailId(url, createdOrderDetail.orderDetailId, []);

		if (!foundOrderDetailByOrderDetailId) {
			throw new Error("Cannot find OrderDetail");
		}

		expect(isEqual(foundOrderDetailByOrderDetailId, createdOrderDetail)).toBeTruthy();

		const changeOrderDetail: OrderDetailInput = copyOrderDetailInput(createdOrderDetail);

		changeOrderDetail.quantity = randomInteger();

		const updatedOrderDetail: OrderDetail | undefined = await updateOrderDetail(url, changeOrderDetail, []);

		if (!updatedOrderDetail) {
			throw new Error("Cannot update OrderDetail");
		}

		compareOrderDetail(changeOrderDetail, updatedOrderDetail);

		const deleted: boolean = await deleteOrderDetailByOrderDetailId(url, createdOrderDetail.orderDetailId, []);

		expect(deleted).toBeTruthy();

		await deletePurchaseOrderByOrderId(url, createdPurchaseOrder.orderId, []);
		await deleteShipperByShipperId(url, createdShipper.shipperId, []);
		await deleteEmployeeByEmployeeId(url, createdEmployee.employeeId, []);
		await deleteCustomerByCustomerId(url, createdCustomer.customerId, []);
		await deleteProductByProductId(url, createdProduct.productId, []);
		await deleteSupplierBySupplierId(url, createdSupplier.supplierId, []);
		await deleteCategoryByCategoryId(url, createdCategory.categoryId, []);
	})

	test("Test OrderDetail.readOrderDetailByProduct", async () => {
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

		compareOrderDetail(orderDetailInput, createdOrderDetail);

		const postCreateCount: number = await readOrderDetailCount(url, []);

		expect(postCreateCount).toBeGreaterThanOrEqual(initialCount + 1);

		const pagedOrderDetail: OrderDetail[] = await readOrderDetailByPage(url, initialCount, 1, [], []);

		expect(pagedOrderDetail.length).toBeGreaterThan(0);

		const foundOrderDetailPageFromByProduct: OrderDetail[] = await readOrderDetailByProductPageFrom(url, { productId: createdOrderDetail.product.productId }, 1, []);
		const filteredOrderDetailPageFromByProduct: OrderDetail[] = foundOrderDetailPageFromByProduct.filter(entity => {
			return isEqual(entity, createdOrderDetail);
		});

		expect(filteredOrderDetailPageFromByProduct.length).toEqual(1);

		const changeOrderDetail: OrderDetailInput = copyOrderDetailInput(createdOrderDetail);

		changeOrderDetail.quantity = randomInteger();

		const updatedOrderDetail: OrderDetail | undefined = await updateOrderDetail(url, changeOrderDetail, []);

		if (!updatedOrderDetail) {
			throw new Error("Cannot update OrderDetail");
		}

		compareOrderDetail(changeOrderDetail, updatedOrderDetail);

		const deleted: boolean = await deleteOrderDetailByProduct(url, { productId: createdOrderDetail.product.productId }, []);

		expect(deleted).toBeTruthy();

		await deletePurchaseOrderByOrderId(url, createdPurchaseOrder.orderId, []);
		await deleteShipperByShipperId(url, createdShipper.shipperId, []);
		await deleteEmployeeByEmployeeId(url, createdEmployee.employeeId, []);
		await deleteCustomerByCustomerId(url, createdCustomer.customerId, []);
		await deleteProductByProductId(url, createdProduct.productId, []);
		await deleteSupplierBySupplierId(url, createdSupplier.supplierId, []);
		await deleteCategoryByCategoryId(url, createdCategory.categoryId, []);
	})

	test("Test OrderDetail.readOrderDetailByPurchaseOrder", async () => {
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

		compareOrderDetail(orderDetailInput, createdOrderDetail);

		const postCreateCount: number = await readOrderDetailCount(url, []);

		expect(postCreateCount).toBeGreaterThanOrEqual(initialCount + 1);

		const pagedOrderDetail: OrderDetail[] = await readOrderDetailByPage(url, initialCount, 1, [], []);

		expect(pagedOrderDetail.length).toBeGreaterThan(0);

		const foundOrderDetailPageFromByPurchaseOrder: OrderDetail[] = await readOrderDetailByPurchaseOrderPageFrom(url, { orderId: createdOrderDetail.purchaseOrder.orderId }, 1, []);
		const filteredOrderDetailPageFromByPurchaseOrder: OrderDetail[] = foundOrderDetailPageFromByPurchaseOrder.filter(entity => {
			return isEqual(entity, createdOrderDetail);
		});

		expect(filteredOrderDetailPageFromByPurchaseOrder.length).toEqual(1);

		const changeOrderDetail: OrderDetailInput = copyOrderDetailInput(createdOrderDetail);

		changeOrderDetail.quantity = randomInteger();

		const updatedOrderDetail: OrderDetail | undefined = await updateOrderDetail(url, changeOrderDetail, []);

		if (!updatedOrderDetail) {
			throw new Error("Cannot update OrderDetail");
		}

		compareOrderDetail(changeOrderDetail, updatedOrderDetail);

		const deleted: boolean = await deleteOrderDetailByPurchaseOrder(url, { orderId: createdOrderDetail.purchaseOrder.orderId }, []);

		expect(deleted).toBeTruthy();

		await deletePurchaseOrderByOrderId(url, createdPurchaseOrder.orderId, []);
		await deleteShipperByShipperId(url, createdShipper.shipperId, []);
		await deleteEmployeeByEmployeeId(url, createdEmployee.employeeId, []);
		await deleteCustomerByCustomerId(url, createdCustomer.customerId, []);
		await deleteProductByProductId(url, createdProduct.productId, []);
		await deleteSupplierBySupplierId(url, createdSupplier.supplierId, []);
		await deleteCategoryByCategoryId(url, createdCategory.categoryId, []);
	})

	test("Test Product.readProductByProductId", async () => {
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

		compareProduct(productInput, createdProduct);

		const postCreateCount: number = await readProductCount(url, []);

		expect(postCreateCount).toBeGreaterThanOrEqual(initialCount + 1);

		const pagedProduct: Product[] = await readProductByPage(url, initialCount, 1, [], []);

		expect(pagedProduct.length).toBeGreaterThan(0);

		const foundProductByProductId: Product | undefined = await readProductByProductId(url, createdProduct.productId, []);

		if (!foundProductByProductId) {
			throw new Error("Cannot find Product");
		}

		expect(isEqual(foundProductByProductId, createdProduct)).toBeTruthy();

		const changeProduct: ProductInput = copyProductInput(createdProduct);

		changeProduct.productName = randomFixedString(50);
		changeProduct.unit = randomFixedString(25);
		changeProduct.price = randomDecimal(10, 2);

		const updatedProduct: Product | undefined = await updateProduct(url, changeProduct, []);

		if (!updatedProduct) {
			throw new Error("Cannot update Product");
		}

		compareProduct(changeProduct, updatedProduct);

		const deleted: boolean = await deleteProductByProductId(url, createdProduct.productId, []);

		expect(deleted).toBeTruthy();

		await deleteSupplierBySupplierId(url, createdSupplier.supplierId, []);
		await deleteCategoryByCategoryId(url, createdCategory.categoryId, []);
	})

	test("Test Product.readProductByCategory", async () => {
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

		compareProduct(productInput, createdProduct);

		const postCreateCount: number = await readProductCount(url, []);

		expect(postCreateCount).toBeGreaterThanOrEqual(initialCount + 1);

		const pagedProduct: Product[] = await readProductByPage(url, initialCount, 1, [], []);

		expect(pagedProduct.length).toBeGreaterThan(0);

		const foundProductPageFromByCategory: Product[] = await readProductByCategoryPageFrom(url, { categoryId: createdProduct.category.categoryId }, 1, []);
		const filteredProductPageFromByCategory: Product[] = foundProductPageFromByCategory.filter(entity => {
			return isEqual(entity, createdProduct);
		});

		expect(filteredProductPageFromByCategory.length).toEqual(1);

		const changeProduct: ProductInput = copyProductInput(createdProduct);

		changeProduct.productName = randomFixedString(50);
		changeProduct.unit = randomFixedString(25);
		changeProduct.price = randomDecimal(10, 2);

		const updatedProduct: Product | undefined = await updateProduct(url, changeProduct, []);

		if (!updatedProduct) {
			throw new Error("Cannot update Product");
		}

		compareProduct(changeProduct, updatedProduct);

		const deleted: boolean = await deleteProductByCategory(url, { categoryId: createdProduct.category.categoryId }, []);

		expect(deleted).toBeTruthy();

		await deleteSupplierBySupplierId(url, createdSupplier.supplierId, []);
		await deleteCategoryByCategoryId(url, createdCategory.categoryId, []);
	})

	test("Test Product.readProductBySupplier", async () => {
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

		compareProduct(productInput, createdProduct);

		const postCreateCount: number = await readProductCount(url, []);

		expect(postCreateCount).toBeGreaterThanOrEqual(initialCount + 1);

		const pagedProduct: Product[] = await readProductByPage(url, initialCount, 1, [], []);

		expect(pagedProduct.length).toBeGreaterThan(0);

		const foundProductPageFromBySupplier: Product[] = await readProductBySupplierPageFrom(url, { supplierId: createdProduct.supplier.supplierId }, 1, []);
		const filteredProductPageFromBySupplier: Product[] = foundProductPageFromBySupplier.filter(entity => {
			return isEqual(entity, createdProduct);
		});

		expect(filteredProductPageFromBySupplier.length).toEqual(1);

		const changeProduct: ProductInput = copyProductInput(createdProduct);

		changeProduct.productName = randomFixedString(50);
		changeProduct.unit = randomFixedString(25);
		changeProduct.price = randomDecimal(10, 2);

		const updatedProduct: Product | undefined = await updateProduct(url, changeProduct, []);

		if (!updatedProduct) {
			throw new Error("Cannot update Product");
		}

		compareProduct(changeProduct, updatedProduct);

		const deleted: boolean = await deleteProductBySupplier(url, { supplierId: createdProduct.supplier.supplierId }, []);

		expect(deleted).toBeTruthy();

		await deleteSupplierBySupplierId(url, createdSupplier.supplierId, []);
		await deleteCategoryByCategoryId(url, createdCategory.categoryId, []);
	})

	test("Test PurchaseOrder.readPurchaseOrderByOrderId", async () => {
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

		comparePurchaseOrder(purchaseOrderInput, createdPurchaseOrder);

		const postCreateCount: number = await readPurchaseOrderCount(url, []);

		expect(postCreateCount).toBeGreaterThanOrEqual(initialCount + 1);

		const pagedPurchaseOrder: PurchaseOrder[] = await readPurchaseOrderByPage(url, initialCount, 1, [], []);

		expect(pagedPurchaseOrder.length).toBeGreaterThan(0);

		const foundPurchaseOrderByOrderId: PurchaseOrder | undefined = await readPurchaseOrderByOrderId(url, createdPurchaseOrder.orderId, []);

		if (!foundPurchaseOrderByOrderId) {
			throw new Error("Cannot find PurchaseOrder");
		}

		expect(isEqual(foundPurchaseOrderByOrderId, createdPurchaseOrder)).toBeTruthy();

		const changePurchaseOrder: PurchaseOrderInput = copyPurchaseOrderInput(createdPurchaseOrder);
		const updatedPurchaseOrder: PurchaseOrder | undefined = await updatePurchaseOrder(url, changePurchaseOrder, []);

		if (!updatedPurchaseOrder) {
			throw new Error("Cannot update PurchaseOrder");
		}

		expect(isEqual(updatedPurchaseOrder, createdPurchaseOrder)).toBeTruthy();

		const deleted: boolean = await deletePurchaseOrderByOrderId(url, createdPurchaseOrder.orderId, []);

		expect(deleted).toBeTruthy();

		await deleteShipperByShipperId(url, createdShipper.shipperId, []);
		await deleteEmployeeByEmployeeId(url, createdEmployee.employeeId, []);
		await deleteCustomerByCustomerId(url, createdCustomer.customerId, []);
		await deleteProductByProductId(url, createdProduct.productId, []);
		await deleteSupplierBySupplierId(url, createdSupplier.supplierId, []);
		await deleteCategoryByCategoryId(url, createdCategory.categoryId, []);
	})

	test("Test PurchaseOrder.readPurchaseOrderByCustomer", async () => {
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

		comparePurchaseOrder(purchaseOrderInput, createdPurchaseOrder);

		const postCreateCount: number = await readPurchaseOrderCount(url, []);

		expect(postCreateCount).toBeGreaterThanOrEqual(initialCount + 1);

		const pagedPurchaseOrder: PurchaseOrder[] = await readPurchaseOrderByPage(url, initialCount, 1, [], []);

		expect(pagedPurchaseOrder.length).toBeGreaterThan(0);

		const foundPurchaseOrderPageFromByCustomer: PurchaseOrder[] = await readPurchaseOrderByCustomerPageFrom(url, { customerId: createdPurchaseOrder.customer.customerId }, 1, []);
		const filteredPurchaseOrderPageFromByCustomer: PurchaseOrder[] = foundPurchaseOrderPageFromByCustomer.filter(entity => {
			return isEqual(entity, createdPurchaseOrder);
		});

		expect(filteredPurchaseOrderPageFromByCustomer.length).toEqual(1);

		const changePurchaseOrder: PurchaseOrderInput = copyPurchaseOrderInput(createdPurchaseOrder);
		const updatedPurchaseOrder: PurchaseOrder | undefined = await updatePurchaseOrder(url, changePurchaseOrder, []);

		if (!updatedPurchaseOrder) {
			throw new Error("Cannot update PurchaseOrder");
		}

		expect(isEqual(updatedPurchaseOrder, createdPurchaseOrder)).toBeTruthy();

		const deleted: boolean = await deletePurchaseOrderByCustomer(url, { customerId: createdPurchaseOrder.customer.customerId }, []);

		expect(deleted).toBeTruthy();

		await deleteShipperByShipperId(url, createdShipper.shipperId, []);
		await deleteEmployeeByEmployeeId(url, createdEmployee.employeeId, []);
		await deleteCustomerByCustomerId(url, createdCustomer.customerId, []);
		await deleteProductByProductId(url, createdProduct.productId, []);
		await deleteSupplierBySupplierId(url, createdSupplier.supplierId, []);
		await deleteCategoryByCategoryId(url, createdCategory.categoryId, []);
	})

	test("Test PurchaseOrder.readPurchaseOrderByEmployee", async () => {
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

		comparePurchaseOrder(purchaseOrderInput, createdPurchaseOrder);

		const postCreateCount: number = await readPurchaseOrderCount(url, []);

		expect(postCreateCount).toBeGreaterThanOrEqual(initialCount + 1);

		const pagedPurchaseOrder: PurchaseOrder[] = await readPurchaseOrderByPage(url, initialCount, 1, [], []);

		expect(pagedPurchaseOrder.length).toBeGreaterThan(0);

		const foundPurchaseOrderPageFromByEmployee: PurchaseOrder[] = await readPurchaseOrderByEmployeePageFrom(url, { employeeId: createdPurchaseOrder.employee.employeeId }, 1, []);
		const filteredPurchaseOrderPageFromByEmployee: PurchaseOrder[] = foundPurchaseOrderPageFromByEmployee.filter(entity => {
			return isEqual(entity, createdPurchaseOrder);
		});

		expect(filteredPurchaseOrderPageFromByEmployee.length).toEqual(1);

		const changePurchaseOrder: PurchaseOrderInput = copyPurchaseOrderInput(createdPurchaseOrder);
		const updatedPurchaseOrder: PurchaseOrder | undefined = await updatePurchaseOrder(url, changePurchaseOrder, []);

		if (!updatedPurchaseOrder) {
			throw new Error("Cannot update PurchaseOrder");
		}

		expect(isEqual(updatedPurchaseOrder, createdPurchaseOrder)).toBeTruthy();

		const deleted: boolean = await deletePurchaseOrderByEmployee(url, { employeeId: createdPurchaseOrder.employee.employeeId }, []);

		expect(deleted).toBeTruthy();

		await deleteShipperByShipperId(url, createdShipper.shipperId, []);
		await deleteEmployeeByEmployeeId(url, createdEmployee.employeeId, []);
		await deleteCustomerByCustomerId(url, createdCustomer.customerId, []);
		await deleteProductByProductId(url, createdProduct.productId, []);
		await deleteSupplierBySupplierId(url, createdSupplier.supplierId, []);
		await deleteCategoryByCategoryId(url, createdCategory.categoryId, []);
	})

	test("Test PurchaseOrder.readPurchaseOrderByShipper", async () => {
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

		comparePurchaseOrder(purchaseOrderInput, createdPurchaseOrder);

		const postCreateCount: number = await readPurchaseOrderCount(url, []);

		expect(postCreateCount).toBeGreaterThanOrEqual(initialCount + 1);

		const pagedPurchaseOrder: PurchaseOrder[] = await readPurchaseOrderByPage(url, initialCount, 1, [], []);

		expect(pagedPurchaseOrder.length).toBeGreaterThan(0);

		const foundPurchaseOrderPageFromByShipper: PurchaseOrder[] = await readPurchaseOrderByShipperPageFrom(url, { shipperId: createdPurchaseOrder.shipper.shipperId }, 1, []);
		const filteredPurchaseOrderPageFromByShipper: PurchaseOrder[] = foundPurchaseOrderPageFromByShipper.filter(entity => {
			return isEqual(entity, createdPurchaseOrder);
		});

		expect(filteredPurchaseOrderPageFromByShipper.length).toEqual(1);

		const changePurchaseOrder: PurchaseOrderInput = copyPurchaseOrderInput(createdPurchaseOrder);
		const updatedPurchaseOrder: PurchaseOrder | undefined = await updatePurchaseOrder(url, changePurchaseOrder, []);

		if (!updatedPurchaseOrder) {
			throw new Error("Cannot update PurchaseOrder");
		}

		expect(isEqual(updatedPurchaseOrder, createdPurchaseOrder)).toBeTruthy();

		const deleted: boolean = await deletePurchaseOrderByShipper(url, { shipperId: createdPurchaseOrder.shipper.shipperId }, []);

		expect(deleted).toBeTruthy();

		await deleteShipperByShipperId(url, createdShipper.shipperId, []);
		await deleteEmployeeByEmployeeId(url, createdEmployee.employeeId, []);
		await deleteCustomerByCustomerId(url, createdCustomer.customerId, []);
		await deleteProductByProductId(url, createdProduct.productId, []);
		await deleteSupplierBySupplierId(url, createdSupplier.supplierId, []);
		await deleteCategoryByCategoryId(url, createdCategory.categoryId, []);
	})

	test("Test Shipper.readShipperByShipperId", async () => {
		const initialCount: number = await readShipperCount(url, []);
		const shipperInput: ShipperInput = createShipperInput();
		const createdShipper: Shipper | undefined = await createShipper(url, shipperInput, []);

		if (!createdShipper) {
			throw new Error("Cannot create Shipper");
		}

		compareShipper(shipperInput, createdShipper);

		const postCreateCount: number = await readShipperCount(url, []);

		expect(postCreateCount).toBeGreaterThanOrEqual(initialCount + 1);

		const pagedShipper: Shipper[] = await readShipperByPage(url, initialCount, 1, [], []);

		expect(pagedShipper.length).toBeGreaterThan(0);

		const foundShipperByShipperId: Shipper | undefined = await readShipperByShipperId(url, createdShipper.shipperId, []);

		if (!foundShipperByShipperId) {
			throw new Error("Cannot find Shipper");
		}

		expect(isEqual(foundShipperByShipperId, createdShipper)).toBeTruthy();

		const changeShipper: ShipperInput = copyShipperInput(createdShipper);

		changeShipper.shipperName = randomFixedString(25);
		changeShipper.phone = randomFixedString(15);

		const updatedShipper: Shipper | undefined = await updateShipper(url, changeShipper, []);

		if (!updatedShipper) {
			throw new Error("Cannot update Shipper");
		}

		compareShipper(changeShipper, updatedShipper);

		const deleted: boolean = await deleteShipperByShipperId(url, createdShipper.shipperId, []);

		expect(deleted).toBeTruthy();
	})

	test("Test Supplier.readSupplierBySupplierId", async () => {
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

		compareSupplier(supplierInput, createdSupplier);

		const postCreateCount: number = await readSupplierCount(url, []);

		expect(postCreateCount).toBeGreaterThanOrEqual(initialCount + 1);

		const pagedSupplier: Supplier[] = await readSupplierByPage(url, initialCount, 1, [], []);

		expect(pagedSupplier.length).toBeGreaterThan(0);

		const foundSupplierBySupplierId: Supplier | undefined = await readSupplierBySupplierId(url, createdSupplier.supplierId, []);

		if (!foundSupplierBySupplierId) {
			throw new Error("Cannot find Supplier");
		}

		expect(isEqual(foundSupplierBySupplierId, createdSupplier)).toBeTruthy();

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

		compareSupplier(changeSupplier, updatedSupplier);

		const deleted: boolean = await deleteSupplierBySupplierId(url, createdSupplier.supplierId, []);

		expect(deleted).toBeTruthy();

		await deleteCategoryByCategoryId(url, createdCategory.categoryId, []);
	})

})
describe("DAO Tests", () => {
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
	test("Test Customer", async () => {
		const max: number = 10;
		const customerDao: ICustomerDao = dao.getCustomerDao();
		const initialCount: number = await customerDao.readCustomerCount();
		const createdCustomer: Customer[] = [];

		for (const _ of Array(max)) {
			const customerInput: CustomerInput = createCustomerInput();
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

		const foundCustomerPageAfterByCustomerId: Customer[] = await dao.getCustomerDao().readCustomerByCustomerIdPageAfter(createdCustomer[0].customerId, 9);
		const filteredCustomerPageAfterByCustomerId: Customer[] = foundCustomerPageAfterByCustomerId.filter((entity, index) => {
			return isEqual(entity, createdCustomer[index + 1]);
		});

		expect(filteredCustomerPageAfterByCustomerId.length).toEqual(9);

		for (const [index, entity] of createdCustomer.entries()) {
			const deleted: number = await dao.getCustomerDao().deleteCustomerByCustomerId(entity.customerId);

			expect(deleted).toBeTruthy();
		}
	})
	test("Test Employee", async () => {
		const max: number = 10;
		const employeeDao: IEmployeeDao = dao.getEmployeeDao();
		const initialCount: number = await employeeDao.readEmployeeCount();
		const createdEmployee: Employee[] = [];

		for (const _ of Array(max)) {
			const employeeInput: EmployeeInput = createEmployeeInput();
			const employee = await employeeDao.createEmployee(employeeInput);

			expect(employee).not.toBeNull();

			createdEmployee.push(employee!);
		}

		const postCreateCount: number = await employeeDao.readEmployeeCount();

		expect(postCreateCount).toBeGreaterThanOrEqual(initialCount + max);

		const pagedEmployee: Employee[] = await dao.getEmployeeDao().readEmployeeByPage(initialCount, 1, []);

		expect(pagedEmployee.length).toBeGreaterThan(0);

		const foundEmployeeByEmployeeId: Employee | null = await dao.getEmployeeDao().readEmployeeByEmployeeId(createdEmployee[0].employeeId);

		if (!foundEmployeeByEmployeeId) {
			throw new Error("Cannot find Employee");
		}

		expect(isEqual(foundEmployeeByEmployeeId, createdEmployee[0])).toBeTruthy();

		const foundEmployeePageAfterByEmployeeId: Employee[] = await dao.getEmployeeDao().readEmployeeByEmployeeIdPageAfter(createdEmployee[0].employeeId, 9);
		const filteredEmployeePageAfterByEmployeeId: Employee[] = foundEmployeePageAfterByEmployeeId.filter((entity, index) => {
			return isEqual(entity, createdEmployee[index + 1]);
		});

		expect(filteredEmployeePageAfterByEmployeeId.length).toEqual(9);

		for (const [index, entity] of createdEmployee.entries()) {
			const deleted: number = await dao.getEmployeeDao().deleteEmployeeByEmployeeId(entity.employeeId);

			expect(deleted).toBeTruthy();
		}
	})
	test("Test OrderDetail", async () => {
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

			expect(orderDetail).not.toBeNull();

			createdOrderDetail.push(orderDetail!);
		}

		const postCreateCount: number = await orderDetailDao.readOrderDetailCount();

		expect(postCreateCount).toBeGreaterThanOrEqual(initialCount + max);

		const pagedOrderDetail: OrderDetail[] = await dao.getOrderDetailDao().readOrderDetailByPage(initialCount, 1, []);

		expect(pagedOrderDetail.length).toBeGreaterThan(0);

		const foundOrderDetailByOrderDetailId: OrderDetail | null = await dao.getOrderDetailDao().readOrderDetailByOrderDetailId(createdOrderDetail[0].orderDetailId);

		if (!foundOrderDetailByOrderDetailId) {
			throw new Error("Cannot find OrderDetail");
		}

		expect(isEqual(foundOrderDetailByOrderDetailId, createdOrderDetail[0])).toBeTruthy();

		const foundOrderDetailPageFromByProduct: OrderDetail[] = await dao.getOrderDetailDao().readOrderDetailByProductPageFrom({ productId: createdOrderDetail[0].product.productId }, 1);
		const filteredOrderDetailPageFromByProduct: OrderDetail[] = foundOrderDetailPageFromByProduct.filter(entity => {
			return isEqual(entity, createdOrderDetail[0]);
		});

		expect(filteredOrderDetailPageFromByProduct.length).toEqual(1);

		const foundOrderDetailPageFromByPurchaseOrder: OrderDetail[] = await dao.getOrderDetailDao().readOrderDetailByPurchaseOrderPageFrom({ orderId: createdOrderDetail[0].purchaseOrder.orderId }, 1);
		const filteredOrderDetailPageFromByPurchaseOrder: OrderDetail[] = foundOrderDetailPageFromByPurchaseOrder.filter(entity => {
			return isEqual(entity, createdOrderDetail[0]);
		});

		expect(filteredOrderDetailPageFromByPurchaseOrder.length).toEqual(1);

		const foundOrderDetailPageAfterByOrderDetailId: OrderDetail[] = await dao.getOrderDetailDao().readOrderDetailByOrderDetailIdPageAfter(createdOrderDetail[0].orderDetailId, 9);
		const filteredOrderDetailPageAfterByOrderDetailId: OrderDetail[] = foundOrderDetailPageAfterByOrderDetailId.filter((entity, index) => {
			return isEqual(entity, createdOrderDetail[index + 1]);
		});

		expect(filteredOrderDetailPageAfterByOrderDetailId.length).toEqual(9);

		for (const [index, entity] of createdOrderDetail.entries()) {
			const deleted: number = await dao.getOrderDetailDao().deleteOrderDetailByOrderDetailId(entity.orderDetailId);

			expect(deleted).toBeTruthy();

			await dao.getCategoryDao().deleteCategoryByCategoryId(createdCategoryHierarchy[index].categoryId);
			await dao.getSupplierDao().deleteSupplierBySupplierId(createdSupplierHierarchy[index].supplierId);
			await dao.getProductDao().deleteProductByProductId(createdProductHierarchy[index].productId);
			await dao.getCustomerDao().deleteCustomerByCustomerId(createdCustomerHierarchy[index].customerId);
			await dao.getEmployeeDao().deleteEmployeeByEmployeeId(createdEmployeeHierarchy[index].employeeId);
			await dao.getShipperDao().deleteShipperByShipperId(createdShipperHierarchy[index].shipperId);
			await dao.getPurchaseOrderDao().deletePurchaseOrderByOrderId(createdPurchaseOrderHierarchy[index].orderId);
		}
	})
	test("Test Product", async () => {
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

			expect(product).not.toBeNull();

			createdProduct.push(product!);
		}

		const postCreateCount: number = await productDao.readProductCount();

		expect(postCreateCount).toBeGreaterThanOrEqual(initialCount + max);

		const pagedProduct: Product[] = await dao.getProductDao().readProductByPage(initialCount, 1, []);

		expect(pagedProduct.length).toBeGreaterThan(0);

		const foundProductByProductId: Product | null = await dao.getProductDao().readProductByProductId(createdProduct[0].productId);

		if (!foundProductByProductId) {
			throw new Error("Cannot find Product");
		}

		expect(isEqual(foundProductByProductId, createdProduct[0])).toBeTruthy();

		const foundProductPageFromByCategory: Product[] = await dao.getProductDao().readProductByCategoryPageFrom({ categoryId: createdProduct[0].category.categoryId }, 1);
		const filteredProductPageFromByCategory: Product[] = foundProductPageFromByCategory.filter(entity => {
			return isEqual(entity, createdProduct[0]);
		});

		expect(filteredProductPageFromByCategory.length).toEqual(1);

		const foundProductPageFromBySupplier: Product[] = await dao.getProductDao().readProductBySupplierPageFrom({ supplierId: createdProduct[0].supplier.supplierId }, 1);
		const filteredProductPageFromBySupplier: Product[] = foundProductPageFromBySupplier.filter(entity => {
			return isEqual(entity, createdProduct[0]);
		});

		expect(filteredProductPageFromBySupplier.length).toEqual(1);

		const foundProductPageAfterByProductId: Product[] = await dao.getProductDao().readProductByProductIdPageAfter(createdProduct[0].productId, 9);
		const filteredProductPageAfterByProductId: Product[] = foundProductPageAfterByProductId.filter((entity, index) => {
			return isEqual(entity, createdProduct[index + 1]);
		});

		expect(filteredProductPageAfterByProductId.length).toEqual(9);

		for (const [index, entity] of createdProduct.entries()) {
			const deleted: number = await dao.getProductDao().deleteProductByProductId(entity.productId);

			expect(deleted).toBeTruthy();

			await dao.getCategoryDao().deleteCategoryByCategoryId(createdCategoryHierarchy[index].categoryId);
			await dao.getSupplierDao().deleteSupplierBySupplierId(createdSupplierHierarchy[index].supplierId);
		}
	})
	test("Test PurchaseOrder", async () => {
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

			expect(purchaseOrder).not.toBeNull();

			createdPurchaseOrder.push(purchaseOrder!);
		}

		const postCreateCount: number = await purchaseOrderDao.readPurchaseOrderCount();

		expect(postCreateCount).toBeGreaterThanOrEqual(initialCount + max);

		const pagedPurchaseOrder: PurchaseOrder[] = await dao.getPurchaseOrderDao().readPurchaseOrderByPage(initialCount, 1, []);

		expect(pagedPurchaseOrder.length).toBeGreaterThan(0);

		const foundPurchaseOrderByOrderId: PurchaseOrder | null = await dao.getPurchaseOrderDao().readPurchaseOrderByOrderId(createdPurchaseOrder[0].orderId);

		if (!foundPurchaseOrderByOrderId) {
			throw new Error("Cannot find PurchaseOrder");
		}

		expect(isEqual(foundPurchaseOrderByOrderId, createdPurchaseOrder[0])).toBeTruthy();

		const foundPurchaseOrderPageFromByCustomer: PurchaseOrder[] = await dao.getPurchaseOrderDao().readPurchaseOrderByCustomerPageFrom({ customerId: createdPurchaseOrder[0].customer.customerId }, 1);
		const filteredPurchaseOrderPageFromByCustomer: PurchaseOrder[] = foundPurchaseOrderPageFromByCustomer.filter(entity => {
			return isEqual(entity, createdPurchaseOrder[0]);
		});

		expect(filteredPurchaseOrderPageFromByCustomer.length).toEqual(1);

		const foundPurchaseOrderPageFromByEmployee: PurchaseOrder[] = await dao.getPurchaseOrderDao().readPurchaseOrderByEmployeePageFrom({ employeeId: createdPurchaseOrder[0].employee.employeeId }, 1);
		const filteredPurchaseOrderPageFromByEmployee: PurchaseOrder[] = foundPurchaseOrderPageFromByEmployee.filter(entity => {
			return isEqual(entity, createdPurchaseOrder[0]);
		});

		expect(filteredPurchaseOrderPageFromByEmployee.length).toEqual(1);

		const foundPurchaseOrderPageFromByShipper: PurchaseOrder[] = await dao.getPurchaseOrderDao().readPurchaseOrderByShipperPageFrom({ shipperId: createdPurchaseOrder[0].shipper.shipperId }, 1);
		const filteredPurchaseOrderPageFromByShipper: PurchaseOrder[] = foundPurchaseOrderPageFromByShipper.filter(entity => {
			return isEqual(entity, createdPurchaseOrder[0]);
		});

		expect(filteredPurchaseOrderPageFromByShipper.length).toEqual(1);

		const foundPurchaseOrderPageAfterByOrderId: PurchaseOrder[] = await dao.getPurchaseOrderDao().readPurchaseOrderByOrderIdPageAfter(createdPurchaseOrder[0].orderId, 9);
		const filteredPurchaseOrderPageAfterByOrderId: PurchaseOrder[] = foundPurchaseOrderPageAfterByOrderId.filter((entity, index) => {
			return isEqual(entity, createdPurchaseOrder[index + 1]);
		});

		expect(filteredPurchaseOrderPageAfterByOrderId.length).toEqual(9);

		for (const [index, entity] of createdPurchaseOrder.entries()) {
			const deleted: number = await dao.getPurchaseOrderDao().deletePurchaseOrderByOrderId(entity.orderId);

			expect(deleted).toBeTruthy();

			await dao.getCategoryDao().deleteCategoryByCategoryId(createdCategoryHierarchy[index].categoryId);
			await dao.getSupplierDao().deleteSupplierBySupplierId(createdSupplierHierarchy[index].supplierId);
			await dao.getProductDao().deleteProductByProductId(createdProductHierarchy[index].productId);
			await dao.getCustomerDao().deleteCustomerByCustomerId(createdCustomerHierarchy[index].customerId);
			await dao.getEmployeeDao().deleteEmployeeByEmployeeId(createdEmployeeHierarchy[index].employeeId);
			await dao.getShipperDao().deleteShipperByShipperId(createdShipperHierarchy[index].shipperId);
		}
	})
	test("Test Shipper", async () => {
		const max: number = 10;
		const shipperDao: IShipperDao = dao.getShipperDao();
		const initialCount: number = await shipperDao.readShipperCount();
		const createdShipper: Shipper[] = [];

		for (const _ of Array(max)) {
			const shipperInput: ShipperInput = createShipperInput();
			const shipper = await shipperDao.createShipper(shipperInput);

			expect(shipper).not.toBeNull();

			createdShipper.push(shipper!);
		}

		const postCreateCount: number = await shipperDao.readShipperCount();

		expect(postCreateCount).toBeGreaterThanOrEqual(initialCount + max);

		const pagedShipper: Shipper[] = await dao.getShipperDao().readShipperByPage(initialCount, 1, []);

		expect(pagedShipper.length).toBeGreaterThan(0);

		const foundShipperByShipperId: Shipper | null = await dao.getShipperDao().readShipperByShipperId(createdShipper[0].shipperId);

		if (!foundShipperByShipperId) {
			throw new Error("Cannot find Shipper");
		}

		expect(isEqual(foundShipperByShipperId, createdShipper[0])).toBeTruthy();

		const foundShipperPageAfterByShipperId: Shipper[] = await dao.getShipperDao().readShipperByShipperIdPageAfter(createdShipper[0].shipperId, 9);
		const filteredShipperPageAfterByShipperId: Shipper[] = foundShipperPageAfterByShipperId.filter((entity, index) => {
			return isEqual(entity, createdShipper[index + 1]);
		});

		expect(filteredShipperPageAfterByShipperId.length).toEqual(9);

		for (const [index, entity] of createdShipper.entries()) {
			const deleted: number = await dao.getShipperDao().deleteShipperByShipperId(entity.shipperId);

			expect(deleted).toBeTruthy();
		}
	})
	test("Test Supplier", async () => {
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

			expect(supplier).not.toBeNull();

			createdSupplier.push(supplier!);
		}

		const postCreateCount: number = await supplierDao.readSupplierCount();

		expect(postCreateCount).toBeGreaterThanOrEqual(initialCount + max);

		const pagedSupplier: Supplier[] = await dao.getSupplierDao().readSupplierByPage(initialCount, 1, []);

		expect(pagedSupplier.length).toBeGreaterThan(0);

		const foundSupplierBySupplierId: Supplier | null = await dao.getSupplierDao().readSupplierBySupplierId(createdSupplier[0].supplierId);

		if (!foundSupplierBySupplierId) {
			throw new Error("Cannot find Supplier");
		}

		expect(isEqual(foundSupplierBySupplierId, createdSupplier[0])).toBeTruthy();

		const foundSupplierPageAfterBySupplierId: Supplier[] = await dao.getSupplierDao().readSupplierBySupplierIdPageAfter(createdSupplier[0].supplierId, 9);
		const filteredSupplierPageAfterBySupplierId: Supplier[] = foundSupplierPageAfterBySupplierId.filter((entity, index) => {
			return isEqual(entity, createdSupplier[index + 1]);
		});

		expect(filteredSupplierPageAfterBySupplierId.length).toEqual(9);

		for (const [index, entity] of createdSupplier.entries()) {
			const deleted: number = await dao.getSupplierDao().deleteSupplierBySupplierId(entity.supplierId);

			expect(deleted).toBeTruthy();

			await dao.getCategoryDao().deleteCategoryByCategoryId(createdCategoryHierarchy[index].categoryId);
		}
	})
})
