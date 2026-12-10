import { FilmText, FilmTextInput, SortOrder } from '../../model/GraphQLModel.js';

export default interface IFilmTextDao {
	createFilmText(filmTextInput: FilmTextInput): Promise<FilmText | null>;
	deleteFilmTextByFilmId(filmId: number): Promise<number>;
	readFilmTextByFilmId(filmId: number): Promise<FilmText | null>;
	readFilmTextByFilmIdPageAfter(filmId: number, limit: number): Promise<FilmText[]>;
	readFilmTextByFilmIdPageFrom(filmId: number, limit: number): Promise<FilmText[]>;
	readFilmTextByPage(start: number, limit: number, order: SortOrder[]): Promise<FilmText[]>;
	readFilmTextCount(): Promise<number>;
	updateFilmText(filmTextInput: FilmTextInput): Promise<FilmText | null>;
}
