import { cloneDeep } from 'es-toolkit';
import 'dotenv/config';
import { GraphQLDate } from 'graphql-scalars';

import { Category, CategoryInput, CategoryRefInput, Customer, CustomerInput, CustomerRefInput, Employee, EmployeeInput, EmployeeRefInput, EntitySubscription, OrderDetail, OrderDetailInput, Product, ProductInput, ProductRefInput, PurchaseOrder, PurchaseOrderInput, PurchaseOrderRefInput, Shipper, ShipperInput, ShipperRefInput, SortOrder, SubscriptionEntityDelete, Supplier, SupplierInput, SupplierRefInput } from '../model/GraphQLModel.js';
import { CompleteMutation, CompleteQuery, CompleteSubscription, EmptyMutation, EmptyQuery, EmptySubscription, MutationClient, QueryClient, SubscriptionClient } from './ClientModel.js';
import { GQLMutationResult, GQLQueryResult, GQLSubscriptionResult, GQLSubscriptionSink, Header, executeMutation, executeQuery, executeSubscription, getMutation, getQuery, getSubscription } from './Client.js';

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
	const args = { category };
	const result: GQLMutationResult = await executeMutation(url, "createCategory", gql, args, headers);

	if (result.error != "") {
		throw new Error(result.error);
	}

	if (!result.mutation.category.createCategory) {
		return undefined;
	}

	return decodeCategory(result.mutation.category.createCategory);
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

export async function createEmployee(url: string, employee: EmployeeInput, headers: Header[]): Promise<Employee | undefined> {
	const client: MutationClient = cloneDeep(EmptyMutation);

	client.employee.createEmployee = cloneDeep(CompleteMutation.employee.createEmployee);
	client.__operation = {
		name: "createEmployee",
		arguments: [
			{ argName: "$employee", typeName: "EmployeeInput!" }
		]
	};

	const gql: string = getMutation(client);
	const args = { employee: encodeEmployeeInput(employee) };
	const result: GQLMutationResult = await executeMutation(url, "createEmployee", gql, args, headers);

	if (result.error != "") {
		throw new Error(result.error);
	}

	if (!result.mutation.employee.createEmployee) {
		return undefined;
	}

	return decodeEmployee(result.mutation.employee.createEmployee);
}

export async function createOrderDetail(url: string, orderDetail: OrderDetailInput, headers: Header[]): Promise<OrderDetail | undefined> {
	const client: MutationClient = cloneDeep(EmptyMutation);

	client.orderDetail.createOrderDetail = cloneDeep(CompleteMutation.orderDetail.createOrderDetail);
	client.__operation = {
		name: "createOrderDetail",
		arguments: [
			{ argName: "$orderDetail", typeName: "OrderDetailInput!" }
		]
	};

	const gql: string = getMutation(client);
	const args = { orderDetail };
	const result: GQLMutationResult = await executeMutation(url, "createOrderDetail", gql, args, headers);

	if (result.error != "") {
		throw new Error(result.error);
	}

	if (!result.mutation.orderDetail.createOrderDetail) {
		return undefined;
	}

	return decodeOrderDetail(result.mutation.orderDetail.createOrderDetail);
}

export async function createProduct(url: string, product: ProductInput, headers: Header[]): Promise<Product | undefined> {
	const client: MutationClient = cloneDeep(EmptyMutation);

	client.product.createProduct = cloneDeep(CompleteMutation.product.createProduct);
	client.__operation = {
		name: "createProduct",
		arguments: [
			{ argName: "$product", typeName: "ProductInput!" }
		]
	};

	const gql: string = getMutation(client);
	const args = { product };
	const result: GQLMutationResult = await executeMutation(url, "createProduct", gql, args, headers);

	if (result.error != "") {
		throw new Error(result.error);
	}

	if (!result.mutation.product.createProduct) {
		return undefined;
	}

	return decodeProduct(result.mutation.product.createProduct);
}

export async function createPurchaseOrder(url: string, purchaseOrder: PurchaseOrderInput, headers: Header[]): Promise<PurchaseOrder | undefined> {
	const client: MutationClient = cloneDeep(EmptyMutation);

	client.purchaseOrder.createPurchaseOrder = cloneDeep(CompleteMutation.purchaseOrder.createPurchaseOrder);
	client.__operation = {
		name: "createPurchaseOrder",
		arguments: [
			{ argName: "$purchaseOrder", typeName: "PurchaseOrderInput!" }
		]
	};

	const gql: string = getMutation(client);
	const args = { purchaseOrder: encodePurchaseOrderInput(purchaseOrder) };
	const result: GQLMutationResult = await executeMutation(url, "createPurchaseOrder", gql, args, headers);

	if (result.error != "") {
		throw new Error(result.error);
	}

	if (!result.mutation.purchaseOrder.createPurchaseOrder) {
		return undefined;
	}

	return decodePurchaseOrder(result.mutation.purchaseOrder.createPurchaseOrder);
}

export async function createShipper(url: string, shipper: ShipperInput, headers: Header[]): Promise<Shipper | undefined> {
	const client: MutationClient = cloneDeep(EmptyMutation);

	client.shipper.createShipper = cloneDeep(CompleteMutation.shipper.createShipper);
	client.__operation = {
		name: "createShipper",
		arguments: [
			{ argName: "$shipper", typeName: "ShipperInput!" }
		]
	};

	const gql: string = getMutation(client);
	const args = { shipper: encodeShipperInput(shipper) };
	const result: GQLMutationResult = await executeMutation(url, "createShipper", gql, args, headers);

	if (result.error != "") {
		throw new Error(result.error);
	}

	if (!result.mutation.shipper.createShipper) {
		return undefined;
	}

	return decodeShipper(result.mutation.shipper.createShipper);
}

export async function createSupplier(url: string, supplier: SupplierInput, headers: Header[]): Promise<Supplier | undefined> {
	const client: MutationClient = cloneDeep(EmptyMutation);

	client.supplier.createSupplier = cloneDeep(CompleteMutation.supplier.createSupplier);
	client.__operation = {
		name: "createSupplier",
		arguments: [
			{ argName: "$supplier", typeName: "SupplierInput!" }
		]
	};

	const gql: string = getMutation(client);
	const args = { supplier };
	const result: GQLMutationResult = await executeMutation(url, "createSupplier", gql, args, headers);

	if (result.error != "") {
		throw new Error(result.error);
	}

	if (!result.mutation.supplier.createSupplier) {
		return undefined;
	}

	return decodeSupplier(result.mutation.supplier.createSupplier);
}

export function decodeCategory(args: Category): Category {
	const category: any = cloneDeep(args);

	category.product = category.product.map(product => {
		product.orderDetail = product.orderDetail.map(orderDetail => {
			orderDetail.purchaseOrder.orderDate = GraphQLDate.parseValue(orderDetail.purchaseOrder.orderDate);
			orderDetail.purchaseOrder.employee.birthDate = GraphQLDate.parseValue(orderDetail.purchaseOrder.employee.birthDate);
			return orderDetail;
		})
		return product;
	})

	return category;
}

