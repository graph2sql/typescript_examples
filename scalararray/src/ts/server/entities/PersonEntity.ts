import 'reflect-metadata';
import * as wkx from 'wkx';
import { AfterLoad, AfterInsert, AfterUpdate, Check, Column, Entity, Index, JoinColumn, JoinTable, ManyToMany, ManyToOne, OneToOne, OneToMany, PrimaryColumn, PrimaryGeneratedColumn, Relation, ViewEntity, VirtualColumn } from 'typeorm';

import PersonNickNamesEntity from './PersonNickNamesEntity.js';

@Entity("Person")
export default class PersonEntity {
	@PrimaryGeneratedColumn({ name: "id", primaryKeyConstraintName: "pk_Person" })
	id!: number;

	@Column({ type: "text", nullable: false })
	name!: string;

	@OneToMany(() => PersonNickNamesEntity, (personnicknames) => personnicknames.person, { cascade: true, eager: true })
	nickNames!: Relation<PersonNickNamesEntity[]>;

	@AfterLoad()
	@AfterInsert()
	@AfterUpdate()
	async setArrayDefaults() {
		if (this.nickNames == null) {
			this.nickNames = [];
		}
	}
}

