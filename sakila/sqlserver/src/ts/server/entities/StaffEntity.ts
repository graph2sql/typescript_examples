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
	@PrimaryGeneratedColumn({ name: "staff_id", primaryKeyConstraintName: "pk_staff" })
	staffId!: number;

	@Column({ type: "varchar", name: "first_name", length: 45, nullable: false })
	firstName!: string;

	@Column({ type: "varchar", name: "last_name", length: 45, nullable: false })
	lastName!: string;

	@Column({
		type: "image", default: "NULL", nullable: true, transformer: {
			to: (value): Buffer | null => (value == null) ? null : Buffer.from(value),
			from: (value: Buffer) => (value == null) ? null : value.toString()
		}
	})
	picture?: any;

	@Column({ type: "varchar", default: "NULL", length: 50, nullable: true })
	email?: string;

	@Column({
		type: "bit", default: "(1)", nullable: false, transformer: {
			to: (value): number | null  => (value != null) ? Number(value) : null,
			from: (value) => {
				if (value != null) {
					if (Buffer.isBuffer(value)) {
						return (value == null) ? null : value[0].toString()
					}
				}
				return value;
			}
		}
	})
	active!: boolean;

	@Column({ type: "varchar", length: 16, nullable: false })
	username!: string;

	@Column({ type: "varchar", default: "NULL", length: 40, nullable: true })
	password?: string;

	@Column({ type: "datetime2", name: "last_update", default: "getdate()", nullable: false })
	lastUpdate!: Date;

	@OneToMany(() => PaymentEntity, (payment) => payment.staffId)
	payment!: Relation<PaymentEntity[]>;

	@OneToMany(() => RentalEntity, (rental) => rental.staffId)
	rental!: Relation<RentalEntity[]>;

	@ManyToOne(() => AddressEntity, (addressId) => addressId.staff, { nullable: false, eager: true })
	@JoinColumn([
		{ name: "address_id", referencedColumnName: "addressId" }
	])
	addressId!: Relation<AddressEntity>;

	@ManyToOne(() => StoreEntity, (storeId) => storeId.staff, { nullable: false, eager: true, onDelete: 'CASCADE' })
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

