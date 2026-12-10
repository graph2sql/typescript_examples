import 'reflect-metadata';
import * as wkx from 'wkx';
import { AfterLoad, AfterInsert, AfterUpdate, Check, Column, Entity, Index, JoinColumn, JoinTable, ManyToMany, ManyToOne, OneToOne, OneToMany, PrimaryColumn, PrimaryGeneratedColumn, Relation, ViewEntity, VirtualColumn } from 'typeorm';

@Entity("MariaDbDataTypes")
export default class MariaDbDataTypesEntity {
	@PrimaryGeneratedColumn({ name: "id", primaryKeyConstraintName: "PRIMARY" })
	id!: number;

	@Column({
		type: "bigint", nullable: false, transformer: {
			to: (value: bigint): string => value.toString(),
			from: (value: string): bigint => BigInt(value)
		}
	})
	fieldBigint!: bigint;

	@Column({ type: "binary", length: 100, nullable: false })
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
	fieldBit!: string;

	@Column({ type: "blob", nullable: false })
	fieldBlob!: any;

	@Column({ type: "bool", nullable: false })
	fieldBool!: boolean;

	@Column({ type: "boolean", nullable: false })
	fieldBoolean!: boolean;

	@Column({ type: "char", length: 100, nullable: false })
	fieldChar!: string;

	@Column({ type: "date", nullable: false })
	fieldDate!: Date;

	@Column({ type: "datetime", nullable: false })
	fieldDatetime!: Date;

	@Column({ type: "dec", precision: 5, scale: 2, nullable: false })
	fieldDec!: number;

	@Column({ type: "decimal", precision: 5, scale: 2, nullable: false })
	fieldDecimal!: number;

	@Column({ type: "double", precision: 6, scale: 3, nullable: false })
	fieldDouble!: number;

	@Column({ type: "double precision", precision: 6, scale: 3, nullable: false })
	fieldDoubleprecision!: number;

	@Column({ type: "enum", enum: ["One", "Two", "Three"], nullable: false })
	fieldEnum!: string;

	@Column({ type: "fixed", precision: 5, scale: 2, nullable: false })
	fieldFixed!: number;

	@Column({ type: "float", precision: 6, scale: 3, nullable: false })
	fieldFloat!: number;

	@Column({
		type: "geometrycollection", nullable: false, transformer: {
			to: (geojson): string => wkx.Geometry.parseGeoJSON(geojson).toWkt(),
			from: (wkb: string): any => (wkb == null) ? {} : wkx.Geometry.parse(wkb).toGeoJSON()
		}
	})
	fieldGeomcollection!: any;

	@Column({
		type: "geometry", nullable: false, transformer: {
			to: (geojson): string => wkx.Geometry.parseGeoJSON(geojson).toWkt(),
			from: (wkb: string): any => (wkb == null) ? {} : wkx.Geometry.parse(wkb).toGeoJSON()
		}
	})
	fieldGeometry!: any;

	@Column({
		type: "geometrycollection", nullable: false, transformer: {
			to: (geojson): string => wkx.Geometry.parseGeoJSON(geojson).toWkt(),
			from: (wkb: string): any => (wkb == null) ? {} : wkx.Geometry.parse(wkb).toGeoJSON()
		}
	})
	fieldGeometrycollection!: any;

	@Column({ type: "inet4", nullable: false })
	fieldInet4!: string;

	@Column({ type: "inet6", nullable: false })
	fieldInet6!: string;

	@Column({ type: "int", nullable: false })
	fieldInt!: number;

	@Column({ type: "integer", nullable: false })
	fieldInteger!: number;

	@Column({ type: "json", nullable: false })
	fieldJson!: string;

	@Column({
		type: "linestring", nullable: false, transformer: {
			to: (geojson): string => wkx.Geometry.parseGeoJSON(geojson).toWkt(),
			from: (wkb: string): any => (wkb == null) ? {} : wkx.Geometry.parse(wkb).toGeoJSON()
		}
	})
	fieldLinestring!: any;

