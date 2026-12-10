import 'reflect-metadata';
import * as wkx from 'wkx';
import { AfterLoad, AfterInsert, AfterUpdate, Check, Column, Entity, Index, JoinColumn, JoinTable, ManyToMany, ManyToOne, OneToOne, OneToMany, PrimaryColumn, PrimaryGeneratedColumn, Relation, ViewEntity, VirtualColumn } from 'typeorm';

import PurchaseOrderEntity from './PurchaseOrderEntity.js';

@Entity("employee")
export default class EmployeeEntity {
	@PrimaryGeneratedColumn({ name: "employee_id", primaryKeyConstraintName: "employee_pkey" })
	employeeId!: number;

	@Column({ type: "character varying", name: "last_name", length: 15, nullable: false })
	lastName!: string;

	@Column({ type: "character varying", name: "first_name", length: 15, nullable: false })
	firstName!: string;

	@Column({ type: "date", name: "birth_date", nullable: false })
	birthDate!: Date;

	@Column({ type: "character varying", length: 25, nullable: false })
	photo!: string;

	@Column({ type: "character varying", length: 1024, nullable: false })
	notes!: string;

	@OneToMany(() => PurchaseOrderEntity, (purchaseorder) => purchaseorder.employee)
	purchaseOrder!: Relation<PurchaseOrderEntity[]>;

	@AfterLoad()
	@AfterInsert()
	@AfterUpdate()
	async setArrayDefaults() {
		if (this.purchaseOrder == null) {
			this.purchaseOrder = [];
		}
	}
}

