import 'reflect-metadata';
import * as wkx from 'wkx';
import { AfterLoad, AfterInsert, AfterUpdate, Check, Column, Entity, Index, JoinColumn, JoinTable, ManyToMany, ManyToOne, OneToOne, OneToMany, PrimaryColumn, PrimaryGeneratedColumn, Relation, ViewEntity, VirtualColumn } from 'typeorm';

import { ExampleTypedEnum } from '../../model/GraphQLModel.js'

@Entity("postgres_data_types")
export default class PostgresDataTypesEntity {
	@PrimaryGeneratedColumn({ name: "id", primaryKeyConstraintName: "postgres_data_types_pkey" })
	id!: number;

	@Column({
		type: "bigint", name: "field_bigint", nullable: false, transformer: {
			to: (value: bigint): string => value.toString(),
			from: (value: string): bigint => BigInt(value)
		}
	})
	fieldBigint!: bigint;

	@Column({
		type: "bit", name: "field_bit", length: 1, nullable: false, transformer: {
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

	@Column({ type: "bit varying", name: "field_bitvarying", length: 255, nullable: false })
	fieldBitvarying!: string;

	@Column({ type: "bool", name: "field_bool", nullable: false })
	fieldBool!: boolean;

	@Column({ type: "bool", name: "field_bool_array", array: true, nullable: false })
	fieldBoolArray!: boolean[];

	@Column({ type: "boolean", name: "field_boolean", nullable: false })
	fieldBoolean!: boolean;

	@Column({ type: "boolean", name: "field_boolean_array", array: true, nullable: false })
	fieldBooleanArray!: boolean[];

	@Column({ type: "box", name: "field_box", nullable: false })
	fieldBox!: string;

	@Column({ type: "bytea", name: "field_bytea", nullable: false })
	fieldBytea!: any;

	@Column({ type: "char", name: "field_char", length: 100, nullable: false })
	fieldChar!: string;

	@Column({ type: "character", name: "field_character", length: 100, nullable: false })
	fieldCharacter!: string;

	@Column({ type: "character varying", name: "field_charactervarying", length: 255, nullable: false })
	fieldCharactervarying!: string;

	@Column({ type: "cidr", name: "field_cidr", nullable: false })
	fieldCidr!: string;

	@Column({ type: "circle", name: "field_circle", nullable: false })
	fieldCircle!: string;

	@Column({ type: "date", name: "field_date", nullable: false })
	fieldDate!: Date;

	@Column({ type: "decimal", name: "field_decimal", precision: 5, scale: 2, nullable: false })
	fieldDecimal!: number;

	@Column({ type: "double precision", name: "field_doubleprecision", nullable: false })
	fieldDoubleprecision!: number;

	@Column({ type: "double precision", name: "field_doubleprecision_array", array: true, nullable: false })
	fieldDoubleprecisionArray!: number[];

	@Column({ type: "double precision", name: "field_float", nullable: false })
	fieldFloat!: number;

	@Column({ type: "double precision", name: "field_float_array", array: true, nullable: false })
	fieldFloatArray!: number[];

	@Column({ type: "float4", name: "field_float4", nullable: false })
	fieldFloat4!: number;

	@Column({ type: "float4", name: "field_float4_array", array: true, nullable: false })
	fieldFloat4Array!: number[];

	@Column({ type: "float8", name: "field_float8", nullable: false })
	fieldFloat8!: number;

	@Column({ type: "float8", name: "field_float8_array", array: true, nullable: false })
	fieldFloat8Array!: number[];

	@Column({ type: "inet", name: "field_inet", nullable: false })
	fieldInet!: string;

	@Column({ type: "int", name: "field_int", nullable: false })
	fieldInt!: number;

	@Column({ type: "int", name: "field_int_array", array: true, nullable: false })
	fieldIntArray!: number[];

	@Column({ type: "int2", name: "field_int2", nullable: false })
	fieldInt2!: number;

	@Column({ type: "int2", name: "field_int2_array", array: true, nullable: false })
	fieldInt2Array!: number[];

	@Column({ type: "int4", name: "field_int4", nullable: false })
	fieldInt4!: number;

	@Column({ type: "int4", name: "field_int4_array", array: true, nullable: false })
	fieldInt4Array!: number[];

	@Column({ type: "int8", name: "field_int8", nullable: false })
	fieldInt8!: number;

	@Column({ type: "integer", name: "field_integer", nullable: false })
	fieldInteger!: number;

	@Column({ type: "integer", name: "field_integer_array", array: true, nullable: false })
	fieldIntegerArray!: number[];

	@Column({ type: "interval", name: "field_interval", nullable: false })
	fieldInterval!: string;

	@Column({ type: "json", name: "field_json", nullable: false })
	fieldJson!: any;

	@Column({ type: "jsonb", name: "field_jsonb", nullable: false })
	fieldJsonb!: any;

	@Column({ type: "line", name: "field_line", nullable: false })
	fieldLine!: string;

	@Column({ type: "lseg", name: "field_lseg", nullable: false })
	fieldLseg!: string;

	@Column({ type: "macaddr", name: "field_macaddr", nullable: false })
	fieldMacaddr!: string;

	@Column({ type: "macaddr", name: "field_macaddr8", nullable: false })
	fieldMacaddr8!: string;

	@Column({ type: "money", name: "field_money", nullable: false })
	fieldMoney!: string;

	@Column({ type: "numeric", name: "field_numeric", precision: 6, scale: 3, nullable: false })
	fieldNumeric!: number;

	@Column({ type: "path", name: "field_path", nullable: false })
	fieldPath!: string;

	@Column({ type: "point", name: "field_point", nullable: false })
	fieldPoint!: any;

	@Column({ type: "polygon", name: "field_polygon", nullable: false })
	fieldPolygon!: any;

	@Column({ type: "real", name: "field_real", nullable: false })
	fieldReal!: number;

	@Column({ type: "real", name: "field_real_array", array: true, nullable: false })
	fieldRealArray!: number[];

	@Column({ type: "smallint", name: "field_smallint", nullable: false })
	fieldSmallint!: number;

	@Column({ type: "smallint", name: "field_smallint_array", array: true, nullable: false })
	fieldSmallintArray!: number[];

	@Column({ type: "text", name: "field_text", nullable: false })
	fieldText!: string;

	@Column({ type: "text", name: "field_text_array", array: true, nullable: false })
	fieldTextArray!: string[];

	@Column({ type: "time", name: "field_time", nullable: false })
	fieldTime!: string;

	@Column({ type: "time with time zone", name: "field_timewithtimezone", nullable: false })
	fieldTimewithtimezone!: string;

	@Column({ type: "time without time zone", name: "field_timewithouttimezone", nullable: false })
	fieldTimewithouttimezone!: string;

	@Column({ type: "timetz", name: "field_timetz", nullable: false })
	fieldTimetz!: string;

	@Column({ type: "timestamp", name: "field_timestamp", nullable: false })
	fieldTimestamp!: Date;

	@Column({ type: "timestamptz", name: "field_timestamptz", nullable: false })
	fieldTimestamptz!: Date;

	@Column({ type: "timestamp without time zone", name: "field_timestampwithouttimezone", nullable: false })
	fieldTimestampwithouttimezone!: Date;

	@Column({ type: "timestamp with time zone", name: "field_timestampwithtimezone", nullable: false })
	fieldTimestampwithtimezone!: Date;

	@Column({ type: "uuid", name: "field_uuid", nullable: false })
	fieldUuid!: string;

	@Column({ type: "varbit", name: "field_varbit", length: 255, nullable: false })
	fieldVarbit!: string;

	@Column({ type: "varchar", name: "field_varchar", length: 255, nullable: false })
	fieldVarchar!: string;

	@Column({ type: "xml", name: "field_xml", nullable: false })
	fieldXml!: string;

	@Column({ type: "enum", name: "field_typed_enum", default: "A", enum: ExampleTypedEnum, enumName: "example_typed_enum", nullable: false })
	fieldTypedEnum!: ExampleTypedEnum;

	@AfterLoad()
	@AfterInsert()
	@AfterUpdate()
	async setArrayDefaults() {
		if (this.fieldBoolArray == null) {
			this.fieldBoolArray = [];
		}
		if (this.fieldBooleanArray == null) {
			this.fieldBooleanArray = [];
		}
		if (this.fieldDoubleprecisionArray == null) {
			this.fieldDoubleprecisionArray = [];
		}
		if (this.fieldFloatArray == null) {
			this.fieldFloatArray = [];
		}
		if (this.fieldFloat4Array == null) {
			this.fieldFloat4Array = [];
		}
		if (this.fieldFloat8Array == null) {
			this.fieldFloat8Array = [];
		}
		if (this.fieldIntArray == null) {
			this.fieldIntArray = [];
		}
		if (this.fieldInt2Array == null) {
			this.fieldInt2Array = [];
		}
		if (this.fieldInt4Array == null) {
			this.fieldInt4Array = [];
		}
		if (this.fieldIntegerArray == null) {
			this.fieldIntegerArray = [];
		}
		if (this.fieldRealArray == null) {
			this.fieldRealArray = [];
		}
		if (this.fieldSmallintArray == null) {
			this.fieldSmallintArray = [];
		}
		if (this.fieldTextArray == null) {
			this.fieldTextArray = [];
		}
	}
}

