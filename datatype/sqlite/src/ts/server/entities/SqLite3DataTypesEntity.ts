import 'reflect-metadata';
import * as wkx from 'wkx';
import { AfterLoad, AfterInsert, AfterUpdate, Check, Column, Entity, Index, JoinColumn, JoinTable, ManyToMany, ManyToOne, OneToOne, OneToMany, PrimaryColumn, PrimaryGeneratedColumn, Relation, ViewEntity, VirtualColumn } from 'typeorm';

@Entity("SqLite3DataTypes")
export default class SqLite3DataTypesEntity {
	@PrimaryGeneratedColumn({ name: "id", primaryKeyConstraintName: "pk_SqLite3DataTypes" })
	id!: number;

	@Column({
		type: "bigint", nullable: false, transformer: {
			to: (value: bigint): string => value.toString(),
			from: (value: string): bigint => BigInt(value)
		}
	})
	fieldBigint!: bigint;

	@Column({ type: "blob", nullable: false })
	fieldBlob!: any;

	@Column({ type: "boolean", nullable: false })
	fieldBoolean!: boolean;

	@Column({ type: "character", length: 100, nullable: false })
	fieldCharacter!: string;

	@Column({ type: "clob", nullable: false })
	fieldClob!: string;

	@Column({ type: "date", nullable: false })
	fieldDate!: Date;

	@Column({ type: "datetime", nullable: false })
	fieldDatetime!: Date;

	@Column({ type: "decimal", precision: 5, scale: 2, nullable: false })
	fieldDecimal!: number;

	@Column({ type: "double", precision: 6, scale: 3, nullable: false })
	fieldDouble!: number;

	@Column({ type: "double precision", precision: 6, scale: 3, nullable: false })
	fieldDoubleprecision!: number;

	@Column({ type: "float", precision: 6, scale: 3, nullable: false })
	fieldFloat!: number;

	@Column({ type: "int", nullable: false })
	fieldInt!: number;

	@Column({ type: "int2", nullable: false })
	fieldInt2!: number;

	@Column({
		type: "int8", nullable: false, transformer: {
			to: (value: bigint): string => value.toString(),
			from: (value: string): bigint => BigInt(value)
		}
	})
	fieldInt8!: bigint;

	@Column({ type: "integer", nullable: false })
	fieldInteger!: number;

	@Column({ type: "mediumint", nullable: false })
	fieldMediumint!: number;

	@Column({ type: "native character", length: 100, nullable: false })
	fieldNativecharacter!: string;

	@Column({ type: "nchar", length: 100, nullable: false })
	fieldNchar!: string;

	@Column({ type: "numeric", precision: 6, scale: 3, nullable: false })
	fieldNumeric!: number;

	@Column({ type: "nvarchar", length: 255, nullable: false })
	fieldNvarchar!: string;

	@Column({ type: "real", precision: 6, scale: 3, nullable: false })
	fieldReal!: number;

	@Column({ type: "smallint", nullable: false })
	fieldSmallint!: number;

	@Column({ type: "text", nullable: false })
	fieldText!: string;

	@Column({ type: "tinyint", nullable: false })
	fieldTinyint!: number;

	@Column({
		type: "unsigned big int", nullable: false, transformer: {
			to: (value: bigint): string => value.toString(),
			from: (value: string): bigint => BigInt(value)
		}
	})
	fieldUnsignedbigint!: bigint;

	@Column({ type: "varchar", length: 255, nullable: false })
	fieldVarchar!: string;

	@Column({ type: "varying character", length: 255, nullable: false })
	fieldVaryingcharacter!: string;
}

