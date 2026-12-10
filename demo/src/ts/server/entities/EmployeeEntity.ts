import 'reflect-metadata';
import * as wkx from 'wkx';
import { AfterLoad, AfterInsert, AfterUpdate, Check, Column, Entity, Index, JoinColumn, JoinTable, ManyToMany, ManyToOne, OneToOne, OneToMany, PrimaryColumn, PrimaryGeneratedColumn, Relation, ViewEntity, VirtualColumn } from 'typeorm';

import PurchaseOrderEntity from './PurchaseOrderEntity.js';

@Entity("Employee")
export default class EmployeeEntity {
	@PrimaryGeneratedColumn({ name: "employeeId", primaryKeyConstraintName: "pk_Employee" })
	employeeId!: number;

	@Column({ type: "varchar", length: 15, nullable: false })
	lastName!: string;

	@Column({ type: "varchar", length: 15, nullable: false })
	firstName!: string;

	@Column({ type: "date", nullable: false })
	birthDate!: Date;

	@Column({ type: "varchar", length: 25, nullable: false })
	photo!: string;

	@Column({ type: "varchar", length: 1024, nullable: false })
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

