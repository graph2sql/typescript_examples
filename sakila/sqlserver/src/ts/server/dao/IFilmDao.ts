import { Film, FilmInput, LanguageRefInput, SortOrder } from '../../model/GraphQLModel.js';

export default interface IFilmDao {
	createFilm(filmInput: FilmInput): Promise<Film | null>;
	deleteFilmByFilmId(filmId: number): Promise<number>;
	deleteFilmByLanguageId(languageId: LanguageRefInput): Promise<number>;
	deleteFilmByOriginalLanguageId(originalLanguageId: LanguageRefInput): Promise<number>;
	readFilmByFilmId(filmId: number): Promise<Film | null>;
	readFilmByFilmIdPageAfter(filmId: number, limit: number): Promise<Film[]>;
	readFilmByFilmIdPageFrom(filmId: number, limit: number): Promise<Film[]>;
	readFilmByLanguageIdPageAfter(languageId: LanguageRefInput, limit: number): Promise<Film[]>;
	readFilmByLanguageIdPageFrom(languageId: LanguageRefInput, limit: number): Promise<Film[]>;
	readFilmByOriginalLanguageIdPageAfter(originalLanguageId: LanguageRefInput, limit: number): Promise<Film[]>;
	readFilmByOriginalLanguageIdPageFrom(originalLanguageId: LanguageRefInput, limit: number): Promise<Film[]>;
	readFilmByPage(start: number, limit: number, order: SortOrder[]): Promise<Film[]>;
	readFilmCount(): Promise<number>;
	updateFilm(filmInput: FilmInput): Promise<Film | null>;
}
