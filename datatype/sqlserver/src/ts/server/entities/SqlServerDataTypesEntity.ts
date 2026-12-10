import 'reflect-metadata';
import * as wkx from 'wkx';
import { AfterLoad, AfterInsert, AfterUpdate, Check, Column, Entity, Index, JoinColumn, JoinTable, ManyToMany, ManyToOne, OneToOne, OneToMany, PrimaryColumn, PrimaryGeneratedColumn, Relation, ViewEntity, VirtualColumn } from 'typeorm';

@Entity("SqlServerDataTypes")
export default class SqlServerDataTypesEntity {
	@PrimaryGeneratedColumn({ name: "id", primaryKeyConstraintName: "pk_SqlServerDataTypes" })
	id!: number;

	@Column({
		type: "bigint", nullable: false, transformer: {
			to: (value: bigint): string => value.toString(),
			from: (value: string): bigint => BigInt(value)
		}
	})
	fieldBigint!: bigint;

	@Column({
		type: "binary", length: 100, nullable: false, transformer: {
			to: (value): Buffer | null => (value == null) ? null : Buffer.from(value),
			from: (value: Buffer) => (value == null) ? null : value.toString()
		}
	})
	fieldBinary!: any;

	@Column({
		type: "bit", nullable: false, transformer: {
			to: (value): number | null  => (value != null) ? Number(value) : null,
			from: (value) => {
				if (value != null) {
					if (Buffer.isBuffer(value)) {
						return (value == null) ? null : value[0].toString()
					}
				}
				return value;
			}
		}
	})
	fieldBit!: boolean;

	@Column({ type: "char", length: 100, nullable: false })
	fieldChar!: string;

	@Column({ type: "date", nullable: false })
	fieldDate!: Date;

	@Column({ type: "datetime", nullable: false })
	fieldDatetime!: Date;

	@Column({ type: "datetime2", nullable: false })
	fieldDatetime2!: Date;

	@Column({ type: "datetimeoffset", nullable: false })
	fieldDatetimeoffset!: Date;

	@Column({ type: "dec", precision: 5, scale: 2, nullable: false })
	fieldDec!: number;

	@Column({ type: "decimal", precision: 5, scale: 2, nullable: false })
	fieldDecimal!: number;

	@Column({
		type: "geography", nullable: false, srid: 4326, transformer: {
			to: (geojson): string => wkx.Geometry.parseGeoJSON(geojson).toWkt(),
			from: (wkb: string): any => (wkb == null) ? {} : wkx.Geometry.parse(wkb).toGeoJSON()
		}
	})
	fieldGeography!: any;

	@Column({
		type: "geometry", nullable: false, transformer: {
			to: (geojson): string => wkx.Geometry.parseGeoJSON(geojson).toWkt(),
			from: (wkb: string): any => (wkb == null) ? {} : wkx.Geometry.parse(wkb).toGeoJSON()
		}
	})
	fieldGeometry!: any;

	@Column({
		type: "hierarchyid", nullable: false, transformer: {
			to: (value) => value,
			from: (value: Buffer) => (value == null) ? null : value.toString()
		}
	})
	fieldHierarchyid!: any;

	@Column({
		type: "image", nullable: false, transformer: {
			to: (value): Buffer | null => (value == null) ? null : Buffer.from(value),
			from: (value: Buffer) => (value == null) ? null : value.toString()
		}
	})
	fieldImage!: any;

	@Column({ type: "int", nullable: false })
	fieldInt!: number;

	@Column({ type: "money", nullable: false })
	fieldMoney!: number;

	@Column({ type: "nchar", length: 100, nullable: false })
	fieldNchar!: string;

	@Column({ type: "numeric", precision: 6, scale: 3, nullable: false })
	fieldNumeric!: number;

	@Column({ type: "ntext", nullable: false })
	fieldNtext!: string;

	@Column({ type: "nvarchar", length: 255, nullable: false })
	fieldNvarchar!: string;

	@Column({
		type: "rowversion", nullable: false, insert: false, update: false, transformer: {
			to: () => { },
			from: (value: Buffer) => (value == null) ? null : value.toString()
		}
	})
	fieldRowversion!: any;

	@Column({ type: "smalldatetime", nullable: false })
	fieldSmalldatetime!: Date;

	@Column({ type: "smallint", nullable: false })
	fieldSmallint!: number;

	@Column({ type: "smallmoney", nullable: false })
	fieldSmallmoney!: number;

	@Column({ type: "sql_variant", nullable: false })
	fieldSqlVariant!: any;

	@Column({ type: "text", nullable: false })
	fieldText!: string;

	@Column({ type: "time", nullable: false })
	fieldTime!: string;

	@Column({ type: "tinyint", nullable: false })
	fieldTinyint!: number;

	@Column({ type: "uniqueidentifier", nullable: false })
	fieldUniqueidentifier!: string;

	@Column({
		type: "varbinary", length: 255, nullable: false, transformer: {
			to: (value): Buffer | null => (value == null) ? null : Buffer.from(value),
			from: (value: Buffer) => (value == null) ? null : value.toString()
		}
	})
	fieldVarbinary!: any;

	@Column({ type: "varchar", length: 255, nullable: false })
	fieldVarchar!: string;

	@Column({ type: "xml", nullable: false })
	fieldXml!: string;

	@Column({ type: "float", precision: 53, nullable: false })
	fieldFloat!: number;

	@Column({ type: "float", precision: 53, nullable: false })
	fieldReal!: number;
}