	@Column({ type: "longblob", nullable: false })
	fieldLongblob!: any;

	@Column({ type: "longtext", nullable: false })
	fieldLongtext!: string;

	@Column({ type: "mediumblob", nullable: false })
	fieldMediumblob!: any;

	@Column({ type: "mediumint", nullable: false })
	fieldMediumint!: number;

	@Column({ type: "mediumtext", nullable: false })
	fieldMediumtext!: string;

	@Column({
		type: "multilinestring", nullable: false, transformer: {
			to: (geojson): string => wkx.Geometry.parseGeoJSON(geojson).toWkt(),
			from: (wkb: string): any => (wkb == null) ? {} : wkx.Geometry.parse(wkb).toGeoJSON()
		}
	})
	fieldMultilinestring!: any;

	@Column({
		type: "multipoint", nullable: false, transformer: {
			to: (geojson): string => wkx.Geometry.parseGeoJSON(geojson).toWkt(),
			from: (wkb: string): any => (wkb == null) ? {} : wkx.Geometry.parse(wkb).toGeoJSON()
		}
	})
	fieldMultipoint!: any;

	@Column({
		type: "multipolygon", nullable: false, transformer: {
			to: (geojson): string => wkx.Geometry.parseGeoJSON(geojson).toWkt(),
			from: (wkb: string): any => (wkb == null) ? {} : wkx.Geometry.parse(wkb).toGeoJSON()
		}
	})
	fieldMultipolygon!: any;

	@Column({ type: "nchar", length: 100, nullable: false })
	fieldNationalchar!: string;

	@Column({ type: "nvarchar", length: 255, nullable: false })
	fieldNationalvarchar!: string;

	@Column({ type: "nchar", length: 100, nullable: false })
	fieldNchar!: string;

	@Column({ type: "numeric", precision: 5, scale: 2, nullable: false })
	fieldNumeric!: number;

	@Column({ type: "nvarchar", length: 255, nullable: false })
	fieldNvarchar!: string;

	@Column({
		type: "point", nullable: false, transformer: {
			to: (geojson): string => wkx.Geometry.parseGeoJSON(geojson).toWkt(),
			from: (wkb: string): any => (wkb == null) ? {} : wkx.Geometry.parse(wkb).toGeoJSON()
		}
	})
	fieldPoint!: any;

	@Column({
		type: "polygon", nullable: false, transformer: {
			to: (geojson): string => wkx.Geometry.parseGeoJSON(geojson).toWkt(),
			from: (wkb: string): any => (wkb == null) ? {} : wkx.Geometry.parse(wkb).toGeoJSON()
		}
	})
	fieldPolygon!: any;

	@Column({ type: "real", precision: 6, scale: 3, nullable: false })
	fieldReal!: number;

	@Column({ type: "set", enum: ["One", "Two", "Three"], nullable: false })
	fieldSet!: string[];

	@Column({ type: "smallint", nullable: false })
	fieldSmallint!: number;

	@Column({ type: "text", nullable: false })
	fieldText!: string;

	@Column({ type: "time", nullable: false })
	fieldTime!: string;

	@Column({ type: "timestamp", nullable: false })
	fieldTimestamp!: Date;

	@Column({ type: "tinyblob", nullable: false })
	fieldTinyblob!: any;

	@Column({ type: "tinyint", nullable: false })
	fieldTinyint!: number;

	@Column({ type: "tinytext", nullable: false })
	fieldTinytext!: string;

	@Column({ type: "varbinary", length: 255, nullable: false })
	fieldVarbinary!: any;

	@Column({ type: "varchar", length: 255, nullable: false })
	fieldVarchar!: string;

	@Column({ type: "year", nullable: false })
	fieldYear!: number;

	@Column({ type: "uuid", length: 255, nullable: false })
	fieldUuid!: string;

	@AfterLoad()
	@AfterInsert()
	@AfterUpdate()
	async setArrayDefaults() {
		if (this.fieldSet == null) {
			this.fieldSet = [];
		}
	}
}

