import { PubSub } from 'graphql-subscriptions';

import { EntitySubscriptionPayload, EntitySubscriptionResolvers, SqlServerDataTypes, SqlServerDataTypesMutationCreateSqlServerDataTypes, SqlServerDataTypesMutationDeleteSqlServerDataTypesById, SqlServerDataTypesMutationResolvers, SqlServerDataTypesMutationUpdateSqlServerDataTypes, SqlServerDataTypesQueryReadSqlServerDataTypesById, SqlServerDataTypesQueryReadSqlServerDataTypesByIdPageAfter, SqlServerDataTypesQueryReadSqlServerDataTypesByIdPageFrom, SqlServerDataTypesQueryReadSqlServerDataTypesByPage, SqlServerDataTypesQueryResolvers, SubscriptionAction, SubscriptionEntityDelete } from '../model/GraphQLModel.js';
import { IAppContext } from './AppContext.js';
import { IDao } from './dao/IDao.js';

export function getSqlServerDataTypesMutationResolvers(appContext: IAppContext): SqlServerDataTypesMutationResolvers {
	const dao: IDao = appContext.daoManager.getDao();
	const pubsub: PubSub = appContext.pubsub;

	return {
		createSqlServerDataTypes: async (obj, args: SqlServerDataTypesMutationCreateSqlServerDataTypes, context, info): Promise<SqlServerDataTypes | null> => {
			const sqlServerDataTypes: SqlServerDataTypes | null = await dao.getSqlServerDataTypesDao().createSqlServerDataTypes(args.sqlServerDataTypes);

			if (sqlServerDataTypes) {
				pubsub.publish("EntitySubscription", { entity: "SqlServerDataTypes", action: SubscriptionAction.created, data: sqlServerDataTypes });
			}
			return sqlServerDataTypes;
		},
		deleteSqlServerDataTypesById: async (obj, args: SqlServerDataTypesMutationDeleteSqlServerDataTypesById, context, info): Promise<boolean> => {
			const rowsDeleted: number = await dao.getSqlServerDataTypesDao().deleteSqlServerDataTypesById(args.id);

			if (rowsDeleted > 0) {
				pubsub.publish("EntitySubscription", { entity: "SqlServerDataTypes", action: SubscriptionAction.deleted, data: { entity: "SqlServerDataTypes", rowsDeleted: rowsDeleted } });
			}
			return rowsDeleted > 0;
		},
		updateSqlServerDataTypes: async (obj, args: SqlServerDataTypesMutationUpdateSqlServerDataTypes, context, info): Promise<SqlServerDataTypes | null> => {
			const sqlServerDataTypes: SqlServerDataTypes | null = await dao.getSqlServerDataTypesDao().updateSqlServerDataTypes(args.sqlServerDataTypes);

			if (sqlServerDataTypes) {
				pubsub.publish("EntitySubscription", { entity: "SqlServerDataTypes", action: SubscriptionAction.updated, data: sqlServerDataTypes });
			}
			return sqlServerDataTypes;
		},
	};
}

export function getSqlServerDataTypesQueryResolvers(appContext: IAppContext): SqlServerDataTypesQueryResolvers {
	const dao: IDao = appContext.daoManager.getDao();

	return {
		readSqlServerDataTypesById: async (obj, args: SqlServerDataTypesQueryReadSqlServerDataTypesById, context, info): Promise<SqlServerDataTypes | null> => {
			return await dao.getSqlServerDataTypesDao().readSqlServerDataTypesById(args.id);
		},
		readSqlServerDataTypesByIdPageAfter: async (obj, args: SqlServerDataTypesQueryReadSqlServerDataTypesByIdPageAfter, context, info): Promise<SqlServerDataTypes[]> => {
			return await dao.getSqlServerDataTypesDao().readSqlServerDataTypesByIdPageAfter(args.id, args.limit);
		},
		readSqlServerDataTypesByIdPageFrom: async (obj, args: SqlServerDataTypesQueryReadSqlServerDataTypesByIdPageFrom, context, info): Promise<SqlServerDataTypes[]> => {
			return await dao.getSqlServerDataTypesDao().readSqlServerDataTypesByIdPageFrom(args.id, args.limit);
		},
		readSqlServerDataTypesByPage: async (obj, args: SqlServerDataTypesQueryReadSqlServerDataTypesByPage, context, info): Promise<SqlServerDataTypes[]> => {
			return await dao.getSqlServerDataTypesDao().readSqlServerDataTypesByPage(args.start, args.limit, args.order);
		},
		readSqlServerDataTypesCount: async (obj, args, context, info): Promise<number> => {
			return await dao.getSqlServerDataTypesDao().readSqlServerDataTypesCount();
		},
	};
}

export function getEntitySubscriptionResolvers(appContext: IAppContext): EntitySubscriptionResolvers {

	return {
		createdSqlServerDataTypes: {
			resolve: (payload: EntitySubscriptionPayload): SqlServerDataTypes | null => {
				return payload.entity === "SqlServerDataTypes" && payload.action === SubscriptionAction.created ? payload.data as SqlServerDataTypes : null;
			}
		},
		deletedSqlServerDataTypes: {
			resolve: (payload: EntitySubscriptionPayload): SubscriptionEntityDelete | null => {
				return payload.entity === "SqlServerDataTypes" && payload.action === SubscriptionAction.deleted ? payload.data as SubscriptionEntityDelete : null;
			}
		},
		updatedSqlServerDataTypes: {
			resolve: (payload: EntitySubscriptionPayload): SqlServerDataTypes | null => {
				return payload.entity === "SqlServerDataTypes" && payload.action === SubscriptionAction.updated ? payload.data as SqlServerDataTypes : null;
			}
		}
	}
}

