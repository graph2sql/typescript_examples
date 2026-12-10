import 'reflect-metadata';
import * as wkx from 'wkx';
import { AfterLoad, AfterInsert, AfterUpdate, Check, Column, Entity, Index, JoinColumn, JoinTable, ManyToMany, ManyToOne, OneToOne, OneToMany, PrimaryColumn, PrimaryGeneratedColumn, Relation, ViewEntity, VirtualColumn } from 'typeorm';

import UserEntity from './UserEntity.js';

@Entity("Message")
@Index("idxMessageSender", ["sender"])
export default class MessageEntity {
	@PrimaryGeneratedColumn({ name: "id", primaryKeyConstraintName: "pk_Message" })
	id!: number;

	@Column({ type: "text", nullable: false })
	content!: string;

	@Column({ type: "text", nullable: false })
	title!: string;

	@ManyToOne(() => UserEntity, (sender) => sender.message, { nullable: false, eager: true, onDelete: 'CASCADE', onUpdate: 'CASCADE' })
	@JoinColumn([
		{ name: "sender", referencedColumnName: "email" }
	])
	sender!: Relation<UserEntity>;
}

