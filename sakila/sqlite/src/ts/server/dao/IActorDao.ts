import { Actor, ActorInput, SortOrder } from '../../model/GraphQLModel.js';

export default interface IActorDao {
	createActor(actorInput: ActorInput): Promise<Actor | null>;
	deleteActorByActorId(actorId: number): Promise<number>;
	deleteActorByLastName(lastName: string): Promise<number>;
	readActorByActorId(actorId: number): Promise<Actor | null>;
	readActorByActorIdPageAfter(actorId: number, limit: number): Promise<Actor[]>;
	readActorByActorIdPageFrom(actorId: number, limit: number): Promise<Actor[]>;
	readActorByLastNamePageAfter(lastName: string, limit: number): Promise<Actor[]>;
	readActorByLastNamePageFrom(lastName: string, limit: number): Promise<Actor[]>;
	readActorByPage(start: number, limit: number, order: SortOrder[]): Promise<Actor[]>;
	readActorCount(): Promise<number>;
	updateActor(actorInput: ActorInput): Promise<Actor | null>;
}
