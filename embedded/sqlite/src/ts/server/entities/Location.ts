import 'reflect-metadata';
import * as wkx from 'wkx';
import { AfterLoad, AfterInsert, AfterUpdate, Check, Column, Entity, Index, JoinColumn, JoinTable, ManyToMany, ManyToOne, OneToOne, OneToMany, PrimaryColumn, PrimaryGeneratedColumn, Relation, ViewEntity, VirtualColumn } from 'typeorm';

export default class Location {
	@Column({ type: "float", name: "addressLocationLatitude", nullable: false })
	latitude!: number;

	@Column({ type: "float", name: "addressLocationLongitude", nullable: false })
	longitude!: number;
}

