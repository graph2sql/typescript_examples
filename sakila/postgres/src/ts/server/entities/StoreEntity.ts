import 'reflect-metadata';
import * as wkx from 'wkx';
import { AfterLoad, AfterInsert, AfterUpdate, Check, Column, Entity, Index, JoinColumn, JoinTable, ManyToMany, ManyToOne, OneToOne, OneToMany, PrimaryColumn, PrimaryGeneratedColumn, Relation, ViewEntity, VirtualColumn } from 'typeorm';

import AddressEntity from './AddressEntity.js';
import CustomerEntity from './CustomerEntity.js';
import InventoryEntity from './InventoryEntity.js';
import StaffEntity from './StaffEntity.js';

@Entity("store")
@Index("idx_store_address_id", ["addressId"])
export default class StoreEntity {
	@PrimaryGeneratedColumn({ name: "store_id", primaryKeyConstraintName: "store_pkey" })
	storeId!: number;

	@Column({ type: "timestamp", name: "last_update", default: () => "now()", nullable: false })
	lastUpdate!: Date;

	@OneToMany(() => CustomerEntity, (customer) => customer.storeId)
	customer!: Relation<CustomerEntity[]>;

	@OneToMany(() => InventoryEntity, (inventory) => inventory.storeId)
	inventory!: Relation<InventoryEntity[]>;

	@OneToMany(() => StaffEntity, (staff) => staff.storeId)
	staff!: Relation<StaffEntity[]>;

	@OneToOne(() => StaffEntity, (managerStaffId) => managerStaffId.storeId, { nullable: true, cascade: true })
	@JoinColumn([
		{ name: "manager_staff_id", referencedColumnName: "staffId" }
	])
	managerStaffId?: Relation<StaffEntity>;

	@ManyToOne(() => AddressEntity, (addressId) => addressId.store, { nullable: false, eager: true, onDelete: 'CASCADE', onUpdate: 'CASCADE' })
	@JoinColumn([
		{ name: "address_id", referencedColumnName: "addressId" }
	])
	addressId!: Relation<AddressEntity>;

	@AfterLoad()
	@AfterInsert()
	@AfterUpdate()
	async setArrayDefaults() {
		if (this.customer == null) {
			this.customer = [];
		}
		if (this.inventory == null) {
			this.inventory = [];
		}
		if (this.staff == null) {
			this.staff = [];
		}
	}
}

