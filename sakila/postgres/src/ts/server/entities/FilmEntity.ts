import 'reflect-metadata';
import * as wkx from 'wkx';
import { AfterLoad, AfterInsert, AfterUpdate, Check, Column, Entity, Index, JoinColumn, JoinTable, ManyToMany, ManyToOne, OneToOne, OneToMany, PrimaryColumn, PrimaryGeneratedColumn, Relation, ViewEntity, VirtualColumn } from 'typeorm';

import FilmActorEntity from './FilmActorEntity.js';
import FilmCategoryEntity from './FilmCategoryEntity.js';
import InventoryEntity from './InventoryEntity.js';
import LanguageEntity from './LanguageEntity.js';

@Entity("film")
@Index("film_fulltext_idx", ["fulltext"])
@Index("idx_fk_language_id", ["languageId"])
@Index("idx_fk_original_language_id", ["originalLanguageId"])
@Index("idx_title", ["title"])
export default class FilmEntity {
	@PrimaryGeneratedColumn({ name: "film_id", primaryKeyConstraintName: "film_pkey" })
	filmId!: number;

	@Column({ type: "character varying", length: 255, nullable: false })
	title!: string;

	@Column({ type: "text", nullable: true })
	description?: string;

	@Column({ type: "integer", name: "release_year", nullable: true })
	releaseYear?: number;

	@Column({ type: "smallint", name: "rental_duration", default: "3", nullable: false })
	rentalDuration!: number;

	@Column({ type: "numeric", name: "rental_rate", default: "4.99", precision: 4, scale: 2, nullable: false })
	rentalRate!: number;

	@Column({ type: "smallint", nullable: true })
	length?: number;

	@Column({ type: "numeric", name: "replacement_cost", default: "19.99", precision: 5, scale: 2, nullable: false })
	replacementCost!: number;

	@Column({ type: "enum", default: "G", enumName: "mpaa_rating", enum: ["G", "PG", "PG-13", "R", "NC-17"], nullable: true })
	rating?: string;

	@Column({ type: "timestamp", name: "last_update", default: () => "now()", nullable: false })
	lastUpdate!: Date;

	@Column({ type: "text", name: "special_features", array: true, nullable: true })
	specialFeatures?: string[];

	@Column({
		type: "tsvector", nullable: false, transformer: {
			to: (value ) => value,
			from: (value: string) => (value == null) ? null : value.replace(/'/g, "")
		}
	})
	fulltext!: string;

	@ManyToOne(() => LanguageEntity, (originalLanguageId) => originalLanguageId.film, { nullable: true, eager: true, onDelete: 'CASCADE', onUpdate: 'CASCADE' })
	@JoinColumn([
		{ name: "original_language_id", referencedColumnName: "languageId" }
	])
	originalLanguageId?: Relation<LanguageEntity>;

	@ManyToOne(() => LanguageEntity, (languageId) => languageId.film, { nullable: false, eager: true, onDelete: 'CASCADE', onUpdate: 'CASCADE' })
	@JoinColumn([
		{ name: "language_id", referencedColumnName: "languageId" }
	])
	languageId!: Relation<LanguageEntity>;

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
		if (this.specialFeatures == null) {
			this.specialFeatures = [];
		}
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

