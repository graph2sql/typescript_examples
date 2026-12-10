import { Geometry as GeoJSONGeometryScalar } from 'graphql-geojson-scalar-types';
import { GeometryCollection as GeoJSONGeometryCollectionScalar } from 'graphql-geojson-scalar-types';
import { LineString as GeoJSONLineStringScalar } from 'graphql-geojson-scalar-types';
import { MultiLineString as GeoJSONMultiLineStringScalar } from 'graphql-geojson-scalar-types';
import { MultiPoint as GeoJSONMultiPointScalar } from 'graphql-geojson-scalar-types';
import { MultiPolygon as GeoJSONMultiPolygonScalar } from 'graphql-geojson-scalar-types';
import { Point as GeoJSONPointScalar } from 'graphql-geojson-scalar-types';
import { Polygon as GeoJSONPolygonScalar } from 'graphql-geojson-scalar-types';
import { GraphQLFloat, GraphQLInt, GraphQLScalarType, GraphQLString } from 'graphql';
import { GraphQLBigInt, GraphQLIP, GraphQLJSON, GraphQLTimestamp } from 'graphql-scalars';
import { ValidationError, XMLValidator } from 'fast-xml-parser';

// change names of GeoJSON scalars

export const Geometry = new GraphQLScalarType({
    ...GeoJSONGeometryScalar,
    name: "Geometry",
});

export const GeometryCollection = new GraphQLScalarType({
    ...GeoJSONGeometryCollectionScalar,
    name: "GeometryCollection",
});

export const LineString = new GraphQLScalarType({
    ...GeoJSONLineStringScalar,
    name: "LineString",
});

export const MultiLineString = new GraphQLScalarType({
    ...GeoJSONMultiLineStringScalar,
    name: "MultiLineString",
});

export const MultiPoint = new GraphQLScalarType({
    ...GeoJSONMultiPointScalar,
    name: "MultiPoint",
});

export const MultiPolygon = new GraphQLScalarType({
    ...GeoJSONMultiPolygonScalar,
    name: "MultiPolygon",
});

export const Point = new GraphQLScalarType({
    ...GeoJSONPointScalar,
    name: "Point",
});

export const Polygon = new GraphQLScalarType({
    ...GeoJSONPolygonScalar,
    name: "Polygon",
});

// Other custom scalars

(BigInt.prototype as any).toJSON = function () {
    return this.toString()
}

export const GraphQLBFile = new GraphQLScalarType({
    ...GraphQLString,
    name: "BFile",
});

export const GraphQLBigSerial = new GraphQLScalarType({
    ...GraphQLBigInt,
    name: "BigSerial"
});

const base64Decode = (value) => {
    if (typeof (Buffer) === 'undefined') {
        return atob(value)
    }
    return Buffer.from(value, 'base64').toString();
}

const base64Encode = (value) => {
    if (typeof (Buffer) === 'undefined') {
        return btoa(value);
    }
    return Buffer.from(value).toString('base64');
}

export const GraphQLBinary = new GraphQLScalarType({
    name: "Binary",
    parseValue: (value) => {
        if (value == null) {
            return null;
        }
        return base64Decode(value);
    },
    serialize: (value) => {
        if (value == null) {
            return null;
        }
        return base64Encode(value)
    }
});

function parseBitString(value) {
    if (value == null) {
        return value;
    }

    const strValue = value.toString();

    for (let i = 0; i < strValue.length; i++) {
        const ch = strValue.charAt(i);

        if (ch != '0' && ch != '1') {
            throw new Error("Invalid bit string")
        }
    }

    return value;
}

export const GraphQLBit = new GraphQLScalarType({
    name: "Bit",
    parseValue: (value) => parseBitString(value),
    serialize: (value) => parseBitString(value)
});

export const GraphQLBlob = new GraphQLScalarType({
    ...GraphQLBinary,
    name: "Blob",
});

function parseBrackets(brackets) {
    const stack: any[] = [];
    const open = {
        '{': '}',
        '[': ']',
        '(': ')'
    };
    const close = {
        '}': true,
        ']': true,
        ')': true
    }

    for (let i = 0; i < brackets.length; i++) {
        const char = brackets[i];

        if (open[char]) {
            stack.push(char);
        }
        else {
            if (close[char]) {
                const closeCh = open[stack.pop()];

                if (closeCh !== char) {
                    return "Expecting closing " + closeCh + " in " + brackets;
                }
            }
        }
    }

    if (stack.length != 0) {
        const closeCh = open[stack.pop()];

        return "Expecting closing " + closeCh + " in " + brackets;
    }
    return "";
}

