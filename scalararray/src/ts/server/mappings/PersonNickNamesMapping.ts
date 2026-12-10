import PersonEntity from '../entities/PersonEntity.js';
import PersonNickNamesEntity from '../entities/PersonNickNamesEntity.js';


export default class PersonNickNamesMapping {
	public static fromEntity(nickNames: PersonNickNamesEntity[]): string[] {
		return nickNames.map(e => e.nickNames);
	}

	public static toEntity(nickNames: string[], person: PersonEntity): PersonNickNamesEntity[] {
		return nickNames.map((value, index) => {
			const existing: PersonNickNamesEntity = person.nickNames[index];
			const entity: PersonNickNamesEntity = existing || new PersonNickNamesEntity();

			entity.position = index;
			entity.nickNames = value;
			entity.person = person;

			return entity;
		})
	}
}
