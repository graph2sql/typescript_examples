import 'reflect-metadata';
import * as wkx from 'wkx';
import { AfterLoad, AfterInsert, AfterUpdate, Check, Column, Entity, Index, JoinColumn, JoinTable, ManyToMany, ManyToOne, OneToOne, OneToMany, PrimaryColumn, PrimaryGeneratedColumn, Relation, ViewEntity, VirtualColumn } from 'typeorm';

import CustomerEntity from './CustomerEntity.js';
import InventoryEntity from './InventoryEntity.js';
import PaymentEntity from './PaymentEntity.js';
import StaffEntity from './StaffEntity.js';

@Entity("rental")
@Index("idx_unq_rental_rental_date_inventory_id_customer_id", ["rentalDate", "inventoryId", "customerId"], { unique: true })
@Index("idx_fk_inventory_id", ["inventoryId"])
@Index("idx_rental_customer_id", ["customerId"])
@Index("idx_rental_staff_id", ["staffId"])
export default class RentalEntity {
	@PrimaryGeneratedColumn({ name: "rental_id", primaryKeyConstraintName: "rental_pkey" })
	rentalId!: number;

	@Column({ type: "timestamp", name: "rental_date", nullable: false })
	rentalDate!: Date;

	@Column({ type: "timestamp", name: "return_date", nullable: true })
	returnDate?: Date;

	@Column({ type: "timestamp", name: "last_update", default: () => "now()", nullable: false })
	lastUpdate!: Date;

	@OneToMany(() => PaymentEntity, (payment) => payment.rentalId)
	payment!: Relation<PaymentEntity[]>;

	@ManyToOne(() => CustomerEntity, (customerId) => customerId.rental, { nullable: false, eager: true, onDelete: 'CASCADE', onUpdate: 'CASCADE' })
	@JoinColumn([
		{ name: "customer_id", referencedColumnName: "customerId" }
	])
	customerId!: Relation<CustomerEntity>;

	@ManyToOne(() => InventoryEntity, (inventoryId) => inventoryId.rental, { nullable: false, eager: true, onDelete: 'CASCADE', onUpdate: 'CASCADE' })
	@JoinColumn([
		{ name: "inventory_id", referencedColumnName: "inventoryId" }
	])
	inventoryId!: Relation<InventoryEntity>;

	@ManyToOne(() => StaffEntity, (staffId) => staffId.rental, { nullable: false, eager: true, onDelete: 'CASCADE', onUpdate: 'CASCADE' })
	@JoinColumn([
		{ name: "staff_id", referencedColumnName: "staffId" }
	])
	staffId!: Relation<StaffEntity>;

	@AfterLoad()
	@AfterInsert()
	@AfterUpdate()
	async setArrayDefaults() {
		if (this.payment == null) {
			this.payment = [];
		}
	}
}

