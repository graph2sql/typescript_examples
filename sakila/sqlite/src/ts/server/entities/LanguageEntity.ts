import 'reflect-metadata';
import * as wkx from 'wkx';
import { AfterLoad, AfterInsert, AfterUpdate, Check, Column, Entity, Index, JoinColumn, JoinTable, ManyToMany, ManyToOne, OneToOne, OneToMany, PrimaryColumn, PrimaryGeneratedColumn, Relation, ViewEntity, VirtualColumn } from 'typeorm';

import FilmEntity from './FilmEntity.js';

@Entity("language")
export default class LanguageEntity {
	@PrimaryGeneratedColumn({ name: "language_id", primaryKeyConstraintName: "pk_language" })
	languageId!: number;

	@Column({ type: "nchar", length: 20, nullable: false })
	name!: string;

	@Column({ type: "datetime", name: "last_update", nullable: false })
	lastUpdate!: Date;

	@OneToMany(() => FilmEntity, (film) => film.languageId)
	film!: Relation<FilmEntity[]>;

	@AfterLoad()
	@AfterInsert()
	@AfterUpdate()
	async setArrayDefaults() {
		if (this.film == null) {
			this.film = [];
		}
	}
}

