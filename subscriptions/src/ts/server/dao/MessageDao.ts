import { DataSource, DeleteResult, EntityManager, Equal, FindManyOptions, FindOneOptions, FindOptionsRelations, MoreThan, MoreThanOrEqual, Raw } from 'typeorm';

import { Message, MessageInput, SortOrder, UserRefInput } from '../../model/GraphQLModel.js';

import MessageEntity from '../entities/MessageEntity.js';
import UserEntity from '../entities/UserEntity.js';

import MessageMapping from '../mappings/MessageMapping.js';

import { IAppContext } from '../AppContext.js';
import IMessageDao from './IMessageDao.js';

export default class MessageDao implements IMessageDao {
	protected appContext: IAppContext;
	protected dataSource: DataSource;
	protected manager: EntityManager;

	public constructor(appContext: IAppContext, dataSource: DataSource, manager: EntityManager) {
		this.appContext = appContext;
		this.dataSource = dataSource;
		this.manager = manager;
	}

	public async createMessage(messageInput: MessageInput): Promise<Message | null> {
		const repository = this.manager.getRepository(MessageEntity);
		const messageEntity: MessageEntity = this.createMessageEntity(messageInput);
		const entity: MessageEntity = await repository.save(messageEntity);
		const findEntity: MessageEntity | null = await this.findOneMessageEntityById(entity.id, false);

		if (findEntity == null) {
			return null;
		}

		return this.copyMessageEntity(findEntity);
	}

	public async deleteMessageById(id: number): Promise<number> {
		const repository = this.manager.getRepository(MessageEntity);
		const result: DeleteResult = await repository.delete({
			id: Equal(id)
		});

		return result.affected ?? 0;
	}

	public async deleteMessageBySender(sender: UserRefInput): Promise<number> {
		const repository = this.manager.getRepository(MessageEntity);
		const result: DeleteResult = await repository.delete({
			sender: {
				email: Equal(sender.email)
			}
		});

		return result.affected ?? 0;
	}

	public async readMessageById(id: number): Promise<Message | null> {
		const entity: MessageEntity | null = await this.findOneMessageEntityById(id, false);

		if (entity == null) {
			return null;
		}

		return this.copyMessageEntity(entity);
	}

	public async readMessageByIdPageAfter(id: number, limit: number): Promise<Message[]> {

		if (limit > 100) {
			throw new Error("Page Limit exceeded");
		}

		const entities: MessageEntity[] = await this.findManyMessageEntityById(id, limit, false);

		return entities.map(entity => this.copyMessageEntity(entity));
	}

	public async readMessageByIdPageFrom(id: number, limit: number): Promise<Message[]> {

		if (limit > 100) {
			throw new Error("Page Limit exceeded");
		}

		const entities: MessageEntity[] = await this.findManyMessageEntityById(id, limit, true);

		return entities.map(entity => this.copyMessageEntity(entity));
	}

	public async readMessageByPage(start: number, limit: number, order: SortOrder[]): Promise<Message[]> {
		const repository = this.manager.getRepository(MessageEntity);
		let findOptions: FindManyOptions<MessageEntity> = {
			skip: start,
			take: limit
		};

		if (limit > 100) {
			throw new Error("Page Limit exceeded");
		}

		if (order.length > 0) {
			findOptions.order = {};
			order.forEach((sortOrder: SortOrder) => {
				const key = sortOrder.columnName;
				const direction = sortOrder.ascending ? "ASC" : "DESC";

				switch (key) {
					default:
						throw new Error("Invalid sort key: " + key);
					case "content":
						findOptions.order!.content = direction;
						break
					case "id":
						findOptions.order!.id = direction;
						break
					case "sender":
						findOptions!.order!.sender = { email: direction };
						break;
					case "title":
						findOptions.order!.title = direction;
						break
				}
			})
		}

		const [entities] = await repository.findAndCount(findOptions);

		return entities.map(entity => this.copyMessageEntity(entity));
	}

	public async readMessageBySenderPageAfter(sender: UserRefInput, limit: number): Promise<Message[]> {

		if (limit > 100) {
			throw new Error("Page Limit exceeded");
		}

		const entities: MessageEntity[] = await this.findManyMessageEntityBySender(sender, limit, false);

		return entities.map(entity => this.copyMessageEntity(entity));
	}

	public async readMessageBySenderPageFrom(sender: UserRefInput, limit: number): Promise<Message[]> {

		if (limit > 100) {
			throw new Error("Page Limit exceeded");
		}

		const entities: MessageEntity[] = await this.findManyMessageEntityBySender(sender, limit, true);

		return entities.map(entity => this.copyMessageEntity(entity));
	}

	public async readMessageCount(): Promise<number> {
		const repository = this.manager.getRepository(MessageEntity);

		return await repository.count();
	}

	public async updateMessage(messageInput: MessageInput): Promise<Message | null> {
		const repository = this.manager.getRepository(MessageEntity);
		const findEntity: MessageEntity | null = await this.findOneMessageEntityById(messageInput.id!, true);

		if (findEntity == null) {
			return null;
		}

		const updateMessageEntity: MessageEntity = this.updateMessageEntity(messageInput, findEntity);
		const entity: MessageEntity = await repository.save(updateMessageEntity);
		const result: MessageEntity | null = await this.findOneMessageEntityById(entity.id, false);

		if (result == null) {
			return null;
		}

		return this.copyMessageEntity(result);
	}

	protected copyMessageEntity(messageEntity: MessageEntity): Message {
		const message: Message = MessageMapping.fromEntity(messageEntity);

		return message;
	}

	protected createMessageEntity(messageInput: MessageInput): MessageEntity {
		const messageEntity: MessageEntity = new MessageEntity();

		return this.updateMessageEntity(messageInput, messageEntity);
	}

	protected async findManyMessageEntityById(id: number, limit: number, from: boolean): Promise<MessageEntity[]> {
		const repository = this.manager.getRepository(MessageEntity);
		let findOptions: FindManyOptions<MessageEntity> = {
			take: limit,
			order: {
				id: "ASC"
			}
		};

		if (from) {
			findOptions.where = {
				id: MoreThanOrEqual(id)
			}
		}
		else {
			findOptions.where = {
				id: MoreThan(id)
			}
		}

		return await repository.find(findOptions);
	}

	protected async findManyMessageEntityBySender(sender: UserRefInput, limit: number, from: boolean): Promise<MessageEntity[]> {
		const repository = this.manager.getRepository(MessageEntity);
		let findOptions: FindManyOptions<MessageEntity> = {
			take: limit,
			order: {
				sender: { email: "ASC" }
			}
		};

		if (from) {
			findOptions.where = {
				sender: {
					email: MoreThanOrEqual(sender.email)
				}
			}
		}
		else {
			findOptions.where = {
				sender: {
					email: MoreThan(sender.email)
				}
			}
		}

		return await repository.find(findOptions);
	}

	protected async findOneMessageEntityById(id: number, includeCascade: boolean): Promise<MessageEntity | null> {
		const repository = this.manager.getRepository(MessageEntity);
		let findOptions: FindOneOptions<MessageEntity> = {
			order: {
				id: "ASC"
			}
		};

		findOptions.where = {
			id: Equal(id)
		}

		return await repository.findOne(findOptions);
	}

	protected getMessageRelations(): FindOptionsRelations<MessageEntity> {
		return {
		}
	}

	protected updateMessageEntity(messageInput: MessageInput, messageEntity: MessageEntity): MessageEntity {
		return MessageMapping.updateEntity(messageInput, messageEntity);
	}

}
