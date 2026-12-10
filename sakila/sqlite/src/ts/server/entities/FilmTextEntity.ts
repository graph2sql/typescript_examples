import 'reflect-metadata';
import * as wkx from 'wkx';
import { AfterLoad, AfterInsert, AfterUpdate, Check, Column, Entity, Index, JoinColumn, JoinTable, ManyToMany, ManyToOne, OneToOne, OneToMany, PrimaryColumn, PrimaryGeneratedColumn, Relation, ViewEntity, VirtualColumn } from 'typeorm';

@Entity("film_text")
export default class FilmTextEntity {
	@PrimaryGeneratedColumn({ name: "film_id", primaryKeyConstraintName: "pk_film_text" })
	filmId!: number;

	@Column({ type: "varchar", length: 255, nullable: false })
	title!: string;

	@Column({ type: "blob", nullable: true })
	description?: any;
}

