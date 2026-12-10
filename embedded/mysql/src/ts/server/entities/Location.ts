import 'reflect-metadata';
import * as wkx from 'wkx';
import { AfterLoad, AfterInsert, AfterUpdate, Check, Column, Entity, Index, JoinColumn, JoinTable, ManyToMany, ManyToOne, OneToOne, OneToMany, PrimaryColumn, PrimaryGeneratedColumn, Relation, ViewEntity, VirtualColumn } from 'typeorm';

export default class Location {
	@Column({ type: "double", name: "addressLocationLatitude", precision: 22, nullable: false })
	latitude!: number;

	@Column({ type: "double", name: "addressLocationLongitude", precision: 22, nullable: false })
	longitude!: number;
}

