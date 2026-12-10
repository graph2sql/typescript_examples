import { CategoryRefInput, FilmCategory, FilmCategoryInput, FilmRefInput, SortOrder } from '../../model/GraphQLModel.js';

export default interface IFilmCategoryDao {
	createFilmCategory(filmCategoryInput: FilmCategoryInput): Promise<FilmCategory | null>;
	deleteFilmCategoryByCategoryId(categoryId: CategoryRefInput): Promise<number>;
	deleteFilmCategoryByFilmId(filmId: FilmRefInput): Promise<number>;
	deleteFilmCategoryByFilmIdCategoryId(filmId: FilmRefInput, categoryId: CategoryRefInput): Promise<number>;
	readFilmCategoryByCategoryIdPageAfter(categoryId: CategoryRefInput, limit: number): Promise<FilmCategory[]>;
	readFilmCategoryByCategoryIdPageFrom(categoryId: CategoryRefInput, limit: number): Promise<FilmCategory[]>;
	readFilmCategoryByFilmIdCategoryId(filmId: FilmRefInput, categoryId: CategoryRefInput): Promise<FilmCategory | null>;
	readFilmCategoryByFilmIdCategoryIdPageAfter(filmId: FilmRefInput, categoryId: CategoryRefInput, limit: number): Promise<FilmCategory[]>;
	readFilmCategoryByFilmIdCategoryIdPageFrom(filmId: FilmRefInput, categoryId: CategoryRefInput, limit: number): Promise<FilmCategory[]>;
	readFilmCategoryByFilmIdPageAfter(filmId: FilmRefInput, limit: number): Promise<FilmCategory[]>;
	readFilmCategoryByFilmIdPageFrom(filmId: FilmRefInput, limit: number): Promise<FilmCategory[]>;
	readFilmCategoryByPage(start: number, limit: number, order: SortOrder[]): Promise<FilmCategory[]>;
	readFilmCategoryCount(): Promise<number>;
	updateFilmCategory(filmCategoryInput: FilmCategoryInput): Promise<FilmCategory | null>;
}
