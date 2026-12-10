import { PubSub } from 'graphql-subscriptions';

import { GraphQLBlob } from '../scalars/CustomScalars.js';
import { GraphQLDateTime } from 'graphql-scalars';
import { GraphQLTimestamp } from 'graphql-scalars';
import { GraphQLYear } from '../scalars/CustomScalars.js';

import { ActorInfoQueryResolvers, ActorMutationResolvers, ActorQueryResolvers, AddressMutationResolvers, AddressQueryResolvers, CategoryMutationResolvers, CategoryQueryResolvers, CityMutationResolvers, CityQueryResolvers, CountryMutationResolvers, CountryQueryResolvers, CustomerListQueryResolvers, CustomerMutationResolvers, CustomerQueryResolvers, FilmActorMutationResolvers, FilmActorQueryResolvers, FilmCategoryMutationResolvers, FilmCategoryQueryResolvers, FilmListQueryResolvers, FilmMutationResolvers, FilmQueryResolvers, FilmTextMutationResolvers, FilmTextQueryResolvers, InventoryMutationResolvers, InventoryQueryResolvers, LanguageMutationResolvers, LanguageQueryResolvers, NicerButSlowerFilmListQueryResolvers, PaymentMutationResolvers, PaymentQueryResolvers, RentalMutationResolvers, RentalQueryResolvers, Resolvers, SalesByFilmCategoryQueryResolvers, SalesByStoreQueryResolvers, StaffListQueryResolvers, StaffMutationResolvers, StaffQueryResolvers, StoreMutationResolvers, StoreQueryResolvers } from '../model/GraphQLModel.js';
import { getActorInfoQueryResolvers, getActorMutationResolvers, getActorQueryResolvers, getAddressMutationResolvers, getAddressQueryResolvers, getCategoryMutationResolvers, getCategoryQueryResolvers, getCityMutationResolvers, getCityQueryResolvers, getCountryMutationResolvers, getCountryQueryResolvers, getCustomerListQueryResolvers, getCustomerMutationResolvers, getCustomerQueryResolvers, getEntitySubscriptionResolvers, getFilmActorMutationResolvers, getFilmActorQueryResolvers, getFilmCategoryMutationResolvers, getFilmCategoryQueryResolvers, getFilmListQueryResolvers, getFilmMutationResolvers, getFilmQueryResolvers, getFilmTextMutationResolvers, getFilmTextQueryResolvers, getInventoryMutationResolvers, getInventoryQueryResolvers, getLanguageMutationResolvers, getLanguageQueryResolvers, getNicerButSlowerFilmListQueryResolvers, getPaymentMutationResolvers, getPaymentQueryResolvers, getRentalMutationResolvers, getRentalQueryResolvers, getSalesByFilmCategoryQueryResolvers, getSalesByStoreQueryResolvers, getStaffListQueryResolvers, getStaffMutationResolvers, getStaffQueryResolvers, getStoreMutationResolvers, getStoreQueryResolvers } from './EntityResolvers.js';
import { IAppContext } from './AppContext.js';

