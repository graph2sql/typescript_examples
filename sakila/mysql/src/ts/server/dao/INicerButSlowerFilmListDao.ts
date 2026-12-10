import { NicerButSlowerFilmList, SortOrder } from '../../model/GraphQLModel.js';

export default interface INicerButSlowerFilmListDao {
	readNicerButSlowerFilmListByPage(start: number, limit: number, order: SortOrder[]): Promise<NicerButSlowerFilmList[]>;
	readNicerButSlowerFilmListCount(): Promise<number>;
}
