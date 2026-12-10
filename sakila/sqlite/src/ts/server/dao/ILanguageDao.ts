import { Language, LanguageInput, SortOrder } from '../../model/GraphQLModel.js';

export default interface ILanguageDao {
	createLanguage(languageInput: LanguageInput): Promise<Language | null>;
	deleteLanguageByLanguageId(languageId: number): Promise<number>;
	readLanguageByLanguageId(languageId: number): Promise<Language | null>;
	readLanguageByLanguageIdPageAfter(languageId: number, limit: number): Promise<Language[]>;
	readLanguageByLanguageIdPageFrom(languageId: number, limit: number): Promise<Language[]>;
	readLanguageByPage(start: number, limit: number, order: SortOrder[]): Promise<Language[]>;
	readLanguageCount(): Promise<number>;
	updateLanguage(languageInput: LanguageInput): Promise<Language | null>;
}
