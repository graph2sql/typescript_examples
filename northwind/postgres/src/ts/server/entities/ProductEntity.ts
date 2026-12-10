import 'reflect-metadata';
import * as wkx from 'wkx';
import { AfterLoad, AfterInsert, AfterUpdate, Check, Column, Entity, Index, JoinColumn, JoinTable, ManyToMany, ManyToOne, OneToOne, OneToMany, PrimaryColumn, PrimaryGeneratedColumn, Relation, ViewEntity, VirtualColumn } from 'typeorm';

import CategoryEntity from './CategoryEntity.js';
import OrderDetailEntity from './OrderDetailEntity.js';
import SupplierEntity from './SupplierEntity.js';

@Entity("product")
@Index("idx_product_category", ["category"])
@Index("idx_product_supplier", ["supplier"])
export default class ProductEntity {
	@PrimaryGeneratedColumn({ name: "product_id", primaryKeyConstraintName: "product_pkey" })
	productId!: number;

	@Column({ type: "character varying", name: "product_name", length: 50, nullable: false })
	productName!: string;

	@Column({ type: "character varying", length: 25, nullable: false })
	unit!: string;

	@Column({ type: "numeric", precision: 10, scale: 2, nullable: false })
	price!: number;

	@OneToMany(() => OrderDetailEntity, (orderdetail) => orderdetail.product)
	orderDetail!: Relation<OrderDetailEntity[]>;

	@ManyToOne(() => SupplierEntity, (supplier) => supplier.product, { nullable: false, onDelete: 'CASCADE', onUpdate: 'CASCADE' })
	@JoinColumn([
		{ name: "supplier", referencedColumnName: "supplierId" }
	])
	supplier!: Relation<SupplierEntity>;

	@ManyToOne(() => CategoryEntity, (category) => category.product, { nullable: false, eager: true, onDelete: 'CASCADE', onUpdate: 'CASCADE' })
	@JoinColumn([
		{ name: "category", referencedColumnName: "categoryId" }
	])
	category!: Relation<CategoryEntity>;

	@AfterLoad()
	@AfterInsert()
	@AfterUpdate()
	async setArrayDefaults() {
		if (this.orderDetail == null) {
			this.orderDetail = [];
		}
	}
}

