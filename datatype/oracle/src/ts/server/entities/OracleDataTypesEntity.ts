import 'reflect-metadata';
import * as wkx from 'wkx';
import { AfterLoad, AfterInsert, AfterUpdate, Check, Column, Entity, Index, JoinColumn, JoinTable, ManyToMany, ManyToOne, OneToOne, OneToMany, PrimaryColumn, PrimaryGeneratedColumn, Relation, ViewEntity, VirtualColumn } from 'typeorm';

@Entity("ORACLEDATATYPES")
export default class OracleDataTypesEntity {
	@PrimaryGeneratedColumn({ name: "ID", primaryKeyConstraintName: "pk_ORACLEDATATYPES" })
	id!: number;

	@Column({
		type: "char", name: "FIELDBOOLEAN", length: 1, nullable: false, transformer: {
			to: (value: boolean): string => (value) ? "1" : "0",
			from: (value: string): boolean => (value == "1") ? true : false
		}
	})
	fieldBoolean!: boolean;

	@Column({
		type: "blob", name: "FIELDBLOB", nullable: false, transformer: {
			to: (value): Buffer | null => (value == null) ? null : Buffer.from(value),
			from: (value: Buffer) => (value == null) ? null : value.toString()
		}
	})
	fieldBlob!: any;

	@Column({ type: "char", name: "FIELDCHAR", length: 100, nullable: false })
	fieldChar!: string;

	@Column({ type: "clob", name: "FIELDCLOB", nullable: false })
	fieldClob!: string;

	@Column({ type: "date", name: "FIELDDATE", nullable: false })
	fieldDate!: Date;

	@Column({ type: "dec", name: "FIELDDEC", precision: 5, scale: 2, nullable: false })
	fieldDec!: number;

	@Column({ type: "decimal", name: "FIELDDECIMAL", precision: 5, scale: 2, nullable: false })
	fieldDecimal!: number;

	@Column({ type: "double precision", name: "FIELDDOUBLEPRECISION", nullable: false })
	fieldDoublePrecision!: number;

	@Column({ type: "float", name: "FIELDFLOAT", precision: 126, nullable: false })
	fieldFloat!: number;

	@Column({ type: "int", name: "FIELDINT", nullable: false })
	fieldInt!: number;

	@Column({ type: "integer", name: "FIELDINTEGER", nullable: false })
	fieldInteger!: number;

	@Column({
		type: "long raw", name: "FIELDLONGRAW", nullable: false, transformer: {
			to: (value): Buffer | null => (value == null) ? null : Buffer.from(value),
			from: (value: Buffer) => (value == null) ? null : value.toString()
		}
	})
	fieldLongRaw!: any;

	@Column({ type: "nchar", name: "FIELDNCHAR", length: 100, nullable: false })
	fieldNChar!: string;

	@Column({ type: "nclob", name: "FIELDNCLOB", nullable: false })
	fieldNClob!: string;

	@Column({ type: "number", name: "FIELDNUMBER", precision: 6, scale: 3, nullable: false })
	fieldNumber!: number;

	@Column({ type: "numeric", name: "FIELDNUMERIC", precision: 6, scale: 3, nullable: false })
	fieldNumeric!: number;

	@Column({ type: "nvarchar2", name: "FIELDNVARCHAR2", length: 255, nullable: false })
	fieldNVarChar2!: string;

	@Column({
		type: "raw", name: "FIELDRAW", length: 255, nullable: false, transformer: {
			to: (value): Buffer | null => (value == null) ? null : Buffer.from(value),
			from: (value: Buffer) => (value == null) ? null : value.toString()
		}
	})
	fieldRaw!: any;

	@Column({ type: "real", name: "FIELDREAL", nullable: false })
	fieldReal!: number;

	@Column({ type: "smallint", name: "FIELDSMALLINT", nullable: false })
	fieldSmallInt!: number;

	@Column({ type: "timestamp", name: "FIELDTIMESTAMP", nullable: false })
	fieldTimestamp!: Date;

	@Column({ type: "timestamp with local time zone", name: "FIELDTIMESTAMPWITHLOCALTIMEZONE", nullable: false })
	fieldTimestampWithLocalTimeZone!: Date;

	@Column({ type: "timestamp with time zone", name: "FIELDTIMESTAMPWITHTIMEZONE", nullable: false })
	fieldTimestampWithTimeZone!: Date;

	@Column({ type: "varchar2", name: "FIELDVARCHAR2", length: 255, nullable: false })
	fieldVarChar2!: string;
}

