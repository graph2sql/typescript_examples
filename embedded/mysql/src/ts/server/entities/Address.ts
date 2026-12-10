import 'reflect-metadata';
import * as wkx from 'wkx';
import { AfterLoad, AfterInsert, AfterUpdate, Check, Column, Entity, Index, JoinColumn, JoinTable, ManyToMany, ManyToOne, OneToOne, OneToMany, PrimaryColumn, PrimaryGeneratedColumn, Relation, ViewEntity, VirtualColumn } from 'typeorm';

import Location from './Location.js';

export default class Address {
	@Column({ type: "text", name: "addressCity", nullable: false })
	city!: string;

	@Column({ type: "text", name: "addressCountry", nullable: false })
	country!: string;

	@Column({ type: "text", name: "addressStreet", nullable: false })
	street!: string;

	@Column(type => Location, { prefix: false })
	location!: Location;
}

