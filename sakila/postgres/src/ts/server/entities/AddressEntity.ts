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
	@PrimaryGeneratedColumn({ name: "address_id", primaryKeyConstraintName: "address_pkey" })
	addressId!: number;

	@Column({ type: "character varying", length: 50, nullable: false })
	address!: string;

	@Column({ type: "character varying", length: 50, nullable: true })
	address2?: string;

	@Column({ type: "character varying", length: 20, nullable: false })
	district!: string;

	@Column({ type: "character varying", name: "postal_code", length: 10, nullable: true })
	postalCode?: string;

	@Column({ type: "character varying", length: 20, nullable: false })
	phone!: string;

	@Column({ type: "timestamp", name: "last_update", default: () => "now()", nullable: false })
	lastUpdate!: Date;

	@ManyToOne(() => CityEntity, (cityId) => cityId.address, { nullable: false, eager: true, onDelete: 'CASCADE', onUpdate: 'CASCADE' })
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

