import { PubSub } from 'graphql-subscriptions';


export interface IAppContext {
	pubsub: PubSub;
}

export default class AppContext implements IAppContext {
	public pubsub!: PubSub;

	private static instance: AppContext;

	public async initialise() {
		this.pubsub = new PubSub();
	}

	public static async getInstance(): Promise<IAppContext> {
		if (AppContext.instance == null) {
			AppContext.instance = new AppContext();
			await AppContext.instance.initialise();
		}
		return AppContext.instance;
	}
}
