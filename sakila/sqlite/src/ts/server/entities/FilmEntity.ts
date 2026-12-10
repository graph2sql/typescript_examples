import 'reflect-metadata';
import * as wkx from 'wkx';
import { AfterLoad, AfterInsert, AfterUpdate, Check, Column, Entity, Index, JoinColumn, JoinTable, ManyToMany, ManyToOne, OneToOne, OneToMany, PrimaryColumn, PrimaryGeneratedColumn, Relation, ViewEntity, VirtualColumn } from 'typeorm';

import FilmActorEntity from './FilmActorEntity.js';
import FilmCategoryEntity from './FilmCategoryEntity.js';
import InventoryEntity from './InventoryEntity.js';
import LanguageEntity from './LanguageEntity.js';

@Entity("film")
@Index("idx_fk_language_id", ["languageId"])
@Index("idx_fk_original_language_id", ["originalLanguageId"])
export default class FilmEntity {
	@PrimaryGeneratedColumn({ name: "film_id", primaryKeyConstraintName: "pk_film" })
	filmId!: number;

	@Column({ type: "varchar", length: 255, nullable: false })
	title!: string;

	@Column({ type: "blob", nullable: true })
	description?: any;

	@Column({ type: "varchar", name: "release_year", length: 4, nullable: true })
	releaseYear?: string;

	@Column({ type: "smallint", name: "rental_duration", default: "3", nullable: false })
	rentalDuration!: number;

	@Column({ type: "decimal", name: "rental_rate", default: "4.99", precision: 4, scale: 2, nullable: false })
	rentalRate!: number;

	@Column({ type: "smallint", nullable: true })
	length?: number;

	@Column({ type: "decimal", name: "replacement_cost", default: "19.99", precision: 5, scale: 2, nullable: false })
	replacementCost!: number;

	@Column({ type: "varchar", default: "G", length: 10, nullable: true })
	rating?: string;

	@Column({ type: "varchar", name: "special_features", length: 100, nullable: true })
	specialFeatures?: string;

	@Column({ type: "datetime", name: "last_update", nullable: false })
	lastUpdate!: Date;

	@ManyToOne(() => LanguageEntity, (languageId) => languageId.film, { nullable: false, eager: true, onDelete: 'CASCADE', onUpdate: 'CASCADE' })
	@JoinColumn([
		{ name: "language_id", referencedColumnName: "languageId" }
	])
	languageId!: Relation<LanguageEntity>;

	@ManyToOne(() => LanguageEntity, (originalLanguageId) => originalLanguageId.film, { nullable: true, eager: true, onDelete: 'CASCADE', onUpdate: 'CASCADE' })
	@JoinColumn([
		{ name: "original_language_id", referencedColumnName: "languageId" }
	])
	originalLanguageId?: Relation<LanguageEntity>;

	@OneToMany(() => FilmActorEntity, (filmactor) => filmactor.filmId)
	filmActor!: Relation<FilmActorEntity[]>;

	@OneToMany(() => FilmCategoryEntity, (filmcategory) => filmcategory.filmId)
	filmCategory!: Relation<FilmCategoryEntity[]>;

	@OneToMany(() => InventoryEntity, (inventory) => inventory.filmId)
	inventory!: Relation<InventoryEntity[]>;

	@AfterLoad()
	@AfterInsert()
	@AfterUpdate()
	async setArrayDefaults() {
		if (this.filmActor == null) {
			this.filmActor = [];
		}
		if (this.filmCategory == null) {
			this.filmCategory = [];
		}
		if (this.inventory == null) {
			this.inventory = [];
		}
	}
}

