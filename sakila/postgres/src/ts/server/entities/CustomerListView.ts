import 'reflect-metadata';
import * as wkx from 'wkx';
import { AfterLoad, AfterInsert, AfterUpdate, Check, Column, Entity, Index, JoinColumn, JoinTable, ManyToMany, ManyToOne, OneToOne, OneToMany, PrimaryColumn, PrimaryGeneratedColumn, Relation, ViewEntity, VirtualColumn } from 'typeorm';

@ViewEntity({ name: "customer_list", expression: `SELECT cu.customer_id AS id,     (((cu.first_name)::text || ''::text) || (cu.last_name)::text) AS name,     a.address,     a.postal_code AS zip_code,     a.phone,     city.city,     country.country,         CASE             WHEN cu.activebool THEN 'active'::text             ELSE ''::text         END AS notes,     cu.store_id AS sid    FROM (((customer cu      JOIN address a ON ((cu.address_id = a.address_id)))      JOIN city ON ((a.city_id = city.city_id)))      JOIN country ON ((city.country_id = country.country_id)));` })
export default class CustomerListView {
	@Column({ type: "integer", nullable: true })
	id?: number;

	@Column({ type: "text", nullable: true })
	name?: string;

	@Column({ type: "character varying", length: 50, nullable: true })
	address?: string;

	@Column({ type: "character varying", name: "zip_code", length: 10, nullable: true })
	zipCode?: string;

	@Column({ type: "character varying", length: 20, nullable: true })
	phone?: string;

	@Column({ type: "character varying", length: 50, nullable: true })
	city?: string;

	@Column({ type: "character varying", length: 50, nullable: true })
	country?: string;

	@Column({ type: "text", nullable: true })
	notes?: string;

	@Column({ type: "integer", nullable: true })
	sid?: number;
}

