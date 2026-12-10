import 'reflect-metadata';
import * as wkx from 'wkx';
import { AfterLoad, AfterInsert, AfterUpdate, Check, Column, Entity, Index, JoinColumn, JoinTable, ManyToMany, ManyToOne, OneToOne, OneToMany, PrimaryColumn, PrimaryGeneratedColumn, Relation, ViewEntity, VirtualColumn } from 'typeorm';

import FilmCategoryEntity from './FilmCategoryEntity.js';

@Entity("category")
export default class CategoryEntity {
	@PrimaryGeneratedColumn({ name: "category_id", primaryKeyConstraintName: "category_pkey" })
	categoryId!: number;

	@Column({ type: "character varying", length: 25, nullable: false })
	name!: string;

	@Column({ type: "timestamp", name: "last_update", default: () => "now()", nullable: false })
	lastUpdate!: Date;

	@OneToMany(() => FilmCategoryEntity, (filmcategory) => filmcategory.categoryId)
	filmCategory!: Relation<FilmCategoryEntity[]>;

	@AfterLoad()
	@AfterInsert()
	@AfterUpdate()
	async setArrayDefaults() {
		if (this.filmCategory == null) {
			this.filmCategory = [];
		}
	}
}

