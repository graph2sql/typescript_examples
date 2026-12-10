import { PubSub } from 'graphql-subscriptions';

import { EntitySubscriptionPayload, EntitySubscriptionResolvers, PostgresDataTypes, PostgresDataTypesMutationCreatePostgresDataTypes, PostgresDataTypesMutationDeletePostgresDataTypesById, PostgresDataTypesMutationResolvers, PostgresDataTypesMutationUpdatePostgresDataTypes, PostgresDataTypesQueryReadPostgresDataTypesById, PostgresDataTypesQueryReadPostgresDataTypesByIdPageAfter, PostgresDataTypesQueryReadPostgresDataTypesByIdPageFrom, PostgresDataTypesQueryReadPostgresDataTypesByPage, PostgresDataTypesQueryResolvers, SubscriptionAction, SubscriptionEntityDelete } from '../model/GraphQLModel.js';
import { IAppContext } from './AppContext.js';
import { IDao } from './dao/IDao.js';

export function getPostgresDataTypesMutationResolvers(appContext: IAppContext): PostgresDataTypesMutationResolvers {
	const dao: IDao = appContext.daoManager.getDao();
	const pubsub: PubSub = appContext.pubsub;

	return {
		createPostgresDataTypes: async (obj, args: PostgresDataTypesMutationCreatePostgresDataTypes, context, info): Promise<PostgresDataTypes | null> => {
			const postgresDataTypes: PostgresDataTypes | null = await dao.getPostgresDataTypesDao().createPostgresDataTypes(args.postgresDataTypes);

			if (postgresDataTypes) {
				pubsub.publish("EntitySubscription", { entity: "PostgresDataTypes", action: SubscriptionAction.created, data: postgresDataTypes });
			}
			return postgresDataTypes;
		},
		deletePostgresDataTypesById: async (obj, args: PostgresDataTypesMutationDeletePostgresDataTypesById, context, info): Promise<boolean> => {
			const rowsDeleted: number = await dao.getPostgresDataTypesDao().deletePostgresDataTypesById(args.id);

			if (rowsDeleted > 0) {
				pubsub.publish("EntitySubscription", { entity: "PostgresDataTypes", action: SubscriptionAction.deleted, data: { entity: "PostgresDataTypes", rowsDeleted: rowsDeleted } });
			}
			return rowsDeleted > 0;
		},
		updatePostgresDataTypes: async (obj, args: PostgresDataTypesMutationUpdatePostgresDataTypes, context, info): Promise<PostgresDataTypes | null> => {
			const postgresDataTypes: PostgresDataTypes | null = await dao.getPostgresDataTypesDao().updatePostgresDataTypes(args.postgresDataTypes);

			if (postgresDataTypes) {
				pubsub.publish("EntitySubscription", { entity: "PostgresDataTypes", action: SubscriptionAction.updated, data: postgresDataTypes });
			}
			return postgresDataTypes;
		},
	};
}

export function getPostgresDataTypesQueryResolvers(appContext: IAppContext): PostgresDataTypesQueryResolvers {
	const dao: IDao = appContext.daoManager.getDao();

	return {
		readPostgresDataTypesById: async (obj, args: PostgresDataTypesQueryReadPostgresDataTypesById, context, info): Promise<PostgresDataTypes | null> => {
			return await dao.getPostgresDataTypesDao().readPostgresDataTypesById(args.id);
		},
		readPostgresDataTypesByIdPageAfter: async (obj, args: PostgresDataTypesQueryReadPostgresDataTypesByIdPageAfter, context, info): Promise<PostgresDataTypes[]> => {
			return await dao.getPostgresDataTypesDao().readPostgresDataTypesByIdPageAfter(args.id, args.limit);
		},
		readPostgresDataTypesByIdPageFrom: async (obj, args: PostgresDataTypesQueryReadPostgresDataTypesByIdPageFrom, context, info): Promise<PostgresDataTypes[]> => {
			return await dao.getPostgresDataTypesDao().readPostgresDataTypesByIdPageFrom(args.id, args.limit);
		},
		readPostgresDataTypesByPage: async (obj, args: PostgresDataTypesQueryReadPostgresDataTypesByPage, context, info): Promise<PostgresDataTypes[]> => {
			return await dao.getPostgresDataTypesDao().readPostgresDataTypesByPage(args.start, args.limit, args.order);
		},
		readPostgresDataTypesCount: async (obj, args, context, info): Promise<number> => {
			return await dao.getPostgresDataTypesDao().readPostgresDataTypesCount();
		},
	};
}

export function getEntitySubscriptionResolvers(appContext: IAppContext): EntitySubscriptionResolvers {

	return {
		createdPostgresDataTypes: {
			resolve: (payload: EntitySubscriptionPayload): PostgresDataTypes | null => {
				return payload.entity === "PostgresDataTypes" && payload.action === SubscriptionAction.created ? payload.data as PostgresDataTypes : null;
			}
		},
		deletedPostgresDataTypes: {
			resolve: (payload: EntitySubscriptionPayload): SubscriptionEntityDelete | null => {
				return payload.entity === "PostgresDataTypes" && payload.action === SubscriptionAction.deleted ? payload.data as SubscriptionEntityDelete : null;
			}
		},
		updatedPostgresDataTypes: {
			resolve: (payload: EntitySubscriptionPayload): PostgresDataTypes | null => {
				return payload.entity === "PostgresDataTypes" && payload.action === SubscriptionAction.updated ? payload.data as PostgresDataTypes : null;
			}
		}
	}
}

