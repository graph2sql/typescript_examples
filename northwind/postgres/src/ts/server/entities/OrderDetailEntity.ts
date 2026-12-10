import 'reflect-metadata';
import * as wkx from 'wkx';
import { AfterLoad, AfterInsert, AfterUpdate, Check, Column, Entity, Index, JoinColumn, JoinTable, ManyToMany, ManyToOne, OneToOne, OneToMany, PrimaryColumn, PrimaryGeneratedColumn, Relation, ViewEntity, VirtualColumn } from 'typeorm';

import ProductEntity from './ProductEntity.js';
import PurchaseOrderEntity from './PurchaseOrderEntity.js';

@Entity("order_detail")
@Index("idx_order_detail_product", ["product"])
@Index("idx_order_detail_purchase_order", ["purchaseOrder"])
export default class OrderDetailEntity {
	@PrimaryGeneratedColumn({ name: "order_detail_id", primaryKeyConstraintName: "order_detail_pkey" })
	orderDetailId!: number;

	@Column({ type: "integer", nullable: false })
	quantity!: number;

	@ManyToOne(() => ProductEntity, (product) => product.orderDetail, { nullable: false, onDelete: 'CASCADE', onUpdate: 'CASCADE' })
	@JoinColumn([
		{ name: "product", referencedColumnName: "productId" }
	])
	product!: Relation<ProductEntity>;

	@ManyToOne(() => PurchaseOrderEntity, (purchaseOrder) => purchaseOrder.orderDetail, { nullable: false, onDelete: 'CASCADE', onUpdate: 'CASCADE' })
	@JoinColumn([
		{ name: "purchase_order", referencedColumnName: "orderId" }
	])
	purchaseOrder!: Relation<PurchaseOrderEntity>;
}

