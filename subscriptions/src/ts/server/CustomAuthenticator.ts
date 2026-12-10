import * as crypto from 'crypto';
import { Request } from 'express';

import { Forbidden, IAuthenticate } from './Security.js';
import { IAppContext } from './AppContext.js';
import { IDao } from './dao/IDao.js';
import { Credentials, CredentialsInput, User, UserInput, UserRefInput } from '../model/GraphQLModel.js';

export const ADMIN = "user@email.com";
export const ADMIN_PASSWORD = "password";
export const BAD_CREDENTIALS = "Bad credentials";

type SessionData = { email: string; token: string };

class CustomAuthenticator implements IAuthenticate {
	private appContext: IAppContext;
	private dao: IDao;
	private sessionsByToken: Map<string, SessionData> = new Map();
	private sessionsByEmail: Map<string, SessionData> = new Map<string, SessionData>();

	public constructor(appContext: IAppContext) {
		this.appContext = appContext;
		this.dao = appContext.daoManager.getDao();
	}

	public async authenticate(request: Request, email: string, password: string): Promise<string> {
		const userRef: UserRefInput = { email: email }
		const userCredentials: Credentials | null = await this.dao.getCredentialsDao().readCredentialsByUser(userRef);

		if (userCredentials == null || userCredentials.password != password) {
			throw new Error(BAD_CREDENTIALS);
		}

		const token = crypto.randomBytes(64).toString('hex');
		const sessionData: SessionData = { email: email, token: token };

		this.sessionsByToken.set(token, sessionData);
		this.sessionsByEmail.set(email, sessionData);

		return token;
	}

	public async getUser(request: Request): Promise<string> {
		const incomingToken = this.getToken(request.headers);
		const sessionData: SessionData | null | undefined = this.sessionsByToken.get(incomingToken);

		if (sessionData == null) {
			throw new Error(Forbidden);
		}

		return sessionData.email;
	}

	public async hasRoles(request: Request, roleMap: Map<string, string>): Promise<boolean> {
		return false;
	}

	public async isAuthenticated(request: Request, headers): Promise<boolean> {
		const incomingToken = this.getToken(headers);

		if (this.sessionsByToken.get(incomingToken) == null) {
			throw new Error(Forbidden);
		}

		return true;
	}

	public async isAuthenticatedUser(request: Request, email: string): Promise<boolean> {
		await this.isAuthenticated(request, request.headers);

		const incomingToken = this.getToken(request.headers);
		const sessionData: SessionData | null | undefined = this.sessionsByToken.get(incomingToken);

		if (sessionData == null) {
			return false;
		}

		return sessionData.email == email;
	}

	public async logout(request: Request): Promise<boolean> {
		await this.isAuthenticated(request, request.headers);

		const incomingToken = this.getToken(request.headers);
		const sessionData: SessionData | null | undefined = this.sessionsByToken.get(incomingToken);

		if (sessionData != null) {
			this.sessionsByToken.delete(incomingToken);
			this.sessionsByEmail.delete(sessionData.email);

			return true;
		}
		return false;
	}

	private getToken(headers): string {
		const authHeader = headers.authorization;

		if (!authHeader) {
			throw new Error(Forbidden);
		}

		if (authHeader.split(" ")[0] != "Bearer") {
			throw new Error(Forbidden);
		}

		const incomingToken = authHeader.split(" ")[1];

		return incomingToken;
	}
}

async function initialiseDao(dao: IDao) {
	const user: User | null = await dao.getUserDao().readUserByEmail(ADMIN);

	if (user == null) {
		const userInput: UserInput = {
			email: ADMIN,
			message: [],
			name: ADMIN,
		};
		const adminUser: User | null = await dao.getUserDao().createUser(userInput);

		if (adminUser != null) {
			const userCredentialsInput: CredentialsInput = {
				user: { email: ADMIN },
				password: ADMIN_PASSWORD
			};

			await dao.getCredentialsDao().createCredentials(userCredentialsInput);
		}
	}

}

let authenticator: IAuthenticate | null = null;

export default async function getAuthenticator(appContext: IAppContext): Promise<IAuthenticate> {
	if (authenticator == null) {
		await initialiseDao(appContext.daoManager.getDao());
		authenticator = new CustomAuthenticator(appContext);
	}
	return authenticator;
}

