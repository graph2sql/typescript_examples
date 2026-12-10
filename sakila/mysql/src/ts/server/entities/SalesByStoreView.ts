import 'reflect-metadata';
import * as wkx from 'wkx';
import { AfterLoad, AfterInsert, AfterUpdate, Check, Column, Entity, Index, JoinColumn, JoinTable, ManyToMany, ManyToOne, OneToOne, OneToMany, PrimaryColumn, PrimaryGeneratedColumn, Relation, ViewEntity, VirtualColumn } from 'typeorm';

@ViewEntity({ name: "sales_by_store", expression: `select concat(c.city,',',cy.country) AS store,concat(m.first_name,' ',m.last_name) AS manager,sum(p.amount) AS total_sales from (((((((sakila.payment p join sakila.rental r on((p.rental_id = r.rental_id))) join sakila.inventory i on((r.inventory_id = i.inventory_id))) join sakila.store s on((i.store_id = s.store_id))) join sakila.address a on((s.address_id = a.address_id))) join sakila.city c on((a.city_id = c.city_id))) join sakila.country cy on((c.country_id = cy.country_id))) join sakila.staff m on((s.manager_staff_id = m.staff_id))) group by s.store_id order by cy.country,c.city` })
export default class SalesByStoreView {
	@Column({ type: "varchar", length: 101, nullable: true })
	store?: string;

	@Column({ type: "varchar", length: 91, nullable: true })
	manager?: string;

	@Column({ type: "decimal", name: "total_sales", precision: 27, scale: 2, nullable: true })
	totalSales?: number;
}