export function decodeCustomer(args: Customer): Customer {
	const customer: any = cloneDeep(args);

	customer.purchaseOrder = customer.purchaseOrder.map(purchaseOrder => {
		purchaseOrder.orderDate = GraphQLDate.parseValue(purchaseOrder.orderDate);
		purchaseOrder.orderDetail = purchaseOrder.orderDetail.map(orderDetail => {
			return orderDetail;
		})
		purchaseOrder.employee.birthDate = GraphQLDate.parseValue(purchaseOrder.employee.birthDate);
		return purchaseOrder;
	})

	return customer;
}

export function decodeEmployee(args: Employee): Employee {
	const employee: any = cloneDeep(args);

	employee.birthDate = GraphQLDate.parseValue(employee.birthDate);
	employee.purchaseOrder = employee.purchaseOrder.map(purchaseOrder => {
		purchaseOrder.orderDate = GraphQLDate.parseValue(purchaseOrder.orderDate);
		purchaseOrder.orderDetail = purchaseOrder.orderDetail.map(orderDetail => {
			return orderDetail;
		})
		return purchaseOrder;
	})

	return employee;
}

export function decodeOrderDetail(args: OrderDetail): OrderDetail {
	const orderDetail: any = cloneDeep(args);

	orderDetail.purchaseOrder.orderDate = GraphQLDate.parseValue(orderDetail.purchaseOrder.orderDate);
	orderDetail.purchaseOrder.employee.birthDate = GraphQLDate.parseValue(orderDetail.purchaseOrder.employee.birthDate);

	return orderDetail;
}

export function decodeProduct(args: Product): Product {
	const product: any = cloneDeep(args);

	product.orderDetail = product.orderDetail.map(orderDetail => {
		orderDetail.purchaseOrder.orderDate = GraphQLDate.parseValue(orderDetail.purchaseOrder.orderDate);
		orderDetail.purchaseOrder.employee.birthDate = GraphQLDate.parseValue(orderDetail.purchaseOrder.employee.birthDate);
		return orderDetail;
	})

	return product;
}

export function decodePurchaseOrder(args: PurchaseOrder): PurchaseOrder {
	const purchaseOrder: any = cloneDeep(args);

	purchaseOrder.orderDate = GraphQLDate.parseValue(purchaseOrder.orderDate);
	purchaseOrder.employee.birthDate = GraphQLDate.parseValue(purchaseOrder.employee.birthDate);

	return purchaseOrder;
}

export function decodeShipper(args: Shipper): Shipper {
	const shipper: any = cloneDeep(args);

	shipper.purchaseOrder = shipper.purchaseOrder.map(purchaseOrder => {
		purchaseOrder.orderDate = GraphQLDate.parseValue(purchaseOrder.orderDate);
		purchaseOrder.orderDetail = purchaseOrder.orderDetail.map(orderDetail => {
			return orderDetail;
		})
		purchaseOrder.employee.birthDate = GraphQLDate.parseValue(purchaseOrder.employee.birthDate);
		return purchaseOrder;
	})

	return shipper;
}

