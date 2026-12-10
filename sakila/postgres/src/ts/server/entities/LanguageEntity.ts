import 'reflect-metadata';
import * as wkx from 'wkx';
import { AfterLoad, AfterInsert, AfterUpdate, Check, Column, Entity, Index, JoinColumn, JoinTable, ManyToMany, ManyToOne, OneToOne, OneToMany, PrimaryColumn, PrimaryGeneratedColumn, Relation, ViewEntity, VirtualColumn } from 'typeorm';

import FilmEntity from './FilmEntity.js';

@Entity("language")
export default class LanguageEntity {
	@PrimaryGeneratedColumn({ name: "language_id", primaryKeyConstraintName: "language_pkey" })
	languageId!: number;

	@Column({ type: "char", length: 20, nullable: false })
	name!: string;

	@Column({ type: "timestamp", name: "last_update", default: () => "now()", nullable: false })
	lastUpdate!: Date;

	@OneToMany(() => FilmEntity, (film) => film.originalLanguageId)
	film?: Relation<FilmEntity[]>;

	@AfterLoad()
	@AfterInsert()
	@AfterUpdate()
	async setArrayDefaults() {
		if (this.film == null) {
			this.film = [];
		}
	}
}

