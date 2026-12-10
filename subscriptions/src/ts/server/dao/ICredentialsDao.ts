import { Credentials, CredentialsInput, SortOrder, UserRefInput } from '../../model/GraphQLModel.js';

export default interface ICredentialsDao {
	createCredentials(credentialsInput: CredentialsInput): Promise<Credentials | null>;
	deleteCredentialsById(id: number): Promise<number>;
	deleteCredentialsByUser(user: UserRefInput): Promise<number>;
	readCredentialsById(id: number): Promise<Credentials | null>;
	readCredentialsByIdPageAfter(id: number, limit: number): Promise<Credentials[]>;
	readCredentialsByIdPageFrom(id: number, limit: number): Promise<Credentials[]>;
	readCredentialsByPage(start: number, limit: number, order: SortOrder[]): Promise<Credentials[]>;
	readCredentialsByUser(user: UserRefInput): Promise<Credentials | null>;
	readCredentialsByUserPageAfter(user: UserRefInput, limit: number): Promise<Credentials[]>;
	readCredentialsByUserPageFrom(user: UserRefInput, limit: number): Promise<Credentials[]>;
	readCredentialsCount(): Promise<number>;
	updateCredentials(credentialsInput: CredentialsInput): Promise<Credentials | null>;
}
