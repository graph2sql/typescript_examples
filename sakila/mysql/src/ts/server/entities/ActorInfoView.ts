import 'reflect-metadata';
import * as wkx from 'wkx';
import { AfterLoad, AfterInsert, AfterUpdate, Check, Column, Entity, Index, JoinColumn, JoinTable, ManyToMany, ManyToOne, OneToOne, OneToMany, PrimaryColumn, PrimaryGeneratedColumn, Relation, ViewEntity, VirtualColumn } from 'typeorm';

@ViewEntity({ name: "actor_info", expression: `select a.actor_id AS actor_id,a.first_name AS first_name,a.last_name AS last_name,group_concat(distinct concat(c.name,': ',(select group_concat(f.title order by f.title ASC separator ', ') from ((sakila.film f join sakila.film_category fc on((f.film_id = fc.film_id))) join sakila.film_actor fa on((f.film_id = fa.film_id))) where ((fc.category_id = c.category_id) and (fa.actor_id = a.actor_id)))) order by c.name ASC separator '; ') AS film_info from (((sakila.actor a left join sakila.film_actor fa on((a.actor_id = fa.actor_id))) left join sakila.film_category fc on((fa.film_id = fc.film_id))) left join sakila.category c on((fc.category_id = c.category_id))) group by a.actor_id,a.first_name,a.last_name` })
export default class ActorInfoView {
	@Column({ type: "integer", name: "actor_id", default: "0", nullable: false })
	actorId!: number;

	@Column({ type: "varchar", name: "first_name", length: 45, nullable: false })
	firstName!: string;

	@Column({ type: "varchar", name: "last_name", length: 45, nullable: false })
	lastName!: string;

	@Column({ type: "text", name: "film_info", nullable: true })
	filmInfo?: string;
}

