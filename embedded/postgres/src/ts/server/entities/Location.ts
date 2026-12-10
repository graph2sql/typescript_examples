import 'reflect-metadata';
import * as wkx from 'wkx';
import { AfterLoad, AfterInsert, AfterUpdate, Check, Column, Entity, Index, JoinColumn, JoinTable, ManyToMany, ManyToOne, OneToOne, OneToMany, PrimaryColumn, PrimaryGeneratedColumn, Relation, ViewEntity, VirtualColumn } from 'typeorm';

export default class Location {
	@Column({ type: "float4", name: "address_location_latitude", nullable: false })
	latitude!: number;

	@Column({ type: "float4", name: "address_location_longitude", nullable: false })
	longitude!: number;
}

