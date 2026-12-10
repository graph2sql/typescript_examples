import * as crypto from 'crypto';

import { Category, CategoryInput, CategoryProductInput, CategoryRefInput, Customer, CustomerInput, CustomerPurchaseOrderInput, CustomerRefInput, Employee, EmployeeInput, EmployeePurchaseOrderInput, EmployeeRefInput, OrderDetail, OrderDetailInput, Product, ProductInput, ProductOrderDetailInput, ProductRefInput, PurchaseOrder, PurchaseOrderInput, PurchaseOrderOrderDetailInput, PurchaseOrderRefInput, Shipper, ShipperInput, ShipperPurchaseOrderInput, ShipperRefInput, SortOrder, Supplier, SupplierInput, SupplierProductInput, SupplierRefInput } from '../model/GraphQLModel.js';

export function randomBoolean(): boolean {
	return Math.random() >= 0.5;
}

function randomDate(): Date {
	const now = Date.now();
	const oneDayMS = 24 * 60 * 60 * 1000;
	const randomTime = Math.floor(randomNumber(now - (oneDayMS * 365), now));

	return new Date(randomTime);
}

export function randomDecimal(precision: number, scale: number): number {
	const max = Math.pow(10, precision - scale) - 1;

	return Number(randomNumber(1, max).toFixed(scale));
}

export function randomFixed(precision: number, scale: number): number {
	const safePrecision = precision > 15 ? 15 : precision;
	const safeScale = Math.max(0, Math.min(scale, safePrecision - 1));
	const min = 10 ** -safeScale;
	const max = 10 ** (safePrecision - safeScale);

	return Number(randomNumber(min, max).toFixed(safeScale));
}

export function randomFloat(): number {
	return randomNumber(1, 10000);
}

export function randomInteger(): number {
	return Math.floor(randomNumber(1, 1000));
}

export function randomTiny(): number {
	return Math.floor(randomNumber(1, 127));
}

function randomNumber(min: number, max: number): number {
	return Math.random() * (max - min) + min;
}

export function randomFixedString(length: number): string {
	const chars: string[] = [...new Array(26)].map((x, index) => String.fromCharCode(97 + index));
	let result = "";

	[...Array(length)].forEach(x => {
		result += chars[(Math.floor(Math.random() * chars.length))];
	})
	return result;
}

export function randomString(): string {
	return randomFixedString(10);
}

function randomUUID(): string {
	return crypto.randomUUID();
}

export function copyCategoryInput(category: Category): CategoryInput {
	const categoryInput: CategoryInput = {
		categoryId: category.categoryId,
		categoryName: category.categoryName,
		description: category.description,
		product: category.product.map(product => {
			return {
				productId: product.productId,
				productName: product.productName,
				unit: product.unit,
				price: product.price,
				orderDetail: product.orderDetail.map(orderDetail => {
					return {
						orderDetailId: orderDetail.orderDetailId,
						quantity: orderDetail.quantity,
						purchaseOrder: {
							orderId: orderDetail.purchaseOrder.orderId
						}
					}
				}),
				supplier: {
					supplierId: product.supplier.supplierId
				}
			}
		})
	};

	return categoryInput;
}

export function copyCustomerInput(customer: Customer): CustomerInput {
	const customerInput: CustomerInput = {
		customerId: customer.customerId,
		customerName: customer.customerName,
		contactName: customer.contactName,
		address: customer.address,
		city: customer.city,
		postalCode: customer.postalCode,
		country: customer.country,
		purchaseOrder: customer.purchaseOrder.map(purchaseOrder => {
			return {
				orderId: purchaseOrder.orderId,
				orderDate: purchaseOrder.orderDate,
				orderDetail: purchaseOrder.orderDetail.map(orderDetail => {
					return {
						orderDetailId: orderDetail.orderDetailId,
						quantity: orderDetail.quantity,
						product: {
							productId: orderDetail.product.productId
						}
					}
				}),
				employee: {
					employeeId: purchaseOrder.employee.employeeId
				},
				shipper: {
					shipperId: purchaseOrder.shipper.shipperId
				}
			}
		})
	};

	return customerInput;
}

