import { ActorInfo, SortOrder } from '../../model/GraphQLModel.js';

export default interface IActorInfoDao {
	readActorInfoByPage(start: number, limit: number, order: SortOrder[]): Promise<ActorInfo[]>;
	readActorInfoCount(): Promise<number>;
}
