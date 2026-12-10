import { PubSub } from 'graphql-subscriptions';

import { EntitySubscriptionPayload, EntitySubscriptionResolvers, MySqlDataTypes, MySqlDataTypesMutationCreateMySqlDataTypes, MySqlDataTypesMutationDeleteMySqlDataTypesById, MySqlDataTypesMutationResolvers, MySqlDataTypesMutationUpdateMySqlDataTypes, MySqlDataTypesQueryReadMySqlDataTypesById, MySqlDataTypesQueryReadMySqlDataTypesByIdPageAfter, MySqlDataTypesQueryReadMySqlDataTypesByIdPageFrom, MySqlDataTypesQueryReadMySqlDataTypesByPage, MySqlDataTypesQueryResolvers, SubscriptionAction, SubscriptionEntityDelete } from '../model/GraphQLModel.js';
import { IAppContext } from './AppContext.js';
import { IDao } from './dao/IDao.js';

export function getMySqlDataTypesMutationResolvers(appContext: IAppContext): MySqlDataTypesMutationResolvers {
	const dao: IDao = appContext.daoManager.getDao();
	const pubsub: PubSub = appContext.pubsub;

	return {
		createMySqlDataTypes: async (obj, args: MySqlDataTypesMutationCreateMySqlDataTypes, context, info): Promise<MySqlDataTypes | null> => {
			const mySqlDataTypes: MySqlDataTypes | null = await dao.getMySqlDataTypesDao().createMySqlDataTypes(args.mySqlDataTypes);

			if (mySqlDataTypes) {
				pubsub.publish("EntitySubscription", { entity: "MySqlDataTypes", action: SubscriptionAction.created, data: mySqlDataTypes });
			}
			return mySqlDataTypes;
		},
		deleteMySqlDataTypesById: async (obj, args: MySqlDataTypesMutationDeleteMySqlDataTypesById, context, info): Promise<boolean> => {
			const rowsDeleted: number = await dao.getMySqlDataTypesDao().deleteMySqlDataTypesById(args.id);

			if (rowsDeleted > 0) {
				pubsub.publish("EntitySubscription", { entity: "MySqlDataTypes", action: SubscriptionAction.deleted, data: { entity: "MySqlDataTypes", rowsDeleted: rowsDeleted } });
			}
			return rowsDeleted > 0;
		},
		updateMySqlDataTypes: async (obj, args: MySqlDataTypesMutationUpdateMySqlDataTypes, context, info): Promise<MySqlDataTypes | null> => {
			const mySqlDataTypes: MySqlDataTypes | null = await dao.getMySqlDataTypesDao().updateMySqlDataTypes(args.mySqlDataTypes);

			if (mySqlDataTypes) {
				pubsub.publish("EntitySubscription", { entity: "MySqlDataTypes", action: SubscriptionAction.updated, data: mySqlDataTypes });
			}
			return mySqlDataTypes;
		},
	};
}

export function getMySqlDataTypesQueryResolvers(appContext: IAppContext): MySqlDataTypesQueryResolvers {
	const dao: IDao = appContext.daoManager.getDao();

	return {
		readMySqlDataTypesById: async (obj, args: MySqlDataTypesQueryReadMySqlDataTypesById, context, info): Promise<MySqlDataTypes | null> => {
			return await dao.getMySqlDataTypesDao().readMySqlDataTypesById(args.id);
		},
		readMySqlDataTypesByIdPageAfter: async (obj, args: MySqlDataTypesQueryReadMySqlDataTypesByIdPageAfter, context, info): Promise<MySqlDataTypes[]> => {
			return await dao.getMySqlDataTypesDao().readMySqlDataTypesByIdPageAfter(args.id, args.limit);
		},
		readMySqlDataTypesByIdPageFrom: async (obj, args: MySqlDataTypesQueryReadMySqlDataTypesByIdPageFrom, context, info): Promise<MySqlDataTypes[]> => {
			return await dao.getMySqlDataTypesDao().readMySqlDataTypesByIdPageFrom(args.id, args.limit);
		},
		readMySqlDataTypesByPage: async (obj, args: MySqlDataTypesQueryReadMySqlDataTypesByPage, context, info): Promise<MySqlDataTypes[]> => {
			return await dao.getMySqlDataTypesDao().readMySqlDataTypesByPage(args.start, args.limit, args.order);
		},
		readMySqlDataTypesCount: async (obj, args, context, info): Promise<number> => {
			return await dao.getMySqlDataTypesDao().readMySqlDataTypesCount();
		},
	};
}

export function getEntitySubscriptionResolvers(appContext: IAppContext): EntitySubscriptionResolvers {

	return {
		createdMySqlDataTypes: {
			resolve: (payload: EntitySubscriptionPayload): MySqlDataTypes | null => {
				return payload.entity === "MySqlDataTypes" && payload.action === SubscriptionAction.created ? payload.data as MySqlDataTypes : null;
			}
		},
		deletedMySqlDataTypes: {
			resolve: (payload: EntitySubscriptionPayload): SubscriptionEntityDelete | null => {
				return payload.entity === "MySqlDataTypes" && payload.action === SubscriptionAction.deleted ? payload.data as SubscriptionEntityDelete : null;
			}
		},
		updatedMySqlDataTypes: {
			resolve: (payload: EntitySubscriptionPayload): MySqlDataTypes | null => {
				return payload.entity === "MySqlDataTypes" && payload.action === SubscriptionAction.updated ? payload.data as MySqlDataTypes : null;
			}
		}
	}
}

