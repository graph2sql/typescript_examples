import 'reflect-metadata';
import * as wkx from 'wkx';
import { AfterLoad, AfterInsert, AfterUpdate, Check, Column, Entity, Index, JoinColumn, JoinTable, ManyToMany, ManyToOne, OneToOne, OneToMany, PrimaryColumn, PrimaryGeneratedColumn, Relation, ViewEntity, VirtualColumn } from 'typeorm';

import ProductEntity from './ProductEntity.js';

@Entity("supplier")
export default class SupplierEntity {
	@PrimaryGeneratedColumn({ name: "supplier_id", primaryKeyConstraintName: "supplier_pkey" })
	supplierId!: number;

	@Column({ type: "character varying", name: "supplier_name", length: 50, nullable: false })
	supplierName!: string;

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

	@Column({ type: "character varying", length: 15, nullable: false })
	phone!: string;

	@OneToMany(() => ProductEntity, (product) => product.supplier, { cascade: true })
	product!: Relation<ProductEntity[]>;

	@AfterLoad()
	@AfterInsert()
	@AfterUpdate()
	async setArrayDefaults() {
		if (this.product == null) {
			this.product = [];
		}
	}
}

