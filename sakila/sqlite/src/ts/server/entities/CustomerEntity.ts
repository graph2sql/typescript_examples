import 'reflect-metadata';
import * as wkx from 'wkx';
import { AfterLoad, AfterInsert, AfterUpdate, Check, Column, Entity, Index, JoinColumn, JoinTable, ManyToMany, ManyToOne, OneToOne, OneToMany, PrimaryColumn, PrimaryGeneratedColumn, Relation, ViewEntity, VirtualColumn } from 'typeorm';

import AddressEntity from './AddressEntity.js';
import PaymentEntity from './PaymentEntity.js';
import RentalEntity from './RentalEntity.js';
import StoreEntity from './StoreEntity.js';

@Entity("customer")
@Index("idx_customer_fk_address_id", ["addressId"])
@Index("idx_customer_fk_store_id", ["storeId"])
@Index("idx_customer_last_name", ["lastName"])
export default class CustomerEntity {
	@PrimaryGeneratedColumn({ name: "customer_id", primaryKeyConstraintName: "pk_customer" })
	customerId!: number;

	@Column({ type: "varchar", name: "first_name", length: 45, nullable: false })
	firstName!: string;

	@Column({ type: "varchar", name: "last_name", length: 45, nullable: false })
	lastName!: string;

	@Column({ type: "varchar", length: 50, nullable: true })
	email?: string;

	@Column({ type: "nchar", default: "Y", length: 1, nullable: false })
	active!: string;

	@Column({ type: "text", name: "create_date", nullable: false })
	createDate!: string;

	@Column({ type: "datetime", name: "last_update", nullable: false })
	lastUpdate!: Date;

	@ManyToOne(() => AddressEntity, (addressId) => addressId.customer, { nullable: false, eager: true, onDelete: 'CASCADE', onUpdate: 'CASCADE' })
	@JoinColumn([
		{ name: "address_id", referencedColumnName: "addressId" }
	])
	addressId!: Relation<AddressEntity>;

	@ManyToOne(() => StoreEntity, (storeId) => storeId.customer, { nullable: false, eager: true, onDelete: 'CASCADE', onUpdate: 'CASCADE' })
	@JoinColumn([
		{ name: "store_id", referencedColumnName: "storeId" }
	])
	storeId!: Relation<StoreEntity>;

	@OneToMany(() => PaymentEntity, (payment) => payment.customerId)
	payment!: Relation<PaymentEntity[]>;

	@OneToMany(() => RentalEntity, (rental) => rental.customerId)
	rental!: Relation<RentalEntity[]>;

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

