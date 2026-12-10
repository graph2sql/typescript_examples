import 'reflect-metadata';
import * as wkx from 'wkx';
import { AfterLoad, AfterInsert, AfterUpdate, Check, Column, Entity, Index, JoinColumn, JoinTable, ManyToMany, ManyToOne, OneToOne, OneToMany, PrimaryColumn, PrimaryGeneratedColumn, Relation, ViewEntity, VirtualColumn } from 'typeorm';

import CustomerEntity from './CustomerEntity.js';
import EmployeeEntity from './EmployeeEntity.js';
import OrderDetailEntity from './OrderDetailEntity.js';
import ShipperEntity from './ShipperEntity.js';

@Entity("purchase_order")
@Index("idx_purchase_order_customer", ["customer"])
@Index("idx_purchase_order_employee", ["employee"])
@Index("idx_purchase_order_shipper", ["shipper"])
export default class PurchaseOrderEntity {
	@PrimaryGeneratedColumn({ name: "order_id", primaryKeyConstraintName: "purchase_order_pkey" })
	orderId!: number;

	@Column({ type: "date", name: "order_date", nullable: false })
	orderDate!: Date;

	@OneToMany(() => OrderDetailEntity, (orderdetail) => orderdetail.purchaseOrder, { cascade: true })
	orderDetail!: Relation<OrderDetailEntity[]>;

	@ManyToOne(() => ShipperEntity, (shipper) => shipper.purchaseOrder, { nullable: false, eager: true, onDelete: 'CASCADE', onUpdate: 'CASCADE' })
	@JoinColumn([
		{ name: "shipper", referencedColumnName: "shipperId" }
	])
	shipper!: Relation<ShipperEntity>;

	@ManyToOne(() => CustomerEntity, (customer) => customer.purchaseOrder, { nullable: false, eager: true, onDelete: 'CASCADE', onUpdate: 'CASCADE' })
	@JoinColumn([
		{ name: "customer", referencedColumnName: "customerId" }
	])
	customer!: Relation<CustomerEntity>;

	@ManyToOne(() => EmployeeEntity, (employee) => employee.purchaseOrder, { nullable: false, eager: true, onDelete: 'CASCADE', onUpdate: 'CASCADE' })
	@JoinColumn([
		{ name: "employee", referencedColumnName: "employeeId" }
	])
	employee!: Relation<EmployeeEntity>;

	@AfterLoad()
	@AfterInsert()
	@AfterUpdate()
	async setArrayDefaults() {
		if (this.orderDetail == null) {
			this.orderDetail = [];
		}
	}
}

