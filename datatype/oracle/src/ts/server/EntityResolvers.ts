import { PubSub } from 'graphql-subscriptions';

import { EntitySubscriptionPayload, EntitySubscriptionResolvers, OracleDataTypes, OracleDataTypesMutationCreateOracleDataTypes, OracleDataTypesMutationDeleteOracleDataTypesById, OracleDataTypesMutationResolvers, OracleDataTypesMutationUpdateOracleDataTypes, OracleDataTypesQueryReadOracleDataTypesById, OracleDataTypesQueryReadOracleDataTypesByIdPageAfter, OracleDataTypesQueryReadOracleDataTypesByIdPageFrom, OracleDataTypesQueryReadOracleDataTypesByPage, OracleDataTypesQueryResolvers, SubscriptionAction, SubscriptionEntityDelete } from '../model/GraphQLModel.js';
import { IAppContext } from './AppContext.js';
import { IDao } from './dao/IDao.js';

export function getOracleDataTypesMutationResolvers(appContext: IAppContext): OracleDataTypesMutationResolvers {
	const dao: IDao = appContext.daoManager.getDao();
	const pubsub: PubSub = appContext.pubsub;

	return {
		createOracleDataTypes: async (obj, args: OracleDataTypesMutationCreateOracleDataTypes, context, info): Promise<OracleDataTypes | null> => {
			const oracleDataTypes: OracleDataTypes | null = await dao.getOracleDataTypesDao().createOracleDataTypes(args.oracleDataTypes);

			if (oracleDataTypes) {
				pubsub.publish("EntitySubscription", { entity: "OracleDataTypes", action: SubscriptionAction.created, data: oracleDataTypes });
			}
			return oracleDataTypes;
		},
		deleteOracleDataTypesById: async (obj, args: OracleDataTypesMutationDeleteOracleDataTypesById, context, info): Promise<boolean> => {
			const rowsDeleted: number = await dao.getOracleDataTypesDao().deleteOracleDataTypesById(args.id);

			if (rowsDeleted > 0) {
				pubsub.publish("EntitySubscription", { entity: "OracleDataTypes", action: SubscriptionAction.deleted, data: { entity: "OracleDataTypes", rowsDeleted: rowsDeleted } });
			}
			return rowsDeleted > 0;
		},
		updateOracleDataTypes: async (obj, args: OracleDataTypesMutationUpdateOracleDataTypes, context, info): Promise<OracleDataTypes | null> => {
			const oracleDataTypes: OracleDataTypes | null = await dao.getOracleDataTypesDao().updateOracleDataTypes(args.oracleDataTypes);

			if (oracleDataTypes) {
				pubsub.publish("EntitySubscription", { entity: "OracleDataTypes", action: SubscriptionAction.updated, data: oracleDataTypes });
			}
			return oracleDataTypes;
		},
	};
}

export function getOracleDataTypesQueryResolvers(appContext: IAppContext): OracleDataTypesQueryResolvers {
	const dao: IDao = appContext.daoManager.getDao();

	return {
		readOracleDataTypesById: async (obj, args: OracleDataTypesQueryReadOracleDataTypesById, context, info): Promise<OracleDataTypes | null> => {
			return await dao.getOracleDataTypesDao().readOracleDataTypesById(args.id);
		},
		readOracleDataTypesByIdPageAfter: async (obj, args: OracleDataTypesQueryReadOracleDataTypesByIdPageAfter, context, info): Promise<OracleDataTypes[]> => {
			return await dao.getOracleDataTypesDao().readOracleDataTypesByIdPageAfter(args.id, args.limit);
		},
		readOracleDataTypesByIdPageFrom: async (obj, args: OracleDataTypesQueryReadOracleDataTypesByIdPageFrom, context, info): Promise<OracleDataTypes[]> => {
			return await dao.getOracleDataTypesDao().readOracleDataTypesByIdPageFrom(args.id, args.limit);
		},
		readOracleDataTypesByPage: async (obj, args: OracleDataTypesQueryReadOracleDataTypesByPage, context, info): Promise<OracleDataTypes[]> => {
			return await dao.getOracleDataTypesDao().readOracleDataTypesByPage(args.start, args.limit, args.order);
		},
		readOracleDataTypesCount: async (obj, args, context, info): Promise<number> => {
			return await dao.getOracleDataTypesDao().readOracleDataTypesCount();
		},
	};
}

export function getEntitySubscriptionResolvers(appContext: IAppContext): EntitySubscriptionResolvers {

	return {
		createdOracleDataTypes: {
			resolve: (payload: EntitySubscriptionPayload): OracleDataTypes | null => {
				return payload.entity === "OracleDataTypes" && payload.action === SubscriptionAction.created ? payload.data as OracleDataTypes : null;
			}
		},
		deletedOracleDataTypes: {
			resolve: (payload: EntitySubscriptionPayload): SubscriptionEntityDelete | null => {
				return payload.entity === "OracleDataTypes" && payload.action === SubscriptionAction.deleted ? payload.data as SubscriptionEntityDelete : null;
			}
		},
		updatedOracleDataTypes: {
			resolve: (payload: EntitySubscriptionPayload): OracleDataTypes | null => {
				return payload.entity === "OracleDataTypes" && payload.action === SubscriptionAction.updated ? payload.data as OracleDataTypes : null;
			}
		}
	}
}

