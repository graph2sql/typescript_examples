import 'reflect-metadata';
import * as wkx from 'wkx';
import { AfterLoad, AfterInsert, AfterUpdate, Check, Column, Entity, Index, JoinColumn, JoinTable, ManyToMany, ManyToOne, OneToOne, OneToMany, PrimaryColumn, PrimaryGeneratedColumn, Relation, ViewEntity, VirtualColumn } from 'typeorm';

import FilmEntity from './FilmEntity.js';
import RentalEntity from './RentalEntity.js';
import StoreEntity from './StoreEntity.js';

@Entity("inventory")
@Index("idx_inventory_film_id", ["filmId"])
@Index("idx_inventory_store_id", ["storeId"])
@Index("idx_store_id_film_id", ["storeId", "filmId"])
export default class InventoryEntity {
	@PrimaryGeneratedColumn({ name: "inventory_id", primaryKeyConstraintName: "inventory_pkey" })
	inventoryId!: number;

	@Column({ type: "timestamp", name: "last_update", default: () => "now()", nullable: false })
	lastUpdate!: Date;

	@ManyToOne(() => StoreEntity, (storeId) => storeId.inventory, { nullable: false, eager: true, onDelete: 'CASCADE', onUpdate: 'CASCADE' })
	@JoinColumn([
		{ name: "store_id", referencedColumnName: "storeId" }
	])
	storeId!: Relation<StoreEntity>;

	@ManyToOne(() => FilmEntity, (filmId) => filmId.inventory, { nullable: false, eager: true, onDelete: 'CASCADE', onUpdate: 'CASCADE' })
	@JoinColumn([
		{ name: "film_id", referencedColumnName: "filmId" }
	])
	filmId!: Relation<FilmEntity>;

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

