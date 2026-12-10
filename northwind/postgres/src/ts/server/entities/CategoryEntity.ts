import 'reflect-metadata';
import * as wkx from 'wkx';
import { AfterLoad, AfterInsert, AfterUpdate, Check, Column, Entity, Index, JoinColumn, JoinTable, ManyToMany, ManyToOne, OneToOne, OneToMany, PrimaryColumn, PrimaryGeneratedColumn, Relation, ViewEntity, VirtualColumn } from 'typeorm';

import ProductEntity from './ProductEntity.js';

@Entity("category")
export default class CategoryEntity {
	@PrimaryGeneratedColumn({ name: "category_id", primaryKeyConstraintName: "category_pkey" })
	categoryId!: number;

	@Column({ type: "character varying", name: "category_name", length: 25, nullable: false })
	categoryName!: string;

	@Column({ type: "character varying", length: 255, nullable: false })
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

