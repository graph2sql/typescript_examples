import 'reflect-metadata';
import * as wkx from 'wkx';
import { AfterLoad, AfterInsert, AfterUpdate, Check, Column, Entity, Index, JoinColumn, JoinTable, ManyToMany, ManyToOne, OneToOne, OneToMany, PrimaryColumn, PrimaryGeneratedColumn, Relation, ViewEntity, VirtualColumn } from 'typeorm';

import UserEntity from './UserEntity.js';

@Entity("UserRoles")
export default class UserRolesEntity {
	@PrimaryColumn({ type: "integer", primary: true, nullable: false })
	position!: number;

	@PrimaryColumn({ name: "user", nullable: false, type: "text" })
	@ManyToOne(() => UserEntity, { nullable: false, onDelete: 'CASCADE', onUpdate: 'CASCADE' })
	@JoinColumn([
		{ name: "user", referencedColumnName: "email" }
	])
	user!: Relation<UserEntity>;

	@Column({ type: "text", nullable: false })
	roles!: string;
}

