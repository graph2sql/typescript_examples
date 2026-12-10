import 'reflect-metadata';
import * as wkx from 'wkx';
import { AfterLoad, AfterInsert, AfterUpdate, Check, Column, Entity, Index, JoinColumn, JoinTable, ManyToMany, ManyToOne, OneToOne, OneToMany, PrimaryColumn, PrimaryGeneratedColumn, Relation, ViewEntity, VirtualColumn } from 'typeorm';

import PurchaseOrderEntity from './PurchaseOrderEntity.js';

@Entity("customer")
export default class CustomerEntity {
	@PrimaryGeneratedColumn({ name: "customer_id", primaryKeyConstraintName: "customer_pkey" })
	customerId!: number;

	@Column({ type: "character varying", name: "customer_name", length: 50, nullable: false })
	customerName!: string;

	@Column({ type: "character varying", name: "contact_name", length: 50, nullable: false })
	contactName!: string;

	@Column({ type: "character varying", length: 50, nullable: false })
	address!: string;

	@Column({ type: "character varying", length: 20, nullable: false })
	city!: string;

	@Column({ type: "character varying", name: "postal_code", length: 10, nullable: false })
	postalCode!: string;

	@Column({ type: "character varying", length: 15, nullable: false })
	country!: string;

	@OneToMany(() => PurchaseOrderEntity, (purchaseorder) => purchaseorder.customer)
	purchaseOrder!: Relation<PurchaseOrderEntity[]>;

	@AfterLoad()
	@AfterInsert()
	@AfterUpdate()
	async setArrayDefaults() {
		if (this.purchaseOrder == null) {
			this.purchaseOrder = [];
		}
	}
}

