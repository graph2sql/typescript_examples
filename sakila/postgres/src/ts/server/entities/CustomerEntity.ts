import 'reflect-metadata';
import * as wkx from 'wkx';
import { AfterLoad, AfterInsert, AfterUpdate, Check, Column, Entity, Index, JoinColumn, JoinTable, ManyToMany, ManyToOne, OneToOne, OneToMany, PrimaryColumn, PrimaryGeneratedColumn, Relation, ViewEntity, VirtualColumn } from 'typeorm';

import AddressEntity from './AddressEntity.js';
import PaymentEntity from './PaymentEntity.js';
import RentalEntity from './RentalEntity.js';
import StoreEntity from './StoreEntity.js';

@Entity("customer")
@Index("idx_fk_address_id", ["addressId"])
@Index("idx_fk_store_id", ["storeId"])
@Index("idx_last_name", ["lastName"])
export default class CustomerEntity {
	@PrimaryGeneratedColumn({ name: "customer_id", primaryKeyConstraintName: "customer_pkey" })
	customerId!: number;

	@Column({ type: "character varying", name: "first_name", length: 45, nullable: false })
	firstName!: string;

	@Column({ type: "character varying", name: "last_name", length: 45, nullable: false })
	lastName!: string;

	@Column({ type: "character varying", length: 50, nullable: true })
	email?: string;

	@Column({ type: "boolean", default: "true", nullable: false })
	activebool!: boolean;

	@Column({ type: "date", name: "create_date", default: () => "now()", nullable: false })
	createDate!: Date;

	@Column({ type: "timestamp", name: "last_update", default: () => "now()", nullable: true })
	lastUpdate?: Date;

	@Column({ type: "integer", nullable: true })
	active?: number;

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

