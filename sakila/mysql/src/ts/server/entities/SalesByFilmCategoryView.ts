import 'reflect-metadata';
import * as wkx from 'wkx';
import { AfterLoad, AfterInsert, AfterUpdate, Check, Column, Entity, Index, JoinColumn, JoinTable, ManyToMany, ManyToOne, OneToOne, OneToMany, PrimaryColumn, PrimaryGeneratedColumn, Relation, ViewEntity, VirtualColumn } from 'typeorm';

@ViewEntity({ name: "sales_by_film_category", expression: `select c.name AS category,sum(p.amount) AS total_sales from (((((sakila.payment p join sakila.rental r on((p.rental_id = r.rental_id))) join sakila.inventory i on((r.inventory_id = i.inventory_id))) join sakila.film f on((i.film_id = f.film_id))) join sakila.film_category fc on((f.film_id = fc.film_id))) join sakila.category c on((fc.category_id = c.category_id))) group by c.name order by total_sales desc` })
export default class SalesByFilmCategoryView {
	@Column({ type: "varchar", length: 25, nullable: false })
	category!: string;

	@Column({ type: "decimal", name: "total_sales", precision: 27, scale: 2, nullable: true })
	totalSales?: number;
}