export function decodeSupplier(args: Supplier): Supplier {
	const supplier: any = cloneDeep(args);

	supplier.product = supplier.product.map(product => {
		product.orderDetail = product.orderDetail.map(orderDetail => {
			orderDetail.purchaseOrder.orderDate = GraphQLDate.parseValue(orderDetail.purchaseOrder.orderDate);
			orderDetail.purchaseOrder.employee.birthDate = GraphQLDate.parseValue(orderDetail.purchaseOrder.employee.birthDate);
			return orderDetail;
		})
		return product;
	})

	return supplier;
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

export async function deleteEmployeeByEmployeeId(url: string, employeeId: number, headers: Header[]): Promise<boolean> {
	const client: MutationClient = cloneDeep(EmptyMutation);

	client.employee.deleteEmployeeByEmployeeId = cloneDeep(CompleteMutation.employee.deleteEmployeeByEmployeeId);
	client.__operation = {
		name: "deleteEmployeeByEmployeeId",
		arguments: [
			{ argName: "$employeeId", typeName: "Int!" }
		]
	};

	const gql: string = getMutation(client);
	const args = { employeeId };
	const result: GQLMutationResult = await executeMutation(url, "deleteEmployeeByEmployeeId", gql, args, headers);

	if (result.error != "") {
		throw new Error(result.error);
	}

	return result.mutation.employee.deleteEmployeeByEmployeeId;
}

export async function deleteOrderDetailByOrderDetailId(url: string, orderDetailId: number, headers: Header[]): Promise<boolean> {
	const client: MutationClient = cloneDeep(EmptyMutation);

	client.orderDetail.deleteOrderDetailByOrderDetailId = cloneDeep(CompleteMutation.orderDetail.deleteOrderDetailByOrderDetailId);
	client.__operation = {
		name: "deleteOrderDetailByOrderDetailId",
		arguments: [
			{ argName: "$orderDetailId", typeName: "Int!" }
		]
	};

	const gql: string = getMutation(client);
	const args = { orderDetailId };
	const result: GQLMutationResult = await executeMutation(url, "deleteOrderDetailByOrderDetailId", gql, args, headers);

	if (result.error != "") {
		throw new Error(result.error);
	}

	return result.mutation.orderDetail.deleteOrderDetailByOrderDetailId;
}

export async function deleteOrderDetailByProduct(url: string, product: ProductRefInput, headers: Header[]): Promise<boolean> {
	const client: MutationClient = cloneDeep(EmptyMutation);

	client.orderDetail.deleteOrderDetailByProduct = cloneDeep(CompleteMutation.orderDetail.deleteOrderDetailByProduct);
	client.__operation = {
		name: "deleteOrderDetailByProduct",
		arguments: [
			{ argName: "$product", typeName: "ProductRefInput!" }
		]
	};

	const gql: string = getMutation(client);
	const args = { product };
	const result: GQLMutationResult = await executeMutation(url, "deleteOrderDetailByProduct", gql, args, headers);

	if (result.error != "") {
		throw new Error(result.error);
	}

	return result.mutation.orderDetail.deleteOrderDetailByProduct;
}

export async function deleteOrderDetailByPurchaseOrder(url: string, purchaseOrder: PurchaseOrderRefInput, headers: Header[]): Promise<boolean> {
	const client: MutationClient = cloneDeep(EmptyMutation);

	client.orderDetail.deleteOrderDetailByPurchaseOrder = cloneDeep(CompleteMutation.orderDetail.deleteOrderDetailByPurchaseOrder);
	client.__operation = {
		name: "deleteOrderDetailByPurchaseOrder",
		arguments: [
			{ argName: "$purchaseOrder", typeName: "PurchaseOrderRefInput!" }
		]
	};

	const gql: string = getMutation(client);
	const args = { purchaseOrder };
	const result: GQLMutationResult = await executeMutation(url, "deleteOrderDetailByPurchaseOrder", gql, args, headers);

	if (result.error != "") {
		throw new Error(result.error);
	}

	return result.mutation.orderDetail.deleteOrderDetailByPurchaseOrder;
}

export async function deleteProductByCategory(url: string, category: CategoryRefInput, headers: Header[]): Promise<boolean> {
	const client: MutationClient = cloneDeep(EmptyMutation);

	client.product.deleteProductByCategory = cloneDeep(CompleteMutation.product.deleteProductByCategory);
	client.__operation = {
		name: "deleteProductByCategory",
		arguments: [
			{ argName: "$category", typeName: "CategoryRefInput!" }
		]
	};

	const gql: string = getMutation(client);
	const args = { category };
	const result: GQLMutationResult = await executeMutation(url, "deleteProductByCategory", gql, args, headers);

	if (result.error != "") {
		throw new Error(result.error);
	}

	return result.mutation.product.deleteProductByCategory;
}

export async function deleteProductByProductId(url: string, productId: number, headers: Header[]): Promise<boolean> {
	const client: MutationClient = cloneDeep(EmptyMutation);

	client.product.deleteProductByProductId = cloneDeep(CompleteMutation.product.deleteProductByProductId);
	client.__operation = {
		name: "deleteProductByProductId",
		arguments: [
			{ argName: "$productId", typeName: "Int!" }
		]
	};

	const gql: string = getMutation(client);
	const args = { productId };
	const result: GQLMutationResult = await executeMutation(url, "deleteProductByProductId", gql, args, headers);

	if (result.error != "") {
		throw new Error(result.error);
	}

	return result.mutation.product.deleteProductByProductId;
}

export async function deleteProductBySupplier(url: string, supplier: SupplierRefInput, headers: Header[]): Promise<boolean> {
	const client: MutationClient = cloneDeep(EmptyMutation);

	client.product.deleteProductBySupplier = cloneDeep(CompleteMutation.product.deleteProductBySupplier);
	client.__operation = {
		name: "deleteProductBySupplier",
		arguments: [
			{ argName: "$supplier", typeName: "SupplierRefInput!" }
		]
	};

	const gql: string = getMutation(client);
	const args = { supplier };
	const result: GQLMutationResult = await executeMutation(url, "deleteProductBySupplier", gql, args, headers);

	if (result.error != "") {
		throw new Error(result.error);
	}

	return result.mutation.product.deleteProductBySupplier;
}

export async function deletePurchaseOrderByCustomer(url: string, customer: CustomerRefInput, headers: Header[]): Promise<boolean> {
	const client: MutationClient = cloneDeep(EmptyMutation);

	client.purchaseOrder.deletePurchaseOrderByCustomer = cloneDeep(CompleteMutation.purchaseOrder.deletePurchaseOrderByCustomer);
	client.__operation = {
		name: "deletePurchaseOrderByCustomer",
		arguments: [
			{ argName: "$customer", typeName: "CustomerRefInput!" }
		]
	};

	const gql: string = getMutation(client);
	const args = { customer };
	const result: GQLMutationResult = await executeMutation(url, "deletePurchaseOrderByCustomer", gql, args, headers);

	if (result.error != "") {
		throw new Error(result.error);
	}

	return result.mutation.purchaseOrder.deletePurchaseOrderByCustomer;
}

export async function deletePurchaseOrderByEmployee(url: string, employee: EmployeeRefInput, headers: Header[]): Promise<boolean> {
	const client: MutationClient = cloneDeep(EmptyMutation);

	client.purchaseOrder.deletePurchaseOrderByEmployee = cloneDeep(CompleteMutation.purchaseOrder.deletePurchaseOrderByEmployee);
	client.__operation = {
		name: "deletePurchaseOrderByEmployee",
		arguments: [
			{ argName: "$employee", typeName: "EmployeeRefInput!" }
		]
	};

	const gql: string = getMutation(client);
	const args = { employee };
	const result: GQLMutationResult = await executeMutation(url, "deletePurchaseOrderByEmployee", gql, args, headers);

	if (result.error != "") {
		throw new Error(result.error);
	}

	return result.mutation.purchaseOrder.deletePurchaseOrderByEmployee;
}

export async function deletePurchaseOrderByOrderId(url: string, orderId: number, headers: Header[]): Promise<boolean> {
	const client: MutationClient = cloneDeep(EmptyMutation);

	client.purchaseOrder.deletePurchaseOrderByOrderId = cloneDeep(CompleteMutation.purchaseOrder.deletePurchaseOrderByOrderId);
	client.__operation = {
		name: "deletePurchaseOrderByOrderId",
		arguments: [
			{ argName: "$orderId", typeName: "Int!" }
		]
	};

	const gql: string = getMutation(client);
	const args = { orderId };
	const result: GQLMutationResult = await executeMutation(url, "deletePurchaseOrderByOrderId", gql, args, headers);

	if (result.error != "") {
		throw new Error(result.error);
	}

	return result.mutation.purchaseOrder.deletePurchaseOrderByOrderId;
}

export async function deletePurchaseOrderByShipper(url: string, shipper: ShipperRefInput, headers: Header[]): Promise<boolean> {
	const client: MutationClient = cloneDeep(EmptyMutation);

	client.purchaseOrder.deletePurchaseOrderByShipper = cloneDeep(CompleteMutation.purchaseOrder.deletePurchaseOrderByShipper);
	client.__operation = {
		name: "deletePurchaseOrderByShipper",
		arguments: [
			{ argName: "$shipper", typeName: "ShipperRefInput!" }
		]
	};

	const gql: string = getMutation(client);
	const args = { shipper };
	const result: GQLMutationResult = await executeMutation(url, "deletePurchaseOrderByShipper", gql, args, headers);

	if (result.error != "") {
		throw new Error(result.error);
	}

	return result.mutation.purchaseOrder.deletePurchaseOrderByShipper;
}

export async function deleteShipperByShipperId(url: string, shipperId: number, headers: Header[]): Promise<boolean> {
	const client: MutationClient = cloneDeep(EmptyMutation);

	client.shipper.deleteShipperByShipperId = cloneDeep(CompleteMutation.shipper.deleteShipperByShipperId);
	client.__operation = {
		name: "deleteShipperByShipperId",
		arguments: [
			{ argName: "$shipperId", typeName: "Int!" }
		]
	};

	const gql: string = getMutation(client);
	const args = { shipperId };
	const result: GQLMutationResult = await executeMutation(url, "deleteShipperByShipperId", gql, args, headers);

	if (result.error != "") {
		throw new Error(result.error);
	}

	return result.mutation.shipper.deleteShipperByShipperId;
}

export async function deleteSupplierBySupplierId(url: string, supplierId: number, headers: Header[]): Promise<boolean> {
	const client: MutationClient = cloneDeep(EmptyMutation);

	client.supplier.deleteSupplierBySupplierId = cloneDeep(CompleteMutation.supplier.deleteSupplierBySupplierId);
	client.__operation = {
		name: "deleteSupplierBySupplierId",
		arguments: [
			{ argName: "$supplierId", typeName: "Int!" }
		]
	};

	const gql: string = getMutation(client);
	const args = { supplierId };
	const result: GQLMutationResult = await executeMutation(url, "deleteSupplierBySupplierId", gql, args, headers);

	if (result.error != "") {
		throw new Error(result.error);
	}

	return result.mutation.supplier.deleteSupplierBySupplierId;
}

export function encodeCategoryInput(args: CategoryInput): CategoryInput {
	const category: any = cloneDeep(args);

	return category;
}

export function encodeCustomerInput(args: CustomerInput): CustomerInput {
	const customer: any = cloneDeep(args);

	customer.purchaseOrder = customer.purchaseOrder.map(purchaseOrder => {
		purchaseOrder.orderDate = GraphQLDate.serialize(purchaseOrder.orderDate);
		return purchaseOrder;
	})

	return customer;
}

export function encodeEmployeeInput(args: EmployeeInput): EmployeeInput {
	const employee: any = cloneDeep(args);

	employee.birthDate = GraphQLDate.serialize(employee.birthDate);
	employee.purchaseOrder = employee.purchaseOrder.map(purchaseOrder => {
		purchaseOrder.orderDate = GraphQLDate.serialize(purchaseOrder.orderDate);
		return purchaseOrder;
	})

	return employee;
}

export function encodeOrderDetailInput(args: OrderDetailInput): OrderDetailInput {
	const orderDetail: any = cloneDeep(args);

	return orderDetail;
}

export function encodeProductInput(args: ProductInput): ProductInput {
	const product: any = cloneDeep(args);

	return product;
}

export function encodePurchaseOrderInput(args: PurchaseOrderInput): PurchaseOrderInput {
	const purchaseOrder: any = cloneDeep(args);

	purchaseOrder.orderDate = GraphQLDate.serialize(purchaseOrder.orderDate);

	return purchaseOrder;
}

export function encodeShipperInput(args: ShipperInput): ShipperInput {
	const shipper: any = cloneDeep(args);

	shipper.purchaseOrder = shipper.purchaseOrder.map(purchaseOrder => {
		purchaseOrder.orderDate = GraphQLDate.serialize(purchaseOrder.orderDate);
		return purchaseOrder;
	})

	return shipper;
}

export function encodeSupplierInput(args: SupplierInput): SupplierInput {
	const supplier: any = cloneDeep(args);

	return supplier;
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

export async function readEmployeeByEmployeeId(url: string, employeeId: number, headers: Header[]): Promise<Employee | undefined> {
	const client: QueryClient = cloneDeep(EmptyQuery);

	client.employee.readEmployeeByEmployeeId = cloneDeep(CompleteQuery.employee.readEmployeeByEmployeeId);
	client.__operation = {
		name: "readEmployeeByEmployeeId",
		arguments: [
			{ argName: "$employeeId", typeName: "Int!" }
		]
	};

	const gql: string = getQuery(client);
	const args = { employeeId };
	const result: GQLQueryResult = await executeQuery(url, "readEmployeeByEmployeeId", gql, args, headers);

	if (result.error != "") {
		throw new Error(result.error);
	}

	if (!result.query.employee.readEmployeeByEmployeeId) {
		return undefined;
	}

	return decodeEmployee(result.query.employee.readEmployeeByEmployeeId);
}

export async function readEmployeeByPage(url: string, start: number, limit: number, order: SortOrder[], headers: Header[]): Promise<Employee[]> {
	const client: QueryClient = cloneDeep(EmptyQuery);

	client.employee.readEmployeeByPage = cloneDeep(CompleteQuery.employee.readEmployeeByPage);
	client.__operation = {
		name: "readEmployeeByPage",
		arguments: [
			{ argName: "$start", typeName: "Int!" },
			{ argName: "$limit", typeName: "Int!" },
			{ argName: "$order", typeName: "[SortOrder!]!" }
		]
	};

	const gql: string = getQuery(client);
	const args = { start, limit, order };
	const result: GQLQueryResult = await executeQuery(url, "readEmployeeByPage", gql, args, headers);

	if (result.error != "") {
		throw new Error(result.error);
	}

	return result.query.employee.readEmployeeByPage.map(value => decodeEmployee(value));
}

export async function readEmployeeCount(url: string, headers: Header[]): Promise<number> {
	const client: QueryClient = cloneDeep(EmptyQuery);

	client.employee.readEmployeeCount = cloneDeep(CompleteQuery.employee.readEmployeeCount);
	client.__operation = {
		name: "readEmployeeCount",
		arguments: []
	};

	const gql: string = getQuery(client);
	const args = {};
	const result: GQLQueryResult = await executeQuery(url, "readEmployeeCount", gql, args, headers);

	if (result.error != "") {
		throw new Error(result.error);
	}

	return result.query.employee.readEmployeeCount;
}

export async function readOrderDetailByOrderDetailId(url: string, orderDetailId: number, headers: Header[]): Promise<OrderDetail | undefined> {
	const client: QueryClient = cloneDeep(EmptyQuery);

	client.orderDetail.readOrderDetailByOrderDetailId = cloneDeep(CompleteQuery.orderDetail.readOrderDetailByOrderDetailId);
	client.__operation = {
		name: "readOrderDetailByOrderDetailId",
		arguments: [
			{ argName: "$orderDetailId", typeName: "Int!" }
		]
	};

	const gql: string = getQuery(client);
	const args = { orderDetailId };
	const result: GQLQueryResult = await executeQuery(url, "readOrderDetailByOrderDetailId", gql, args, headers);

	if (result.error != "") {
		throw new Error(result.error);
	}

	if (!result.query.orderDetail.readOrderDetailByOrderDetailId) {
		return undefined;
	}

	return decodeOrderDetail(result.query.orderDetail.readOrderDetailByOrderDetailId);
}

export async function readOrderDetailByPage(url: string, start: number, limit: number, order: SortOrder[], headers: Header[]): Promise<OrderDetail[]> {
	const client: QueryClient = cloneDeep(EmptyQuery);

	client.orderDetail.readOrderDetailByPage = cloneDeep(CompleteQuery.orderDetail.readOrderDetailByPage);
	client.__operation = {
		name: "readOrderDetailByPage",
		arguments: [
			{ argName: "$start", typeName: "Int!" },
			{ argName: "$limit", typeName: "Int!" },
			{ argName: "$order", typeName: "[SortOrder!]!" }
		]
	};

	const gql: string = getQuery(client);
	const args = { start, limit, order };
	const result: GQLQueryResult = await executeQuery(url, "readOrderDetailByPage", gql, args, headers);

	if (result.error != "") {
		throw new Error(result.error);
	}

	return result.query.orderDetail.readOrderDetailByPage.map(value => decodeOrderDetail(value));
}

export async function readOrderDetailByProductPageAfter(url: string, product: ProductRefInput, limit: number, headers: Header[]): Promise<OrderDetail[]> {
	const client: QueryClient = cloneDeep(EmptyQuery);

	client.orderDetail.readOrderDetailByProductPageAfter = cloneDeep(CompleteQuery.orderDetail.readOrderDetailByProductPageAfter);
	client.__operation = {
		name: "readOrderDetailByProductPageAfter",
		arguments: [
			{ argName: "$product", typeName: "ProductRefInput!" },
			{ argName: "$limit", typeName: "Int!" }
		]
	};

	const gql: string = getQuery(client);
	const args = { product, limit };
	const result: GQLQueryResult = await executeQuery(url, "readOrderDetailByProductPageAfter", gql, args, headers);

	if (result.error != "") {
		throw new Error(result.error);
	}

	return result.query.orderDetail.readOrderDetailByProductPageAfter.map(value => decodeOrderDetail(value));
}

export async function readOrderDetailByProductPageFrom(url: string, product: ProductRefInput, limit: number, headers: Header[]): Promise<OrderDetail[]> {
	const client: QueryClient = cloneDeep(EmptyQuery);

	client.orderDetail.readOrderDetailByProductPageFrom = cloneDeep(CompleteQuery.orderDetail.readOrderDetailByProductPageFrom);
	client.__operation = {
		name: "readOrderDetailByProductPageFrom",
		arguments: [
			{ argName: "$product", typeName: "ProductRefInput!" },
			{ argName: "$limit", typeName: "Int!" }
		]
	};

	const gql: string = getQuery(client);
	const args = { product, limit };
	const result: GQLQueryResult = await executeQuery(url, "readOrderDetailByProductPageFrom", gql, args, headers);

	if (result.error != "") {
		throw new Error(result.error);
	}

	return result.query.orderDetail.readOrderDetailByProductPageFrom.map(value => decodeOrderDetail(value));
}

export async function readOrderDetailByPurchaseOrderPageAfter(url: string, purchaseOrder: PurchaseOrderRefInput, limit: number, headers: Header[]): Promise<OrderDetail[]> {
	const client: QueryClient = cloneDeep(EmptyQuery);

	client.orderDetail.readOrderDetailByPurchaseOrderPageAfter = cloneDeep(CompleteQuery.orderDetail.readOrderDetailByPurchaseOrderPageAfter);
	client.__operation = {
		name: "readOrderDetailByPurchaseOrderPageAfter",
		arguments: [
			{ argName: "$purchaseOrder", typeName: "PurchaseOrderRefInput!" },
			{ argName: "$limit", typeName: "Int!" }
		]
	};

	const gql: string = getQuery(client);
	const args = { purchaseOrder, limit };
	const result: GQLQueryResult = await executeQuery(url, "readOrderDetailByPurchaseOrderPageAfter", gql, args, headers);

	if (result.error != "") {
		throw new Error(result.error);
	}

	return result.query.orderDetail.readOrderDetailByPurchaseOrderPageAfter.map(value => decodeOrderDetail(value));
}

export async function readOrderDetailByPurchaseOrderPageFrom(url: string, purchaseOrder: PurchaseOrderRefInput, limit: number, headers: Header[]): Promise<OrderDetail[]> {
	const client: QueryClient = cloneDeep(EmptyQuery);

	client.orderDetail.readOrderDetailByPurchaseOrderPageFrom = cloneDeep(CompleteQuery.orderDetail.readOrderDetailByPurchaseOrderPageFrom);
	client.__operation = {
		name: "readOrderDetailByPurchaseOrderPageFrom",
		arguments: [
			{ argName: "$purchaseOrder", typeName: "PurchaseOrderRefInput!" },
			{ argName: "$limit", typeName: "Int!" }
		]
	};

	const gql: string = getQuery(client);
	const args = { purchaseOrder, limit };
	const result: GQLQueryResult = await executeQuery(url, "readOrderDetailByPurchaseOrderPageFrom", gql, args, headers);

	if (result.error != "") {
		throw new Error(result.error);
	}

	return result.query.orderDetail.readOrderDetailByPurchaseOrderPageFrom.map(value => decodeOrderDetail(value));
}

export async function readOrderDetailCount(url: string, headers: Header[]): Promise<number> {
	const client: QueryClient = cloneDeep(EmptyQuery);

	client.orderDetail.readOrderDetailCount = cloneDeep(CompleteQuery.orderDetail.readOrderDetailCount);
	client.__operation = {
		name: "readOrderDetailCount",
		arguments: []
	};

	const gql: string = getQuery(client);
	const args = {};
	const result: GQLQueryResult = await executeQuery(url, "readOrderDetailCount", gql, args, headers);

	if (result.error != "") {
		throw new Error(result.error);
	}

	return result.query.orderDetail.readOrderDetailCount;
}

export async function readProductByCategoryPageAfter(url: string, category: CategoryRefInput, limit: number, headers: Header[]): Promise<Product[]> {
	const client: QueryClient = cloneDeep(EmptyQuery);

	client.product.readProductByCategoryPageAfter = cloneDeep(CompleteQuery.product.readProductByCategoryPageAfter);
	client.__operation = {
		name: "readProductByCategoryPageAfter",
		arguments: [
			{ argName: "$category", typeName: "CategoryRefInput!" },
			{ argName: "$limit", typeName: "Int!" }
		]
	};

	const gql: string = getQuery(client);
	const args = { category, limit };
	const result: GQLQueryResult = await executeQuery(url, "readProductByCategoryPageAfter", gql, args, headers);

	if (result.error != "") {
		throw new Error(result.error);
	}

	return result.query.product.readProductByCategoryPageAfter.map(value => decodeProduct(value));
}

export async function readProductByCategoryPageFrom(url: string, category: CategoryRefInput, limit: number, headers: Header[]): Promise<Product[]> {
	const client: QueryClient = cloneDeep(EmptyQuery);

	client.product.readProductByCategoryPageFrom = cloneDeep(CompleteQuery.product.readProductByCategoryPageFrom);
	client.__operation = {
		name: "readProductByCategoryPageFrom",
		arguments: [
			{ argName: "$category", typeName: "CategoryRefInput!" },
			{ argName: "$limit", typeName: "Int!" }
		]
	};

	const gql: string = getQuery(client);
	const args = { category, limit };
	const result: GQLQueryResult = await executeQuery(url, "readProductByCategoryPageFrom", gql, args, headers);

	if (result.error != "") {
		throw new Error(result.error);
	}

	return result.query.product.readProductByCategoryPageFrom.map(value => decodeProduct(value));
}

export async function readProductByPage(url: string, start: number, limit: number, order: SortOrder[], headers: Header[]): Promise<Product[]> {
	const client: QueryClient = cloneDeep(EmptyQuery);

	client.product.readProductByPage = cloneDeep(CompleteQuery.product.readProductByPage);
	client.__operation = {
		name: "readProductByPage",
		arguments: [
			{ argName: "$start", typeName: "Int!" },
			{ argName: "$limit", typeName: "Int!" },
			{ argName: "$order", typeName: "[SortOrder!]!" }
		]
	};

	const gql: string = getQuery(client);
	const args = { start, limit, order };
	const result: GQLQueryResult = await executeQuery(url, "readProductByPage", gql, args, headers);

	if (result.error != "") {
		throw new Error(result.error);
	}

	return result.query.product.readProductByPage.map(value => decodeProduct(value));
}

export async function readProductByProductId(url: string, productId: number, headers: Header[]): Promise<Product | undefined> {
	const client: QueryClient = cloneDeep(EmptyQuery);

	client.product.readProductByProductId = cloneDeep(CompleteQuery.product.readProductByProductId);
	client.__operation = {
		name: "readProductByProductId",
		arguments: [
			{ argName: "$productId", typeName: "Int!" }
		]
	};

	const gql: string = getQuery(client);
	const args = { productId };
	const result: GQLQueryResult = await executeQuery(url, "readProductByProductId", gql, args, headers);

	if (result.error != "") {
		throw new Error(result.error);
	}

	if (!result.query.product.readProductByProductId) {
		return undefined;
	}

	return decodeProduct(result.query.product.readProductByProductId);
}

export async function readProductBySupplierPageAfter(url: string, supplier: SupplierRefInput, limit: number, headers: Header[]): Promise<Product[]> {
	const client: QueryClient = cloneDeep(EmptyQuery);

	client.product.readProductBySupplierPageAfter = cloneDeep(CompleteQuery.product.readProductBySupplierPageAfter);
	client.__operation = {
		name: "readProductBySupplierPageAfter",
		arguments: [
			{ argName: "$supplier", typeName: "SupplierRefInput!" },
			{ argName: "$limit", typeName: "Int!" }
		]
	};

	const gql: string = getQuery(client);
	const args = { supplier, limit };
	const result: GQLQueryResult = await executeQuery(url, "readProductBySupplierPageAfter", gql, args, headers);

	if (result.error != "") {
		throw new Error(result.error);
	}

	return result.query.product.readProductBySupplierPageAfter.map(value => decodeProduct(value));
}

export async function readProductBySupplierPageFrom(url: string, supplier: SupplierRefInput, limit: number, headers: Header[]): Promise<Product[]> {
	const client: QueryClient = cloneDeep(EmptyQuery);

	client.product.readProductBySupplierPageFrom = cloneDeep(CompleteQuery.product.readProductBySupplierPageFrom);
	client.__operation = {
		name: "readProductBySupplierPageFrom",
		arguments: [
			{ argName: "$supplier", typeName: "SupplierRefInput!" },
			{ argName: "$limit", typeName: "Int!" }
		]
	};

	const gql: string = getQuery(client);
	const args = { supplier, limit };
	const result: GQLQueryResult = await executeQuery(url, "readProductBySupplierPageFrom", gql, args, headers);

	if (result.error != "") {
		throw new Error(result.error);
	}

	return result.query.product.readProductBySupplierPageFrom.map(value => decodeProduct(value));
}

export async function readProductCount(url: string, headers: Header[]): Promise<number> {
	const client: QueryClient = cloneDeep(EmptyQuery);

	client.product.readProductCount = cloneDeep(CompleteQuery.product.readProductCount);
	client.__operation = {
		name: "readProductCount",
		arguments: []
	};

	const gql: string = getQuery(client);
	const args = {};
	const result: GQLQueryResult = await executeQuery(url, "readProductCount", gql, args, headers);

	if (result.error != "") {
		throw new Error(result.error);
	}

	return result.query.product.readProductCount;
}

export async function readPurchaseOrderByCustomerPageAfter(url: string, customer: CustomerRefInput, limit: number, headers: Header[]): Promise<PurchaseOrder[]> {
	const client: QueryClient = cloneDeep(EmptyQuery);

	client.purchaseOrder.readPurchaseOrderByCustomerPageAfter = cloneDeep(CompleteQuery.purchaseOrder.readPurchaseOrderByCustomerPageAfter);
	client.__operation = {
		name: "readPurchaseOrderByCustomerPageAfter",
		arguments: [
			{ argName: "$customer", typeName: "CustomerRefInput!" },
			{ argName: "$limit", typeName: "Int!" }
		]
	};

	const gql: string = getQuery(client);
	const args = { customer, limit };
	const result: GQLQueryResult = await executeQuery(url, "readPurchaseOrderByCustomerPageAfter", gql, args, headers);

	if (result.error != "") {
		throw new Error(result.error);
	}

	return result.query.purchaseOrder.readPurchaseOrderByCustomerPageAfter.map(value => decodePurchaseOrder(value));
}

export async function readPurchaseOrderByCustomerPageFrom(url: string, customer: CustomerRefInput, limit: number, headers: Header[]): Promise<PurchaseOrder[]> {
	const client: QueryClient = cloneDeep(EmptyQuery);

	client.purchaseOrder.readPurchaseOrderByCustomerPageFrom = cloneDeep(CompleteQuery.purchaseOrder.readPurchaseOrderByCustomerPageFrom);
	client.__operation = {
		name: "readPurchaseOrderByCustomerPageFrom",
		arguments: [
			{ argName: "$customer", typeName: "CustomerRefInput!" },
			{ argName: "$limit", typeName: "Int!" }
		]
	};

	const gql: string = getQuery(client);
	const args = { customer, limit };
	const result: GQLQueryResult = await executeQuery(url, "readPurchaseOrderByCustomerPageFrom", gql, args, headers);

	if (result.error != "") {
		throw new Error(result.error);
	}

	return result.query.purchaseOrder.readPurchaseOrderByCustomerPageFrom.map(value => decodePurchaseOrder(value));
}

export async function readPurchaseOrderByEmployeePageAfter(url: string, employee: EmployeeRefInput, limit: number, headers: Header[]): Promise<PurchaseOrder[]> {
	const client: QueryClient = cloneDeep(EmptyQuery);

	client.purchaseOrder.readPurchaseOrderByEmployeePageAfter = cloneDeep(CompleteQuery.purchaseOrder.readPurchaseOrderByEmployeePageAfter);
	client.__operation = {
		name: "readPurchaseOrderByEmployeePageAfter",
		arguments: [
			{ argName: "$employee", typeName: "EmployeeRefInput!" },
			{ argName: "$limit", typeName: "Int!" }
		]
	};

	const gql: string = getQuery(client);
	const args = { employee, limit };
	const result: GQLQueryResult = await executeQuery(url, "readPurchaseOrderByEmployeePageAfter", gql, args, headers);

	if (result.error != "") {
		throw new Error(result.error);
	}

	return result.query.purchaseOrder.readPurchaseOrderByEmployeePageAfter.map(value => decodePurchaseOrder(value));
}

export async function readPurchaseOrderByEmployeePageFrom(url: string, employee: EmployeeRefInput, limit: number, headers: Header[]): Promise<PurchaseOrder[]> {
	const client: QueryClient = cloneDeep(EmptyQuery);

	client.purchaseOrder.readPurchaseOrderByEmployeePageFrom = cloneDeep(CompleteQuery.purchaseOrder.readPurchaseOrderByEmployeePageFrom);
	client.__operation = {
		name: "readPurchaseOrderByEmployeePageFrom",
		arguments: [
			{ argName: "$employee", typeName: "EmployeeRefInput!" },
			{ argName: "$limit", typeName: "Int!" }
		]
	};

	const gql: string = getQuery(client);
	const args = { employee, limit };
	const result: GQLQueryResult = await executeQuery(url, "readPurchaseOrderByEmployeePageFrom", gql, args, headers);

	if (result.error != "") {
		throw new Error(result.error);
	}

	return result.query.purchaseOrder.readPurchaseOrderByEmployeePageFrom.map(value => decodePurchaseOrder(value));
}

export async function readPurchaseOrderByOrderId(url: string, orderId: number, headers: Header[]): Promise<PurchaseOrder | undefined> {
	const client: QueryClient = cloneDeep(EmptyQuery);

	client.purchaseOrder.readPurchaseOrderByOrderId = cloneDeep(CompleteQuery.purchaseOrder.readPurchaseOrderByOrderId);
	client.__operation = {
		name: "readPurchaseOrderByOrderId",
		arguments: [
			{ argName: "$orderId", typeName: "Int!" }
		]
	};

	const gql: string = getQuery(client);
	const args = { orderId };
	const result: GQLQueryResult = await executeQuery(url, "readPurchaseOrderByOrderId", gql, args, headers);

	if (result.error != "") {
		throw new Error(result.error);
	}

	if (!result.query.purchaseOrder.readPurchaseOrderByOrderId) {
		return undefined;
	}

	return decodePurchaseOrder(result.query.purchaseOrder.readPurchaseOrderByOrderId);
}

export async function readPurchaseOrderByPage(url: string, start: number, limit: number, order: SortOrder[], headers: Header[]): Promise<PurchaseOrder[]> {
	const client: QueryClient = cloneDeep(EmptyQuery);

	client.purchaseOrder.readPurchaseOrderByPage = cloneDeep(CompleteQuery.purchaseOrder.readPurchaseOrderByPage);
	client.__operation = {
		name: "readPurchaseOrderByPage",
		arguments: [
			{ argName: "$start", typeName: "Int!" },
			{ argName: "$limit", typeName: "Int!" },
			{ argName: "$order", typeName: "[SortOrder!]!" }
		]
	};

	const gql: string = getQuery(client);
	const args = { start, limit, order };
	const result: GQLQueryResult = await executeQuery(url, "readPurchaseOrderByPage", gql, args, headers);

	if (result.error != "") {
		throw new Error(result.error);
	}

	return result.query.purchaseOrder.readPurchaseOrderByPage.map(value => decodePurchaseOrder(value));
}

export async function readPurchaseOrderByShipperPageAfter(url: string, shipper: ShipperRefInput, limit: number, headers: Header[]): Promise<PurchaseOrder[]> {
	const client: QueryClient = cloneDeep(EmptyQuery);

	client.purchaseOrder.readPurchaseOrderByShipperPageAfter = cloneDeep(CompleteQuery.purchaseOrder.readPurchaseOrderByShipperPageAfter);
	client.__operation = {
		name: "readPurchaseOrderByShipperPageAfter",
		arguments: [
			{ argName: "$shipper", typeName: "ShipperRefInput!" },
			{ argName: "$limit", typeName: "Int!" }
		]
	};

	const gql: string = getQuery(client);
	const args = { shipper, limit };
	const result: GQLQueryResult = await executeQuery(url, "readPurchaseOrderByShipperPageAfter", gql, args, headers);

	if (result.error != "") {
		throw new Error(result.error);
	}

	return result.query.purchaseOrder.readPurchaseOrderByShipperPageAfter.map(value => decodePurchaseOrder(value));
}

export async function readPurchaseOrderByShipperPageFrom(url: string, shipper: ShipperRefInput, limit: number, headers: Header[]): Promise<PurchaseOrder[]> {
	const client: QueryClient = cloneDeep(EmptyQuery);

	client.purchaseOrder.readPurchaseOrderByShipperPageFrom = cloneDeep(CompleteQuery.purchaseOrder.readPurchaseOrderByShipperPageFrom);
	client.__operation = {
		name: "readPurchaseOrderByShipperPageFrom",
		arguments: [
			{ argName: "$shipper", typeName: "ShipperRefInput!" },
			{ argName: "$limit", typeName: "Int!" }
		]
	};

	const gql: string = getQuery(client);
	const args = { shipper, limit };
	const result: GQLQueryResult = await executeQuery(url, "readPurchaseOrderByShipperPageFrom", gql, args, headers);

	if (result.error != "") {
		throw new Error(result.error);
	}

	return result.query.purchaseOrder.readPurchaseOrderByShipperPageFrom.map(value => decodePurchaseOrder(value));
}

export async function readPurchaseOrderCount(url: string, headers: Header[]): Promise<number> {
	const client: QueryClient = cloneDeep(EmptyQuery);

	client.purchaseOrder.readPurchaseOrderCount = cloneDeep(CompleteQuery.purchaseOrder.readPurchaseOrderCount);
	client.__operation = {
		name: "readPurchaseOrderCount",
		arguments: []
	};

	const gql: string = getQuery(client);
	const args = {};
	const result: GQLQueryResult = await executeQuery(url, "readPurchaseOrderCount", gql, args, headers);

	if (result.error != "") {
		throw new Error(result.error);
	}

	return result.query.purchaseOrder.readPurchaseOrderCount;
}

export async function readShipperByPage(url: string, start: number, limit: number, order: SortOrder[], headers: Header[]): Promise<Shipper[]> {
	const client: QueryClient = cloneDeep(EmptyQuery);

	client.shipper.readShipperByPage = cloneDeep(CompleteQuery.shipper.readShipperByPage);
	client.__operation = {
		name: "readShipperByPage",
		arguments: [
			{ argName: "$start", typeName: "Int!" },
			{ argName: "$limit", typeName: "Int!" },
			{ argName: "$order", typeName: "[SortOrder!]!" }
		]
	};

	const gql: string = getQuery(client);
	const args = { start, limit, order };
	const result: GQLQueryResult = await executeQuery(url, "readShipperByPage", gql, args, headers);

	if (result.error != "") {
		throw new Error(result.error);
	}

	return result.query.shipper.readShipperByPage.map(value => decodeShipper(value));
}

export async function readShipperByShipperId(url: string, shipperId: number, headers: Header[]): Promise<Shipper | undefined> {
	const client: QueryClient = cloneDeep(EmptyQuery);

	client.shipper.readShipperByShipperId = cloneDeep(CompleteQuery.shipper.readShipperByShipperId);
	client.__operation = {
		name: "readShipperByShipperId",
		arguments: [
			{ argName: "$shipperId", typeName: "Int!" }
		]
	};

	const gql: string = getQuery(client);
	const args = { shipperId };
	const result: GQLQueryResult = await executeQuery(url, "readShipperByShipperId", gql, args, headers);

	if (result.error != "") {
		throw new Error(result.error);
	}

	if (!result.query.shipper.readShipperByShipperId) {
		return undefined;
	}

	return decodeShipper(result.query.shipper.readShipperByShipperId);
}

export async function readShipperCount(url: string, headers: Header[]): Promise<number> {
	const client: QueryClient = cloneDeep(EmptyQuery);

	client.shipper.readShipperCount = cloneDeep(CompleteQuery.shipper.readShipperCount);
	client.__operation = {
		name: "readShipperCount",
		arguments: []
	};

	const gql: string = getQuery(client);
	const args = {};
	const result: GQLQueryResult = await executeQuery(url, "readShipperCount", gql, args, headers);

	if (result.error != "") {
		throw new Error(result.error);
	}

	return result.query.shipper.readShipperCount;
}

export async function readSupplierByPage(url: string, start: number, limit: number, order: SortOrder[], headers: Header[]): Promise<Supplier[]> {
	const client: QueryClient = cloneDeep(EmptyQuery);

	client.supplier.readSupplierByPage = cloneDeep(CompleteQuery.supplier.readSupplierByPage);
	client.__operation = {
		name: "readSupplierByPage",
		arguments: [
			{ argName: "$start", typeName: "Int!" },
			{ argName: "$limit", typeName: "Int!" },
			{ argName: "$order", typeName: "[SortOrder!]!" }
		]
	};

	const gql: string = getQuery(client);
	const args = { start, limit, order };
	const result: GQLQueryResult = await executeQuery(url, "readSupplierByPage", gql, args, headers);

	if (result.error != "") {
		throw new Error(result.error);
	}

	return result.query.supplier.readSupplierByPage.map(value => decodeSupplier(value));
}

export async function readSupplierBySupplierId(url: string, supplierId: number, headers: Header[]): Promise<Supplier | undefined> {
	const client: QueryClient = cloneDeep(EmptyQuery);

	client.supplier.readSupplierBySupplierId = cloneDeep(CompleteQuery.supplier.readSupplierBySupplierId);
	client.__operation = {
		name: "readSupplierBySupplierId",
		arguments: [
			{ argName: "$supplierId", typeName: "Int!" }
		]
	};

	const gql: string = getQuery(client);
	const args = { supplierId };
	const result: GQLQueryResult = await executeQuery(url, "readSupplierBySupplierId", gql, args, headers);

	if (result.error != "") {
		throw new Error(result.error);
	}

	if (!result.query.supplier.readSupplierBySupplierId) {
		return undefined;
	}

	return decodeSupplier(result.query.supplier.readSupplierBySupplierId);
}

export async function readSupplierCount(url: string, headers: Header[]): Promise<number> {
	const client: QueryClient = cloneDeep(EmptyQuery);

	client.supplier.readSupplierCount = cloneDeep(CompleteQuery.supplier.readSupplierCount);
	client.__operation = {
		name: "readSupplierCount",
		arguments: []
	};

	const gql: string = getQuery(client);
	const args = {};
	const result: GQLQueryResult = await executeQuery(url, "readSupplierCount", gql, args, headers);

	if (result.error != "") {
		throw new Error(result.error);
	}

	return result.query.supplier.readSupplierCount;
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
	const args = { category };
	const result: GQLMutationResult = await executeMutation(url, "updateCategory", gql, args, headers);

	if (result.error != "") {
		throw new Error(result.error);
	}

	if (!result.mutation.category.updateCategory) {
		return undefined;
	}

	return decodeCategory(result.mutation.category.updateCategory);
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

export async function updateEmployee(url: string, employee: EmployeeInput, headers: Header[]): Promise<Employee | undefined> {
	const client: MutationClient = cloneDeep(EmptyMutation);

	client.employee.updateEmployee = cloneDeep(CompleteMutation.employee.updateEmployee);
	client.__operation = {
		name: "updateEmployee",
		arguments: [
			{ argName: "$employee", typeName: "EmployeeInput!" }
		]
	};

	const gql: string = getMutation(client);
	const args = { employee: encodeEmployeeInput(employee) };
	const result: GQLMutationResult = await executeMutation(url, "updateEmployee", gql, args, headers);

	if (result.error != "") {
		throw new Error(result.error);
	}

	if (!result.mutation.employee.updateEmployee) {
		return undefined;
	}

	return decodeEmployee(result.mutation.employee.updateEmployee);
}

export async function updateOrderDetail(url: string, orderDetail: OrderDetailInput, headers: Header[]): Promise<OrderDetail | undefined> {
	const client: MutationClient = cloneDeep(EmptyMutation);

	client.orderDetail.updateOrderDetail = cloneDeep(CompleteMutation.orderDetail.updateOrderDetail);
	client.__operation = {
		name: "updateOrderDetail",
		arguments: [
			{ argName: "$orderDetail", typeName: "OrderDetailInput!" }
		]
	};

	const gql: string = getMutation(client);
	const args = { orderDetail };
	const result: GQLMutationResult = await executeMutation(url, "updateOrderDetail", gql, args, headers);

	if (result.error != "") {
		throw new Error(result.error);
	}

	if (!result.mutation.orderDetail.updateOrderDetail) {
		return undefined;
	}

	return decodeOrderDetail(result.mutation.orderDetail.updateOrderDetail);
}

export async function updateProduct(url: string, product: ProductInput, headers: Header[]): Promise<Product | undefined> {
	const client: MutationClient = cloneDeep(EmptyMutation);

	client.product.updateProduct = cloneDeep(CompleteMutation.product.updateProduct);
	client.__operation = {
		name: "updateProduct",
		arguments: [
			{ argName: "$product", typeName: "ProductInput!" }
		]
	};

	const gql: string = getMutation(client);
	const args = { product };
	const result: GQLMutationResult = await executeMutation(url, "updateProduct", gql, args, headers);

	if (result.error != "") {
		throw new Error(result.error);
	}

	if (!result.mutation.product.updateProduct) {
		return undefined;
	}

	return decodeProduct(result.mutation.product.updateProduct);
}

export async function updatePurchaseOrder(url: string, purchaseOrder: PurchaseOrderInput, headers: Header[]): Promise<PurchaseOrder | undefined> {
	const client: MutationClient = cloneDeep(EmptyMutation);

	client.purchaseOrder.updatePurchaseOrder = cloneDeep(CompleteMutation.purchaseOrder.updatePurchaseOrder);
	client.__operation = {
		name: "updatePurchaseOrder",
		arguments: [
			{ argName: "$purchaseOrder", typeName: "PurchaseOrderInput!" }
		]
	};

	const gql: string = getMutation(client);
	const args = { purchaseOrder: encodePurchaseOrderInput(purchaseOrder) };
	const result: GQLMutationResult = await executeMutation(url, "updatePurchaseOrder", gql, args, headers);

	if (result.error != "") {
		throw new Error(result.error);
	}

	if (!result.mutation.purchaseOrder.updatePurchaseOrder) {
		return undefined;
	}

	return decodePurchaseOrder(result.mutation.purchaseOrder.updatePurchaseOrder);
}

export async function updateShipper(url: string, shipper: ShipperInput, headers: Header[]): Promise<Shipper | undefined> {
	const client: MutationClient = cloneDeep(EmptyMutation);

	client.shipper.updateShipper = cloneDeep(CompleteMutation.shipper.updateShipper);
	client.__operation = {
		name: "updateShipper",
		arguments: [
			{ argName: "$shipper", typeName: "ShipperInput!" }
		]
	};

	const gql: string = getMutation(client);
	const args = { shipper: encodeShipperInput(shipper) };
	const result: GQLMutationResult = await executeMutation(url, "updateShipper", gql, args, headers);

	if (result.error != "") {
		throw new Error(result.error);
	}

	if (!result.mutation.shipper.updateShipper) {
		return undefined;
	}

	return decodeShipper(result.mutation.shipper.updateShipper);
}

export async function updateSupplier(url: string, supplier: SupplierInput, headers: Header[]): Promise<Supplier | undefined> {
	const client: MutationClient = cloneDeep(EmptyMutation);

	client.supplier.updateSupplier = cloneDeep(CompleteMutation.supplier.updateSupplier);
	client.__operation = {
		name: "updateSupplier",
		arguments: [
			{ argName: "$supplier", typeName: "SupplierInput!" }
		]
	};

	const gql: string = getMutation(client);
	const args = { supplier };
	const result: GQLMutationResult = await executeMutation(url, "updateSupplier", gql, args, headers);

	if (result.error != "") {
		throw new Error(result.error);
	}

	if (!result.mutation.supplier.updateSupplier) {
		return undefined;
	}

	return decodeSupplier(result.mutation.supplier.updateSupplier);
}

