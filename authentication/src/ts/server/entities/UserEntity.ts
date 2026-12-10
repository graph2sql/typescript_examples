import 'reflect-metadata';
import * as wkx from 'wkx';
import { AfterLoad, AfterInsert, AfterUpdate, Check, Column, Entity, Index, JoinColumn, JoinTable, ManyToMany, ManyToOne, OneToOne, OneToMany, PrimaryColumn, PrimaryGeneratedColumn, Relation, ViewEntity, VirtualColumn } from 'typeorm';

import CredentialsEntity from './CredentialsEntity.js';
import UserRolesEntity from './UserRolesEntity.js';

@Entity("User")
export default class UserEntity {
	@PrimaryColumn({ primaryKeyConstraintName: "pk_User",  type: "text", primary: true, nullable: false })
	email!: string;

	@Column({ type: "text", nullable: false })
	name!: string;

	@OneToOne(() => CredentialsEntity, (credentials) => credentials.user, { nullable: false, cascade: true, eager: true, onDelete: 'CASCADE', onUpdate: 'CASCADE' })
	@JoinColumn([
		{ name: "credentials", referencedColumnName: "id" }
	])
	credentials!: Relation<CredentialsEntity>;

	@OneToMany(() => UserRolesEntity, (userroles) => userroles.user, { cascade: true, eager: true })
	roles!: Relation<UserRolesEntity[]>;

	@AfterLoad()
	@AfterInsert()
	@AfterUpdate()
	async setArrayDefaults() {
		if (this.roles == null) {
			this.roles = [];
		}
	}
}

