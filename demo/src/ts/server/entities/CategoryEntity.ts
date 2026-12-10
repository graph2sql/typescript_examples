import 'reflect-metadata';
import * as wkx from 'wkx';
import { AfterLoad, AfterInsert, AfterUpdate, Check, Column, Entity, Index, JoinColumn, JoinTable, ManyToMany, ManyToOne, OneToOne, OneToMany, PrimaryColumn, PrimaryGeneratedColumn, Relation, ViewEntity, VirtualColumn } from 'typeorm';

import ProductEntity from './ProductEntity.js';

@Entity("Category")
export default class CategoryEntity {
	@PrimaryGeneratedColumn({ name: "categoryId", primaryKeyConstraintName: "pk_Category" })
	categoryId!: number;

	@Column({ type: "varchar", length: 25, nullable: false })
	categoryName!: string;

	@Column({ type: "varchar", length: 255, nullable: false })
	description!: string;

	@OneToMany(() => ProductEntity, (product) => product.category)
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