function parseCoordinates(coordinates): string {
    if (coordinates == null) {
        return coordinates;
    }

    const bracketError = parseBrackets(coordinates);

    if (bracketError != "") {
        throw new Error(bracketError)
    }

    const stripRegex = /\(|\)|\{|\}|\[|\]|,|\-|\+|s/g;
    const stripped = coordinates.replace(stripRegex, '');

    const numberRegex = /\b\d*\.?\d+$/g;

    if (!numberRegex.test(stripped)) {
        throw new Error("Invalid coordinates: " + coordinates)
    }

    return coordinates;
}

const PostgresCoordinates = new GraphQLScalarType({
    ...GraphQLString,
    name: "PostgresCoordinates",
    parseValue: (value) => parseCoordinates(value),
    serialize: (value) => parseCoordinates(value)
});


// Postgres Box

export const GraphQLBox = new GraphQLScalarType({
    ...PostgresCoordinates,
    name: "Box",
});

// Postgres CIDR

export const GraphQLCIDR = new GraphQLScalarType({
    ...GraphQLIP,
    name: "CIDR"
});

function parseCircle(circle) {

    if (circle == null) {
        return circle;
    }

    const error = "Circle requires x, y and radius numeric values: ";

    if (typeof circle === 'object') {
        if (circle.x == null || circle.y == null || circle.radius == null) {
            throw new Error(error + JSON.stringify(circle))
        }
        return circle.x + ", " + circle.y + ", " + circle.radius
    }

    if (typeof circle === 'string') {
        const circleValues = circle.replaceAll(" ", "").split(",");

        if (circleValues.length != 3) {
            throw new Error(error + circle)
        }

        circleValues.forEach(value => {
            if (isNaN(parseFloat(value))) {
                throw new Error(error + circle)
            }
        })

        return circle;
    }
    throw new Error(error)
}

// Postgres Circle

export const GraphQLCircle = new GraphQLScalarType({
    name: "Circle",
    parseValue: (value) => parseCircle(value),
    serialize: (value) => parseCircle(value)
});

function parseValidCurrencyMoney(value): string {
    if (value == null) {
        return value;
    }

    const currencyRegExp = /^[^d]*/;
    const currency = value.match(currencyRegExp);
    const numbers = value.substring(currency.length);

    if (numbers.indexOf(".") < 0) {
        const integerRegExp = /^d+$/;

        if (!integerRegExp.test(numbers)) {
            throw new Error(value + " is not a valid currency amount");
        }
    }
    const numbersRegExp = /\d*[\.]?[\d]+$/;

    if (!numbersRegExp.test(numbers)) {
        throw new Error(value + " is not a valid currency amount");
    }
    return value;
}

export const GraphQLCurrencyMoney = new GraphQLScalarType({
    ...GraphQLString,
    name: "CurrencyMoney",
    parseValue: (value) => parseValidCurrencyMoney(value),
    serialize: (value) => parseValidCurrencyMoney(value)
});

// SQLServer Geography

export const GraphQLGeography = new GraphQLScalarType({
    ...Geometry,
    name: "Geography"
});

// SQLServer HierarchyID

export const GraphQLHierarchyID = new GraphQLScalarType({
    ...GraphQLString,
    name: "HierarchyID"
});

export const GraphQLImage = new GraphQLScalarType({
    ...GraphQLBinary,
    name: "Image",
});

function parseInterval(interval) {
    if (interval == null) {
        return null;
    }
    if (typeof (interval) === "string") {
        const regex = /^(?!.*(second|minute|hour|day|week|month|year).*\1)\d+\s+(?:second|minute|hour|day|week|month|year)s?(?: +\d+\s+(?:second|minute|hour|day|week|month|year)s?)*$/gmi

        if (!regex.test(interval)) {
            throw new Error(interval + " is not a valid interval string");
        }
        return interval;
    }

    if (typeof (interval) === "object") {
        let result = "";

        if (interval.years != null) {
            result += interval.years + ((interval.years > 1) ? " years " : " year ");
        }
        if (interval.months != null) {
            result += interval.months + ((interval.months > 1) ? " months " : " month ");
        }
        if (interval.days != null) {
            result += interval.days + ((interval.days > 1) ? " days " : " day ");
        }
        if (interval.hours != null) {
            result += interval.hours + ((interval.hours > 1) ? " hours " : " hour ");
        }
        if (interval.minutes != null) {
            result += interval.minutes + ((interval.minutes > 1) ? " minutes " : " minute ");
        }
        if (interval.seconds != null) {
            result += interval.seconds + ((interval.seconds > 1) ? " seconds " : " second ");
        }

        const trimmedResult = result.trim();

        if (trimmedResult != "") {
            return trimmedResult;
        }
    }

    throw new Error("Cannot parse interval: " + JSON.stringify(interval))
}

// Postgres Interval

export const GraphQLInterval = new GraphQLScalarType({
    name: "Interval",
    parseValue: (value) => parseInterval(value),
    serialize: (value) => parseInterval(value)
});

// Oracle IntervalDayToSecond (placeholder)

