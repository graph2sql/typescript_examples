import { Credentials, CredentialsInput, SortOrder } from '../../model/GraphQLModel.js';

export default interface ICredentialsDao {
	createCredentials(credentialsInput: CredentialsInput): Promise<Credentials | null>;
	deleteCredentialsById(id: number): Promise<number>;
	readCredentialsById(id: number): Promise<Credentials | null>;
	readCredentialsByIdPageAfter(id: number, limit: number): Promise<Credentials[]>;
	readCredentialsByIdPageFrom(id: number, limit: number): Promise<Credentials[]>;
	readCredentialsByPage(start: number, limit: number, order: SortOrder[]): Promise<Credentials[]>;
	readCredentialsCount(): Promise<number>;
	updateCredentials(credentialsInput: CredentialsInput): Promise<Credentials | null>;
}
