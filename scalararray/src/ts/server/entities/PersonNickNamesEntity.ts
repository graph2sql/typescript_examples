import 'reflect-metadata';
import * as wkx from 'wkx';
import { AfterLoad, AfterInsert, AfterUpdate, Check, Column, Entity, Index, JoinColumn, JoinTable, ManyToMany, ManyToOne, OneToOne, OneToMany, PrimaryColumn, PrimaryGeneratedColumn, Relation, ViewEntity, VirtualColumn } from 'typeorm';

import PersonEntity from './PersonEntity.js';

@Entity("PersonNickNames")
export default class PersonNickNamesEntity {
	@PrimaryColumn({ type: "integer", primary: true, nullable: false })
	position!: number;

	@PrimaryColumn({ name: "person", nullable: false, type: "integer" })
	@ManyToOne(() => PersonEntity, { nullable: false, onDelete: 'CASCADE', onUpdate: 'CASCADE' })
	@JoinColumn([
		{ name: "person", referencedColumnName: "id" }
	])
	person!: Relation<PersonEntity>;

	@Column({ type: "text", nullable: false })
	nickNames!: string;
}

