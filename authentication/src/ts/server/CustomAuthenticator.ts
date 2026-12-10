import * as crypto from 'crypto';
import { Request } from 'express';

import { Forbidden, IAuthenticate } from './Security.js';
import { IAppContext } from './AppContext.js';
import { IDao } from './dao/IDao.js';
import { Credentials, CredentialsInput, User, UserInput } from '../model/GraphQLModel.js';

export const ADMIN = "admin";
export const ADMIN_PASSWORD = "password";
export const ADMIN_ROLE = "ADMIN";
export const BAD_CREDENTIALS = "Bad credentials";

const USER = "user";
const TOKEN = "token";

class HttpAuthenticator implements IAuthenticate {
	private dao: IDao;

	public constructor(appContext: IAppContext) {
		this.dao = appContext.daoManager.getDao();
	}

	public async authenticate(request: Request, email: string, password: string): Promise<string> {
		const user: User | null = await this.dao.getUserDao().readUserByEmail(email);

		if (user == null || user.credentials.password != password) {
			throw new Error(BAD_CREDENTIALS);
		}

		const token = crypto.randomBytes(64).toString('hex');

		if (request.session) {
			request.session[USER] = email;
			request.session[TOKEN] = token;
			request.session.save();
		}

		return token;
	}

	public async getUser(request: Request): Promise<string> {
		const email: string = request.session[USER];

		if (email == null) {
			throw new Error(Forbidden);
		}

		return email;
	}

	public async hasRoles(request: Request, roleMap: Map<string, string>): Promise<boolean> {
		const email: string = request.session[USER];

		if (email == null) {
			throw new Error(Forbidden);
		}

		const user: User | null = await this.dao.getUserDao().readUserByEmail(email);

		if (user == null) {
			throw new Error(BAD_CREDENTIALS);
		}

		const roles: string[] = user.roles.filter(role => roleMap.get(role) != null);

		return roles.length > 0;
	}

	public async isAuthenticated(request: Request, headers): Promise<boolean> {
		const authHeader = request.headers.authorization;

		if (!authHeader) {
			throw new Error(Forbidden);
		}

		if (authHeader.split(" ")[0] != "Bearer") {
			throw new Error(Forbidden);
		}

		const incomingToken = authHeader.split(" ")[1];

		if (incomingToken != request.session[TOKEN]) {
			throw new Error(Forbidden);
		}

		return true;
	}

	public async isAuthenticatedUser(request: Request, email: string): Promise<boolean> {
		await this.isAuthenticated(request, request.headers);

		return request.session[USER] == email;
	}

	public async logout(request: Request): Promise<boolean> {
		await this.isAuthenticated(request, request.headers);

		if (request.session) {
			delete request.session[USER];
			delete request.session[TOKEN];
			request.session.save();
		}
		return true;
	}
}

async function initialiseDao(dao: IDao) {
	const user: User | null = await dao.getUserDao().readUserByEmail(ADMIN);

	if (user == null) {
		const CredentialsInput: CredentialsInput = {
			password: ADMIN_PASSWORD
		};

		const credentials: Credentials | null = await dao.getCredentialsDao().createCredentials(CredentialsInput);

		if (credentials != null) {
			const userInput: UserInput = {
				email: ADMIN,
				name: ADMIN,
				roles: [ADMIN_ROLE],
				credentials: { id: credentials.id }
			};
			await dao.getUserDao().createUser(userInput);
		}
	}

}

let authenticator: IAuthenticate | null = null;

export default async function getAuthenticator(appContext: IAppContext): Promise<IAuthenticate> {
	if (authenticator == null) {
		await initialiseDao(appContext.daoManager.getDao());
		authenticator = new HttpAuthenticator(appContext);
	}
	return authenticator;
}
