import 'reflect-metadata';
import * as wkx from 'wkx';
import { AfterLoad, AfterInsert, AfterUpdate, Check, Column, Entity, Index, JoinColumn, JoinTable, ManyToMany, ManyToOne, OneToOne, OneToMany, PrimaryColumn, PrimaryGeneratedColumn, Relation, ViewEntity, VirtualColumn } from 'typeorm';

@ViewEntity({ name: "actor_info", expression: `SELECT a.actor_id,     a.first_name,     a.last_name,     array_to_string(array_agg(DISTINCT ((((c.name)::text || chr(58)) || chr(32)) || ( SELECT array_to_string(array_agg(f.title), (chr(44) || chr(32))) AS array_to_string            FROM ((film f              JOIN film_category fc_1 ON ((f.film_id = fc_1.film_id)))              JOIN film_actor fa_1 ON ((f.film_id = fa_1.film_id)))           WHERE ((fc_1.category_id = c.category_id) AND (fa_1.actor_id = a.actor_id))))), (chr(59) || chr(32))) AS film_info    FROM (((actor a      LEFT JOIN film_actor fa ON ((a.actor_id = fa.actor_id)))      LEFT JOIN film_category fc ON ((fa.film_id = fc.film_id)))      LEFT JOIN category c ON ((fc.category_id = c.category_id)))   GROUP BY a.actor_id, a.first_name, a.last_name;` })
export default class ActorInfoView {
	@Column({ type: "integer", name: "actor_id", nullable: true })
	actorId?: number;

	@Column({ type: "character varying", name: "first_name", length: 45, nullable: true })
	firstName?: string;

	@Column({ type: "character varying", name: "last_name", length: 45, nullable: true })
	lastName?: string;

	@Column({ type: "text", name: "film_info", nullable: true })
	filmInfo?: string;
}

