import { Country, CountryInput, SortOrder } from '../../model/GraphQLModel.js';

export default interface ICountryDao {
	createCountry(countryInput: CountryInput): Promise<Country | null>;
	deleteCountryByCountryId(countryId: number): Promise<number>;
	readCountryByCountryId(countryId: number): Promise<Country | null>;
	readCountryByCountryIdPageAfter(countryId: number, limit: number): Promise<Country[]>;
	readCountryByCountryIdPageFrom(countryId: number, limit: number): Promise<Country[]>;
	readCountryByPage(start: number, limit: number, order: SortOrder[]): Promise<Country[]>;
	readCountryCount(): Promise<number>;
	updateCountry(countryInput: CountryInput): Promise<Country | null>;
}
