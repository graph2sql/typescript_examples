import { PubSub } from 'graphql-subscriptions';

import { GraphQLDate } from 'graphql-scalars';

import { CategoryMutationResolvers, CategoryQueryResolvers, CustomerMutationResolvers, CustomerQueryResolvers, EmployeeMutationResolvers, EmployeeQueryResolvers, OrderDetailMutationResolvers, OrderDetailQueryResolvers, ProductMutationResolvers, ProductQueryResolvers, PurchaseOrderMutationResolvers, PurchaseOrderQueryResolvers, Resolvers, ShipperMutationResolvers, ShipperQueryResolvers, SupplierMutationResolvers, SupplierQueryResolvers } from '../model/GraphQLModel.js';
import { getCategoryMutationResolvers, getCategoryQueryResolvers, getCustomerMutationResolvers, getCustomerQueryResolvers, getEmployeeMutationResolvers, getEmployeeQueryResolvers, getEntitySubscriptionResolvers, getOrderDetailMutationResolvers, getOrderDetailQueryResolvers, getProductMutationResolvers, getProductQueryResolvers, getPurchaseOrderMutationResolvers, getPurchaseOrderQueryResolvers, getShipperMutationResolvers, getShipperQueryResolvers, getSupplierMutationResolvers, getSupplierQueryResolvers } from './EntityResolvers.js';
import { IAppContext } from './AppContext.js';

export default function getResolvers(appContext: IAppContext): Resolvers {
	const pubsub: PubSub = appContext.pubsub;
	const resolvers: Resolvers = {
		Date: GraphQLDate,
		Mutation: {
			category: (obj, args, context, info): CategoryMutationResolvers => resolvers.CategoryMutation,
			customer: (obj, args, context, info): CustomerMutationResolvers => resolvers.CustomerMutation,
			employee: (obj, args, context, info): EmployeeMutationResolvers => resolvers.EmployeeMutation,
			orderDetail: (obj, args, context, info): OrderDetailMutationResolvers => resolvers.OrderDetailMutation,
			product: (obj, args, context, info): ProductMutationResolvers => resolvers.ProductMutation,
			purchaseOrder: (obj, args, context, info): PurchaseOrderMutationResolvers => resolvers.PurchaseOrderMutation,
			shipper: (obj, args, context, info): ShipperMutationResolvers => resolvers.ShipperMutation,
			supplier: (obj, args, context, info): SupplierMutationResolvers => resolvers.SupplierMutation
		},
		CategoryMutation: getCategoryMutationResolvers(appContext),
		CustomerMutation: getCustomerMutationResolvers(appContext),
		EmployeeMutation: getEmployeeMutationResolvers(appContext),
		OrderDetailMutation: getOrderDetailMutationResolvers(appContext),
		ProductMutation: getProductMutationResolvers(appContext),
		PurchaseOrderMutation: getPurchaseOrderMutationResolvers(appContext),
		ShipperMutation: getShipperMutationResolvers(appContext),
		SupplierMutation: getSupplierMutationResolvers(appContext),
		Query: {
			category: (obj, args, context, info): CategoryQueryResolvers => resolvers.CategoryQuery,
			customer: (obj, args, context, info): CustomerQueryResolvers => resolvers.CustomerQuery,
			employee: (obj, args, context, info): EmployeeQueryResolvers => resolvers.EmployeeQuery,
			orderDetail: (obj, args, context, info): OrderDetailQueryResolvers => resolvers.OrderDetailQuery,
			product: (obj, args, context, info): ProductQueryResolvers => resolvers.ProductQuery,
			purchaseOrder: (obj, args, context, info): PurchaseOrderQueryResolvers => resolvers.PurchaseOrderQuery,
			shipper: (obj, args, context, info): ShipperQueryResolvers => resolvers.ShipperQuery,
			supplier: (obj, args, context, info): SupplierQueryResolvers => resolvers.SupplierQuery
		},
		CategoryQuery: getCategoryQueryResolvers(appContext),
		CustomerQuery: getCustomerQueryResolvers(appContext),
		EmployeeQuery: getEmployeeQueryResolvers(appContext),
		OrderDetailQuery: getOrderDetailQueryResolvers(appContext),
		ProductQuery: getProductQueryResolvers(appContext),
		PurchaseOrderQuery: getPurchaseOrderQueryResolvers(appContext),
		ShipperQuery: getShipperQueryResolvers(appContext),
		SupplierQuery: getSupplierQueryResolvers(appContext),
		Subscription: {
			entitySubscription: {
				subscribe: async (obj, args, context, info) => {
					return await pubsub.asyncIterableIterator("EntitySubscription");
				},
				resolve: (payload) => payload
			}
		},
		EntitySubscription: getEntitySubscriptionResolvers(appContext)
	}

	return resolvers;
}
