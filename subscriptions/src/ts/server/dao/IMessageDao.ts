import { Message, MessageInput, SortOrder, UserRefInput } from '../../model/GraphQLModel.js';

export default interface IMessageDao {
	createMessage(messageInput: MessageInput): Promise<Message | null>;
	deleteMessageById(id: number): Promise<number>;
	deleteMessageBySender(sender: UserRefInput): Promise<number>;
	readMessageById(id: number): Promise<Message | null>;
	readMessageByIdPageAfter(id: number, limit: number): Promise<Message[]>;
	readMessageByIdPageFrom(id: number, limit: number): Promise<Message[]>;
	readMessageByPage(start: number, limit: number, order: SortOrder[]): Promise<Message[]>;
	readMessageBySenderPageAfter(sender: UserRefInput, limit: number): Promise<Message[]>;
	readMessageBySenderPageFrom(sender: UserRefInput, limit: number): Promise<Message[]>;
	readMessageCount(): Promise<number>;
	updateMessage(messageInput: MessageInput): Promise<Message | null>;
}
