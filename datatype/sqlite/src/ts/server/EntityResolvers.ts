import { PubSub } from 'graphql-subscriptions';

import { EntitySubscriptionPayload, EntitySubscriptionResolvers, SqLite3DataTypes, SqLite3DataTypesMutationCreateSqLite3DataTypes, SqLite3DataTypesMutationDeleteSqLite3DataTypesById, SqLite3DataTypesMutationResolvers, SqLite3DataTypesMutationUpdateSqLite3DataTypes, SqLite3DataTypesQueryReadSqLite3DataTypesById, SqLite3DataTypesQueryReadSqLite3DataTypesByIdPageAfter, SqLite3DataTypesQueryReadSqLite3DataTypesByIdPageFrom, SqLite3DataTypesQueryReadSqLite3DataTypesByPage, SqLite3DataTypesQueryResolvers, SubscriptionAction, SubscriptionEntityDelete } from '../model/GraphQLModel.js';
import { IAppContext } from './AppContext.js';
import { IDao } from './dao/IDao.js';

export function getSqLite3DataTypesMutationResolvers(appContext: IAppContext): SqLite3DataTypesMutationResolvers {
	const dao: IDao = appContext.daoManager.getDao();
	const pubsub: PubSub = appContext.pubsub;

	return {
		createSqLite3DataTypes: async (obj, args: SqLite3DataTypesMutationCreateSqLite3DataTypes, context, info): Promise<SqLite3DataTypes | null> => {
			const sqLite3DataTypes: SqLite3DataTypes | null = await dao.getSqLite3DataTypesDao().createSqLite3DataTypes(args.sqLite3DataTypes);

			if (sqLite3DataTypes) {
				pubsub.publish("EntitySubscription", { entity: "SqLite3DataTypes", action: SubscriptionAction.created, data: sqLite3DataTypes });
			}
			return sqLite3DataTypes;
		},
		deleteSqLite3DataTypesById: async (obj, args: SqLite3DataTypesMutationDeleteSqLite3DataTypesById, context, info): Promise<boolean> => {
			const rowsDeleted: number = await dao.getSqLite3DataTypesDao().deleteSqLite3DataTypesById(args.id);

			if (rowsDeleted > 0) {
				pubsub.publish("EntitySubscription", { entity: "SqLite3DataTypes", action: SubscriptionAction.deleted, data: { entity: "SqLite3DataTypes", rowsDeleted: rowsDeleted } });
			}
			return rowsDeleted > 0;
		},
		updateSqLite3DataTypes: async (obj, args: SqLite3DataTypesMutationUpdateSqLite3DataTypes, context, info): Promise<SqLite3DataTypes | null> => {
			const sqLite3DataTypes: SqLite3DataTypes | null = await dao.getSqLite3DataTypesDao().updateSqLite3DataTypes(args.sqLite3DataTypes);

			if (sqLite3DataTypes) {
				pubsub.publish("EntitySubscription", { entity: "SqLite3DataTypes", action: SubscriptionAction.updated, data: sqLite3DataTypes });
			}
			return sqLite3DataTypes;
		},
	};
}

export function getSqLite3DataTypesQueryResolvers(appContext: IAppContext): SqLite3DataTypesQueryResolvers {
	const dao: IDao = appContext.daoManager.getDao();

	return {
		readSqLite3DataTypesById: async (obj, args: SqLite3DataTypesQueryReadSqLite3DataTypesById, context, info): Promise<SqLite3DataTypes | null> => {
			return await dao.getSqLite3DataTypesDao().readSqLite3DataTypesById(args.id);
		},
		readSqLite3DataTypesByIdPageAfter: async (obj, args: SqLite3DataTypesQueryReadSqLite3DataTypesByIdPageAfter, context, info): Promise<SqLite3DataTypes[]> => {
			return await dao.getSqLite3DataTypesDao().readSqLite3DataTypesByIdPageAfter(args.id, args.limit);
		},
		readSqLite3DataTypesByIdPageFrom: async (obj, args: SqLite3DataTypesQueryReadSqLite3DataTypesByIdPageFrom, context, info): Promise<SqLite3DataTypes[]> => {
			return await dao.getSqLite3DataTypesDao().readSqLite3DataTypesByIdPageFrom(args.id, args.limit);
		},
		readSqLite3DataTypesByPage: async (obj, args: SqLite3DataTypesQueryReadSqLite3DataTypesByPage, context, info): Promise<SqLite3DataTypes[]> => {
			return await dao.getSqLite3DataTypesDao().readSqLite3DataTypesByPage(args.start, args.limit, args.order);
		},
		readSqLite3DataTypesCount: async (obj, args, context, info): Promise<number> => {
			return await dao.getSqLite3DataTypesDao().readSqLite3DataTypesCount();
		},
	};
}

export function getEntitySubscriptionResolvers(appContext: IAppContext): EntitySubscriptionResolvers {

	return {
		createdSqLite3DataTypes: {
			resolve: (payload: EntitySubscriptionPayload): SqLite3DataTypes | null => {
				return payload.entity === "SqLite3DataTypes" && payload.action === SubscriptionAction.created ? payload.data as SqLite3DataTypes : null;
			}
		},
		deletedSqLite3DataTypes: {
			resolve: (payload: EntitySubscriptionPayload): SubscriptionEntityDelete | null => {
				return payload.entity === "SqLite3DataTypes" && payload.action === SubscriptionAction.deleted ? payload.data as SubscriptionEntityDelete : null;
			}
		},
		updatedSqLite3DataTypes: {
			resolve: (payload: EntitySubscriptionPayload): SqLite3DataTypes | null => {
				return payload.entity === "SqLite3DataTypes" && payload.action === SubscriptionAction.updated ? payload.data as SqLite3DataTypes : null;
			}
		}
	}
}

