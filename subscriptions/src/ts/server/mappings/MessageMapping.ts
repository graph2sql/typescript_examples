import { Message, MessageInput, UserMessageInput } from '../../model/GraphQLModel.js';

import MessageEntity from '../entities/MessageEntity.js';

import UserMapping from './UserMapping.js';

export default class MessageMapping {
	public static fromEntity(entity: MessageEntity): Message {
		return {
			id: entity.id,
			content: entity.content,
			title: entity.title,
			sender: UserMapping.fromEntity(entity.sender)
		};
	}

	public static toEntity(input: MessageInput): MessageEntity {
		const entity: MessageEntity = new MessageEntity();

		entity.id = input.id!;
		entity.content = input.content;
		entity.title = input.title;
		entity.sender = UserMapping.toEntity(input.sender);

		return entity;
	}

	public static toEntityFromUserMessageInput(input: UserMessageInput): MessageEntity {
		const entity: MessageEntity = new MessageEntity();

		entity.id = input.id!;
		entity.content = input.content;
		entity.title = input.title;

		return entity;
	}

	public static updateEntity(input: MessageInput, entity: MessageEntity): MessageEntity {
		entity.id = input.id!;
		entity.content = input.content;
		entity.title = input.title;
		entity.sender = UserMapping.toEntity(input.sender);

		return entity;
	}
}
