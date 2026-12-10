import { City, CityInput, CountryRefInput, SortOrder } from '../../model/GraphQLModel.js';

export default interface ICityDao {
	createCity(cityInput: CityInput): Promise<City | null>;
	deleteCityByCityId(cityId: number): Promise<number>;
	deleteCityByCountryId(countryId: CountryRefInput): Promise<number>;
	readCityByCityId(cityId: number): Promise<City | null>;
	readCityByCityIdPageAfter(cityId: number, limit: number): Promise<City[]>;
	readCityByCityIdPageFrom(cityId: number, limit: number): Promise<City[]>;
	readCityByCountryIdPageAfter(countryId: CountryRefInput, limit: number): Promise<City[]>;
	readCityByCountryIdPageFrom(countryId: CountryRefInput, limit: number): Promise<City[]>;
	readCityByPage(start: number, limit: number, order: SortOrder[]): Promise<City[]>;
	readCityCount(): Promise<number>;
	updateCity(cityInput: CityInput): Promise<City | null>;
}