export const GraphQLIntervalDayToSecond = new GraphQLScalarType({
    name: "IntervalDayToSecond",
    parseValue: (value) => value,
    serialize: (value) => value
});

// Oracle IntervalYearToMonth (placeholder)

export const GraphQLIntervalYearToMonth = new GraphQLScalarType({
    name: "IntervalYearToMonth",
    parseValue: (value) => value,
    serialize: (value) => value
});

export const GraphQLJSONB = new GraphQLScalarType({
    ...GraphQLJSON,
    name: "JSONB"
});

// Postgres Line

export const GraphQLLine = new GraphQLScalarType({
    ...PostgresCoordinates,
    name: "Line"
})

// Postgres LSEG

function parseLSEG(lseg): string {
    if (lseg == null) {
        return lseg;
    }

    if (typeof (lseg) === "string") {
        const value = lseg.replaceAll("[", "").replaceAll("]", "");

        return parseCoordinates(value);
    }
    throw new Error("Invalid LSEG: " + JSON.stringify(lseg));
}

export const GraphQLLSEG = new GraphQLScalarType({
    name: "LSEG",
    parseValue: (value) => parseLSEG(value),
    serialize: (value) => parseLSEG(value)
})

export const GraphQLMoney = new GraphQLScalarType({
    ...GraphQLFloat,
    name: "Money"
})

// Postgres Path

export const GraphQLPath = new GraphQLScalarType({
    ...PostgresCoordinates,
    name: "Path"
})

// Postgres Point

function parsePoint(point): string {
    if (point == null) {
        return point;
    }

    if (typeof (point) === "string") {
        return parseCoordinates(point);
    }

    if (typeof (point) === "object") {
        if (point.x == null || point.y == null) {
            throw new Error("Point must have x and y " + JSON.stringify(point))
        }
        return "(" + point.x + "," + point.y + ")";
    }

    throw new Error("Invalid Point: " + JSON.stringify(point));
}

export const GraphQLPGPoint = new GraphQLScalarType({
    name: "PGPoint",
    parseValue: (value) => parsePoint(value),
    serialize: (value) => parsePoint(value)
})

// Postgres Polygon

export const GraphQLPGPolygon = new GraphQLScalarType({
    ...PostgresCoordinates,
    name: "PGPolygon"
})

// Oracle RowId

export const GraphQLRowId = new GraphQLScalarType({
    ...GraphQLBinary,
    name: "RowId"
});

// SQLServer RowVersion

export const GraphQLRowVersion = new GraphQLScalarType({
    ...GraphQLBinary,
    name: "RowVersion"
});

// Postgres Serial

export const GraphQLSerial = new GraphQLScalarType({
    ...GraphQLInt,
    name: "Serial"
});

function parseTime(time) {

    if (time == null) {
        return null;
    }

    if (time instanceof Date) {
        return time.toLocaleTimeString('eo', { hour12: false });
    }

    // this just checks HH:MM:SS but not subsequent TZ 

    const regex = /^(?:[01]\d|2[0123]):(?:[012345]\d):(?:[012345]\d).*$/;

    if (!regex.test(time)) {
        throw new Error("Invalid time " + time);
    }

    return time;
}

export const GraphQLTime = new GraphQLScalarType({
    name: "Time",
    parseValue: (value) => parseTime(value),
    serialize: (value) => parseTime(value)
});

export const GraphQLTimeTZ = new GraphQLScalarType({
    ...GraphQLTime,
    name: "TimeTZ"
});

export const GraphQLTimestampTZ = new GraphQLScalarType({
    ...GraphQLTimestamp,
    name: "TimestampTZ"
});

// Postgres TSVector

export const GraphQLTSVector = new GraphQLScalarType({
    ...GraphQLString,
    name: "TSVector",
});

function parseXML(xml): string {
    if (xml != null) {
        const result: ValidationError = XMLValidator.validate(xml) as ValidationError;

        if (result.err) {
            const err = result.err;

            throw new Error("Invalid XML line: " + err.line + " column: " + err.col + " error: " + err.msg);
        }
    }
    return xml;
}

export const GraphQLXML = new GraphQLScalarType({
    ...GraphQLString,
    name: "XML",
    parseValue: (value) => {
        if (value != null) {
            const xml = GraphQLBinary.parseValue(value);

            return parseXML(xml);
        }
        return value;
    },
    serialize: (value) => {
        if (value != null) {
            parseXML(value);
        }
        return GraphQLBinary.serialize(value)
    }
});

// MySQL Year

export const GraphQLYear = new GraphQLScalarType({
    ...GraphQLInt,
    name: "Year",
    parseValue: (value) => {
        if (value != null) {
            if (!Number.isInteger(value)) {
                throw new Error(value + " is not an integer")
            }

            if (Number(value) < 0) {
                throw new Error(value + " is not a valid Year")
            }
        }

        return value;
    },
    serialize: (value) => {
        return GraphQLInt.serialize(value)
    }
});
