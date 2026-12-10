import { FilmList, SortOrder } from '../../model/GraphQLModel.js';

export default interface IFilmListDao {
	readFilmListByPage(start: number, limit: number, order: SortOrder[]): Promise<FilmList[]>;
	readFilmListCount(): Promise<number>;
}
