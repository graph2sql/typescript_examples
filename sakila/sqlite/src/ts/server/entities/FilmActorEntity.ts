import 'reflect-metadata';
import * as wkx from 'wkx';
import { AfterLoad, AfterInsert, AfterUpdate, Check, Column, Entity, Index, JoinColumn, JoinTable, ManyToMany, ManyToOne, OneToOne, OneToMany, PrimaryColumn, PrimaryGeneratedColumn, Relation, ViewEntity, VirtualColumn } from 'typeorm';

import ActorEntity from './ActorEntity.js';
import FilmEntity from './FilmEntity.js';

@Entity("film_actor")
@Index("idx_fk_film_actor_actor", ["actorId"])
@Index("idx_fk_film_actor_film", ["filmId"])
export default class FilmActorEntity {
	@Column({ type: "datetime", name: "last_update", nullable: false })
	lastUpdate!: Date;

	@PrimaryColumn({ name: "actor_id", nullable: false, type: "integer", primaryKeyConstraintName: "sqlite_autoindex_film_actor_1" })
	@ManyToOne(() => ActorEntity, (actorId) => actorId.filmActor, { nullable: false, eager: true, onDelete: 'CASCADE', onUpdate: 'CASCADE' })
	@JoinColumn([
		{ name: "actor_id", referencedColumnName: "actorId" }
	])
	actorId!: Relation<ActorEntity>;

	@PrimaryColumn({ name: "film_id", nullable: false, type: "integer", primaryKeyConstraintName: "sqlite_autoindex_film_actor_1" })
	@ManyToOne(() => FilmEntity, (filmId) => filmId.filmActor, { nullable: false, eager: true, onDelete: 'CASCADE', onUpdate: 'CASCADE' })
	@JoinColumn([
		{ name: "film_id", referencedColumnName: "filmId" }
	])
	filmId!: Relation<FilmEntity>;
}

