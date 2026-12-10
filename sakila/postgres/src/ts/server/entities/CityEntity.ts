import 'reflect-metadata';
import * as wkx from 'wkx';
import { AfterLoad, AfterInsert, AfterUpdate, Check, Column, Entity, Index, JoinColumn, JoinTable, ManyToMany, ManyToOne, OneToOne, OneToMany, PrimaryColumn, PrimaryGeneratedColumn, Relation, ViewEntity, VirtualColumn } from 'typeorm';

import AddressEntity from './AddressEntity.js';
import CountryEntity from './CountryEntity.js';

@Entity("city")
@Index("idx_fk_country_id", ["countryId"])
export default class CityEntity {
	@PrimaryGeneratedColumn({ name: "city_id", primaryKeyConstraintName: "city_pkey" })
	cityId!: number;

	@Column({ type: "character varying", length: 50, nullable: false })
	city!: string;

	@Column({ type: "timestamp", name: "last_update", default: () => "now()", nullable: false })
	lastUpdate!: Date;

	@OneToMany(() => AddressEntity, (address) => address.cityId)
	address!: Relation<AddressEntity[]>;

	@ManyToOne(() => CountryEntity, (countryId) => countryId.city, { nullable: false, eager: true, onDelete: 'CASCADE', onUpdate: 'CASCADE' })
	@JoinColumn([
		{ name: "country_id", referencedColumnName: "countryId" }
	])
	countryId!: Relation<CountryEntity>;

	@AfterLoad()
	@AfterInsert()
	@AfterUpdate()
	async setArrayDefaults() {
		if (this.address == null) {
			this.address = [];
		}
	}
}

