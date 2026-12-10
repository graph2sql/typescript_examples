import 'reflect-metadata';
import * as wkx from 'wkx';
import { AfterLoad, AfterInsert, AfterUpdate, Check, Column, Entity, Index, JoinColumn, JoinTable, ManyToMany, ManyToOne, OneToOne, OneToMany, PrimaryColumn, PrimaryGeneratedColumn, Relation, ViewEntity, VirtualColumn } from 'typeorm';

import CustomerEntity from './CustomerEntity.js';
import RentalEntity from './RentalEntity.js';
import StaffEntity from './StaffEntity.js';

@Entity("payment")
@Index("idx_fk_customer_id", ["customerId"])
@Index("idx_fk_staff_id", ["staffId"])
@Index("idx_payment_rental_id", ["rentalId"])
export default class PaymentEntity {
	@PrimaryGeneratedColumn({ name: "payment_id", primaryKeyConstraintName: "pk_payment" })
	paymentId!: number;

	@Column({ type: "decimal", precision: 5, scale: 2, nullable: false })
	amount!: number;

	@Column({ type: "datetime2", name: "payment_date", nullable: false })
	paymentDate!: Date;

	@Column({ type: "datetime2", name: "last_update", default: "getdate()", nullable: false })
	lastUpdate!: Date;

	@ManyToOne(() => CustomerEntity, (customerId) => customerId.payment, { nullable: false, eager: true })
	@JoinColumn([
		{ name: "customer_id", referencedColumnName: "customerId" }
	])
	customerId!: Relation<CustomerEntity>;

	@ManyToOne(() => RentalEntity, (rentalId) => rentalId.payment, { nullable: true, eager: true })
	@JoinColumn([
		{ name: "rental_id", referencedColumnName: "rentalId" }
	])
	rentalId?: Relation<RentalEntity>;

	@ManyToOne(() => StaffEntity, (staffId) => staffId.payment, { nullable: false, eager: true })
	@JoinColumn([
		{ name: "staff_id", referencedColumnName: "staffId" }
	])
	staffId!: Relation<StaffEntity>;
}

