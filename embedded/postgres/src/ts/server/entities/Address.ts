import 'reflect-metadata';
import * as wkx from 'wkx';
import { AfterLoad, AfterInsert, AfterUpdate, Check, Column, Entity, Index, JoinColumn, JoinTable, ManyToMany, ManyToOne, OneToOne, OneToMany, PrimaryColumn, PrimaryGeneratedColumn, Relation, ViewEntity, VirtualColumn } from 'typeorm';

import Location from './Location.js';

export default class Address {
	@Column({ type: "text", name: "address_city", nullable: false })
	city!: string;

	@Column({ type: "text", name: "address_country", nullable: false })
	country!: string;

	@Column({ type: "text", name: "address_street", nullable: false })
	street!: string;

	@Column(type => Location, { prefix: false })
	location!: Location;
}

