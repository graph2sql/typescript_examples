import { Message, MessageInput, User, UserInput } from "../model/GraphQLModel.js";
import { createUser, sendMessage } from "./EntityClient.js";

const MAX_MESSAGES = 5;
const url = "http://0.0.0.0:8000/api";

const userInput: UserInput = {
	email: 'fred@bloggs.com',
	message: [],
	name: 'Fred Bloggs'
};
const user: User | undefined = await createUser(url, userInput, []);

if (!user) {
	process.exit(1);
}

for (let sentCount = 0; sentCount < MAX_MESSAGES; sentCount++) {
	const messageInput: MessageInput = {
		content: "Content" + sentCount,
		sender: {
			email: user.email
		},
		title: 'Title' + sentCount
	};
	const message: Message = await sendMessage(url, messageInput, []);
}