export default function getResolvers(appContext: IAppContext): Resolvers {
	const pubsub: PubSub = appContext.pubsub;
	const resolvers: Resolvers = {
		Blob: GraphQLBlob,
		DateTime: GraphQLDateTime,
		Timestamp: GraphQLTimestamp,
		Year: GraphQLYear,
		Mutation: {
			actor: (obj, args, context, info): ActorMutationResolvers => resolvers.ActorMutation,
			address: (obj, args, context, info): AddressMutationResolvers => resolvers.AddressMutation,
			category: (obj, args, context, info): CategoryMutationResolvers => resolvers.CategoryMutation,
			city: (obj, args, context, info): CityMutationResolvers => resolvers.CityMutation,
			country: (obj, args, context, info): CountryMutationResolvers => resolvers.CountryMutation,
			customer: (obj, args, context, info): CustomerMutationResolvers => resolvers.CustomerMutation,
			film: (obj, args, context, info): FilmMutationResolvers => resolvers.FilmMutation,
			filmActor: (obj, args, context, info): FilmActorMutationResolvers => resolvers.FilmActorMutation,
			filmCategory: (obj, args, context, info): FilmCategoryMutationResolvers => resolvers.FilmCategoryMutation,
			filmText: (obj, args, context, info): FilmTextMutationResolvers => resolvers.FilmTextMutation,
			inventory: (obj, args, context, info): InventoryMutationResolvers => resolvers.InventoryMutation,
			language: (obj, args, context, info): LanguageMutationResolvers => resolvers.LanguageMutation,
			payment: (obj, args, context, info): PaymentMutationResolvers => resolvers.PaymentMutation,
			rental: (obj, args, context, info): RentalMutationResolvers => resolvers.RentalMutation,
			staff: (obj, args, context, info): StaffMutationResolvers => resolvers.StaffMutation,
			store: (obj, args, context, info): StoreMutationResolvers => resolvers.StoreMutation
		},
		ActorMutation: getActorMutationResolvers(appContext),
		AddressMutation: getAddressMutationResolvers(appContext),
		CategoryMutation: getCategoryMutationResolvers(appContext),
		CityMutation: getCityMutationResolvers(appContext),
		CountryMutation: getCountryMutationResolvers(appContext),
		CustomerMutation: getCustomerMutationResolvers(appContext),
		FilmMutation: getFilmMutationResolvers(appContext),
		FilmActorMutation: getFilmActorMutationResolvers(appContext),
		FilmCategoryMutation: getFilmCategoryMutationResolvers(appContext),
		FilmTextMutation: getFilmTextMutationResolvers(appContext),
		InventoryMutation: getInventoryMutationResolvers(appContext),
		LanguageMutation: getLanguageMutationResolvers(appContext),
		PaymentMutation: getPaymentMutationResolvers(appContext),
		RentalMutation: getRentalMutationResolvers(appContext),
		StaffMutation: getStaffMutationResolvers(appContext),
		StoreMutation: getStoreMutationResolvers(appContext),
		Query: {
			actor: (obj, args, context, info): ActorQueryResolvers => resolvers.ActorQuery,
			actorInfo: (obj, args, context, info): ActorInfoQueryResolvers => resolvers.ActorInfoQuery,
			address: (obj, args, context, info): AddressQueryResolvers => resolvers.AddressQuery,
			category: (obj, args, context, info): CategoryQueryResolvers => resolvers.CategoryQuery,
			city: (obj, args, context, info): CityQueryResolvers => resolvers.CityQuery,
			country: (obj, args, context, info): CountryQueryResolvers => resolvers.CountryQuery,
			customer: (obj, args, context, info): CustomerQueryResolvers => resolvers.CustomerQuery,
			customerList: (obj, args, context, info): CustomerListQueryResolvers => resolvers.CustomerListQuery,
			film: (obj, args, context, info): FilmQueryResolvers => resolvers.FilmQuery,
			filmActor: (obj, args, context, info): FilmActorQueryResolvers => resolvers.FilmActorQuery,
			filmCategory: (obj, args, context, info): FilmCategoryQueryResolvers => resolvers.FilmCategoryQuery,
			filmList: (obj, args, context, info): FilmListQueryResolvers => resolvers.FilmListQuery,
			filmText: (obj, args, context, info): FilmTextQueryResolvers => resolvers.FilmTextQuery,
			inventory: (obj, args, context, info): InventoryQueryResolvers => resolvers.InventoryQuery,
			language: (obj, args, context, info): LanguageQueryResolvers => resolvers.LanguageQuery,
			nicerButSlowerFilmList: (obj, args, context, info): NicerButSlowerFilmListQueryResolvers => resolvers.NicerButSlowerFilmListQuery,
			payment: (obj, args, context, info): PaymentQueryResolvers => resolvers.PaymentQuery,
			rental: (obj, args, context, info): RentalQueryResolvers => resolvers.RentalQuery,
			salesByFilmCategory: (obj, args, context, info): SalesByFilmCategoryQueryResolvers => resolvers.SalesByFilmCategoryQuery,
			salesByStore: (obj, args, context, info): SalesByStoreQueryResolvers => resolvers.SalesByStoreQuery,
			staff: (obj, args, context, info): StaffQueryResolvers => resolvers.StaffQuery,
			staffList: (obj, args, context, info): StaffListQueryResolvers => resolvers.StaffListQuery,
			store: (obj, args, context, info): StoreQueryResolvers => resolvers.StoreQuery
		},
		ActorQuery: getActorQueryResolvers(appContext),
		ActorInfoQuery: getActorInfoQueryResolvers(appContext),
		AddressQuery: getAddressQueryResolvers(appContext),
		CategoryQuery: getCategoryQueryResolvers(appContext),
		CityQuery: getCityQueryResolvers(appContext),
		CountryQuery: getCountryQueryResolvers(appContext),
		CustomerQuery: getCustomerQueryResolvers(appContext),
		CustomerListQuery: getCustomerListQueryResolvers(appContext),
		FilmQuery: getFilmQueryResolvers(appContext),
		FilmActorQuery: getFilmActorQueryResolvers(appContext),
		FilmCategoryQuery: getFilmCategoryQueryResolvers(appContext),
		FilmListQuery: getFilmListQueryResolvers(appContext),
		FilmTextQuery: getFilmTextQueryResolvers(appContext),
		InventoryQuery: getInventoryQueryResolvers(appContext),
		LanguageQuery: getLanguageQueryResolvers(appContext),
		NicerButSlowerFilmListQuery: getNicerButSlowerFilmListQueryResolvers(appContext),
		PaymentQuery: getPaymentQueryResolvers(appContext),
		RentalQuery: getRentalQueryResolvers(appContext),
		SalesByFilmCategoryQuery: getSalesByFilmCategoryQueryResolvers(appContext),
		SalesByStoreQuery: getSalesByStoreQueryResolvers(appContext),
		StaffQuery: getStaffQueryResolvers(appContext),
		StaffListQuery: getStaffListQueryResolvers(appContext),
		StoreQuery: getStoreQueryResolvers(appContext),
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
