import 'reflect-metadata';
import * as wkx from 'wkx';
import { AfterLoad, AfterInsert, AfterUpdate, Check, Column, Entity, Index, JoinColumn, JoinTable, ManyToMany, ManyToOne, OneToOne, OneToMany, PrimaryColumn, PrimaryGeneratedColumn, Relation, ViewEntity, VirtualColumn } from 'typeorm';

@Entity("film_text")
export default class FilmTextEntity {
	@PrimaryColumn({ primaryKeyConstraintName: "pk_film_text",  type: "int", name: "film_id", primary: true, nullable: false })
	filmId!: number;

	@Column({ type: "varchar", length: 255, nullable: false })
	title!: string;

	@Column({ type: "text", nullable: true })
	description?: string;
}

