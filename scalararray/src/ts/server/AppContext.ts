import getDaoManager from './dao/DaoConnection.js';
import { IDaoManager } from './dao/IDao.js';

export interface IAppContext {
	daoManager: IDaoManager;
}

export default class AppContext implements IAppContext {
	public daoManager!: IDaoManager;

	private static instance: AppContext;

	public async initialise() {
		this.daoManager = await getDaoManager(this);
	}

	public static async getInstance(): Promise<IAppContext> {
		if (AppContext.instance == null) {
			AppContext.instance = new AppContext();
			await AppContext.instance.initialise();
		}
		return AppContext.instance;
	}
}
