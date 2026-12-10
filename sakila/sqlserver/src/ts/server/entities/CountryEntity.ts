import 'reflect-metadata';
import * as wkx from 'wkx';
import { AfterLoad, AfterInsert, AfterUpdate, Check, Column, Entity, Index, JoinColumn, JoinTable, ManyToMany, ManyToOne, OneToOne, OneToMany, PrimaryColumn, PrimaryGeneratedColumn, Relation, ViewEntity, VirtualColumn } from 'typeorm';

import CityEntity from './CityEntity.js';

@Entity("country")
export default class CountryEntity {
	@PrimaryGeneratedColumn({ name: "country_id", primaryKeyConstraintName: "pk_country" })
	countryId!: number;

	@Column({ type: "varchar", length: 50, nullable: false })
	country!: string;

	@Column({ type: "datetime2", name: "last_update", default: "getdate()", nullable: true })
	lastUpdate?: Date;

	@OneToMany(() => CityEntity, (city) => city.countryId)
	city!: Relation<CityEntity[]>;

	@AfterLoad()
	@AfterInsert()
	@AfterUpdate()
	async setArrayDefaults() {
		if (this.city == null) {
			this.city = [];
		}
	}
}

