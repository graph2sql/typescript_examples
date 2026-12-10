import 'reflect-metadata';
import * as wkx from 'wkx';
import { AfterLoad, AfterInsert, AfterUpdate, Check, Column, Entity, Index, JoinColumn, JoinTable, ManyToMany, ManyToOne, OneToOne, OneToMany, PrimaryColumn, PrimaryGeneratedColumn, Relation, ViewEntity, VirtualColumn } from 'typeorm';

import PurchaseOrderEntity from './PurchaseOrderEntity.js';

@Entity("Shipper")
export default class ShipperEntity {
	@PrimaryGeneratedColumn({ name: "shipperId", primaryKeyConstraintName: "pk_Shipper" })
	shipperId!: number;

	@Column({ type: "varchar", length: 25, nullable: false })
	shipperName!: string;

	@Column({ type: "varchar", length: 15, nullable: false })
	phone!: string;

	@OneToMany(() => PurchaseOrderEntity, (purchaseorder) => purchaseorder.shipper)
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

