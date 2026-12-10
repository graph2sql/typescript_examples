import 'reflect-metadata';
import * as wkx from 'wkx';
import { AfterLoad, AfterInsert, AfterUpdate, Check, Column, Entity, Index, JoinColumn, JoinTable, ManyToMany, ManyToOne, OneToOne, OneToMany, PrimaryColumn, PrimaryGeneratedColumn, Relation, ViewEntity, VirtualColumn } from 'typeorm';

import CityEntity from './CityEntity.js';
import CustomerEntity from './CustomerEntity.js';
import StaffEntity from './StaffEntity.js';
import StoreEntity from './StoreEntity.js';

@Entity("address")
@Index("idx_fk_city_id", ["cityId"])
export default class AddressEntity {
	@PrimaryGeneratedColumn({ name: "address_id", primaryKeyConstraintName: "pk_address" })
	addressId!: number;

	@Column({ type: "varchar", length: 50, nullable: false })
	address!: string;

	@Column({ type: "varchar", default: "NULL", length: 50, nullable: true })
	address2?: string;

	@Column({ type: "varchar", length: 20, nullable: false })
	district!: string;

	@Column({ type: "varchar", name: "postal_code", default: "NULL", length: 10, nullable: true })
	postalCode?: string;

	@Column({ type: "varchar", length: 20, nullable: false })
	phone!: string;

	@Column({ type: "datetime2", name: "last_update", default: "getdate()", nullable: false })
	lastUpdate!: Date;

	@ManyToOne(() => CityEntity, (cityId) => cityId.address, { nullable: false, eager: true, onDelete: 'CASCADE' })
	@JoinColumn([
		{ name: "city_id", referencedColumnName: "cityId" }
	])
	cityId!: Relation<CityEntity>;

	@OneToMany(() => CustomerEntity, (customer) => customer.addressId)
	customer!: Relation<CustomerEntity[]>;

	@OneToMany(() => StaffEntity, (staff) => staff.addressId)
	staff!: Relation<StaffEntity[]>;

	@OneToMany(() => StoreEntity, (store) => store.addressId)
	store!: Relation<StoreEntity[]>;

	@AfterLoad()
	@AfterInsert()
	@AfterUpdate()
	async setArrayDefaults() {
		if (this.customer == null) {
			this.customer = [];
		}
		if (this.staff == null) {
			this.staff = [];
		}
		if (this.store == null) {
			this.store = [];
		}
	}
}

