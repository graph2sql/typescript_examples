import 'reflect-metadata';
import * as wkx from 'wkx';
import { AfterLoad, AfterInsert, AfterUpdate, Check, Column, Entity, Index, JoinColumn, JoinTable, ManyToMany, ManyToOne, OneToOne, OneToMany, PrimaryColumn, PrimaryGeneratedColumn, Relation, ViewEntity, VirtualColumn } from 'typeorm';

import CategoryEntity from './CategoryEntity.js';
import FilmEntity from './FilmEntity.js';

@Entity("film_category")
@Index("idx_film_category_category_id", ["categoryId"])
@Index("idx_film_category_film_id", ["filmId"])
export default class FilmCategoryEntity {
	@Column({ type: "timestamp", name: "last_update", default: () => "now()", nullable: false })
	lastUpdate!: Date;

	@PrimaryColumn({ name: "film_id", nullable: false, type: "integer", primaryKeyConstraintName: "film_category_pkey" })
	@ManyToOne(() => FilmEntity, (filmId) => filmId.filmCategory, { nullable: false, eager: true, onDelete: 'CASCADE', onUpdate: 'CASCADE' })
	@JoinColumn([
		{ name: "film_id", referencedColumnName: "filmId" }
	])
	filmId!: Relation<FilmEntity>;

	@PrimaryColumn({ name: "category_id", nullable: false, type: "integer", primaryKeyConstraintName: "film_category_pkey" })
	@ManyToOne(() => CategoryEntity, (categoryId) => categoryId.filmCategory, { nullable: false, eager: true, onDelete: 'CASCADE', onUpdate: 'CASCADE' })
	@JoinColumn([
		{ name: "category_id", referencedColumnName: "categoryId" }
	])
	categoryId!: Relation<CategoryEntity>;
}

