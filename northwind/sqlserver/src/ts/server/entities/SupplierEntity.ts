import 'reflect-metadata';
import * as wkx from 'wkx';
import { AfterLoad, AfterInsert, AfterUpdate, Check, Column, Entity, Index, JoinColumn, JoinTable, ManyToMany, ManyToOne, OneToOne, OneToMany, PrimaryColumn, PrimaryGeneratedColumn, Relation, ViewEntity, VirtualColumn } from 'typeorm';

import ProductEntity from './ProductEntity.js';

@Entity("Supplier")
export default class SupplierEntity {
	@PrimaryGeneratedColumn({ name: "supplierId", primaryKeyConstraintName: "pk_Supplier" })
	supplierId!: number;

	@Column({ type: "varchar", length: 50, nullable: false })
	supplierName!: string;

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

	@Column({ type: "varchar", length: 15, nullable: false })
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

