import 'reflect-metadata';
import * as wkx from 'wkx';
import { AfterLoad, AfterInsert, AfterUpdate, Check, Column, Entity, Index, JoinColumn, JoinTable, ManyToMany, ManyToOne, OneToOne, OneToMany, PrimaryColumn, PrimaryGeneratedColumn, Relation, ViewEntity, VirtualColumn } from 'typeorm';

import AddressEntity from './AddressEntity.js';
import PaymentEntity from './PaymentEntity.js';
import RentalEntity from './RentalEntity.js';
import StoreEntity from './StoreEntity.js';

@Entity("staff")
@Index("idx_fk_address_id", ["addressId"])
@Index("idx_fk_store_id", ["storeId"])
export default class StaffEntity {
	@PrimaryGeneratedColumn({ name: "staff_id", primaryKeyConstraintName: "PRIMARY" })
	staffId!: number;

	@Column({ type: "varchar", name: "first_name", length: 45, nullable: false })
	firstName!: string;

	@Column({ type: "varchar", name: "last_name", length: 45, nullable: false })
	lastName!: string;

	@Column({ type: "mediumblob", nullable: true })
	picture?: any;

	@Column({ type: "varchar", length: 50, nullable: true })
	email?: string;

	@Column({ type: "tinyint", default: "1", nullable: false })
	active!: number;

	@Column({ type: "varchar", length: 16, nullable: false })
	username!: string;

	@Column({ type: "varchar", length: 40, nullable: true })
	password?: string;

	@Column({ type: "timestamp", name: "last_update", default: () => "CURRENT_TIMESTAMP", nullable: false })
	lastUpdate!: Date;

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

