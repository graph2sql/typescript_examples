import 'reflect-metadata';
import * as wkx from 'wkx';
import { AfterLoad, AfterInsert, AfterUpdate, Check, Column, Entity, Index, JoinColumn, JoinTable, ManyToMany, ManyToOne, OneToOne, OneToMany, PrimaryColumn, PrimaryGeneratedColumn, Relation, ViewEntity, VirtualColumn } from 'typeorm';

import PurchaseOrderEntity from './PurchaseOrderEntity.js';

@Entity("Customer")
export default class CustomerEntity {
	@PrimaryGeneratedColumn({ name: "customerId", primaryKeyConstraintName: "pk_Customer" })
	customerId!: number;

	@Column({ type: "varchar", length: 50, nullable: false })
	customerName!: string;

	@Column({ type: "varchar", length: 50, nullable: false })
	contactName!: string;

	@Column({ type: "varchar", length: 50, nullable: false })
	address!: string;

	@Column({ type: "varchar", length: 20, nullable: false })
	city!: string;

	@Column({ type: "varchar", length: 10, nullable: false })
	postalCode!: string;

	@Column({ type: "varchar", length: 15, nullable: false })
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

