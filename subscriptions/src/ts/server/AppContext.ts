import { PubSub } from 'graphql-subscriptions';

import getAuthenticator from './CustomAuthenticator.js';
import getDaoManager from './dao/DaoConnection.js';
import { IAuthenticate } from './Security.js';
import { IDaoManager } from './dao/IDao.js';

export interface IAppContext {
	authenticator: IAuthenticate;
	daoManager: IDaoManager;
	pubsub: PubSub;
}

export default class AppContext implements IAppContext {
	public authenticator!: IAuthenticate;
	public daoManager!: IDaoManager;
	public pubsub!: PubSub;

	private static instance: AppContext;

	public async initialise() {
		this.daoManager = await getDaoManager(this);
		this.authenticator = await getAuthenticator(this);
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
