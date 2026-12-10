import 'reflect-metadata';
import * as wkx from 'wkx';
import { AfterLoad, AfterInsert, AfterUpdate, Check, Column, Entity, Index, JoinColumn, JoinTable, ManyToMany, ManyToOne, OneToOne, OneToMany, PrimaryColumn, PrimaryGeneratedColumn, Relation, ViewEntity, VirtualColumn } from 'typeorm';

@ViewEntity({ name: "sales_by_store", expression: `SELECT (((c.city)::text || chr(58)) || (cy.country)::text) AS store,     (((m.first_name)::text || chr(32)) || (m.last_name)::text) AS manager,     sum(p.amount) AS total_sales    FROM (((((((payment p      JOIN rental r ON ((p.rental_id = r.rental_id)))      JOIN inventory i ON ((r.inventory_id = i.inventory_id)))      JOIN store s ON ((i.store_id = s.store_id)))      JOIN address a ON ((s.address_id = a.address_id)))      JOIN city c ON ((a.city_id = c.city_id)))      JOIN country cy ON ((c.country_id = cy.country_id)))      JOIN staff m ON ((s.manager_staff_id = m.staff_id)))   GROUP BY cy.country, c.city, s.store_id, m.first_name, m.last_name   ORDER BY cy.country, c.city;` })
export default class SalesByStoreView {
	@Column({ type: "text", nullable: true })
	store?: string;

	@Column({ type: "text", nullable: true })
	manager?: string;

	@Column({ type: "numeric", name: "total_sales", nullable: true })
	totalSales?: number;
}

