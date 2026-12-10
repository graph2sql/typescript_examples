import { ActorRefInput, FilmActor, FilmActorInput, FilmRefInput, SortOrder } from '../../model/GraphQLModel.js';

export default interface IFilmActorDao {
	createFilmActor(filmActorInput: FilmActorInput): Promise<FilmActor | null>;
	deleteFilmActorByActorId(actorId: ActorRefInput): Promise<number>;
	deleteFilmActorByActorIdFilmId(actorId: ActorRefInput, filmId: FilmRefInput): Promise<number>;
	deleteFilmActorByFilmId(filmId: FilmRefInput): Promise<number>;
	readFilmActorByActorIdFilmId(actorId: ActorRefInput, filmId: FilmRefInput): Promise<FilmActor | null>;
	readFilmActorByActorIdFilmIdPageAfter(actorId: ActorRefInput, filmId: FilmRefInput, limit: number): Promise<FilmActor[]>;
	readFilmActorByActorIdFilmIdPageFrom(actorId: ActorRefInput, filmId: FilmRefInput, limit: number): Promise<FilmActor[]>;
	readFilmActorByActorIdPageAfter(actorId: ActorRefInput, limit: number): Promise<FilmActor[]>;
	readFilmActorByActorIdPageFrom(actorId: ActorRefInput, limit: number): Promise<FilmActor[]>;
	readFilmActorByFilmIdPageAfter(filmId: FilmRefInput, limit: number): Promise<FilmActor[]>;
	readFilmActorByFilmIdPageFrom(filmId: FilmRefInput, limit: number): Promise<FilmActor[]>;
	readFilmActorByPage(start: number, limit: number, order: SortOrder[]): Promise<FilmActor[]>;
	readFilmActorCount(): Promise<number>;
	updateFilmActor(filmActorInput: FilmActorInput): Promise<FilmActor | null>;
}
