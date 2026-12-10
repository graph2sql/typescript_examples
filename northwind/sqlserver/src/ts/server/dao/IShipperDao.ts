import { Shipper, ShipperInput, SortOrder } from '../../model/GraphQLModel.js';

export default interface IShipperDao {
	createShipper(shipperInput: ShipperInput): Promise<Shipper | null>;
	deleteShipperByShipperId(shipperId: number): Promise<number>;
	readShipperByPage(start: number, limit: number, order: SortOrder[]): Promise<Shipper[]>;
	readShipperByShipperId(shipperId: number): Promise<Shipper | null>;
	readShipperByShipperIdPageAfter(shipperId: number, limit: number): Promise<Shipper[]>;
	readShipperByShipperIdPageFrom(shipperId: number, limit: number): Promise<Shipper[]>;
	readShipperCount(): Promise<number>;
	updateShipper(shipperInput: ShipperInput): Promise<Shipper | null>;
}
