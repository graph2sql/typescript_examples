import { FilmText, FilmTextInput, SortOrder } from '../../model/GraphQLModel.js';

export default interface IFilmTextDao {
	createFilmText(filmTextInput: FilmTextInput): Promise<FilmText | null>;
	deleteFilmTextByFilmId(filmId: number): Promise<number>;
	deleteFilmTextByTitleDescription(title: string, description: string): Promise<number>;
	readFilmTextByFilmId(filmId: number): Promise<FilmText | null>;
	readFilmTextByFilmIdPageAfter(filmId: number, limit: number): Promise<FilmText[]>;
	readFilmTextByFilmIdPageFrom(filmId: number, limit: number): Promise<FilmText[]>;
	readFilmTextByPage(start: number, limit: number, order: SortOrder[]): Promise<FilmText[]>;
	readFilmTextByTitleDescriptionPageAfter(title: string, description: string, limit: number): Promise<FilmText[]>;
	readFilmTextByTitleDescriptionPageFrom(title: string, description: string, limit: number): Promise<FilmText[]>;
	readFilmTextCount(): Promise<number>;
	updateFilmText(filmTextInput: FilmTextInput): Promise<FilmText | null>;
}
