import 'reflect-metadata';
import * as wkx from 'wkx';
import { AfterLoad, AfterInsert, AfterUpdate, Check, Column, Entity, Index, JoinColumn, JoinTable, ManyToMany, ManyToOne, OneToOne, OneToMany, PrimaryColumn, PrimaryGeneratedColumn, Relation, ViewEntity, VirtualColumn } from 'typeorm';

import FilmActorEntity from './FilmActorEntity.js';

@Entity("actor")
@Index("idx_actor_last_name", ["lastName"])
export default class ActorEntity {
	@PrimaryGeneratedColumn({ name: "actor_id", primaryKeyConstraintName: "actor_pkey" })
	actorId!: number;

	@Column({ type: "character varying", name: "first_name", length: 45, nullable: false })
	firstName!: string;

	@Column({ type: "character varying", name: "last_name", length: 45, nullable: false })
	lastName!: string;

	@Column({ type: "timestamp", name: "last_update", default: () => "now()", nullable: false })
	lastUpdate!: Date;

	@OneToMany(() => FilmActorEntity, (filmactor) => filmactor.actorId)
	filmActor!: Relation<FilmActorEntity[]>;

	@AfterLoad()
	@AfterInsert()
	@AfterUpdate()
	async setArrayDefaults() {
		if (this.filmActor == null) {
			this.filmActor = [];
		}
	}
}

