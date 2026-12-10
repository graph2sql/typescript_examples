import { MutationLogin, MutationRegister, MutationUpdatePassword, User, UserMutationCreateUser, UserMutationDeleteUserByCredentials, UserMutationDeleteUserByEmail, UserMutationResolvers, UserMutationUpdateUser, UserQueryReadUserByCredentials, UserQueryReadUserByCredentialsPageAfter, UserQueryReadUserByCredentialsPageFrom, UserQueryReadUserByEmail, UserQueryReadUserByEmailPageAfter, UserQueryReadUserByEmailPageFrom, UserQueryReadUserByPage, UserQueryResolvers } from '../model/GraphQLModel.js';
import { IAppContext } from './AppContext.js';
import { IDao } from './dao/IDao.js';

export function getUserMutationResolvers(appContext: IAppContext): UserMutationResolvers {
	const dao: IDao = appContext.daoManager.getDao();

	return {
		createUser: async (obj, args: UserMutationCreateUser, context, info): Promise<User | null> => {
			return await dao.getUserDao().createUser(args.user);
		},
		deleteUserByCredentials: async (obj, args: UserMutationDeleteUserByCredentials, context, info): Promise<boolean> => {
			return await dao.getUserDao().deleteUserByCredentials(args.credentials) > 0;
		},
		deleteUserByEmail: async (obj, args: UserMutationDeleteUserByEmail, context, info): Promise<boolean> => {
			return await dao.getUserDao().deleteUserByEmail(args.email) > 0;
		},
		updateUser: async (obj, args: UserMutationUpdateUser, context, info): Promise<User | null> => {
			return await dao.getUserDao().updateUser(args.user);
		},
	};
}

export function getUserQueryResolvers(appContext: IAppContext): UserQueryResolvers {
	const dao: IDao = appContext.daoManager.getDao();

	return {
		readUserByCredentials: async (obj, args: UserQueryReadUserByCredentials, context, info): Promise<User | null> => {
			return await dao.getUserDao().readUserByCredentials(args.credentials);
		},
		readUserByCredentialsPageAfter: async (obj, args: UserQueryReadUserByCredentialsPageAfter, context, info): Promise<User[]> => {
			return await dao.getUserDao().readUserByCredentialsPageAfter(args.credentials, args.limit);
		},
		readUserByCredentialsPageFrom: async (obj, args: UserQueryReadUserByCredentialsPageFrom, context, info): Promise<User[]> => {
			return await dao.getUserDao().readUserByCredentialsPageFrom(args.credentials, args.limit);
		},
		readUserByEmail: async (obj, args: UserQueryReadUserByEmail, context, info): Promise<User | null> => {
			return await dao.getUserDao().readUserByEmail(args.email);
		},
		readUserByEmailPageAfter: async (obj, args: UserQueryReadUserByEmailPageAfter, context, info): Promise<User[]> => {
			return await dao.getUserDao().readUserByEmailPageAfter(args.email, args.limit);
		},
		readUserByEmailPageFrom: async (obj, args: UserQueryReadUserByEmailPageFrom, context, info): Promise<User[]> => {
			return await dao.getUserDao().readUserByEmailPageFrom(args.email, args.limit);
		},
		readUserByPage: async (obj, args: UserQueryReadUserByPage, context, info): Promise<User[]> => {
			return await dao.getUserDao().readUserByPage(args.start, args.limit, args.order);
		},
		readUserCount: async (obj, args, context, info): Promise<number> => {
			return await dao.getUserDao().readUserCount();
		},
	};
}

