import 'reflect-metadata';
import * as wkx from 'wkx';
import { AfterLoad, AfterInsert, AfterUpdate, Check, Column, Entity, Index, JoinColumn, JoinTable, ManyToMany, ManyToOne, OneToOne, OneToMany, PrimaryColumn, PrimaryGeneratedColumn, Relation, ViewEntity, VirtualColumn } from 'typeorm';

import FilmEntity from './FilmEntity.js';
import RentalEntity from './RentalEntity.js';
import StoreEntity from './StoreEntity.js';

@Entity("inventory")
@Index("idx_fk_film_id", ["filmId"])
@Index("idx_fk_film_id_store_id", ["storeId", "filmId"])
@Index("idx_inventory_store_id", ["storeId"])
export default class InventoryEntity {
	@PrimaryGeneratedColumn({ name: "inventory_id", primaryKeyConstraintName: "pk_inventory" })
	inventoryId!: number;

	@Column({ type: "datetime", name: "last_update", nullable: false })
	lastUpdate!: Date;

	@ManyToOne(() => FilmEntity, (filmId) => filmId.inventory, { nullable: false, eager: true, onDelete: 'CASCADE', onUpdate: 'CASCADE' })
	@JoinColumn([
		{ name: "film_id", referencedColumnName: "filmId" }
	])
	filmId!: Relation<FilmEntity>;

	@ManyToOne(() => StoreEntity, (storeId) => storeId.inventory, { nullable: false, eager: true, onDelete: 'CASCADE', onUpdate: 'CASCADE' })
	@JoinColumn([
		{ name: "store_id", referencedColumnName: "storeId" }
	])
	storeId!: Relation<StoreEntity>;

	@OneToMany(() => RentalEntity, (rental) => rental.inventoryId)
	rental!: Relation<RentalEntity[]>;

	@AfterLoad()
	@AfterInsert()
	@AfterUpdate()
	async setArrayDefaults() {
		if (this.rental == null) {
			this.rental = [];
		}
	}
}

