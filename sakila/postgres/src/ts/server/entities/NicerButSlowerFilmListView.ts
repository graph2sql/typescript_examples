import 'reflect-metadata';
import * as wkx from 'wkx';
import { AfterLoad, AfterInsert, AfterUpdate, Check, Column, Entity, Index, JoinColumn, JoinTable, ManyToMany, ManyToOne, OneToOne, OneToMany, PrimaryColumn, PrimaryGeneratedColumn, Relation, ViewEntity, VirtualColumn } from 'typeorm';

@ViewEntity({ name: "nicer_but_slower_film_list", expression: `SELECT film.film_id AS fid,     film.title,     film.description,     category.name AS category,     film.rental_rate AS price,     film.length,     film.rating,     array_to_string(array_agg((((actor.first_name)::text || chr(32)) || (actor.last_name)::text)), (chr(44) || chr(32))) AS actors    FROM ((((category      LEFT JOIN film_category ON ((category.category_id = film_category.category_id)))      LEFT JOIN film ON ((film_category.film_id = film.film_id)))      JOIN film_actor ON ((film.film_id = film_actor.film_id)))      JOIN actor ON ((film_actor.actor_id = actor.actor_id)))   GROUP BY film.film_id, film.title, film.description, category.name, film.rental_rate, film.length, film.rating;` })
export default class NicerButSlowerFilmListView {
	@Column({ type: "integer", nullable: true })
	fid?: number;

	@Column({ type: "character varying", length: 255, nullable: true })
	title?: string;

	@Column({ type: "text", nullable: true })
	description?: string;

	@Column({ type: "character varying", length: 25, nullable: true })
	category?: string;

	@Column({ type: "numeric", precision: 4, scale: 2, nullable: true })
	price?: number;

	@Column({ type: "smallint", nullable: true })
	length?: number;

	@Column({ type: "enum", enumName: "mpaa_rating", enum: ["G", "PG", "PG-13", "R", "NC-17"], nullable: true })
	rating?: string;

	@Column({ type: "text", nullable: true })
	actors?: string;
}

