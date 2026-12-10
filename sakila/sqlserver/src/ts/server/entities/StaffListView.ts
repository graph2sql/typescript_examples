import 'reflect-metadata';
import * as wkx from 'wkx';
import { AfterLoad, AfterInsert, AfterUpdate, Check, Column, Entity, Index, JoinColumn, JoinTable, ManyToMany, ManyToOne, OneToOne, OneToMany, PrimaryColumn, PrimaryGeneratedColumn, Relation, ViewEntity, VirtualColumn } from 'typeorm';

@ViewEntity({ name: "staff_list", expression: `SELECT s.staff_id AS ID, 
       s.first_name+' '+s.last_name AS name, 
       a.address AS address, 
       a.postal_code AS zip_code, 
       a.phone AS phone,
	   city.city AS city, 
	   country.country AS country, 
	   s.store_id AS SID
FROM staff AS s JOIN address AS a ON s.address_id = a.address_id JOIN city ON a.city_id = city.city_id
	JOIN country ON city.country_id = country.country_id` })
export default class StaffListView {
	@Column({ type: "int", nullable: false })
	id!: number;

	@Column({ type: "varchar", length: 91, nullable: false })
	name!: string;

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

	@Column({ type: "int", nullable: false })
	sid!: number;
}

