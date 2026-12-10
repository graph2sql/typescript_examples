import { PubSub } from 'graphql-subscriptions';

import { EntitySubscriptionPayload, EntitySubscriptionResolvers, MariaDbDataTypes, MariaDbDataTypesMutationCreateMariaDbDataTypes, MariaDbDataTypesMutationDeleteMariaDbDataTypesById, MariaDbDataTypesMutationResolvers, MariaDbDataTypesMutationUpdateMariaDbDataTypes, MariaDbDataTypesQueryReadMariaDbDataTypesById, MariaDbDataTypesQueryReadMariaDbDataTypesByIdPageAfter, MariaDbDataTypesQueryReadMariaDbDataTypesByIdPageFrom, MariaDbDataTypesQueryReadMariaDbDataTypesByPage, MariaDbDataTypesQueryResolvers, SubscriptionAction, SubscriptionEntityDelete } from '../model/GraphQLModel.js';
import { IAppContext } from './AppContext.js';
import { IDao } from './dao/IDao.js';

export function getMariaDbDataTypesMutationResolvers(appContext: IAppContext): MariaDbDataTypesMutationResolvers {
	const dao: IDao = appContext.daoManager.getDao();
	const pubsub: PubSub = appContext.pubsub;

	return {
		createMariaDbDataTypes: async (obj, args: MariaDbDataTypesMutationCreateMariaDbDataTypes, context, info): Promise<MariaDbDataTypes | null> => {
			const mariaDbDataTypes: MariaDbDataTypes | null = await dao.getMariaDbDataTypesDao().createMariaDbDataTypes(args.mariaDbDataTypes);

			if (mariaDbDataTypes) {
				pubsub.publish("EntitySubscription", { entity: "MariaDbDataTypes", action: SubscriptionAction.created, data: mariaDbDataTypes });
			}
			return mariaDbDataTypes;
		},
		deleteMariaDbDataTypesById: async (obj, args: MariaDbDataTypesMutationDeleteMariaDbDataTypesById, context, info): Promise<boolean> => {
			const rowsDeleted: number = await dao.getMariaDbDataTypesDao().deleteMariaDbDataTypesById(args.id);

			if (rowsDeleted > 0) {
				pubsub.publish("EntitySubscription", { entity: "MariaDbDataTypes", action: SubscriptionAction.deleted, data: { entity: "MariaDbDataTypes", rowsDeleted: rowsDeleted } });
			}
			return rowsDeleted > 0;
		},
		updateMariaDbDataTypes: async (obj, args: MariaDbDataTypesMutationUpdateMariaDbDataTypes, context, info): Promise<MariaDbDataTypes | null> => {
			const mariaDbDataTypes: MariaDbDataTypes | null = await dao.getMariaDbDataTypesDao().updateMariaDbDataTypes(args.mariaDbDataTypes);

			if (mariaDbDataTypes) {
				pubsub.publish("EntitySubscription", { entity: "MariaDbDataTypes", action: SubscriptionAction.updated, data: mariaDbDataTypes });
			}
			return mariaDbDataTypes;
		},
	};
}

export function getMariaDbDataTypesQueryResolvers(appContext: IAppContext): MariaDbDataTypesQueryResolvers {
	const dao: IDao = appContext.daoManager.getDao();

	return {
		readMariaDbDataTypesById: async (obj, args: MariaDbDataTypesQueryReadMariaDbDataTypesById, context, info): Promise<MariaDbDataTypes | null> => {
			return await dao.getMariaDbDataTypesDao().readMariaDbDataTypesById(args.id);
		},
		readMariaDbDataTypesByIdPageAfter: async (obj, args: MariaDbDataTypesQueryReadMariaDbDataTypesByIdPageAfter, context, info): Promise<MariaDbDataTypes[]> => {
			return await dao.getMariaDbDataTypesDao().readMariaDbDataTypesByIdPageAfter(args.id, args.limit);
		},
		readMariaDbDataTypesByIdPageFrom: async (obj, args: MariaDbDataTypesQueryReadMariaDbDataTypesByIdPageFrom, context, info): Promise<MariaDbDataTypes[]> => {
			return await dao.getMariaDbDataTypesDao().readMariaDbDataTypesByIdPageFrom(args.id, args.limit);
		},
		readMariaDbDataTypesByPage: async (obj, args: MariaDbDataTypesQueryReadMariaDbDataTypesByPage, context, info): Promise<MariaDbDataTypes[]> => {
			return await dao.getMariaDbDataTypesDao().readMariaDbDataTypesByPage(args.start, args.limit, args.order);
		},
		readMariaDbDataTypesCount: async (obj, args, context, info): Promise<number> => {
			return await dao.getMariaDbDataTypesDao().readMariaDbDataTypesCount();
		},
	};
}

export function getEntitySubscriptionResolvers(appContext: IAppContext): EntitySubscriptionResolvers {

	return {
		createdMariaDbDataTypes: {
			resolve: (payload: EntitySubscriptionPayload): MariaDbDataTypes | null => {
				return payload.entity === "MariaDbDataTypes" && payload.action === SubscriptionAction.created ? payload.data as MariaDbDataTypes : null;
			}
		},
		deletedMariaDbDataTypes: {
			resolve: (payload: EntitySubscriptionPayload): SubscriptionEntityDelete | null => {
				return payload.entity === "MariaDbDataTypes" && payload.action === SubscriptionAction.deleted ? payload.data as SubscriptionEntityDelete : null;
			}
		},
		updatedMariaDbDataTypes: {
			resolve: (payload: EntitySubscriptionPayload): MariaDbDataTypes | null => {
				return payload.entity === "MariaDbDataTypes" && payload.action === SubscriptionAction.updated ? payload.data as MariaDbDataTypes : null;
			}
		}
	}
}

