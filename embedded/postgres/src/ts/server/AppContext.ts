import { PubSub } from 'graphql-subscriptions';

import getDaoManager from './dao/DaoConnection.js';
import { IDaoManager } from './dao/IDao.js';

export interface IAppContext {
	daoManager: IDaoManager;
	pubsub: PubSub;
}

export default class AppContext implements IAppContext {
	public daoManager!: IDaoManager;
	public pubsub!: PubSub;

	private static instance: AppContext;

	public async initialise() {
		this.daoManager = await getDaoManager(this);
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
