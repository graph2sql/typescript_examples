import * as crypto from 'crypto';

import { AddressInput, LocationInput, Person, PersonInput, SortOrder } from '../model/GraphQLModel.js';

export function randomBoolean(): boolean {
	return Math.random() >= 0.5;
}

function randomDate(): Date {
	const now = Date.now();
	const oneDayMS = 24 * 60 * 60 * 1000;
	const randomTime = Math.floor(randomNumber(now - (oneDayMS * 365), now));

	return new Date(randomTime);
}

export function randomDecimal(precision: number, scale: number): number {
	const max = Math.pow(10, precision - scale) - 1;

	return Number(randomNumber(1, max).toFixed(scale));
}

export function randomFixed(precision: number, scale: number): number {
	const safePrecision = precision > 15 ? 15 : precision;
	const safeScale = Math.max(0, Math.min(scale, safePrecision - 1));
	const min = 10 ** -safeScale;
	const max = 10 ** (safePrecision - safeScale);

	return Number(randomNumber(min, max).toFixed(safeScale));
}

export function randomFloat(): number {
	return randomNumber(1, 10000);
}

export function randomInteger(): number {
	return Math.floor(randomNumber(1, 1000));
}

export function randomTiny(): number {
	return Math.floor(randomNumber(1, 127));
}

function randomNumber(min: number, max: number): number {
	return Math.random() * (max - min) + min;
}

export function randomFixedString(length: number): string {
	const chars: string[] = [...new Array(26)].map((x, index) => String.fromCharCode(97 + index));
	let result = "";

	[...Array(length)].forEach(x => {
		result += chars[(Math.floor(Math.random() * chars.length))];
	})
	return result;
}

export function randomString(): string {
	return randomFixedString(10);
}

function randomUUID(): string {
	return crypto.randomUUID();
}

export function copyPersonInput(person: Person): PersonInput {
	const personInput: PersonInput = {
		id: person.id,
		name: person.name,
		address: {
			city: person.address.city,
			country: person.address.country,
			street: person.address.street,
			location: {
				latitude: person.address.location.latitude,
				longitude: person.address.location.longitude
			}
		}
	};

	return personInput;
}

export function createPersonInput(): PersonInput {
	return {
		id: undefined,
		name: randomFixedString(25),
		address: {
			city: randomString(),
			country: randomString(),
			street: randomString(),
			location: {
				latitude: randomFixed(22, 2),
				longitude: randomFixed(22, 2)
			}
		}
	};
}

