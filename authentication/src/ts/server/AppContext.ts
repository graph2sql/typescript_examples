import getAuthenticator from './CustomAuthenticator.js';
import getDaoManager from './dao/DaoConnection.js';
import { IAuthenticate } from './Security.js';
import { IDaoManager } from './dao/IDao.js';

export interface IAppContext {
	authenticator: IAuthenticate;
	daoManager: IDaoManager;
}

export default class AppContext implements IAppContext {
	public authenticator!: IAuthenticate;
	public daoManager!: IDaoManager;

	private static instance: AppContext;

	public async initialise() {
		this.daoManager = await getDaoManager(this);
		this.authenticator = await getAuthenticator(this);
	}

	public static async getInstance(): Promise<IAppContext> {
		if (AppContext.instance == null) {
			AppContext.instance = new AppContext();
			await AppContext.instance.initialise();
		}
		return AppContext.instance;
	}
}
