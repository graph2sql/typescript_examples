import 'reflect-metadata';
import * as wkx from 'wkx';
import { AfterLoad, AfterInsert, AfterUpdate, Check, Column, Entity, Index, JoinColumn, JoinTable, ManyToMany, ManyToOne, OneToOne, OneToMany, PrimaryColumn, PrimaryGeneratedColumn, Relation, ViewEntity, VirtualColumn } from 'typeorm';

import AddressEntity from './AddressEntity.js';
import CustomerEntity from './CustomerEntity.js';
import InventoryEntity from './InventoryEntity.js';
import StaffEntity from './StaffEntity.js';

@Entity("store")
@Index("idx_fk_store_address", ["addressId"])
@Index("idx_store_fk_manager_staff_id", ["managerStaffId"])
export default class StoreEntity {
	@PrimaryGeneratedColumn({ name: "store_id", primaryKeyConstraintName: "pk_store" })
	storeId!: number;

	@Column({ type: "datetime", name: "last_update", nullable: false })
	lastUpdate!: Date;

	@OneToMany(() => CustomerEntity, (customer) => customer.storeId)
	customer!: Relation<CustomerEntity[]>;

	@OneToMany(() => InventoryEntity, (inventory) => inventory.storeId)
	inventory!: Relation<InventoryEntity[]>;

	@OneToMany(() => StaffEntity, (staff) => staff.storeId)
	staff!: Relation<StaffEntity[]>;

	@ManyToOne(() => AddressEntity, (addressId) => addressId.store, { nullable: false, eager: true, onDelete: 'CASCADE', onUpdate: 'CASCADE' })
	@JoinColumn([
		{ name: "address_id", referencedColumnName: "addressId" }
	])
	addressId!: Relation<AddressEntity>;

	@OneToOne(() => StaffEntity, (managerStaffId) => managerStaffId.storeId, { nullable: true, cascade: true })
	@JoinColumn([
		{ name: "manager_staff_id", referencedColumnName: "staffId" }
	])
	managerStaffId?: Relation<StaffEntity>;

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

