import 'reflect-metadata';
import * as wkx from 'wkx';
import { AfterLoad, AfterInsert, AfterUpdate, Check, Column, Entity, Index, JoinColumn, JoinTable, ManyToMany, ManyToOne, OneToOne, OneToMany, PrimaryColumn, PrimaryGeneratedColumn, Relation, ViewEntity, VirtualColumn } from 'typeorm';

import ProductEntity from './ProductEntity.js';
import PurchaseOrderEntity from './PurchaseOrderEntity.js';

@Entity("OrderDetail")
@Index("idxOrderDetailProduct", ["product"])
@Index("idxOrderDetailPurchaseOrder", ["purchaseOrder"])
export default class OrderDetailEntity {
	@PrimaryGeneratedColumn({ name: "orderDetailId", primaryKeyConstraintName: "pk_OrderDetail" })
	orderDetailId!: number;

	@Column({ type: "integer", nullable: false })
	quantity!: number;

	@ManyToOne(() => ProductEntity, (product) => product.orderDetail, { nullable: false, eager: true, onDelete: 'CASCADE', onUpdate: 'CASCADE' })
	@JoinColumn([
		{ name: "product", referencedColumnName: "productId" }
	])
	product!: Relation<ProductEntity>;

	@ManyToOne(() => PurchaseOrderEntity, (purchaseOrder) => purchaseOrder.orderDetail, { nullable: false, eager: true, onDelete: 'CASCADE', onUpdate: 'CASCADE' })
	@JoinColumn([
		{ name: "purchaseOrder", referencedColumnName: "orderId" }
	])
	purchaseOrder!: Relation<PurchaseOrderEntity>;
}

