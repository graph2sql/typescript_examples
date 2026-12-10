import 'reflect-metadata';
import * as wkx from 'wkx';
import { AfterLoad, AfterInsert, AfterUpdate, Check, Column, Entity, Index, JoinColumn, JoinTable, ManyToMany, ManyToOne, OneToOne, OneToMany, PrimaryColumn, PrimaryGeneratedColumn, Relation, ViewEntity, VirtualColumn } from 'typeorm';

import CredentialsEntity from './CredentialsEntity.js';
import MessageEntity from './MessageEntity.js';

@Entity("User")
export default class UserEntity {
	@PrimaryColumn({ primaryKeyConstraintName: "pk_User",  type: "text", primary: true, nullable: false })
	email!: string;

	@Column({ type: "text", nullable: false })
	name!: string;

	@OneToOne(() => CredentialsEntity, (credentials) => credentials.user, { nullable: true })
	credentials?: Relation<CredentialsEntity>;

	@OneToMany(() => MessageEntity, (message) => message.sender)
	message!: Relation<MessageEntity[]>;

	@AfterLoad()
	@AfterInsert()
	@AfterUpdate()
	async setArrayDefaults() {
		if (this.message == null) {
			this.message = [];
		}
	}
}

