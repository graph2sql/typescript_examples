import { Person, PersonMutationCreatePerson, PersonMutationDeletePersonById, PersonMutationResolvers, PersonMutationUpdatePerson, PersonQueryReadPersonById, PersonQueryReadPersonByIdPageAfter, PersonQueryReadPersonByIdPageFrom, PersonQueryReadPersonByPage, PersonQueryResolvers } from '../model/GraphQLModel.js';
import { IAppContext } from './AppContext.js';
import { IDao } from './dao/IDao.js';

export function getPersonMutationResolvers(appContext: IAppContext): PersonMutationResolvers {
	const dao: IDao = appContext.daoManager.getDao();

	return {
		createPerson: async (obj, args: PersonMutationCreatePerson, context, info): Promise<Person | null> => {
			return await dao.getPersonDao().createPerson(args.person);
		},
		deletePersonById: async (obj, args: PersonMutationDeletePersonById, context, info): Promise<boolean> => {
			return await dao.getPersonDao().deletePersonById(args.id) > 0;
		},
		updatePerson: async (obj, args: PersonMutationUpdatePerson, context, info): Promise<Person | null> => {
			return await dao.getPersonDao().updatePerson(args.person);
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
		readPersonByPage: async (obj, args: PersonQueryReadPersonByPage, context, info): Promise<Person[]> => {
			return await dao.getPersonDao().readPersonByPage(args.start, args.limit, args.order);
		},
		readPersonCount: async (obj, args, context, info): Promise<number> => {
			return await dao.getPersonDao().readPersonCount();
		},
	};
}

