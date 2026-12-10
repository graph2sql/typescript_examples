import 'reflect-metadata';
import * as wkx from 'wkx';
import { AfterLoad, AfterInsert, AfterUpdate, Check, Column, Entity, Index, JoinColumn, JoinTable, ManyToMany, ManyToOne, OneToOne, OneToMany, PrimaryColumn, PrimaryGeneratedColumn, Relation, ViewEntity, VirtualColumn } from 'typeorm';

import CategoryEntity from './CategoryEntity.js';
import OrderDetailEntity from './OrderDetailEntity.js';
import SupplierEntity from './SupplierEntity.js';

@Entity("Product")
@Index("idxProductCategory", ["category"])
@Index("idxProductSupplier", ["supplier"])
export default class ProductEntity {
	@PrimaryGeneratedColumn({ name: "productId", primaryKeyConstraintName: "pk_Product" })
	productId!: number;

	@Column({ type: "varchar", length: 50, nullable: false })
	productName!: string;

	@Column({ type: "varchar", length: 25, nullable: false })
	unit!: string;

	@Column({ type: "decimal", precision: 10, scale: 2, nullable: false })
	price!: number;

	@OneToMany(() => OrderDetailEntity, (orderdetail) => orderdetail.product)
	orderDetail!: Relation<OrderDetailEntity[]>;

	@ManyToOne(() => CategoryEntity, (category) => category.product, { nullable: false, eager: true, onDelete: 'CASCADE', onUpdate: 'CASCADE' })
	@JoinColumn([
		{ name: "category", referencedColumnName: "categoryId" }
	])
	category!: Relation<CategoryEntity>;

	@ManyToOne(() => SupplierEntity, (supplier) => supplier.product, { nullable: false, eager: true, onDelete: 'CASCADE', onUpdate: 'CASCADE' })
	@JoinColumn([
		{ name: "supplier", referencedColumnName: "supplierId" }
	])
	supplier!: Relation<SupplierEntity>;

	@AfterLoad()
	@AfterInsert()
	@AfterUpdate()
	async setArrayDefaults() {
		if (this.orderDetail == null) {
			this.orderDetail = [];
		}
	}
}

