import 'reflect-metadata';
import * as wkx from 'wkx';
import { AfterLoad, AfterInsert, AfterUpdate, Check, Column, Entity, Index, JoinColumn, JoinTable, ManyToMany, ManyToOne, OneToOne, OneToMany, PrimaryColumn, PrimaryGeneratedColumn, Relation, ViewEntity, VirtualColumn } from 'typeorm';

import Address from './Address.js';

@Entity("Person")
@Index("idxPersonName", ["name"])
export default class PersonEntity {
	@PrimaryGeneratedColumn({ name: "id", primaryKeyConstraintName: "pk_Person" })
	id!: number;

	@Column({ type: "varchar", length: 25, nullable: false })
	name!: string;

	@Column(type => Address, { prefix: false })
	address!: Address;
}

