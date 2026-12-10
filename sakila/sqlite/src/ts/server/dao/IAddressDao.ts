import { Address, AddressInput, CityRefInput, SortOrder } from '../../model/GraphQLModel.js';

export default interface IAddressDao {
	createAddress(addressInput: AddressInput): Promise<Address | null>;
	deleteAddressByAddressId(addressId: number): Promise<number>;
	deleteAddressByCityId(cityId: CityRefInput): Promise<number>;
	readAddressByAddressId(addressId: number): Promise<Address | null>;
	readAddressByAddressIdPageAfter(addressId: number, limit: number): Promise<Address[]>;
	readAddressByAddressIdPageFrom(addressId: number, limit: number): Promise<Address[]>;
	readAddressByCityIdPageAfter(cityId: CityRefInput, limit: number): Promise<Address[]>;
	readAddressByCityIdPageFrom(cityId: CityRefInput, limit: number): Promise<Address[]>;
	readAddressByPage(start: number, limit: number, order: SortOrder[]): Promise<Address[]>;
	readAddressCount(): Promise<number>;
	updateAddress(addressInput: AddressInput): Promise<Address | null>;
}
