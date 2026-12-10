import 'reflect-metadata';
import * as wkx from 'wkx';
import { AfterLoad, AfterInsert, AfterUpdate, Check, Column, Entity, Index, JoinColumn, JoinTable, ManyToMany, ManyToOne, OneToOne, OneToMany, PrimaryColumn, PrimaryGeneratedColumn, Relation, ViewEntity, VirtualColumn } from 'typeorm';

import UserEntity from './UserEntity.js';

@Entity("Credentials")
export default class CredentialsEntity {
	@PrimaryGeneratedColumn({ name: "id", primaryKeyConstraintName: "pk_Credentials" })
	id!: number;

	@Column({ type: "text", nullable: false })
	password!: string;

	@OneToOne(() => UserEntity, (user) => user.credentials, { nullable: true })
	user?: Relation<UserEntity>;
}

