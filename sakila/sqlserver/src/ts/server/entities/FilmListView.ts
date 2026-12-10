import 'reflect-metadata';
import * as wkx from 'wkx';
import { AfterLoad, AfterInsert, AfterUpdate, Check, Column, Entity, Index, JoinColumn, JoinTable, ManyToMany, ManyToOne, OneToOne, OneToMany, PrimaryColumn, PrimaryGeneratedColumn, Relation, ViewEntity, VirtualColumn } from 'typeorm';

@ViewEntity({ name: "film_list", expression: `SELECT film.film_id AS FID, 
       film.title AS title, 
       film.description AS description, 
       category.name AS category, 
       film.rental_rate AS price,
	   film.length AS length, 
	   film.rating AS rating, 
	   actor.first_name+' '+actor.last_name AS actors
FROM category LEFT JOIN film_category ON category.category_id = film_category.category_id LEFT JOIN film ON film_category.film_id = film.film_id
        JOIN film_actor ON film.film_id = film_actor.film_id
	JOIN actor ON film_actor.actor_id = actor.actor_id` })
export default class FilmListView {
	@Column({ type: "int", nullable: true })
	fid?: number;

	@Column({ type: "varchar", length: 255, nullable: true })
	title?: string;

	@Column({ type: "text", nullable: true })
	description?: string;

	@Column({ type: "varchar", length: 25, nullable: false })
	category!: string;

	@Column({ type: "decimal", precision: 4, scale: 2, nullable: true })
	price?: number;

	@Column({ type: "smallint", nullable: true })
	length?: number;

	@Column({ type: "varchar", length: 10, nullable: true })
	rating?: string;

	@Column({ type: "varchar", length: 91, nullable: false })
	actors!: string;
}

