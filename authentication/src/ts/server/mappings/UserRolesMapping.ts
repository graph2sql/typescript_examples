import UserEntity from '../entities/UserEntity.js';
import UserRolesEntity from '../entities/UserRolesEntity.js';


export default class UserRolesMapping {
	public static fromEntity(roles: UserRolesEntity[]): string[] {
		return roles.map(e => e.roles);
	}

	public static toEntity(roles: string[], user: UserEntity): UserRolesEntity[] {
		return roles.map((value, index) => {
			const existing: UserRolesEntity = user.roles[index];
			const entity: UserRolesEntity = existing || new UserRolesEntity();

			entity.position = index;
			entity.roles = value;
			entity.user = user;

			return entity;
		})
	}
}
