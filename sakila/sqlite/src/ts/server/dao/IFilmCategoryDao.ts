import { CategoryRefInput, FilmCategory, FilmCategoryInput, FilmRefInput, SortOrder } from '../../model/GraphQLModel.js';

export default interface IFilmCategoryDao {
	createFilmCategory(filmCategoryInput: FilmCategoryInput): Promise<FilmCategory | null>;
	deleteFilmCategoryByCategoryId(categoryId: CategoryRefInput): Promise<number>;
	deleteFilmCategoryByCategoryIdFilmId(categoryId: CategoryRefInput, filmId: FilmRefInput): Promise<number>;
	deleteFilmCategoryByFilmId(filmId: FilmRefInput): Promise<number>;
	readFilmCategoryByCategoryIdFilmId(categoryId: CategoryRefInput, filmId: FilmRefInput): Promise<FilmCategory | null>;
	readFilmCategoryByCategoryIdFilmIdPageAfter(categoryId: CategoryRefInput, filmId: FilmRefInput, limit: number): Promise<FilmCategory[]>;
	readFilmCategoryByCategoryIdFilmIdPageFrom(categoryId: CategoryRefInput, filmId: FilmRefInput, limit: number): Promise<FilmCategory[]>;
	readFilmCategoryByCategoryIdPageAfter(categoryId: CategoryRefInput, limit: number): Promise<FilmCategory[]>;
	readFilmCategoryByCategoryIdPageFrom(categoryId: CategoryRefInput, limit: number): Promise<FilmCategory[]>;
	readFilmCategoryByFilmIdPageAfter(filmId: FilmRefInput, limit: number): Promise<FilmCategory[]>;
	readFilmCategoryByFilmIdPageFrom(filmId: FilmRefInput, limit: number): Promise<FilmCategory[]>;
	readFilmCategoryByPage(start: number, limit: number, order: SortOrder[]): Promise<FilmCategory[]>;
	readFilmCategoryCount(): Promise<number>;
	updateFilmCategory(filmCategoryInput: FilmCategoryInput): Promise<FilmCategory | null>;
}