export function copyEmployeeInput(employee: Employee): EmployeeInput {
	const employeeInput: EmployeeInput = {
		employeeId: employee.employeeId,
		lastName: employee.lastName,
		firstName: employee.firstName,
		birthDate: employee.birthDate,
		photo: employee.photo,
		notes: employee.notes,
		purchaseOrder: employee.purchaseOrder.map(purchaseOrder => {
			return {
				orderId: purchaseOrder.orderId,
				orderDate: purchaseOrder.orderDate,
				orderDetail: purchaseOrder.orderDetail.map(orderDetail => {
					return {
						orderDetailId: orderDetail.orderDetailId,
						quantity: orderDetail.quantity,
						product: {
							productId: orderDetail.product.productId
						}
					}
				}),
				customer: {
					customerId: purchaseOrder.customer.customerId
				},
				shipper: {
					shipperId: purchaseOrder.shipper.shipperId
				}
			}
		})
	};

	return employeeInput;
}

export function copyOrderDetailInput(orderDetail: OrderDetail): OrderDetailInput {
	const orderDetailInput: OrderDetailInput = {
		orderDetailId: orderDetail.orderDetailId,
		quantity: orderDetail.quantity,
		product: {
			productId: orderDetail.product.productId
		},
		purchaseOrder: {
			orderId: orderDetail.purchaseOrder.orderId
		}
	};

	return orderDetailInput;
}

export function copyProductInput(product: Product): ProductInput {
	const productInput: ProductInput = {
		productId: product.productId,
		productName: product.productName,
		unit: product.unit,
		price: product.price,
		orderDetail: product.orderDetail.map(orderDetail => {
			return {
				orderDetailId: orderDetail.orderDetailId,
				quantity: orderDetail.quantity,
				purchaseOrder: {
					orderId: orderDetail.purchaseOrder.orderId
				}
			}
		}),
		supplier: {
			supplierId: product.supplier.supplierId
		},
		category: {
			categoryId: product.category.categoryId
		}
	};

	return productInput;
}

export function copyPurchaseOrderInput(purchaseOrder: PurchaseOrder): PurchaseOrderInput {
	const purchaseOrderInput: PurchaseOrderInput = {
		orderId: purchaseOrder.orderId,
		orderDate: purchaseOrder.orderDate,
		orderDetail: purchaseOrder.orderDetail.map(orderDetail => {
			return {
				orderDetailId: orderDetail.orderDetailId,
				quantity: orderDetail.quantity,
				product: {
					productId: orderDetail.product.productId
				}
			}
		}),
		employee: {
			employeeId: purchaseOrder.employee.employeeId
		},
		customer: {
			customerId: purchaseOrder.customer.customerId
		},
		shipper: {
			shipperId: purchaseOrder.shipper.shipperId
		}
	};

	return purchaseOrderInput;
}

export function copyShipperInput(shipper: Shipper): ShipperInput {
	const shipperInput: ShipperInput = {
		shipperId: shipper.shipperId,
		shipperName: shipper.shipperName,
		phone: shipper.phone,
		purchaseOrder: shipper.purchaseOrder.map(purchaseOrder => {
			return {
				orderId: purchaseOrder.orderId,
				orderDate: purchaseOrder.orderDate,
				orderDetail: purchaseOrder.orderDetail.map(orderDetail => {
					return {
						orderDetailId: orderDetail.orderDetailId,
						quantity: orderDetail.quantity,
						product: {
							productId: orderDetail.product.productId
						}
					}
				}),
				employee: {
					employeeId: purchaseOrder.employee.employeeId
				},
				customer: {
					customerId: purchaseOrder.customer.customerId
				}
			}
		})
	};

	return shipperInput;
}

