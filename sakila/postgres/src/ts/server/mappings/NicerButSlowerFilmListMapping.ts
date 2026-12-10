import { NicerButSlowerFilmList, NicerButSlowerFilmListInput } from '../../model/GraphQLModel.js';

import NicerButSlowerFilmListView from '../entities/NicerButSlowerFilmListView.js';

export default class NicerButSlowerFilmListMapping {
	public static fromEntity(entity: NicerButSlowerFilmListView): NicerButSlowerFilmList {
		return {
			fid: entity.fid,
			title: entity.title,
			description: entity.description,
			category: entity.category,
			price: entity.price,
			length: entity.length,
			rating: entity.rating,
			actors: entity.actors
		};
	}

	public static toEntity(input: NicerButSlowerFilmListInput): NicerButSlowerFilmListView {
		const entity: NicerButSlowerFilmListView = new NicerButSlowerFilmListView();

		entity.fid = input.fid!;
		entity.title = input.title!;
		entity.description = input.description!;
		entity.category = input.category!;
		entity.price = input.price!;
		entity.length = input.length!;
		entity.rating = input.rating!;
		entity.actors = input.actors!;

		return entity;
	}

	public static updateEntity(input: NicerButSlowerFilmListInput, entity: NicerButSlowerFilmListView): NicerButSlowerFilmListView {
		if (input.fid != null) {
			entity.fid = input.fid!;
		}
		else {
			entity.fid = null!;
		}
		if (input.title != null) {
			entity.title = input.title!;
		}
		else {
			entity.title = null!;
		}
		if (input.description != null) {
			entity.description = input.description!;
		}
		else {
			entity.description = null!;
		}
		if (input.category != null) {
			entity.category = input.category!;
		}
		else {
			entity.category = null!;
		}
		if (input.price != null) {
			entity.price = input.price!;
		}
		else {
			entity.price = null!;
		}
		if (input.length != null) {
			entity.length = input.length!;
		}
		else {
			entity.length = null!;
		}
		if (input.rating != null) {
			entity.rating = input.rating!;
		}
		else {
			entity.rating = null!;
		}
		if (input.actors != null) {
			entity.actors = input.actors!;
		}
		else {
			entity.actors = null!;
		}

		return entity;
	}
}
