import 'reflect-metadata';
import * as wkx from 'wkx';
import { AfterLoad, AfterInsert, AfterUpdate, Check, Column, Entity, Index, JoinColumn, JoinTable, ManyToMany, ManyToOne, OneToOne, OneToMany, PrimaryColumn, PrimaryGeneratedColumn, Relation, ViewEntity, VirtualColumn } from 'typeorm';

@ViewEntity({ name: "customer_list", expression: `select cu.customer_id AS ID,concat(cu.first_name,' ',cu.last_name) AS name,a.address AS address,a.postal_code AS zipCode,a.phone AS phone,sakila.city.city AS city,sakila.country.country AS country,if(cu.active,'active','') AS notes,cu.store_id AS SID from (((sakila.customer cu join sakila.address a on((cu.address_id = a.address_id))) join sakila.city on((a.city_id = sakila.city.city_id))) join sakila.country on((sakila.city.country_id = sakila.country.country_id)))` })
export default class CustomerListView {
	@Column({ type: "integer", default: "0", nullable: false })
	id!: number;

	@Column({ type: "varchar", length: 91, nullable: true })
	name?: string;

	@Column({ type: "varchar", length: 50, nullable: false })
	address!: string;

	@Column({ type: "varchar", name: "zip_code", length: 10, nullable: true })
	zipCode?: string;

	@Column({ type: "varchar", length: 20, nullable: false })
	phone!: string;

	@Column({ type: "varchar", length: 50, nullable: false })
	city!: string;

	@Column({ type: "varchar", length: 50, nullable: false })
	country!: string;

	@Column({ type: "varchar", length: 6, nullable: false })
	notes!: string;

	@Column({ type: "integer", nullable: false })
	sid!: number;
}