export function copySupplierInput(supplier: Supplier): SupplierInput {
	const supplierInput: SupplierInput = {
		supplierId: supplier.supplierId,
		supplierName: supplier.supplierName,
		contactName: supplier.contactName,
		address: supplier.address,
		city: supplier.city,
		postalCode: supplier.postalCode,
		country: supplier.country,
		phone: supplier.phone,
		product: supplier.product.map(product => {
			return {
				productId: product.productId,
				productName: product.productName,
				unit: product.unit,
				price: product.price,
				orderDetail: product.orderDetail.map(orderDetail => {
					return {
						orderDetailId: orderDetail.orderDetailId,
						quantity: orderDetail.quantity,
						purchaseOrder: {
							orderId: orderDetail.purchaseOrder.orderId
						}
					}
				}),
				category: {
					categoryId: product.category.categoryId
				}
			}
		})
	};

	return supplierInput;
}

export function createPurchaseOrderOrderDetailInput(): PurchaseOrderOrderDetailInput {
	return {
		orderDetailId: undefined,
		quantity: randomInteger(),
		product: {
			productId: randomInteger()
		}
	};
}

export function createSupplierProductInput(): SupplierProductInput {
	return {
		productId: undefined,
		productName: randomFixedString(50),
		unit: randomFixedString(25),
		price: randomFixed(10, 2),
		orderDetail: [],
		category: {
			categoryId: randomInteger()
		}
	};
}

export function createCategoryInput(): CategoryInput {
	return {
		categoryId: undefined,
		categoryName: randomFixedString(25),
		description: randomFixedString(255),
		product: []
	};
}

export function createCustomerInput(): CustomerInput {
	return {
		customerId: undefined,
		customerName: randomFixedString(50),
		contactName: randomFixedString(50),
		address: randomFixedString(50),
		city: randomFixedString(20),
		postalCode: randomFixedString(10),
		country: randomFixedString(15),
		purchaseOrder: []
	};
}

export function createEmployeeInput(): EmployeeInput {
	return {
		employeeId: undefined,
		lastName: randomFixedString(15),
		firstName: randomFixedString(15),
		birthDate: new Date(new Date().setMilliseconds(0)),
		photo: randomFixedString(25),
		notes: randomFixedString(1024),
		purchaseOrder: []
	};
}

export function createOrderDetailInput(): OrderDetailInput {
	return {
		orderDetailId: undefined,
		quantity: randomInteger(),
		product: {
			productId: randomInteger()
		},
		purchaseOrder: {
			orderId: randomInteger()
		}
	};
}

export function createProductInput(): ProductInput {
	return {
		productId: undefined,
		productName: randomFixedString(50),
		unit: randomFixedString(25),
		price: randomFixed(10, 2),
		orderDetail: [],
		supplier: {
			supplierId: randomInteger()
		},
		category: {
			categoryId: randomInteger()
		}
	};
}

export function createPurchaseOrderInput(addChildren: boolean): PurchaseOrderInput {
	return {
		orderId: undefined,
		orderDate: new Date(new Date().setMilliseconds(0)),
		orderDetail: (addChildren) ? [createPurchaseOrderOrderDetailInput()] : [],
		employee: {
			employeeId: randomInteger()
		},
		customer: {
			customerId: randomInteger()
		},
		shipper: {
			shipperId: randomInteger()
		}
	};
}

export function createShipperInput(): ShipperInput {
	return {
		shipperId: undefined,
		shipperName: randomFixedString(25),
		phone: randomFixedString(15),
		purchaseOrder: []
	};
}

export function createSupplierInput(addChildren: boolean): SupplierInput {
	return {
		supplierId: undefined,
		supplierName: randomFixedString(50),
		contactName: randomFixedString(50),
		address: randomFixedString(50),
		city: randomFixedString(20),
		postalCode: randomFixedString(10),
		country: randomFixedString(15),
		phone: randomFixedString(15),
		product: (addChildren) ? [createSupplierProductInput()] : []
	};
}

