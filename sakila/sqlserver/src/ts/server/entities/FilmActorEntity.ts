import 'reflect-metadata';
import * as wkx from 'wkx';
import { AfterLoad, AfterInsert, AfterUpdate, Check, Column, Entity, Index, JoinColumn, JoinTable, ManyToMany, ManyToOne, OneToOne, OneToMany, PrimaryColumn, PrimaryGeneratedColumn, Relation, ViewEntity, VirtualColumn } from 'typeorm';

import ActorEntity from './ActorEntity.js';
import FilmEntity from './FilmEntity.js';

@Entity("film_actor")
@Index("idx_fk_film_actor_actor", ["actorId"])
@Index("idx_fk_film_actor_film", ["filmId"])
export default class FilmActorEntity {
	@Column({ type: "datetime2", name: "last_update", default: "getdate()", nullable: false })
	lastUpdate!: Date;

	@PrimaryColumn({ name: "actor_id", nullable: false, type: "int", primaryKeyConstraintName: "PK__film_act__086D31FF96B58E15" })
	@ManyToOne(() => ActorEntity, (actorId) => actorId.filmActor, { nullable: false, eager: true })
	@JoinColumn([
		{ name: "actor_id", referencedColumnName: "actorId" }
	])
	actorId!: Relation<ActorEntity>;

	@PrimaryColumn({ name: "film_id", nullable: false, type: "int", primaryKeyConstraintName: "PK__film_act__086D31FF96B58E15" })
	@ManyToOne(() => FilmEntity, (filmId) => filmId.filmActor, { nullable: false, eager: true })
	@JoinColumn([
		{ name: "film_id", referencedColumnName: "filmId" }
	])
	filmId!: Relation<FilmEntity>;
}

