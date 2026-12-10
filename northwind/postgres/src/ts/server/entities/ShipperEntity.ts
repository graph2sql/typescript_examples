import 'reflect-metadata';
import * as wkx from 'wkx';
import { AfterLoad, AfterInsert, AfterUpdate, Check, Column, Entity, Index, JoinColumn, JoinTable, ManyToMany, ManyToOne, OneToOne, OneToMany, PrimaryColumn, PrimaryGeneratedColumn, Relation, ViewEntity, VirtualColumn } from 'typeorm';

import PurchaseOrderEntity from './PurchaseOrderEntity.js';

@Entity("shipper")
export default class ShipperEntity {
	@PrimaryGeneratedColumn({ name: "shipper_id", primaryKeyConstraintName: "shipper_pkey" })
	shipperId!: number;

	@Column({ type: "character varying", name: "shipper_name", length: 25, nullable: false })
	shipperName!: string;

	@Column({ type: "character varying", length: 15, nullable: false })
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

