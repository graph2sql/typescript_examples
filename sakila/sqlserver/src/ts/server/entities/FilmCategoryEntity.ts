import 'reflect-metadata';
import * as wkx from 'wkx';
import { AfterLoad, AfterInsert, AfterUpdate, Check, Column, Entity, Index, JoinColumn, JoinTable, ManyToMany, ManyToOne, OneToOne, OneToMany, PrimaryColumn, PrimaryGeneratedColumn, Relation, ViewEntity, VirtualColumn } from 'typeorm';

import CategoryEntity from './CategoryEntity.js';
import FilmEntity from './FilmEntity.js';

@Entity("film_category")
@Index("idx_fk_film_category_category", ["categoryId"])
@Index("idx_fk_film_category_film", ["filmId"])
export default class FilmCategoryEntity {
	@Column({ type: "datetime2", name: "last_update", default: "getdate()", nullable: false })
	lastUpdate!: Date;

	@PrimaryColumn({ name: "film_id", nullable: false, type: "int", primaryKeyConstraintName: "PK__film_cat__69C38A338DF044E6" })
	@ManyToOne(() => FilmEntity, (filmId) => filmId.filmCategory, { nullable: false, eager: true })
	@JoinColumn([
		{ name: "film_id", referencedColumnName: "filmId" }
	])
	filmId!: Relation<FilmEntity>;

	@PrimaryColumn({ name: "category_id", nullable: false, type: "int", primaryKeyConstraintName: "PK__film_cat__69C38A338DF044E6" })
	@ManyToOne(() => CategoryEntity, (categoryId) => categoryId.filmCategory, { nullable: false, eager: true })
	@JoinColumn([
		{ name: "category_id", referencedColumnName: "categoryId" }
	])
	categoryId!: Relation<CategoryEntity>;
}

