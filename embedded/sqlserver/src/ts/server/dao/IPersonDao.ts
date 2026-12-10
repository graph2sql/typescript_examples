import { Person, PersonInput, SortOrder } from '../../model/GraphQLModel.js';

export default interface IPersonDao {
	createPerson(personInput: PersonInput): Promise<Person | null>;
	deletePersonById(id: number): Promise<number>;
	deletePersonByName(name: string): Promise<number>;
	readPersonById(id: number): Promise<Person | null>;
	readPersonByIdPageAfter(id: number, limit: number): Promise<Person[]>;
	readPersonByIdPageFrom(id: number, limit: number): Promise<Person[]>;
	readPersonByNamePageAfter(name: string, limit: number): Promise<Person[]>;
	readPersonByNamePageFrom(name: string, limit: number): Promise<Person[]>;
	readPersonByPage(start: number, limit: number, order: SortOrder[]): Promise<Person[]>;
	readPersonCount(): Promise<number>;
	updatePerson(personInput: PersonInput): Promise<Person | null>;
}
