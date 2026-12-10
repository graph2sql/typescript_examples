import 'reflect-metadata';
import * as wkx from 'wkx';
import { AfterLoad, AfterInsert, AfterUpdate, Check, Column, Entity, Index, JoinColumn, JoinTable, ManyToMany, ManyToOne, OneToOne, OneToMany, PrimaryColumn, PrimaryGeneratedColumn, Relation, ViewEntity, VirtualColumn } from 'typeorm';

@ViewEntity({ name: "sales_by_film_category", expression: `SELECT c.name AS category,     sum(p.amount) AS total_sales    FROM (((((payment p      JOIN rental r ON ((p.rental_id = r.rental_id)))      JOIN inventory i ON ((r.inventory_id = i.inventory_id)))      JOIN film f ON ((i.film_id = f.film_id)))      JOIN film_category fc ON ((f.film_id = fc.film_id)))      JOIN category c ON ((fc.category_id = c.category_id)))   GROUP BY c.name   ORDER BY (sum(p.amount)) DESC;` })
export default class SalesByFilmCategoryView {
	@Column({ type: "character varying", length: 25, nullable: true })
	category?: string;

	@Column({ type: "numeric", name: "total_sales", nullable: true })
	totalSales?: number;
}

