import 'reflect-metadata';
import * as wkx from 'wkx';
import { AfterLoad, AfterInsert, AfterUpdate, Check, Column, Entity, Index, JoinColumn, JoinTable, ManyToMany, ManyToOne, OneToOne, OneToMany, PrimaryColumn, PrimaryGeneratedColumn, Relation, ViewEntity, VirtualColumn } from 'typeorm';

import AddressEntity from './AddressEntity.js';
import PaymentEntity from './PaymentEntity.js';
import RentalEntity from './RentalEntity.js';
import StoreEntity from './StoreEntity.js';

@Entity("staff")
@Index("idx_staff_address_id", ["addressId"])
@Index("idx_staff_store_id", ["storeId"])
export default class StaffEntity {
	@PrimaryGeneratedColumn({ name: "staff_id", primaryKeyConstraintName: "staff_pkey" })
	staffId!: number;

	@Column({ type: "character varying", name: "first_name", length: 45, nullable: false })
	firstName!: string;

	@Column({ type: "character varying", name: "last_name", length: 45, nullable: false })
	lastName!: string;

	@Column({ type: "character varying", length: 50, nullable: true })
	email?: string;

	@Column({ type: "boolean", default: "true", nullable: false })
	active!: boolean;

	@Column({ type: "character varying", length: 16, nullable: false })
	username!: string;

	@Column({ type: "character varying", length: 40, nullable: true })
	password?: string;

	@Column({ type: "timestamp", name: "last_update", default: () => "now()", nullable: false })
	lastUpdate!: Date;

	@Column({ type: "bytea", nullable: true })
	picture?: any;

	@OneToMany(() => PaymentEntity, (payment) => payment.staffId)
	payment!: Relation<PaymentEntity[]>;

	@OneToMany(() => RentalEntity, (rental) => rental.staffId)
	rental!: Relation<RentalEntity[]>;

	@ManyToOne(() => AddressEntity, (addressId) => addressId.staff, { nullable: false, eager: true, onDelete: 'CASCADE', onUpdate: 'CASCADE' })
	@JoinColumn([
		{ name: "address_id", referencedColumnName: "addressId" }
	])
	addressId!: Relation<AddressEntity>;

	@ManyToOne(() => StoreEntity, (storeId) => storeId.staff, { nullable: false, eager: true, onDelete: 'CASCADE', onUpdate: 'CASCADE' })
	@JoinColumn([
		{ name: "store_id", referencedColumnName: "storeId" }
	])
	storeId!: Relation<StoreEntity>;

	@OneToOne(() => StoreEntity, (managerStore) => managerStore.managerStaffId, { nullable: true })
	managerStore?: Relation<StoreEntity>;

	@AfterLoad()
	@AfterInsert()
	@AfterUpdate()
	async setArrayDefaults() {
		if (this.payment == null) {
			this.payment = [];
		}
		if (this.rental == null) {
			this.rental = [];
		}
	}
}

