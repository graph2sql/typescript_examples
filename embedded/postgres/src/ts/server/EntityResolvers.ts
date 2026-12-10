import { PubSub } from 'graphql-subscriptions';

import { EntitySubscriptionPayload, EntitySubscriptionResolvers, Person, PersonMutationCreatePerson, PersonMutationDeletePersonById, PersonMutationDeletePersonByName, PersonMutationResolvers, PersonMutationUpdatePerson, PersonQueryReadPersonById, PersonQueryReadPersonByIdPageAfter, PersonQueryReadPersonByIdPageFrom, PersonQueryReadPersonByNamePageAfter, PersonQueryReadPersonByNamePageFrom, PersonQueryReadPersonByPage, PersonQueryResolvers, SubscriptionAction, SubscriptionEntityDelete } from '../model/GraphQLModel.js';
import { IAppContext } from './AppContext.js';
import { IDao } from './dao/IDao.js';

export function getPersonMutationResolvers(appContext: IAppContext): PersonMutationResolvers {
	const dao: IDao = appContext.daoManager.getDao();
	const pubsub: PubSub = appContext.pubsub;

	return {
		createPerson: async (obj, args: PersonMutationCreatePerson, context, info): Promise<Person | null> => {
			const person: Person | null = await dao.getPersonDao().createPerson(args.person);

			if (person) {
				pubsub.publish("EntitySubscription", { entity: "Person", action: SubscriptionAction.created, data: person });
			}
			return person;
		},
		deletePersonById: async (obj, args: PersonMutationDeletePersonById, context, info): Promise<boolean> => {
			const rowsDeleted: number = await dao.getPersonDao().deletePersonById(args.id);

			if (rowsDeleted > 0) {
				pubsub.publish("EntitySubscription", { entity: "Person", action: SubscriptionAction.deleted, data: { entity: "Person", rowsDeleted: rowsDeleted } });
			}
			return rowsDeleted > 0;
		},
		deletePersonByName: async (obj, args: PersonMutationDeletePersonByName, context, info): Promise<boolean> => {
			const rowsDeleted: number = await dao.getPersonDao().deletePersonByName(args.name);

			if (rowsDeleted > 0) {
				pubsub.publish("EntitySubscription", { entity: "Person", action: SubscriptionAction.deleted, data: { entity: "Person", rowsDeleted: rowsDeleted } });
			}
			return rowsDeleted > 0;
		},
		updatePerson: async (obj, args: PersonMutationUpdatePerson, context, info): Promise<Person | null> => {
			const person: Person | null = await dao.getPersonDao().updatePerson(args.person);

			if (person) {
				pubsub.publish("EntitySubscription", { entity: "Person", action: SubscriptionAction.updated, data: person });
			}
			return person;
		},
	};
}

export function getPersonQueryResolvers(appContext: IAppContext): PersonQueryResolvers {
	const dao: IDao = appContext.daoManager.getDao();

	return {
		readPersonById: async (obj, args: PersonQueryReadPersonById, context, info): Promise<Person | null> => {
			return await dao.getPersonDao().readPersonById(args.id);
		},
		readPersonByIdPageAfter: async (obj, args: PersonQueryReadPersonByIdPageAfter, context, info): Promise<Person[]> => {
			return await dao.getPersonDao().readPersonByIdPageAfter(args.id, args.limit);
		},
		readPersonByIdPageFrom: async (obj, args: PersonQueryReadPersonByIdPageFrom, context, info): Promise<Person[]> => {
			return await dao.getPersonDao().readPersonByIdPageFrom(args.id, args.limit);
		},
		readPersonByNamePageAfter: async (obj, args: PersonQueryReadPersonByNamePageAfter, context, info): Promise<Person[]> => {
			return await dao.getPersonDao().readPersonByNamePageAfter(args.name, args.limit);
		},
		readPersonByNamePageFrom: async (obj, args: PersonQueryReadPersonByNamePageFrom, context, info): Promise<Person[]> => {
			return await dao.getPersonDao().readPersonByNamePageFrom(args.name, args.limit);
		},
		readPersonByPage: async (obj, args: PersonQueryReadPersonByPage, context, info): Promise<Person[]> => {
			return await dao.getPersonDao().readPersonByPage(args.start, args.limit, args.order);
		},
		readPersonCount: async (obj, args, context, info): Promise<number> => {
			return await dao.getPersonDao().readPersonCount();
		},
	};
}

export function getEntitySubscriptionResolvers(appContext: IAppContext): EntitySubscriptionResolvers {

	return {
		createdPerson: {
			resolve: (payload: EntitySubscriptionPayload): Person | null => {
				return payload.entity === "Person" && payload.action === SubscriptionAction.created ? payload.data as Person : null;
			}
		},
		deletedPerson: {
			resolve: (payload: EntitySubscriptionPayload): SubscriptionEntityDelete | null => {
				return payload.entity === "Person" && payload.action === SubscriptionAction.deleted ? payload.data as SubscriptionEntityDelete : null;
			}
		},
		updatedPerson: {
			resolve: (payload: EntitySubscriptionPayload): Person | null => {
				return payload.entity === "Person" && payload.action === SubscriptionAction.updated ? payload.data as Person : null;
			}
		}
	}
}

